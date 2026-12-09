import * as THREE from 'three';
import {installDusk} from './dusk-environment.js?v=vehicle-startup-2';
import {makeGround} from './ground-material.js';
import {loadVehicleRefinement,loadVehicleStartup} from './vehicle-startup.js?v=vehicle-startup-2';
import {compactVehicleMaterial} from './fast-vehicle-material.js';

function releaseTree(root) {
  const resources=new Set();
  root.traverse(object=>{
    if(object.geometry)resources.add(object.geometry);
    if(object.shadow?.map)resources.add(object.shadow.map);
    for(const material of [].concat(object.material||[])){
      resources.add(material);
      for(const value of Object.values(material))if(value?.isTexture)resources.add(value);
    }
  });
  for(const resource of resources)resource.dispose();
}

// World-space footprints on the overhead studio floor. Their origins come from
// the actual left/right LED meshes; camera motion never moves the beams.
function installOverviewFloor(ground,group,finish,headlights,daylight){
  const bounds=[new THREE.Box3(),new THREE.Box3()],point=new THREE.Vector3();
  group.updateWorldMatrix(true,true);
  group.traverse(mesh=>{
    if(!mesh.isMesh || ![].concat(mesh.material).some(m=>m.userData.web_role==='headlight_led' || (m.name==='WEB_LightEmissive' && mesh.parent?.name.includes('__Headlights'))))return;
    const positions=mesh.geometry.getAttribute('position');
    for(let i=0;i<positions.count;i++){
      point.fromBufferAttribute(positions,i).applyMatrix4(mesh.matrixWorld);
      bounds[Number(point.x>0)].expandByPoint(point);
    }
  });
  const origins=bounds.map((box,index)=>{
    if(box.isEmpty())return new THREE.Vector2(index===0?-.68:.68,1.9);
    const center=box.getCenter(new THREE.Vector3());
    return new THREE.Vector2(center.x,box.max.z);
  });
  const mat=ground.material,prior=mat.onBeforeCompile,key=mat.customProgramCacheKey();
  // Scene-linear radiance for #e3e9f7 after the renderer's shared AgX resolve
  // at 1.3 exposure. This keeps the ground in the same pipeline as the car.
  const daylightFloor={value:new THREE.Vector3(1.618,1.992,4.752)};
  mat.onBeforeCompile=function(shader,renderer){
    prior.call(this,shader,renderer);
    Object.assign(shader.uniforms,{overviewFinish:finish,overviewBeam:headlights,overviewDaylight:daylight,overviewDaylightFloor:daylightFloor,overviewLampOrigins:{value:origins}});
    shader.fragmentShader=`uniform float overviewFinish,overviewBeam,overviewDaylight;
      uniform vec3 overviewDaylightFloor;
      uniform vec2 overviewLampOrigins[2];
      float lowBeamPool(vec2 p,float side){
        // The projector's narrow centre sits outboard of the LED strip centroid.
        // Its brightest throw lands ahead of the bumper; the wide spill overlaps
        // the opposite lamp softly between the two nearly parallel axes.
        float forward=p.y;
        float axis=side*(.114+.014*max(forward,0.));
        float spread=clamp(1.+.126*forward,.70,1.65);
        vec2 offset=vec2((p.x-axis)/spread,forward-1.475);
        float aperture=smoothstep(.05,1.3,forward);
        vec2 core=offset/vec2(mix(.047,.096,aperture),.865);
        vec2 shoulder=offset/vec2(.309,.882);
        vec2 spill=offset/vec2(1.166,2.5);
        return smoothstep(-1.8,-.65,forward)*(
          mix(.44,.346,aperture)*exp(-.5*dot(core,core))+
          .385*exp(-.5*dot(shoulder,shoulder))+
          .070*exp(-.5*dot(spill,spill)));
      }
    `+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace('#include <tonemapping_fragment>',`
      if(overviewFinish>0.){
        float pool=lowBeamPool(vGroundWorld.xz-overviewLampOrigins[0],-1.)+
                   lowBeamPool(vGroundWorld.xz-overviewLampOrigins[1],1.);
        vec3 nightFloor=vec3(.0035)+vec3(.080,.084,.090)*overviewBeam*pool;
        vec3 dayFloor=overviewDaylightFloor+vec3(.55,.52,.47)*overviewBeam*pool;
        gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(nightFloor,dayFloor,overviewDaylight),overviewFinish);
      }
      #include <tonemapping_fragment>`);
  };
  mat.customProgramCacheKey=()=>key+'|overhead-floor-daylight-2';
  mat.needsUpdate=true;
}

export async function createVehicleRenderer({canvas,invalidate,signal,createAccessMotion,onFirstFrame,isDetailEnabled=()=>true}) {
  const loading=loadVehicleStartup(signal);
  loading.catch(()=>{});
  let presented=false,sceneVisible=false,refinementTimer,detailTimer,requestedDetail=false,preparedDetail,detail;
  let preview,requestedRefinement=false;
  const connection=navigator.connection;
  const overheadFinish={value:0},overheadDaylight={value:0},beam={value:0};
  let paints,emissive;
  const renderer=new THREE.WebGLRenderer({
    canvas,antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:true,invariantPosition:true
  });
  performance.mark('hmi-vehicle-context-ready');
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.AgXToneMapping;
  renderer.toneMappingExposure=1.3;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.info.autoReset=false;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(10,1,5,10000);
  const warmScene=new THREE.Scene();
  warmScene.add(new THREE.Mesh(new THREE.PlaneGeometry(),compactVehicleMaterial(new THREE.MeshStandardMaterial(),null)));
  const warming=renderer.compileAsync(warmScene,camera).catch(()=>{});
  let warmReleased=false;
  function releaseWarmup(){
    if(warmReleased)return;
    warmReleased=true;
    warming.then(()=>releaseTree(warmScene));
  }
  const vehicleRoot=new THREE.Group();
  vehicleRoot.name='VehicleRoot';
  scene.add(vehicleRoot);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(3000,3000),makeGround());
  ground.rotation.x=-Math.PI/2;
  ground.position.y=-.004;
  ground.receiveShadow=true;
  scene.add(ground);
  const sun=new THREE.DirectionalLight('#ffdfd0',1);
  sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);
  sun.shadow.bias=-.00008;
  sun.shadow.normalBias=.015;
  sun.shadow.radius=2;
  scene.add(sun,sun.target);

  let assets;
  try{
    assets=await loading;
    signal.throwIfAborted();
  }catch(error){
    releaseWarmup();
    releaseTree(scene);
    renderer.dispose();
    if(signal.aborted)renderer.forceContextLoss();
    throw error;
  }
  performance.mark('hmi-vehicle-assets-decoded');
  preview=assets;
  ({paints,emissive}=assets);

  // The compact geometry is derived from the original LOW vehicle, including all hinged parts.
  function groundCompact(model){
    vehicleRoot.add(model.root);
    const box=new THREE.Box3().setFromObject(model.groups.LOW,true);
    model.groups.LOW.position.y+=ground.position.y-box.min.y;
  }
  groundCompact(preview);
  const duskBase=new Set(scene.children);
  const dusk=await installDusk({
    renderer,scene,ground,sun,hdr:assets.hdr,rotation:0,
    preparedEnvironment:assets.environment,shadowScale:.25,studioShadowLights:false
  });
  dusk.releaseCapture();
  const duskObjects=scene.children.filter(object=>!duskBase.has(object));
  const access=createAccessMotion(assets.groups);
  installOverviewFloor(ground,assets.groups.LOW,overheadFinish,beam,overheadDaylight);
  let startupReleased=false;
  function releaseStartup(){
    if(startupReleased)return;
    startupReleased=true;
    assets.hdr.dispose();
    assets.environment.dispose();
  }

  async function refineCompact(){
    refinementTimer=null;
    if(signal.aborted||requestedRefinement||detail)return;
    if(!sceneVisible||document.hidden){scheduleDetail();return;}
    requestedRefinement=true;
    try{
      const next=await loadVehicleRefinement(assets.environment,signal);
      if(signal.aborted||detail){releaseTree(next.root);return;}
      groundCompact(next);
      access.setGroups(next.groups);
      vehicleRoot.remove(preview.root);
      releaseTree(preview.root);
      preview=next;
      ({paints,emissive}=next);
      finishes=paintFinishes(paints);
      updatePaint(overheadFinish.value,overheadDaylight.value,true);
      renderer.shadowMap.needsUpdate=true;
      invalidate();
    }catch(error){
      if(!signal.aborted)console.warn('车辆网格细节加载未完成',error);
    }
  }

  // Reuse the renderer, camera and moving hinge state for the original pipeline.
  // Slow or data-saving connections retain the fully interactive compact model.
  async function startDetail(){
    detailTimer=null;
    if(signal.aborted||requestedDetail)return;
    if(!sceneVisible||document.hidden){scheduleDetail();return;}
    requestedDetail=true;
    try{
      const {prepareDetailedVehicle}=await import('./scene-detail.js?v=vehicle-startup-2');
      preparedDetail=await prepareDetailedVehicle({renderer,signal});
      if(signal.aborted){preparedDetail.dispose();return;}
      vehicleRoot.remove(preview.root);
      duskObjects.forEach(object=>scene.remove(object));
      detail=await preparedDetail.visual({scene,ground,sun,vehicleRoot,overheadFinish});
      installOverviewFloor(ground,preparedDetail.groups.MEDIUM,overheadFinish,beam,overheadDaylight);
      access.setGroups(preparedDetail.groups);
      ({paints,emissive}=preparedDetail);
      finishes=paintFinishes(paints);
      updatePaint(overheadFinish.value,overheadDaylight.value,true);
      releaseTree(preview.root);
      duskObjects.forEach(releaseTree);
      releaseStartup();
      renderer.shadowMap.needsUpdate=true;
      invalidate();
    }catch(error){
      if(signal.aborted)return;
      if(!preview.root.parent){
        for(const branch of [...vehicleRoot.children])if(branch!==preview.root){
          vehicleRoot.remove(branch);
          releaseTree(branch);
        }
        vehicleRoot.add(preview.root);
        duskObjects.forEach(object=>scene.add(object));
        scene.environment=assets.environment;
        access.setGroups(preview.groups);
        detail=null;
        renderer.shadowMap.needsUpdate=true;
        invalidate();
      }
      console.warn('完整车辆材质加载未完成',error);
    }
  }

  function scheduleDetail(){
    if(!presented||!isDetailEnabled()||signal.aborted||connection?.saveData||
      connection?.effectiveType?.endsWith('2g'))return;
    if(!requestedRefinement&&!detail&&!refinementTimer)refinementTimer=setTimeout(refineCompact,1300);
    if(!requestedDetail&&!detailTimer&&connection?.effectiveType!=='3g'&&
      (!connection?.downlink||connection.downlink>=6))detailTimer=setTimeout(startDetail,6000);
  }
  connection?.addEventListener?.('change',scheduleDetail);
  renderer.shadowMap.needsUpdate=true;
  performance.mark('hmi-vehicle-scene-ready');
  let lampProgress=0,beamProgress=0,beamTarget=false,lastLampTime=performance.now();
  const fade=t=>t*t*(3-2*t);
  function advanceLamps(now){
    const step=Math.max(0,Math.min(64,now-lastLampTime))/430;
    lastLampTime=now;
    const advance=(t,on)=>on?Math.min(1,t+step):Math.max(0,t-step);
    lampProgress=advance(lampProgress,lastLight);
    beamProgress=advance(beamProgress,beamTarget);
    const intensity=fade(lampProgress);
    for(const m of emissive)m.emissiveIntensity=(m.userData.onEmission??3)*intensity;
    beam.value=fade(beamProgress);
    return lampProgress!==Number(lastLight)||beamProgress!==Number(beamTarget);
  }
  const silver=new THREE.Color('#858b94'),daylightSilver=new THREE.Color('#bcc5d2');
  const paintFinishes=materials=>[...new Set(materials)].map(material=>({
    material,home:material.color.clone(),roughness:material.roughness,coat:material.clearcoatRoughness
  }));
  let finishes=paintFinishes(paints);
  function updatePaint(top,daylight,force=false){
    if(!force && overheadFinish.value===top && overheadDaylight.value===daylight)return;
    overheadFinish.value=top;
    overheadDaylight.value=daylight;
    for(const {material,home,roughness,coat} of finishes){
      material.color.lerpColors(home,daylight===1 ? daylightSilver : silver,top);
      material.roughness=THREE.MathUtils.lerp(roughness,.32,top);
      material.clearcoatRoughness=THREE.MathUtils.lerp(coat,.15,top);
    }
  }
  // Shadow maps update on demand. Seed them on the first vehicle draw, after the probes and rig are ready.
  renderer.shadowMap.needsUpdate=true;
  const pivot=new THREE.Vector3(),direction=new THREE.Spherical();
  const homeRadius=Math.hypot(16.682194,-.043,16.893775);
  const homeYaw=Math.atan2(16.682194,16.893775),homePolar=Math.acos(-.043/homeRadius);
  let lastFrameKey=null;
  let yaw=0,pitch=0,pendingYaw=0,pendingPitch=0,aspect=1,topWeight=0,lastLight,ended=false;
  return {
    setVehicleState(state){
      access.setTargets(state);
      const {lights}=state;
      const on=lights.lowBeam||lights.highBeam||lights.position;
      const litBeam=lights.lowBeam||lights.highBeam;
      if(lastLight===on && beamTarget===litBeam)return;
      lastLight=on;beamTarget=litBeam;lastLampTime=performance.now();
      invalidate();
    },
    setPointer(p){
      if(!p.dragging||topWeight>.999)return;
      pendingYaw-=Math.PI*p.deltaX*aspect;pendingPitch-=Math.PI*p.deltaY;
    },
    render(frame){
      sceneVisible=frame.present;
      if(ended||!sceneVisible||!frame.panes.vehicle.opacity)return;
      const pane=frame.panes.vehicle,top=frame.camera.topWeight;
      aspect=pane.width/pane.height;topWeight=top;
      const scale=frame.display.scale;
      const w=Math.max(1,Math.round(pane.width*scale)),h=Math.max(1,Math.round(pane.height*scale));
      // Keep the buffer during the split animation; CSS scales it. Reallocate once at rest.
      if(frame.settled||canvas.dataset.sized!=='true'){
        const ratio=renderer.getPixelRatio();
        if(canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio))renderer.setSize(w,h,false);
        canvas.dataset.sized='true';
      }
      const step=.14;
      yaw+=pendingYaw*step;pitch+=pendingPitch*step;pendingYaw*=1-step;pendingPitch*=1-step;
      pitch=THREE.MathUtils.clamp(pitch,.025-homePolar,Math.PI*.505-homePolar);
      const polar=THREE.MathUtils.lerp(homePolar+pitch,.035,top);
      direction.set(homeRadius,polar,THREE.MathUtils.lerp(homeYaw,Math.PI,top)+yaw*(1-top));
      pivot.set(0,THREE.MathUtils.lerp(1.143,.58,top),0);
      camera.position.setFromSpherical(direction).add(pivot);camera.lookAt(pivot);camera.aspect=aspect;
      // Sketch three-pane composition: a 600 px car in the 628 x 980 vehicle pane.
      camera.fov=THREE.MathUtils.radToDeg(2*Math.atan(THREE.MathUtils.lerp(36/120*homeRadius,4.94,top)/(2*homeRadius*aspect)));
      camera.updateProjectionMatrix();
      camera.projectionMatrix.elements[8]=-2*.02383937*frame.weights.single;
      camera.projectionMatrix.elements[9]=-2*.03145617*aspect*(1-top);
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
      const motion=access.advance(performance.now());
      if(motion.changed){
        renderer.shadowMap.needsUpdate=true;
        if(!motion.moving)detail?.contact.update(true);
      }
      // A returning settings/app surface may expose the identical preserved buffer.
      const lampsMoving=advanceLamps(performance.now());
      const daylight=Number(frame.theme==='light' && top>0);
      const frameKey=[w,h,daylight,canvas.width,canvas.height,yaw,pitch,top,frame.weights.single,lastLight,lampProgress,beamProgress].join(',');
      // Activation of a warmed iframe may leave the existing frame identical.
      scheduleDetail();
      if(frameKey===lastFrameKey && !lampsMoving && !motion.changed && !motion.moving && !renderer.shadowMap.needsUpdate)return;
      lastFrameKey=frameKey;
      updatePaint(top,daylight);
      detail?.updateHeadlights(camera);
      renderer.render(scene,camera);
      detail?.render();
      if(!presented && !renderer.getContext().isContextLost()){
        presented=true;
        releaseWarmup();
        onFirstFrame?.();
        scheduleDetail();
      }
      if(lampsMoving||motion.moving||Math.abs(pendingYaw)+Math.abs(pendingPitch)>.00008)invalidate();
    },
    dispose(){
      if(ended)return;
      ended=true;
      clearTimeout(refinementTimer);
      clearTimeout(detailTimer);
      connection?.removeEventListener?.('change',scheduleDetail);
      releaseWarmup();
      releaseTree(scene);
      releaseStartup();
      preparedDetail?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    }
  };
}

import * as THREE from 'three';

// Raw half-float RGBA texels from the original filtered cube-UV targets, stored losslessly.
export async function loadPreparedLighting(signal) {
  signal.throwIfAborted();
  const worker=new Worker(new URL('./lighting-worker.js?v=vehicle-startup-1',import.meta.url),{type:'module'});
  let abort;
  const {meta,arrays}=await new Promise((resolve,reject)=>{
    abort=()=>reject(signal.reason);
    signal.addEventListener('abort',abort,{once:true});
    worker.onmessage=({data})=>data.error?reject(Error(data.error)):resolve(data);
    worker.onerror=e=>reject(Error(e.message));
    worker.postMessage(null);
  }).finally(()=>{signal.removeEventListener('abort',abort);worker.terminate();});
  const textures={};
  for(const [key,spec] of Object.entries(meta.targets)){
    const texture=new THREE.DataTexture(arrays[key],spec.w,spec.h,THREE.RGBAFormat,THREE.HalfFloatType);
    texture.mapping=THREE.CubeUVReflectionMapping;
    texture.colorSpace=spec.cs;
    texture.minFilter=spec.min;
    texture.magFilter=spec.mag;
    // After upload the GPU owns the pixels. Context loss remounts the scene and
    // decodes the source again; do not retain four full CPU-side probe buffers.
    texture.onUpdate=()=>{texture.image.data=null;texture.onUpdate=null;};
    texture.needsUpdate=true;
    textures[key]=texture;
  }
  const position=new THREE.Vector3(...meta.probe),boxMin=new THREE.Vector3(...meta.min),boxMax=new THREE.Vector3(...meta.max);
  const paint={texture:textures.paint,position};
  const probe={texture:textures.base,position,boxMin,boxMax,visual09PaintBackground:paint};
  return {environment:textures.env,texture:textures.base,probe,wheelProbe:{...probe,texture:textures.wheel},dispose:()=>Object.values(textures).forEach(t=>t.dispose())};
}

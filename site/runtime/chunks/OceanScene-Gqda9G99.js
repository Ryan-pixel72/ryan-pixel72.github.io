import{A as e,C as t,D as n,I as r,L as i,P as a,S as o,b as s,c,g as l,k as u,m as d,n as f,o as p,s as m,w as h,y as g}from"./vendor-three-C1Qcwpnq.js";import{createWakeSimulation as ee}from"./WakeSimulation-B8aCyxpg.js";var _=`
// Simplex 3D Noise
// by Ian McEwan, Stefan Gustavson (https://github.com/stegu/webgl-noise)
vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - 1. + 3.0 * C.xxx;

  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 1.0 / 7.0;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;function v(v){let y=window.matchMedia(`(max-width: 767px)`).matches||window.matchMedia(`(pointer: coarse)`).matches&&window.innerWidth<=1024?128:256,b=1.1,x=.4,S=1.7,C=-.4,w=.55,T=1.8,E=1.2,D=6.28,O=.7,k=v.clientWidth||window.innerWidth,A=v.clientHeight||window.innerHeight,j=new m({antialias:!0,alpha:!1,powerPreference:`high-performance`});j.setSize(k,A),j.setPixelRatio(Math.min(window.devicePixelRatio,1)),j.toneMapping=4,j.toneMappingExposure=1,j.outputColorSpace=u,j.setClearColor(136246,1),j.domElement.style.visibility=`hidden`,v.appendChild(j.domElement);let M=new e,N=new t(35,k/A,.1,5e3);N.position.set(0,80,10),N.up.set(0,1,0);let P=new f(N,j.domElement);P.enableRotate=!1,P.enablePan=!0,P.enableZoom=!0,P.minDistance=8,P.maxDistance=120;let F=new c(16777215,.9);M.add(F);let I=Math.sin(D)*26,L=Math.cos(D)*26,R=new l(16777215,3.9);R.position.set(I,53.3,L),M.add(R);let z=(e=>new URL(`/`,e).href)(import.meta.url),B=new a,V=e=>new Promise((t,n)=>{B.load(e,t,void 0,n)}),te=performance.now(),H=null,U=!0,W=!1,G=new IntersectionObserver(e=>{W=e[0].isIntersecting});G.observe(v);let K=null,q=null,J=null,Y=null,X=null,Z=null,Q=null,$=null;v.controls=v.controls||{},v.controls.fov===void 0&&(v.controls.fov=35),v.controls.zoomFactor===void 0&&(v.controls.zoomFactor=8),v.controls.wakeCenterY===void 0&&(v.controls.wakeCenterY=-.4),v.controls.wakeSpeed===void 0&&(v.controls.wakeSpeed=50),v.controls.height===void 0&&(v.controls.height=1.7),v.controls.overlayStrength===void 0&&(v.controls.overlayStrength=1),v.controls.overlayBrightness===void 0&&(v.controls.overlayBrightness=T),v.controls.overlaySaturation===void 0&&(v.controls.overlaySaturation=E),v.controls.overlayScale===void 0&&(v.controls.overlayScale=1),v.controls.radialGlowStrength===void 0&&(v.controls.radialGlowStrength=1),v.controls.sunHighlightKnee===void 0&&(v.controls.sunHighlightKnee=.25),v.controls.sunHighlightCompression===void 0&&(v.controls.sunHighlightCompression=4),v.controls.wakeSmoothing===void 0&&(v.controls.wakeSmoothing=w),v.controls.debugWakeBounds===void 0&&(v.controls.debugWakeBounds=!1),v.controls.minDistance===void 0&&(v.controls.minDistance=8),v.controls.maxDistance===void 0&&(v.controls.maxDistance=94.3),Promise.all([V(`${z}images/ocean/water-normal.webp`),V(`${z}images/ocean/ocean-envmap.webp`),V(`${z}images/ocean/ocean-overlay.webp`)]).then(async([e,t,a])=>{if(!U){e.dispose(),t.dispose(),a.dispose();return}let c=new p(j);c.compileEquirectangularShader(),X=t,t.colorSpace=u,t.mapping=303,j.initTexture(t),Z=c.fromEquirectangular(t).texture,M.environment=Z,M.environmentRotation.y=1.47,c.dispose(),Y=e,Y.wrapS=Y.wrapT=n,Y.generateMipmaps=!1,Y.minFilter=g,Y.magFilter=g,Y.anisotropy=16,Y.center.set(.5,.5),Y.rotation=1.2,Y.repeat.set(68,68),j.initTexture(Y),Q=a,Q.colorSpace=u,Q.generateMipmaps=!1,Q.minFilter=g,Q.magFilter=g,Q.anisotropy=1,Q.needsUpdate=!0,j.initTexture(Q),$=ee(j,{resolution:y,bounds:60,shipWidth:2.2/60,shipLength:11/60,shipSpeed:65,wakeIntensity:x,snoiseChunk:_,noiseScale:b,smoothing:w});let l={uTime:{value:0},uTopColor:{value:new d(`#193653`)},uBottomColor:{value:new d(`#021436`)},uHeightmap:{value:$.getHeightmapTexture()},uHeightScale:{value:S},uWakeZoneSize:{value:60},uFoamThreshold:{value:.83},uFoamIntensity:{value:.2},uWashFoam:{value:.75},uWakeIntensity:{value:x},uEdgeFade:{value:.25},uFoamEnabled:{value:!0},uWakeOffsetY:{value:C},uOceanSpeed:{value:.9},uOceanOverlay:{value:Q},uResolution:{value:j.getDrawingBufferSize(new r)},uOverlayResolution:{value:new r(Q.image?.width||1920,Q.image?.height||1280)},uOverlayBrightness:{value:T},uOverlaySaturation:{value:E},uOverlayScale:{value:v.controls.overlayScale},uOverlayStrength:{value:1},uRadialGlowStrength:{value:v.controls.radialGlowStrength},uSunHighlightKnee:{value:v.controls.sunHighlightKnee},uSunHighlightCompression:{value:v.controls.sunHighlightCompression},uDebugWakeBounds:{value:v.controls.debugWakeBounds}};q=new o({color:new d(`#204462`),roughness:0,metalness:.61,normalMap:Y,normalScale:new r(O,O)}),q.onBeforeCompile=e=>{Object.assign(e.uniforms,l),e.vertexShader=`#define NOISE_SCALE ${b.toFixed(1)}\n`+e.vertexShader,e.fragmentShader=`#define NOISE_SCALE ${b.toFixed(1)}\n`+e.fragmentShader,e.vertexShader=`
        #define BOUNDS 60.0
        uniform float uTime;
        uniform sampler2D uHeightmap;
        uniform float uHeightScale;
        uniform float uWakeOffsetY;
        uniform float uOceanSpeed;
        varying float vWakeHeight;
        varying vec2 vWakeUv;

        varying vec2 vOceanUv;
        varying vec3 vOceanWorldPosition;

        ${_}

        ${e.vertexShader}
      `.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        vOceanUv = uv;
        vOceanWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;

        // Wake GPU sample (offset longitudinally to keep wave simulation aligned with ship translation offset)
        vec2 wakeUv = vec2(0.5 + position.x / BOUNDS, 0.5 + (position.y - uWakeOffsetY) / BOUNDS);
        vec4 heightData = texture2D(uHeightmap, wakeUv);
        float wakeHeight = heightData.r * uHeightScale;

        // Calculate Wave Displacement
        float elevation = snoise(vec3(position.x * 0.01 * NOISE_SCALE, position.y * 0.01 * NOISE_SCALE, uTime * 0.5 * uOceanSpeed)) * 0.15;
        elevation += snoise(vec3(position.x * 0.02 * NOISE_SCALE, position.y * 0.02 * NOISE_SCALE, uTime * 1.0 * uOceanSpeed)) * 0.05;

        // V-shaped wake damping zone to calm ambient waves behind the ship (local Y = world Z)
        vec2 p_damp = vec2(position.x, position.y - uWakeOffsetY);
        float depth_damp = max(0.0, p_damp.y);
        float wakeHalfWidth = 2.2 + depth_damp * 0.28;
        float dampEnvelope = smoothstep(wakeHalfWidth, wakeHalfWidth * 0.35, abs(p_damp.x)) * smoothstep(24.0, 0.0, depth_damp);

        // Bow fade and boundary fade
        dampEnvelope *= smoothstep(-1.5, 0.0, p_damp.y);
        dampEnvelope *= smoothstep(0.0, 0.08, wakeUv.x) * smoothstep(0.0, 0.08, 1.0 - wakeUv.x)
                      * smoothstep(0.0, 0.08, wakeUv.y) * smoothstep(0.0, 0.08, 1.0 - wakeUv.y);

        // Damp ambient waves by 85% inside the wake channel
        elevation *= (1.0 - dampEnvelope * 0.85);

        transformed.z += elevation + wakeHeight;
        vWakeHeight = wakeHeight;
        vWakeUv = wakeUv;
        `),e.fragmentShader=`
        #define WAKE_RESOLUTION ${y.toFixed(1)}
        #define WAKE_NORMAL_STRENGTH 2.5
        uniform sampler2D uHeightmap;
        uniform float uHeightScale;
        uniform float uWakeOffsetY;
        uniform float uOceanSpeed;
        uniform sampler2D uOceanOverlay;
        uniform vec2 uResolution;
        uniform vec2 uOverlayResolution;
        uniform float uOverlayBrightness;
        uniform float uOverlaySaturation;
        uniform float uOverlayScale;
        uniform float uOverlayStrength;
        uniform float uRadialGlowStrength;
        uniform float uSunHighlightKnee;
        uniform float uSunHighlightCompression;
        uniform bool uDebugWakeBounds;
        uniform float uFoamThreshold;
        uniform float uFoamIntensity;
        uniform float uWashFoam;
        uniform float uWakeIntensity;
        uniform float uEdgeFade;
        uniform bool uFoamEnabled;
        varying float vWakeHeight;
        varying vec2 vWakeUv;

        uniform float uTime;
        uniform vec3 uTopColor;
        uniform vec3 uBottomColor;

        varying vec2 vOceanUv;
        varying vec3 vOceanWorldPosition;

        // Global variables to pass foam calculations from color_fragment to PBR chunks
        float foamFactor = 0.0;
        float edgeAlpha = 0.0;

        float blendLum(vec3 color) {
          return dot(color, vec3(0.3, 0.59, 0.11));
        }

        float blendSat(vec3 color) {
          return max(max(color.r, color.g), color.b) - min(min(color.r, color.g), color.b);
        }

        vec3 clipBlendColor(vec3 color) {
          float lum = blendLum(color);
          float minChannel = min(min(color.r, color.g), color.b);
          float maxChannel = max(max(color.r, color.g), color.b);

          if (minChannel < 0.0) {
            color = lum + ((color - lum) * lum) / max(lum - minChannel, 0.00001);
          }
          if (maxChannel > 1.0) {
            color = lum + ((color - lum) * (1.0 - lum)) / max(maxChannel - lum, 0.00001);
          }
          return color;
        }

        vec3 setBlendLum(vec3 color, float lum) {
          return clipBlendColor(color + (lum - blendLum(color)));
        }

        vec3 setBlendSat(vec3 color, float sat) {
          float minChannel = min(min(color.r, color.g), color.b);
          float maxChannel = max(max(color.r, color.g), color.b);
          if (maxChannel <= minChannel) return vec3(0.0);
          return (color - minChannel) * sat / (maxChannel - minChannel);
        }

        vec3 saturationBlend(vec3 backdrop, vec3 source) {
          return setBlendLum(setBlendSat(backdrop, blendSat(source)), blendLum(backdrop));
        }

        vec3 linearToSrgb(vec3 color) {
          vec3 low = color * 12.92;
          vec3 high = 1.055 * pow(max(color, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
          return mix(low, high, step(vec3(0.0031308), color));
        }

        vec3 srgbToLinear(vec3 color) {
          vec3 low = color / 12.92;
          vec3 high = pow((max(color, vec3(0.0)) + 0.055) / 1.055, vec3(2.4));
          return mix(low, high, step(vec3(0.04045), color));
        }

        vec2 coverTextureUv(vec2 screenUv, vec2 screenSize, vec2 textureSize) {
          float screenAspect = screenSize.x / max(screenSize.y, 1.0);
          float textureAspect = textureSize.x / max(textureSize.y, 1.0);
          vec2 visibleRange = vec2(1.0);

          if (screenAspect > textureAspect) {
            visibleRange.y = textureAspect / screenAspect;
          } else {
            visibleRange.x = screenAspect / textureAspect;
          }

          return (screenUv - 0.5) * visibleRange + 0.5;
        }

        float radialGradientAlpha(vec2 screenUv, vec2 center, vec2 screenSize) {
          vec2 metric = vec2(screenSize.x / max(screenSize.y, 1.0), 1.0);
          vec2 point = screenUv * metric;
          vec2 origin = center * metric;

          float farthestCorner = max(
            max(distance(origin, vec2(0.0, 0.0)), distance(origin, vec2(metric.x, 0.0))),
            max(distance(origin, vec2(0.0, 1.0)), distance(origin, vec2(metric.x, 1.0)))
          );

          float stopRadius = max(farthestCorner * 0.35, 0.0001);
          return clamp(1.0 - distance(point, origin) / stopRadius, 0.0, 1.0) * 0.15;
        }

        ${_}

        ${e.fragmentShader}
      `.replace(`#include <color_fragment>`,`
        #include <color_fragment>

        float fluidNoise = snoise(vec3(vOceanWorldPosition.xz * 0.01 * NOISE_SCALE, uTime * 0.5));
        vec3 baseColor = mix(uTopColor, uBottomColor, 0.5 + fluidNoise * 0.05);

        foamFactor = 0.0;
        float vFoam = 0.0;
        // Foam only exists around the hull and in the widening trail behind it.
        // Keep this gate substantially smaller than the full 60x60 simulation.
        vec2 foamGateOrigin = vec2(0.5, 0.5 + uWakeOffsetY / 60.0);
        float foamGateDepth = vWakeUv.y - foamGateOrigin.y;
        float foamGateFront = -0.15;
        float foamGateBack = 0.4;
        float foamGateHullHalfWidth = 0.05;
        float foamGateSideExpansion = 0.3;
        float foamGateHalfWidth = foamGateHullHalfWidth
                                + max(foamGateDepth, 0.0) * foamGateSideExpansion;
        bool insideWake = foamGateDepth >= foamGateFront
                       && foamGateDepth <= foamGateBack
                       && abs(vWakeUv.x - foamGateOrigin.x) <= foamGateHalfWidth;
        if (uFoamEnabled && insideWake) {
           vec2 cellSize = 1.0 / vec2(WAKE_RESOLUTION);
           float hVal = texture2D(uHeightmap, vWakeUv).x;
           float hL = texture2D(uHeightmap, vWakeUv + vec2(-cellSize.x, 0.0)).x;
           float hR = texture2D(uHeightmap, vWakeUv + vec2(cellSize.x, 0.0)).x;
           float hU = texture2D(uHeightmap, vWakeUv + vec2(0.0, cellSize.y)).x;
           float hD = texture2D(uHeightmap, vWakeUv + vec2(0.0, -cellSize.y)).x;

           // Discrete Laplacian (curvature). It is strongly negative at wave peaks.
           float laplacian = (hL + hR + hU + hD) - 4.0 * hVal;
           float crest = max(0.0, -laplacian) * 38.0;

           // Stretched coordinate mapping to create elongated foam streaks in the direction of travel (smaller 2.4x scale)
           vec2 foamUv = vec2(vOceanWorldPosition.x * 2.4, vOceanWorldPosition.z * 0.32);

           // Ridge noise octaves (1.0 - abs(snoise)) to simulate thin soap bubble walls
           float n1 = 1.0 - abs(snoise(vec3(foamUv * 1.5, uTime * 0.15)));
           float n2 = 1.0 - abs(snoise(vec3(foamUv * 3.5 + vec2(0.0, uTime * 0.4), uTime * 0.25)));
           float n = (n1 * 0.6 + n2 * 0.4);

           // Fine grains/filaments stretched even more longitudinally (finer 30.0x scale)
           vec2 fineUv = vec2(vOceanWorldPosition.x * 30.0, vOceanWorldPosition.z * 2.0);
           float fineNoise = snoise(vec3(fineUv + vec2(0.0, uTime * 1.0), uTime * 0.5)) * 0.5 + 0.5;
           float fineFoam = smoothstep(0.4, 0.75, fineNoise);

           // Dynamic threshold that lowers downstream to let foam stay on spreading, decaying wave crests
           float distBehindShip = max(0.0, vWakeUv.y - 0.6);
           float dynamicThreshold = uFoamThreshold * clamp(1.0 - distBehindShip * 0.95, 0.4, 1.0);
           float erodedThreshold = dynamicThreshold * (1.7 - n * 1.1);

           // Generate foam at wave crests
           foamFactor = smoothstep(erodedThreshold, erodedThreshold + 0.08, crest);

           // Shred the foam into organic, long filaments using the fine foam streaks and cellular noise
           foamFactor *= fineFoam * n * 2.2;

           // Fade out the wave crest foam much slower downstream to let it spread outwards
           float foamFade = smoothstep(0.55, 0.10, distBehindShip);
           foamFactor *= foamFade;

           foamFactor *= uFoamIntensity;

           // --- ANALYTICAL SIDE FOAM ---
           vec2 p = (vWakeUv - vec2(0.5, 0.5 + uWakeOffsetY / 60.0)) * 16.0;
           float depth = max(0.0, p.y);

           // Width factor expands the side foam in a beautiful V-shape (tighter growth rate 0.06)
           float widthFactor = 0.70 + depth * 0.06;
           float normX = p.x / widthFactor;

           // vMask defines the two side wave crests (sharper exponent 18.0)
           float vMask = exp(-pow(abs(normX) - 0.45, 2.0) * 18.0);
           float fadeOut = smoothstep(12.0, 0.0, depth) * smoothstep(-0.5, 0.2, p.y);

           // Ridge noise for bubbles (using meters coordinate p, scaled up to 5.8 for very small bubbles)
           vec2 fuv = p * 5.8;
           fuv.y -= uTime * 0.3 * uOceanSpeed;
           fuv.y *= mix(1.0, 0.15, smoothstep(3.0, 12.0, depth));

           float foamNoiseVal = 0.0;
           foamNoiseVal += 0.5000 * (1.0 - abs(snoise(vec3(fuv, uTime * 0.036))));
           foamNoiseVal += 0.2500 * (1.0 - abs(snoise(vec3(fuv * 2.1, -uTime * 0.36))));
           foamNoiseVal += 0.1250 * (1.0 - abs(snoise(vec3(fuv * 4.3, uTime * 0.45))));

           float vBubbles = smoothstep(0.55, 0.85, foamNoiseVal) * mix(1.0, fineFoam * 1.5, smoothstep(0.0, 6.0, depth));

           float shape = (fadeOut * 0.7) + (n * 0.5);
           float foamArea = smoothstep(0.55, 0.9, shape);
           float dissipation = mix(1.0, foamArea, smoothstep(1.5, 9.0, depth));

           vFoam = vMask * vBubbles * dissipation * fadeOut;
           vFoam *= smoothstep(-0.5, 0.2, p.y);

           // Modulate the analytical side foam by the GPGPU physical wave height and curvature
           vFoam *= smoothstep(-0.05, 0.25, crest + hVal * 0.5);

           // Combine GPGPU foam with analytical side foam
           foamFactor = max(foamFactor, vFoam * uFoamIntensity * 1.2);

           // Direct turbulent wash foam that expands laterally (V-shape) as it drifts behind the ship
           float distBehind = max(0.0, vWakeUv.y - 0.6);
           if (distBehind > 0.0) {
               float washHalfWidth = 0.03 + distBehind * 0.15;
               float distFromCenter = abs(vWakeUv.x - 0.5);
               float washEnvelope = smoothstep(washHalfWidth, washHalfWidth * 0.25, distFromCenter);
               float washNoise = n * fineFoam;
               float washFade = smoothstep(0.32, 0.02, distBehind);
               float washFoamVal = washEnvelope * washNoise * washFade * uWashFoam * 0.4;
               foamFactor = max(foamFactor, washFoamVal * uFoamIntensity);
           }
        }

        edgeAlpha = smoothstep(0.0, uEdgeFade, vWakeUv.x) * smoothstep(0.0, uEdgeFade, 1.0 - vWakeUv.x)
                        * smoothstep(0.0, uEdgeFade, vWakeUv.y) * smoothstep(0.0, uEdgeFade, 1.0 - vWakeUv.y);

        vec3 foamColor = vec3(0.88, 0.94, 0.97);
        vec2 p_color = (vWakeUv - vec2(0.5, 0.5 + uWakeOffsetY / 60.0)) * 16.0;
        float depth_color = max(0.0, p_color.y);
        vec3 currentFoamColor = mix(vec3(1.0), vec3(0.545, 0.714, 0.871), clamp(depth_color / 9.0, 0.0, 1.0));
        vec3 mixedFoamColor = mix(foamColor, currentFoamColor, clamp(vFoam * 2.0, 0.0, 1.0));

        float finalFoamVal = clamp(foamFactor * edgeAlpha, 0.0, 1.0);
        baseColor = mix(baseColor, mixedFoamColor, finalFoamVal);

        // Runtime diagnostic: tint the calculated foam gate and draw its exact
        // boundary. Disabled by default and removable without recompiling.
        if (uDebugWakeBounds && insideWake) {
          float distanceToSide = foamGateHalfWidth - abs(vWakeUv.x - foamGateOrigin.x);
          float distanceToFront = foamGateDepth - foamGateFront;
          float distanceToBack = foamGateBack - foamGateDepth;
          float distanceToBoundary = min(distanceToSide, min(distanceToFront, distanceToBack));
          float boundaryWidth = clamp(
            max(fwidth(vWakeUv.x), fwidth(vWakeUv.y)) * 1.25,
            0.0005,
            0.003
          );
          float boundaryLine = 1.0 - smoothstep(0.0, boundaryWidth, distanceToBoundary);
          baseColor = mix(baseColor, vec3(0.0, 0.8, 0.25), 0.18);
          baseColor = mix(baseColor, vec3(1.0, 0.08, 0.02), boundaryLine);
        }

        diffuseColor = vec4(baseColor, diffuseColor.a);
        `).replace(`#include <normal_fragment_maps>`,`#ifdef USE_NORMALMAP_TANGENTSPACE
           vec2 wakeDiff = vOceanWorldPosition.xz - vec2(0.0, uWakeOffsetY);
           float depth = max(0.0, -wakeDiff.y);
           float widthFactor = 2.5 + depth * 0.25;
           float normX = wakeDiff.x / widthFactor;
           float pushForce = normX * exp(-normX * normX * 2.0);
           float pushY = exp(-normX * normX * 2.0);
           float wakeLengthVal = 60.0;
           float fadeOut = smoothstep(wakeLengthVal, 0.0, depth) * smoothstep(-6.0, 3.0, wakeDiff.y);
           float partingStrength = 2.2 * uWakeIntensity;

           vec2 uvOffset = vec2(
               -pushForce * partingStrength * fadeOut,
               -pushY * (partingStrength * 0.5) * fadeOut
           ) * 0.002;

           vec3 mapN1 = texture2D(normalMap, vNormalMapUv + vec2(-uTime * 0.02 * uOceanSpeed, -uTime * 0.01 * uOceanSpeed) + uvOffset).xyz * 2.0 - 1.0;
           mapN1.xy *= normalScale;

           vec3 mapN2 = texture2D(normalMap, vNormalMapUv * 2.0 + vec2(uTime * 0.01 * uOceanSpeed, -uTime * 0.015 * uOceanSpeed) + uvOffset * 2.0).xyz * 2.0 - 1.0;
           mapN2.xy = -mapN2.xy;
           mapN2.xy *= normalScale;

           vec3 oceanNormal = vec3(mapN1.xy + mapN2.xy, mapN1.z * mapN2.z);

           vec2 p_damp = vec2(wakeDiff.x, -wakeDiff.y);
           float depth_damp = max(0.0, p_damp.y);
           float wakeHalfWidth = 2.2 + depth_damp * 0.28;
           float dampEnvelope = smoothstep(wakeHalfWidth, wakeHalfWidth * 0.35, abs(p_damp.x)) * smoothstep(24.0, 0.0, depth_damp);

           dampEnvelope *= smoothstep(-1.5, 0.0, p_damp.y);
           dampEnvelope *= smoothstep(0.0, 0.08, vWakeUv.x) * smoothstep(0.0, 0.08, 1.0 - vWakeUv.x)
                         * smoothstep(0.0, 0.08, vWakeUv.y) * smoothstep(0.0, 0.08, 1.0 - vWakeUv.y);

           oceanNormal.xy *= (1.0 - dampEnvelope * 0.85);

           vec2 normCellSize = 3.2 / vec2(WAKE_RESOLUTION);
           float normHL = texture2D(uHeightmap, vWakeUv + vec2(-normCellSize.x, 0.0)).x;
           float normHR = texture2D(uHeightmap, vWakeUv + vec2(normCellSize.x, 0.0)).x;
           float normHU = texture2D(uHeightmap, vWakeUv + vec2(0.0, normCellSize.y)).x;
           float normHD = texture2D(uHeightmap, vWakeUv + vec2(0.0, -normCellSize.y)).x;

           vec3 wakeNormal = vec3(
               (normHL - normHR) * WAKE_NORMAL_STRENGTH * uHeightScale,
               (normHD - normHU) * WAKE_NORMAL_STRENGTH * uHeightScale,
               0.0
           );

           float normEdgeAlpha = smoothstep(0.0, uEdgeFade, vWakeUv.x) * smoothstep(0.0, uEdgeFade, 1.0 - vWakeUv.x)
                           * smoothstep(0.0, uEdgeFade, vWakeUv.y) * smoothstep(0.0, uEdgeFade, 1.0 - vWakeUv.y);

           vec3 combinedNormal = oceanNormal + wakeNormal * normEdgeAlpha * 1.1;

           normal = normalize(tbn * normalize(combinedNormal));
         #endif`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
         roughnessFactor = mix(roughnessFactor, 0.97, clamp(foamFactor * edgeAlpha, 0.0, 1.0));`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
         metalnessFactor = mix(metalnessFactor, 0.0, clamp(foamFactor * edgeAlpha, 0.0, 1.0));`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>

         // Compress only the sun/direct-light peaks. This preserves the wave
         // normals and environment reflections while preventing white clipping.
         float directSpecularPeak = max(
           max(reflectedLight.directSpecular.r, reflectedLight.directSpecular.g),
           reflectedLight.directSpecular.b
         );
         if (directSpecularPeak > uSunHighlightKnee) {
           float excess = directSpecularPeak - uSunHighlightKnee;
           float compressedPeak = uSunHighlightKnee + excess / (1.0 + uSunHighlightCompression * excess);
           reflectedLight.directSpecular *= compressedPeak / max(directSpecularPeak, 0.00001);
         }`).replace(`#include <opaque_fragment>`,`vec2 overlayScreenUv = gl_FragCoord.xy / uResolution;
         overlayScreenUv.y = 1.0 - overlayScreenUv.y;
         vec2 overlayUv = coverTextureUv(overlayScreenUv, uResolution, uOverlayResolution);
         overlayUv = (overlayUv - 0.5) / max(uOverlayScale, 0.0001) + 0.5;
         vec3 overlayColor = texture2D(uOceanOverlay, overlayUv).rgb;

         // CSS equivalent: brightness(180%) saturate(120%). Clamping here
         // reproduces the colour clipping that gives the source its saturation.
         overlayColor = clamp(overlayColor * uOverlayBrightness, 0.0, 1.0);
         float overlayLum = dot(overlayColor, vec3(0.213, 0.715, 0.072));
         overlayColor = clamp(mix(vec3(overlayLum), overlayColor, uOverlaySaturation), 0.0, 1.0);

         vec3 overlayBackdrop = linearToSrgb(clamp(outgoingLight, 0.0, 1.0));
         vec3 overlayBlended = saturationBlend(overlayBackdrop, overlayColor);
         overlayBlended = mix(overlayBackdrop, overlayBlended, uOverlayStrength);

         vec3 radialGlowColor = vec3(0.0, 160.0 / 255.0, 1.0);
         float radialAlphaA = radialGradientAlpha(overlayScreenUv, vec2(0.25, 0.35), uResolution) * uRadialGlowStrength;
         float radialAlphaB = radialGradientAlpha(overlayScreenUv, vec2(0.75, 0.35), uResolution) * uRadialGlowStrength;
         float radialAlphaC = radialGradientAlpha(overlayScreenUv, vec2(0.50, 0.70), uResolution) * uRadialGlowStrength;
         overlayBlended = mix(overlayBlended, radialGlowColor, clamp(radialAlphaA, 0.0, 1.0));
         overlayBlended = mix(overlayBlended, radialGlowColor, clamp(radialAlphaB, 0.0, 1.0));
         overlayBlended = mix(overlayBlended, radialGlowColor, clamp(radialAlphaC, 0.0, 1.0));

         vec3 overlayBlendedLinear = srgbToLinear(clamp(overlayBlended, 0.0, 1.0));
         vec3 hdrResidual = max(outgoingLight - 1.0, 0.0);
         outgoingLight = overlayBlendedLinear + hdrResidual;

         #include <opaque_fragment>`),q.userData.shader=e},K=new h(2e3,2e3,150,150),J=new s(K,q),J.rotation.x=-Math.PI/2,M.add(J);let f=performance.now(),m=0,D=!1,k=120,A=1/60,F=performance.now(),I=0,L=0,R=v.controls.wakeSpeed??65,z=v.controls.wakeSmoothing,B=(e,t)=>{e.value!==t&&(e.value=t)};function V(){if(!U)return;H=requestAnimationFrame(V);let e=performance.now();if(!(W||k>0)){F=e,I=0,j.clear();return}m++,!D&&v.controls&&(D=!0);let t=v.parentElement,n=t?t.querySelector(`.fps-val`):null,r=t?t.querySelector(`.ms-val`):null,a=e-F;if(r&&(r.textContent=a.toFixed(1)+`ms`),e-f>=1e3){let t=Math.round(m*1e3/(e-f));n&&(n.textContent=t),m=0,f=e}let o=(performance.now()-te)/1e3,s=Math.min((e-F)/1e3,.05);F=e,I+=s,l.uTime.value=o;let c=65,u=S,d=C;v.controls&&(v.controls.wakeSpeed!==void 0&&(c=v.controls.wakeSpeed),v.controls.height!==void 0&&(u=v.controls.height),v.controls.wakeCenterY!==void 0&&(d=v.controls.wakeCenterY)),c!==R&&($.setShipSpeed(c),R=c),v.controls.wakeSmoothing!==z&&($.setSmoothing(v.controls.wakeSmoothing),z=v.controls.wakeSmoothing),B(l.uHeightScale,u),B(l.uWakeOffsetY,d),B(l.uOverlayStrength,v.controls.overlayStrength),B(l.uOverlayBrightness,v.controls.overlayBrightness),B(l.uOverlaySaturation,v.controls.overlaySaturation),B(l.uOverlayScale,v.controls.overlayScale),B(l.uRadialGlowStrength,v.controls.radialGlowStrength),B(l.uSunHighlightKnee,v.controls.sunHighlightKnee),B(l.uSunHighlightCompression,v.controls.sunHighlightCompression),B(l.uDebugWakeBounds,!!v.controls.debugWakeBounds);let p=new i(0,0,d),h=0;for(;I>=A&&h<3;)L+=A,$.update(p,A,L),I-=A,h++;if(h===3&&(I=Math.min(I,A)),h>0&&(l.uHeightmap.value=$.getHeightmapTexture(),k=Math.max(0,k-h)),P.update(),v.controls&&(v.controls.fov!==void 0&&N.fov!==v.controls.fov&&(N.fov=v.controls.fov,N.updateProjectionMatrix()),v.controls.zoomFactor!==void 0)){let e=(v.clientWidth||window.innerWidth)/(v.clientHeight||window.innerHeight),t=1;e>1&&(t=1920/1080/e),N.position.y=v.controls.zoomFactor*t,N.position.z=.01,N.lookAt(0,0,0),N.updateProjectionMatrix()}j.render(M,N)}let G=v.controls.wakeCenterY??C;$.setShipSpeed(R),$.setSmoothing(z),$.update(new i(0,0,G),A,0),l.uWakeOffsetY.value=G,l.uHeightmap.value=$.getHeightmapTexture();try{j.compileAsync?await j.compileAsync(M,N):j.compile(M,N)}catch(e){if(!U)return;console.warn(`[OceanScene] Async shader precompile failed; falling back to synchronous compile.`,e),j.compile(M,N)}U&&(j.render(M,N),j.domElement.style.visibility=`visible`,V())}).catch(e=>{console.error(`[OceanScene] Error preloading assets:`,e)});function ne(){let e=v.clientWidth||window.innerWidth,t=v.clientHeight||window.innerHeight;N.aspect=e/t,N.updateProjectionMatrix(),j.setSize(e,t),q?.userData.shader&&j.getDrawingBufferSize(q.userData.shader.uniforms.uResolution.value)}return window.addEventListener(`resize`,ne),()=>{U=!1,H&&cancelAnimationFrame(H),G.disconnect(),window.removeEventListener(`resize`,ne),P.dispose(),K&&K.dispose(),q&&q.dispose(),Y&&Y.dispose(),X&&X.dispose(),Z&&Z.dispose(),Q&&Q.dispose(),$&&$.dispose(),j.dispose(),j.getContext().getExtension(`WEBGL_lose_context`)?.loseContext(),j.domElement&&j.domElement.parentNode&&j.domElement.parentNode.removeChild(j.domElement),console.log(`[OceanScene] 🧹 Cleaned up Ocean scene successfully`)}}export{v as renderScene};
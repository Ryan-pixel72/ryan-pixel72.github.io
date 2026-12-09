import * as THREE from 'three';
import { readExactVehicleBytes } from './vehicle-download-v3.js';
export const detailTextures={lightsBump:null,wheelBump:null};
function configureBump(texture, name){
  Object.assign(texture, {
    name,
    colorSpace: THREE.NoColorSpace,
    flipY: false,
    anisotropy: 8,
    wrapS: THREE.ClampToEdgeWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter
  });
  texture.needsUpdate=true;
  return texture;
}

export async function loadExactWheelTexture(name, signal) {
  const loader = new THREE.TextureLoader();
  async function load(filename) {
    let blob;
    if (filename.endsWith('.webp')) {
      const bytes = await readExactVehicleBytes(filename, signal);
      blob = new Blob([bytes], { type: 'image/webp' });
    } else {
      const response = await fetch(new URL(filename, import.meta.url), { signal, priority: 'low' });
      if (!response.ok) throw new Error('无法读取 ' + filename);
      blob = await response.blob();
    }
    const url = URL.createObjectURL(blob);
    try {
      const texture = await loader.loadAsync(url);
      if (signal?.aborted) {
        texture.dispose();
        signal.throwIfAborted();
      }
      return texture;
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  try {
    return await load(`${name}-exact.webp`);
  } catch (error) {
    signal?.throwIfAborted();
    return load(`${name}.png`);
  }
}

export async function loadWheelDetailTexture(signal){
  if (!detailTextures.wheelBump) {
    const texture = await loadExactWheelTexture('wheel-bump', signal);
    detailTextures.wheelBump = configureBump(texture, 'Original_WheelBMP_8192');
  }
}

export async function loadVehicleLightDetail(root){
  let embedded;
  root.traverse(mesh=>{
    if(!embedded && mesh.isMesh && mesh.material?.name==='WEB_LightsTex' && mesh.material.map?.name==='LightsBMP'){
      embedded=mesh.material.map;
    }
  });
  // LightsBMP in the GLB is byte-for-byte identical to lights-bump.jpg. A
  // separate texture can interpret the shared decoded pixels as linear data.
  const texture=embedded?.clone() ?? await new THREE.TextureLoader().loadAsync('/hmi-assets/vehicle/lights-bump.jpg');
  detailTextures.lightsBump = configureBump(texture, 'Original_LightsBMP_4096');
}

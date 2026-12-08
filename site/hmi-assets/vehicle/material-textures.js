import * as THREE from 'three';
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

export async function loadWheelDetailTexture(){
  const texture = await new THREE.TextureLoader().loadAsync('/hmi-assets/vehicle/wheel-bump.png');
  detailTextures.wheelBump = configureBump(texture, 'Original_WheelBMP_8192');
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

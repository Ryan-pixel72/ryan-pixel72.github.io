import * as THREE from 'three';
export const detailTextures={lightsBump:null,wheelBump:null};
export async function loadDetailTextures(){
 const loader=new THREE.TextureLoader();
 const [light,wheel]=await Promise.all([loader.loadAsync('/hmi-assets/vehicle/lights-bump.jpg'),loader.loadAsync('/hmi-assets/vehicle/wheel-bump.png')]);
 wheel.name='Original_WheelBMP_8192';wheel.flipY=false;wheel.colorSpace=THREE.NoColorSpace;wheel.anisotropy=8;wheel.needsUpdate=true;detailTextures.wheelBump=wheel;
 light.name='Original_LightsBMP_4096';light.flipY=false;light.colorSpace=THREE.NoColorSpace;light.anisotropy=8;light.needsUpdate=true;detailTextures.lightsBump=light;
}

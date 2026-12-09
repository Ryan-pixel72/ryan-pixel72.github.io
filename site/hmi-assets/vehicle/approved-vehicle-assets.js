import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { MeshoptDecoder } from './meshopt-decoder.js';

const base = new URL('.', import.meta.url);
async function fetchAsset(name, signal, priority) {
  const response = await fetch(new URL(name, base), { signal, priority });
  if (!response.ok) throw new Error('无法读取车辆资源 ' + name);
  return response;
}
async function unpack(name, signal) {
  const payload = await (await fetchAsset(name, signal, 'low')).arrayBuffer();
  const prefix = new Uint8Array(payload);
  if (prefix[0] !== 31 || prefix[1] !== 139) return payload;
  return new Response(new Blob([payload]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

export async function loadApprovedVehicle(signal) {
  const loader = new GLTFLoader();
  if (MeshoptDecoder.supported && typeof DecompressionStream === 'function') {
    try {
      const { bytes, parts } = await (await fetchAsset('model-approved.json', signal)).json();
      const buffer = new Uint8Array(bytes);
      await Promise.all(parts.map(async ({ name, offset, bytes }) => {
        const data = await unpack(name, signal);
        if (data.byteLength !== bytes) throw new Error('车辆资源不完整');
        buffer.set(new Uint8Array(data), offset);
      }));
      signal.throwIfAborted();
      const gltf = await loader.setMeshoptDecoder(MeshoptDecoder).parseAsync(buffer.buffer, base.href);
      return { gltf, packed: true };
    } catch (error) {
      signal.throwIfAborted();
      console.warn('改用车辆源文件', error);
    }
  }
  return { gltf: await loadOriginalVehicle(signal), packed: false };
}

export async function loadOriginalVehicle(signal) {
  const { parts, bytes } = await (await fetchAsset('model.json', signal)).json();
  const chunks = await Promise.all(parts.map(async name =>
    new Uint8Array(await (await fetchAsset(name, signal, 'low')).arrayBuffer())));
  const buffer = new Uint8Array(bytes);
  let offset = 0;
  for (const chunk of chunks) {
    buffer.set(chunk, offset);
    offset += chunk.length;
  }
  if (offset !== bytes) throw new Error('车辆资源不完整');
  return new GLTFLoader().parseAsync(buffer.buffer, base.href);
}

export async function loadApprovedSky(signal) {
  const loader = new HDRLoader();
  if (typeof DecompressionStream === 'function') {
    try {
      const { data, width, height, type } = loader.parse(await unpack('sky-approved.hdr.gz', signal));
      const texture = new THREE.DataTexture(data, width, height, THREE.RGBAFormat, type);
      texture.colorSpace = THREE.LinearSRGBColorSpace;
      texture.minFilter = texture.magFilter = THREE.LinearFilter;
      texture.generateMipmaps = false;
      texture.flipY = true;
      texture.needsUpdate = true;
      return texture;
    } catch (error) {
      signal.throwIfAborted();
      console.warn('改用照明源文件', error);
    }
  }
  return loader.loadAsync(new URL('sky.hdr', base).href);
}

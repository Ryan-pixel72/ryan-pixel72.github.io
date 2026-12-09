import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { MeshoptDecoder } from './meshopt-decoder.js';
import { takeVehicleTransfer } from './vehicle-transfer-v2.js';
import { readExactVehicleBytes } from './vehicle-download-v3.js';
import { createExactGeometryExtension } from './exact-geometry.js';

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
      const buffer = await takeVehicleTransfer(signal);
      const gltf = await loader.setMeshoptDecoder(MeshoptDecoder)
        .register(createExactGeometryExtension).parseAsync(buffer, base.href);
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
  try {
    return skyTexture(await decodeSkyImage(signal));
  } catch (error) {
    signal.throwIfAborted();
    console.warn('改用原始 HDR 编码', error);
  }
  if (typeof DecompressionStream === 'function') {
    try {
      return skyTexture(loader.parse(await unpack('sky-approved.hdr.gz', signal)));
    } catch (error) {
      signal.throwIfAborted();
      console.warn('改用照明源文件', error);
    }
  }
  return loader.loadAsync(new URL('sky.hdr', base).href);
}

function skyTexture({ data, width, height, type }) {
  const texture = new THREE.DataTexture(data, width, height, THREE.RGBAFormat, type);
  texture.colorSpace = THREE.LinearSRGBColorSpace;
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.flipY = true;
  texture.needsUpdate = true;
  return texture;
}

async function decodeSkyImage(signal) {
  const bytes = await readExactVehicleBytes('sky-rgbe-exact.webp', signal);
  const image = await createImageBitmap(new Blob([bytes], { type: 'image/webp' }), {
    colorSpaceConversion: 'none',
    premultiplyAlpha: 'none',
  });
  try {
    signal.throwIfAborted();
    const { width } = image;
    const height = Math.floor(image.height * 3 / 4);
    const exponentHeight = Math.ceil(height / 3);
    if (!height || height + exponentHeight !== image.height) {
      throw new Error('RGBE 图像尺寸无效');
    }
    const canvas = new OffscreenCanvas(width, image.height);
    const context = canvas.getContext('2d', { colorSpace: 'srgb', willReadFrequently: true });
    context.drawImage(image, 0, 0);
    const { data: colors } = context.getImageData(0, 0, width, height);
    const { data: exponents } = context.getImageData(0, height, width, exponentHeight);
    canvas.width = canvas.height = 1;

    // Match HDRLoader's original RGBE to RGBA16F conversion for every texel.
    const halfValues = new Uint16Array(256 * 256);
    for (let exponent = 0; exponent < 256; exponent++) {
      const scale = 2 ** (exponent - 128) / 255;
      for (let color = 0; color < 256; color++) {
        halfValues[(exponent << 8) + color] = THREE.DataUtils.toHalfFloat(Math.min(color * scale, 65504));
      }
    }
    const data = new Uint16Array(colors.length);
    const opaque = THREE.DataUtils.toHalfFloat(1);
    let exponentIndex = 0;
    for (let colorIndex = 0; colorIndex < colors.length; colorIndex += 4) {
      const base = exponents[exponentIndex++] << 8;
      if (exponentIndex % 4 === 3) exponentIndex++;
      data[colorIndex] = halfValues[base + colors[colorIndex]];
      data[colorIndex + 1] = halfValues[base + colors[colorIndex + 1]];
      data[colorIndex + 2] = halfValues[base + colors[colorIndex + 2]];
      data[colorIndex + 3] = opaque;
    }
    return { data, width, height, type: THREE.HalfFloatType };
  } finally {
    image.close();
  }
}

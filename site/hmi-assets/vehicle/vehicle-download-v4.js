const directory = new URL('.', import.meta.url);
const cacheName = 'portfolio-cockpit-vehicle-exact-v2';
// Only these public, immutable binaries may use a second route. The URL
// and digest refer to the same release. All JS stays on the original host.
const mirrorBase = 'https://gcore.jsdelivr.net/gh/Ryan-pixel72/ryan-pixel72.github.io@8f823cf/site/hmi-assets/vehicle/';
const fingerprints = {
  'vehicle-exact-v3-1.glb.gz': '8145a2d48ab75e4f7925c8e08dc73e383d623ca25104ecc0fb77d2aeaea17b77',
  'vehicle-exact-v3-2.glb.gz': 'a894885c0657031e2ec8b1e50cfca07ecbb46c5285f79bee9b37e682cb962223',
  'vehicle-exact-v3-3.glb.gz': '8d2308317f09c64e9f28d5ab216450012bf7dc77b23cb74e5fa45efca20b6971',
  'vehicle-exact-v2-4.glb.gz': '7f21577e5d5c5b7665f3cfc8e34f299dda13578ebbabf8124ecba85429e39a15',
  'vehicle-exact-v2-5.glb.gz': '05ec88224fd97bd194bb3c654b6e2d0044a2a803ff7c36bb9dc16e1ba0d67759',
  'optics-187d17b5a132.bin': '187d17b5a132d92a478d7a5a99f13831253cb912da8a4d44e651e72a1788e835',
  'sky-rgbe-exact.webp': 'd5fc98a8c3372f56e2c4de219ef2f297e9aaa9ba394236ebacdcdffe71a1f825',
  'wheel-bump-r8-v1.bin': '5f9bcd481aec5c1ef23eafe40db1c2a0cd28ad544bba256ec95fe71d9bfcd95b',
  'wheel-reflection-r8-v1.bin': 'd7112b44fd3e9cf23610221c3b8c134a28066eb1b73eed128050d0261b59fe81',
};
const publicSite = globalThis.location?.hostname === 'ryan-pixel72.github.io';
// Limit head-of-line blocking on the public host. Fast connections can
// expand once the browser has actually received at least 2 MB in a second.
let originSlots = publicSite ? 2 : 4;
let slowOrigin = false;
let mirrorBusy = 0;
// Share a full cold start across two hosts. Each file still downloads just
// once. Expand the secondary lane only after a verified response or measured
// progress. Keep single-file warming and cache hits on the original path.
let mirrorSlots = 1;
let mirrorProven = false;
let mirrorFailed = false;

async function checkMirror(bytes, digest) {
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  if (Array.from(hash, n => n.toString(16).padStart(2, '0')).join('') !== digest) {
    throw new Error('车辆备用资源校验失败');
  }
}

const interrupted = new Map();
const active = new Map();
const receivedByName = new Map();
// Only network misses use a slot. Reading all cached parts in parallel is
// important on repeat visits. Avoid starving smaller optics files and opening
// a dozen competing streams on a single mobile connection.
let inFlight = 0;
const queue = [];
function pump() {
  while (queue.length) {
    const canOffload = !mirrorFailed && mirrorBusy < mirrorSlots &&
      (slowOrigin || mirrorProven || (originSlots === 2 && inFlight >= originSlots));
    const index = inFlight < originSlots ? 0 : canOffload ? queue.findIndex(job => job.mirror) : -1;
    if (index < 0) return;
    const [job] = queue.splice(index, 1);
    job.signal?.removeEventListener('abort', job.abort);
    const mirror = job.mirror && !mirrorFailed && mirrorBusy < mirrorSlots &&
      (job.retry || inFlight >= originSlots || (slowOrigin && mirrorProven && mirrorBusy < inFlight));
    if (mirror) mirrorBusy++;
    else inFlight++;
    job.resolve(mirror);
  }
}
function acquire(signal, mirror, retry) {
  requireActive(signal);
  return new Promise((resolve, reject) => {
    const job = { signal, mirror, retry, resolve, abort() {
      const index = queue.indexOf(job);
      if (index < 0) return;
      queue.splice(index, 1);
      reject(signal.reason ?? new DOMException('Request cancelled', 'AbortError'));
    }};
    queue.push(job);
    signal?.addEventListener('abort', job.abort, { once: true });
    pump();
  });
}
let cachePromise;

async function readCacheWithinBudget(pending) {
  let timeout;
  try {
    return await Promise.race([pending, new Promise(resolve => { timeout = setTimeout(() => resolve(null), 650); })]);
  } finally {
    clearTimeout(timeout);
  }
}

export function requireActive(signal) {
  if (signal?.aborted) throw signal.reason ?? new DOMException('Request cancelled', 'AbortError');
}

export function vehicleDownloadProgress(files) {
  let loaded = 0;
  let total = 0;
  for (const [name, bytes] of files) {
    loaded += Math.min(bytes, receivedByName.get(name) ?? 0);
    total += bytes;
  }
  return { loaded, total };
}

export async function hasCachedVehicleAssets(names) {
  try {
    const cache = await assetCache();
    if (!cache) return false;
    // Enumerate request keys only. Reading a Response for each part would
    // open the full model twice before the renderer has asked for its bytes.
    const keys = await readCacheWithinBudget(cache.keys());
    if (!keys) return false;
    const present = new Set(keys.map(key => key.url));
    return names.every(name => present.has(new URL(name, directory).href));
  } catch {
    return false;
  }
}

function reportBytes(url, bytes) {
  receivedByName.set(url.slice(url.lastIndexOf('/') + 1), bytes);

}

export async function decodeVehicleGzip(buffer) {
  const bytes = new Uint8Array(buffer);
  if (bytes[0] !== 31 || bytes[1] !== 139) return buffer;
  if (typeof DecompressionStream === 'function') {
    try {
      const stream = new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip'));
      return await new Response(stream).arrayBuffer();
    } catch {
      // Older engines can expose a stream constructor with limited format support.
    }
  }
  const { gunzipSync } = await import('./vehicle-inflate-v1.js');
  const decoded = gunzipSync(bytes);
  return decoded.buffer.slice(decoded.byteOffset, decoded.byteOffset + decoded.byteLength);
}

function assetCache() {
  cachePromise ??= readCacheWithinBudget(Promise.resolve().then(() => globalThis.caches?.open(cacheName))).catch(() => null);
  return cachePromise;
}

async function cachedBytes(cache, url, expectedBytes) {
  try {
    const response = await readCacheWithinBudget(cache?.match(url));
    if (!response) return null;
    const bytes = await response.arrayBuffer();
    const required = expectedBytes ?? Number(response.headers.get('Content-Length'));
    if (bytes.byteLength === required && required > 0) return bytes;
    await cache.delete(url);
  } catch {
    // An unavailable browser cache must not prevent opening the cockpit.
  }
  return null;
}

function remember(cache, url, bytes) {
  if (!cache || !bytes.byteLength) return;
  const headers = { 'Content-Length': String(bytes.byteLength) };
  cache.put(url, new Response(bytes, { headers })).catch(() => {});
}

function rangeMatches(response, record, expectedBytes) {
  if (response.status !== 206) return false;
  const range = /^bytes (\d+)-(\d+)\/(\d+)$/.exec(response.headers.get('Content-Range') ?? '');
  if (!range) return false;
  const [, start, end, total] = range.map(Number);
  return start === record.received && end === total - 1 && total === (expectedBytes ?? record.total) &&
    (!record.etag || response.headers.get('ETag') === record.etag);
}

async function download(url, signal, priority, expectedBytes, cache, progress, mirror) {
  const route = mirror ? mirrorBase + mirror : url;
  const options = mirror ? { credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error' } : {};
  const startFresh = () => ({ chunks: [], received: 0, total: expectedBytes });
  const partial = interrupted.get(url);
  // Never append unverified bytes to a resumable original part.
  let record = mirror && partial ? { ...partial, chunks: partial.chunks.slice(), etag: null }
    : partial ?? startFresh();
  try {
    let response;
    if (record.received && record.total > record.received) {
      const headers = { Range: `bytes=${record.received}-` };
      // Only combine a partial origin response with a mirror range if
      // the entire reconstructed file will be verified before use.
      if (record.etag && !record.etag.startsWith('W/')) headers['If-Range'] = record.etag;
      response = await fetch(route, { ...options, headers, signal, priority, cache: 'no-store' });
      if (!rangeMatches(response, record, expectedBytes)) {
        record = startFresh();
        if (response.status !== 200) {
          response.body?.cancel().catch(() => {});
          response = undefined;
        }
      }
    }
    response ??= await fetch(route, { ...options, signal, priority });
    if (!response.ok) {
      const error = new Error(`无法读取车辆资源 (${response.status})`);
      error.retryable = [408, 425, 429].includes(response.status) || response.status >= 500;
      throw error;
    }
    const encoding = response.headers.get('Content-Encoding');
    if (!response.body || (encoding && encoding !== 'identity')) {
      interrupted.delete(url);
      const bytes = await response.arrayBuffer();
      if (mirror) await checkMirror(bytes, fingerprints[mirror]);
      reportBytes(url, expectedBytes ?? bytes.byteLength);
      // Fetch has removed HTTP compression. Compare the decoded payload
      // against the manifest, not the encoded Content-Length header.
      if (expectedBytes === undefined || expectedBytes === bytes.byteLength) remember(cache, url, bytes);
      return bytes;
    }
    if (!record.received) {
      reportBytes(url, 0);
      record.total ??= Number(response.headers.get('Content-Length')) || undefined;
      record.etag = response.headers.get('ETag');
    }

    const reader = response.body.getReader();
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        record.chunks.push(value);
        record.received += value.byteLength;
        progress();
        reportBytes(url, record.received);
      }
    } finally {
      reader.releaseLock();
    }
    if (record.total !== undefined && record.received !== record.total) {
      const error = new Error('车辆资源不完整');
      error.retryable = true;
      throw error;
    }

    const bytes = new Uint8Array(record.received);
    let offset = 0;
    for (const chunk of record.chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    interrupted.delete(url);
    if (mirror) await checkMirror(bytes, fingerprints[mirror]);
    remember(cache, url, bytes);
    return bytes.buffer;
  } catch (error) {
    if (mirror && partial) interrupted.set(url, partial);
    else if (!mirror && record.received > 0 && record.total > record.received) interrupted.set(url, record);
    else interrupted.delete(url);
    throw error;
  }
}

async function downloadWithRetry(url, signal, priority, expectedBytes) {
  const cache = await assetCache();
  const stored = await cachedBytes(cache, url, expectedBytes);
  requireActive(signal);
  if (stored) {
    reportBytes(url, stored.byteLength);
    return stored;
  }

  const name = url.slice(url.lastIndexOf('/') + 1);
  const canMirror = publicSite &&
    globalThis.crypto?.subtle && Object.prototype.hasOwnProperty.call(fingerprints, name) && !navigator.connection?.saveData;
  let triedMirror = false;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    requireActive(signal);
    if (navigator.onLine === false && attempt > 0) {
      await new Promise(resolve => {
        const resume = () => {
          clearTimeout(timeout);
          window.removeEventListener('online', resume);
          signal?.removeEventListener('abort', resume);
          resolve();
        };
        const timeout = setTimeout(resume, 15000);
        window.addEventListener('online', resume);
        signal?.addEventListener('abort', resume, { once: true });
      });
      requireActive(signal);
    }
    const mirror = await acquire(signal, canMirror && !triedMirror, attempt > 0) ? name : null;
    if (mirror) triedMirror = true;
    const controller = new AbortController();
    const abort = () => controller.abort(signal?.reason);
    signal?.addEventListener('abort', abort, { once: true });
    // Give a resumed request a longer window. Never count time spent in
    // the queue, background tab or cache lookup against the network.
    const started = performance.now();
    let lastByte = started;
    const initial = receivedByName.get(name) ?? 0;
    const progress = () => { lastByte = performance.now(); };
    let stalled = false;
    const watchdog = setInterval(() => {
      if (globalThis.document?.hidden) { progress(); return; }
      const elapsed = performance.now() - started;
      const transferred = (receivedByName.get(name) ?? 0) - initial;
      if (mirror && mirrorSlots === 1 && elapsed > 900 && transferred > 350000) {
        mirrorSlots = 2;
        pump();
      }
      if (!mirror && originSlots === 2 && !slowOrigin && transferred >= elapsed * 2000) {
        originSlots = 4;
        pump();
      }
      if (canMirror && originSlots === 2 && !slowOrigin && !mirror &&
          elapsed >= 3000 && transferred < elapsed * 650) {
        slowOrigin = true;
        pump();
      }
      const timeout = mirror ? 12000 : attempt ? 60000 : 30000;
      if (performance.now() - lastByte < timeout) return;
      stalled = true;
      controller.abort();
    }, 1000);
    try {
      requireActive(signal);
      const bytes = await download(url, controller.signal, attempt ? 'auto' : priority, expectedBytes, cache, progress, mirror);
      if (mirror) {
        mirrorProven = true;
        mirrorSlots = 2;
      }
      return bytes;
    } catch (error) {
      requireActive(signal);
      if (mirror) {
        // A blocked CDN, wrong content or timeout must not spend the
        // original host's retry. Discard unverified chunks.
        mirrorFailed = true;
        reportBytes(url, interrupted.get(url)?.received ?? 0);
        attempt--;
        continue;
      }
      const transient = stalled || error.retryable || error.name === 'TypeError' || error.name === 'NetworkError';
      if (!transient || attempt) {
        if (stalled) throw new Error('3D 资源连接超时', { cause: error });
        throw error;
      }
    } finally {
      clearInterval(watchdog);
      if (mirror) mirrorBusy--;
      else inFlight--;
      pump();
      signal?.removeEventListener('abort', abort);
    }
  }
}

// Only the immutable, full-quality vehicle files go in this cache. A request
// stopped for another cockpit module retains the bytes already received.
export async function readExactVehicleBytes(name, signal, priority = 'low', expectedBytes) {
  const url = new URL(name, directory).href;
  const previous = active.get(url);
  if (previous) {
    try {
      const bytes = await previous;
      requireActive(signal);
      return bytes;
    } catch {
      requireActive(signal);
      if (active.get(url) === previous) active.delete(url);
      return readExactVehicleBytes(name, signal, priority, expectedBytes);
    }
  }

  requireActive(signal);
  const pending = downloadWithRetry(url, signal, priority, expectedBytes);
  active.set(url, pending);
  try {
    return await pending;
  } finally {
    if (active.get(url) === pending) active.delete(url);
  }
}

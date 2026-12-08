export async function readVehicleAsset(name, format = 'json', options) {
  const response = await fetch(new URL(name, import.meta.url), options);
  if (!response.ok) throw new Error('无法读取车辆资源 ' + name);
  return response[format]();
}

// Scoped to a single renderer so retrying never inherits a rejected fetch.
export function createVehicleAssetCache(signal) {
  const pending = new Map();
  return (name, format = 'json') => {
    const key = format + ':' + name;
    if (!pending.has(key)) {
      pending.set(key, readVehicleAsset(name, format, { signal, priority: 'low' }));
    }
    return pending.get(key);
  };
}

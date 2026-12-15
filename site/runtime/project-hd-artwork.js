const artworkDirectory = "/runtime/media/project-hd/";
const artworkSelector = ".project-atlas-art:not([data-project-hd-bypass])";
const catalogElement = document.querySelector("[data-project-hd-artwork]");

if (catalogElement) {
  loadGalleryArtwork(JSON.parse(catalogElement.textContent));
}

function loadGalleryArtwork(catalog) {
  const viewport = new Map();
  const approaching = new Map();
  const originals = new Map();
  const registered = new Set();
  const byElement = new WeakMap();
  let frame = 0;
  let pending = 0;
  const projected = new Map();
  let atlasReady = false;

  // Start visible HD requests while the atlas is still in flight. Let the
  // browser prioritize the preload, then open more slots once it arrives.
  const isAtlas = ({ name }) => name.startsWith(location.origin + "/runtime/media/project-previews/");
  const revealHdQueue = () => {
    atlasReady = true;
    schedule();
  };
  if (performance.getEntriesByType?.("resource")?.some(isAtlas)) {
    revealHdQueue();
  } else {
    // Keep the visible queue usable even if the overview fails to load.
    const fallback = window.setTimeout(revealHdQueue, 1300);
    if (window.PerformanceObserver?.supportedEntryTypes?.includes("resource")) {
      const observer = new PerformanceObserver(entries => {
        if (!entries.getEntries().some(isAtlas)) return;
        window.clearTimeout(fallback);
        observer.disconnect();
        revealHdQueue();
      });
      try { observer.observe({ type: "resource", buffered: true }); } catch { observer.disconnect(); }
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function observeCandidates(entries, collection) {
    for (const { isIntersecting, target, intersectionRect } of entries) {
      if (isIntersecting && registered.has(target)) collection.set(target, intersectionRect.width * intersectionRect.height);
      else collection.delete(target);
    }
    schedule();
  }

  // WebKit can report zero intersection for visible descendants of a
  // perspective-transformed track. Use its projected screen coordinates.
  const wall = document.querySelector("[data-project-atlas-wall]");
  const measured = !!wall || typeof IntersectionObserver !== "function";
  const manual = { observe() {}, unobserve() {} };
  const visibleObserver = measured ? manual : new IntersectionObserver(entries => observeCandidates(entries, viewport), {
    threshold: [0, 0.2, 0.5, 0.8],
  });
  const nearObserver = measured ? manual : new IntersectionObserver(entries => observeCandidates(entries, approaching), {
    rootMargin: "140px 110px",
  });

  function register(art) {
    if (registered.has(art)) return;
    const source = art.closest("a[href]")?.getAttribute("href");
    const sizes = catalog[source];
    if (!sizes) return;

    let record = originals.get(source);
    if (!record) {
      const [nativeSize, ...variants] = sizes;
      record = {
        variants: [...variants.map(([size, file]) => ({ size, url: artworkDirectory + file })), { size: nativeSize, url: source }],
        elements: new Set(),
        failed: new Set(),
        retried: new Set(),
      };
      originals.set(source, record);
    }
    byElement.set(art, record);
    record.elements.add(art);
    registered.add(art);
    if (record.loaded) display(art, record.loaded);
    visibleObserver.observe(art);
    nearObserver.observe(art);
  }

  function unregister(art) {
    if (!registered.delete(art)) return;
    byElement.get(art)?.elements.delete(art);
    byElement.delete(art);
    visibleObserver.unobserve(art);
    nearObserver.unobserve(art);
    viewport.delete(art);
    approaching.delete(art);
  }

  function visitArtwork(node, callback) {
    if (!(node instanceof Element)) return;
    if (node.matches(artworkSelector)) callback(node);
    node.querySelectorAll(artworkSelector).forEach(callback);
  }

  function display(art, image) {
    art.style.setProperty("--project-hd-image", `url("${image.url}")`);
    art.dataset.projectArtworkResolution = image.size;
  }

  function requestedArtwork(elements) {
    const requests = new Map();
    const isViewport = elements === viewport;
    for (const [art, area] of elements) {
      if (!area || !art.isConnected) continue;
      const record = byElement.get(art);
      if (!record) continue;
      if (record.pending || record.loaded?.size === record.variants[record.variants.length - 1].size) continue;
      const rect = projected.get(art) ?? art.getBoundingClientRect();
      // Use actual projected dimensions, including the wall perspective, before
      // choosing a lossless rendition at or above the visible device pixels.
      const devicePixels = Math.ceil(Math.max(rect.width, rect.height) * devicePixelRatio);
      const required = Math.min(devicePixels, record.variants[record.variants.length - 1].size);
      if (!required || (record.loaded && record.loaded.size >= required)
        || !record.variants.some(variant => variant.size >= required && !record.failed.has(variant.url))) continue;

      // The moving wall may have painted another frame since the intersection
      // observer fired. Measure how much of each card is visible right now.
      const width = Math.max(0, Math.min(innerWidth, rect.right) - Math.max(0, rect.left));
      const height = Math.max(0, Math.min(innerHeight, rect.bottom) - Math.max(0, rect.top));
      const prominent = isViewport && width * height >= rect.width * rect.height / 4;
      const existing = requests.get(record);
      requests.set(record, {
        record,
        required: Math.max(required, existing?.required ?? 0),
        area: Math.max(area, existing?.area ?? 0),
        prominent: prominent || existing?.prominent,
      });
    }
    return [...requests.values()].sort((a, b) => b.area - a.area);
  }

  function request({ record, required }, speculative) {
    if (record.pending) return false;
    const image = record.variants.find(variant => variant.size >= required && !record.failed.has(variant.url));
    if (!image) return false;

    const loader = new Image();
    loader.fetchPriority = speculative ? "low" : "high";
    let ready;
    if (typeof loader.decode !== "function") {
      ready = new Promise((resolve, reject) => {
        loader.onload = resolve;
        loader.onerror = reject;
      });
    }
    loader.src = image.url;
    record.pending = true;
    pending += 1;

    (ready ?? loader.decode()).then(() => {
      record.loaded = image;
      record.elements.forEach(art => display(art, image));
    }).catch(() => {
      // Do not permanently strand a tile on its atlas after a brief outage.
      record.failed.add(image.url);
      if (!record.retried.has(image.url)) {
        record.retried.add(image.url);
        setTimeout(() => {
          record.failed.delete(image.url);
          schedule();
        }, 900);
      }
    }).finally(() => {
      record.pending = false;
      pending -= 1;
      schedule();
    });
    return true;
  }

  function update() {
    frame = 0;
    if (document.hidden || navigator.onLine === false) return;
    if (measured) {
      projected.clear();
      viewport.clear();
      approaching.clear();
      for (const art of registered) {
        const record = byElement.get(art);
        if (record.pending || record.loaded?.size === record.variants[record.variants.length - 1].size) continue;
        const r = art.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        const w = Math.min(innerWidth, r.right) - Math.max(0, r.left);
        const h = Math.min(innerHeight, r.bottom) - Math.max(0, r.top);
        if (w <= -110 || h <= -140) continue;
        projected.set(art, r);
        if (w > 0 && h > 0) viewport.set(art, w * h);
        else approaching.set(art, r.width * r.height);
      }
    }
    const connection = navigator.connection;
    const conservative = connection?.saveData || ["slow-2g", "2g"].includes(connection?.effectiveType);
    // An atlas can take longer to arrive than the originals. Keep it from
    // serializing the first two rows, especially on portrait tablets.
    // The draft wall has up to three visible rows on a laptop. Start all
    // visible tiles together, without waiting for either overview sheet.
    const limit = conservative ? 2 : connection?.effectiveType === "3g" ? 4
      : wall?.dataset.projectGallery === "plane-draft" ? 16 : atlasReady ? 12 : 8;
    const onscreen = requestedArtwork(viewport);
    const prominent = onscreen.filter(candidate => candidate.prominent);
    for (const candidate of [...prominent, ...onscreen.filter(candidate => !candidate.prominent)]) {
      if (pending >= limit) break;
      request(candidate, false);
    }

    // Once the viewport is sharp, prepare one nearby card for the next scroll.
    if (atlasReady && !conservative && !pending && !onscreen.length && navigator.onLine !== false) {
      requestedArtwork(approaching).some(candidate => request(candidate, true));
    }
  }

  document.querySelectorAll(artworkSelector).forEach(register);
  new MutationObserver(changes => {
    for (const { addedNodes, removedNodes } of changes) {
      removedNodes.forEach(node => visitArtwork(node, unregister));
      addedNodes.forEach(node => visitArtwork(node, register));
    }
  }).observe(document.querySelector("main"), { childList: true, subtree: true });

  window.addEventListener("online", () => {
    for (const record of originals.values()) {
      record.failed.clear();
      record.retried.clear();
    }
    schedule();
  });
  if (measured) {
    let scrollTimer;
    window.addEventListener("scroll", () => {
      if (scrollTimer) return;
      scrollTimer = setTimeout(() => {
        scrollTimer = 0;
        schedule();
      }, 80);
    }, { capture: true, passive: true });
  }
  window.addEventListener("pageshow", schedule);
  schedule();
  window.addEventListener("resize", schedule, { passive: true });
  document.addEventListener("visibilitychange", schedule);
  document.addEventListener("focusin", schedule);
  document.addEventListener("pointerover", schedule, { passive: true });
  navigator.connection?.addEventListener?.("change", schedule);
  // Perspective and hover can enlarge a card without a layout resize.
  if (wall) {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    window.setInterval(() => {
      if (document.hidden || motion.matches) return;
      const bounds = wall.getBoundingClientRect();
      if (bounds.bottom > 0 && bounds.top < innerHeight) schedule();
    }, 500);
  }
}

const artworkDirectory = "/runtime/media/project-hd/";
const artworkSelector = ".project-atlas-art:not([data-project-hd-bypass])";
const catalogElement = document.querySelector("[data-project-hd-artwork]");

if (catalogElement && typeof IntersectionObserver === "function") {
  loadGalleryArtwork(JSON.parse(catalogElement.textContent));
}

function loadGalleryArtwork(catalog) {
  const viewport = new Map();
  const approaching = new Map();
  const originals = new Map();
  const registered = new Set();
  let frame = 0;
  let pending = 0;
  let approachingPending = false;
  let atlasReady = false;

  // Give the existing overview preload the first paint. One low-priority
  // replacement may already establish its request during that transfer.
  const isAtlas = ({ name }) => name.startsWith(location.origin + "/runtime/media/project-previews/");
  const revealHdQueue = () => {
    atlasReady = true;
    schedule();
  };
  if (performance.getEntriesByType("resource").some(isAtlas)) {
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
      observer.observe({ type: "resource", buffered: true });
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function observeCandidates(entries, collection) {
    for (const { isIntersecting, target, intersectionRect } of entries) {
      if (isIntersecting) collection.set(target, intersectionRect.width * intersectionRect.height);
      else collection.delete(target);
    }
    schedule();
  }

  const visibleObserver = new IntersectionObserver(entries => observeCandidates(entries, viewport), {
    threshold: [0, 0.2, 0.5, 0.8],
  });
  const nearObserver = new IntersectionObserver(entries => observeCandidates(entries, approaching), {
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
      };
      originals.set(source, record);
    }
    record.elements.add(art);
    registered.add(art);
    if (record.loaded) display(art, record.loaded);
    visibleObserver.observe(art);
    nearObserver.observe(art);
  }

  function unregister(art) {
    if (!registered.delete(art)) return;
    originals.get(art.closest("a[href]")?.getAttribute("href"))?.elements.delete(art);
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
      const record = originals.get(art.closest("a[href]")?.getAttribute("href"));
      const rect = art.getBoundingClientRect();
      // Use actual projected dimensions, including the wall perspective, before
      // choosing a lossless rendition at or above the visible device pixels.
      const devicePixels = Math.ceil(Math.max(rect.width, rect.height) * devicePixelRatio);
      const required = Math.min(devicePixels, record.variants.at(-1).size);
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
    loader.fetchPriority = speculative || !atlasReady ? "low" : "auto";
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
    if (speculative) approachingPending = true;

    (ready ?? loader.decode()).then(() => {
      record.loaded = image;
      record.elements.forEach(art => display(art, image));
    }).catch(() => {
      record.failed.add(image.url);
    }).finally(() => {
      record.pending = false;
      pending -= 1;
      if (speculative) approachingPending = false;
      schedule();
    });
    return true;
  }

  function update() {
    frame = 0;
    if (document.hidden) return;
    const connection = navigator.connection;
    const conservative = connection?.saveData || ["slow-2g", "2g"].includes(connection?.effectiveType);
    const limit = atlasReady ? (conservative ? 2 : 6) : 1;
    const onscreen = requestedArtwork(viewport);
    const prominent = onscreen.filter(candidate => candidate.prominent);
    for (const candidate of prominent.length ? prominent : onscreen) {
      if (pending >= limit) break;
      request(candidate, false);
    }

    // Once the viewport is sharp, prepare one nearby card for the next scroll.
    if (atlasReady && !conservative && !onscreen.length && !approachingPending && navigator.onLine !== false) {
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

  window.addEventListener("resize", schedule, { passive: true });
  document.addEventListener("visibilitychange", schedule);
  document.addEventListener("focusin", schedule);
  document.addEventListener("pointerover", schedule, { passive: true });
  navigator.connection?.addEventListener?.("change", schedule);
  // Perspective and hover can enlarge a card without a layout resize.
  if (document.querySelector("[data-project-atlas-wall]")) {
    window.setInterval(() => {
      if (viewport.size && !document.hidden) schedule();
    }, 500);
  }
}

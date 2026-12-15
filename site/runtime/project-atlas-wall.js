import {
  clusterImageSize, depth, getWallLayout, longWallLaneThreshold, parallax, planeScale,
  tileScale, tilt, turn, withLaneVelocities, wrap,
} from "./project-wall-layout.js";

function mountAtlasWall(host) {
  const wall = host.querySelector(".project-drift-wall");
  const fallback = host.querySelector(".project-gallery-static");
  if (!wall || !fallback) return;
  const { fitTop, fitBottom, uniqueCards, imageSize, rowImageSizes } =
    JSON.parse(host.dataset.projectAtlasWall);
  const tileAspect = (imageSize ?? clusterImageSize).height / (imageSize ?? clusterImageSize).width;
  const lanes = withLaneVelocities([...fallback.children].map((lane, index) => ({
    id: index,
    title: lane.getAttribute("aria-label"),
    imageSize: rowImageSizes[index],
    cards: [...lane.children].map((tile, id) => ({ id, tile })),
  })));
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const phases = lanes.map((_, index) => (index * 0.37) % 1);
  const velocities = lanes.map(() => 0);
  const damped = { x: 0, y: 0 };
  const pointer = { x: 0, y: 0 };
  let activeTile;
  let geometry;
  let plane;
  let tracks;
  let periods;
  let visible = false;
  let previousTime = null;
  let frame = null;

  function paint() {
    if (!geometry) return;
    plane.style.transform = `translate(-50%, -50%) scale(${planeScale}) rotateX(${tilt + damped.y}deg) rotateY(${turn + damped.x}deg) translateZ(${-depth}px)`;
    const driftDistance = Math.min(42, geometry.width * 0.035);
    tracks.forEach((track, index) => {
      const phase = phases[index];
      const offset = uniqueCards ? Math.sin(phase * 2 * Math.PI) * driftDistance : -phase * periods[index];
      track.style.transform = uniqueCards
        ? `translateX(-50%) translate3d(${offset}px, 0, 0)`
        : `translate3d(${offset}px, 0, 0)`;
    });
  }

  function animate(time) {
    const dt = previousTime === null ? 0 : Math.min(0.05, (time - previousTime) / 1000);
    previousTime = time;
    const hoveredLane = activeTile ? Number(activeTile.dataset.lane) : -1;
    if (hoveredLane === -1) {
      const damp = 1 - Math.exp(-dt / 0.12);
      damped.x += (pointer.x * parallax * 8 - damped.x) * damp;
      damped.y += (-pointer.y * parallax * 8 - damped.y) * damp;
    }
    geometry.rows.forEach((lane, index) => {
      if (hoveredLane === index) {
        velocities[index] = 0;
        return;
      }
      const ease = 1 - Math.exp(-dt / 0.28);
      velocities[index] += (lane.velocity - velocities[index]) * ease;
      phases[index] = wrap(phases[index] + velocities[index] * dt / periods[index], 1);
    });
    paint();
    frame = requestAnimationFrame(animate);
  }

  function syncAnimation() {
    if (visible && geometry && !motion.matches) {
      if (frame === null) frame = requestAnimationFrame(animate);
    } else if (frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
      previousTime = null;
    }
  }

  function setActiveTile(tile) {
    if (tile === activeTile) return;
    activeTile?.classList.remove("is-active");
    activeTile = tile;
    activeTile?.classList.add("is-active");
  }

  function layout() {
    if (motion.matches) {
      wall.hidden = true;
      fallback.hidden = false;
      syncAnimation();
      return;
    }
    const width = host.clientWidth;
    if (width === 0 || width === geometry?.width) {
      if (geometry && width > 0) {
        wall.hidden = false;
        fallback.hidden = true;
      }
      syncAnimation();
      return;
    }

    geometry = getWallLayout(width, lanes, tileAspect, uniqueCards);
    setActiveTile(undefined);
    const { gap, tileWidth } = geometry;
    const driftDistance = Math.min(42, width * 0.035);
    wall.style.setProperty("--dw-extra-height", `${geometry.extraHeight}px`);
    wall.style.setProperty("--dw-extension-height", `${geometry.extensionHeight}px`);
    wall.style.setProperty("--dw-projection-rise", `${geometry.projectionRise}px`);
    wall.style.setProperty("--dw-perspective", `${geometry.wallPerspective}px`);
    if (!fitBottom && lanes.length > longWallLaneThreshold) {
      wall.style.setProperty("--dw-bottom-fade-inset", "calc(var(--dw-base-height) * 0.47)");
    }
    wall.style.removeProperty("--dw-top-inset");
    wall.style.removeProperty("--dw-content-height");

    plane = document.createElement("div");
    plane.className = "project-drift-wall__plane";
    plane.style.setProperty("--dw-tile-width", `${tileWidth}px`);
    plane.style.setProperty("--dw-gap", `${gap}px`);
    plane.style.setProperty("--dw-overscan", `${geometry.overscan}px`);
    periods = [];
    tracks = geometry.rows.map((row, index) => {
      const lane = document.createElement("div");
      lane.className = "project-drift-wall__lane";
      lane.setAttribute("role", "group");
      lane.setAttribute("aria-label", row.title);
      lane.style.setProperty("--dw-tile-height", `${row.tileHeight}px`);
      const track = document.createElement("div");
      track.className = "project-drift-wall__track";
      const period = row.cards.length * (tileWidth + gap);
      periods.push(uniqueCards ? 2 * Math.PI * driftDistance : period);
      const copies = uniqueCards ? 1 : Math.max(2, Math.ceil(geometry.laneWidth / period) + 1);
      for (let copy = 0; copy < copies; copy++) {
        row.cards.forEach(({ tile }) => {
          const link = tile.cloneNode(true);
          const art = link.firstElementChild;
          const inner = document.createElement("span");
          inner.className = "project-drift-wall__inner";
          inner.append(art);
          link.replaceChildren(inner);
          link.className = "project-drift-wall__tile";
          link.dataset.lane = index;
          if (copy) {
            link.tabIndex = -1;
            link.setAttribute("aria-hidden", "true");
          }
          track.append(link);
        });
      }
      lane.append(track);
      plane.append(lane);
      return track;
    });
    wall.replaceChildren(plane);
    wall.hidden = false;
    paint();

    if (fitBottom) {
      const projected = plane.getBoundingClientRect();
      const wallTop = wall.getBoundingClientRect().top;
      const topInset = fitTop ? Math.max(0, Math.ceil(wallTop - projected.top) + 24) : 0;
      if (topInset) wall.style.setProperty("--dw-top-inset", `${topInset}px`);
      wall.style.setProperty("--dw-content-height", `${Math.ceil(projected.bottom - wallTop) + topInset + 24}px`);
    }
    fallback.hidden = true;
    syncAnimation();
  }

  function showLayout() {
    try {
      layout();
    } catch (error) {
      geometry = undefined;
      wall.hidden = true;
      fallback.hidden = false;
      syncAnimation();
      console.warn("Unable to initialize project gallery motion", error);
    }
  }

  function followPointer(event) {
    if (event.pointerType === "touch") return;
    const rect = wall.getBoundingClientRect();
    pointer.x = (event.clientX - rect.left) / rect.width - 0.5;
    pointer.y = (event.clientY - rect.top) / rect.height - 0.5;
    setActiveTile(event.target.closest(".project-drift-wall__tile") ?? undefined);
  }

  wall.addEventListener("pointerover", followPointer);
  wall.addEventListener("pointermove", followPointer);
  wall.addEventListener("pointerleave", () => {
    pointer.x = 0;
    pointer.y = 0;
    const focusedTile = wall.querySelector(".project-drift-wall__tile:focus-visible");
    setActiveTile(focusedTile ?? undefined);
  });
  wall.addEventListener("focusin", event => {
    if (event.target.matches(":focus-visible")) setActiveTile(event.target);
  });
  wall.addEventListener("focusout", event => {
    if (event.target === activeTile) setActiveTile(undefined);
  });
  fallback.style.setProperty("--dw-tile-scale", tileScale);
  if (motion.addEventListener) motion.addEventListener("change", showLayout);
  else motion.addListener(showLayout);
  // Changing projected height inside the observer triggers another delivery
  // in WebKit. Only width affects geometry. Coalesce rotations in one frame.
  let resizeFrame;
  new ResizeObserver(() => {
    if (resizeFrame || host.clientWidth === geometry?.width) return;
    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = undefined;
      showLayout();
    });
  }).observe(host);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncAnimation();
  }).observe(wall);
  showLayout();
}

if (window.ResizeObserver && window.IntersectionObserver && window.CSS?.supports("width", "1cqw")) {
  document.querySelectorAll("[data-project-atlas-wall]").forEach(mountAtlasWall);
}

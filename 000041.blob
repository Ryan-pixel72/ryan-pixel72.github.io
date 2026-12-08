import {
  l as viewport,
  o as updateScrollTriggers,
  t as smoothScroll,
} from "./lenis-6J_bP97L.js";

function scrollToFragment() {
  const fragment = window.location.hash.slice(1);
  let id = fragment;
  try {
    id = decodeURIComponent(fragment);
  } catch {
    // Keep literal IDs containing a percent sign addressable as well.
  }

  const target = id ? document.getElementById(id) : null;
  if (!target) {
    scrollToTop();
    return;
  }

  // The project index aligns these anchors to the start of their whole grid
  // once its hero layout is ready. A second pass would scroll past its heading.
  const showcase = target.closest(".portfolio-project-showcase");
  if (showcase && (showcase.id === id || showcase.getAttribute("aria-labelledby") === id)) return;

  const align = () => smoothScroll.scrollTo(target, { offset: 0 });
  let attempts = 0;
  const correctAlignment = () => {
    if (!target.isConnected || attempts >= 6 ||
        Math.abs(target.getBoundingClientRect().top) <= 8) return;

    attempts++;
    align();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setTimeout(correctAlignment, 150));
    });
  };

  align();
  setTimeout(() => requestAnimationFrame(correctAlignment), 200);
}

function scrollToTop(onComplete) {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
  if (viewport.w <= 767) {
    const wrapper = document.querySelector(".body-inner");
    if (wrapper) wrapper.scrollTop = 0;
  }
  smoothScroll.scrollToTop({
    onComplete: () => {
      onComplete?.();
      updateScrollTriggers("refresh");
    },
  });
}

function resetDesktopBodyScroll(delay = 500) {
  setTimeout(() => {
    if (viewport.w <= 767) return;
    Object.assign(document.body.style, {
      overflow: "initial",
      position: "relative",
      maxHeight: "none",
      inset: "auto",
    });
  }, delay);
}

export { scrollToFragment as n, scrollToTop as r, resetDesktopBodyScroll as t };

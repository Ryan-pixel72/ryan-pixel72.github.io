function reinitializeWebflow(transition) {
  const webflow = window.Webflow;
  if (!webflow) return;

  try {
    webflow.destroy();
    webflow.ready();
    webflow.require('ix2')?.init?.();
    for (const module of ['forms', 'slider', 'tabs', 'dropdown', 'navbar']) {
      webflow.require(module)?.ready?.();
    }
    webflow.redraw?.up();
    if (transition?.next?.html) {
      const nextPage = new DOMParser().parseFromString(transition.next.html, 'text/html');
      const pageId = nextPage.documentElement.getAttribute('data-wf-page');
      if (pageId) document.documentElement.setAttribute('data-wf-page', pageId);
    }
  } catch (error) {
    console.warn('Webflow reinit failed:', error);
  }
}

export { reinitializeWebflow };

(() => {
  'use strict';
  const path = location.pathname;
  const analyticsEnabled = location.protocol === 'https:' &&
    location.hostname === 'www.jujitsumaster.com' && path === '/';
  const steps = Object.freeze({
    site_navigation: ['skip-site-information', 'nav-wordmark', 'nav-home', 'nav-about', 'footer-back-home'],
    training_interest: ['nav-train'],
    training_view: ['contact'],
    gallery_interest: ['explore-mosaic'],
    mosaic_ready: ['mosaic'],
    gallery_view: ['sample-photo-grid'],
    instagram_visit: ['portrait-follow', 'training-instagram'],
    photo_open: ['mosaic', 'sample-photo-grid'],
    photo_browse: ['prev-photo', 'next-photo'],
    photo_close: ['photo-viewer'],
    motion_pause: ['portrait-motion-toggle'],
    motion_resume: ['portrait-motion-toggle'],
  });
  const once = new Set();
  const viewSteps = new Set(['mosaic_ready', 'training_view', 'gallery_view']);
  const photoSteps = new Set(['photo_open', 'photo_browse', 'photo_close']);
  window.dantorTrack = (step, elementId, imageId) => {
    if (!analyticsEnabled || !Object.hasOwn(steps, step) || !steps[step].includes(elementId)) return;
    if (viewSteps.has(step)) {
      if (once.has(step)) return;
      once.add(step);
    }
    if (photoSteps.has(step) && !/^sample-(?:0[1-9]|1[01])$/.test(imageId || '')) return;
    window.dataLayer ||= [];
    window.dataLayer.push({
      event: 'dantor_interaction',
      funnel_step: step,
      element_id: elementId,
      image_id: photoSteps.has(step) ? imageId : null,
    });
  };
  if (!analyticsEnabled) return;
  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest('a[data-analytics-step]');
    if (link) window.dantorTrack(link.dataset.analyticsStep, link.id);
  }, true);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < .25) continue;
        const id = entry.target.id;
        window.dantorTrack(id === 'contact' ? 'training_view' : 'gallery_view', id);
        observer.unobserve(entry.target);
      }
    }, {threshold:.25});
    for (const id of ['contact', 'sample-photo-grid']) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
  }
})();

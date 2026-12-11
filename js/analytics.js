(() => {
  'use strict';
  // Only the canonical production origin may load Google or send events.
  if (window.location.origin !== 'https://foundationrenovationcoaching.com' || window.foundationAnalyticsInitialized) return;
  window.foundationAnalyticsInitialized = true;

  const metaScript = document.createElement('script');
  metaScript.src = '/js/meta-pixel.js';
  metaScript.defer = true;
  document.head.appendChild(metaScript);

  const openaiScript = document.createElement('script');
  openaiScript.src = '/js/openai-pixel.js';
  openaiScript.defer = true;
  document.head.appendChild(openaiScript);

  const measurementId = 'G-2HFSPXJEJ8';
  const bookingUrl = 'https://calendar.app.google/AaKjGPcvFGHM815i9';
  const plannerEditions = new Map([
    ['4634891677', 'Excel'],
    ['4636257773', 'Google Sheets'],
    ['4636552136', 'Printable PDF']
  ]);
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  // Let the single config command send the normal initial page_view.
  window.gtag('config', measurementId);

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(tag);

  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href]');
    if (!link) return;
    if (link.getAttribute?.('data-sample-roadmap') === 'alex-morgan') {
      window.gtag('event', 'sample_roadmap_click', {
        page_path: window.location.pathname,
        sample_id: 'alex-morgan'
      });
      return;
    }
    const sampleType = link.getAttribute?.('data-sample-download');
    if (sampleType === 'plan-review' || sampleType === 'bid-review') {
      window.gtag('event', 'sample_download_click', {
        page_path: window.location.pathname,
        sample_id: 'alex-morgan',
        sample_type: sampleType
      });
      return;
    }
    if (link.hostname === 'www.etsy.com' || link.hostname === 'etsy.com') {
      const listingId = link.pathname.match(/^\/listing\/(\d+)(?:\/|$)/)?.[1];
      const edition = plannerEditions.get(listingId);
      if (edition) {
        window.gtag('event', 'planner_etsy_click', {
          planner_edition: edition,
          link_url: link.href
        });
        return;
      }
    }
    if (link.href !== bookingUrl) return;
    const location = link.closest('.site-header') ? 'header'
      : link.closest('.cta-band') ? 'contact_cta'
      : link.closest('.site-footer') ? 'footer'
      : link.closest('section[id]')?.id || 'article_body';
    window.gtag('event', 'discovery_call_click', {
      page_path: window.location.pathname,
      cta_location: location
    });
  });
})();

(() => {
  'use strict';
  // Only the canonical production origin may load Google or send events.
  if (window.location.origin !== 'https://foundationrenovationcoaching.com' || window.foundationAnalyticsInitialized) return;
  window.foundationAnalyticsInitialized = true;

  // Opt this browser out before loading GA. The fragment stays client-side.
  const mode = window.location.hash;
  const testKey = 'foundation-internal-test';
  try {
    if (mode === '#testing-on') window.localStorage.setItem(testKey, '1');
    if (mode === '#testing-off') window.localStorage.removeItem(testKey);
    if (window.localStorage.getItem(testKey) === '1') return;
  } catch {
    // In restricted browsers the opt-out can only apply to this page.
  }
  if (mode === '#testing-on' || mode === '#testing-off') return;

  const measurementId = 'G-2HFSPXJEJ8';
  const bookingUrl = 'https://calendar.app.google/AaKjGPcvFGHM815i9';
  const plannerEditions = new Map([
    ['4634891677', 'Excel'],
    ['4636257773', 'Google Sheets'],
    ['4636552136', 'Printable PDF'],
    ['4646626271', 'Schedule & Gantt – Excel'],
    ['4646628951', 'Schedule & Gantt – Google Sheets'],
    ['4647085574', 'Material Selection & Purchasing – Excel'],
    ['4647088336', 'Material Selection & Purchasing – Google Sheets'],
    ['4647126899', 'Kitchen Renovation Planner – Excel'],
    ['4647119996', 'Kitchen Renovation Planner – Google Sheets'],
    ['4647165706', 'Bathroom Renovation Planner – Excel'],
    ['4647177067', 'Bathroom Renovation Planner – Google Sheets'],
    ['4647819181', 'Home Addition Planner – Excel'],
    ['4647811552', 'Home Addition Planner – Google Sheets'],
    ['4647855344', 'Final Walkthrough & Punch List – Excel'],
    ['4647860470', 'Final Walkthrough & Punch List – Google Sheets'],
    ['4648149738', 'Custom Home Building Planner – Excel'],
    ['4648152268', 'Custom Home Building Planner – Google Sheets']
  ]);
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  // Let the single config command send the normal initial page_view.
  window.gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(tag);

  // Record the first halfway scroll on each long page, including mobile.
  function halfway() {
    const height = document.documentElement.scrollHeight;
    if (window.scrollY <= 0 || height <= window.innerHeight ||
        window.scrollY + window.innerHeight < height / 2) return;
    window.removeEventListener('scroll', halfway);
    window.gtag('event', 'page_halfway', { page_path: window.location.pathname });
  }
  window.addEventListener('scroll', halfway, { passive: true });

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
      const action = sampleType === 'bid-review' ? 'bid_review_sample_click' : 'plan_review_sample_click';
      window.gtag('event', action, {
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

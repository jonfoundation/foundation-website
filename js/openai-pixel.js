(() => {
  'use strict';
  if (window.location.origin !== 'https://foundationrenovationcoaching.com' || window.foundationOpenAIInitialized) return;
  window.foundationOpenAIInitialized = true;
  const key = 'foundation-openai-consent-v1';
  const pixelId = '7HkAkKsxDorArS5mx5cCG2';
  const bookingUrl = 'https://calendar.app.google/AaKjGPcvFGHM815i9';
  let enabled = false;
  const blocked = () => navigator.globalPrivacyControl === true;
  const stored = () => { try { return localStorage.getItem(key); } catch { return null; } };
  function enable() {
    if (enabled || blocked()) return;
    enabled = true;
    if (window.oaiq) { window.oaiq('consent', true); return; }
    const q = window.oaiq = function () { q.q.push(arguments); };
    q.q = [];
    q('consent', true);
    q('init', { pixelId });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://bzrcdn.openai.com/sdk/oaiq.min.js';
    document.head.appendChild(tag);
  }
  function choose(value) {
    try { localStorage.setItem(key, value); } catch { /* Choice applies to this page only. */ }
    if (value === 'accepted' && !blocked()) enable();
    else {
      enabled = false;
      if (window.oaiq) window.oaiq('consent', false);
    }
  }
  function controls() {
    const panel = document.createElement('aside');
    panel.setAttribute('aria-label', 'ChatGPT advertising measurement privacy choices');
    panel.style.cssText = 'position:fixed;top:12px;left:12px;right:12px;max-width:560px;margin-left:auto;z-index:10001;background:#fff;color:#182b36;padding:16px;border:1px solid #637570;border-radius:8px;box-shadow:0 4px 24px #0003;font:15px/1.45 system-ui;';
    const notice = document.createElement('p');
    notice.textContent = blocked() ? 'Your browser’s Global Privacy Control is enabled. ChatGPT advertising measurement is disabled.' : 'Allow ChatGPT advertising measurement? If you accept, OpenAI may receive information about visits and clicks on our Discovery Call and sample Bid Review links, ad identifiers and cookies, and supported customer information detected and hashed in your browser, to measure ads. You can reject or change your choice anytime. This setting is separate from Google Analytics and Meta.';
    panel.appendChild(notice);
    const privacy = document.createElement('a');
    privacy.href = 'https://openai.com/policies/privacy-policy/';
    privacy.target = '_blank'; privacy.rel = 'noopener';
    privacy.textContent = 'OpenAI privacy policy';
    panel.appendChild(privacy);
    const settings = document.createElement('button');
    settings.type = 'button'; settings.textContent = 'ChatGPT ad privacy choices';
    settings.style.cssText = 'padding:0;background:none;color:inherit;border:0;border-radius:0;font:inherit;text-decoration:underline;cursor:pointer;';
    const dismiss = () => { panel.hidden = true; settings.hidden = false; };
    for (const [label,value] of blocked() ? [['Close','rejected']] : [['Reject ChatGPT tracking','rejected'],['Accept ChatGPT tracking','accepted']]) {
      const button = document.createElement('button');
      button.type = 'button'; button.textContent = label;
      button.style.cssText = 'padding:10px;margin:4px;border:1px solid #637570;border-radius:4px;background:#fff;color:#182b36;cursor:pointer;';
      button.addEventListener('click', () => { choose(value); dismiss(); settings.focus(); });
      panel.appendChild(button);
    }
    settings.addEventListener('click', () => { panel.hidden = false; settings.hidden = true; panel.querySelector('button').focus(); });
    const params = new URLSearchParams(window.location.search);
    const fromAd = params.has('oppref') || (params.get('utm_source') === 'chatgpt' && params.get('utm_medium') === 'paid');
    panel.hidden = blocked() || stored() !== null || !fromAd;
    settings.hidden = !panel.hidden;
    document.body.appendChild(panel);
    (document.querySelector('.site-footer .legal') || document.body).appendChild(settings);
  }
  if (stored() === 'accepted' && !blocked()) enable();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', controls, { once: true });
  else controls();
  window.addEventListener('storage', event => {
    if (event.key === key) {
      if (event.newValue !== 'accepted' || blocked()) { enabled = false; if (window.oaiq) window.oaiq('consent', false); }
      window.location.reload();
    }
  });
  document.addEventListener('click', event => {
    if (!enabled || blocked()) return;
    const link = event.target.closest?.('a[href]');
    if (!link) return;
    const name = link.href === bookingUrl ? 'discovery_call_click'
      : link.getAttribute?.('data-sample-download') === 'bid-review' ? 'bid_review_sample_download' : null;
    if (name) window.oaiq('measure', 'custom', { type: 'custom' }, { custom_event_name: name, opt_out: true });
  });
})();

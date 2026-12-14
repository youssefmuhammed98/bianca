/*
 * Anonymous visit counter.
 *
 * One request per app open, sent only after the page has painted and the
 * browser is idle, so it never delays the first paint. It sets no cookie, uses
 * no storage and sends no identifier: the receiving end keeps per-day totals of
 * page, country, browser, system, screen width and referrer, with no way to
 * link them to each other or to a person.
 *
 * Everything here fails silently. Offline, a blocked request, a slow network or
 * a missing site changes nothing the visitor sees.
 *
 * The service worker never caches the endpoint: sw.js returns early for every
 * request to another origin. This file itself is precached with the app.
 */
(function () {
  'use strict';

  // GoatCounter site code. An empty string turns the counter off completely.
  var SITE = 'youssefbianca';
  if (!SITE) return;

  var ENDPOINT = 'https://' + SITE + '.goatcounter.com/count';

  function notAVisitor() {
    // Local previews and local files are not visitors; neither are prerenders,
    // frames, or people who asked their browser not to be counted.
    if (location.protocol === 'file:') return true;
    if (/^(localhost|127\.|10\.|192\.168\.|0\.0\.0\.0$)/.test(location.hostname)) return true;
    if (document.visibilityState === 'prerender') return true;
    if (location !== parent.location) return true;
    if (navigator.doNotTrack === '1' || window.doNotTrack === '1' ||
        navigator.globalPrivacyControl === true) return true;
    return false;
  }

  function send() {
    try {
      if (notAVisitor()) return;
      // index.html and the folder are the same page: one path, one number.
      var path = location.pathname.replace(/index\.html$/, '') || '/';
      var url = ENDPOINT +
        '?p=' + encodeURIComponent(path) +
        '&r=' + encodeURIComponent(document.referrer || '') +
        '&t=' + encodeURIComponent(document.title || '') +
        '&s=' + (window.screen ? screen.width : 0) +
        '&rnd=' + Math.random().toString(36).slice(2, 7);
      if (navigator.sendBeacon && navigator.sendBeacon(url)) return;
      var img = new Image();                 // 1x1 pixel, never added to the page
      img.src = url;
      img.setAttribute('alt', '');
      img.setAttribute('aria-hidden', 'true');
    } catch (e) { /* a counter never breaks the app */ }
  }

  function whenIdle() {
    if (window.requestIdleCallback) requestIdleCallback(send, { timeout: 3000 });
    else setTimeout(send, 1200);
  }

  if (document.readyState === 'complete') whenIdle();
  else window.addEventListener('load', whenIdle, { once: true });
})();

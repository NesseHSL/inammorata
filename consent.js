/* Innamo cookie consent + Google tag (AW-18578278209), using Google Consent Mode v2.
   The tag always loads, but with ad storage DENIED until the visitor accepts: no cookies are
   set, and Google only receives cookieless signals it uses to estimate conversions.
   Accepting switches consent to granted. */
(function () {
  var TAG = 'AW-18578278209', KEY = 'innamo_cookie_consent';
  var GRANTED = { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' };
  var DENIED  = { ad_storage: 'denied',  ad_user_data: 'denied',  ad_personalization: 'denied',  analytics_storage: 'denied' };
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function loadTag(granted) {
    if (window.__innamoTag) return; window.__innamoTag = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('consent', 'default', granted ? GRANTED : DENIED);
    gtag('set', 'ads_data_redaction', true);
    gtag('js', new Date());
    gtag('config', TAG);
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + TAG;
    document.head.appendChild(s);
  }
  function grant() { if (window.gtag) gtag('consent', 'update', GRANTED); }
  function banner() {
    var css = document.createElement('style');
    css.textContent =
      '#innamo-cc{position:fixed;left:20px;right:20px;bottom:20px;max-width:560px;margin:0 auto;z-index:9999;' +
      'background:#2C1810;color:#F3EBDD;padding:22px 24px;box-shadow:0 10px 40px rgba(0,0,0,.25);' +
      'font-family:"EB Garamond",Georgia,serif;font-size:15px;line-height:1.6}' +
      '#innamo-cc p{margin:0 0 16px}' +
      '#innamo-cc .cc-btns{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap}' +
      '#innamo-cc button{font-family:inherit;font-size:11px;letter-spacing:.2em;text-transform:uppercase;' +
      'padding:9px 18px;cursor:pointer;border:1px solid #F3EBDD;background:transparent;color:#F3EBDD}' +
      '#innamo-cc button.cc-yes{background:#B5603A;border-color:#B5603A;color:#fff}' +
      '@media(max-width:600px){#innamo-cc{left:10px;right:10px;bottom:10px;padding:12px 14px;font-size:13px;line-height:1.4}#innamo-cc p{margin:0 0 9px}#innamo-cc .cc-btns{flex-wrap:nowrap}#innamo-cc button{flex:1;padding:9px 8px}}';
    document.head.appendChild(css);
    var d = document.createElement('div'); d.id = 'innamo-cc';
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookie preferences');
    d.innerHTML = '<p>May we use a few cookies to see how people find us through our ads? ' +
      'Nothing is set unless you say yes.</p><div class="cc-btns">' +
      '<button type="button" class="cc-no">Decline</button><button type="button" class="cc-yes">Accept</button></div>';
    document.body.appendChild(d);
    d.querySelector('.cc-yes').onclick = function () { set('granted'); d.remove(); grant(); };
    d.querySelector('.cc-no').onclick = function () { set('denied'); d.remove(); };
  }
  var c = get();
  loadTag(c === 'granted');
  if (c !== 'granted' && c !== 'denied') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner); else banner();
  }
})();

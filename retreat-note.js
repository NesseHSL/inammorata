/* Quiet invitation to the Wine & Wellness Retreat, shown on non-retreat pages.
   Waits until the cookie choice is made, appears once, and stays away for 14 days after it is closed or followed.
   Switches itself off when the retreat begins (9 May 2027). */
(function () {
  var KEY = 'innamo_retreat_note', DAYS = 14;
  if (Date.now() > Date.UTC(2027, 4, 9)) return;
  if (/^\/(retreat|merilee)/.test(location.pathname)) return;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function snooze() { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} }
  var last = Number(get(KEY));
  if (last && Date.now() - last < DAYS * 864e5) return;
  function show() {
    var css = document.createElement('style');
    css.textContent =
      '#innamo-rn{position:fixed;right:24px;bottom:24px;width:340px;z-index:9990;background:#F5EFE0;color:#2C1810;' +
      'box-shadow:0 18px 50px rgba(44,24,16,.28);opacity:0;visibility:hidden;transform:translateY(16px);transition:opacity .6s ease,transform .6s ease,visibility .6s}' +
      '#innamo-rn.on{opacity:1;visibility:visible;transform:none}' +
      '#innamo-rn .rn-img{display:block;width:100%;height:150px;object-fit:cover}' +
      '#innamo-rn .rn-body{padding:22px 24px 24px}' +
      '#innamo-rn .rn-eye{font:400 11px/1.4 "EB Garamond",Georgia,serif;letter-spacing:.2em;text-transform:uppercase;color:#A8521F;margin:0 0 8px}' +
      '#innamo-rn .rn-title{font:italic 500 25px/1.2 "Cormorant Garamond",Georgia,serif;margin:0 0 8px}' +
      '#innamo-rn .rn-text{font:400 16px/1.5 "EB Garamond",Georgia,serif;margin:0 0 18px}' +
      '#innamo-rn .rn-go{display:inline-block;font:400 12px/1 "EB Garamond",Georgia,serif;letter-spacing:.2em;text-transform:uppercase;' +
      'text-decoration:none;color:#fff;background:#A8521F;padding:14px 22px}' +
      '#innamo-rn .rn-x{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;background:rgba(44,24,16,.6);color:#F5EFE0;' +
      'font:400 24px/44px Georgia,serif;padding:0;cursor:pointer}' +
      '#innamo-rn a:focus-visible,#innamo-rn button:focus-visible{outline:2px solid #2C1810;outline-offset:2px}' +
      '@media(max-width:600px){#innamo-rn{left:12px;right:12px;bottom:12px;width:auto}#innamo-rn .rn-img{display:none}' +
      '#innamo-rn .rn-body{padding:18px 20px 20px}#innamo-rn .rn-eye{padding-right:44px}#innamo-rn .rn-title{font-size:23px}#innamo-rn .rn-x{top:4px;right:4px;background:none;color:#2C1810}}' +
      '@media(prefers-reduced-motion:reduce){#innamo-rn{transition:none}}';
    document.head.appendChild(css);
    var d = document.createElement('aside'); d.id = 'innamo-rn';
    d.setAttribute('aria-label', 'Wine and Wellness Retreat');
    d.innerHTML = '<img class="rn-img" src="/retreat-villa-card.jpg" alt="">' +
      '<div class="rn-body"><p class="rn-eye">Tuscany &middot; 9 to 14 May 2027</p>' +
      '<p class="rn-title">Our annual Wine &amp; Wellness Retreat</p>' +
      '<p class="rn-text">Just six rooms left, and booking now. Make one yours.</p>' +
      '<a class="rn-go" href="/retreat">See the retreat</a></div>' +
      '<button type="button" class="rn-x" aria-label="Close">&times;</button>';
    document.body.appendChild(d);
    function close() { snooze(); d.remove(); }
    d.querySelector('.rn-x').onclick = close;
    d.querySelector('.rn-go').addEventListener('click', snooze);
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape' && d.classList.contains('on')) { close(); document.removeEventListener('keydown', esc); } });
    /* Step aside while the enquiry form is on screen, so nobody has to close this to enquire. */
    var form = document.getElementById('enquire');
    if (form && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { d.classList.toggle('on', !es[es.length - 1].isIntersecting); }).observe(form);
    } else setTimeout(function () { d.classList.add('on'); }, 40);
  }
  /* Let people land first, and never stack on top of the cookie question. */
  setTimeout(function wait() {
    if (document.getElementById('innamo-cc')) return setTimeout(wait, 1000);
    show();
  }, 5000);
})();

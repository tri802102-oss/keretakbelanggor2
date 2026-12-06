(function () {
  'use strict';
  var d = document;
  var header = d.getElementById('header');
  var menuBtn = d.getElementById('menuBtn');
  var nav = d.getElementById('nav');
  var toastEl = d.getElementById('toast');
  d.getElementById('year').textContent = new Date().getFullYear();

  /* Header: solid after leaving the top of the page */
  var sentinel = d.getElementById('sentinel');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      header.classList.toggle('solid', !e[0].isIntersecting);
    }).observe(sentinel);
  } else { header.classList.add('solid'); }

  /* Mobile menu */
  function setMenu(open) {
    header.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', function () { setMenu(!header.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && header.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
  window.matchMedia('(min-width:900px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  /* Scroll reveal (runs once per element) */
  var items = d.querySelectorAll('.reveal, .reveal-photo');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* Share */
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
  }
  d.getElementById('shareBtn').addEventListener('click', function () {
    var data = { title: 'Keretak Belanggor', text: 'Kenalan dengan Keretak Belanggor, destinasi wisata pesisir di Belitung Timur.', url: location.href.split('#')[0] };
    if (navigator.share) {
      navigator.share(data).catch(function () {});
    } else if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(data.url).then(function () { toast('Tautan disalin'); }, function () { toast('Salin tautan dari bilah alamat'); });
    } else {
      var t = d.createElement('textarea'); t.value = data.url; t.style.position = 'fixed'; t.style.opacity = '0';
      d.body.appendChild(t); t.select();
      try { d.execCommand('copy'); toast('Tautan disalin'); } catch (e) { toast('Salin tautan dari bilah alamat'); }
      d.body.removeChild(t);
    }
  });

  /* Lightbox */
  var lb = d.getElementById('lb'), lbImg = d.getElementById('lbImg'), lbCap = d.getElementById('lbCap');
  var btns = Array.prototype.slice.call(d.querySelectorAll('#gallery .g-btn'));
  var idx = 0, lastFocus = null;
  function show(i) {
    idx = (i + btns.length) % btns.length;
    var b = btns[idx];
    lbImg.src = b.dataset.full;
    lbImg.alt = b.querySelector('img').alt;
    lbCap.textContent = b.dataset.cap + ' (' + (idx + 1) + ' dari ' + btns.length + ')';
    var n = btns[(idx + 1) % btns.length].dataset.full; (new Image()).src = n;
  }
  function open(i) {
    lastFocus = d.activeElement; lb.hidden = false; d.body.classList.add('lb-open'); show(i);
    d.getElementById('lbClose').focus();
  }
  function close() {
    lb.hidden = true; d.body.classList.remove('lb-open'); lbImg.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }
  btns.forEach(function (b, i) { b.addEventListener('click', function () { open(i); }); });
  d.getElementById('lbClose').addEventListener('click', close);
  d.getElementById('lbPrev').addEventListener('click', function () { show(idx - 1); });
  d.getElementById('lbNext').addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-fig')) close(); });
  d.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === 'Tab') {
      var f = lb.querySelectorAll('button'); var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  var sx = null;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(dx < 0 ? idx + 1 : idx - 1);
  }, { passive: true });
})();

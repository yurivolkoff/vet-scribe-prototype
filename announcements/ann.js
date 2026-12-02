/* Announcement layer for the demo «Запись приёма». Pages: visit.html (data-ann="visit"), landing.html (data-ann="landing").
   Screen = URL hash.
   landing: #s1 card under the bell, #s1b notifications window, #s2 centered modal, #s8 news entry, #done = clean news list.
   visit:   #s3 overlay, #s4 #s5 #s6 #s7 tour (4 steps), #s9 after closing (label «Новое»), #s0 clean page.
            Round 4: no reload; one persistent dim layer; the card moves in place through window.__annScribe.
   ALL texts come from copy.js (window.ANN_COPY); nothing user-facing is written in this file. */
(function () {
  'use strict';
  var PAGE = document.body.getAttribute('data-ann');
  var ICONS = 'prototype/vetaf/i/frontend/svg/icons.svg';
  var TOTAL = 4;

  /* ---------- copy ---------- */
  function C(path, vars) {
    var v = window.ANN_COPY;
    path.split('.').forEach(function (k) { v = (v == null) ? v : v[k]; });
    if (v == null) return '⟦' + path + '⟧';   // visible marker of a missing key
    if (typeof v === 'string' && vars) Object.keys(vars).forEach(function (k) { v = v.split('{' + k + '}').join(vars[k]); });
    return v;
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function T(path, vars) { return esc(C(path, vars)); }

  var CLOSE = '<svg class="ann-close" data-act="dismiss" role="button" tabindex="0" aria-label="' + T('common.close') + '"><title>' + T('common.close') + '</title><use href="' + ICONS + '#close"></use></svg>';
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>';

  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }
  function rem() { return parseFloat(getComputedStyle(document.documentElement).fontSize) || 15; }
  function remove(sel) { document.querySelectorAll(sel).forEach(function (n) { n.remove(); }); }

  /* ---------- video (Boris's ~1 minute video; the real file is not available: still frame + play button) ---------- */
  var videoDlg = null, videoOnClose = null;
  function openVideo(onClose) {
    if (!videoDlg) {
      videoDlg = el('<dialog class="ann-video"><section>' +
        '<header><div>' + T('common.videoDialogTitle') + '</div><svg data-action="dialog-close" aria-hidden="true"><use href="' + ICONS + '#close"></use></svg></header>' +
        '<section><div class="ann-media"><img src="poster.jpg" alt="' + T('common.videoPosterAlt') + '"><span class="ann-play" role="button" aria-label="' + T('common.videoPlayAria') + '">' + PLAY + '</span></div>' +
        '<p class="ann-cap">' + T('common.videoCaption') + '</p></section></section></dialog>');
      document.body.appendChild(videoDlg);
      videoDlg.addEventListener('click', function (e) {
        if (e.target.closest('[data-action="dialog-close"]')) videoDlg.close();
      });
      videoDlg.addEventListener('close', function () { var f = videoOnClose; videoOnClose = null; if (f) f(); });
    }
    videoOnClose = onClose || null;
    if (!videoDlg.open) videoDlg.showModal();
  }

  /* ======================= landing ======================= */
  function bell() { return document.getElementById('h-notifications'); }
  function setBell(n, lit) {
    var b = bell(); if (!b) return;
    var c = b.querySelector('.counter'); if (c) c.textContent = n;
    b.classList.toggle('selected', !!lit);
  }

  function stepsHtml(path) {
    return '<ol class="ann-steps">' + C(path).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>';
  }

  function newsItemHtml() {
    var tags = C('news.tags').map(function (t) { return '<span class="ann-tag">' + esc(t) + '</span>'; }).join('');
    return '<div class="ann-news" id="ann-feature-news">' +
      '<div class="ann-news-date">' + T('news.date') + '</div><div class="ann-news-rail"></div>' +
      '<article class="ann-news-card"><div class="ann-news-img"><img src="poster.jpg" alt=""></div><div>' +
      '<h3><a class="ann-h3link" href="#" data-act="details">' + T('news.title') + '</a></h3>' +
      '<p>' + T('news.summary') + '</p>' +
      '<p><b>' + T('news.whereLabel') + '</b> ' + T('news.where') + '</p>' +
      '<p><b>' + T('news.doLabel') + '</b></p>' + stepsHtml('news.doSteps') +
      '<div class="ann-news-links"><button type="button" class="ann-link" data-act="details">' + T('news.details') + '</button></div>' +
      '<div>' + tags + '</div></div></article></div>';
  }

  function entryHtml() {
    var tags = C('s8.tags').map(function (t) { return '<span class="ann-tag">' + esc(t) + '</span>'; }).join('');
    return '<div class="ann-news-wrap"><div class="ann-crumb"><button type="button" class="ann-link ann-back" data-act="news-list">' +
      '<svg aria-hidden="true"><use href="prototype/vetaf/i/frontend/employee/svg/icons.svg#arrow"></use></svg>' + T('s8.back') + '</button></div>' +
      '<div class="ann-news ann-news--single"><div class="ann-news-date">' + T('s8.date') + '</div>' +
      '<article class="ann-news-card ann-entry"><header><h1>' + T('s8.title') + '</h1><div>' + tags + '</div></header>' +
      '<div class="ann-entry-body"><div class="ann-entry-video"><div class="ann-media ann-clickable" data-act="video">' +
      '<img src="poster.jpg" alt="' + T('common.videoPosterAlt') + '"><span class="ann-play" role="button" aria-label="' + T('s8.videoPlayAria') + '">' + PLAY + '</span></div>' +
      '<p class="ann-cap">' + T('s8.videoCaption') + '</p></div>' +
      '<div class="ann-entry-text">' +
      '<section><h2>' + T('s8.whatTitle') + '</h2><p>' + T('s8.what') + '</p></section>' +
      '<section><h2>' + T('s8.whereTitle') + '</h2><p>' + T('s8.where') + '</p></section>' +
      '<section><h2>' + T('s8.doTitle') + '</h2>' + stepsHtml('s8.doSteps') +
      '<p class="ann-tip"><b>' + T('s8.tipLabel') + '</b> ' + T('s8.tip') + '</p>' +
      '<p class="ann-pause">' + T('s8.pause') + '</p>' +
      '<p><button type="button" class="ann-link" data-act="tour-page">' + T('s8.tour') + '</button></p></section>' +
      '</div></div></article></div></div>';
  }

  function placeNotice(card) {
    var b = bell(); if (!b) return;
    var r = b.getBoundingClientRect(), hdr = document.getElementById('top-header').getBoundingClientRect();
    var u = rem(), w = card.offsetWidth, tail = w - 3 * u;   // tail 3rem from the right edge of the card
    var left = Math.max(u, Math.min(r.left + r.width / 2 - tail, innerWidth - w - u));
    card.style.left = left + 'px'; card.style.top = (hdr.bottom + .875 * u) + 'px';
    card.style.setProperty('--ann-tail', (r.left + r.width / 2 - left) + 'px');
  }

  function landingRender() {
    remove('.ann-notice'); remove('dialog.ann-modal'); remove('dialog.ann-notif');
    current = null;
    var s = (location.hash || '#s1').slice(1);
    document.getElementById('ann-list').hidden = (s === 's8');
    document.getElementById('ann-entry').hidden = (s !== 's8');
    // the bell counts the new item (47 -> 48) until the entry is opened (S8)
    setBell(s === 's8' ? 47 : 48, s === 's1' || s === 's1b');
    scrollTo(0, 0);
    if (s === 's1') {
      var meta = '<div class="ann-notice-meta"><span class="status"></span>' +
        (C('s1.badge') ? '<span class="status-block green ann-new">' + T('s1.badge') + '</span>' : '') + '<span class="ann-time">' + T('s1.time') + '</span></div>';
      var c = el('<aside class="ann-notice" role="complementary" aria-label="' + T('s1.aria') + '">' + meta +
        '<h2 class="ann-title">' + T('s1.title') + '</h2>' +
        '<p class="ann-text">' + T('s1.body') + '</p>' +
        '<footer><a class="button ann-btn" href="#" data-act="ok">' + T('s1.close') + '</a>' +
        '<a class="button green ann-btn" href="#" data-act="details">' + T('s1.details') + '</a></footer></aside>');
      document.body.appendChild(c);
      placeNotice(c);
      current = function () { placeNotice(c); };
    } else if (s === 's1b') {
      var others = C('s1b.others').map(function (o, i) {
        return '<div data-id="o' + i + '" data-status="1"><div><div><span class="status"></span>' + esc(o.time) + '</div></div><span><p>' + esc(o.text) + '</p></span></div>';
      }).join('');
      var n = el('<dialog class="ann-notif"><section id="notifications-dialog">' +
        '<header><div>' + T('s1b.dialogTitle') + '</div><svg data-action="dialog-close" aria-hidden="true"><use href="' + ICONS + '#close"></use></svg></header>' +
        '<div class="nav-container"><nav data-tab="filter"><a data-status="active"><span>' + T('s1b.tab') + '</span><span class="counter">48</span></a></nav></div>' +
        '<div class="list"><section>' +
        '<div data-id="feature" data-status="0"><div><div><span class="status"></span>' + T('s1b.itemTime') + '</div></div>' +
        '<span><p>' + T('s1b.itemText') + '</p></span><a class="details" href="#" data-act="details">' + T('s1b.itemDetails') + '</a></div>' +
        others + '</section></div></section></dialog>');
      document.body.appendChild(n);
      n.addEventListener('cancel', function (ev) { ev.preventDefault(); go('#done'); });
      n.addEventListener('click', function (e) {
        if (e.target.closest('[data-action="dialog-close"]')) go('#done');
        else if (e.target === n) go('#done');   // click on the backdrop
      });
      n.showModal();
    } else if (s === 's2') {
      var d = el('<dialog class="ann-modal"><section>' +
        '<header><div>' + T('s2.title') + '</div><svg data-action="dialog-close" role="button" tabindex="0" aria-label="' + T('common.close') + '"><title>' + T('common.close') + '</title><use href="' + ICONS + '#close"></use></svg></header>' +
        '<section>' + (C('s2.badge') ? '<p class="ann-modal-badge"><span class="status-block green ann-new">' + T('s2.badge') + '</span></p>' : '') +
        '<p class="ann-text ann-body">' + T('s2.body') + '</p>' +
        '<div class="ann-pic"><img src="suggestion.png" alt="' + T('s2.pictureAlt') + '"></div>' +
        '<div class="ann-actions"><a class="button ann-btn" href="#" data-act="ok">' + T('s2.close') + '</a>' +
        '<a class="button green ann-btn" href="#" data-act="details">' + T('s2.details') + '</a></div></section></section></dialog>');
      document.body.appendChild(d);
      d.addEventListener('cancel', function (ev) { ev.preventDefault(); go('#done'); });
      d.addEventListener('click', function (e) { if (e.target.closest('[data-action="dialog-close"]')) go('#done'); });
      d.showModal();
    }
  }

  /* ======================= visit ======================= */
  /* Round 4: seamless tour. One persistent layer (dim + cut-out + ring + bubble) lives from the first tour screen to the close;
     steps move it in place. No reload anywhere: the prototype's card is moved in memory through window.__annScribe (build_demo.py),
     the hash is updated with history.pushState and read back on popstate / hashchange. */
  var current = null;   // function that re-measures the layer on resize/scroll
  var reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function ms(n) { return reduced.matches ? 0 : n; }
  function wait(n) { return new Promise(function (r) { n > 0 ? setTimeout(r, n) : r(); }); }
  function frame() { return new Promise(function (r) { requestAnimationFrame(r); }); }

  function cardEl() { return document.querySelector('aside.left-section .ai-protocol-block'); }
  function startBtn() { return cardEl().querySelector('.control [data-bar="start"]'); }
  function firstBlock() { return document.querySelector('.sx-host'); }

  /* card state needed by each screen: idle | recording | ready (the prototype's own states; see build_demo.py hook) */
  var STEPS = {
    s3: { n: 0, need: 'idle', targets: function () { return [cardEl()]; }, pad: 0, side: 'right' },
    s4: { n: 1, need: 'idle', targets: function () { return [cardEl()]; }, focus: startBtn, pad: 0, side: 'right' },
    s5: { n: 2, need: 'recording', targets: function () { return [cardEl()]; }, pad: 0, side: 'right' },
    s6: { n: 3, need: 'ready', targets: function () { return [cardEl()]; }, pad: 0, side: 'right' },
    s7: { n: 4, need: 'ready', targets: function () { var h = firstBlock(); return h ? [h] : [cardEl()]; }, pad: 4, side: 'inside' }
  };

  var L = null;        // the persistent layer: { scrim, spot, ring, bub, spec, step, rect, busy }
  var tk = 0;          // token of the latest navigation; an older chain stops when it sees a newer one
  var shown = null;    // id of the screen on display

  /* ---- geometry ---- */
  function rectFor(spec) {
    var r = null;
    spec.targets().forEach(function (n) { var b = n.getBoundingClientRect(); r = r ? { left: Math.min(r.left, b.left), top: Math.min(r.top, b.top), right: Math.max(r.right, b.right), bottom: Math.max(r.bottom, b.bottom) } : { left: b.left, top: b.top, right: b.right, bottom: b.bottom }; });
    var p = spec.pad || 0;
    return { left: r.left - p, top: r.top - p, right: r.right + p, bottom: r.bottom + p };
  }
  function lerp(a, b, e) { return { left: a.left + (b.left - a.left) * e, top: a.top + (b.top - a.top) * e, right: a.right + (b.right - a.right) * e, bottom: a.bottom + (b.bottom - a.bottom) * e }; }
  function same(a, b) { return Math.abs(a.left - b.left) + Math.abs(a.top - b.top) + Math.abs(a.right - b.right) + Math.abs(a.bottom - b.bottom) < .5; }
  function setSpot(r) {
    var s = L.spot.style;
    s.setProperty('--ann-x', r.left + 'px'); s.setProperty('--ann-y', r.top + 'px');
    s.setProperty('--ann-w', (r.right - r.left) + 'px'); s.setProperty('--ann-h', (r.bottom - r.top) + 'px');
  }
  /* ring (focus) and bubble sit at the FINAL rect r of the spec; the spot itself is tweened separately */
  function place(spec, r) {
    var u = rem(), bub = L.bub, f = null;
    if (spec.focus) { f = spec.focus().getBoundingClientRect(); var rs = L.ring.style; rs.left = f.left + 'px'; rs.top = f.top + 'px'; rs.width = f.width + 'px'; rs.height = f.height + 'px'; }
    var bw = bub.offsetWidth, bh = bub.offsetHeight, vh = innerHeight, gap = .875 * u, left, top, ax, p = spec.pad || 0;
    bub.classList.remove('ann-bubble--left', 'ann-bubble--inside');
    if (spec.side === 'right') {
      left = r.right + gap;
      var c = f ? (f.top + f.bottom) / 2 : r.top + 1.5 * u + .4375 * u;
      top = f ? c - 1.5 * u - .4375 * u : r.top;
      top = Math.max(10, Math.min(top, vh - bh - 10));
      ax = Math.max(1 * u, Math.min(c - top - .4375 * u, bh - 2 * u));
      bub.classList.add('ann-bubble--left');
      bub.style.setProperty('--ann-ax', ax + 'px');
    } else {   // inside: over the blank right part of the lit block, no arrow
      left = Math.max(10, r.right - bw - p - .75 * u); top = Math.max(10, Math.min(r.top + p, vh - bh - 10));
      bub.classList.add('ann-bubble--inside');
    }
    bub.style.left = left + 'px'; bub.style.top = top + 'px';
  }

  /* ---- bubble content ---- */
  function fill(s) {
    var b = L.bub, st = STEPS[s];
    b.classList.toggle('ann-bubble--wide', st.side === 'inside');
    if (s === 's3') {
      b.setAttribute('aria-label', T('s3.aria')); b.removeAttribute('data-step');
      b.innerHTML = '<header><h2 class="ann-title">' + T('s3.title') + '</h2></header>' +
        '<p class="ann-text">' + T('s3.text') + '</p>' +
        '<footer><a class="button ann-btn" href="#" data-act="ok">' + T('s3.close') + '</a>' +
        '<a class="button green ann-btn" href="#" data-act="tour">' + T('s3.tour') + '</a></footer>';
    } else {
      var last = s === 's7';
      b.setAttribute('aria-label', C('common.stepAria', { n: st.n, total: TOTAL })); b.setAttribute('data-step', s);
      b.innerHTML = '<header class="ann-step-head"><span class="ann-progress">' + T('common.progress', { n: st.n, total: TOTAL }) + '</span>' + CLOSE + '</header>' +
        '<h2 class="ann-title">' + T(s + '.title') + '</h2><p class="ann-text">' + T(s + '.text') + '</p>' +
        '<footer class="ann-step-foot">' + (st.n > 1 ? '<a class="button ann-btn" href="#" data-act="back">' + T('common.back') + '</a>' : '') +
        '<a class="button green ann-btn ann-next" href="#" data-act="' + (last ? 'done' : 'next') + '">' + T(last ? 'common.done' : 'common.next') + '</a></footer>';
    }
    L.step = s;
  }
  function showBubble(spec) {
    if (!L) return;
    L.bub.classList.add('is-on');
    L.ring.classList.toggle('is-on', !!spec.focus);
    L.bub.focus({ preventScroll: true });
  }

  /* ---- the prototype's card in place, softened with a short fade of its content (the white card itself stays) ---- */
  function fadeTo(els, v, t) {
    els.forEach(function (e) { e.style.transition = 'opacity ' + t + 'ms ease-out'; e.style.opacity = v; });
  }
  function unfade(els, t) { setTimeout(function () { els.forEach(function (e) { e.style.transition = ''; e.style.opacity = ''; }); }, t + 30); }
  function fadeSet() { var c = cardEl(); return Array.prototype.slice.call(c.children).concat(Array.prototype.slice.call(document.querySelectorAll('.sx-host'))); }

  /* animate = false: instant (first load, reduced motion). Resolves right after the state change; the fade-in finishes on its own. */
  async function setCard(need, my, animate) {
    var card = cardEl(), hook = window.__annScribe;
    if (card.getAttribute('data-state') === need) return;
    if (!hook) { location.reload(); return; }   // not expected: the hook is built into the demo prototype
    var fx = animate && !reduced.matches, out = fadeSet();
    if (fx) { fadeTo(out, 0, 90); await wait(95); if (my !== tk) { fadeTo(out, 1, 90); unfade(out, 90); return; } }
    hook[need]();
    if (need === 'ready') { var n = 0; while (!firstBlock() && n++ < 60) await wait(50); }
    if (fx) {
      var inn = fadeSet(); inn.forEach(function (e) { e.style.transition = 'none'; e.style.opacity = 0; });
      void card.offsetWidth;
      fadeTo(inn, 1, 110); unfade(inn, 110);
    }
  }

  /* ---- scroll an off-screen anchor into view first (smooth), then the spotlight moves ---- */
  async function ensureVisible(spec, my) {
    var r = rectFor(spec), hdr = document.querySelector('header.header-sticky'), top = hdr ? hdr.getBoundingClientRect().bottom : 0;
    if (r.top >= top + 4 && r.bottom <= innerHeight - 4) return;
    var n = spec.targets()[0];
    n.style.scrollMarginTop = (top + 16) + 'px';
    n.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: (r.bottom - r.top) < innerHeight - top - 40 ? 'center' : 'start', inline: 'nearest' });
    var last = null, still = 0, t0 = performance.now();
    while (still < 8 && performance.now() - t0 < 1200 && my === tk) {
      await frame();
      var q = n.getBoundingClientRect().top;
      still = (last !== null && Math.abs(q - last) < .5) ? still + 1 : 0; last = q;
    }
    n.style.scrollMarginTop = '';
  }

  /* the cut-out follows the (live) target from the current rect to the new one: ease-out, then keeps tracking until the card stops animating */
  function tween(spec, dur, my) {
    return new Promise(function (res) {
      var from = L.rect, t0 = performance.now(), prev = null, still = 0;
      L.busy = true;
      (function f(now) {
        if (my !== tk || !L) { if (L) L.busy = false; return res(); }
        var tgt = rectFor(spec), p = dur ? Math.min(1, (now - t0) / dur) : 1, e = 1 - Math.pow(1 - p, 3);
        L.rect = lerp(from, tgt, e); setSpot(L.rect); place(spec, tgt);
        if (p >= 1) { still = (prev && same(prev, tgt)) ? still + 1 : 0; prev = tgt; }
        if (p >= 1 && (still >= 6 || now - t0 > dur + 900)) { L.rect = tgt; setSpot(tgt); L.busy = false; return res(); }
        requestAnimationFrame(f);
      })(t0);
    });
  }

  /* ---- open: the dim fades in; first load syncs the card instantly ---- */
  async function openLayer(s, my, first) {
    var spec = STEPS[s];
    await setCard(spec.need, my, !first);
    if (my !== tk) return;
    if (first) await wait(120);
    if (my !== tk) return;
    var scrim = el('<div class="ann-scrim"></div>'), spot = el('<div class="ann-spot"></div>'), ring = el('<div class="ann-ring"></div>');
    var bub = el('<div class="ann-bubble" role="dialog" tabindex="-1"></div>');
    document.body.appendChild(scrim); document.body.appendChild(spot); document.body.appendChild(ring); document.body.appendChild(bub);
    spot.style.setProperty('--ann-r', '.5rem');
    L = { scrim: scrim, spot: spot, ring: ring, bub: bub, spec: spec, step: s, rect: null, busy: false };
    scrim.addEventListener('click', function () { if (L && L.step === 's3') go('#s9'); });   // S3: a click on the dim = «Понятно»
    scrim.addEventListener('mousemove', function (e) {
      if (!L || L.step !== 's3') { scrim.style.cursor = ''; return; }
      var b = startBtn().getBoundingClientRect();
      scrim.style.cursor = (e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom) ? 'pointer' : 'default';
    });
    fill(s);
    L.rect = rectFor(spec); setSpot(L.rect); place(spec, L.rect);
    current = function () { if (!L || L.busy) return; L.rect = rectFor(L.spec); setSpot(L.rect); place(L.spec, L.rect); };
    void spot.offsetWidth;
    spot.classList.add('is-on');
    await wait(ms(110));
    if (my === tk) showBubble(spec);
  }

  /* ---- step to step: bubble fades out, the card changes in place, the cut-out glides, the bubble fades in at the new anchor ---- */
  async function toStep(s, my) {
    var spec = STEPS[s];
    L.spot.classList.add('is-on');   // in case an interrupted close left the dim half-faded
    L.bub.classList.remove('is-on'); L.ring.classList.remove('is-on');
    await Promise.all([wait(ms(130)), setCard(spec.need, my, true)]);
    if (my !== tk) return;
    fill(s);
    await ensureVisible(spec, my);
    if (my !== tk) return;
    L.spec = spec;
    var dur = ms(280);
    setTimeout(function () { if (my === tk) showBubble(spec); }, dur * .55);
    await tween(spec, dur, my);
    if (my === tk) showBubble(spec);
  }

  /* ---- close: dim and bubble fade out while the card goes back to idle; the label comes after ---- */
  async function closeLayer(my) {
    L.bub.classList.remove('is-on'); L.ring.classList.remove('is-on'); L.spot.classList.remove('is-on');
    L.busy = true;
    await Promise.all([wait(ms(210)), setCard('idle', my, true)]);
    if (my !== tk) return;
    ['scrim', 'spot', 'ring', 'bub'].forEach(function (k) { L[k].remove(); });
    L = null; current = null;
  }

  function addLabel() {
    var holder = cardEl().querySelector('header [data-show="idle"]');
    if (!holder) return;
    var l = el('<span class="status-block green ann-new">' + T('s9.badge') + '</span>');
    l.style.opacity = 0; l.style.transition = 'opacity ' + ms(200) + 'ms ease-out';
    holder.appendChild(l);
    void l.offsetWidth; l.style.opacity = 1;
    setTimeout(function () { l.style.opacity = ''; l.style.transition = ''; }, ms(200) + 30);
  }

  var booted = false;
  async function route() {
    var s = (location.hash || '#s3').slice(1);
    if (s === shown || !cardEl()) return;
    var my = ++tk, first = !booted;
    booted = true; shown = s;
    remove('.ann-new');
    if (STEPS[s]) {
      if (!L) await openLayer(s, my, first); else await toStep(s, my);
    } else {
      if (L) await closeLayer(my); else await setCard('idle', my, !first);
      if (my === tk && s === 's9') addLabel();
    }
  }
  function go(h) {
    if (PAGE === 'visit') { if (location.hash !== h) history.pushState(null, '', h); route(); }
    else location.hash = h;
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]'); if (!t) return;
    var act = t.getAttribute('data-act'), sb = t.closest('[data-step]'), step = sb ? sb.getAttribute('data-step') : null;
    if (t.classList.contains('disabled')) return;
    if (PAGE === 'visit' && t.tagName === 'A') e.preventDefault();   // href="#" must not touch the hash or reload
    if (t.closest('dialog.ann-video')) return;   // the still is inert in the demo (no real file)
    if (PAGE === 'visit') {
      if (act === 'ok' || act === 'dismiss' || act === 'done') go('#s9');
      else if (act === 'tour') go('#s4');
      else if (act === 'next') go('#s' + (parseInt(step.slice(1), 10) + 1));
      else if (act === 'back') go('#s' + (parseInt(step.slice(1), 10) - 1));
      else if (act === 'video') openVideo();
    } else if (PAGE === 'landing') {
      if (act === 'ok') go('#done');
      else if (act === 'details') go('#s8');
      else if (act === 'news-list') go('#done');
      else if (act === 'video') openVideo();
      else if (act === 'tour-page') location.href = 'visit.html#s4';
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && PAGE === 'visit' && L && !(videoDlg && videoDlg.open)) go('#s9');
    if (e.key === 'Escape' && PAGE === 'landing' && (location.hash || '#s1') === '#s1') go('#done');
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.ann-close')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  });
  addEventListener('resize', function () { if (current) current(); });
  addEventListener('scroll', function () { if (current) current(); }, true);

  if (PAGE === 'landing') {
    document.addEventListener('click', function (e) {
      if (e.target.closest('a')) e.preventDefault();   // no navigation in the demo
      var b = e.target.closest('#h-notifications');
      if (b && !document.querySelector('dialog[open]')) { e.stopPropagation(); go('#s1b'); }   // the bell opens the notifications window
    }, true);
    var list = document.querySelector('#ann-list .ann-news-list');
    list.insertBefore(el(newsItemHtml()), list.firstChild);
    document.getElementById('ann-entry').innerHTML = entryHtml();
    addEventListener('hashchange', landingRender);
    landingRender();
    addEventListener('load', function () { if (current) current(); });
  } else if (PAGE === 'visit') {
    window.__annLoadId = Date.now() + '-' + Math.random().toString(36).slice(2);   // set once per page load: proves no reload happened
    addEventListener('hashchange', route);
    addEventListener('popstate', route);   // browser Back / Forward between tour screens: same in-place transition
    (document.readyState === 'complete') ? route() : addEventListener('load', function () { setTimeout(route, 60); });
  }
})();

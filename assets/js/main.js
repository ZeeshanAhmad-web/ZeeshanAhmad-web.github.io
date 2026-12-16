/* zeeshanahmad.art */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- pill nav indicator ---- */
  const nav = $('.pillnav');
  const ind = $('.pill-ind', nav);
  const links = $$('a', nav);
  let active = links[0];
  function moveTo(el) {
    if (!el) return;
    ind.style.width = el.offsetWidth + 'px';
    ind.style.transform = 'translateX(' + el.offsetLeft + 'px)';
    links.forEach(l => l.classList.toggle('on', l === el));
  }
  links.forEach(l => {
    l.addEventListener('mouseenter', () => moveTo(l));
    l.addEventListener('focus', () => moveTo(l));
  });
  nav.addEventListener('mouseleave', () => moveTo(active));
  addEventListener('resize', () => moveTo(active));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveTo(active));
  moveTo(active);

  /* ---- grid layout and filters ----
     Every view is laid out in rows of 3 (2 on small phones). Pieces in a row share one
     height and are shown whole: widths follow each image's proportions, nothing is cropped.
     Cards with the same data-group stay together and each group starts a new row, so
     a story's spots sit in their own row under its spreads. On Publishing and All work,
     data-major / data-label on the first card of a group adds a heading above it. */
  const grid = $('#grid');
  const cards = $$('.card', grid);
  const names = { all: 'Whispers from the Void', everything: 'All work', publishing: 'Publishing', personal: 'Personal' };
  const catNames = { publishing: 'Publishing', personal: 'Personal' };
  let current = 'all';
  const hashFor = { all: '', everything: 'all-work', publishing: 'publishing', personal: 'personal' };
  const fromHash = h => (h === 'all-work' ? 'everything' : (h in hashFor && h !== 'all' ? h : null));
  const small = matchMedia('(max-width: 600px)');

  function listFor(cat) {
    if (cat === 'all') return cards.filter(c => c.dataset.feat).sort((a, b) => a.dataset.feat - b.dataset.feat);
    if (cat === 'everything') return cards.slice();
    return cards.filter(c => c.dataset.cat === cat);
  }
  const ratio = c => { const im = c.querySelector('img'); return (+im.getAttribute('width') || 1) / (+im.getAttribute('height') || 1); };
  function heading(text, kind) {
    const d = document.createElement('div');
    d.className = 'jlabel ' + kind;
    d.textContent = text;
    return d;
  }

  function layout(cat) {
    const vis = listFor(cat);
    $$('.jrow, .jlabel', grid).forEach(el => el.remove());
    cards.forEach(c => { grid.appendChild(c); c.hidden = !vis.includes(c); c.style.flex = ''; });
    const per = small.matches ? 2 : 3;
    const labels = cat !== 'all';
    const groups = [];
    vis.forEach(c => {
      const key = cat === 'all' ? 'home' : (c.dataset.group || 'misc');
      if (!groups.length || groups[groups.length - 1].key !== key) groups.push({ key, items: [] });
      groups[groups.length - 1].items.push(c);
    });
    const frag = document.createDocumentFragment();
    groups.forEach(g => {
      const first = g.items[0];
      if (labels && first.dataset.major) frag.appendChild(heading(first.dataset.major, 'major'));
      if (labels && first.dataset.label) frag.appendChild(heading(first.dataset.label, 'minor'));
      const avg = g.items.reduce((s, c) => s + ratio(c), 0) / g.items.length;
      for (let i = 0; i < g.items.length; i += per) {
        const items = g.items.slice(i, i + per);
        const row = document.createElement('div');
        row.className = 'jrow';
        if (items.length === per) {
          items.forEach(c => { c.style.flex = ratio(c).toFixed(4) + ' 1 0%'; });
        } else {
          /* a short last row keeps the size of the rows above it and sits centred */
          const sum = items.reduce((s, c) => s + ratio(c), 0) + (per - items.length) * avg;
          items.forEach(c => { c.style.flex = '0 0 calc((100% - ' + (per - 1) + ' * var(--g)) * ' + (ratio(c) / sum).toFixed(5) + ')'; });
        }
        items.forEach(c => row.appendChild(c));
        frag.appendChild(row);
      }
    });
    grid.appendChild(frag);
    $('#work-label').textContent = names[cat];
    $('#work-count').textContent = String(vis.length).padStart(2, '0');
    $('#work-sub').hidden = cat !== 'all';
    $('#reset').hidden = cat === 'all';
    $('#all-works').hidden = cat === 'everything';
  }
  small.addEventListener ? small.addEventListener('change', () => layout(current)) : small.addListener(() => layout(current));

  function setFilter(cat, opts = {}) {
    if (!names[cat]) cat = 'all';
    layout(cat);
    current = cat;
    active = links.find(l => l.dataset.filter === cat) || links[0];
    moveTo(active);
    const h = hashFor[cat];
    try { history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); } catch (err) {}
    if (opts.scroll !== false) $('#work').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-filter]');
    if (!a) return;
    e.preventDefault();
    closeSheet();
    const cat = a.dataset.filter;
    if (cat === 'all') { setFilter('all', { scroll: false }); scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); }
    else setFilter(cat);
  });
  $('#reset').addEventListener('click', () => setFilter('all'));
  $('#all-works').addEventListener('click', () => setFilter('everything'));

  layout('all');
  const start = fromHash((location.hash || '').slice(1));
  if (start) setFilter(start, { instant: true, scroll: false });
  /* a link to a section further down (zeeshanahmad.art/commissions lands as /#commissions) jumps there
     again once the rows above it are built and the page has loaded, unless the visitor has scrolled */
  const landId = (location.hash || '').slice(1);
  const landEl = landId && !fromHash(landId) && !landId.startsWith('work/') && document.getElementById(landId);
  if (landEl) {
    let moved = false;
    ['wheel', 'touchstart', 'keydown'].forEach(t => addEventListener(t, () => { moved = true; }, { once: true, passive: true }));
    const land = () => { if (!moved) landEl.scrollIntoView({ block: 'start', behavior: 'instant' }); };
    land();
    addEventListener('load', land, { once: true });
  }
  addEventListener('hashchange', () => {
    const cat = fromHash((location.hash || '').slice(1));
    if (cat && cat !== current) setFilter(cat);
  });

  /* ---- mobile menu ---- */
  const menuBtn = $('.menu-btn');
  const sheet = $('#sheet');
  function closeSheet() {
    if (!sheet.classList.contains('open')) return;
    sheet.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = 'Menu';
    document.documentElement.classList.remove('locked');
  }
  menuBtn.addEventListener('click', () => {
    if (sheet.classList.contains('open')) return closeSheet();
    sheet.classList.add('open');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.textContent = 'Close';
    document.documentElement.classList.add('locked');
  });
  $$('a:not([data-filter])', sheet).forEach(a => a.addEventListener('click', closeSheet));

  /* ---- reveal on scroll (elements stay visible at rest) ---- */
  const io = ('IntersectionObserver' in window && !reduce) ? new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.remove('pending');
      io.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }) : null;

  function arm(el, delay) {
    if (!io) return;
    if (el.getBoundingClientRect().top < innerHeight * 0.92) return;
    if (delay) el.style.setProperty('--d', delay + 'ms');
    el.classList.add('pending');
    io.observe(el);
  }

  const st = $('#statement');
  let wi = 0;
  [...st.childNodes].forEach(node => {
    if (node.nodeType === 3) {
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        const s = document.createElement('span');
        s.className = 'w'; s.style.setProperty('--i', wi++); s.textContent = part;
        frag.appendChild(s);
      });
      node.replaceWith(frag);
    } else if (node.nodeType === 1) {
      node.classList.add('w'); node.style.setProperty('--i', wi++);
    }
  });

  arm(st); arm($('#rows'));

  /* ---- follow cursor over artwork ---- */
  if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.documentElement.classList.add('has-cursor');
    const cur = $('.cursor');
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, s = 0, ts = 0;
    addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    grid.addEventListener('pointerover', e => { if (e.target.closest('.card')) ts = 1; });
    grid.addEventListener('pointerout', e => { if (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest('.card')) ts = 0; });
    (function loop() {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2; s += (ts - s) * 0.16;
      cur.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + s.toFixed(3) + ')';
      requestAnimationFrame(loop);
    })();
  }

  /* ---- piece page: the artwork, then mockups and extras, then process ----
     data-extra on a card lists its extra images: kind~grid image~full image~width~height~label,
     separated by |. kind "m" = mockups and finished extras, kind "p" = process.
     They are laid out in rows of 3 (2 on small phones) like the grid; tap one to see it large. */
  const dlg = $('#viewer');
  const vimg = $('#v-img');
  const extra = $('#v-extra');
  const zoom = $('#v-zoom'), zimg = $('img', zoom);
  let order = [], idx = 0;
  const parse = str => (str || '').split('|').filter(Boolean).map(x => {
    const [kind, src, full, w, h, label] = x.split('~');
    return { kind, src, full, w: +w || 1, h: +h || 1, label };
  });
  function openZoom(it) { zimg.src = it.full; zimg.alt = it.label; zoom.hidden = false; $('#v-zoom-close').focus(); }
  function closeZoom() { zoom.hidden = true; zimg.removeAttribute('src'); }
  function rowsOf(items) {
    const per = small.matches ? 2 : 3;
    const avg = items.reduce((t, it) => t + it.w / it.h, 0) / items.length;
    for (let i = 0; i < items.length; i += per) {
      const set = items.slice(i, i + per);
      const row = document.createElement('div');
      row.className = 'jrow';
      const sum = set.reduce((t, it) => t + it.w / it.h, 0) + (per - set.length) * avg;
      set.forEach(it => {
        const r = it.w / it.h;
        const f = document.createElement('figure');
        f.className = 'x-item';
        f.style.flex = set.length === per ? r.toFixed(4) + ' 1 0%' : '0 0 calc((100% - ' + (per - 1) + ' * var(--g)) * ' + (r / sum).toFixed(5) + ')';
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'x-open'; b.setAttribute('aria-label', 'View larger: ' + it.label);
        const im = document.createElement('img');
        im.src = it.src; im.alt = it.label; im.width = it.w; im.height = it.h; im.loading = 'lazy'; im.decoding = 'async';
        b.appendChild(im);
        b.addEventListener('click', () => openZoom(it));
        const cap = document.createElement('figcaption');
        cap.textContent = it.label;
        f.append(b, cap);
        row.appendChild(f);
      });
      extra.appendChild(row);
    }
  }
  function section(title, items) {
    if (!items.length) return;
    const h = document.createElement('h3');
    h.className = 'x-head'; h.textContent = title;
    extra.appendChild(h);
    rowsOf(items);
  }
  function show(i) {
    idx = (i + order.length) % order.length;
    const c = order[idx], d = c.dataset, img = c.querySelector('img');
    vimg.src = img.dataset.full || img.getAttribute('src');
    vimg.alt = img.alt;
    $('#v-title').textContent = d.title;
    $('#v-t').textContent = d.title;
    $('#v-y').textContent = d.year || '';
    $('#v-y').parentElement.hidden = !d.year;
    $('#v-c').textContent = catNames[d.cat] || d.cat;
    $('#v-s').textContent = d.scope;
    const desc = $('#v-d');
    desc.hidden = !d.desc; desc.textContent = d.desc || '';
    extra.textContent = '';
    const items = parse(d.extra);
    section('Mockups and more from this project', items.filter(x => x.kind === 'm'));
    section('Process', items.filter(x => x.kind === 'p'));
    dlg.scrollTop = 0;
    document.title = d.title + ' · Zeeshan Ahmad';
    linkBtn.textContent = 'Copy link';
    if (dlg.open) setURL(c, 'replace');
  }

  /* ---- a link for every piece ----
     Opening a piece puts its own address in the browser bar (zeeshanahmad.art/work/<data-slug>)
     so it can be copied and shared, and the browser's back button closes it again.
     work/<slug>.html is a small page per piece: it gives the shared link that piece's
     image as its preview, then opens the piece here (via #work/<slug>). */
  const bySlug = new Map(cards.map(c => [c.dataset.slug, c]));
  const siteTitle = document.title;
  const onFile = location.protocol === 'file:';
  const isPiece = st => !!(st && st.za === 'piece');
  const homeURL = () => (hashFor[current] ? '/#' + hashFor[current] : '/');
  let pushedHere = false;
  function setURL(c, mode) {
    if (onFile) return;
    try {
      if (mode === 'push') { history.pushState({ za: 'piece', slug: c.dataset.slug }, '', '/work/' + c.dataset.slug); pushedHere = true; }
      else if (isPiece(history.state)) history.replaceState({ za: 'piece', slug: c.dataset.slug }, '', '/work/' + c.dataset.slug);
    } catch (err) {}
  }
  function openViewer(card, push = true) {
    order = listFor(current);
    if (!order.includes(card)) order = listFor('everything');
    show(order.indexOf(card));
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    document.documentElement.classList.add('locked');
    if (push) setURL(card, 'push');
  }
  function finishClose() { closeZoom(); if (dlg.open) dlg.close(); document.title = siteTitle; }
  function closeViewer() {
    if (pushedHere && isPiece(history.state)) { history.back(); return; } /* popstate below finishes */
    finishClose();
    try { if (isPiece(history.state)) history.replaceState(null, '', homeURL()); } catch (err) {}
  }
  addEventListener('popstate', e => {
    const c = isPiece(e.state) && bySlug.get(e.state.slug);
    if (c) openViewer(c, false);
    else if (dlg.open) finishClose();
  });
  const fromWorkHash = () => { const m = /^#work\/([\w-]+)/.exec(location.hash); return m ? bySlug.get(m[1]) : null; };
  function openFromHash() {
    const c = fromWorkHash();
    if (!c) { if (/^#work\//.test(location.hash)) try { history.replaceState(null, '', '/'); } catch (err) {} return; }
    if (dlg.open) finishClose();
    setFilter(c.dataset.feat ? 'all' : c.dataset.cat, { scroll: false });
    openViewer(c, true);
    $('#v-title').focus({ preventScroll: true }); /* arriving from a link: no focus ring on Back */
  }

  /* links that open a piece's page in place (the premade covers on the Commissions list) */
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-open]');
    const c = a && bySlug.get(a.dataset.open);
    if (!c) return;
    e.preventDefault();
    openViewer(c, true);
  });

  const linkBtn = $('#v-copy');
  linkBtn.addEventListener('click', () => {
    const c = order[idx];
    const url = onFile ? location.href : location.origin + '/work/' + c.dataset.slug;
    const done = msg => {
      linkBtn.textContent = msg;
      clearTimeout(linkBtn.t);
      linkBtn.t = setTimeout(() => { linkBtn.textContent = 'Copy link'; }, 2200);
    };
    const fallback = () => {
      const t = document.createElement('textarea');
      t.value = url; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      dlg.appendChild(t); t.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (err) {}
      t.remove();
      done(ok ? 'Link copied' : 'Copy from the address bar');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(() => done('Link copied'), fallback);
    else fallback();
  });
  cards.forEach(c => $('.hit', c).addEventListener('click', () => openViewer(c)));
  $('#v-close').addEventListener('click', closeViewer);
  $('#v-prev').addEventListener('click', () => show(idx - 1));
  $('#v-next').addEventListener('click', () => show(idx + 1));
  $('#v-zoom-close').addEventListener('click', closeZoom);
  zoom.addEventListener('click', e => {
    const r = zimg.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeZoom();
  });
  dlg.addEventListener('cancel', e => { e.preventDefault(); if (!zoom.hidden) closeZoom(); else closeViewer(); });
  dlg.addEventListener('close', () => document.documentElement.classList.remove('locked'));
  dlg.addEventListener('keydown', e => {
    if (!zoom.hidden) return;
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1);
  });
  (small.addEventListener ? small.addEventListener.bind(small, 'change') : small.addListener.bind(small))(() => { if (dlg.open) { const y = dlg.scrollTop; show(idx); dlg.scrollTop = y; } });

  /* arriving from a piece link (zeeshanahmad.art/work/<slug> lands here as #work/<slug>) */
  openFromHash();
  addEventListener('hashchange', openFromHash);

  /* ---- image protection ----
     Blocks the everyday ways of saving artwork: right-click / long-press "Save image",
     dragging an image to the desktop, and Ctrl/Cmd+S. (CSS also stops the iPhone
     long-press menu and hides images when printing.) It is a deterrent: screenshots
     and browser developer tools cannot be blocked by any website. */
  const guarded = t => t && t.closest && t.closest('img, .card, .v-fig, .x-item, .v-zoom, .pm-img');
  document.addEventListener('contextmenu', e => { if (guarded(e.target)) e.preventDefault(); });
  document.addEventListener('dragstart', e => { if (guarded(e.target)) e.preventDefault(); });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) e.preventDefault();
  });

  /* ---- copy email ---- */
  const copyBtn = $('#copy');
  copyBtn.addEventListener('click', () => {
    const text = $('#mail').textContent.trim();
    const done = msg => { copyBtn.textContent = msg; setTimeout(() => { copyBtn.textContent = 'Copy email'; }, 2200); };
    const fallback = () => {
      const r = document.createRange(); r.selectNodeContents($('#mail'));
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      done('Selected, press Ctrl+C');
    };
    try {
      navigator.clipboard.writeText(text).then(() => done('Copied'), fallback);
    } catch (err) { fallback(); }
  });
})();

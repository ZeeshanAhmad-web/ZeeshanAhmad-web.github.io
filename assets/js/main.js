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

  /* ---- case viewer ---- */
  const dlg = $('#viewer');
  const fig = $('#v-fig');
  const vimg = $('#v-img');
  const thumbs = $('#v-thumbs');
  let order = [], idx = 0;
  function swapTo(src, alt) {
    vimg.src = src; vimg.alt = alt || '';
    fig.classList.remove('swap'); void fig.offsetWidth; fig.classList.add('swap');
  }
  function show(i) {
    idx = (i + order.length) % order.length;
    const c = order[idx], d = c.dataset, img = c.querySelector('img');
    const srcs = [img.dataset.full || img.getAttribute('src')].concat(d.gallery ? d.gallery.split('|') : []);
    swapTo(srcs[0], img.alt);
    $('#v-title').textContent = d.title;
    $('#v-t').textContent = d.title;
    $('#v-y').textContent = d.year || '';
    $('#v-y').parentElement.hidden = !d.year;
    $('#v-c').textContent = catNames[d.cat] || d.cat;
    $('#v-s').textContent = d.scope;
    const desc = $('#v-d');
    desc.hidden = !d.desc; desc.textContent = d.desc || '';
    thumbs.textContent = '';
    thumbs.hidden = srcs.length < 2;
    if (srcs.length > 1) {
      srcs.forEach((src, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Show image ' + (k + 1) + ' of ' + srcs.length);
        b.setAttribute('aria-pressed', k === 0 ? 'true' : 'false');
        const t = document.createElement('img'); t.src = src; t.alt = '';
        b.appendChild(t);
        b.addEventListener('click', () => {
          $$('button', thumbs).forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
          swapTo(src, img.alt);
        });
        thumbs.appendChild(b);
      });
    }
  }
  function openViewer(card) {
    order = listFor(current);
    show(order.indexOf(card));
    dlg.showModal();
    dlg.scrollTop = 0;
    document.documentElement.classList.add('locked');
  }
  function closeViewer() {
    if (!dlg.open) return;
    if (reduce) { dlg.close(); return; }
    dlg.classList.add('closing');
    dlg.addEventListener('animationend', () => { dlg.classList.remove('closing'); dlg.close(); }, { once: true });
  }
  cards.forEach(c => $('.hit', c).addEventListener('click', () => openViewer(c)));
  $('#v-close').addEventListener('click', closeViewer);
  $('#v-prev').addEventListener('click', () => show(idx - 1));
  $('#v-next').addEventListener('click', () => show(idx + 1));
  dlg.addEventListener('cancel', e => { e.preventDefault(); closeViewer(); });
  dlg.addEventListener('close', () => document.documentElement.classList.remove('locked'));
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1);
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

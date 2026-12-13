/* Tanisha Patel — portfolio interactions */
(() => {
  if (location.search.includes('capture')) { const de = document.documentElement; de.classList.add('capture'); de.style.scrollBehavior = 'auto'; const y = +new URLSearchParams(location.search).get('y') || 0; if (y) { de.classList.add('capture-scrolled'); de.style.setProperty('--cy', -y + 'px'); } }
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* custom cursor */
  const cur = document.createElement('div'), dot = document.createElement('div');
  cur.className = 'cur'; dot.className = 'cur-dot'; document.body.append(cur, dot);
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx - 2.5}px,${my - 2.5}px)`; });
  (function loop() { cx += (mx - cx) * .16; cy += (my - cy) * .16; cur.style.transform = `translate(${cx - cur.offsetWidth / 2}px,${cy - cur.offsetHeight / 2}px)`; requestAnimationFrame(loop); })();
  document.addEventListener('pointerover', e => cur.classList.toggle('hover', !!e.target.closest('a,button,label,figure,.prow,input,textarea')));

  /* nav state */
  const nav = $('.nav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* page transition */
  $$('a[href^="/"]:not([href*="#"]):not([target])').forEach(a => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || a.target) return;
    e.preventDefault(); const c = document.createElement('div'); c.className = 'curtain out'; document.body.append(c);
    setTimeout(() => location.href = a.href, 480);
  }));

  /* card spotlight */
  $$('.card').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
  }));

  /* magnetic buttons */
  $$('.btn, .mag').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
    b.addEventListener('pointerleave', () => b.style.transform = '');
  });

  /* reveal + counters */
  let pending = $$('.rv');
  const reveal = el => {
    el.classList.add('in');
    if (!document.documentElement.classList.contains('capture')) $$('[data-count]', el).forEach(n => {
      const t = +n.dataset.count, t0 = performance.now();
      const step = now => { const p = Math.min(1, (now - t0) / 1600), v = 1 - Math.pow(1 - p, 3); n.textContent = Math.round(t * v); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  };
  const check = () => {
    pending = pending.filter(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight * .9 && r.bottom > 0) { reveal(el); return false; } return true; });
  };
  addEventListener('scroll', check, { passive: true }); addEventListener('resize', check);
  check(); setInterval(check, 250);

  /* hero portrait zoom-in */
  const frame = $('.frame'); if (frame) setTimeout(() => frame.classList.add('ready'), 150);

  /* typed roles */
  const typed = $('.typed');
  if (typed) {
    const roles = JSON.parse(typed.dataset.roles); let ri = 0, ci = 0, del = false;
    if (document.documentElement.classList.contains('capture')) typed.textContent = roles[0]; else
    (function type() {
      const w = roles[ri]; typed.textContent = w.slice(0, ci);
      if (!del && ci < w.length) ci++; else if (del && ci > 0) ci--; else if (!del) { del = true; return setTimeout(type, 1800); } else { del = false; ri = (ri + 1) % roles.length; }
      setTimeout(type, del ? 28 : 62);
    })();
  }

  /* word-by-word statement highlight on scroll */
  const st = $('.statement');
  if (st) {
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(t => { if (!t.trim()) f.append(t); else { const s = document.createElement('span'); s.className = 'w'; s.textContent = t; f.append(s); } }); n.replaceWith(f); }
      else if (n.nodeType === 1) { n.classList.add('w'); }
    });
    walk(st); const words = $$('.w', st);
    const upd = () => { const r = st.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (r.height + innerHeight * .35))); words.forEach((w, i) => w.classList.toggle('on', i / words.length < p)); };
    addEventListener('scroll', upd, { passive: true }); upd();
  }

  /* project row hover previews (home) */
  const pf = $('.preview-float');
  if (pf) {
    let tx = 0, ty = 0, px = 0, py = 0;
    $$('.prow').forEach(r => {
      r.addEventListener('pointerenter', e => { if (!pf.classList.contains('on')) { tx = px = e.clientX + 190; ty = py = e.clientY; } pf.classList.add('on'); $$('div', pf).forEach(d => d.classList.toggle('show', d.dataset.p === r.dataset.p)); });
      r.addEventListener('pointerleave', () => pf.classList.remove('on'));
    });
    addEventListener('pointermove', e => { tx = e.clientX + 190; ty = e.clientY; });
    (function f() { px += (tx - px) * .12; py += (ty - py) * .12; pf.style.left = px + 'px'; pf.style.top = py + 'px'; requestAnimationFrame(f); })();
  }

  /* lightbox */
  const figs = $$('.gallery figure, .tile[data-zoom]');
  if (figs.length) {
    const lb = document.createElement('div'); lb.className = 'lightbox'; lb.innerHTML = '<img alt="">'; document.body.append(lb);
    figs.forEach(f => f.addEventListener('click', () => { $('img', lb).src = $('img', f).src; lb.classList.add('on'); }));
    lb.addEventListener('click', () => lb.classList.remove('on'));
  }

  /* app showcase galleries (work page) */
  $$('.showcase').forEach(sc => {
    const imgs = $$('.screen img', sc), th = $$('.thumb', sc); let i = 0, timer;
    const show = k => { i = k; imgs.forEach((im, j) => im.classList.toggle('on', j === k)); th.forEach((t, j) => { t.classList.remove('on'); if (j === k) { void t.offsetWidth; t.classList.add('on'); } }); };
    const auto = () => { clearInterval(timer); timer = setInterval(() => { if (!sc.classList.contains('paused')) show((i + 1) % imgs.length); }, 6000); };
    th.forEach((t, k) => t.addEventListener('click', () => { show(k); auto(); }));
    sc.addEventListener('pointerenter', () => sc.classList.add('paused'));
    sc.addEventListener('pointerleave', () => sc.classList.remove('paused'));
    show(0); auto();
  });
  const shots = $$('.screen img');
  if (shots.length) {
    const lb2 = document.createElement('div'); lb2.className = 'lightbox'; lb2.innerHTML = '<img alt="">'; document.body.append(lb2);
    shots.forEach(im => im.addEventListener('click', () => { $('img', lb2).src = im.src; lb2.classList.add('on'); }));
    lb2.addEventListener('click', () => lb2.classList.remove('on'));
  }

  /* live Kigali clock (contact) */
  const clk = $('#kigali');
  if (clk) { const t = () => clk.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Kigali', hour: '2-digit', minute: '2-digit' }); t(); setInterval(t, 10000); }

  /* neural network visual (work page + home preview) */
  $$('svg[data-ann]').forEach(svg => {
    const NS = 'http://www.w3.org/2000/svg', W = 600, H = 400, L = [6, 9, 8, 6, 5], X = [70, 185, 300, 415, 505];
    const names = ['Fireball', 'Lightning', 'Shield', 'Ice Shards', 'Heal'], heads = ['126 in', '256', '128', '64', 'softmax'];
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const mk = (t, a, p = svg) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };
    const N = L.map((n, l) => Array.from({ length: n }, (_, k) => ({ x: X[l], y: 70 + k * (290 / (n - 1)) })));
    const gl = mk('g', {});
    for (let l = 0; l < 4; l++) for (const a of N[l]) for (const b of N[l + 1]) mk('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: 'rgba(236,230,218,.06)' }, gl);
    heads.forEach((h, l) => { const t = mk('text', { x: X[l], y: 38, 'text-anchor': 'middle', fill: '#6c685d', 'font-size': 11, 'font-family': 'JetBrains Mono,monospace' }); t.textContent = h; });
    const C = N.map(Lr => Lr.map(n => mk('circle', { cx: n.x, cy: n.y, r: 6.5, fill: '#15160f', stroke: 'rgba(236,230,218,.35)', 'stroke-width': 1.2 })));
    const bars = N[4].map((n, k) => { const t = mk('text', { x: n.x + 16, y: n.y - 4, fill: '#a39e90', 'font-size': 11.5, 'font-family': 'Inter,sans-serif' }); t.textContent = names[k];
      mk('rect', { x: n.x + 16, y: n.y + 3, width: 60, height: 3, rx: 2, fill: 'rgba(236,230,218,.08)' }); return mk('rect', { x: n.x + 16, y: n.y + 3, width: 6, height: 3, rx: 2, fill: '#d9a65e' }); });
    const dots = mk('g', {}); let P = [];
    const fire = () => {
      const win = Math.random() * 5 | 0;
      for (let l = 0; l < 4; l++) for (let r = 0; r < 5; r++) {
        const a = N[l][Math.random() * L[l] | 0], b = l === 3 ? N[4][win] : N[l + 1][Math.random() * L[l + 1] | 0];
        P.push({ a, b, t: -l * .85 - r * .12 });
      }
      setTimeout(() => {
        C[4].forEach((c, k) => { c.setAttribute('fill', k === win ? '#d9a65e' : '#15160f'); c.setAttribute('stroke', k === win ? '#d9a65e' : 'rgba(236,230,218,.35)'); });
        let rest = 1; bars.forEach((b, k) => { const v = k === win ? .82 + Math.random() * .15 : Math.random() * .06; b.setAttribute('width', Math.max(3, v * 60)); });
      }, 3300);
    };
    (function anim() {
      dots.innerHTML = '';
      P = P.filter(p => (p.t += .02) <= 1);
      for (const p of P) if (p.t >= 0) mk('circle', { cx: p.a.x + (p.b.x - p.a.x) * p.t, cy: p.a.y + (p.b.y - p.a.y) * p.t, r: 2.6, fill: '#e9c48a' }, dots);
      requestAnimationFrame(anim);
    })();
    fire(); setInterval(fire, 4300);
  });
})();

/* ---------- on-camera stage: muted graded loop + her words timed to the clip ---------- */
(() => {
  const stages = [...document.querySelectorAll('.stage')];
  if (!stages.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const show = (box, html) => {
    const src = document.createElement('div'); src.innerHTML = html;
    const q = document.createElement('p'); q.className = 'q'; let i = 0;
    src.childNodes.forEach(n => n.textContent.split(/(\s+)/).forEach(w => {
      if (!w) return;
      if (/^\s+$/.test(w)) return q.append(' ');
      const s = document.createElement('span');
      s.className = 'w' + (n.nodeType === 1 ? ' em' : '');
      s.style.transitionDelay = (i++ * 75) + 'ms';
      s.textContent = w; q.append(s);
    }));
    box.querySelectorAll('.q').forEach(o => { o.classList.remove('in'); o.classList.add('out'); setTimeout(() => o.remove(), 500); });
    box.append(q);
    requestAnimationFrame(() => requestAnimationFrame(() => q.classList.add('in')));
  };

  const build = stage => {
    const { id } = stage.dataset, s = +stage.dataset.start, e = +stage.dataset.end, cut = +stage.dataset.blackout || e;
    const cues = [...stage.querySelectorAll('.cues li')].map(li => ({ t: +li.dataset.t, html: li.innerHTML }));
    const box = stage.querySelector('.quote'), bar = stage.querySelector('.prog span');
    const btn = stage.querySelector('.snd'), label = btn.querySelector('span:last-child');
    const mount = document.createElement('div'); stage.querySelector('.vid').appendChild(mount);
    let p, ready = false, visible = true, cur = -1, timer;

    const tick = () => {
      if (!ready) return;
      const t = p.getCurrentTime();
      bar.style.width = Math.max(0, Math.min(1, (t - s) / (e - s))) * 100 + '%';
      stage.classList.toggle('ending', t >= cut); /* fade to a title card before the camera cuts away */
      let k = -1; cues.forEach((c, n) => { if (t >= c.t) k = n; });
      if (k !== cur && k >= 0) { cur = k; show(box, cues[k].html); }
    };
    const restart = () => { cur = -1; stage.classList.remove('ending'); p.seekTo(s, true); p.playVideo(); };
    const setSound = on => {
      stage.classList.toggle('sound', on);
      label.textContent = on ? 'Sound on' : 'Hear it';
      if (on) { p.unMute(); p.setVolume(100); restart(); } else p.mute();
    };

    p = new YT.Player(mount, {
      host: 'https://www.youtube-nocookie.com', videoId: id,
      playerVars: { autoplay: 0, mute: 1, controls: 0, disablekb: 1, fs: 0, rel: 0, playsinline: 1, iv_load_policy: 3, cc_load_policy: 0, modestbranding: 1, start: Math.floor(s), end: Math.ceil(e) },
      events: {
        onReady: () => { ready = true; p.mute(); if (visible && !reduce) restart(); },
        onStateChange: ev => {
          if (ev.data === YT.PlayerState.PLAYING) { stage.classList.add('live'); clearInterval(timer); timer = setInterval(tick, 100); }
          if (ev.data === YT.PlayerState.PAUSED) clearInterval(timer);
          if (ev.data === YT.PlayerState.ENDED) { clearInterval(timer); stage.classList.add('ending'); setTimeout(restart, 1800); }
        }
      }
    });

    btn.addEventListener('click', e => { e.stopPropagation(); if (ready) setSound(!stage.classList.contains('sound')); });
    stage.addEventListener('click', e => { if (!e.target.closest('a,button') && ready) setSound(!stage.classList.contains('sound')); });
    new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (!ready) return;
      if (visible && (!reduce || stage.classList.contains('sound'))) p.playVideo(); else p.pauseVideo();
    }, { threshold: 0.3 }).observe(stage);
  };

  /* only load YouTube once a stage gets close to the screen */
  const go = () => {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { io.unobserve(en.target); build(en.target); } }), { rootMargin: '300px' });
    stages.forEach(st => io.observe(st));
  };
  if (window.YT && YT.Player) return go();
  const prev = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = () => { prev && prev(); go(); };
  const tag = document.createElement('script'); tag.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(tag);
})();

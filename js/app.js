/* Presentation engine: scenes that play themselves, video-style transitions, presenter notes. No timers. */
(function () {
  const S = window.SCENES, SEC = window.SECTIONS;
  const isPresenter = location.hash === '#presenter';
  const $ = s => document.querySelector(s);
  const secOf = sc => SEC.find(x => x.id === sc.section);

  /* When each step of a scene plays by itself (ms after the scene enters). One click per scene. */
  const AUTO = {
    map: [2600, 3400, 4200, 5000, 6400],
    'entry-options': [1500, 2700, 3900, 5100, 9500],
    tce: [700, 3000, 5200],
    oli: [1600, 2700, 3800, 5600],
    jis: [1700],
    'value-chain': [700, 1400, 2100, 4400],
    'local-content': [2600, 4600, 6800, 9400],
    exposure: [2600, 4800, 7300, 9800],
    resilience: [1500, 2500, 3500, 4500, 5500],
    constraint: [1800, 4400],
    roadmap: [1200, 3300, 5400, 7800],
    upgrade: [1500, 3600, 5700],
    capital: [1200, 2700, 4200],
    'why-sa': [2400, 4200, 6000, 7800],
    myths: [1500, 3000, 4500, 6000, 7500],
    scenarios: [1500, 6500, 11500],
    verdict: [2800, 5800],
  };

  if (isPresenter) { initPresenter(); return; }

  /* ---------------- state ---------------- */
  const st = { idx: 0, step: 0, timers: [] };
  const api = { next, prev, go, get step() { return st.step; }, countUp, setStep(n) { st.step = n; applyStep(); } };

  /* ---------------- build ---------------- */
  const host = $('#scenes');
  S.forEach(sc => {
    const d = document.createElement('section');
    d.className = 'scene' + (sc.cls ? ' ' + sc.cls : '');
    d.id = 's-' + sc.id;
    d.innerHTML = sc.html;
    d.querySelectorAll('.rv').forEach((e, k) => e.style.setProperty('--i', e.dataset.i || k));
    d.querySelectorAll('h1.title').forEach(splitWords);
    d.querySelectorAll('[data-split]').forEach(splitChars);
    host.appendChild(d);
    sc.el = d;
    if (sc.init) sc.init(d, api);
  });
  $('#hud-sections').innerHTML = SEC.filter(s => s.budget).map(s => `<span data-sec="${s.id}"></span>`).join('');

  /* character split for the cover title */
  function splitChars(h) {
    const t = h.textContent; h.textContent = '';
    [...t].forEach((c, i) => { const s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--c', i); s.textContent = c === ' ' ? '\u00a0' : c; h.appendChild(s); });
  }
  /* titles enter word by word (blur-slide, as in the video) */
  function splitWords(h) {
    let i = 0;
    [...h.childNodes].forEach(node => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w'; w.style.setProperty('--w', i++); w.textContent = part; frag.appendChild(w);
        });
        h.replaceChild(frag, node);
      } else if (node.nodeType === 1) {
        const w = document.createElement('span'); w.className = 'w'; w.style.setProperty('--w', i++);
        h.replaceChild(w, node); w.appendChild(node);
      }
    });
  }

  /* ---------------- scale ---------------- */
  function fit() { const k = Math.min(innerWidth / 1920, innerHeight / 1080); $('#stage').style.transform = `scale(${k})`; }
  addEventListener('resize', fit); fit();

  /* ---------------- navigation ---------------- */
  function clearAuto() { st.timers.forEach(clearTimeout); st.timers = []; }
  function autoplay(sc) {
    clearAuto();
    const steps = autoSteps(sc);
    if (!steps) return;
    const times = AUTO[sc.id] || Array.from({ length: steps }, (_, k) => 900 + k * 1700);
    times.slice(0, steps).forEach((ms, k) => st.timers.push(setTimeout(() => { if (st.step < k + 1) { st.step = k + 1; applyStep(); } }, ms)));
  }
  function go(i, step = 0, dir = 1, auto = true) {
    if (i < 0 || i >= S.length) return;
    const old = S[st.idx], nu = S[i];
    clearAuto();
    if (old && old !== nu) {
      old.el.classList.remove('active');
      const cls = dir >= 0 ? 'leave-fwd' : 'leave-back';
      old.el.classList.add(cls);
      setTimeout(() => old.el.classList.remove(cls), 700);
      if (old.leave) old.leave(old.el, api);
    }
    st.idx = i; st.step = step;
    if (old !== nu) {
      /* wipe any state left from an earlier visit instantly, so nothing flashes and then hides */
      nu.el.classList.add('reset');
      nu.el.querySelectorAll('.on,.open,.ko-on,.tie,.sel-on').forEach(e => e.classList.remove('on', 'open', 'ko-on', 'tie', 'sel-on'));
      void nu.el.offsetWidth;
      nu.el.classList.remove('reset');
    }
    nu.el.classList.add('active');
    if (old !== nu) {
      if (nu.cam) BG.setCam(nu.cam);
      BG.sun(i / (S.length - 1));
      Ambient.duck(nu.id === 'video');
      Ambient.whoosh(nu.id === 'video' ? 0 : 1);
      BG.alarm(false);
      const sk = $('#streak'); sk.classList.remove('go'); void sk.offsetWidth; sk.classList.add('go');
      if (nu.enter) nu.enter(nu.el, api);
    }
    document.body.classList.toggle('clean', !!nu.clean);
    hud();
    applyStep();
    if (auto && step === 0) autoplay(nu);
  }
  function applyStep() {
    const sc = S[st.idx];
    sc.el.querySelectorAll('[data-s]').forEach(e => e.classList.toggle('on', st.step >= +e.dataset.s));
    if (sc.step) sc.step(sc.el, st.step, api);
    setTimeout(() => countUp(sc.el), 60);
    renderDots(); renderNotes(); broadcast();
    history.replaceState(null, '', '#' + sc.id + (st.step ? '/' + st.step : ''));
  }
  /* → finishes the scene if it is still playing, otherwise moves on */
  /* steps that play by themselves; scenes with manualFrom keep the rest for the presenter's clicks */
  function autoSteps(sc) { return sc.manualFrom != null ? Math.min(sc.manualFrom, sc.steps || 0) : (sc.steps || 0); }
  /* → finishes the self-playing part; then (manual scenes) one step per click; then the next scene */
  function next() {
    const sc = S[st.idx], max = sc.steps || 0, auto = autoSteps(sc);
    if (st.step < auto) { clearAuto(); st.step = auto; applyStep(); }
    else if (st.step < max) { clearAuto(); st.step++; applyStep(); }
    else go(st.idx + 1, 0, 1);
  }
  function prev() {
    if (st.idx > 0) go(st.idx - 1, S[st.idx - 1].steps || 0, -1, false);
  }

  /* animated numbers: <span data-count="414268" data-dec="0" data-pre="" data-suf=""> */
  function countUp(root) {
    root.querySelectorAll('[data-count]').forEach(e => {
      const hidden = e.closest('[data-s]:not(.on)');
      if (hidden) { e.dataset.done = ''; e.textContent = (e.dataset.pre || '') + '0' + (e.dataset.suf || ''); return; }
      if (e.dataset.done) return; e.dataset.done = '1';
      const to = +e.dataset.count, dec = +(e.dataset.dec || 0), t0 = performance.now(), dur = +(e.dataset.dur || 1400);
      const tick = t => {
        const p = Math.min(1, (t - t0) / dur), v = to * (1 - Math.pow(1 - p, 4));
        e.textContent = (e.dataset.pre || '') + v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (e.dataset.suf || '');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  /* ---------------- HUD ---------------- */
  let lastSec = null;
  function hud() {
    const sc = S[st.idx], s = secOf(sc);
    $('#hud-speaker').innerHTML = s.budget ? `<small>On stage</small>${s.speaker}` : '';
    const order = SEC.map(x => x.id), ci = order.indexOf(s.id);
    document.querySelectorAll('#hud-sections span').forEach(e => {
      const i = order.indexOf(e.dataset.sec);
      e.className = i === ci ? 'cur' : i < ci ? 'done' : '';
    });
    if (lastSec !== s.id) {
      lastSec = s.id;
      const n = String(Math.max(ci, 1)).padStart(2, '0');
      $('#hud-chapter').innerHTML = `<em>[</em> <span>${n} / ${s.name}</span> <em>]</em>`;
    }
  }
  function renderDots() {
    const n = S[st.idx].steps || 0;
    $('#stepdots').innerHTML = n ? Array.from({ length: n + 1 }, (_, k) => `<b class="${k <= st.step ? 'on' : ''}"></b>`).join('') : '';
  }
  function renderNotes() {
    const sc = S[st.idx];
    $('#notes').innerHTML = `<div class="tag" style="margin-bottom:10px">${secOf(sc).speaker} · notes</div><ul>${(sc.notes || []).map(n => `<li>${n}</li>`).join('')}</ul>`;
  }

  /* ---------------- presenter link (notes only) ---------------- */
  let pwin = null;
  function broadcast() {
    if (!pwin || pwin.closed) return;
    const sc = S[st.idx], nx = S[st.idx + 1], s = secOf(sc);
    pwin.postMessage({ kind: 'antolin', title: sc.title, sec: s.name, speaker: s.speaker, notes: sc.notes || [], next: nx ? `${secOf(nx).speaker.split(' ')[0]} · ${nx.title}` : 'End' }, '*');
  }
  addEventListener('message', e => {
    if (!e.data || e.data.kind !== 'antolin-cmd') return;
    if (e.data.cmd === 'next') next(); if (e.data.cmd === 'prev') prev();
    if (e.data.cmd === 'hello') broadcast();
  });

  /* ---------------- keys ---------------- */
  addEventListener('keydown', e => {
    Ambient.start();   // audio needs a first key press (browser rule)
    if (e.target.tagName === 'INPUT') { if (!['ArrowRight', 'ArrowLeft', 'PageDown', 'PageUp'].includes(e.key)) return; e.target.blur(); }
    const k = e.key;
    if (['ArrowRight', 'PageDown', ' ', 'Enter', 'ArrowDown'].includes(k)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp', 'ArrowUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
    else if (/^[1-7]$/.test(k)) { const id = SEC[+k - 1].id; const i = S.findIndex(s => s.section === id); if (i >= 0) go(i); }
    else if (k === 'p' || k === 'P') { pwin = window.open(location.href.split('#')[0] + '#presenter', 'antolin-presenter', 'width=1100,height=720'); setTimeout(broadcast, 800); }
    else if (k === 'n' || k === 'N') document.body.classList.toggle('show-notes');
    else if (k === 'h' || k === 'H' || k === '?') document.body.classList.toggle('show-help');
    else if (k === 'b' || k === 'B' || k === '.') document.body.classList.toggle('black');
    else if (k === 'c' || k === 'C') document.body.classList.toggle('clean');
    else if (k === 'w' || k === 'W') BG.wave(0.8);
    else if (k === 's' || k === 'S') Ambient.toggle();
    else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
    else if (S[st.idx].key) S[st.idx].key(k, S[st.idx].el, api);
  });

  /* ---------------- start ---------------- */
  function fromHash() {
    if (location.hash === '#presenter') { location.reload(); return; }
    const h = location.hash.slice(1).split('/');
    const i = Math.max(0, S.findIndex(s => s.id === h[0])), stp = +(h[1] || 0);
    if (i !== st.idx || stp !== st.step || !S[i].el.classList.contains('active')) go(i, stp);
  }
  addEventListener('hashchange', fromHash);
  fromHash();

  /* ================= presenter UI ================= */
  function initPresenter() {
    document.body.classList.add('presenter');
    document.title = 'Presenter view';
    const pv = $('#pv');
    pv.innerHTML = `
      <div class="pv-top"><span id="pv-sec"></span></div>
      <div class="pv-notes"><h2 id="pv-title"></h2><ul id="pv-list"></ul></div>
      <div class="pv-side"><div class="tag">Next</div><h3 id="pv-next"></h3>
        <div class="tag" style="margin-top:30px">Keys</div><p style="margin-top:8px;line-height:1.8">→ next · ← back</p></div>
      <div class="pv-btns"><button class="btn" id="pv-prev">◀ Back</button><button class="btn sel" id="pv-nextb">Next ▶</button></div>`;
    const send = cmd => window.opener && window.opener.postMessage({ kind: 'antolin-cmd', cmd }, '*');
    $('#pv-prev').onclick = () => send('prev'); $('#pv-nextb').onclick = () => send('next');
    addEventListener('keydown', e => {
      if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); send('next'); }
      if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); send('prev'); }
    });
    addEventListener('message', e => {
      const d = e.data; if (!d || d.kind !== 'antolin') return;
      $('#pv-sec').textContent = `${d.sec.toUpperCase()} · ${d.speaker}`;
      $('#pv-title').textContent = d.title; $('#pv-next').textContent = d.next;
      $('#pv-list').innerHTML = d.notes.map(n => `<li>${n}</li>`).join('');
    });
    send('hello');
  }
})();

/* All scenes. Each: id, section, title, cam [x,y,zoom], steps, html, notes, optional init/enter/step/leave/key. */
(function () {
  const IMG = 'assets/img/';
  const head = (k, t, lead) => `<div class="kicker rv">${k}</div><h1 class="title rv">${t}</h1>${lead ? `<p class="lead rv">${lead}</p>` : ''}`;
  const lock = `<svg viewBox="0 0 32 32"><path class="shack" d="M10 14v-4a6 6 0 0 1 12 0v4"/><rect x="7" y="14" width="18" height="13" rx="2"/></svg>`;

  /* ---------- South Africa (real geometry from js/geo-sa.js) ---------- */
  const G = window.GEO_SA;
  const MAP = { x: 100, y: 175, s: 0.86 };
  const pin = k => [MAP.x + G.plants[k][0] * MAP.s, MAP.y + G.plants[k][1] * MAP.s];
  const CARD_X = 1080, CARD_Y = [40, 205, 370, 535];
  const PLANTS = [
    { k: 'kariega', n: 'Kariega', oem: 'Volkswagen', car: 'Polo · Polo Vivo', mode: 'JIS / JIT', cl: 'Eastern Cape' },
    { k: 'rosslyn', n: 'Rosslyn', oem: 'BMW (+ Nissan)', car: 'X3', mode: 'JIT sequencing', cl: 'Gauteng' },
    { k: 'silverton', n: 'Silverton', oem: 'Ford', car: 'Ranger', mode: 'JIS direct line feed', cl: 'Gauteng' },
    { k: 'durban', n: 'Durban', oem: 'Toyota', car: 'Hilux · Fortuner', mode: 'Regional assembly hub', cl: 'KwaZulu-Natal' }
  ];

  /* ---------- Entry-mode heat map data ---------- */
  const CRIT = ['Control of JIS delivery', 'IP protection', 'Feasibility (freight, sequence)', 'Low capital at risk', 'Exit flexibility', 'Local legitimacy (B-BBEE)'];
  const OPTS = [
    { n: 'Exporting', s: [2, 5, 1, 5, 5, 1], ko: 'Fails on physics: bulky parts cannot follow a line sequence across an ocean' },
    { n: 'Licensing', s: [1, 1, 3, 5, 4, 3] },
    { n: 'Joint venture', s: [3, 3, 4, 3, 2, 5] },
    { n: 'Wholly owned FDI', s: [5, 5, 5, 1, 1, 3] }
  ];
  const WEIGHTS = { jis: [2, 1, 2, 1, 1, 1], lev: [2, 1, 2, 2, 2, 1] };
  const heat = v => ['', 'rgba(255,90,99,.30)', 'rgba(255,140,80,.22)', 'rgba(226,166,107,.18)', 'rgba(241,228,212,.20)', 'rgba(255,107,44,.30)'][v];

  /* ---------- Risks ---------- */
  const RISKS = [
    { n: 'Europe dependence', l: 3, i: 5, r: 120, c: 'rgba(255,90,99,.35)', ev: '80.3% of SA vehicle exports go to the EU and UK. Medium likelihood, very high impact: this is the risk that matters.' },
    { n: 'EU "Made in EU" rules', l: 3, i: 4, r: 92, c: 'rgba(226,166,107,.28)', ev: 'The proposed Industrial Accelerator Act favours EU content (Crowell & Moring, 2026). The effect on SA is our inference, not settled.' },
    { n: 'Weak PHEV demand', l: 4, i: 4, r: 96, c: 'rgba(255,90,99,.30)', ev: 'Ford cut Silverton from three shifts to two as Ranger PHEV demand disappointed (Professional Van, 2025).' },
    { n: 'US access', l: 5, i: 1.3, r: 84, c: 'rgba(255,107,44,.18)', ev: '25% Section 232 tariff and AGOA eligibility ends 1 Jan 2027. Very likely, but low impact: the US was already a minor destination.' },
    { n: 'Chinese imports', l: 4, i: 3, r: 80, c: 'rgba(226,166,107,.22)', ev: 'Imports are about two thirds of local sales; component closures reported.' },
    { n: 'Rand volatility', l: 4.2, i: 2.4, r: 70, c: 'rgba(226,166,107,.18)', ev: 'Rand swings move the cost of imported inputs (electronics, resins, fabrics).' }
  ];

  const SCEN = {
    base: { n: 'Base', t: 'Slow electrification, Europe stays open', sig: 'Stable EU access; hybrid volumes stay modest', resp: 'Execute Protect and Adapt as planned', st: ['st-go', 'st-go', 'st-wait'], lb: ['GO', 'GO', 'WAIT FOR GATE'] },
    down: { n: 'Downside', t: 'EU rules exclude SA and PHEV demand stays weak', sig: 'Final Industrial Accelerator Act text; further shift cuts', resp: 'Freeze Scale, run the plants for cash, consider a partner', st: ['st-go', 'st-freeze', 'st-freeze'], lb: ['RUN FOR CASH', 'FREEZE', 'FREEZE'] },
    up: { n: 'Upside', t: 'Reformed APDP2 and new OEMs localise', sig: 'New programme awards; Stellantis restarts Coega', resp: 'Accelerate Scale with customer co-investment', st: ['st-go', 'st-go', 'st-acc'], lb: ['GO', 'GO', 'ACCELERATE'] }
  };

  window.SCENES = [

  /* ================= OPENING ================= */
  { id: 'title', section: 'intro', title: 'Title', cam: [0, 0, 1], cls: 'full', clean: true, steps: 0,
    html: `
      <svg class="t-seal" viewBox="0 0 300 300"><defs><path id="sealp" d="M150,150 m-118,0 a118,118 0 1,1 236,0 a118,118 0 1,1 -236,0"/></defs>
        <text><textPath href="#sealp">INTERNATIONALIZATION STRATEGY · UFV · 2026 · INTERNATIONALIZATION STRATEGY · UFV · 2026 ·</textPath></text>
        <circle cx="150" cy="150" r="78" fill="none" stroke="rgba(255,107,44,.45)"/><text x="150" y="168" text-anchor="middle" class="t-seal-c">GA</text></svg>
      <div class="t-cover">
        <div class="kicker t-k">A strategic case · South Africa</div>
        <h1 class="t-line1" data-split>Grupo Antolín</h1>
        <h2 class="t-line2" data-split>in South Africa</h2>
        <div class="t-rule"></div>
        <div class="t-sub"><span>Protect</span><i>·</i><span>Adapt</span><i>·</i><span>then Scale</span></div>
        <div class="t-team">${['Rodrigo Morales', 'Santiago Sánchez Ruíz', 'Sara Gámez', 'María Victoria Ruisanchez', 'Lucía Camacho', 'Beltrán García San Miguel'].map((n, i) => `<span style="--i:${i}">${n}</span>`).join('')}</div>
      </div>
      <div class="t-start">PRESS → TO START</div>`,
    notes: ['Wait for silence. Pressing → starts Rodrigo\'s video.']
  },


  /* ================= CONTEXT (VIDEO) ================= */
  { id: 'video', section: 'context', title: 'Context video', cam: [300, -200, 1.1], cls: 'full', clean: true, steps: 0,
    html: `<div class="v-wrap">
        <video preload="auto" playsinline></video>
        <div class="v-ph">
          <div class="kicker">Context · narrated by Rodrigo Morales</div>
          <div class="big">Video goes here</div>
          <p class="lead" style="text-align:center">Save it as <b class="mono">assets/video/context.mp4</b>. Until then this placeholder runs a 3:37 rehearsal timer. Press → to skip.</p>
          <div class="big cyan mono" id="v-sim" style="font-size:64px">00:00</div>
        </div>
        <div class="v-tag">CONTEXT · RODRIGO MORALES</div>
        <div class="v-play"></div>
        <div class="v-bar"><div class="v-time"></div><div class="v-seek"><div class="v-chapters"></div><div class="v-knob"></div><div class="v-tip"></div></div><div class="v-labels"></div></div>
      </div>`,
    init(el) {
      const v = el.querySelector('video'), wrap = el.querySelector('.v-wrap');
      const C = window.CHAPTERS, L = window.VIDEO_LENGTH;
      const w = C.map((c, i) => (C[i + 1] ? C[i + 1].t : L) - c.t);
      el.querySelector('.v-chapters').innerHTML = w.map(x => `<div style="--w:${x}"><i></i></div>`).join('');
      el.querySelector('.v-labels').innerHTML = C.map((c, i) => `<span style="--w:${w[i]}">${c.label.toUpperCase()}</span>`).join('');
      v.addEventListener('error', () => wrap.classList.add('missing'));
      v.src = window.VIDEO_SRC;
      this._sim = 0;
      /* mouse: click the picture to pause; click or drag the bar (or a chapter name) to jump */
      const me = this, seek = el.querySelector('.v-seek'), tip = el.querySelector('.v-tip');
      const toggle = () => { clearTimeout(me._pt); v.paused ? v.play().catch(() => {}) : v.pause(); };
      const jump = t => { if (!v.duration) return; clearTimeout(me._pt); v.currentTime = Math.max(0, Math.min(t, v.duration - 0.5)); };
      const frac = e => { const r = seek.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); };
      const clock = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
      el.querySelectorAll('video,.v-play').forEach(n => n.addEventListener('click', toggle));
      v.addEventListener('pause', () => wrap.classList.toggle('paused', !v.ended));
      v.addEventListener('play', () => wrap.classList.remove('paused'));
      let drag = false;
      seek.addEventListener('pointerdown', e => { drag = true; seek.setPointerCapture(e.pointerId); jump(frac(e) * v.duration); });
      seek.addEventListener('pointermove', e => {
        const f = frac(e); tip.style.left = f * 100 + '%'; tip.textContent = clock(f * (v.duration || L));
        if (drag) jump(f * v.duration);
      });
      seek.addEventListener('pointerup', () => { drag = false; });
      seek.addEventListener('pointercancel', () => { drag = false; });
      el.querySelectorAll('.v-labels span').forEach((s, i) => s.addEventListener('click', () => jump(C[i].t + 0.1)));
      let idle;
      wrap.addEventListener('pointermove', () => { wrap.classList.add('ui'); clearTimeout(idle); idle = setTimeout(() => wrap.classList.remove('ui'), 2500); });
      wrap.addEventListener('pointerleave', () => wrap.classList.remove('ui'));
      this._clock = clock;
    },
    enter(el, api) {
      const v = el.querySelector('video'), wrap = el.querySelector('.v-wrap'), me = this;
      const C = window.CHAPTERS, L = window.VIDEO_LENGTH;
      const bars = el.querySelectorAll('.v-chapters i'), labels = el.querySelectorAll('.v-labels span');
      let last = performance.now(); me._on = true;
      /* the cover is washed away by a big wave, then the video surfaces */
      const fromTitle = !me._seen; me._seen = true;
      const delay = fromTitle ? 1500 : 300;
      if (fromTitle) BG.wave(1.6);
      const startAt = performance.now() + delay;
      clearTimeout(me._pt);
      if (!wrap.classList.contains('missing')) { me._pt = setTimeout(() => me._on && v.play().catch(() => {}), delay); v.onended = () => me._on && api.next(); }
      const loop = t => {
        if (!me._on) return;
        const missing = wrap.classList.contains('missing');
        if (missing && t > startAt) me._sim += (t - Math.max(last, startAt)) / 1000;
        last = t;
        const cur = missing ? me._sim : v.currentTime, len = missing ? L : (v.duration || L);
        if (missing) el.querySelector('#v-sim').textContent = String(Math.floor(cur / 60)).padStart(2, '0') + ':' + String(Math.floor(cur % 60)).padStart(2, '0');
        el.querySelector('.v-time').textContent = me._clock(cur) + ' / ' + me._clock(len);
        el.querySelector('.v-knob').style.left = Math.min(1, cur / len) * 100 + '%';
        C.forEach((c, i) => {
          const end = C[i + 1] ? C[i + 1].t * len / L : len, st = c.t * len / L;
          bars[i].style.width = Math.max(0, Math.min(1, (cur - st) / (end - st))) * 100 + '%';
          labels[i].classList.toggle('cur', cur >= st && cur < end);
        });
        if (missing && cur >= L) { me._on = false; api.next(); return; }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    },
    leave(el) { this._on = false; clearTimeout(this._pt); el.querySelector('video').pause(); },
    key(k, el) { if (k === 'v' || k === 'V') { clearTimeout(this._pt); const v = el.querySelector('video'); v.paused ? v.play() : v.pause(); } },
    notes: ['Rodrigo\'s video plays (3:37). It advances to Santi automatically when it ends.', 'Mouse: click the picture to pause, click or drag the bar (or a chapter name) to jump. V = pause / play. → skips it.']
  },

  /* ================= SANTI · ENTRY MODE ================= */
  { id: 'map', section: 'entry', title: 'Four sites, three clusters', cam: [900, 300, 1.25], steps: 5,
    html: `
      ${head('02 · Entry mode', 'Four sites. <em>Three clusters.</em>')}
      <div class="sa-wrap" style="left:${MAP.x}px;top:${MAP.y}px;transform:scale(${MAP.s})">
        <canvas class="sa-cv" width="${G.w * 2}" height="${G.h * 2}" style="width:${G.w}px;height:${G.h}px"></canvas>
        <svg class="sa-map" viewBox="0 0 ${G.w} ${G.h}" width="${G.w}" height="${G.h}">
          <defs>
            <radialGradient id="saFill" cx="55%" cy="45%" r="70%"><stop offset="0" stop-color="rgba(255,107,44,.16)"/><stop offset="1" stop-color="rgba(160,113,79,.04)"/></radialGradient>
            <filter id="saGlow"><feGaussianBlur stdDeviation="6"/></filter>
          </defs>
          <path class="sa-grat" d="${G.grat}"/>
          ${G.neighbours.map(n => `<path class="sa-nb" d="${n.d}"/>`).join('')}
          ${Object.entries(G.labels).map(([k, p]) => `<text class="sa-nbl" x="${p[0]}" y="${p[1]}">${k.toUpperCase()}</text>`).join('')}
          <text class="sa-ocean" x="${G.ocean.atlantic[0]}" y="${G.ocean.atlantic[1]}">Atlantic Ocean</text>
          <text class="sa-ocean" x="${G.ocean.indian[0]}" y="${G.ocean.indian[1]}">Indian Ocean</text>
          <path class="sa-land" d="${G.sa}" pathLength="1"/>
          ${G.cities.map((c, i) => `<g class="sa-city" style="--i:${i}"><circle cx="${c.p[0]}" cy="${c.p[1]}" r="3.5"/><text x="${c.p[0] + 9}" y="${c.p[1] + 4}">${c.n}</text></g>`).join('')}
          <g class="sa-export" data-s="5" data-fx="none">
            ${[G.ports.durban, G.ports.coega].map(pp => `<path d="M${pp[0]},${pp[1]} C ${pp[0] + 40},${pp[1] + 200} ${300},${850} ${-70},${812}" pathLength="1"/>`).join('')}
            <text class="sa-exl" x="-60" y="790">◂ To EU + UK · 80.3 %</text>
          </g>
        </svg>
      </div>
      ${PLANTS.map((pl, i) => { const [x, y] = pin(pl.k); return `<div class="pin-h" data-s="${i + 1}" data-fx="none" style="left:${x}px;top:${y}px"><i></i><i class="r2"></i><b></b></div>`; }).join('')}
      <svg class="sa-leaders" width="1920" height="910">
        ${PLANTS.map((pl, i) => { const [x, y] = pin(pl.k); const cy = CARD_Y[i] + 62; return `<path data-s="${i + 1}" data-fx="none" pathLength="1" d="M${x},${y} C ${x + 160},${y} ${1000},${cy} ${CARD_X - 6},${cy}"/>`; }).join('')}
      </svg>
      ${PLANTS.map((pl, i) => `<div class="sa-card" data-s="${i + 1}" data-fx="unfold-x" style="top:${CARD_Y[i]}px;left:${CARD_X}px">
          <div class="sa-card-n">0${i + 1}</div>
          <div><div class="tag">${pl.cl}</div><div class="sa-card-t">${pl.n}</div></div>
          <div class="sa-card-d"><span>${pl.oem} · ${pl.car}</span><b>${pl.mode}</b></div></div>`).join('')}
      <div class="lens" data-s="5" data-fx="wipe" style="position:absolute;left:${CARD_X}px;top:${CARD_Y[3] + 160}px;width:700px">
        <div class="tag">Indirect exporter · 80.3 % → EU + UK</div><p>Antolín sells locally, but most cars it equips leave from Durban and Coega for Europe. Its real customer is the European driver.</p></div>
      <div class="sa-chips"><span class="chip">293 employees · 2025</span><span class="chip">IATF 16949</span><span class="chip">Follow-the-customer FDI</span></div>`,
    init(el) {
      const cv = el.querySelector('.sa-cv'), x = cv.getContext('2d'); x.scale(2, 2);
      const land = new Path2D(G.sa);
      x.save(); x.filter = 'blur(6px)'; x.strokeStyle = 'rgba(255,107,44,.55)'; x.lineWidth = 7; x.lineJoin = 'round'; x.stroke(land); x.restore();
      x.fillStyle = 'rgba(255,190,150,.42)'; x.beginPath();
      G.dots.forEach(([px, py]) => { x.moveTo(px + 1.7, py); x.arc(px, py, 1.7, 0, 6.2832); }); x.fill();
    },
    notes: ['Bridge from the video: "Rodrigo showed you where we are. Let\'s zoom in."', 'Each plant lands next to one OEM line: Kariega VW, Rosslyn BMW, Silverton Ford, Durban Toyota.', 'Last beat: the export routes. They sell locally, but demand comes from Europe: indirect exporter.']
  },

  { id: 'entry-options', section: 'entry', title: 'Why wholly owned FDI', cam: [1400, 600, 1.15], steps: 5, manualFrom: 4,
    html: `
      ${head('02 · Entry mode', 'Why a <em>wholly owned</em> subsidiary?', 'Four ways to serve an OEM line, scored 1 (poor) to 5 (strong) · team judgement.')}
      <div class="hm-wrap"><div class="hm" id="hm"></div><div class="hm-frame"></div></div>
      <div class="hm-foot">
        <span class="tag">Weighting</span>
        <button class="btn sel" data-w="jis">JIS-critical business</button>
        <button class="btn" data-w="lev">Leveraged parent (today)</button>
      </div>
      <div class="lens" data-s="5" data-fx="unfold" style="margin-top:20px;max-width:1500px"><div class="tag">Critical lens</div>
        <p>With a leveraged parent, a <b>joint venture or customer-funded structure</b> ties with wholly owned FDI: for new capital it deserves a real comparison, not automatic rejection. <b>Greenfield vs brownfield:</b> upgrading or leasing existing sites keeps capital and exit cost lower than building new.</p></div>`,
    init(el) {
      const hm = el.querySelector('#hm');
      hm.innerHTML = `<div class="h0"></div>${CRIT.map((c, i) => `<div class="h" style="--k:${i}" data-c="${i}"><span>${c}</span><b>×2</b></div>`).join('')}<div class="h" style="--k:6">Total</div>` +
        OPTS.map((o, r) => `<div class="row" data-r="${r}">
          <div class="rl" style="--k:${r}"><span>${o.n}</span></div>
          ${o.s.map((v, ci) => `<div class="c" style="--ci:${ci};--heat:${heat(v)}"><i>${v}</i></div>`).join('')}
          <div class="tot" style="--ci:6">${o.ko ? '<em>Knock-out</em>' : '<i>0</i>'}</div></div>`).join('');
      el.querySelectorAll('[data-w]').forEach(b => b.onclick = () => this._weights(el, b.dataset.w, true));
    },
    _tot(w) { return OPTS.map(o => o.ko ? -1 : o.s.reduce((a, v, i) => a + v * WEIGHTS[w][i], 0)); },
    _count(node, from, to) {
      const t0 = performance.now();
      const tick = t => { const p = Math.min(1, (t - t0) / 700); node.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    },
    _frame(el, rows) {
      const wrap = el.querySelector('.hm-wrap'), fr = el.querySelector('.hm-frame');
      if (!rows.length) { fr.classList.remove('on'); return; }
      const cells = rows.flatMap(r => [...el.querySelectorAll(`.row[data-r="${r}"] > *`)]);
      const wb = wrap.getBoundingClientRect(), k = wb.width / wrap.offsetWidth;
      let x0 = 1e9, y0 = 1e9, x1 = 0, y1 = 0;
      cells.forEach(c => { const b = c.getBoundingClientRect(); x0 = Math.min(x0, b.left); y0 = Math.min(y0, b.top); x1 = Math.max(x1, b.right); y1 = Math.max(y1, b.bottom); });
      Object.assign(fr.style, { left: (x0 - wb.left) / k - 8 + 'px', top: (y0 - wb.top) / k - 8 + 'px', width: (x1 - x0) / k + 16 + 'px', height: (y1 - y0) / k + 16 + 'px' });
      fr.classList.remove('on'); void fr.offsetWidth; fr.classList.add('on');
    },
    _weights(el, w, animate) {
      const prev = this._w;
      this._w = w;
      el.querySelectorAll('[data-w]').forEach(b => b.classList.toggle('sel', b.dataset.w === w));
      el.querySelectorAll('.hm .h[data-c]').forEach((h, i) => h.classList.toggle('w2', WEIGHTS[w][i] === 2));
      const tot = this._tot(w), old = prev ? this._tot(prev) : tot.map(() => 0);
      el.querySelectorAll('.hm .row').forEach((row, r) => {
        const i = row.querySelector('.tot i');
        if (i && row.classList.contains('on') && animate) this._count(i, old[r], tot[r]);
        row.classList.toggle('tie', w === 'lev' && (r === 2 || r === 3));
      });
      const best = Math.max(...tot);
      this._frame(el, tot.map((v, r) => (v === best && el.querySelector(`.row[data-r="${r}"]`).classList.contains('on') ? r : -1)).filter(r => r >= 0));
    },
    enter(el) { this._w = null; el.querySelectorAll('.hm .row').forEach(r => { r.classList.remove('on', 'ko-on'); const i = r.querySelector('.tot i'); if (i) i.textContent = '0'; }); this._weights(el, 'jis', false); },
    step(el, n) {
      const w = n >= 5 ? 'lev' : 'jis';
      el.querySelectorAll('.hm .row').forEach((row, r) => {
        const was = row.classList.contains('on');
        row.classList.toggle('on', n >= r + 1);
        if (n >= r + 1 && !was) {
          row.querySelectorAll('.c i').forEach((c, ci) => { const v = c.textContent; let k = 0; const id = setInterval(() => { c.textContent = 1 + Math.floor(Math.random() * 5); if (++k > 6 + ci) { clearInterval(id); c.textContent = v; } }, 45); });
          const i = row.querySelector('.tot i'); if (i) setTimeout(() => this._count(i, 0, this._tot(w)[r]), 450);
          if (OPTS[r].ko) setTimeout(() => row.classList.add('ko-on'), 900);
        }
        if (n < r + 1) row.classList.remove('ko-on');
      });
      if (w !== this._w) this._weights(el, w, true);
      else setTimeout(() => this._weights(el, this._w, false), 900);
    },
    notes: ['Exporting fails on physics: headliners and door modules are bulky, fragile and must arrive in sequence.', 'Licensing leaks know-how and leaves Antolín liable for stoppages it cannot control.', 'JV is the serious alternative: shares capital, adds hold-up risk in a chain measured in hours.', 'Wholly owned FDI wins when control and feasibility count double.', 'CLICK: flips to today\'s reality: a leveraged parent. JV ties → for NEW capital, compare fairly.']
  },

  { id: 'tce', section: 'entry', title: 'Transaction costs and legitimacy', cam: [1900, 200, 1.2], steps: 3,
    html: `
      ${head('02 · Entry mode', 'Specific assets call for <em>ownership</em>.')}
      <div class="tce-grid">
        <div>
          <div class="tce-cards" data-s="1" data-fx="none">
            <div class="tce-line"></div>
            ${[['Site', 'Next to one OEM', 'The plant only makes sense beside its customer\'s line.'], ['Physical', 'Tools for one model', 'Moulds and racks designed for a single platform.'], ['Dedicated', 'Volume for one programme', 'Capacity sized to one contract\'s life.']]
              .map((c, i) => `<div class="panel tce-card" style="--i:${i}"><div class="tce-n">0${i + 1}</div><div class="tag">${c[0]} specificity</div><h3>${c[1]}</h3><p>${c[2]}</p></div>`).join('')}
          </div>
          <div class="tce-formula" data-s="2" data-fx="none">
            <span class="tf a">High asset specificity</span><span class="tf op">+</span><span class="tf b">frequent transactions</span><span class="tf op">→</span><span class="tf c">ownership beats market contracts</span>
            <div class="cite tf d">Transaction Cost Economics · Williamson (1985)</div>
          </div>
          <div class="panel tce-bee" data-s="3" data-fx="unfold">
            <div class="tag">Institutional isomorphism · B-BBEE rating</div>
            <div class="bee">${[1, 2, 3, 4, 5, 6, 7, 8].map(l => `<div class="bee-l${l === 4 ? ' me' : ''}" style="--i:${l}">L${l}${l === 4 ? '<i></i><i></i><i></i><i></i>' : ''}</div>`).join('')}</div>
            <p>Antolín holds <b>Level 4</b>: eligible for OEM sourcing, <b>not a differentiator</b>. A better rating is the one lever a JV would give that wholly owned FDI must build on its own.</p>
            <p class="cite" style="margin-top:6px">DiMaggio &amp; Powell (1983)</p>
          </div>
        </div>
        <div class="tce-img"><img class="bp-img" src="${IMG}gravity.png" alt=""></div>
      </div>`,
    notes: ['Three kinds of asset specificity: site, physical, dedicated.', 'Williamson: high specificity + frequent transactions → hierarchy, not market.', 'Institutional side: to be accepted as local, a foreign subsidiary must look local → B-BBEE. Level 4 = eligible, not a differentiator.', 'Handoff: "Sara will now show why these plants are so hard to copy, and how that same strength locks Antolín in."']
  },

  /* ================= SARA · OLI & JIS ================= */
  { id: 'oli', section: 'oli', title: 'Dunning OLI', cam: [2600, -300, 1.1], steps: 4,
    html: `
      ${head('03 · OLI paradigm', 'Why rivals can\'t just <em>move in</em>.')}
      ${[['O', 'Ownership', 'Global leadership in overhead systems, thermoforming and foaming know-how, lighting and electronics, IATF 16949.', 'A newcomer needs years of OEM qualification.'],
         ['L', 'Location', 'Customer clusters in Eastern Cape, Gauteng and KwaZulu-Natal; APDP2 rebates; AIS grants; EU/UK preferential access.', 'The best sites and supplier-park positions are already taken.'],
         ['I', 'Internalization', 'Own control of sequencing, quality and IP.', 'A licensee cannot match the OEM\'s risk tolerance.']]
        .map((o, i) => `
        <div class="oli-col" style="left:${110 + i * 580}px" data-s="${i + 1}" data-fx="none">
          <div class="panel oli-panel"><div class="tag">${o[1]}</div><p>${o[2]}</p><p class="oli-deter">→ ${o[3]}</p></div>
        </div>
        <div class="oli-letter" data-s="${i + 1}" data-fx="none" style="--i:${i};--cx:${660 + i * 300}px;--fx:${140 + i * 580}px">${o[0]}</div>`).join('')}
      <div class="oli-foot" data-s="4" data-fx="none">
        <div class="oli-chips"><span class="chip">VWSA B-rated · 93 % audit</span><span class="chip">Ford Q1</span></div>
        <div class="lens"><div class="tag">But barriers last one model cycle</div><p>At every new platform the contract is competed again. OLI explains why Antolín entered; it does not guarantee it keeps the business. <b>Dynamic capabilities</b> now matter more (Teece, Pisano &amp; Shuen, 1997).</p></div>
      </div>`,
    notes: ['The three letters appear; each one then lands on its argument.', 'O: know-how and certifications → years of qualification for a newcomer.', 'L: the clusters and incentives; the best supplier-park slots are taken.', 'I: control of sequencing, quality and IP.', 'Twist: barriers are real (VWSA 93%, Ford Q1) but only for one model cycle.']
  },

  { id: 'jis', section: 'oli', title: 'Just-in-Sequence', cam: [3200, 200, 1.3], steps: 4, manualFrom: 1,
    html: `
      ${head('03 · Just-in-Sequence', 'Hours, not days. <em>In the exact order.</em>')}
      <div class="jis-grid">
        <div class="jis-box">
          <svg viewBox="0 0 760 640" style="width:760px">
            <circle class="jis-ring" cx="380" cy="320" r="230"/>
            <circle class="jis-draw" cx="380" cy="320" r="230" pathLength="1"/>
            <circle class="jis-flow" cx="380" cy="320" r="230"/>
            <circle id="jis-dot" r="12" fill="#ff6b2c" style="filter:drop-shadow(0 0 10px #ff6b2c)"/>
            ${[['T-24h', 'Raw material prep', 380, 90], ['T-12h', 'Production & kitting', 610, 320], ['T-4h', 'Sequenced transport', 380, 550], ['T-0', 'Installed on the line', 150, 320]]
              .map((n, i) => `<g transform="translate(${n[2] - 125},${n[3] - 44})"><g class="jis-node ${i === 2 ? 'fail' : ''}" style="--k:${i}"><rect width="250" height="88" rx="10"/><text class="t" x="20" y="34">${n[0]}</text><text x="20" y="66">${n[1]}</text></g></g>`).join('')}
            <text x="380" y="300" text-anchor="middle" class="jis-c">OEM BROADCASTS</text>
            <text x="380" y="326" text-anchor="middle" class="jis-c">THE SEQUENCE</text>
            <text id="jis-count" x="380" y="376" text-anchor="middle" style="font:34px Instrument Serif,serif;fill:#f5efe8">0 cars</text>
          </svg>
        </div>
        <div class="jis-side">
          <div class="jis-status"><div class="line-status" id="jis-status">● Line running</div><div class="jis-hint">→ simulate a disruption</div></div>
          <div class="panel" data-s="1" data-fx="slide-r"><div class="tag">Why it locks in the OEM</div><p>Switching supplier means replicating <b>tooling, data integration, racks, location and quality approval</b>.</p></div>
          <div class="jis-alarm"><div class="tag">Line stopped</div><p>One missing module stops the whole line, and every minute carries a penalty. <b>No buffer, no line.</b></p></div>
          <div class="jis-gr" data-s="3" data-fx="none">
            <div class="jis-gr-h"><span>What Antolín gains</span><span>What Antolín risks</span></div>
            ${[['Stable volume for the model\'s life', 'Revenue ends when a model ends or slips'], ['High switching costs for the OEM', 'One missing module stops the line + penalties'], ['Early say in the next design', 'Price pressure on a captive asset'], ['Low finished-goods stock', 'No buffer against power, port or IT failures']]
              .map((r, i) => `<div class="jis-gr-r" style="--i:${i}"><span>${r[0]}</span><span>${r[1]}</span></div>`).join('')}
          </div>
          <div class="lens" data-s="4" data-fx="wipe"><div class="tag">Asymmetric lock-in</div><p>The OEM can re-source at the next model; Antolín cannot move a dedicated plant. Nissan agreed to sell Rosslyn to <b>Chery</b>: that business must be won again.</p></div>
        </div>
      </div>`,
    _set(el, stop) {
      if (!!this._stop === stop) return;
      this._stop = stop;
      el.querySelector('.jis-box').classList.toggle('stopped', stop);
      el.classList.toggle('jis-stop', stop);
      const s = el.querySelector('#jis-status');
      s.className = 'line-status' + (stop ? ' red' : '');
      s.textContent = stop ? '■ Line stopped' : '● Line running';
      BG.alarm(stop);
      if (stop) BG.wave(0.5);
      this._stopT = performance.now();
    },
    enter(el) {
      const dot = el.querySelector('#jis-dot'), cnt = el.querySelector('#jis-count'), me = this;
      me._on = true; me._a = 0; me._cars = 0; me._t0 = performance.now();
      const loop = () => {
        if (!me._on) return;
        const warm = Math.min(1, (performance.now() - me._t0) / 1600);
        if (!me._stop) { me._a += 0.012 * warm; me._cars += 0.06 * warm; cnt.textContent = Math.floor(me._cars) + ' cars'; cnt.style.fill = '#f5efe8'; }
        else { const m = (performance.now() - me._stopT) / 1000; cnt.textContent = Math.floor(m) + ' cars lost'; cnt.style.fill = '#ff4b2b'; }
        const a = me._stop ? Math.PI : me._a;
        dot.setAttribute('cx', 380 + 230 * Math.cos(a - Math.PI / 2)); dot.setAttribute('cy', 320 + 230 * Math.sin(a - Math.PI / 2));
        dot.setAttribute('fill', me._stop ? '#ff4b2b' : '#ff6b2c');
        dot.style.opacity = warm;
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    },
    step(el, n) { this._set(el, n === 2); el.querySelector('.jis-alarm').classList.toggle('on', n === 2); },
    leave(el) { this._on = false; this._set(el, false); },
    key(k, el) { if (k === 'd' || k === 'D') this._set(el, !this._stop); },
    notes: ['JIT = parts when needed. JIS = also in the exact order: colour, trim, options.', '(auto) Why the OEM is locked in.', '→ : the line STOPS — one missing module stops everything.', '→ : line restarts; gains vs risks.', '→ : lock-in is asymmetric; Nissan → Chery shows it.']
  },

  { id: 'value-chain', section: 'oli', title: 'Value chain', cam: [3800, 700, 1.15], steps: 4,
    html: `
      ${head('03 · Value chain', 'Strong in execution. <em>Weak where the next interior is decided.</em>')}
      <div class="vc-support" data-s="4" data-fx="drop">
        <div><div class="tag">Support activity · Technology development</div><h3>Mostly in Spain and other group centres</h3></div>
        <span class="vc-stamp">Weak locally</span>
      </div>
      <div class="vc-chain">
        ${[['Inbound logistics', 'Fabrics, resins and electronics partly imported through congested ports', 'Exposed', 'amber', 1],
           ['Operations', 'Thermoforming, foaming, trimming: capital-intensive but mastered', 'Mastered', 'ink', 2],
           ['Outbound logistics', 'Sequenced racks delivered to the line within hours', 'Differentiator', 'orange', 3],
           ['OEM sales', 'Nomination per platform; competed again each model', 'Re-competed', 'dim', 3]]
          .map((a, i) => `<div class="vc-step vc-${a[3]}" data-s="${a[4]}" data-fx="none" style="--i:${i}"><div class="vc-in"><div class="tag">${a[2]}</div><h3>${a[0]}</h3><p>${a[1]}</p></div></div>`).join('')}
        <div class="vc-pulse"></div>
      </div>
      <div class="vc-strip rv"><img class="bp-img strip" src="${IMG}assembly.png" alt=""></div>`,
    notes: ['Porter (1985). Inbound: exposed to ports and imports.', 'Operations: capital-intensive but well mastered.', 'Outbound: the real differentiator — sequenced racks in hours.', 'Technology development sits in Spain → SA is strong in execution, weak in what defines the next generation.', 'Handoff to Maria Victoria: "Now, what in the environment could break this model?"']
  },

  /* ================= MARIA VICTORIA · RISK ================= */
  { id: 'local-content', section: 'risk', title: 'The 60% local content objective', cam: [4400, -100, 1.2], steps: 4,
    html: `
      ${head('04 · Regulation', '60% is a <em>target</em>, not a mandate.')}
      <div style="display:grid;grid-template-columns:620px 1fr;gap:50px;margin-top:18px">
        <div class="rv">
          <svg viewBox="0 0 600 360" style="width:600px">
            <path d="M60 320 A240 240 0 0 1 540 320" fill="none" stroke="rgba(214,180,150,.12)" stroke-width="44"/>
            <path id="lc-arc" d="M60 320 A240 240 0 0 1 540 320" fill="none" stroke="url(#lcg)" stroke-width="44" pathLength="100" stroke-dasharray="0 100" style="transition:stroke-dasharray 2s cubic-bezier(.2,.8,.2,1)"/>
            <defs><linearGradient id="lcg"><stop offset="0" stop-color="#a0714f"/><stop offset="1" stop-color="#ff6b2c"/></linearGradient></defs>
            <line x1="${300 - 240 * Math.cos(Math.PI * .6)}" y1="${320 - 240 * Math.sin(Math.PI * .6) - 30}" x2="${300 - 240 * Math.cos(Math.PI * .6)}" y2="${320 - 240 * Math.sin(Math.PI * .6) + 30}" stroke="#e2a66b" stroke-width="4" transform="rotate(0)"/>
            <text x="${300 - 262 * Math.cos(Math.PI * .6) + 30}" y="${320 - 262 * Math.sin(Math.PI * .6) - 10}" style="font:16px JetBrains Mono,monospace;fill:#e2a66b">TARGET 60% · 2035</text>
            <text x="300" y="270" text-anchor="middle" style="font:92px Instrument Serif,serif;fill:#f5efe8"><tspan data-count="39.7" data-dec="1" data-suf="%">0</tspan></text>
            <text x="300" y="312" text-anchor="middle" style="font:15px JetBrains Mono,monospace;fill:#c4ad97;letter-spacing:.14em">AVERAGE LOCAL CONTENT TODAY</text>
          </svg>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px"><span class="chip">SAAM 2035</span><span class="chip">224,000 JOBS</span><span class="chip">1% OF WORLD OUTPUT</span></div>
          <p class="cite" style="margin-top:10px">Moneyweb (2026) · The National (2026): SKD support phased out</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:16px">
          <div data-s="1" data-fx="stagger" style="display:flex;gap:10px;align-items:stretch">
            ${['Tier-1 adds local value', 'OEM earns more APDP2 duty rebates', 'OEM pushes localisation down'].map((t, i) => `<div class="panel" style="flex:1;padding:16px 18px;--i:${i * 2}"><div class="tag">${i + 1}</div><p style="color:var(--ink);font-size:19px">${t}</p></div>${i < 2 ? `<div style="display:flex;align-items:center;color:var(--orange);font-size:30px;--i:${i * 2 + 1}">→</div>` : ''}`).join('')}
          </div>
          <div data-s="2" data-fx="flip" style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
            ${[['Procurement', 'Textiles, foams, plastics local; electronics stay imported'], ['Suppliers', 'Qualify B-BBEE sub-suppliers: audits, tooling, training'], ['Costs', 'Higher unit cost at first, offset by rebates and less freight'], ['Incentives', 'AIS cash grant: 25–30% of qualifying assets']].map(x => `<div class="panel" style="padding:14px 16px"><div class="tag cyan">${x[0]}</div><p style="font-size:16px;margin-top:4px">${x[1]}</p></div>`).join('')}
          </div>
          <div class="panel" data-s="3" data-fx="slide-r">
            <div style="display:flex;justify-content:space-between;align-items:center"><div class="tag">AIS calculator · qualifying investment</div>
              <div style="display:flex;gap:8px"><button class="btn sel" data-g="25">25%</button><button class="btn" data-g="30">30%</button></div></div>
            <div style="display:flex;gap:20px;align-items:center;margin:16px 0"><input type="range" id="ais" min="20" max="400" step="10" value="100"><span class="mono" style="font-size:26px;min-width:130px" id="ais-v">R100m</span></div>
            <div style="display:flex;height:42px;font:16px var(--mono)"><div id="ais-g" style="background:rgba(241,228,212,.35);display:flex;align-items:center;padding-left:12px;transition:width .4s"></div><div id="ais-f" style="flex:1;background:rgba(226,166,107,.18);display:flex;align-items:center;padding-left:12px"></div></div>
            <p style="margin-top:10px;font-size:17px">The grant is non-taxable cash, but <b>all the demand risk stays with Antolín</b>.</p>
          </div>
          <div class="lens" data-s="4" data-fx="wipe"><div class="tag">Avoid a frequent error</div><p>The 150% NEV deduction (from March 2026) is for battery-electric and hydrogen vehicle <b>makers</b>. Ranger PHEV and X3 PHEV are plug-in hybrids, and Antolín is an interior supplier: don't count it in the business case.</p></div>
        </div>
      </div>`,
    init(el) {
      const r = el.querySelector('#ais'); this._g = 25;
      const upd = () => {
        const inv = +r.value, g = inv * this._g / 100;
        el.querySelector('#ais-v').textContent = 'R' + inv + 'm';
        el.querySelector('#ais-g').style.width = this._g + '%';
        el.querySelector('#ais-g').textContent = 'Grant R' + Math.round(g) + 'm';
        el.querySelector('#ais-f').textContent = 'Antolín funds R' + Math.round(inv - g) + 'm + all demand risk';
      };
      r.oninput = upd;
      el.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { this._g = +b.dataset.g; el.querySelectorAll('[data-g]').forEach(x => x.classList.toggle('sel', x === b)); upd(); });
      upd();
    },
    enter(el) { const a = el.querySelector('#lc-arc'); a.style.strokeDasharray = '0 100'; setTimeout(() => a.style.strokeDasharray = '39.7 100', 300); },
    notes: ['SAAM 2035: 60% local content, ~224,000 jobs, 1% of world output. It is a target, not a legal obligation per supplier.', 'Reality: average local content ~39.7%.', 'Step 1: APDP2 mechanism — rebates make OEMs push localisation to Tier-1s.', 'Step 3: the AIS calculator. R100m → ~R25m grant; R75m and all demand risk stay with Antolín.', 'Step 4: the NEV 150% deduction is NOT for Antolín.']
  },

  { id: 'exposure', section: 'risk', title: 'Customer and export exposure', cam: [5000, 500, 1.1], steps: 4, manualFrom: 1,
    html: `
      ${head('04 · Host-country risk', 'The risk that matters is <em>Europe</em>, not the US.')}
      <div style="display:grid;grid-template-columns:470px 720px 1fr;gap:40px;margin-top:20px">
        <div class="rv">
          <svg viewBox="0 0 400 400" style="width:400px">
            <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(214,180,150,.12)" stroke-width="46"/>
            <circle id="ex-arc" cx="200" cy="200" r="150" fill="none" stroke="#e2a66b" stroke-width="46" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90 200 200)" style="transition:stroke-dasharray 1.8s cubic-bezier(.2,.8,.2,1)"/>
            <text x="200" y="210" text-anchor="middle" style="font:78px Instrument Serif,serif;fill:#f5efe8"><tspan data-count="80.3" data-dec="1" data-suf="%">0</tspan></text>
            <text x="200" y="246" text-anchor="middle" style="font:14px JetBrains Mono,monospace;fill:#c4ad97;letter-spacing:.12em">OF EXPORTS → EU + UK</text>
          </svg>
          <p class="lead" style="font-size:19px;margin-top:6px"><b><span data-count="414268">0</span></b> vehicles exported in 2025, a record, to 109 countries.</p>
          <p class="cite" style="margin-top:6px">Business Day (2026)</p>
        </div>
        <div data-s="1" data-fx="none" class="rm-host" style="position:relative;padding:0 0 40px 40px">
          <div class="rm" id="rm" style="width:680px;height:480px">
            <div class="q" style="left:50%;top:0;right:0;bottom:50%;background:rgba(255,90,99,.05)"></div>
            <div class="ax" style="left:-34px;top:50%;transform:rotate(-90deg) translateX(50%);transform-origin:left top">Impact →</div>
            <div class="ax" style="bottom:-32px;left:0">Likelihood →</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:16px">
          <div class="panel" data-s="2" data-fx="slide-r" id="rm-detail" style="min-height:220px"><div class="tag">Select a risk</div><h3 id="rm-n">—</h3><p id="rm-e">Click a bubble to see the evidence.</p></div>
          <div class="lens" data-s="3" data-fx="unfold"><div class="tag">CAGE · Ghemawat (2001)</div><p><b>Administrative</b> distance (B-BBEE, APDP2, trade policy) is now a bigger source of uncertainty than geographic distance, which co-location already solved.</p></div>
          <div class="panel" data-s="4" data-fx="drop"><div class="tag green">Faster hedge: diversify customers</div>
            <p style="margin-top:6px">VW small SUV at Kariega (2027) · Chery at Rosslyn · Stellantis at Coega (≥ 2028). <span class="dim">Mercedes-Benz: a target.</span></p></div>
        </div>
      </div>`,
    init(el) {
      const rm = el.querySelector('#rm');
      RISKS.forEach((r, i) => {
        const b = document.createElement('div'); b.className = 'bub'; b.dataset.i = i;
        b.style.cssText = `left:${(r.l - 0.5) / 5 * 100}%;bottom:${(r.i - 0.5) / 5 * 100}%;width:${r.r}px;height:${r.r}px;background:${r.c};border:1px solid ${r.c.replace(/[\d.]+\)$/, '.9)')}`;
        b.style.setProperty('--i', i); b.textContent = r.n; b.onclick = () => this._sel(el, i); rm.appendChild(b);
      });
    },
    _sel(el, i) {
      el.querySelectorAll('.bub').forEach(b => b.classList.toggle('sel', +b.dataset.i === i));
      el.querySelector('#rm-n').textContent = RISKS[i].n; el.querySelector('#rm-e').textContent = RISKS[i].ev;
    },
    enter(el) { const a = el.querySelector('#ex-arc'); a.style.strokeDasharray = '0 100'; setTimeout(() => a.style.strokeDasharray = '80.3 100', 300); },
    step(el, n) { if (n === 2) this._sel(el, 3); if (n >= 3) this._sel(el, 0); },
    notes: ['80.3% of 414,268 exported vehicles go to the EU + UK.', 'Step 2: the US looks scary (25% tariff, AGOA ends 1 Jan 2027) but impact is low.', 'Step 3: Europe dependence is the one that matters. CAGE: administrative distance > geographic.', 'Step 4: hedge = new customers (VW SUV 2027, Chery, Stellantis ≥2028). AfCFTA is long term.']
  },

  { id: 'resilience', section: 'risk', title: 'Protecting JIS against infrastructure risk', cam: [5600, -200, 1.2], steps: 5,
    html: `
      ${head('04 · Infrastructure risk', 'The picture improved. <em>Respond in proportion.</em>')}
      <div style="display:grid;grid-template-columns:1fr 430px;gap:40px;margin-top:18px">
        <div style="display:flex;flex-direction:column;gap:12px">
          <div class="rv" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:8px">
            <div class="panel" style="padding:16px 20px"><div class="big green" style="font-size:54px"><span data-count="560">0</span>+</div><p style="font-size:16px">days without load-shedding (30 Nov 2026)</p></div>
            <div class="panel" style="padding:16px 20px"><div class="big cyan" style="font-size:54px">15 yrs</div><p style="font-size:16px">Transnet ports' highest volume, 2025/26</p></div>
            <div class="panel" style="padding:16px 20px;border-color:rgba(226,166,107,.5)"><div class="big amber" style="font-size:54px">Not zero</div><p style="font-size:16px">local outages, power prices, rail, port strikes</p></div>
          </div>
          ${[['Power', 'Solar + battery under third-party PPAs; generators kept for critical presses', 'No big capex; lowers Scope 2'],
             ['Inventory', 'Buffer by part class: weeks of cover only for imported, long-lead, critical items', 'Money goes where a shortage would stop the line'],
             ['Sourcing', 'Dual-source critical inputs; localise where volume justifies it', 'Shorter lead time, more local content'],
             ['Logistics', 'Alternative port and air-freight triggers agreed with OEMs in advance', 'Cost only when triggered'],
             ['Continuity', 'Shared risk dashboard with customers; annual stoppage drills', 'Protects OEM scorecards']]
            .map((l, i) => `<div class="layer" data-s="${i + 1}" data-fx="${i % 2 ? 'slide-r' : 'slide-l'}"><span class="n">0${i + 1}</span><span class="nm">${l[0]}</span><span>${l[1]}</span><span class="cyan" style="font-size:16px">${l[2]}</span></div>`).join('')}
        </div>
        <div class="stk-wrap"><div class="stk">
            ${['Power', 'Inventory', 'Sourcing', 'Logistics', 'Continuity'].map((n, i) => `<div class="stk-p" data-s="${i + 1}" data-fx="none" style="--z:${i}"><i></i><span>0${i + 1} · ${n.toUpperCase()}</span></div>`).join('')}
            <div class="stk-core" data-s="5" data-fx="none"><b>JIS LINE</b><small>protected</small></div>
          </div><div class="stk-beam" data-s="5" data-fx="none"></div><div class="stk-cap">Five layers · one line kept running</div></div>
      </div>
      <p class="cite" style="margin-top:12px">SAnews (2026)</p>`,
    notes: ['Load-shedding has stopped (560+ days). Ports had their best year in 15. Risk is lower, not gone.', 'So: proportionate layers, not big buffers everywhere.', 'Key idea (step 2): buffer by part class — weeks for imported electronics, nothing for bulky local headliners.', 'Handoff to Lucía: "Given these risks and the group\'s finances, what should Antolín do?"']
  },

  /* ================= LUCÍA · PLAN ================= */
  { id: 'constraint', section: 'plan', title: 'The constraint', cam: [6300, 300, 1.05], steps: 2,
    html: `
      ${head('05 · Plan 2027–2030', 'Start with the <em>constraint</em>.')}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:60px;margin-top:40px;align-items:start">
        <div class="rv">
          <div class="tag">Group debt being restructured</div>
          <div class="big red slam-num" style="font-size:150px;margin:12px 0">€1.2–1.3<span style="font-size:80px">bn</span></div>
          <p class="lead">The group has an agreement with its main banks and is negotiating a recapitalisation with its bondholders.</p>
          <p class="cite" style="margin-top:10px">elEconomista (2026)</p>
        </div>
        <div data-s="1" data-fx="flip" class="panel">
          <div class="tag">Antolín group · 2025 vs 2024 (€m)</div>
          ${[['Sales', 3725, 4190, '-11.1%'], ['EBITDA', 296, 315, '-6%']].map(r => `<div style="margin-top:22px"><div style="display:flex;justify-content:space-between"><span style="font:24px var(--head)">${r[0]}</span><span class="mono"><span class="dim">${r[2].toLocaleString('en-US')} → </span>${r[1].toLocaleString('en-US')} <span class="red">${r[3]}</span></span></div>
            <div class="bar" style="margin-top:8px;height:12px;opacity:.45"><i style="width:${r[2] / 4190 * 100}%"></i></div><div class="bar" style="margin-top:4px"><i style="width:${r[1] / 4190 * 100}%"></i></div></div>`).join('')}
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:28px">
            <div><div class="tag">Net result</div><div class="big red" style="font-size:58px">-€81m</div></div>
            <div><div class="tag">New orders</div><div class="big green" style="font-size:58px">€4.7bn</div></div>
          </div>
          <p class="cite" style="margin-top:12px">Mundoplast (2026) · 2024 figures implied by the reported changes</p>
        </div>
      </div>
      <div class="lens" data-s="2" data-fx="wipe" style="margin-top:34px"><div class="tag">The constraint</div><p style="font-size:26px">Every euro invested in South Africa competes with <b>debt service</b> and with <b>higher-margin, order-backed programmes</b> elsewhere. A plan that assumes generous new capital from Burgos is not feasible.</p></div>`,
    enter(el) { el.querySelectorAll('.bar i').forEach(i => { const w = i.style.width; i.style.width = '0'; setTimeout(() => i.style.width = w, 400); }); },
    notes: ['Start with what limits us: €1.2–1.3bn of debt in restructuring.', 'Sales fell 11.1% (4.6% like-for-like), net loss €81m, but €4.7bn in new orders.', 'Conclusion: every euro for SA competes with debt service and higher-margin programmes. Our plan is built for that.']
  },

  { id: 'why-sa', section: 'plan', title: 'Loss-making: why South Africa?', cam: [6650, 0, 1.1], steps: 4,
    html: `
      ${head('05 · The obvious question', 'Debt eats the profit. <em>Why South Africa?</em>')}
      <div style="display:grid;grid-template-columns:640px 1fr;gap:60px;margin-top:34px;align-items:start">
        <div class="panel wf">
          <div class="tag">Antolín group · 2025 (€m)</div>
          <div class="wf-chart">
            <div class="wf-col"><div class="wf-bar pos" style="--h:296"></div><b>296</b><span>EBITDA<br>the business earns</span></div>
            <div class="wf-col"><div class="wf-bar neg d1" style="--h:269;--off:27"></div><b>−269</b><span>Depreciation<br>and one-offs</span></div>
            <div class="wf-col"><div class="wf-bar neg" style="--h:105;--off:-78"></div><b class="red">−105</b><span><em>Interest and financial costs</em></span></div>
            <div class="wf-col"><div class="wf-bar res" style="--h:81;--off:-81"></div><b class="red">−81</b><span>Net result<br>(incl. −3 tax)</span></div>
            <div class="wf-zero"></div>
          </div>
          <p class="cite" style="margin-top:14px">Grupo Antolín consolidated annual accounts 2025 · operating profit €27m</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:16px">
          <div class="panel" data-s="1" data-fx="slide-r"><div class="tag">01 · The loss is financial, not operational</div><p>The business still makes an <b>operating profit (€27m)</b>. It is <b>€105m of financial costs</b> on the group's debt that turns it into a loss.</p></div>
          <div class="panel" data-s="2" data-fx="slide-r"><div class="tag">02 · But 2026 shows a profit?</div><p><b>+€24.4m</b> to September, thanks to <b>selling three companies in India</b> (€159m). Third quarter alone: about <b>−€32m</b>. The problem is not solved.</p></div>
          <div class="panel" data-s="3" data-fx="slide-r"><div class="tag">03 · We do not go: we are already there</div><p>VW, BMW, Ford and Toyota build in SA and source next door. Leaving would mean <b>losing global programmes</b>. And the unit <b>makes money: €1.6m</b> before tax in 2025.</p></div>
          <div class="panel" data-s="4" data-fx="slide-r" style="border-color:var(--cyan);background:rgba(255,107,44,.1)"><div class="tag">04 · So South Africa must pay its own way</div><p>Customer-paid tooling, AIS grants and solar PPAs: SA must <b>generate cash that helps service the debt</b>, not consume it.</p></div>
        </div>
      </div>`,
    notes: ['Ask it before the professor does: the group lost €81m in 2025. Why spend anything in South Africa?', '1: EBITDA €296m, operating profit +€27m, then −€105m of financial costs: net −€81m. Annual accounts 2025. South African subsidiary: €1.6m profit before tax, €1.2m contribution to group result (annual accounts 2025).', '2: If asked about 2026: nine-month attributable profit €24.4m, but H1 was €56.4m with the India capital gain, so Q3 alone was about −€32m (our subtraction).', '3: Antolín is already there, next to its customers. Leaving loses programmes.', '4: Therefore our plan is capital-light: SA earns cash for the group, it does not ask for it.']
  },

  { id: 'roadmap', section: 'plan', title: 'Protect, Adapt, Scale', cam: [7000, -300, 1.2], steps: 4,
    html: `
      ${head('05 · Action plan', 'Protect. Adapt. <em>Then</em> Scale.', 'Capital is released only when a stage gate is passed.')}
      <div class="rmap" style="margin-top:34px">
        <div class="phase" data-p="1"><div class="yr">2027</div><h3>Protect</h3><ul><li>Win content on the new VW small SUV</li><li>Retain BMW and Ford programmes</li><li>Buffer critical imports</li><li>Sign solar power agreements</li><li>Map revenue by customer and model</li></ul></div>
        <div class="gate" data-g="1"><div class="lock">${lock}</div><div class="gate-txt">Programmes kept · zero stoppages caused by Antolín</div></div>
        <div class="phase" data-p="2"><div class="yr">2028</div><h3>Adapt</h3><ul><li>Assemble and test smart modules with group electronics</li><li>Lightweight and recycled materials</li><li>Train technicians</li></ul></div>
        <div class="gate" data-g="2"><div class="lock">${lock}</div><div class="gate-txt">Nominated contract covers tooling · payback within model life</div></div>
        <div class="phase" data-p="3"><div class="yr">2029–2030</div><h3>Scale</h3><ul><li>Deepen local electronics sub-assembly</li><li>Bid as regional interior integrator</li><li>Pilot AfCFTA supply</li></ul></div>
      </div>
      <table class="tbl" data-s="4" data-fx="wipe" style="margin-top:70px;max-width:1300px">
        <tr><th>Indicator (proposed target)</th><th>Today (est.)</th><th>2030</th></tr>
        <tr><td>VWSA internal quality audit score</td><td>93%</td><td class="cyan">≥ 95%</td></tr>
        <tr><td>Revenue from the largest customer (VW)</td><td>≈ 50% (group: 23%)</td><td class="cyan">&lt; 40%</td></tr>
        <tr><td>Sales from smart or lighting modules</td><td>0% · passive parts only</td><td class="cyan">15%</td></tr>
        <tr><td>Renewable share of plant electricity</td><td>Solar: 9–25% on site (group: 24.6%)</td><td class="cyan">40%</td></tr>
      </table>`,
    step(el, n) {
      el.querySelectorAll('.phase').forEach(p => p.classList.toggle('on', n >= +p.dataset.p));
      el.querySelectorAll('.gate').forEach(g => g.classList.toggle('open', n >= +g.dataset.g + 1));
    },
    notes: ['2027 Protect: defend what we have; win the new VW SUV.', 'Gate 1 opens only if programmes are kept and Antolín causes no stoppages.', 'Gate 2: no Adapt-to-Scale without a nominated customer contract covering tooling.', 'Step 4: the KPIs we\'d track to 2030. Today values are our estimates: VW is the largest of four OEM customers (~half of revenue); SA plants make only passive parts today; the Eskom grid is ~80% coal, so renewables ≈10%.']
  },

  { id: 'upgrade', section: 'plan', title: 'Upgrading the plants', cam: [7600, 400, 1.15], steps: 3,
    html: `
      ${head('05 · Plant upgrade', 'From passive to <em>active</em> surfaces.')}
      <div style="display:grid;grid-template-columns:360px 1fr 1fr;gap:36px;margin-top:22px">
        <div><div class="car-asm">${Array.from({ length: 12 }, (_, k) => { const c = k % 3, r = Math.floor(k / 3), a = (k * 137.5) % 360 * Math.PI / 180, d = 900 + (k * 53) % 500; return `<i style="--bx:${-c * 120}px;--by:${-r * 134.25}px;left:${c * 120}px;top:${r * 134.25}px;--tx:${Math.round(Math.cos(a) * d)}px;--ty:${Math.round(Math.sin(a) * d)}px;--tr:${((k * 47) % 120) - 60}deg;--k:${(k * 5) % 12}"></i>`; }).join('')}<div class="car-frame"></div></div>
          <p class="tag" style="margin-top:10px">Today · headliners, door panels, inserts, armrests</p></div>
        <div style="display:flex;flex-direction:column;gap:14px" data-s="1" data-fx="stagger">
          <div class="tag cyan" style="--i:0">Next · assemble before you manufacture</div>
          ${[['Ambient lighting', 'incl. ISELED'], ['Capacitive controls', 'touch in the trim'], ['Door control units', 'electronics in the door']].map((x, i) => `<div class="panel" style="padding:16px 22px;--i:${i + 1}"><h3 style="font-size:30px;margin:0">${x[0]}</h3><p style="font-size:18px">${x[1]}</p></div>`).join('')}
          <p style="font-size:18px;color:var(--dim);line-height:1.5;--i:4">Import electronics from group centres (incl. Pune), add clean assembly, ESD protection and end-of-line testing locally.</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="panel" data-s="2" data-fx="unfold"><div class="tag">Financing · mostly off the group balance sheet</div>
            ${[['Customer-paid tooling', 'in the programme price'], ['AIS grant', '25–30% of qualifying assets'], ['Section 11D', 'deductions for local development'], ['Solar PPAs', 'third-party power agreements']].map(x => `<div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--line);padding:10px 0;font-size:18px"><span>${x[0]}</span><span class="dim">${x[1]}</span></div>`).join('')}
            <p style="margin-top:12px;font-size:17px">Group puts in <b>know-how and movable equipment</b>, which lowers the cost of exit.</p></div>
          <div class="grid" data-s="3" data-fx="pop" style="grid-template-columns:1fr 1fr;gap:12px">
            <div class="panel" style="padding:16px 18px"><div class="tag">Skills</div><p style="font-size:16px">Trimming → electronics assembly, diagnostics, traceability, software flashing. Counts towards B-BBEE.</p></div>
            <div class="panel" style="padding:16px 18px"><div class="tag">Materials</div><p style="font-size:16px">Recycled plastics, end-of-life tyre content, chemical foaming → SBTi 2034 targets.</p></div>
          </div>
        </div>
      </div>`,
    notes: ['Today SA makes passive parts. Next: ambient lighting (ISELED), capacitive controls, door control units.', 'Assemble before manufacturing: electronics come from group centres; SA adds assembly and testing.', 'Financing comes mostly from outside the group\'s balance sheet.', 'Pune\'s touch panel for Tata proves group capability, not SA demand.', 'Handoff to Beltrán: "So where does South Africa rank for the group\'s capital?"']
  },

  /* ================= BELTRÁN · CAPITAL & VERDICT ================= */
  { id: 'capital', section: 'close', title: 'Capital allocation', cam: [8300, -100, 1.1], steps: 3,
    html: `
      ${head('06 · Capital allocation', 'Spend in the <em>right order</em>.')}
      <div style="display:flex;flex-direction:column;gap:16px;margin-top:40px">
        ${[['1', 'Balance sheet and European consolidation', 'Required by the restructuring; without it nothing else can be financed', 100, ''],
           ['2', 'Order-backed growth: higher margins first, Asia selectively', 'Technology Solutions +14.4%, 16.7% margin · India and ASEAN only against orders (Asia sales −18.9% in 2026)', 72, ''],
           ['3', 'South Africa: maintain, then selective upgrades', 'Profitable only if tied to nominated programmes, with AIS grants and customer-paid tooling', 46, 'cyan']]
          .map((r, i) => `<div data-s="${i + 1}" data-fx="none" class="cap-row" style="display:grid;grid-template-columns:90px 1fr;gap:24px;align-items:center">
            <div class="big ${r[4]}" style="font-size:90px">${r[0]}</div>
            <div class="panel" style="width:${r[3]}%;${r[4] ? 'border-color:var(--cyan);background:rgba(255,107,44,.08)' : ''}"><h3>${r[1]}</h3><p>${r[2]}</p></div></div>`).join('')}
      </div>
      <div class="lens" data-s="3" data-fx="unfold" style="margin-top:28px"><div class="tag">Real options · Kogut &amp; Kulatilaka (1994)</div><p>South Africa is a <b>cash-generating, selectively upgraded node</b>, not the group's next big bet. Each stage buys the right, not the obligation, to invest in the next.</p></div>`,
    notes: ['Priority 1: fix the balance sheet and Europe. Without it, nothing is financeable.', 'Priority 2: electronics and lighting first. Asia (India, ASEAN) grows faster, but comparable sales there fell 18.9% to September 2026 and three Indian companies were sold, so only against orders.', 'Priority 3: South Africa — maintain, upgrade only against contracts.', 'Real options: each gate buys the right, not the obligation, to invest.']
  },

  { id: 'myths', section: 'close', title: 'Claims vs reality', cam: [8900, 500, 1.2], steps: 5, manualFrom: 0,
    html: `
      ${head('06 · Critical reflection', 'We tested the case instead of <em>repeating it</em>.')}
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:30px">
        ${[['Load-shedding disrupts daily production', 'None since May 2025. Local outages remain.'],
           ['APDP2 mandates 60% local content', 'It is a 2035 target. Actual content is near 39.7%.'],
           ['The 150% NEV allowance supports Antolín', 'It targets battery-electric and hydrogen vehicle makers.'],
           ['AGOA supports exports to the US', 'Tariffs apply and SA\'s eligibility ends on 1 January 2027.'],
           ['Invest quickly in smart surfaces', 'The parent\'s finances require contract-backed stages.']]
          .map((m, i) => `<div class="flip" data-f="${i + 1}" style="--i:${i};${i > 2 ? 'height:250px' : ''}"><div class="in">
            <div class="f"><div class="tag">Common claim</div><p><s>${m[0]}</s></p><span class="cite">0${i + 1}</span></div>
            <div class="b"><div class="tag">What we found</div><p>${m[1]}</p><span class="cite green">✓ CHECKED · DEC 2026</span></div></div></div>`).join('')}
      </div>`,
    step(el, n) { el.querySelectorAll('.flip').forEach(f => f.classList.toggle('on', n >= +f.dataset.f)); },
    notes: ['Each CLICK flips one claim from the case material to what we found in end-2026 sources.', 'Message: our recommendation rests on checked facts, not on the case\'s assumptions.']
  },

  { id: 'scenarios', section: 'close', title: 'Scenarios to 2030', cam: [9500, -200, 1.1], steps: 2, manualFrom: 0,
    html: `
      ${head('06 · Scenarios to 2030', 'One plan, <em>three futures</em>.')}
      <div class="scen-btns" style="margin-top:30px">${Object.keys(SCEN).map(k => `<button class="btn" data-k="${k}">${SCEN[k].n}</button>`).join('')}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:30px">
        <div class="panel" style="min-height:330px"><div class="tag" id="sc-tag">Scenario</div><h3 id="sc-t" style="font-size:38px;margin:10px 0 22px"></h3>
          <div class="tag">Signals to watch</div><p id="sc-s" style="font-size:22px;color:var(--ink);margin:6px 0 20px"></p>
          <div class="tag">Our response</div><p id="sc-r" style="font-size:26px;color:var(--cyan);margin-top:6px;font-family:var(--head)"></p></div>
        <div><div class="tag">Roadmap status</div>
          <div class="mini-map">${['Protect', 'Adapt', 'Scale'].map(p => `<div>${p}<small>—</small></div>`).join('')}</div>
          <p class="lead" style="margin-top:30px;font-size:20px">The stage gates make the plan robust: we never commit capital to a future that has not arrived yet.</p></div>
      </div>`,
    init(el) {
      this._set = k => {
        const s = SCEN[k];
        el.querySelectorAll('[data-k]').forEach(b => b.classList.toggle('sel', b.dataset.k === k));
        const pnl = el.querySelector('#sc-t').closest('.panel'); pnl.classList.remove('swap'); void pnl.offsetWidth; pnl.classList.add('swap');
        el.querySelector('#sc-tag').textContent = s.n + ' case';
        el.querySelector('#sc-t').textContent = s.t; el.querySelector('#sc-s').textContent = s.sig; el.querySelector('#sc-r').textContent = s.resp;
        el.querySelectorAll('.mini-map div').forEach((d, i) => { d.className = s.st[i]; d.querySelector('small').textContent = s.lb[i]; });
      };
      el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => this._set(b.dataset.k));
      this._set('base');
    },
    step(el, n) { this._set(['base', 'down', 'up'][n]); },
    notes: ['Base: execute Protect and Adapt.', 'Downside: EU rules exclude SA + weak PHEV → freeze Scale, run for cash, consider a partner.', 'Upside: reformed APDP2 + new OEMs → accelerate Scale with customer co-investment.']
  },

  { id: 'verdict', section: 'close', title: 'Verdict', cam: [10200, 0, 1.3], cls: 'full', steps: 2,
    html: `
      <div class="verdict">
        <div class="kicker" style="justify-content:center">Our recommendation in one line</div>
        <h1 style="margin:24px 0"><span style="animation-delay:.2s">Protect,</span> <span style="animation-delay:.6s">Adapt,</span><br><span class="c" style="animation-delay:1.1s">then Scale.</span></h1>
        <p class="lead" data-s="1" style="text-align:center;max-width:1300px;font-size:27px">Keep South Africa as a <b>cash-generating, contract-backed node</b> and release capital only through stage gates.</p>
        <div data-s="1" style="display:flex;gap:20px;margin-top:34px">
          <span class="chip">ENTRY MODE: RIGHT THEN</span><span class="chip">RISK: EUROPE + PARENT FINANCES</span><span class="chip">NEXT MOVE: CAPITAL-LIGHT</span></div>
        <div data-s="2" style="margin-top:60px;text-align:center">
          <div class="big" style="font-size:64px">Thank you. <span class="cyan">Questions?</span></div>
          <div class="t-team" style="margin-top:24px"><span>Rodrigo Morales</span><span>Santiago Sánchez Ruíz</span><span>Sara Gámez</span><span>María Victoria Ruisanchez</span><span>Lucía Camacho</span><span>Beltrán García San Miguel</span></div>
        </div>
      </div>`,
    notes: ['Pause after "then Scale".', 'Step 1: the one-line recommendation.', 'Step 2: thank you + questions. Whole team steps forward.']
  }
  ];
})();

/* Very quiet ambient sound, generated live (no files): sea swell + a soft whoosh on every scene change.
   Kept far below speech level so it never competes with the presenters. Muted during the video. Key S toggles. */
(function () {
  const LEVEL = 0.05;           // master level (very low on purpose)
  let ctx = null, master = null, sea = null, foam = null, on = true, ducked = false;

  function noiseBuffer(sec) {
    const b = ctx.createBuffer(1, ctx.sampleRate * sec, ctx.sampleRate), d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; } // brown-ish noise
    return b;
  }
  function loopNoise(filterType, freq, q) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuffer(6); src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = filterType; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); g.gain.value = 0;
    src.connect(f); f.connect(g); g.connect(master); src.start();
    return g;
  }
  /* one swash every ~8.5 s: rises fast, fades slowly (same rhythm as the shader) */
  function scheduleSwell(t0) {
    for (let k = 0; k < 40; k++) {
      const t = t0 + k * 8.5;
      sea.gain.setValueAtTime(0.18, t);
      sea.gain.linearRampToValueAtTime(0.75, t + 2.2);
      sea.gain.exponentialRampToValueAtTime(0.18, t + 8.4);
      foam.gain.setValueAtTime(0.02, t + 1.6);
      foam.gain.linearRampToValueAtTime(0.16, t + 2.6);
      foam.gain.exponentialRampToValueAtTime(0.02, t + 6.5);
    }
  }
  function start() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    sea = loopNoise('lowpass', 420, 0.6);
    foam = loopNoise('bandpass', 2600, 0.8);
    scheduleSwell(ctx.currentTime + 0.1);
    setInterval(() => scheduleSwell(ctx.currentTime + 0.1), 8.5 * 40 * 1000 - 2000);
    apply(2);
  }
  function apply(sec) {
    if (!ctx) return;
    const v = on && !ducked ? LEVEL : 0;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(v, ctx.currentTime + (sec || 1));
  }
  function whoosh(strength) {
    if (!ctx || !on || ducked) return;
    const t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = noiseBuffer(1.2);
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.1;
    f.frequency.setValueAtTime(280, t); f.frequency.exponentialRampToValueAtTime(1500, t + 0.55); f.frequency.exponentialRampToValueAtTime(500, t + 1.1);
    const g = ctx.createGain(); const peak = 0.55 * (strength || 1);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);
    s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + 1.2);
  }
  window.Ambient = {
    start, whoosh,
    duck(b) { ducked = b; apply(b ? 0.8 : 2.5); },
    toggle() { on = !on; apply(0.6); return on; },
  };
})();

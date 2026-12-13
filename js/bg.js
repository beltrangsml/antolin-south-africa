/* Background: black-sand shoreline (js/shore.js). Each scene change sends in a wave
   and glides the camera along the beach. Falls back to plain black without WebGL. */
(function () {
  const cv = document.getElementById('bg');
  const RENDER_SCALE = 0.62;                       // GPU budget: render below CSS size, upscale
  let shore = null;
  try { shore = Shore.createShore(cv); } catch (e) { console.warn('Shore shader failed', e); }
  const st = { pan: [0, 0], tpan: [0, 0], surge: 0, target: 0, mem: 0, alarm: 0, talarm: 0, shore: 0.87, tshore: 0.87, sun: 0, tsun: 0 };

  function resize() {
    cv.width = Math.round(innerWidth * RENDER_SCALE * Math.min(devicePixelRatio || 1, 1.5));
    cv.height = Math.round(innerHeight * RENDER_SCALE * Math.min(devicePixelRatio || 1, 1.5));
  }
  addEventListener('resize', resize); resize();

  const t0 = performance.now();
  let last = t0;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    st.pan[0] += (st.tpan[0] - st.pan[0]) * (1 - Math.exp(-dt * 1.6));
    st.pan[1] += (st.tpan[1] - st.pan[1]) * (1 - Math.exp(-dt * 1.6));
    st.target *= Math.exp(-dt * 0.75);               // the wave pulls back slowly…
    st.surge += (st.target - st.surge) * (1 - Math.exp(-dt * (st.target > st.surge ? 3.2 : 1.4))); // …after rushing in
    st.mem = Math.max(st.surge, st.mem * Math.exp(-dt * 0.25)); // wet sand dries even slower
    st.alarm += (st.talarm - st.alarm) * (1 - Math.exp(-dt * 3));
    st.shore += (st.tshore - st.shore) * (1 - Math.exp(-dt * 1.2));
    st.sun += (st.tsun - st.sun) * (1 - Math.exp(-dt * 0.35));   // the light drifts slowly, never jumps
    if (shore) shore.render({ time: (now - t0) / 1000, surge: st.surge, mem: st.mem, pan: st.pan, shore: st.shore, alarm: st.alarm, dim: 1, sun: st.sun });
    requestAnimationFrame(frame);
  }
  if (shore) requestAnimationFrame(frame);
  else cv.style.background = '#070605';

  window.BG = {
    /* c = [x, y, shoreLevel]: camera glides along the beach + new resting waterline; a wave rushes in */
    setCam(c) { st.tpan = [c[0] * 0.9, c[1] * 0.5]; st.target = Math.min(1, Math.max(st.target, st.surge) + 0.7); },
    wave(k) { st.target = Math.min(1.85, Math.max(st.target, st.surge) + (k || 0.6)); },
    sun(p) { st.tsun = Math.max(0, Math.min(1, p)); },
    alarm(on) { st.talarm = on ? 1 : 0; }
  };
})();

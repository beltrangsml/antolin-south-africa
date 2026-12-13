/* Black-sand shoreline with crystal-clear water (WebGL 1, no dependencies).
   Shared by the web (window.Shore) and the video (antolin-video/src/lib/shore.ts — keep in sync).
   Uniforms: time (s), surge (0..1 extra wave reach), pan (px the camera has glided along the beach),
   shore (0..1 resting waterline height), alarm (0..1 red tint), dim (overall brightness). */
(function (root) {
  const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }`;
  const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform float uSurge; uniform float uMem; uniform vec2 uPan;
uniform float uShore; uniform float uAlarm; uniform float uDim; uniform float uScale; uniform float uSun;

float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(h21(i), h21(i+vec2(1.0,0.0)), u.x), mix(h21(i+vec2(0.0,1.0)), h21(i+vec2(1.0,1.0)), u.x), u.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++){ v += a * noise(p); p = m * p; a *= 0.5; } return v; }
float fbm3(vec2 p){ float v = 0.0, a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 3; i++){ v += a * noise(p); p = m * p; a *= 0.5; } return v; }

/* ---------- black volcanic sand (p in screen px at 1080p scale) ---------- */
vec3 sand(vec2 p, float wet){
  vec2 g1 = p / 2.1, g2 = mat2(0.8, -0.6, 0.6, 0.8) * p / 3.3;
  float r1 = h21(floor(g1)), r2 = h21(floor(g2) + 17.0);
  float grain = 0.55 * r1 + 0.45 * r2;
  float big = fbm(p / 260.0);
  vec3 base = mix(vec3(0.040, 0.034, 0.030), vec3(0.105, 0.080, 0.062), big);
  vec3 col = base * (0.45 + 1.15 * pow(grain, 2.0));
  col += vec3(0.16, 0.11, 0.075) * pow(r2, 12.0);                  /* brown quartz grains */
  col += vec3(0.10, 0.10, 0.10) * pow(h21(floor(p / 1.6) + 9.0), 30.0); /* pale grains */
  float warp = fbm(p / 170.0) * 7.0;
  float rip = sin(dot(p, vec2(0.75, 0.66)) / 34.0 + warp);          /* wind / swash ripples */
  col *= 0.86 + 0.16 * rip;
  float mica = step(0.9965, h21(floor(g1) + 3.1));
  float tw = pow(max(0.0, sin(uTime * 2.3 + r1 * 60.0)), 18.0);
  col += vec3(1.0, 0.86, 0.7) * mica * tw * (0.55 + 0.6 * wet);    /* sparkles, stronger when wet */
  return col;
}

/* ---------- caustics (iterative trig field) ---------- */
float caustic(vec2 uv, float t){
  vec2 p = mod(uv * 6.2831, 6.2831) - 250.0; vec2 i = p; float c = 1.0; float inten = 0.005;
  for (int n = 0; n < 4; n++){
    float tt = t * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten)));
  }
  c /= 4.0; c = 1.17 - pow(c, 1.4);
  return pow(abs(c), 8.0);
}

float height(vec2 q, float t){ return fbm3(q * 7.0 + vec2(t * 0.22, t * 0.15)) + 0.45 * fbm3(q * 19.0 - vec2(t * 0.35, -t * 0.2)); }

void main(){
  vec2 frag = gl_FragCoord.xy;
  vec2 px = frag * uScale + uPan;                 /* sand space in 1080p px */
  vec2 q = frag / uRes.y;                         /* aspect-correct 0..1 */
  float aspect = uRes.x / uRes.y;
  float t = uTime;

  /* shoreline: sea at the top-right, beach bottom-left */
  vec2 dir = normalize(vec2(0.38, 0.92));
  float s = dot(q - vec2(aspect * 0.5, 0.5), dir) + 0.5;
  float along = dot(q, vec2(dir.y, -dir.x)) + uPan.x / 1080.0;
  float cyc = fract(t / 8.5);
  float rush = smoothstep(0.0, 0.28, cyc) * (1.0 - smoothstep(0.28, 1.0, cyc));  /* fast up, slow back */
  float edge = uShore - 0.10 * rush - 0.42 * uSurge
             + 0.035 * (fbm(vec2(along * 3.0, t * 0.08)) - 0.5)
             + 0.008 * sin(along * 26.0 + t * 0.9);
  float d = s - edge;                              /* >0 under water */
  float reach = uShore - 0.10 - 0.42 * uMem;       /* how far water has been recently */
  float wet = smoothstep(reach - 0.03, reach + 0.05, s) * (1.0 - step(0.0, d));

  vec3 col;
  if (d > 0.0){
    float hC = height(q, t), e = 0.0025;
    vec2 n = vec2(height(q + vec2(e, 0.0), t) - hC, height(q + vec2(0.0, e), t) - hC) / e;
    float depth = clamp(d * 5.0, 0.0, 1.0);
    vec2 refr = n * (10.0 + 26.0 * depth);
    vec3 bed = sand(px + refr, 1.0) * 0.9;
    float ca = caustic(q * 2.1 + n * 0.03 + uPan / 2600.0, t * 0.45);
    float ca2 = caustic(q * 3.4 - n * 0.02 + 3.1, t * 0.37);
    float shallow = 1.0 - depth * 0.7;
    bed += vec3(1.0, 0.94, 0.84) * (ca * 0.42 + ca2 * 0.22) * shallow;   /* light focused by the ripples */
    bed *= 0.9 + 0.25 * smoothstep(0.3, 0.9, height(q * 0.7, t * 0.6));  /* ripple shading */
    vec3 deep = vec3(0.012, 0.026, 0.03);
    col = mix(bed, deep, 0.06 + 0.42 * depth);                            /* crystal clear in the shallows */
    float fres = 0.25 + 0.75 * depth;
    col += vec3(0.05, 0.06, 0.066) * fres * (0.55 + 0.45 * fbm3(q * vec2(2.0, 6.0) + vec2(t * 0.04, 0.0)));
    float glint = pow(max(0.0, dot(normalize(vec3(-n * 0.9, 1.0)), normalize(vec3(mix(-0.45, 0.6, uSun), mix(0.75, 0.35, uSun), 0.76)))), 120.0);
    col += vec3(1.0, 0.92, 0.8) * glint * 0.7;
    /* foam: broken crest at the edge, net-like lace behind it, a few bubbles */
    float brk = smoothstep(0.38, 0.72, fbm(q * vec2(85.0) + vec2(t * 0.7, t * 0.3)));
    float crest = smoothstep(0.007 + 0.014 * rush, 0.0, d) * (0.35 + 0.65 * brk);
    float laceN = fbm(q * 26.0 + vec2(t * 0.06, t * 0.22) + n * 0.2);
    float lace = smoothstep(0.06, 0.0, abs(laceN - 0.5)) * exp(-d * 16.0) * 0.5;
    lace += smoothstep(0.7, 0.85, fbm(q * 48.0 - vec2(0.0, t * 0.2))) * exp(-d * 28.0) * 0.35;
    float bubbles = step(0.988, h21(floor(px / 2.5) + floor(t * 4.0))) * exp(-d * 35.0) * 0.6;
    col = mix(col, vec3(0.92, 0.9, 0.86), clamp(crest * 0.8 + lace + bubbles, 0.0, 0.85));
  } else {
    col = sand(px, wet);
    col *= 1.0 - 0.42 * wet;                                         /* wet sand darkens */
    col += vec3(0.30, 0.29, 0.27) * wet * 0.05 * (0.4 + fbm3(px / 80.0)); /* wet gloss */
    float sheen = pow(max(0.0, 1.0 - abs((s - edge) + 0.015) * 22.0), 3.0) * wet;
    col += vec3(0.75, 0.7, 0.62) * sheen * 0.10;                    /* glossy film just behind the water */
    float film = smoothstep(-0.012, 0.0, d);                        /* thin receding water film */
    col = mix(col, col * 0.8 + vec3(0.02, 0.025, 0.028), film);
  }

  /* warm low sun from the top-left + vignette + alarm */
  float vig = smoothstep(1.25, 0.25, length((frag / uRes - vec2(0.5, 0.52)) * vec2(1.15, 1.0)));
  col *= (0.55 + 0.6 * vig);
  vec2 sunP = mix(vec2(-0.05, 1.05), vec2(1.08, 0.82), uSun);        /* sun moves across the session */
  vec3 sunC = mix(vec3(0.075, 0.062, 0.042), vec3(0.17, 0.05, 0.0), smoothstep(0.35, 1.0, uSun));
  col += sunC * smoothstep(1.0, 0.0, length((frag / uRes - sunP) * vec2(1.0, 1.25))) * (0.55 + 0.35 * uSun);
  col *= mix(vec3(0.98, 1.0, 1.03), vec3(1.07, 0.96, 0.88), uSun);
  col = mix(col, col * vec3(1.35, 0.72, 0.55) + vec3(0.035, 0.004, 0.0), uAlarm);
  col *= uDim;
  gl_FragColor = vec4(pow(col, vec3(0.92)), 1.0);
}`;

  function createShore(canvas, opts) {
    opts = opts || {};
    const gl = canvas.getContext('webgl', { antialias: false, preserveDrawingBuffer: !!opts.preserve, premultipliedAlpha: false });
    if (!gl) return null;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr);
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ['uRes', 'uTime', 'uSurge', 'uMem', 'uPan', 'uShore', 'uAlarm', 'uDim', 'uScale', 'uSun'].forEach(n => U[n] = gl.getUniformLocation(pr, n));
    return {
      render(s) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(U.uRes, canvas.width, canvas.height);
        gl.uniform1f(U.uScale, 1080 / canvas.height);
        gl.uniform1f(U.uTime, s.time);
        gl.uniform1f(U.uSurge, s.surge || 0);
        gl.uniform1f(U.uMem, s.mem == null ? (s.surge || 0) : s.mem);
        gl.uniform2f(U.uPan, s.pan ? s.pan[0] : 0, s.pan ? s.pan[1] : 0);
        gl.uniform1f(U.uShore, s.shore == null ? 0.78 : s.shore);
        gl.uniform1f(U.uAlarm, s.alarm || 0);
        gl.uniform1f(U.uDim, s.dim == null ? 1 : s.dim);
        gl.uniform1f(U.uSun, s.sun || 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };
  }
  root.Shore = { createShore, FRAG, VERT };
})(typeof window !== 'undefined' ? window : globalThis);

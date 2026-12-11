// The garden in the hero, painted live: a willow whose strands swing in the
// wind, grass that bends as gusts cross the garden, nodding flowers and a
// shimmer on the water channel (jub). Plain WebGL2, no dependencies.
//
// How a frame is made:
//   1. Scene pass, at a reduced resolution, into two targets: colour, and a
//      "flow" map that says which way the brush should run at each pixel.
//      The still drawing (garden.svg) is drawn as one texture, with its
//      flowers, cypresses and trees bent by warping the texture lookup;
//      willow strands and grass blades are drawn on top as tapered strips.
//   2. Paint pass: a Kuwahara filter stretched along the flow, which turns
//      the drawing into flat, directional patches of paint.
//   3. Final pass, at full resolution: oriented brush dabs give the paint a
//      lit relief, plus a fixed canvas grain. The sky stays transparent, so
//      the page's own paper shows through behind the headline.
//
// Wind: one gust field drifts across the garden from one side to the other;
// everything that moves reads it at its own root, so a gust visibly
// travels. Strand and blade tips read it a moment later than their roots.
//
// If anything fails (no WebGL2, an error, no first frame within 1.4 s, a
// lost context), the drawn SVG poster simply stays. Under reduced motion a
// single still painted frame is drawn.

const hero = document.querySelector(".hero");
const canvas = hero && hero.querySelector("canvas.garden-canvas");
const poster = hero && hero.querySelector(".scene img:not(.willow)");
const willowImg = hero && hero.querySelector(".scene img.willow");

const params = new URLSearchParams(location.search);
const STAGE = { scene: 0, paint: 1, final: 2 }[params.get("garden")] ?? 2;
const DEBUG = params.has("garden");

const VIEW_W = 1600;
const VIEW_H = 1000;
const FAILOVER_MS = 1400;
const PAINT_RADIUS = 2.4;

/* ------------------------------------------------------------------ */
/* Shared GLSL                                                          */
/* ------------------------------------------------------------------ */

const NOISE = `
float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
vec2 hash22(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy);
}
float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}`;

// Layered wind, read at a root position in drawing units (the 1600 x 1000
// viewBox). h is how far along the plant (0 root .. 1 tip).
const WIND = `
uniform float uTime;
const vec2 WIND_DIR = vec2(0.97, 0.24);
float windBend(vec2 root, float t, float h, float phase) {
  vec2 u = root / 100.0;
  float gust = smoothstep(0.18, 0.82, valueNoise(u * 0.3 - WIND_DIR * t * 0.32));
  float ripple = valueNoise(u * 1.3 - WIND_DIR * t * 1.1);
  float flutter = sin(t * (2.4 + 1.6 * h) + phase + dot(u, WIND_DIR) * 1.4);
  return 0.1 + 0.62 * gust + 0.12 * ripple + 0.06 * flutter;
}`;

const FULLSCREEN_VS = `#version 300 es
const vec2 P[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() { gl_Position = vec4(P[gl_VertexID], 0.0, 1.0); }`;

// Flow is stored as a doubled angle, so a stroke direction and its reverse
// are the same: (cos 2a, sin 2a) mapped to 0..1, then coherence, then alpha.
const FLOW_ENC = `
vec4 encodeFlow(vec2 dir, float coherence, float alpha) {
  float a = atan(dir.y, dir.x);
  vec2 e = vec2(cos(2.0 * a), sin(2.0 * a)) * 0.5 + 0.5;
  return vec4(e, coherence, 1.0) * alpha;
}`;

/* Scene pass, part 1: the still drawing, with its plants bent by the wind. */
const BACKDROP_FS = `#version 300 es
precision highp float;
${NOISE}
${WIND}
${FLOW_ENC}
uniform sampler2D uTex;
uniform vec2 uSize;     // target size in pixels
uniform vec2 uOffset;   // where drawing (0,0) lands, in target pixels
uniform float uScale;   // target pixels per drawing unit
uniform vec4 uBend[24]; // root x, root y, height, half width
uniform vec4 uBend2[24];// amplitude, phase, exponent, flow kind
uniform int uBendCount;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oFlow;

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  vec2 q = (px - uOffset) / uScale;

  // Bend: each plant shears sideways by an amount that grows with height
  // above its root. Looking the texture up at the un-sheared point moves
  // the drawn plant; the weight fades the shear out around it.
  vec2 src = q;
  float upright = 0.0;
  float swirl = 0.0;
  float fine = 0.0;
  for (int i = 0; i < 24; i++) {
    if (i >= uBendCount) break;
    vec4 b = uBend[i];
    vec4 c = uBend2[i];
    float top = b.y - b.z;
    // Most pixels are nowhere near this plant.
    if (q.y > b.y || q.y < top - 40.0 || abs(q.x - b.x) > b.w * 1.25 + 12.0) continue;
    float hf = clamp((b.y - q.y) / b.z, 0.0, 1.0);
    float wb = windBend(b.xy, uTime - 0.35 * hf, hf, c.y) - 0.32;
    float dx = c.x * b.z * wb * pow(hf, c.z);
    float wx = 1.0 - smoothstep(b.w * 0.8, b.w * 1.25, abs(q.x - b.x - dx));
    float wy = smoothstep(top - 40.0, top - 4.0, q.y);
    src.x -= dx * wx * wy;
    float inside = wx * step(top, q.y) * step(q.y, b.y);
    upright = max(upright, inside * step(0.5, c.w) * step(c.w, 1.5));
    swirl = max(swirl, inside * step(1.5, c.w));
    // Flower heads are small: mark them so the paint pass keeps them.
    fine = max(fine, wx * wy * step(c.w, 2.5) * step(b.z, 200.0) * max(step(c.w, 0.5), smoothstep(0.55, 0.75, hf)));
  }

  vec4 col = texture(uTex, src / vec2(${VIEW_W}.0, ${VIEW_H}.0));

  // The water channel: slow drifting glints where the drawing is jub-blue.
  float jub = smoothstep(0.14, 0.24, col.b - col.r) * (1.0 - smoothstep(0.03, 0.09, abs(col.g - col.b)));
  if (jub > 0.0) {
    float n1 = valueNoise(vec2(q.x * 0.016 - uTime * 0.16, q.y * 0.21));
    float n2 = valueNoise(vec2(q.x * 0.045 + uTime * 0.09, q.y * 0.33 + 7.0));
    float glint = smoothstep(0.5, 0.66, n1 * 0.7 + n2 * 0.45);
    col.rgb = mix(col.rgb, vec3(0.85, 0.94, 0.91) * col.a, glint * jub * 0.6);
  }
  oColor = col;

  // Brush direction: along the hills, round the sun, up the trees and
  // stems, curling in the pomegranate's crown.
  float tilt = (valueNoise(q * 0.012) - 0.5) * 0.7;
  vec2 dir = vec2(cos(tilt), sin(tilt));
  float coh = 0.55 + 0.35 * jub;
  vec2 sun = q - vec2(330.0, 250.0);
  if (length(sun) < 128.0) { dir = normalize(vec2(-sun.y, sun.x) + 1e-4); coh = 0.8; }
  // Plant regions are boxes; the lighter hill showing inside a box keeps
  // the hill's own direction.
  float lum = col.a > 0.01 ? dot(col.rgb / col.a, vec3(0.2126, 0.7152, 0.0722)) : 1.0;
  float plant = 1.0 - smoothstep(0.5, 0.56, lum);
  upright *= plant;
  swirl *= plant;
  if (upright > 0.5) { dir = vec2(0.08 * (valueNoise(q * 0.05) - 0.5), 1.0); coh = 0.85; }
  if (swirl > 0.5) {
    float a = valueNoise(q * 0.03) * 6.2832;
    dir = vec2(cos(a), sin(a)); coh = 0.45;
  }
  // Coherence below 0.25 is a flag for fine detail (see the paint pass).
  if (fine > 0.5) coh = 0.12;
  oFlow = encodeFlow(dir, coh, col.a);
}`;

/* Scene pass, part 2: willow strands and grass blades, one instanced strip
   each. The strip is a chain of segments whose angles are summed here, so
   the root stays put and the tip moves most, a little behind the root. */
const STRAND_VS = `#version 300 es
precision highp float;
${NOISE}
${WIND}
layout(location = 0) in vec2 aV;    // s (0 root .. 1 tip), side (-1 | 1)
layout(location = 1) in vec4 aA;    // root x, root y, length, width
layout(location = 2) in vec4 aB;    // rest angle, curl, wind amount, phase
layout(location = 3) in vec4 aC;    // lag, tip width, curl decay, sway
layout(location = 4) in vec3 aCol;
layout(location = 5) in vec3 aTip;
uniform int uSeg;
uniform vec2 uSize;
uniform vec2 uOffset;
uniform float uScale;
uniform float uMinWidth; // thinnest strip, in target pixels
out vec3 vCol;
out float vSide;
out float vCover;
out vec2 vDir;
out vec2 vLeaf;

float segAngle(float s) {
  float wb = windBend(aA.xy, uTime - aC.x * s, s, aB.w) - 0.26;
  float sway = aC.w * sin(uTime * (0.9 + 0.25 * fract(aB.w)) + aB.w * 3.1 - s * 2.6) * s;
  return aB.x + aB.y * exp(-s * aC.z) + aB.z * wb * (0.25 + 0.75 * s) + sway;
}

void main() {
  float s = aV.x;
  float seg = float(uSeg);
  int k = int(floor(s * seg + 0.5));
  vec2 p = aA.xy;
  float step_ = aA.z / seg;
  for (int i = 0; i < 16; i++) {
    if (i >= k) break;
    float a = segAngle((float(i) + 0.5) / seg);
    p += vec2(sin(a), cos(a)) * step_;
  }
  float at = segAngle(clamp(s, 0.5 / seg, 1.0 - 0.5 / seg));
  vec2 t = vec2(sin(at), cos(at));
  vec2 n = vec2(-t.y, t.x);
  float w = aA.w * mix(1.0, aC.y, s) * uScale;
  float wDrawn = max(w, uMinWidth);
  p += n * aV.y * 0.5 * wDrawn / uScale;
  vCover = w / wDrawn;
  vSide = aV.y;
  vDir = t;
  vLeaf = vec2(s * aA.z / 7.0, aB.w);
  vCol = mix(aCol, aTip, smoothstep(0.15, 1.0, s));
  vec2 px = p * uScale + uOffset;
  vec2 ndc = px / uSize * 2.0 - 1.0;
  gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);
}`;

const STRAND_FS = `#version 300 es
precision highp float;
${FLOW_ENC}
in vec3 vCol;
in float vSide;
in float vCover;
in vec2 vDir;
in vec2 vLeaf;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oFlow;
void main() {
  // Leaves along the strand: the edge swells and narrows, out of step on
  // the two sides. (Blades are short enough to stay nearly smooth.)
  float leaf = 0.78 + 0.22 * sin(vLeaf.x * 6.2832 + vLeaf.y + step(0.0, vSide) * 2.1);
  float a = (1.0 - smoothstep(0.55 * leaf, leaf, abs(vSide))) * vCover;
  oColor = vec4(vCol * a, a);
  oFlow = encodeFlow(vDir, 1.0, a);
}`;

/* Paint pass: a four-sector Kuwahara filter, its window turned to the
   brush direction and stretched along it where the direction is clear. */
const PAINT_FS = `#version 300 es
precision highp float;
uniform sampler2D uColor;
uniform sampler2D uFlow;
uniform vec2 uSize;
uniform float uRadius;
out vec4 oColor;

vec2 flowDir(vec4 f, out float coherence) {
  if (f.a < 0.01) { coherence = 0.0; return vec2(1.0, 0.0); }
  vec3 e = f.rgb / f.a;
  vec2 v = e.xy * 2.0 - 1.0;
  coherence = e.z * clamp(length(v), 0.0, 1.0);
  float a = 0.5 * atan(v.y, v.x);
  return vec2(cos(a), sin(a));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  float coh;
  vec4 f = texture(uFlow, uv);
  vec2 d = flowDir(f, coh);
  float fine = f.a > 0.01 ? 1.0 - smoothstep(0.15, 0.25, f.b / f.a) : 0.0;
  float radius = uRadius * mix(1.0, 0.4, fine);
  // Flow is stored with y pointing down the drawing; the texture's y is up.
  d.y = -d.y;
  vec2 n = vec2(-d.y, d.x);
  float stretch = mix(1.0, 2.3, coh);
  vec2 ax = d * stretch * radius / 3.0 / uSize;
  // Across a clear stroke (a strand, a blade) the window is nearly a line,
  // so thin strokes survive the filter.
  vec2 ay = n * radius * mix(1.0 / sqrt(stretch), 0.18, smoothstep(0.8, 1.0, coh)) / 3.0 / uSize;

  vec4 m[4];
  vec3 s2[4];
  for (int k = 0; k < 4; k++) { m[k] = vec4(0.0); s2[k] = vec3(0.0); }
  for (int j = -3; j <= 3; j++) {
    for (int i = -3; i <= 3; i++) {
      vec4 c = texture(uColor, uv + ax * float(i) + ay * float(j));
      vec3 c2 = c.rgb * c.rgb;
      if (i >= 0 && j >= 0) { m[0] += c; s2[0] += c2; }
      if (i <= 0 && j >= 0) { m[1] += c; s2[1] += c2; }
      if (i <= 0 && j <= 0) { m[2] += c; s2[2] += c2; }
      if (i >= 0 && j <= 0) { m[3] += c; s2[3] += c2; }
    }
  }
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (int k = 0; k < 4; k++) {
    vec4 mean = m[k] / 16.0;
    vec3 v3 = s2[k] / 16.0 - mean.rgb * mean.rgb;
    float v = max(0.0, v3.r + v3.g + v3.b);
    float w = 1.0 / (1.0 + pow(v * 900.0, 2.0));
    acc += mean * w;
    wsum += w;
  }
  vec4 col = acc / wsum;
  // A light posterise, so patches of paint read as patches.
  if (col.a > 0.001) {
    vec3 c = col.rgb / col.a;
    vec3 poster = floor(c * 12.0 + 0.5) / 12.0;
    col.rgb = mix(c, poster, 0.35) * col.a;
  }
  oColor = col;
}`;

/* Final pass: brush dabs, relief, canvas grain. */
const FINAL_FS = `#version 300 es
precision highp float;
${NOISE}
uniform sampler2D uPaint;
uniform sampler2D uScene;
uniform sampler2D uFlow;
uniform vec2 uSize;     // canvas pixels
uniform float uDpr;
uniform float uRelief;
uniform int uStage;
out vec4 oColor;

const float CELL = 16.0;

vec2 flowAt(vec2 uv) {
  vec4 f = texture(uFlow, uv);
  if (f.a < 0.01) return vec2(1.0, 0.0);
  vec2 v = (f.rg / f.a) * 2.0 - 1.0;
  float a = 0.5 * atan(v.y, v.x);
  return vec2(cos(a), -sin(a));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  if (uStage == 0) { oColor = texture(uScene, uv); return; }
  vec4 paint = texture(uPaint, uv);
  if (uStage == 1) { oColor = paint; return; }
  vec3 col = paint.rgb / max(paint.a, 0.003);

  // Dabs on a fixed grid (16 CSS px cells): each is a short oriented stroke
  // with a domed, bristled height. Where dabs overlap, the one with the
  // higher random rank sits on top, so their edges leave small ridges.
  vec2 p = gl_FragCoord.xy / uDpr;
  vec2 cell = floor(p / CELL);
  // Every dab near this pixel takes the brush direction found here, which
  // costs one lookup instead of one per dab and lets dabs follow curves.
  vec2 d0 = flowAt(uv);
  float height = 0.0;
  float rank = -1.0;
  float tint = 0.0;
  for (int y = -2; y <= 2; y++) {
    for (int x = -2; x <= 2; x++) {
      vec2 c = cell + vec2(float(x), float(y));
      vec2 h = hash22(c);
      vec2 centre = (c + 0.5 + (h - 0.5) * 0.8) * CELL;
      vec2 d = d0;
      float jitter = (hash12(c + 17.3) - 0.5) * 0.5;
      d = vec2(d.x * cos(jitter) - d.y * sin(jitter), d.x * sin(jitter) + d.y * cos(jitter));
      vec2 r = p - centre;
      float along = dot(r, d);
      float across = dot(r, vec2(-d.y, d.x));
      float halfLen = mix(11.0, 22.0, h.x);
      float halfWid = mix(3.4, 7.5, h.y);
      float e = (along * along) / (halfLen * halfLen) + (across * across) / (halfWid * halfWid);
      if (e < 1.0) {
        float r2 = hash12(c + 3.7);
        if (r2 > rank) {
          rank = r2;
          float bristle = 0.8 + 0.2 * sin(across / halfWid * 7.0 + r2 * 40.0);
          height = sqrt(1.0 - e) * bristle;
          tint = r2 - 0.5;
        }
      }
    }
  }
  vec2 grad = clamp(vec2(dFdx(height), dFdy(height)), -0.12, 0.12) * uRelief * 2.0;
  vec3 normal = normalize(vec3(-grad, 1.0));
  vec3 light = normalize(vec3(-0.45, 0.6, 0.66));
  float lit = dot(normal, light) - light.z;
  col *= 1.0 + lit * 0.45 + tint * 0.04;

  // Canvas weave and a fixed grain, then dither. None of it moves.
  vec2 wv = sin(p * vec2(1.05, 1.15));
  float grain = wv.x * wv.y * 0.5 + (valueNoise(p * 0.7) - 0.5);
  col *= 1.0 + grain * 0.035;
  col += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
  oColor = paint.a < 0.003 ? vec4(0.0) : vec4(clamp(col, 0.0, 1.0) * paint.a, paint.a);
}`;

/* ------------------------------------------------------------------ */
/* The garden's moving parts, in drawing units                          */
/* ------------------------------------------------------------------ */

// A tiny random generator, so the garden is the same on every visit.
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Sample a path made of M and C commands into a lookup y(x).
function curve(d) {
  const nums = d.match(/-?\d+(\.\d+)?/g).map(Number);
  const pts = [];
  let x0 = nums[0];
  let y0 = nums[1];
  for (let i = 2; i + 5 < nums.length; i += 6) {
    const [x1, y1, x2, y2, x3, y3] = nums.slice(i, i + 6);
    for (let k = 0; k <= 24; k++) {
      const t = k / 24;
      const u = 1 - t;
      pts.push([
        u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
        u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3,
      ]);
    }
    x0 = x3;
    y0 = y3;
  }
  return (x) => {
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1];
      const [bx, by] = pts[i];
      if ((x >= ax && x <= bx) || (x <= ax && x >= bx)) {
        const t = bx === ax ? 0 : (x - ax) / (bx - ax);
        return ay + (by - ay) * t;
      }
    }
    return pts[x < pts[0][0] ? 0 : pts.length - 1][1];
  };
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mixc = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

const DOME_TOP = curve("M70 640 C 80 520 160 455 250 452 C 345 450 420 520 430 640");
const DOME_BOTTOM = curve("M430 640 C 400 610 330 590 250 590 C 170 590 100 610 70 640");
const BACK_HILL = curve("M0 760 C 220 700 420 690 640 720 C 900 755 1150 735 1350 715 C 1460 705 1540 712 1600 720");
const FRONT_HILL = curve("M0 845 C 260 800 560 800 820 822 C 1080 845 1340 830 1600 812");
const JUB_TOP = curve("M0 902 C 400 890 900 892 1600 884");
const BANK = curve("M0 936 C 400 924 900 926 1600 918");

// 18 floats per strand: root x, root y, length, width | rest angle, curl,
// wind, phase | lag, tip width, curl decay, sway | colour | tip colour.
function willowStrands() {
  const rand = rng(11);
  const out = [];
  const layers = [
    // count, depth into the crown, colours, tip colour, wind
    { n: 52, depth: [18, 60], cols: ["#5f8a33", "#6f9637", "#66903a"], tip: "#7fa043", wind: 0.26, w: [7, 10] },
    { n: 60, depth: [6, 42], cols: ["#86a83f", "#7fa043", "#8fb046"], tip: "#a3bf55", wind: 0.32, w: [6, 8.5] },
    { n: 44, depth: [0, 26], cols: ["#9cba4b", "#a9c257", "#93b44a"], tip: "#bccf6c", wind: 0.38, w: [4.5, 7] },
  ];
  for (const L of layers) {
    for (let i = 0; i < L.n; i++) {
      const u = (i + rand() * 0.9) / L.n;
      const x = 84 + u * 332;
      const top = DOME_TOP(x);
      const bottom = DOME_BOTTOM(x);
      const depth = L.depth[0] + rand() * (L.depth[1] - L.depth[0]);
      const y = Math.min(top + depth, bottom - 4);
      const out01 = (x - 250) / 180; // -1 left rim .. 1 right rim
      const rim = Math.abs(out01);
      const tipY = 700 + rand() * 88 - rim * 26 + (rand() < 0.15 ? -40 : 0);
      const length = Math.max(70, (tipY - y) * (1 + rim * 0.35));
      const curl = out01 * (0.55 + rim * 0.75) + (rand() - 0.5) * 0.25;
      const col = hex(L.cols[Math.floor(rand() * L.cols.length)]);
      const shade = 0.92 + rand() * 0.14;
      out.push(
        x, y, length, L.w[0] + rand() * (L.w[1] - L.w[0]),
        (rand() - 0.5) * 0.08, curl, L.wind * (0.8 + rand() * 0.45), rand() * 6.283,
        0.55 + rand() * 0.6, 0.45, 3.2 + rand() * 1.6, 0.03 + rand() * 0.035,
        ...col.map((v) => v * shade), ...hex(L.tip),
      );
    }
  }
  return new Float32Array(out);
}

function grassBlades() {
  const rand = rng(23);
  const out = [];
  const rows = [
    // edge, tufts, blade height, colours, root depth below the edge
    // The back hill passes behind the trees: no grass across their trunks.
    { edge: BACK_HILL, n: 70, h: [9, 18], cols: ["#a3bb6a", "#8fae5a", "#c3d38e"], below: [1, 6],
      skip: [[180, 312], [462, 662], [664, 748], [905, 962]] },
    { edge: FRONT_HILL, n: 120, h: [12, 26], cols: ["#5e954a", "#8cbc62", "#4f8740", "#7fb05a"], below: [1, 7] },
    { edge: JUB_TOP, n: 70, h: [10, 20], cols: ["#5e954a", "#86b85c", "#4f8740"], below: [-2, 1] },
    { edge: BANK, n: 80, h: [12, 24], cols: ["#4f8740", "#6fa452", "#3f7536"], below: [2, 8] },
  ];
  for (const R of rows) {
    for (let i = 0; i < R.n; i++) {
      const x0 = (i + rand()) * (VIEW_W / R.n);
      const blades = 2 + Math.floor(rand() * 3);
      for (let b = 0; b < blades; b++) {
        const x = x0 + (rand() - 0.5) * 12;
        if (R.skip && R.skip.some(([a, b]) => x > a && x < b)) continue;
        const y = R.edge(x) + R.below[0] + rand() * (R.below[1] - R.below[0]);
        const h = R.h[0] + rand() * (R.h[1] - R.h[0]);
        const col = hex(R.cols[Math.floor(rand() * R.cols.length)]);
        out.push(
          x, y, h, 2.4 + rand() * 1.8,
          Math.PI + (rand() - 0.5) * 0.6, (rand() - 0.5) * 0.3, -(0.45 + rand() * 0.35), rand() * 6.283,
          0.3 + rand() * 0.3, 0.12, -1.4, 0.02,
          ...col, ...mixc(col, [0.93, 0.95, 0.75], 0.3),
        );
      }
    }
  }
  return new Float32Array(out);
}

// Plants bent by warping the still drawing: root x, root y, height, half
// width | amplitude, phase, exponent, flow kind (1 upright, 2 curling).
// The numbers follow the drawing in garden.svg.
function benders() {
  const list = [];
  const add = (x, y, h, hw, amp, phase, exp, kind) => list.push([x, y, h, hw, amp, phase, exp, kind]);
  // Cypresses: only the very tip moves.
  add(564, 836, 690, 96, 0.012, 0.3, 3.0, 1);
  add(705, 770, 392, 42, 0.016, 1.7, 3.0, 1);
  // Pomegranate crown, and the willow's own crown, barely.
  add(940, 840, 290, 140, 0.022, 2.2, 2.4, 2);
  add(250, 830, 382, 186, 0.01, 0.9, 2.6, 1);
  // Irises, tulips: stems nod.
  for (const [x, y, h] of [[360, 872, 120], [410, 880, 96], [1130, 860, 130], [1180, 872, 100], [1440, 850, 110]]) {
    add(x, y, h + 36, 36, 0.11, x * 0.013, 2.0, 1);
  }
  for (const [x, y, h] of [[760, 872, 90], [800, 880, 74], [1290, 858, 86], [1335, 866, 70]]) {
    add(x, y, h + 32, 22, 0.11, x * 0.013, 2.0, 1);
  }
  // Daisies sit in the grass and bob a little.
  for (const [x, y] of [[470, 880], [650, 866], [1040, 872], [1230, 884], [1520, 862], [140, 870], [880, 878]]) {
    add(x, y + 18, 32, 17, 0.09, x * 0.02, 1.5, 0);
  }
  return list;
}

/* ------------------------------------------------------------------ */
/* WebGL plumbing                                                       */
/* ------------------------------------------------------------------ */

function compile(gl, vs, fs) {
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      throw new Error("garden shader: " + gl.getShaderInfoLog(sh));
    }
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    throw new Error("garden program: " + gl.getProgramInfoLog(prog));
  }
  const loc = {};
  const n = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) {
    const name = gl.getActiveUniform(prog, i).name.replace(/\[0\]$/, "");
    loc[name] = gl.getUniformLocation(prog, name);
  }
  return { prog, loc };
}

function texture(gl, w, h) {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  if (w) gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h);
  return t;
}

function stripVao(gl, segments, instances) {
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const verts = [];
  for (let k = 0; k <= segments; k++) verts.push(k / segments, -1, k / segments, 1);
  const vb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vb);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const ib = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, ib);
  gl.bufferData(gl.ARRAY_BUFFER, instances, gl.STATIC_DRAW);
  const stride = 18 * 4;
  [[1, 4, 0], [2, 4, 4], [3, 4, 8], [4, 3, 12], [5, 3, 15]].forEach(([loc, size, off]) => {
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride, off * 4);
    gl.vertexAttribDivisor(loc, 1);
  });
  gl.bindVertexArray(null);
  return { vao, count: instances.length / 18, verts: (segments + 1) * 2, segments };
}

// The still drawing, rasterised once. Its crayon speckle is left out (the
// paint pass makes its own texture), and so are the water's drawn glints,
// which the scene pass animates instead.
async function rasterise(url, scale) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("garden: poster " + res.status);
  const w = Math.round(VIEW_W * scale);
  const h = Math.round(VIEW_H * scale);
  const svg = (await res.text())
    .replace('<feMergeNode in="s"/>', "")
    .replace(/<path d="M\d+ 90\d L\d+ 90\d" fill="none" stroke="#d8f0e8"[^>]*\/>/g, "")
    .replace("<svg ", `<svg width="${w}" height="${h}" `);
  const blobUrl = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  try {
    const img = new Image();
    img.src = blobUrl;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    c.getContext("2d").drawImage(img, 0, 0, w, h);
    return c;
  } finally {
    URL.revokeObjectURL(blobUrl);
  }
}

/* ------------------------------------------------------------------ */
/* The garden                                                           */
/* ------------------------------------------------------------------ */

function start() {
  if (!hero || !canvas || !poster) return;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = matchMedia("(pointer: coarse)").matches;
  let dead = false;
  let ready = false;
  let raf = 0;
  let gl = null;

  const fail = (err) => {
    if (dead) return;
    dead = true;
    cancelAnimationFrame(raf);
    delete hero.dataset.garden;
    if (willowImg) willowImg.style.visibility = "";
    if (err && DEBUG) console.warn(err);
    const lose = gl && gl.getExtension("WEBGL_lose_context");
    if (lose && !gl.isContextLost()) lose.loseContext();
  };
  const failover = setTimeout(() => { if (!ready) fail(new Error("garden: too slow")); }, FAILOVER_MS);

  try {
    gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
  } catch (err) {
    gl = null;
  }
  if (!gl) {
    clearTimeout(failover);
    return fail();
  }
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); fail(new Error("garden: context lost")); });

  const backdrop = compile(gl, FULLSCREEN_VS, BACKDROP_FS);
  const strand = compile(gl, STRAND_VS, STRAND_FS);
  const paint = compile(gl, FULLSCREEN_VS, PAINT_FS);
  const final = compile(gl, FULLSCREEN_VS, FINAL_FS);
  const willow = stripVao(gl, 12, willowStrands());
  const grass = stripVao(gl, 5, grassBlades());
  const bends = benders();
  const bendA = new Float32Array(24 * 4);
  const bendB = new Float32Array(24 * 4);
  bends.forEach((b, i) => { bendA.set(b.slice(0, 4), i * 4); bendB.set(b.slice(4), i * 4); });
  const emptyVao = gl.createVertexArray();

  // Drops (to 0.8, then 0.64) if the device can't keep up.
  let quality = 1;
  let slow = 0;

  // Targets, sized on demand.
  let size = null; // { w, h, sw, sh, dpr, scale, ox, oy }
  let sceneColor, sceneFlow, sceneFbo, paintTex, paintFbo;
  let drawing = null;
  let drawingScale = 0;
  let loading = null;

  function measure() {
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(1, rect.width);
    const cssH = Math.max(1, rect.height);
    const cap = coarse ? 2 : 1.6;
    const budget = coarse ? 1.1e6 : 2.4e6;
    let dpr = Math.min(window.devicePixelRatio || 1, cap) * quality;
    if (cssW * cssH * dpr * dpr > budget) dpr = Math.sqrt(budget / (cssW * cssH));
    const w = Math.round(cssW * dpr);
    const h = Math.round(cssH * dpr);
    // The scene and paint passes run on at most this many pixels; on a
    // dense screen that is a fraction of the canvas, on a 1x screen nearly all.
    const rs = Math.min(1, Math.sqrt((coarse ? 0.45e6 : 0.9e6) / (w * h)));
    const sw = Math.max(1, Math.round(w * rs));
    const sh = Math.max(1, Math.round(h * rs));
    // preserveAspectRatio="xMidYMax slice": cover, centred, bottom-anchored.
    const scale = Math.max(sw / VIEW_W, sh / VIEW_H);
    return { w, h, sw, sh, dpr, scale, ox: (sw - VIEW_W * scale) / 2, oy: sh - VIEW_H * scale };
  }

  function resize(next) {
    if (size && next.w === size.w && next.h === size.h) return;
    canvas.width = next.w;
    canvas.height = next.h;
    if (!size || next.sw !== size.sw || next.sh !== size.sh) {
      for (const t of [sceneColor, sceneFlow, paintTex]) if (t) gl.deleteTexture(t);
      for (const f of [sceneFbo, paintFbo]) if (f) gl.deleteFramebuffer(f);
      sceneColor = texture(gl, next.sw, next.sh);
      sceneFlow = texture(gl, next.sw, next.sh);
      paintTex = texture(gl, next.sw, next.sh);
      sceneFbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, sceneFbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, sceneColor, 0);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, sceneFlow, 0);
      gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
      paintFbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, paintFbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, paintTex, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    size = next;
  }

  // The drawing is rasterised a little finer than the scene pass reads it,
  // and again only if the window grows a lot.
  function ensureDrawing() {
    const want = Math.min(1.25, Math.max(0.35, size.scale * 1.15));
    if (drawing && want <= drawingScale * 1.3) return Promise.resolve();
    if (loading) return loading;
    const url = poster.currentSrc || poster.src;
    loading = rasterise(url, want).then((c) => {
      if (dead) return;
      if (!drawing) drawing = texture(gl);
      gl.bindTexture(gl.TEXTURE_2D, drawing);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      drawingScale = want;
    }).finally(() => { loading = null; });
    return loading;
  }

  function render(t) {
    const S = size;
    gl.bindVertexArray(emptyVao);

    // 1. Scene: still drawing, then strands and blades over it.
    gl.bindFramebuffer(gl.FRAMEBUFFER, sceneFbo);
    gl.viewport(0, 0, S.sw, S.sh);
    gl.disable(gl.BLEND);
    gl.useProgram(backdrop.prog);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, drawing);
    const B = backdrop.loc;
    gl.uniform1i(B.uTex, 0);
    gl.uniform1f(B.uTime, t);
    gl.uniform2f(B.uSize, S.sw, S.sh);
    gl.uniform2f(B.uOffset, S.ox, S.oy);
    gl.uniform1f(B.uScale, S.scale);
    gl.uniform4fv(B.uBend, bendA);
    gl.uniform4fv(B.uBend2, bendB);
    gl.uniform1i(B.uBendCount, bends.length);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(strand.prog);
    const L = strand.loc;
    gl.uniform1f(L.uTime, t);
    gl.uniform2f(L.uSize, S.sw, S.sh);
    gl.uniform2f(L.uOffset, S.ox, S.oy);
    gl.uniform1f(L.uScale, S.scale);
    gl.uniform1f(L.uMinWidth, 2.0);
    for (const part of [willow, grass]) {
      gl.uniform1i(L.uSeg, part.segments);
      gl.bindVertexArray(part.vao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, part.verts, part.count);
    }
    gl.disable(gl.BLEND);
    gl.bindVertexArray(emptyVao);

    // 2. Paint.
    gl.bindFramebuffer(gl.FRAMEBUFFER, paintFbo);
    gl.viewport(0, 0, S.sw, S.sh);
    gl.useProgram(paint.prog);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, sceneColor);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, sceneFlow);
    gl.uniform1i(paint.loc.uColor, 0);
    gl.uniform1i(paint.loc.uFlow, 1);
    gl.uniform2f(paint.loc.uSize, S.sw, S.sh);
    gl.uniform1f(paint.loc.uRadius, PAINT_RADIUS * Math.max(1, S.scale / 0.8));
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // 3. Dabs and grain, onto the page.
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, S.w, S.h);
    gl.useProgram(final.prog);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, paintTex);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, sceneColor);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, sceneFlow);
    gl.uniform1i(final.loc.uPaint, 0);
    gl.uniform1i(final.loc.uScene, 1);
    gl.uniform1i(final.loc.uFlow, 2);
    gl.uniform2f(final.loc.uSize, S.w, S.h);
    gl.uniform1f(final.loc.uDpr, S.dpr);
    gl.uniform1f(final.loc.uRelief, 0.55);
    gl.uniform1i(final.loc.uStage, STAGE);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  // Time only runs while the garden is on screen, so it never jumps.
  let simTime = 4.0;
  let last = 0;
  let lastDraw = 0;
  let visible = true;
  let onScreen = true;
  let dirty = true;
  const stats = { frames: 0, cpuMs: 0 };

  const running = () => !dead && ready && visible && onScreen && !reduceMotion.matches;

  function frame(now) {
    raf = 0;
    if (!running()) return;
    raf = requestAnimationFrame(frame);
    // A gentle scene: 30 frames a second is plenty.
    if (now - lastDraw < 1000 / 30 - 4) return;
    const gap = last ? (now - last) / 1000 : 0;
    const dt = Math.min(0.1, gap);
    // Well under 30 frames a second for a couple of seconds: draw fewer pixels.
    slow = gap > 1 / 20 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 40 && quality > 0.65) {
      quality *= 0.8;
      slow = 0;
      dirty = true;
    }
    last = now;
    lastDraw = now;
    simTime += dt;
    draw();
  }

  function draw() {
    try {
      if (dirty) {
        resize(measure());
        dirty = false;
        ensureDrawing().catch(fail);
      }
      const t0 = performance.now();
      render(simTime);
      stats.frames++;
      stats.cpuMs += performance.now() - t0;
    } catch (err) {
      fail(err);
    }
  }

  function wake() {
    if (running() && !raf) {
      last = 0;
      raf = requestAnimationFrame(frame);
    }
  }

  new ResizeObserver(() => {
    dirty = true;
    if (ready && !running() && !dead) draw();
  }).observe(canvas);
  document.addEventListener("visibilitychange", () => {
    visible = document.visibilityState === "visible";
    wake();
  });
  new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1].isIntersecting;
    wake();
  }).observe(hero);
  reduceMotion.addEventListener("change", () => {
    if (reduceMotion.matches) draw();
    else wake();
  });

  if (DEBUG) {
    window.__garden = {
      stats,
      renderer: (() => {
        const ext = gl.getExtension("WEBGL_debug_renderer_info");
        return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
      })(),
      get time() { return simTime; },
      // Rough cost of one frame, GPU included: draw n frames, wait for each.
      bench(n = 30) {
        const px = new Uint8Array(4);
        const t0 = performance.now();
        for (let i = 0; i < n; i++) {
          render(simTime + i / 30);
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
        }
        return (performance.now() - t0) / n;
      },
    };
  }

  resize(measure());
  dirty = false;
  ensureDrawing()
    .then(() => {
      if (dead) return;
      render(simTime);
      // Wait for the frame to reach the screen before fading over the poster.
      requestAnimationFrame(() => {
        if (dead) return;
        clearTimeout(failover);
        ready = true;
        hero.dataset.garden = "ready";
        // The poster's willow animates under CSS; once the canvas has faded
        // in over it, stop it from painting at all.
        setTimeout(() => {
          if (!dead && willowImg) willowImg.style.visibility = "hidden";
        }, 1000);
        wake();
      });
    })
    .catch(fail);
}

function begin() {
  // A page opened in a background tab waits until it is seen, so the
  // failover clock only runs while someone is looking.
  if (document.visibilityState === "visible") return start();
  const onVisible = () => {
    if (document.visibilityState !== "visible") return;
    document.removeEventListener("visibilitychange", onVisible);
    try {
      start();
    } catch (err) {
      if (hero) delete hero.dataset.garden;
      if (DEBUG) console.warn(err);
    }
  };
  document.addEventListener("visibilitychange", onVisible);
}

try {
  begin();
} catch (err) {
  if (hero) delete hero.dataset.garden;
  if (DEBUG) console.warn(err);
}

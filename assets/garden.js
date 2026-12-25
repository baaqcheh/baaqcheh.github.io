// The garden in the hero, printed live in one-bit halftone: a willow, two
// cypresses, a pomegranate tree and irises beside a water channel (jub).
//
// How a picture is made:
//   1. The garden is drawn in greys on a small canvas, one pixel for each
//      halftone dot, with the finest lines about one dot wide. The ground,
//      the wood and the trees are drawn once (the trees are then bent by the
//      wind); the willow's leaves and the irises are drawn anew.
//   2. Every pixel is compared with an ordered (Bayer) pattern and becomes
//      ink or paper. The pomegranates are set last, as red نقطه.
//
// Gusts cross the garden from one side to the other, and a quick move of
// the mouse raises one. Under reduced motion one still picture is drawn.
// If anything fails, the still picture in home.css stays.

const hero = document.querySelector(".hero");
const canvas = hero?.querySelector(".garden-canvas");
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const night = matchMedia("(prefers-color-scheme: dark)");
const STEP_MS = 50; // about 20 pictures a second, like a hand-printed film
const TAU = Math.PI * 2;
const MOST = 3.2e6; // dots in a picture, at most

/** The same garden every time: a small seeded random. */
function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const grey = (v) => {
  const n = Math.round(clamp(v) * 255);
  return `rgb(${n},${n},${n})`;
};

const BAYER = new Float32Array(64);
for (let y = 0; y < 8; y++)
  for (let x = 0; x < 8; x++) {
    let v = 0;
    for (let bit = 0; bit < 3; bit++) {
      const a = (x >> bit) & 1, b = (y >> bit) & 1;
      v += ((a ^ b) * 2 + b) * 4 ** (2 - bit);
    }
    BAYER[y * 8 + x] = ((v + 0.5) / 64) * 255;
  }

function layer(w, h, options) {
  const node = document.createElement("canvas");
  node.width = Math.max(1, Math.ceil(w));
  node.height = Math.max(1, Math.ceil(h));
  return [node, node.getContext("2d", options)];
}

/** A soft random field, for clumps and patches. */
function field(seed) {
  const rnd = seeded(seed), v = Float32Array.from({ length: 1024 }, rnd);
  const at = (i, j) => v[((j & 31) << 5) | (i & 31)];
  return (x, y) => {
    const i = Math.floor(x), j = Math.floor(y), a = smooth(0, 1, x - i), b = smooth(0, 1, y - j);
    const upper = at(i, j) + (at(i + 1, j) - at(i, j)) * a;
    const lower = at(i, j + 1) + (at(i + 1, j + 1) - at(i, j + 1)) * a;
    return upper + (lower - upper) * b;
  };
}

/** One small stroke, the way an engraver would lay a leaf. */
function dash(g, x, y, angle, length, width, tone) {
  g.strokeStyle = grey(tone);
  g.lineWidth = width;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
  g.stroke();
}

/** A cypress built of upright tufts, from the tip down, each lit on its
 * right side and dark at its foot. */
function cypress(h, seed) {
  const w = h * 0.34;
  const [node, g] = layer(w, h);
  const rnd = seeded(seed);
  const half = (t) => 0.62 * w * (t + 0.015) ** 0.36 * (1 - t) ** 0.82;
  g.lineCap = "round";
  g.fillStyle = grey(0.04);
  g.fillRect(w / 2 - h * 0.013, h * 0.94, h * 0.024, h * 0.06);
  g.fillStyle = grey(0.85);
  g.fillRect(w / 2, h * 0.94, h * 0.008, h * 0.06);
  const fine = Math.max(0.8, h * 0.0042);
  const tufts = Array.from({ length: 190 }, (_, i) => {
    const t = 0.93 * (1 - (i + rnd()) / 190) ** 1.12;
    return { t, side: (rnd() * 2 - 1) * 0.8 };
  });
  for (const { t, side } of tufts) {
    const x = w / 2 + side * half(t), y = h * 0.965 - t * h * 0.95;
    const tall = h * (0.05 + 0.06 * (1 - t)) * (0.8 + rnd() * 0.5), broad = half(t) * 0.2 + h * 0.006;
    const base = 0.2 + 0.36 * smooth(-0.8, 0.9, side) - 0.14 * (1 - smooth(0, 0.16, t));
    for (let n = 0; n < 30; n++) {
      const u = rnd(), v = (rnd() * 2 - 1) * (1 - u * 0.8);
      const lit = base + 0.3 * v + 0.75 * (u - 0.42) + (rnd() - 0.5) * 0.14;
      dash(g, x + v * broad - side * u * broad * 0.5, y - u * tall, -Math.PI / 2 + v * 0.35 - side * 0.16, h * 0.013 * (0.6 + rnd()), fine, clamp(lit, 0, 0.8));
    }
  }
  return node;
}

/** A bough from `a` to `b`, thick at the root, lit on its right side, with a
 * few lines of bark. `bow` pushes its middle aside, `flare` widens its root. */
function bough(g, a, b, bow, from, to, light, rnd, flare = 0) {
  const n = Math.max(6, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4));
  const mid = [(a[0] + b[0]) / 2 + bow[0], (a[1] + b[1]) / 2 + bow[1]];
  const spine = Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, u = 1 - t;
    return [u * u * a[0] + 2 * u * t * mid[0] + t * t * b[0], u * u * a[1] + 2 * u * t * mid[1] + t * t * b[1], (from + (to - from) * t ** 0.8) * (1 + flare * u ** 9)];
  });
  const strip = (l, r, tone) => {
    g.fillStyle = grey(tone);
    g.beginPath();
    for (const [x, y, w] of spine) g.lineTo(x + w * l, y);
    for (const [x, y, w] of [...spine].reverse()) g.lineTo(x + w * r, y);
    g.fill();
  };
  strip(-0.72, 0.62, 0);
  strip(-0.5, 0.5, light * 0.4);
  strip(0, 0.5, light);
  g.lineCap = "round";
  for (let i = 0; from > 5 && i < from * 2.2; i++) {
    const k = Math.floor(rnd() * n * 0.75), side = rnd() * 0.9 - 0.45, long = 2 + Math.floor(rnd() * 5);
    g.strokeStyle = grey(side > 0 ? 0.05 : 0.7);
    g.lineWidth = 0.9;
    g.beginPath();
    for (const [x, y, w] of spine.slice(k, k + long)) g.lineTo(x + w * side, y);
    g.stroke();
  }
  return spine;
}

/** A pomegranate: several slim stems from one root, which arch and branch
 * into twigs of small pointed leaves, with sky between them. */
function pomegranate(size, seed) {
  const [node, g] = layer(size * 1.5, size * 1.5);
  const rnd = seeded(seed), cx = node.width / 2, foot = node.height;
  const leaves = [], wood = [];
  const grow = (x, y, angle, length, width, depth) => {
    const turn = angle + (rnd() - 0.5) * 0.3, droop = depth * 0.03;
    const ex = x + Math.cos(turn) * length, ey = y + Math.sin(turn) * length + length * droop;
    const bow = [(rnd() - 0.5) * length * 0.2, -length * 0.07 * depth];
    wood.push([[x, y], [ex, ey], bow, width, width * 0.62]);
    if (depth > 1)
      for (let n = 0; n < 15; n++) {
        const t = rnd() ** 0.7, side = rnd() < 0.5 ? -1 : 1, off = rnd() * size * 0.018;
        leaves.push([x + (ex - x) * t + bow[0] * 2 * t * (1 - t) + off * side, y + (ey - y) * t + bow[1] * 2 * t * (1 - t) + off * (rnd() - 0.5), turn + side * (0.5 + rnd() * 0.6)]);
      }
    if (depth === 4) return;
    const forks = depth === 0 ? 2 : 3;
    for (let n = 0; n < forks; n++) {
      const open = (n - (forks - 1) / 2) * (depth === 0 ? 0.55 : 0.62);
      grow(ex, ey, turn + open + (rnd() - 0.5) * 0.25, length * (depth ? 0.72 : 0.55) * (0.85 + rnd() * 0.3), width * 0.6, depth + 1);
    }
  };
  for (const [lean, long] of [[-0.36, 0.44], [0.34, 0.42], [-0.04, 0.5]]) grow(cx + lean * size * 0.07, foot, -Math.PI / 2 + lean, size * long, size * 0.034, 0);
  for (const [a, b, bow, from, to] of wood) bough(g, a, b, bow, Math.max(1.3, from), Math.max(1, to), 0.95, rnd);
  const ys = leaves.map((l) => l[1]), high = Math.min(...ys), low = Math.max(...ys);
  const patch = field(seed), fine = Math.max(0.9, size * 0.0085);
  g.lineCap = "round";
  const lit = leaves.map(([x, y, a]) => {
    const light = 0.5 + 0.5 * ((x - cx) / size) - 0.42 * ((y - high) / (low - high) - 0.4) + 0.9 * (patch((x / size) * 13, (y / size) * 13) - 0.5);
    return [x, y, a, clamp(light + (rnd() - 0.5) * 0.35, 0.16, 1)];
  });
  lit.sort((p, q) => p[3] - q[3]);
  for (const [x, y, a, light] of lit) {
    const l = size * 0.04 * (0.7 + rnd() * 0.6);
    dash(g, x, y, a, l, fine * 2.2, 0);
    dash(g, x, y, a, l, fine, light);
  }
  // Fruit hangs among the leaves, well apart and not on the rim.
  const fruit = [], most = size > 70 ? 11 : 6, middle = (high + low) / 2;
  const mean = leaves.reduce((sum, l) => sum + l[0], 0) / leaves.length;
  const half = Math.max(...leaves.map((l) => Math.abs(l[0] - mean)));
  for (let i = 0; i < leaves.length && fruit.length < most; i++) {
    const [x, y] = leaves[(i * 97) % leaves.length];
    if (((x - mean) / half) ** 2 + ((y - middle) / (low - middle)) ** 2 > 0.62) continue;
    const at = [x - cx, y - foot];
    if (fruit.every(([u, v]) => Math.hypot(u - at[0], v - at[1]) > size * 0.17)) fruit.push(at);
  }
  return { node, fruit, ripe: size * 0.044 };
}

/** The willow: a leaning trunk whose boughs rise and arch over, and from
 * them curtains of hanging twigs, each with its narrow leaves. `S` is the
 * height of the tree. The wood is drawn once, the leaves at every print. */
function willow(S, seed) {
  const [node, g] = layer(S * 1.2, S * 1.05);
  const rnd = seeded(seed), cx = node.width / 2, foot = node.height;
  const P = (x, y) => [cx + x * S, foot - y * S];
  // Boughs first, then the trunk they leave, wide at the root.
  const boughs = [
    [[0.012, 0.3], [-0.33, 0.72], [-0.07, 0.09], 0.03], [[0.03, 0.34], [0.36, 0.7], [0.07, 0.1], 0.03],
    [[-0.045, 0.45], [-0.2, 0.86], [-0.05, 0.05], 0.02], [[0.075, 0.47], [0.21, 0.88], [0.03, 0.06], 0.02],
    [[0.02, 0.36], [0.03, 0.93], [-0.03, 0], 0.03], [[-0.1, 0.52], [-0.4, 0.58], [-0.08, 0.09], 0.012], [[0.13, 0.53], [0.42, 0.55], [0.08, 0.09], 0.012],
  ];
  for (const [a, b, [u, v], thick] of boughs) bough(g, P(...a), P(...b), [u * S, -v * S], S * thick, Math.max(1, S * 0.003), 0.8, rnd);
  bough(g, P(0, 0), P(0.02, 0.4), [-S * 0.022, 0], S * 0.05, S * 0.03, 0.9, rnd, 1.1);
  // Grass round the root.
  g.lineCap = "round";
  for (let i = 0; i < 90; i++) {
    const u = rnd() * 2 - 1;
    dash(g, cx + u * S * 0.085, foot, -Math.PI / 2 + (rnd() - 0.5) * 0.8, S * (0.012 + 0.02 * rnd()), 0.95, rnd() < 0.5 ? 0.05 : 0.8);
  }

  // Curtains: far ones first, dim; near ones last, lit from the right.
  const curtains = [];
  const rows = [[10, 0.96, 0.38, 0], [11, 1, 0.47, 0.5], [8, 0.9, 0.38, 1]];
  for (const [count, height, reach, near] of rows)
    for (let i = 0; i < count; i++) {
      const u = ((i + 0.5 + (rnd() - 0.5) * 0.5) / count) * 2 - 1;
      const x = u * reach, y = height * (0.99 - 0.36 * Math.abs(u) ** 2.3) - rnd() * 0.05 - (near === 1 ? 0.08 * rnd() : 0);
      const hem = 0.05 + 0.2 * rnd() ** 1.5 + 0.08 * (1 - near);
      const twigs = Array.from({ length: near ? 15 : 11 }, () => {
        const v = rnd() * 2 - 1;
        return {
          x: (x + v * 0.036) * S,
          y: -(y - Math.abs(v) * 0.03 - rnd() * (0.04 + 0.1 * near)) * S,
          out: (u * 0.05 + v * 0.02) * S,
          length: (y - hem) * S * (0.66 + 0.34 * rnd()) * (1 - 0.18 * Math.abs(v)),
          tone: v + (rnd() - 0.5) * 0.7 > 0.25 ? 2 : v < -0.45 ? 0 : 1,
          phase: rnd() * TAU,
          side: rnd() < 0.5 ? 1 : -1,
        };
      });
      const base = 0.17 + 0.4 * near + 0.18 * u;
      curtains.push({ near, twigs, tones: [base * 0.6, base + 0.12, base + 0.5].map((v) => clamp(v, 0.2, 1)) });
    }
  return { node, curtains, S };
}

/** The willow's leaves as they hang now. */
function hang(g, tree, x0, y0, t, wind) {
  const { S, curtains } = tree;
  const step = Math.max(4, S * 0.014), leaf = step * 1.1;
  g.lineCap = "round";
  g.lineWidth = Math.max(0.95, S * 0.0021);
  const fine = Math.max(0.95, S * 0.0021);
  for (const { near, twigs, tones } of curtains) {
    const lines = twigs.map((twig) => {
      const drift = (wind(x0 + twig.x) + Math.sin(t * 1.4 + twig.phase) * 0.14) * twig.length * 0.09;
      const line = [];
      for (let d = 0; d < twig.length; d += step) {
        const s = d / twig.length;
        // Up and over, then straight down; the wind takes the free end.
        line.push(x0 + twig.x + twig.out * (1 - (1 - s) ** 4) + drift * s ** 1.7, y0 + twig.y + d - S * 0.03 * Math.sin(Math.min(1, s * 5) * Math.PI));
      }
      return line;
    });
    // A shadow first, so that a near curtain stands clear of the far ones.
    if (near) {
      g.strokeStyle = `rgba(0,0,0,${0.35 + 0.3 * near})`;
      g.lineWidth = fine * 4;
      g.beginPath();
      for (const line of lines) for (let i = 0; i < line.length; i += 2) g[i ? "lineTo" : "moveTo"](line[i] - fine * 1.5, line[i + 1]);
      g.stroke();
    }
    g.lineWidth = fine;
    for (let tone = 0; tone < 3; tone++) {
      g.strokeStyle = grey(tones[tone]);
      g.beginPath();
      lines.forEach((line, n) => {
        const { side, tone: own } = twigs[n];
        if (own !== tone) return;
        for (let i = 2; i < line.length; i += 2) {
          const s = i / line.length, x = line[i - 2], y = line[i - 1];
          const lean = Math.atan2(line[i + 1] - y, line[i] - x) + (i % 4 ? side : -side) * (0.5 - 0.25 * s), l = leaf * (1 - 0.4 * s);
          g.moveTo(x, y);
          g.lineTo(x + Math.cos(lean) * l, y + Math.sin(lean) * l);
        }
      });
      g.stroke();
    }
  }
}

/** Where things stand, in units of the garden's height: x, y, size. */
const PLACES = {
  wide: {
    willow: [0.47, 0.875, 0.85],
    cypresses: [[1.02, 0.815, 0.52], [1.135, 0.79, 0.36]],
    pomegranate: [1.4, 0.865, 0.25],
    irises: [[0.05, 0.985], [0.1, 0.962], [0.15, 0.99], [0.96, 0.985], [1.01, 0.962], [1.06, 0.99], [2.15, 0.985], [2.2, 0.962], [2.25, 0.99]],
    shade: [[0.47, 0.88, 0.5], [1.02, 0.815, 0.08], [1.135, 0.79, 0.055], [1.4, 0.862, 0.12]],
  },
  tall: {
    willow: [0.33, 0.87, 0.72],
    cypresses: [[0.735, 0.81, 0.46]],
    pomegranate: [0.865, 0.875, 0.17],
    irises: [[0.07, 0.985], [0.13, 0.965], [0.19, 0.988]],
    shade: [[0.31, 0.875, 0.42], [0.735, 0.81, 0.07], [0.885, 0.872, 0.08]],
  },
};

/** Far away: a row of small trees along the horizon. */
function distance(g, W, U, horizon) {
  const rnd = seeded(7), clump = field(9);
  g.lineCap = "round";
  const fine = Math.max(0.8, U * 0.0022);
  for (let x = -U * 0.05; x < W + U * 0.05; ) {
    const slim = rnd() < 0.4, h = U * (slim ? 0.07 + rnd() * 0.05 : 0.055 + rnd() * 0.03), half = h * (slim ? 0.13 : 0.5);
    const base = 0.2 + rnd() * 0.12;
    for (let n = 0; n < (slim ? 110 : 200); n++) {
      const t = rnd(), side = rnd() * 2 - 1;
      const wide = slim ? (t + 0.05) ** 0.4 * (1 - t) ** 0.6 * 1.7 : Math.sqrt(1 - (t * 1.9 - 0.9) ** 2);
      dash(g, x + side * half * wide, horizon - t * h, slim ? -1.57 : rnd() * TAU, U * 0.005, fine, clamp(base + side * 0.14 + 0.3 * (clump(x + t * 9, side * 3) - 0.5), 0.03, 0.6));
    }
    x += half + U * (0.02 + rnd() * 0.075);
  }
}

/** Everything that depends on the size of the canvas. */
function plant(W, H, cell, paperNight, words) {
  const tall = H > W * 1.05;
  const below = Math.max(...words.map((word) => word[3]));
  // U is the height the garden is measured in; on tall screens the words
  // take the top and the garden the lower part. On others the width sets a
  // limit too, so the pomegranate stays clear of the words; so does the
  // space under the words, for the far trees; and it never outgrows the name.
  const U = tall ? Math.max(H * 0.2, Math.min(H * 0.5, W, H - below)) : Math.max(H * 0.42, Math.min(H * 0.8, W * 0.38, (H - below) / 0.375, 680 / cell));
  // Above this row there is only sky.
  const top = Math.max(0, Math.floor(H - U * 0.98));
  const X = (x) => x * U;
  const Y = (y) => H - U + y * U;
  const rnd = seeded(7), patch = field(3);
  const place = PLACES[tall ? "tall" : "wide"];
  const horizon = Y(0.745);
  const wide = W / U;

  // All that holds still, once: ground, water, far trees and the willow's wood.
  const [ground, g] = layer(W, H);
  distance(g, W, U, horizon);
  const soil = g.createLinearGradient(0, horizon, 0, H);
  soil.addColorStop(0, grey(0.1));
  soil.addColorStop(0.6, grey(tall ? 0.16 : 0.24));
  soil.addColorStop(1, grey(tall ? 0.28 : 0.36));
  g.fillStyle = soil;
  g.fillRect(0, horizon, W, H);
  // Shade under the trees, thrown to the left.
  for (const [x, y, r] of place.shade) {
    g.save();
    g.translate(X(x) - r * U * 0.18, Y(y));
    g.scale(1, 0.16);
    const soft = g.createRadialGradient(0, 0, r * U * 0.2, 0, 0, r * U * 1.1);
    soft.addColorStop(0, "rgba(6,6,6,1)");
    soft.addColorStop(1, "rgba(6,6,6,0)");
    g.fillStyle = soft;
    g.fillRect(-r * U * 1.1, -r * U * 1.1, r * U * 2.2, r * U * 2.2);
    g.restore();
  }
  // The jub: from the horizon on the far side to the front, between two
  // rows of cut stone.
  // Left out on phones, where it would run through the pomegranate.
  const jub = !tall || wide > 1.4;
  const far = Math.min(1.9, wide * 0.8), near = far - (tall ? 0.35 : 0.5);
  const bank = (d, t) => [X(far + (near - far) * t ** 1.25 + d * (0.006 + 0.15 * t)), horizon + (H - horizon) * t];
  const band = (from, to, tone) => {
    g.fillStyle = grey(tone);
    g.beginPath();
    for (let t = 0; t <= 1.001; t += 0.05) g.lineTo(...bank(from, t));
    for (let t = 1; t >= -0.001; t -= 0.05) g.lineTo(...bank(to, t));
    g.fill();
  };
  if (jub) {
    band(-0.64, 0.64, 0.92);
    band(-0.47, 0.47, 0.35);
    band(-0.43, 0.43, 0);
    g.strokeStyle = grey(0.05);
    g.lineWidth = 1;
    for (let t = 0.1; t < 1; t += 0.028 + t * 0.045)
      for (const [from, to] of [[-0.64, -0.47], [0.47, 0.64]]) {
        g.beginPath();
        g.moveTo(...bank(from, t));
        g.lineTo(...bank(to, t));
        g.stroke();
      }
  }
  // Grass in patches, with a few small flowers.
  g.lineCap = "round";
  const blades = Math.round(2600 * Math.min(2.4, wide));
  for (let i = 0; i < blades; i++) {
    const t = rnd() ** 0.75, x = rnd() * W, y = horizon + 3 + t * (H - horizon);
    const thick = patch((x / U) * 9, t * 7), s = clamp((y - horizon) / (H - horizon));
    if ((jub && x > bank(-0.7, s)[0] && x < bank(0.7, s)[0]) || rnd() > 0.25 + thick) continue;
    const h = U * (0.004 + 0.02 * t) * (0.6 + 0.7 * thick);
    dash(g, x, y, -Math.PI / 2 + (rnd() - 0.5) * 0.9, h, 0.9, clamp(0.1 + 0.85 * thick * (0.3 + rnd())));
    if (i % 61 === 0 && t > 0.25) {
      g.fillStyle = grey(1);
      const petal = Math.max(1, U * 0.0028);
      for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) g.fillRect(Math.round(x) + dx * petal, Math.round(y - h) + dy * petal, petal, petal);
    }
  }
  const [wx, wy, height] = place.willow;
  const tree = { ...willow(U * height, 4), x: X(wx), y: Y(wy) };
  g.drawImage(tree.node, Math.round(tree.x - tree.node.width / 2), Math.round(tree.y - tree.node.height));

  // Irises in front, where the ground is brightest.
  const irises = place.irises.map(([x, y], i) => ({ x: X(x), y: Y(y), h: U * (0.125 + ((i * 2) % 3) * 0.022), lean: (rnd() - 0.5) * 0.3, phase: rnd() * TAU, turn: i % 2 ? -1 : 1 }));

  const trees = place.cypresses.map(([x, y, h], i) => ({ node: cypress(U * h, 3 + i * 2), x: X(x), y: Y(y), bend: 0.07 * h }));
  const [ox, oy, size] = place.pomegranate;
  trees.push({ ...pomegranate(U * size, 11), x: X(ox), y: Y(oy), bend: 0.03 });
  const stars = Array.from({ length: paperNight ? 170 : 0 }, () => [Math.floor(rnd() * W), Math.floor(rnd() * horizon), rnd() * 40])
    // No star behind the words: beside a letter it would read as a dot.
    .filter(([x, y]) => !words.some(([l, u, r, d]) => x > l && x < r && y > u && y < d));
  const { ripe } = trees.at(-1);
  return { W, H, U, top, ripe, ground, jub, bank, irises, trees, willow: tree, stars, paperNight };
}

/** An iris: three standards that close upward, three falls that arch out and
 * hang, each with its veins; sword leaves below, and a bud. */
function iris(g, f, w) {
  const hair = Math.max(1, f.h * 0.016);
  const tipX = f.x + (f.lean * 0.4 + w) * f.h, tipY = f.y - f.h;
  g.lineCap = "round";
  for (const [lean, len] of [[-0.3, 0.6], [0.34, 0.66], [-0.13, 0.84], [0.17, 0.74]]) {
    const ex = f.x + (lean + w * len) * f.h, ey = f.y - f.h * len, root = f.h * 0.022;
    for (const [from, to, tone] of [[-2.1, 2.1, 0], [-1, 0.1, 0.35], [0, 1, 0.95]]) {
      g.fillStyle = grey(tone);
      g.beginPath();
      g.moveTo(f.x + lean * f.h * 0.1 + from * root, f.y);
      g.quadraticCurveTo(f.x + lean * f.h * 0.3 + from * root * 1.5, f.y - f.h * len * 0.6, ex, ey);
      g.quadraticCurveTo(f.x + lean * f.h * 0.3 + to * root * 1.5, f.y - f.h * len * 0.6, f.x + lean * f.h * 0.1 + to * root, f.y);
      g.fill();
    }
  }
  g.strokeStyle = grey(0.95);
  g.lineWidth = Math.max(1, f.h * 0.018);
  g.beginPath();
  g.moveTo(f.x, f.y);
  g.quadraticCurveTo(f.x, f.y - f.h * 0.5, tipX, tipY);
  g.moveTo(f.x + w * f.h * 0.3, f.y - f.h * 0.55);
  const bx = f.x + (w * 0.7 + 0.1 * f.turn) * f.h, by = f.y - f.h * 0.76;
  g.quadraticCurveTo(f.x + w * f.h * 0.4, f.y - f.h * 0.66, bx, by);
  g.stroke();
  g.fillStyle = grey(1);
  g.beginPath();
  g.ellipse(bx, by - f.h * 0.035, f.h * 0.018, f.h * 0.05, 0.25 * f.turn, 0, TAU);
  g.fill();

  const l = f.h * 0.215;
  g.save();
  g.translate(tipX, tipY);
  g.rotate(w * 0.8);
  g.scale(f.turn * l, l);
  const petal = (tone, points, veins) => {
    g.beginPath();
    g.moveTo(0, 0);
    for (let i = 0; i < points.length; i += 6) g.bezierCurveTo(...points.slice(i, i + 6));
    g.strokeStyle = "#000";
    g.lineWidth = (hair * 2) / l;
    g.stroke();
    g.fillStyle = grey(tone);
    g.fill();
    g.strokeStyle = grey(tone > 0.8 ? 0.15 : 0);
    g.lineWidth = (hair * 0.8) / l;
    for (const [cx, cy, ex, ey] of veins) {
      g.beginPath();
      g.moveTo(cx * 0.45, cy * 0.45);
      g.quadraticCurveTo(cx, cy, ex, ey);
      g.stroke();
    }
  };
  petal(0.5, [-0.05, -0.5, -0.32, -1.1, 0.02, -1.36, 0.36, -1.1, 0.1, -0.5, 0, 0], []);
  petal(0.72, [-0.4, -0.2, -0.95, -0.75, -0.52, -1.22, -0.2, -1.28, 0.02, -0.75, 0, 0], [[-0.4, -0.55, -0.45, -0.98]]);
  petal(1, [0.4, -0.2, 0.98, -0.72, 0.56, -1.2, 0.24, -1.3, -0.02, -0.75, 0, 0], [[0.42, -0.55, 0.5, -0.95], [0.25, -0.6, 0.28, -0.95]]);
  petal(0.66, [-0.45, -0.38, -1.05, -0.2, -1.2, 0.35, -1.26, 0.72, -0.9, 0.86, -0.74, 0.5, -0.6, 0.22, -0.35, 0.12, 0, 0], [[-0.65, -0.12, -0.98, 0.45], [-0.55, 0, -0.86, 0.45]]);
  petal(1, [0.45, -0.38, 1.05, -0.2, 1.2, 0.35, 1.26, 0.72, 0.9, 0.86, 0.74, 0.5, 0.6, 0.22, 0.35, 0.12, 0, 0], [[0.65, -0.12, 0.98, 0.45], [0.55, 0, 0.86, 0.45]]);
  petal(0.92, [0.34, 0.08, 0.5, 0.62, 0.26, 0.92, 0.1, 1.08, -0.12, 1.08, -0.26, 0.92, -0.5, 0.62, -0.34, 0.08, 0, 0], [[0, 0.5, 0, 0.82], [0.14, 0.45, 0.17, 0.75], [-0.14, 0.45, -0.17, 0.75]]);
  g.restore();
}

function paint(g, garden, t, gust) {
  const { W, H, U, top, bank } = garden;
  /** Wind at x: gusts that travel, and a little of the visitor's own. */
  const wind = (x) => {
    const u = x / U;
    return 0.25 + 0.75 * Math.sin(t * 0.55 - u * 2.1) * Math.sin(t * 0.23 - u * 0.9 + 1) + gust * Math.exp(-((u - gustX) ** 2) * 3);
  };
  g.setTransform(1, 0, 0, 1, 0, -top); // the canvas begins below the sky
  g.fillStyle = "#000";
  g.fillRect(0, top, W, H);
  g.drawImage(garden.ground, 0, 0);

  // Light running on the water.
  g.lineCap = "round";
  for (let i = 0; garden.jub && i < 44; i++) {
    const s = (i / 44 + t * 0.018) % 1;
    const off = Math.sin(i * 12.9) * 0.3;
    const [x, y] = bank(off, s);
    const l = U * 0.045 * s * (0.6 + 0.4 * Math.sin(t * 1.7 + i * 2));
    g.strokeStyle = grey(0.25 + 0.6 * s);
    g.lineWidth = 0.8 + s * 0.5;
    g.beginPath();
    g.moveTo(x - l * 0.5, y);
    g.quadraticCurveTo(x, y - l * 0.1, x + l * 0.5, y);
    g.stroke();
  }

  const fruit = [];
  for (const { node, x, y, bend, fruit: hung = [] } of garden.trees) {
    const push = wind(x) * bend * U;
    const slice = 3;
    for (let row = 0; row < node.height; row += slice) {
      const up = 1 - row / node.height;
      g.drawImage(node, 0, row, node.width, slice, Math.round(x - node.width / 2 + push * up * up), Math.round(y - node.height) + row, node.width, slice);
    }
    for (const [fx, fy] of hung) {
      const up = -fy / node.height;
      fruit.push([x + fx + push * up * up, y + fy]);
    }
  }

  hang(g, garden.willow, garden.willow.x, garden.willow.y, t, wind);

  // The print runs out into the page below it.
  const end = g.createLinearGradient(0, H * 0.9, 0, H);
  const edge = garden.paperNight ? "0,0,0" : "255,255,255";
  end.addColorStop(0, `rgba(${edge},0)`);
  end.addColorStop(1, `rgba(${edge},1)`);
  g.fillStyle = end;
  g.fillRect(0, H * 0.9, W, H);

  // The irises stand before all that, crisp against the pale ground.
  for (const f of garden.irises) iris(g, f, wind(f.x) * 0.12 + Math.sin(t * 1.8 + f.phase) * 0.02);
  return fruit;
}

let gustX = 0.3; // where the visitor's own gust blows

/** Some privacy settings blank or scramble what a canvas reads back, without
 * an error; the print cannot be made there. */
function canRead() {
  const [, g] = layer(8, 1, { willReadFrequently: true });
  g.fillStyle = "#fff";
  g.fillRect(4, 0, 4, 1);
  const { data } = g.getImageData(0, 0, 8, 1);
  return data.every((v, i) => (i % 4 === 3 ? true : i < 16 ? v < 12 : v > 243));
}

function start() {
  if (!canRead()) throw new Error("this browser hides canvas pixels");
  const out = canvas.getContext("2d");
  const scene = canvas.parentElement;
  let garden, tone, picture, colours, born = 0;
  let last = 0, frame = 0, seen = true, gust = 0;
  let sharp = 1, dot = 1, coarser = 0, slow = 0, pace = STEP_MS;
  let fitted = ""; // what the garden was last planted for

  /** Where the words stand on the picture, in dots. */
  function wordBoxes(box, cell) {
    const mirror = document.documentElement.dir === "ltr";
    return [...hero.querySelectorAll(".word, .latin, .lede, .actions")].map((node) => {
      const b = node.getBoundingClientRect(), pad = 14;
      const left = mirror ? box.right - b.right : b.left - box.left;
      return [left - pad, b.top - box.top - pad, left + b.width + pad, b.bottom - box.top + pad].map((v) => v / cell);
    });
  }

  function fit() {
    const box = scene.getBoundingClientRect();
    const { width, height } = box;
    if (!width || !height) return;
    // A dot is a whole number of the screen's own pixels: about one pixel of
    // the page, finer on phones and larger on very large screens.
    sharp = window.devicePixelRatio || 1;
    dot = (width < 700 && sharp > 2 ? 2 : Math.max(1, Math.round(sharp))) + coarser;
    while ((width * height * sharp * sharp) / (dot * dot) > MOST) dot++;
    const cell = dot / sharp, words = wordBoxes(box, cell);
    const wanted = JSON.stringify([width, height, sharp, dot, night.matches, words.flat().map(Math.round)]);
    if (wanted === fitted) return;
    fitted = wanted;
    const W = Math.ceil(width / cell), H = Math.ceil(height / cell);
    canvas.width = W;
    canvas.height = H;
    canvas.style.width = `${W * cell}px`;
    canvas.style.height = `${H * cell}px`;
    picture = out.createImageData(W, H);
    garden = plant(W, H, cell, night.matches, words);
    [, tone] = layer(W, H - garden.top, { willReadFrequently: true });
    const style = getComputedStyle(canvas);
    // Colours as the 32-bit words the picture is made of (little-endian).
    colours = ["--print-ink", "--print-paper", "--nuqta"].map((name) => {
      const n = parseInt(style.getPropertyValue(name).trim().slice(1), 16);
      return (0xff000000 | ((n & 255) << 16) | (n & 0xff00) | (n >> 16)) >>> 0;
    });
  }

  function draw(now) {
    if (!garden) return;
    const still = calm.matches;
    const t = still ? 6 : now / 1000 + 6;
    if (document.visibilityState === "visible") born ||= now;
    const age = still ? 1e9 : now - (born || now);
    gust *= 0.94;
    const fruit = paint(tone, garden, t, still ? 0 : gust);
    const { W, H, top } = garden;
    const from = tone.getImageData(0, 0, W, H - top).data;
    const to = new Uint32Array(picture.data.buffer);
    const [ink, paper, red] = colours;
    to.fill(ink, 0, top * W);
    for (let y = top, i = 0; y < H; y++)
      for (let x = 0; x < W; x++, i += 4) to[y * W + x] = from[i] > BAYER[(y & 7) * 8 + (x & 7)] ? paper : ink;
    // Stars, only where the sky round them is clear.
    const clear = (x, y) => {
      for (let v = Math.max(top, y - 2); v <= y + 2; v++)
        for (let u = Math.max(0, x - 2); u <= Math.min(W - 1, x + 2); u++) if (from[((v - top) * W + u) * 4]) return false;
      return true;
    };
    for (const [x, y, phase] of garden.stars) if (Math.sin(t * 1.3 + phase) > -0.6 && clear(x, y)) to[y * W + x] = paper;
    // The pomegranates ripen one by one, after the dots of the name land.
    fruit.forEach(([fx, fy], n) => {
      const k = clamp((age - 1900 - n * 90) / 260);
      const r = Math.round(Math.max(3, garden.ripe) * (k < 1 ? k * (1.9 - 0.9 * k) : 1));
      if (!r) return;
      const cx = Math.round(fx), cy = Math.round(fy);
      for (let dy = -r - 1; dy <= r + 1; dy++)
        for (let dx = -r - 1; dx <= r + 1; dx++) {
          const d = Math.abs(dx) + Math.abs(dy), px = cx + dx, py = cy + dy;
          if (d <= r + 1 && px >= 0 && px < W && py >= 0 && py < H) to[py * W + px] = d <= r ? red : ink;
        }
    });
    out.putImageData(picture, 0, 0);
  }

  function loop(now) {
    const moving = !calm.matches;
    frame = seen && moving ? requestAnimationFrame(loop) : 0;
    if (now - last < pace && moving) return;
    last = now;
    if (window.devicePixelRatio !== sharp) fit(); // moved to another screen
    const began = performance.now();
    draw(now);
    // A device that draws too slowly gets a coarser print, and if that is
    // not enough, fewer prints.
    slow = performance.now() - began > 30 ? slow + 1 : 0;
    if (slow > 8) {
      slow = 0;
      if ((dot + 1) / sharp <= 2) {
        coarser++;
        fit();
      } else pace = STEP_MS * 2;
    }
  }
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(loop);
  };
  const again = () => {
    fit();
    draw(performance.now());
  };

  again();
  hero.dataset.garden = "ready";
  wake();
  let settle = 0;
  new ResizeObserver(() => {
    clearTimeout(settle);
    settle = setTimeout(again, 120);
  }).observe(scene);
  new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    if (seen) wake();
  }).observe(scene);
  document.fonts.ready.then(again); // the words may have moved
  night.addEventListener("change", again);
  calm.addEventListener("change", wake);
  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || !garden) return;
    const box = canvas.getBoundingClientRect();
    const mirror = document.documentElement.dir === "ltr";
    const across = mirror ? box.right - event.clientX : event.clientX - box.left;
    gustX = (across / box.width) * (garden.W / garden.U);
    gust = clamp(gust + (event.movementX * (mirror ? -1 : 1)) / 90, -2.2, 2.2);
  });
}

if (canvas) {
  try {
    start();
  } catch (error) {
    hero.dataset.garden = "still";
    console.warn("The garden stays a still picture:", error);
  }
}

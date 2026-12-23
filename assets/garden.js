// The garden in the hero, printed live in one-bit halftone: a willow, two
// cypresses, a pomegranate tree and irises beside a water channel (jub).
//
// How a picture is made:
//   1. The garden is drawn in greys on a small canvas, one pixel for each
//      halftone dot. Plants that hold still between gusts (trees, ground)
//      are drawn once and only bent; the willow's strands are drawn anew.
//   2. Every pixel is compared with an ordered (Bayer) pattern and becomes
//      ink or paper. Pomegranates are set last, as red نقطه.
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

/** Foliage as short strokes: `inside(rnd)` gives a place on the plant and
 * its light; far, dark strokes first and lit ones over them. */
function foliage(g, count, rnd, inside, size) {
  const strokes = [];
  for (let i = 0; i < count; i++) strokes.push(inside(rnd, i / count));
  strokes.sort((a, b) => a.light - b.light);
  g.lineCap = "round";
  for (const { x, y, light, angle } of strokes) {
    const l = size * (0.6 + rnd() * 0.9);
    g.strokeStyle = grey(light);
    g.lineWidth = size * (0.35 + rnd() * 0.25);
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(angle) * l, y + Math.sin(angle) * l);
    g.stroke();
  }
}

function cypress(height, seed) {
  const h = height, w = height * 0.34;
  const [node, g] = layer(w, h);
  const rnd = seeded(seed);
  const half = (t) => 0.4 * w * (t + 0.02) ** 0.34 * (1 - t) ** 0.62 * 1.55;
  g.fillStyle = grey(0.45);
  g.fillRect(w / 2 - h * 0.012, h * 0.93, h * 0.024, h * 0.07);
  foliage(g, 1500, rnd, () => {
    const t = rnd() ** 1.15, side = Math.sqrt(rnd()) * (rnd() < 0.5 ? -1 : 1);
    const ridge = Math.sin(side * 5 + t * 16) * 0.12;
    return {
      x: w / 2 + side * half(t) * (0.94 + rnd() * 0.12),
      y: h * 0.96 - t * h * 0.93,
      light: 0.14 + 0.62 * smooth(-0.75, 0.8, side) + ridge + (rnd() - 0.5) * 0.3,
      angle: -Math.PI / 2 + side * -0.25,
    };
  }, h * 0.03);
  return node;
}

function pomegranate(size, seed) {
  const [node, g] = layer(size * 1.3, size * 1.5);
  const rnd = seeded(seed), cx = size * 0.65, cy = size * 0.55;
  g.lineCap = "round";
  // Several stems from one root, as pomegranates grow.
  for (const [lean, thick, light] of [[-0.24, 0.032, 0.42], [0.2, 0.034, 0.7], [-0.03, 0.042, 0.58]]) {
    g.strokeStyle = grey(light);
    g.lineWidth = size * thick;
    g.beginPath();
    g.moveTo(cx + lean * size * 0.16, size * 1.5);
    g.quadraticCurveTo(cx + lean * size * 0.3, size * 1.1, cx + lean * size, size * 0.62);
    g.stroke();
  }
  const clumps = Array.from({ length: 17 }, (_, i) => {
    const a = i * 2.4, r = Math.sqrt(i / 17) * 0.4;
    return [Math.cos(a) * r * 1.12, Math.sin(a) * r * 0.88, 0.14 + rnd() * 0.06];
  });
  foliage(g, 2300, rnd, () => {
    const [kx, ky, kr] = clumps[Math.floor(rnd() * clumps.length)];
    const a = rnd() * TAU, r = Math.sqrt(rnd()) * kr;
    const lit = (Math.cos(a) * 0.55 - Math.sin(a) * 0.8) * (r / kr);
    return {
      x: cx + (kx + Math.cos(a) * r) * size,
      y: cy + (ky + Math.sin(a) * r) * size,
      light: 0.36 + 0.34 * lit + 0.22 * (kx - ky) + (rnd() - 0.5) * 0.28,
      angle: a + (rnd() - 0.5),
    };
  }, size * 0.034);
  const fruit = [[-0.36, 0.1], [-0.17, -0.2], [-0.1, 0.24], [0.07, -0.02], [0.2, -0.28], [0.25, 0.2], [0.42, 0.02], [-0.42, -0.1]]
    .map(([x, y]) => [x * size, cy - size * 1.5 + y * size]);
  return { node, fruit };
}

/** Everything that depends on the size of the canvas. */
function plant(W, H, paperNight, words) {
  const tall = H > W * 1.05;
  const below = Math.max(...words.map((word) => word[3]));
  // U is the height the garden is measured in; on tall screens the words
  // take the top and the garden the lower part. On others the width sets a
  // limit too, so the pomegranate tree stays clear of the words.
  const U = tall ? Math.min(H * 0.62, W * 1.22, (H - below) / 0.86) : Math.min(H, W * 0.53);
  const top = H - U;
  const X = (x) => x * U;
  const Y = (y) => top + y * U;
  const rnd = seeded(7);
  const horizon = Y(0.745);
  const wide = W / U;

  // Ground, water and the far trees, once.
  const [ground, g] = layer(W, H);
  for (let i = 0, x = X(0.5); x < W + 20; i++) {
    const h = U * (0.05 + 0.05 * rnd()) * (0.7 + 0.5 * Math.sin(i * 0.9) ** 2);
    g.fillStyle = grey(0.2 + rnd() * 0.16);
    g.beginPath();
    g.moveTo(x, horizon - h);
    g.bezierCurveTo(x + h * 0.2, horizon - h * 0.5, x + h * 0.2, horizon, x, horizon + 2);
    g.bezierCurveTo(x - h * 0.2, horizon, x - h * 0.2, horizon - h * 0.5, x, horizon - h);
    g.fill();
    x += h * (0.32 + rnd() * 0.5);
  }
  const soil = g.createLinearGradient(0, horizon, 0, H);
  soil.addColorStop(0, grey(0.13));
  soil.addColorStop(0.6, grey(0.27));
  soil.addColorStop(1, grey(0.36));
  g.fillStyle = soil;
  g.fillRect(0, horizon, W, H);
  // Shade under the trees.
  for (const [x, y, r] of [[0.3, 0.87, 0.3], [0.62, 0.82, 0.1], [0.72, 0.79, 0.07], [0.93, 0.86, 0.13]]) {
    g.save();
    g.translate(X(x) - r * U * 0.35, Y(y));
    g.scale(1, 0.16);
    g.fillStyle = grey(0.06);
    g.beginPath();
    g.arc(0, 0, r * U, 0, TAU);
    g.fill();
    g.restore();
  }
  // The jub: from the horizon on the far side to the front.
  const far = tall ? 0.8 : Math.min(1.36, wide * 0.86), near = tall ? 0.42 : 0.86;
  const bank = (d, t) => [X(far + (near - far) * t ** 1.25 + d * (0.006 + 0.15 * t)), horizon + (H - horizon) * t];
  const band = (from, to, tone) => {
    g.fillStyle = grey(tone);
    g.beginPath();
    for (let t = 0; t <= 1.001; t += 0.05) g.lineTo(...bank(from, t));
    for (let t = 1; t >= -0.001; t -= 0.05) g.lineTo(...bank(to, t));
    g.fill();
  };
  band(-0.62, 0.62, 0.95);
  band(-0.46, 0.46, 0);
  // Grass.
  g.lineCap = "round";
  for (let i = 0; i < 900; i++) {
    const t = rnd() ** 0.8, x = rnd() * W, y = horizon + 4 + t * (H - horizon);
    const [a] = bank(-0.7, clamp((y - horizon) / (H - horizon))), [b] = bank(0.7, clamp((y - horizon) / (H - horizon)));
    if (x > a && x < b) continue;
    const h = U * (0.006 + 0.024 * t);
    g.strokeStyle = grey(0.3 + rnd() * 0.5);
    g.lineWidth = 0.8;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (rnd() - 0.5) * h, y - h);
    g.stroke();
  }

  // The willow: each strand hangs from a place on the crown.
  const wx = X(tall ? 0.2 : 0.3), wy = Y(0.875), crown = U * (tall ? 0.7 : 0.8);
  const strands = [];
  const total = tall ? 190 : 290;
  for (let i = 0; i < total; i++) {
    const depth = i / total;
    const side = (rnd() * 2 - 1) * (0.55 + 0.45 * rnd());
    const x = wx + side * crown * 0.4;
    const y = wy - crown * (1.02 - 0.34 * side * side) + rnd() * crown * 0.3 * (1.1 - depth);
    const reach = wy - y - crown * (0.03 + 0.16 * rnd() + 0.05 * Math.sin(side * 9) ** 2);
    strands.push({
      x, y,
      length: reach * (0.62 + 0.38 * rnd() ** 0.5),
      out: side * crown * 0.09,
      light: clamp(0.14 + 0.5 * depth + 0.24 * side + (rnd() - 0.5) * 0.25, 0.08, 1),
      phase: rnd() * TAU,
      width: 0.9 + rnd() * 1.1,
      dash: [1.6 + rnd() * 2.6, 1 + rnd() * 1.6],
    });
  }

  // Irises in front, where the ground is brightest.
  const irises = [];
  const beds = tall ? [[0.1, 0.975], [0.2, 0.96], [0.3, 0.98]]
    : [[0.05, 0.985], [0.115, 0.965], [0.185, 0.99], [0.52, 0.98], [0.585, 0.96], [0.65, 0.99], [1.4, 0.955], [1.47, 0.985], [1.55, 0.96], [1.63, 0.985]];
  for (const [x, y] of beds)
    irises.push({ x: X(x), y: Y(y), h: U * (0.15 + rnd() * 0.05), lean: (rnd() - 0.5) * 0.3, phase: rnd() * TAU });

  const p = U * 0.31;
  const trees = [
    { node: cypress(U * 0.42, 5), x: X(tall ? 0.62 : 0.73), y: Y(0.795), bend: 0.035 },
    { node: cypress(U * 0.62, 3), x: X(tall ? 0.52 : 0.635), y: Y(0.825), bend: 0.045 },
    { ...pomegranate(p, 11), x: X(tall ? 0.76 : 0.93), y: Y(0.87), bend: 0.03 },
  ];
  return { W, H, U, Y, horizon, ground, bank, wx, wy, crown, strands, irises, trees, paperNight, words };
}

function paint(g, garden, t, gust) {
  const { W, H, U, horizon, bank, wx, wy, crown } = garden;
  /** Wind at x: gusts that travel, and a little of the visitor's own. */
  const wind = (x) => {
    const u = x / U;
    return 0.25 + 0.75 * Math.sin(t * 0.55 - u * 2.1) * Math.sin(t * 0.23 - u * 0.9 + 1) + gust * Math.exp(-((u - gustAt(garden)) ** 2) * 3);
  };
  g.globalCompositeOperation = "source-over";
  g.setLineDash([]);
  g.fillStyle = "#000";
  g.fillRect(0, 0, W, H);
  if (garden.paperNight) {
    const rnd = seeded(21);
    for (let i = 0; i < 150; i++) {
      const x = rnd() * W, y = rnd() * horizon, blink = Math.sin(t * 1.3 + rnd() * 40);
      // No star behind the words: beside a letter it would read as a dot.
      if (blink > -0.6 && !garden.words.some(([l, u, r, d]) => x > l && x < r && y > u && y < d)) {
        g.fillStyle = "#fff";
        g.fillRect(x | 0, y | 0, 1, 1);
      }
    }
  }
  g.drawImage(garden.ground, 0, 0);

  // Light running on the water.
  g.lineCap = "round";
  for (let i = 0; i < 26; i++) {
    const s = (i / 26 + t * 0.022) % 1;
    const off = Math.sin(i * 12.9) * 0.3;
    const [x, y] = bank(off, s);
    const l = U * 0.05 * s * (0.6 + 0.4 * Math.sin(t * 1.7 + i * 2));
    g.strokeStyle = grey(0.25 + 0.5 * s);
    g.lineWidth = 0.7 + s;
    g.beginPath();
    g.moveTo(x - l * 0.5, y);
    g.lineTo(x + l * 0.5, y);
    g.stroke();
  }

  const fruit = [];
  for (const tree of garden.trees) {
    const { node, x, y, bend } = tree;
    const push = wind(x) * bend * U;
    const slice = 3;
    for (let row = 0; row < node.height; row += slice) {
      const up = 1 - row / node.height;
      g.drawImage(node, 0, row, node.width, slice, x - node.width / 2 + push * up * up, y - node.height + row, node.width, slice);
    }
    for (const [fx, fy] of tree.fruit ?? []) {
      const up = -fy / node.height;
      fruit.push([x + fx + push * up * up, y + fy]);
    }
  }

  // The willow: trunk, limbs, then strands from the back to the front.
  const sway = wind(wx) * U * 0.012;
  const limb = (dx, dy, width, light) => {
    // A tapering branch: wide at the root, a twig at the tip, lit on one side.
    const tx = wx + crown * dx + sway, ty = wy - crown * dy, w = crown * width;
    const bend = wx - crown * 0.035 + crown * dx * 0.12;
    for (const [from, to, tone] of [[-1, 1, light * 0.45], [0.1, 1, light]]) {
      g.fillStyle = grey(tone);
      g.beginPath();
      g.moveTo(wx + w * from * 1.35, wy);
      g.quadraticCurveTo(bend + w * from * 0.7, wy - crown * 0.42, tx, ty);
      g.quadraticCurveTo(bend + w * to * 0.7, wy - crown * 0.42, wx + w * to * 1.35, wy);
      g.fill();
    }
  };
  const half = Math.floor(garden.strands.length * 0.4);
  const hang = (list) => {
    for (const s of list) {
      const w = wind(s.x), flutter = Math.sin(t * 1.5 + s.phase) * 0.12;
      const drift = (w + flutter) * s.length * 0.17;
      g.strokeStyle = grey(s.light);
      g.lineWidth = s.width;
      g.setLineDash(s.dash);
      g.beginPath();
      g.moveTo(s.x + sway, s.y);
      g.bezierCurveTo(s.x + sway + s.out, s.y - s.length * 0.06, s.x + s.out * 1.6 + drift * 0.3, s.y + s.length * 0.4, s.x + s.out * 1.7 + drift, s.y + s.length);
      g.stroke();
    }
    g.setLineDash([]);
  };
  hang(garden.strands.slice(0, half));
  limb(-0.26, 0.84, 0.03, 0.6);
  limb(0.25, 0.86, 0.03, 0.8);
  limb(0.03, 0.95, 0.036, 0.85);
  hang(garden.strands.slice(half));

  for (const f of garden.irises) {
    const w = wind(f.x) * 0.14 + Math.sin(t * 1.8 + f.phase) * 0.02;
    const tipX = f.x + (f.lean * 0.4 + w) * f.h, tipY = f.y - f.h;
    for (const [lean, len] of [[-0.42, 0.72], [0.38, 0.78], [-0.16, 0.92], [0.18, 0.6]]) {
      g.fillStyle = grey(lean > 0 ? 0.86 : 0.55);
      const ex = f.x + (lean + w * len) * f.h, ey = f.y - f.h * len;
      g.beginPath();
      g.moveTo(f.x - f.h * 0.035, f.y);
      g.quadraticCurveTo(f.x + lean * f.h * 0.25, f.y - f.h * len * 0.6, ex, ey);
      g.quadraticCurveTo(f.x + lean * f.h * 0.42, f.y - f.h * len * 0.5, f.x + f.h * 0.035, f.y);
      g.fill();
    }
    g.strokeStyle = grey(0.9);
    g.lineWidth = Math.max(1, f.h * 0.03);
    g.beginPath();
    g.moveTo(f.x, f.y);
    g.quadraticCurveTo(f.x, f.y - f.h * 0.5, tipX, tipY);
    g.stroke();
    // An iris: falls that arch out and hang, standards that close upward.
    const l = f.h * 0.3;
    g.save();
    g.translate(tipX, tipY);
    g.rotate(w * 0.8);
    const petal = (tone, points) => {
      g.beginPath();
      g.moveTo(0, 0);
      g.bezierCurveTo(...points.slice(0, 6).map((v) => v * l));
      g.bezierCurveTo(...points.slice(6).map((v) => v * l), 0, 0);
      g.strokeStyle = "#000";
      g.lineWidth = 2;
      g.stroke();
      g.fillStyle = grey(tone);
      g.fill();
    };
    petal(0.6, [-0.5, -0.55, -1.15, -0.3, -1.05, 0.62, -0.75, 0.35, -0.5, 0.2]);
    petal(0.95, [0.5, -0.55, 1.15, -0.3, 1.05, 0.62, 0.75, 0.35, 0.5, 0.2]);
    petal(0.62, [-0.75, -0.35, -0.6, -1.05, -0.12, -1.3, -0.02, -0.8, 0, -0.4]);
    petal(1, [0.75, -0.35, 0.6, -1.05, 0.12, -1.3, 0.02, -0.8, 0, -0.4]);
    petal(0.85, [0.5, 0.2, 0.42, 0.75, 0, 1.05, -0.42, 0.75, -0.5, 0.2]);
    g.restore();
  }

  // The print runs out into the page below it.
  const end = g.createLinearGradient(0, H * 0.9, 0, H);
  const edge = garden.paperNight ? "0,0,0" : "255,255,255";
  end.addColorStop(0, `rgba(${edge},0)`);
  end.addColorStop(1, `rgba(${edge},1)`);
  g.fillStyle = end;
  g.fillRect(0, H * 0.9, W, H);
  return fruit;
}

let gustX = 0.3;
const gustAt = () => gustX;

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
  let garden, tone, picture, colours, born = 0;
  let last = 0, frame = 0, seen = true, gust = 0, slow = 0, coarser = 0;

  function fit() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const cell = Math.max(2, Math.ceil(Math.sqrt((width * height) / 330000))) + coarser;
    const W = Math.ceil(width / cell), H = Math.ceil(height / cell);
    canvas.width = W;
    canvas.height = H;
    [, tone] = layer(W, H, { willReadFrequently: true });
    picture = out.createImageData(W, H);
    const box = canvas.getBoundingClientRect(), mirror = document.documentElement.dir === "ltr";
    const words = [...hero.querySelectorAll(".word, .latin, .lede, .actions")].map((node) => {
      const b = node.getBoundingClientRect(), pad = 14;
      const left = mirror ? box.right - b.right : b.left - box.left;
      return [left - pad, b.top - box.top - pad, left + b.width + pad, b.bottom - box.top + pad].map((v) => v / cell);
    });
    garden = plant(W, H, night.matches, words);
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
    const { W, H, U } = garden;
    const from = tone.getImageData(0, 0, W, H).data;
    const to = new Uint32Array(picture.data.buffer);
    const [ink, paper, red] = colours;
    for (let y = 0, i = 0; y < H; y++)
      for (let x = 0; x < W; x++, i++) to[i] = from[i * 4] > BAYER[(y & 7) * 8 + (x & 7)] ? paper : ink;
    // The pomegranates ripen one by one, after the dots of the name land.
    fruit.forEach(([fx, fy], n) => {
      const k = clamp((age - 1900 - n * 130) / 260);
      const r = Math.round(U * 0.0165 * (k < 1 ? k * (1.9 - 0.9 * k) : 1));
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
    const gap = now - last;
    if (gap < STEP_MS && moving) return;
    // A device that cannot keep up gets a coarser print, not a slower one.
    slow = gap > 95 && gap < 1000 ? slow + 1 : 0;
    if (slow > 8 && coarser < 2) {
      coarser++;
      slow = 0;
      fit();
    }
    last = now;
    draw(now);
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
  new ResizeObserver(again).observe(canvas);
  new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    if (seen) wake();
  }).observe(canvas);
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

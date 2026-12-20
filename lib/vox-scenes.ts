/**
 * Vox-style collage scenes, one per project. Paper cutouts, stickers and marker strokes on a
 * 400 x 400 board. Each scene loops forever: papers jitter like stop motion, stickers pop in,
 * markers draw themselves, then it all rolls round again.
 */
export type Paper = {
  k: "p";
  d: string; // path in local coordinates, centred on 0,0
  x: number;
  y: number;
  fill: string;
  rot?: number;
  torn?: boolean; // rough torn edge
  ht?: boolean; // halftone dots on top
  jit?: number; // jitter phase, seconds
  edge?: number; // white border width
  anim?: "grow" | "scan";
  d0?: number; // animation offset, seconds
  blink?: { n: 3 | 4 | 5 | 6; i: number }; // visible for one n-th of the loop, in turn
  pop?: number; // pops in at this second and rolls round with the loop
};
export type Sticker = { k: "s"; x: number; y: number; text: string; rot?: number; bg?: string; fg?: string; at: number };
export type Marker = { k: "m"; d: string; color?: string; w?: number; hl?: boolean; at: number };
export type Label = { k: "t"; x: number; y: number; text: string; size?: number; rot?: number; fill?: string; anchor?: "start" | "middle" };
export type El = Paper | Sticker | Marker | Label;
export type Scene = { t: number; els: El[] };

export const C = {
  cream: "#F6F1E4",
  white: "#FFFFFF",
  kraft: "#D8C6A0",
  ink: "#2A2A28",
  blue: "#1D3FA8",
  sky: "#BFCBEF",
  hi: "#FFE45C",
  gray: "#C9C8C2",
};

// ---- shape helpers (all centred on 0,0) ----
const rr = (w: number, h: number, r = 6) =>
  `M${-w / 2 + r},${-h / 2}H${w / 2 - r}Q${w / 2},${-h / 2} ${w / 2},${-h / 2 + r}V${h / 2 - r}Q${w / 2},${h / 2} ${w / 2 - r},${h / 2}H${-w / 2 + r}Q${-w / 2},${h / 2} ${-w / 2},${h / 2 - r}V${-h / 2 + r}Q${-w / 2},${-h / 2} ${-w / 2 + r},${-h / 2}Z`;
const circ = (r: number) => `M${-r},0A${r},${r} 0 1,0 ${r},0A${r},${r} 0 1,0 ${-r},0Z`;
const rect = (w: number, h: number) => `M${-w / 2},${-h / 2}H${w / 2}V${h / 2}H${-w / 2}Z`;
/** Rect whose origin is its bottom centre, so bars can grow up from the floor. */
const bar = (w: number, h: number) => `M${-w / 2},${-h}H${w / 2}V0H${-w / 2}Z`;
const house = (w: number, h: number) => `M${-w / 2},${h / 2}V${-h / 6}L0,${-h / 2}L${w / 2},${-h / 6}V${h / 2}Z`;
function blob(r: number, seed = 1, n = 9, amp = 0.16): string {
  const p: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rad = r * (1 + amp * Math.sin(seed * 1.7 + i * 2.1) * Math.cos(i * 1.3 + seed));
    p.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const mid = (a: [number, number], b: [number, number]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M${mid(p[0], p[1]).map((v) => v.toFixed(1))}`;
  for (let i = 1; i <= n; i++) {
    const c = p[i % n];
    const m = mid(c, p[(i + 1) % n]);
    d += `Q${c[0].toFixed(1)},${c[1].toFixed(1)} ${m[0].toFixed(1)},${m[1].toFixed(1)}`;
  }
  return d + "Z";
}

// ---- marker helpers (absolute coordinates) ----
/** A hand-drawn loop around a point. It overshoots a little, like a real marker. */
function loop(cx: number, cy: number, rx: number, ry: number, rot = -20): string {
  const pts: string[] = [];
  const cr = Math.cos((rot * Math.PI) / 180), sr = Math.sin((rot * Math.PI) / 180);
  for (let i = 0; i <= 44; i++) {
    const t = i / 40;
    const a = -2.2 + t * Math.PI * 2;
    const k = 1 + 0.07 * t;
    const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
    pts.push(`${(cx + x * cr - y * sr).toFixed(1)},${(cy + x * sr + y * cr).toFixed(1)}`);
  }
  return "M" + pts.join("L");
}
const arrow = (x1: number, y1: number, x2: number, y2: number, bend = 24) => {
  const mx = (x1 + x2) / 2 + bend * (y1 - y2) / Math.hypot(x2 - x1, y2 - y1);
  const my = (y1 + y2) / 2 + bend * (x2 - x1) / Math.hypot(x2 - x1, y2 - y1);
  const a = Math.atan2(y2 - my, x2 - mx);
  const h = (da: number) => `${(x2 - 13 * Math.cos(a + da)).toFixed(1)},${(y2 - 13 * Math.sin(a + da)).toFixed(1)}`;
  return `M${x1},${y1}Q${mx.toFixed(1)},${my.toFixed(1)} ${x2},${y2}M${h(0.5)}L${x2},${y2}L${h(-0.5)}`;
};
const under = (x1: number, x2: number, y: number) => {
  const w = (x2 - x1) / 4;
  return `M${x1},${y}Q${x1 + w},${y - 6} ${x1 + 2 * w},${y}T${x2},${y - 2}`;
};

const P = (o: Omit<Paper, "k">): Paper => ({ k: "p", ...o });
const S = (o: Omit<Sticker, "k">): Sticker => ({ k: "s", ...o });
const M = (o: Omit<Marker, "k">): Marker => ({ k: "m", ...o });
const L = (o: Omit<Label, "k">): Label => ({ k: "t", ...o });

const SCENES: Record<string, Scene> = {
  // Cutout blood cells on a slide. A marker circles the odd one out.
  hemavision: {
    t: 6.4,
    els: [
      P({ d: rr(300, 250, 10), x: 200, y: 205, fill: C.cream, rot: -2, torn: true, jit: 0 }),
      P({ d: circ(30), x: 125, y: 150, fill: "#F2B8B0", rot: 0, jit: 0.1 }),
      P({ d: circ(12), x: 125, y: 150, fill: "#E39A90", jit: 0.1, edge: 0 }),
      P({ d: circ(30), x: 255, y: 130, fill: "#F2B8B0", jit: 0.3 }),
      P({ d: circ(12), x: 255, y: 130, fill: "#E39A90", jit: 0.3, edge: 0 }),
      P({ d: circ(30), x: 170, y: 250, fill: "#F2B8B0", jit: 0.5 }),
      P({ d: circ(12), x: 170, y: 250, fill: "#E39A90", jit: 0.5, edge: 0 }),
      P({ d: circ(26), x: 215, y: 190, fill: "#F2B8B0", jit: 0.2 }),
      P({ d: blob(36, 3), x: 285, y: 245, fill: C.ink, ht: true, jit: 0.4 }),
      M({ d: loop(285, 245, 52, 46), color: C.blue, w: 5, at: 1.2 }),
      S({ x: 105, y: 78, text: "blood smear", rot: -5, at: 0.4 }),
      S({ x: 300, y: 322, text: "detected", rot: 4, bg: C.blue, fg: C.white, at: 2.4 }),
      S({ x: 118, y: 322, text: "classify", rot: -3, at: 3.6 }),
    ],
  },

  // An MRI film with a scan line sweeping down it. A marker finds the odd patch.
  "airm-brain-tumor-mri-classification": {
    t: 6,
    els: [
      P({ d: rr(250, 270, 8), x: 200, y: 200, fill: C.ink, rot: 2, jit: 0 }),
      P({ d: blob(82, 2, 10, 0.1), x: 200, y: 205, fill: C.cream, ht: true, edge: 0, rot: 2, jit: 0.2 }),
      P({ d: "M-50,-6Q-20,-28 0,-6T50,-8M-44,22Q-14,2 6,24T48,18", x: 200, y: 205, fill: "none", edge: 0, rot: 2, jit: 0.2 }),
      P({ d: blob(20, 5), x: 232, y: 178, fill: C.blue, edge: 2, jit: 0.4 }),
      P({ d: rect(210, 5), x: 200, y: 200, fill: C.white, edge: 0, anim: "scan", rot: 2 }),
      M({ d: loop(232, 178, 34, 30), color: C.hi, w: 9, hl: true, at: 1.4 }),
      S({ x: 108, y: 68, text: "MRI slice", rot: -5, at: 0.4 }),
      S({ x: 292, y: 342, text: "classify", rot: 4, bg: C.blue, fg: C.white, at: 2.6 }),
    ],
  },

  // Five paper bars growing up like stop motion, one per disease area.
  "my-daily-health": {
    t: 6.4,
    els: [
      P({ d: rr(310, 40, 4), x: 200, y: 318, fill: C.kraft, torn: true, rot: -1, jit: 0 }),
      ...[150, 122, 130, 118, 98].map((h, i) =>
        P({ d: bar(38, h), x: 88 + i * 56, y: 300, fill: i === 0 ? C.sky : C.cream, anim: "grow", d0: i * 0.35, jit: i * 0.15, rot: i % 2 ? 1 : -1 }),
      ),
      M({ d: under(70, 320, 336), color: C.blue, w: 4, at: 2.2 }),
      M({ d: loop(88, 150, 34, 20, 0), color: C.hi, w: 9, hl: true, at: 1.6 }),
      S({ x: 150, y: 70, text: "5 disease areas", rot: -4, at: 0.5 }),
      S({ x: 300, y: 372, text: "accuracy range", rot: 3, bg: C.blue, fg: C.white, at: 3.0 }),
    ],
  },

  // A paper staircase. The agent cutout hops up it, one frame per step.
  "medical-treatment-drl": {
    t: 6,
    els: [
      ...[0, 1, 2, 3, 4].map((i) =>
        P({ d: bar(52, 40 + i * 36), x: 80 + i * 56, y: 330, fill: i % 2 ? C.cream : C.kraft, jit: i * 0.13, rot: i % 2 ? 0.8 : -0.8 }),
      ),
      ...[0, 1, 2, 3, 4].map((i) =>
        P({ d: circ(17), x: 80 + i * 56, y: 330 - (40 + i * 36) - 20, fill: C.blue, jit: 0, blink: { n: 5, i } }),
      ),
      P({ d: "M0,0V-34L22,-26L0,-18", x: 336, y: 146, fill: C.hi, edge: 2, jit: 0.2 }),
      M({ d: arrow(60, 250, 300, 120, 40), color: C.ink, w: 4, at: 1.0 }),
      S({ x: 110, y: 76, text: "treatment timing", rot: -4, at: 0.4 }),
      S({ x: 310, y: 62, text: "reward", rot: 5, bg: C.blue, fg: C.white, at: 2.4 }),
      S({ x: 300, y: 372, text: "simulation only", rot: -3, at: 3.4 }),
    ],
  },

  // A notebook page with scattered points and a trend line drawn through them.
  "healthcare-cost-prediction": {
    t: 6.4,
    els: [
      P({ d: rr(290, 280, 6), x: 200, y: 200, fill: C.white, rot: -3, torn: true, jit: 0 }),
      ...[0, 1, 2, 3, 4].map((i) => P({ d: rect(250, 1.5), x: 200, y: 112 + i * 52, fill: C.sky, edge: 0, rot: -3, jit: 0 })),
      ...[[96, 280], [140, 252], [182, 262], [224, 205], [262, 188], [296, 150]].map(([x, y], i) =>
        P({ d: circ(11), x, y, fill: i === 5 ? C.blue : C.kraft, jit: 0.1 * i, edge: 2.5 }),
      ),
      M({ d: "M80,296C150,268 210,222 316,134", color: C.blue, w: 5, at: 1.0 }),
      S({ x: 292, y: 64, text: "predict cost", rot: 5, at: 0.4 }),
      S({ x: 118, y: 360, text: "small public dataset", rot: -3, bg: C.hi, at: 2.6 }),
    ],
  },

  // Candlesticks cut from paper. The price line is drawn over them.
  "deep-rl-crypto-trading": {
    t: 6.4,
    els: [
      ...[
        [78, 110, 80, true], [128, 150, 100, true], [178, 120, 70, false],
        [228, 175, 120, true], [278, 140, 90, false], [328, 200, 130, true],
      ].flatMap(([x, y, h, up], i) => [
        P({ d: rect(2.5, (h as number) + 50), x: x as number, y: 300 - (y as number) / 2 - 20, fill: C.ink, edge: 0, jit: i * 0.1 }),
        P({ d: rect(28, h as number), x: x as number, y: 300 - (y as number) / 2 - 20, fill: up ? C.cream : C.ink, jit: i * 0.1, rot: i % 2 ? 1 : -1 }),
      ]),
      P({ d: circ(30), x: 100, y: 88, fill: C.kraft, jit: 0.2 }),
      L({ x: 100, y: 99, text: "$", size: 32, fill: C.ink, anchor: "middle" }),
      M({ d: "M70,248L128,214L178,236L228,176L278,200L336,126", color: C.blue, w: 5, at: 1.0 }),
      S({ x: 290, y: 342, text: "1 asset, 1 period", rot: 4, at: 2.2 }),
      S({ x: 230, y: 68, text: "not a strategy", rot: -4, bg: C.hi, at: 3.4 }),
    ],
  },

  // Three phone cutouts fanned out.
  specmob: {
    t: 6,
    els: [
      ...[-1, 0, 1].map((i) => [
        P({ d: rr(92, 176, 14), x: 200 + i * 78, y: 196 - (i === 0 ? 14 : 0), fill: C.ink, rot: i * 9, jit: (i + 1) * 0.2 }),
        P({ d: rr(76, 150, 8), x: 200 + i * 78, y: 196 - (i === 0 ? 14 : 0), fill: i === 0 ? C.sky : C.cream, rot: i * 9, edge: 0, jit: (i + 1) * 0.2 }),
        P({ d: rr(48, 10, 5), x: 200 + i * 78, y: 196 - (i === 0 ? 14 : 0) - 46, fill: i === 0 ? C.blue : C.kraft, rot: i * 9, edge: 0, jit: (i + 1) * 0.2 }),
      ]).flat(),
      M({ d: under(120, 290, 318), color: C.blue, w: 5, at: 1.4 }),
      S({ x: 104, y: 74, text: "mobile app", rot: -5, at: 0.4 }),
      S({ x: 296, y: 350, text: "in production", rot: 4, bg: C.blue, fg: C.white, at: 2.6 }),
    ],
  },

  // A phone sends work out to cards on the right. A packet hops along.
  "specmob-phone-ops": {
    t: 6,
    els: [
      P({ d: rr(70, 130, 12), x: 92, y: 200, fill: C.ink, rot: -4, jit: 0 }),
      P({ d: rr(56, 108, 7), x: 92, y: 200, fill: C.sky, rot: -4, edge: 0, jit: 0 }),
      ...[0, 1, 2].flatMap((i) => [
        P({ d: rr(118, 52, 6), x: 296, y: 110 + i * 78, fill: C.cream, rot: i % 2 ? 1.5 : -1.5, jit: 0.2 + i * 0.2 }),
        P({ d: rect(70, 5), x: 286, y: 100 + i * 78, fill: C.kraft, edge: 0, rot: i % 2 ? 1.5 : -1.5, jit: 0.2 + i * 0.2 }),
        P({ d: rect(46, 5), x: 274, y: 114 + i * 78, fill: C.gray, edge: 0, rot: i % 2 ? 1.5 : -1.5, jit: 0.2 + i * 0.2 }),
        P({ d: circ(8), x: 338, y: 110 + i * 78, fill: C.blue, edge: 2, jit: 0.2 + i * 0.2 }),
      ]),
      M({ d: arrow(132, 178, 232, 116, 18), color: C.ink, w: 4, at: 0.9 }),
      M({ d: arrow(136, 200, 232, 196, 0), color: C.ink, w: 4, at: 1.5 }),
      M({ d: arrow(132, 224, 232, 276, -18), color: C.ink, w: 4, at: 2.1 }),
      P({ d: circ(9), x: 182, y: 150, fill: C.blue, edge: 2, blink: { n: 3, i: 0 } }),
      P({ d: circ(9), x: 184, y: 198, fill: C.blue, edge: 2, blink: { n: 3, i: 1 } }),
      P({ d: circ(9), x: 182, y: 252, fill: C.blue, edge: 2, blink: { n: 3, i: 2 } }),
      S({ x: 96, y: 330, text: "phone ops", rot: -4, at: 0.4 }),
      S({ x: 290, y: 366, text: "private repo", rot: 4, bg: C.hi, at: 3.2 }),
    ],
  },

  // Paper houses under a highlighted rent cap.
  rentlimit: {
    t: 6.4,
    els: [
      P({ d: rr(320, 30, 4), x: 200, y: 318, fill: C.kraft, torn: true, jit: 0 }),
      ...[[86, 96], [168, 140], [250, 110], [326, 84]].map(([x, h], i) =>
        P({ d: house(64, h), x, y: 303 - h / 2, fill: i % 2 ? C.cream : C.white, jit: i * 0.17, rot: i % 2 ? 1 : -1 }),
      ),
      M({ d: "M44,176L356,176", color: C.hi, w: 14, hl: true, at: 1.0 }),
      M({ d: arrow(334, 120, 334, 170, 8), color: C.blue, w: 4, at: 1.8 }),
      S({ x: 106, y: 84, text: "rent cap", rot: -5, bg: C.blue, fg: C.white, at: 0.4 }),
      S({ x: 290, y: 366, text: "provisional", rot: 4, at: 2.8 }),
    ],
  },

  // Build, test, ship. A packet hops from box to box.
  deploy: {
    t: 6,
    els: [
      ...["build", "test", "ship"].flatMap((name, i) => [
        P({ d: rr(92, 92, 8), x: 78 + i * 122, y: 196, fill: i === 2 ? C.blue : C.cream, rot: i === 1 ? 2 : -2, jit: i * 0.2 }),
        L({ x: 78 + i * 122, y: 202, text: name, size: 19, fill: i === 2 ? C.white : C.ink, anchor: "middle", rot: i === 1 ? 2 : -2 }),
      ]),
      M({ d: arrow(128, 196, 152, 196, 0), color: C.ink, w: 4, at: 0.9 }),
      M({ d: arrow(250, 196, 274, 196, 0), color: C.ink, w: 4, at: 1.7 }),
      P({ d: circ(11), x: 78, y: 128, fill: C.hi, edge: 2.5, blink: { n: 3, i: 0 } }),
      P({ d: circ(11), x: 200, y: 128, fill: C.hi, edge: 2.5, blink: { n: 3, i: 1 } }),
      P({ d: circ(11), x: 322, y: 128, fill: C.hi, edge: 2.5, blink: { n: 3, i: 2 } }),
      S({ x: 118, y: 80, text: "deploy pipeline", rot: -4, at: 0.4 }),
      S({ x: 292, y: 310, text: "repo only", rot: 4, bg: C.hi, at: 2.6 }),
    ],
  },

  // A calendar. Check stickers land on the streak.
  "day-tracker": {
    t: 6.4,
    els: [
      P({ d: rr(300, 276, 8), x: 200, y: 208, fill: C.white, rot: -2, torn: true, jit: 0 }),
      P({ d: rr(300, 52, 8), x: 200, y: 108, fill: C.blue, rot: -2, jit: 0 }),
      ...Array.from({ length: 28 }, (_, n) => {
        const x = n % 7, y = Math.floor(n / 7);
        return P({ d: rect(26, 26), x: 100 + x * 33, y: 164 + y * 33, fill: C.cream, edge: 0, rot: -2, jit: (n % 6) * 0.1 });
      }),
      ...[0, 1, 2, 3, 4].map((x) =>
        P({ d: circ(11), x: 100 + x * 33, y: 164, fill: C.blue, edge: 2, rot: -2, pop: 0.9 + x * 0.4 }),
      ),
      M({ d: loop(166, 164, 98, 30, -2), color: C.hi, w: 8, hl: true, at: 3.0 }),
      S({ x: 118, y: 62, text: "daily tracker", rot: -5, at: 0.4 }),
      S({ x: 296, y: 354, text: "streak", rot: 4, bg: C.blue, fg: C.white, at: 2.6 }),
    ],
  },

  // A branch splits off the trunk and merges back. A blue commit travels along it.
  "git-backed-cms": {
    t: 6.6,
    els: [
      P({ d: rr(310, 210, 8), x: 200, y: 200, fill: C.cream, rot: 1.5, torn: true, jit: 0 }),
      M({ d: "M60,230H340", color: C.ink, w: 5, at: 0.3 }),
      M({ d: "M140,230C160,170 170,160 200,160H250C280,160 290,200 300,230", color: C.ink, w: 5, at: 0.9 }),
      ...[[60, 230], [140, 230], [200, 160], [250, 160], [300, 230], [340, 230]].map(([x, y], i) =>
        P({ d: circ(13), x, y, fill: C.white, jit: i * 0.12, edge: 3 }),
      ),
      ...[[60, 230], [140, 230], [200, 160], [250, 160], [300, 230], [340, 230]].map(([x, y], i) =>
        P({ d: circ(9), x, y, fill: C.blue, edge: 0, blink: { n: 6, i } }),
      ),
      S({ x: 112, y: 100, text: "content in git", rot: -5, at: 0.4 }),
      S({ x: 292, y: 310, text: "client build", rot: 4, bg: C.hi, at: 2.8 }),
    ],
  },
};

export function sceneFor(slug: string): Scene | undefined {
  return SCENES[slug];
}

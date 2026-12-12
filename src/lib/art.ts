/**
 * Line-art drawings used across the site: the hero pipeline and the small
 * diagram on each project card. Everything is plain SVG built at build time
 * (no images to download). Colours come from CSS classes in global.css
 * (section "Line art"), so the drawings follow the theme and accent colour.
 *
 * Class cheat sheet:  w / ws = thin / stronger wire,  a = accent line,
 * box / box-a = card shapes,  fill / fill-s / fill-a / soft-a = solid fills,
 * flow = a dash of "data" moving along a wire (path needs pathLength="100").
 */
import { escapeHtml } from './format';

/** The drawings a project card can use. Pick one with `art:` in a project file. */
export const ART_KINDS = [
  'pipeline',
  'email',
  'speech',
  'classify',
  'regression',
  'pathfinding',
  'network',
  'driving',
  'board',
  'mobile',
  'game',
  'website',
  'graph',
] as const;
export type ArtKind = (typeof ART_KINDS)[number];

// ── helpers ─────────────────────────────────────────────────────────────────

const r1 = (n: number) => Math.round(n * 10) / 10;

/** Smooth left-to-right S-curve between two points. */
export function curve(x1: number, y1: number, x2: number, y2: number) {
  const dx = Math.max(18, (x2 - x1) * 0.5);
  return `M${r1(x1)} ${r1(y1)} C${r1(x1 + dx)} ${r1(y1)} ${r1(x2 - dx)} ${r1(y2)} ${r1(x2)} ${r1(y2)}`;
}

/** A wire, plus (optionally) a moving dash of data on it. */
function wire(d: string, flow?: { t: number; d: number }, cls = 'w') {
  let out = `<path class="${cls}" d="${d}"/>`;
  if (flow) out += `<path class="flow" pathLength="100" d="${d}" style="--t:${flow.t}s;--d:${flow.d}s"/>`;
  return out;
}

/** Small deterministic random generator, so drawings are the same on every build. */
function rng(seedText: string) {
  let h = 2166136261;
  for (const ch of seedText) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const svg = (w: number, h: number, body: string, label = '') =>
  `<svg class="art" viewBox="0 0 ${w} ${h}" fill="none" ${label ? `role="img" aria-label="${escapeHtml(label)}"` : 'aria-hidden="true"'} focusable="false">${body}</svg>`;

// ── Hero: messy sources → pipeline → trusted data ──────────────────────────

export function heroPipeline() {
  // [x, y, shape (c circle, s square, d document), size, rotation, noisy]
  const sources: Array<[number, number, 'c' | 's' | 'd', number, number?, boolean?]> = [
    [46, 58, 'c', 8],
    [120, 40, 's', 11, 16, true],
    [82, 118, 'd', 12],
    [142, 160, 'c', 5],
    [38, 198, 's', 10, -10, true],
    [108, 226, 'c', 10],
    [62, 284, 'd', 11],
    [140, 304, 's', 8, 28],
    [36, 352, 'c', 6, 0, true],
    [110, 376, 's', 12, -14],
    [70, 424, 'c', 5],
  ];
  const hub = { x: 236, y: 168, w: 156, h: 124 };
  const portL: [number, number] = [hub.x, hub.y + hub.h / 2];
  const portR: [number, number] = [hub.x + hub.w, hub.y + hub.h / 2];
  const table = { x: 444, y: 96, w: 142, h: 136 };
  const chart = { x: 444, y: 260, w: 142, h: 112 };
  const flowing = new Set([0, 2, 4, 5, 7, 9]);

  let wires = '';
  let shapes = '';
  sources.forEach(([x, y, kind, s, rot = 0, noisy], i) => {
    const right = kind === 'd' ? x + s * 0.8 : x + s;
    const d = curve(right + 3, y, portL[0], portL[1]);
    wires += wire(d, flowing.has(i) ? { t: 2.6 + (i % 4) * 0.5, d: -((i * 0.83) % 3) } : undefined);
    const cls = `box${noisy ? ' dash' : ''}`;
    const bob = `class="bob" style="--d:${-(i * 0.7).toFixed(1)}s"`;
    if (kind === 'c') shapes += `<g ${bob}><circle class="${cls}" cx="${x}" cy="${y}" r="${s}"/></g>`;
    if (kind === 's')
      shapes += `<g ${bob}><rect class="${cls}" x="${x - s}" y="${y - s}" width="${s * 2}" height="${s * 2}" rx="3" transform="rotate(${rot} ${x} ${y})"/></g>`;
    if (kind === 'd') {
      const w = s * 1.6;
      const h = s * 2;
      shapes += `<g ${bob}><rect class="${cls}" x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="3"/><path class="ws" d="M${x - w / 2 + 4} ${y - 3}h${w - 8}M${x - w / 2 + 4} ${y + 3}h${w - 11}"/></g>`;
    }
  });

  const outs = [
    [table.x, table.y + table.h / 2],
    [chart.x, chart.y + chart.h / 2],
  ];
  outs.forEach(([x, y], i) => {
    wires += wire(curve(portR[0], portR[1], x, y), { t: 2.4, d: -(i * 1.2) });
  });

  // Pipeline node with three steps that light up in turn
  const steps = ['extract', 'clean', 'model'];
  let hubBody = `<rect class="box-a" x="${hub.x}" y="${hub.y}" width="${hub.w}" height="${hub.h}" rx="16"/>`;
  hubBody += `<text class="t-title" x="${hub.x + 20}" y="${hub.y + 34}">Pipeline</text>`;
  steps.forEach((step, i) => {
    const y = hub.y + 60 + i * 22;
    hubBody += `<circle class="fill-a blink" cx="${hub.x + 25}" cy="${y - 4}" r="4" style="--d:${i * 0.8}s"/>`;
    hubBody += `<text class="t-step" x="${hub.x + 38}" y="${y}">${step}</text>`;
  });
  hubBody += `<circle class="port" cx="${portL[0]}" cy="${portL[1]}" r="3.5"/><circle class="port" cx="${portR[0]}" cy="${portR[1]}" r="3.5"/>`;

  // Table: header row + four tidy rows
  const cols: Array<[number, number]> = [
    [14, 26],
    [50, 38],
    [100, 26],
  ];
  let tbl = `<rect class="box" x="${table.x}" y="${table.y}" width="${table.w}" height="${table.h}" rx="12"/>`;
  tbl += `<path class="soft-a" d="M${table.x + 0.6} ${table.y + 28}V${table.y + 12}a11.4 11.4 0 0 1 11.4 -11.4h${table.w - 24}a11.4 11.4 0 0 1 11.4 11.4V${table.y + 28}Z"/>`;
  cols.forEach(([cx, w]) => {
    tbl += `<rect class="fill-a" x="${table.x + cx}" y="${table.y + 11}" width="${w}" height="6" rx="3" opacity=".8"/>`;
  });
  for (let r = 0; r < 4; r++) {
    const y = table.y + 28 + r * 27;
    tbl += `<path class="w" d="M${table.x} ${y}h${table.w}"/>`;
    cols.forEach(([cx, w], j) => {
      const width = w - ((r + j) % 3) * 6;
      tbl += `<rect class="fill-s${r === 3 ? ' blink' : ''}" x="${table.x + cx}" y="${y + 11}" width="${width}" height="6" rx="3" style="--d:${j * 0.3}s"/>`;
    });
  }

  // Chart: bars, the last one in the accent colour
  const base = chart.y + chart.h - 18;
  let bars = `<rect class="box" x="${chart.x}" y="${chart.y}" width="${chart.w}" height="${chart.h}" rx="12"/>`;
  bars += `<path class="w" d="M${chart.x + 12} ${base + 0.5}h${chart.w - 24}"/>`;
  [24, 38, 30, 50, 44, 66].forEach((h, i) => {
    bars += `<rect class="${i === 5 ? 'fill-a' : 'fill-s'} grow" x="${chart.x + 16 + i * 19}" y="${base - h}" width="12" height="${h}" rx="3" style="--d:${-(i * 0.45).toFixed(2)}s"/>`;
  });

  const labels =
    `<text class="t-label" x="92" y="468" text-anchor="middle">Raw sources</text>` +
    `<text class="t-label" x="${hub.x + hub.w / 2}" y="468" text-anchor="middle">Transform</text>` +
    `<text class="t-label" x="${table.x + table.w / 2}" y="468" text-anchor="middle">Trusted data</text>`;

  return svg(600, 476, wires + shapes + hubBody + tbl + bars + labels);
}

// ── Project covers (320 × 180) ─────────────────────────────────────────────

const W = 320;
const H = 180;

const doc = (x: number, y: number, w = 26, h = 30, cls = 'box') =>
  `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><path class="ws" d="M${x + 6} ${y + 10}h${w - 12}M${x + 6} ${y + 16}h${w - 15}M${x + 6} ${y + 22}h${w - 18}"/>`;

const envelope = (x: number, y: number, accent = false) =>
  `<rect class="${accent ? 'box-a' : 'box'}" x="${x}" y="${y}" width="40" height="27" rx="4"/><path class="${accent ? 'a' : 'ws'}" d="M${x + 3} ${y + 4}l17 12 17-12"/>`;

const art: Record<ArtKind, (seed: string, tags: string[]) => string> = {
  // Files → transform → warehouse → chart
  pipeline: () => {
    let s = '';
    [44, 76, 108].forEach((y, i) => {
      s += wire(curve(58, y + 13, 104, 90), { t: 2.6, d: -i * 0.9 });
      s += doc(32, y);
    });
    s += `<rect class="box-a" x="104" y="64" width="64" height="52" rx="10"/>`;
    s += `<rect class="fill-s" x="116" y="78" width="30" height="5" rx="2.5"/><rect class="fill-a" x="116" y="88" width="40" height="5" rx="2.5"/><rect class="fill-s" x="116" y="98" width="22" height="5" rx="2.5"/>`;
    s += wire('M168 90H198', { t: 1.6, d: -0.4 });
    s += `<path class="box" d="M200 64v52a22 7 0 0 0 44 0V64"/><ellipse class="box" cx="222" cy="64" rx="22" ry="7"/><path class="w" d="M200 90a22 7 0 0 0 44 0"/>`;
    s += wire('M244 90H258', { t: 1.4, d: -0.9 });
    s += `<rect class="box" x="258" y="64" width="46" height="52" rx="8"/><path class="a" d="M266 104l8-9 8 5 8-15 7-5"/><circle class="fill-a blink" cx="297" cy="80" r="2.5"/>`;
    return s;
  },

  // Sign-up form → Lambda → many emails (+ export to a bucket)
  email: () => {
    let s = `<rect class="box" x="22" y="56" width="62" height="68" rx="8"/>`;
    s += `<rect class="fill" x="31" y="67" width="44" height="7" rx="3.5"/><rect class="fill" x="31" y="81" width="44" height="7" rx="3.5"/><rect class="fill-a" x="31" y="99" width="28" height="11" rx="5.5"/>`;
    s += wire('M84 90H112', { t: 1.8, d: -0.3 });
    s += `<rect class="box-a" x="112" y="68" width="44" height="44" rx="11"/><text class="t-glyph" x="134" y="97" text-anchor="middle">λ</text>`;
    s += wire('M134 112V130');
    s += `<path class="box" d="M118 130h32l-4 24h-24z"/><path class="w" d="M120 138h28"/>`;
    [
      [36, false],
      [77, true],
      [118, false],
    ].forEach(([y, accent], i) => {
      s += wire(curve(156, 90, 236, (y as number) + 13), { t: 2.2, d: -i * 0.7 });
      s += envelope(236 + (i === 1 ? 14 : 0), y as number, accent as boolean);
    });
    return s;
  },

  // Text → speech engine → waveform
  speech: (seed) => {
    const rand = rng(seed);
    let s = `<rect class="box" x="22" y="54" width="78" height="72" rx="8"/><text class="t-glyph" x="34" y="80">Aa</text>`;
    s += `<rect class="fill" x="34" y="92" width="54" height="5" rx="2.5"/><rect class="fill" x="34" y="102" width="40" height="5" rx="2.5"/><rect class="fill" x="34" y="112" width="48" height="5" rx="2.5"/>`;
    s += wire('M100 90H124', { t: 1.6, d: -0.2 });
    s += `<rect class="box-a" x="124" y="70" width="40" height="40" rx="10"/><path class="a" d="M135 85h5l7-6v22l-7-6h-5z"/><path class="ws" d="M151 84a8 8 0 0 1 0 12"/>`;
    s += wire('M164 90H184');
    for (let i = 0; i < 16; i++) {
      const env = Math.sin((i / 15) * Math.PI) * 0.85 + 0.15;
      const h = Math.max(6, env * (24 + rand() * 46));
      s += `<rect class="${i % 5 === 2 ? 'fill-s' : 'fill-a'} eq" x="${190 + i * 7}" y="${r1(90 - h / 2)}" width="3.5" height="${r1(h)}" rx="1.75" style="--d:${-(rand() * 1.2).toFixed(2)}s"/>`;
    }
    return s;
  },

  // Three classes of points and the boundaries between them
  classify: (seed) => {
    const rand = rng(seed);
    const around = (cx: number, cy: number, spread: number) =>
      Array.from({ length: 9 }, () => [cx + (rand() + rand() - 1) * spread, cy + (rand() + rand() - 1) * spread * 0.7]);
    let s = `<path class="soft-a" d="M40 28H150C140 60 128 84 40 118Z"/>`;
    s += `<path class="w" d="M40 26V152H296"/>`;
    s += `<path class="ws dash" d="M150 28C140 60 128 84 40 118"/><path class="ws dash" d="M136 72C190 92 230 98 296 92"/>`;
    around(84, 62, 34).forEach(([x, y]) => (s += `<circle class="fill-a" cx="${r1(x)}" cy="${r1(y)}" r="3.4"/>`));
    around(222, 56, 40).forEach(([x, y]) => (s += `<rect class="fill-s" x="${r1(x - 3)}" y="${r1(y - 3)}" width="6" height="6" rx="1"/>`));
    around(190, 128, 44).forEach(([x, y]) => (s += `<path class="ws" d="M${r1(x)} ${r1(y - 4)}l4 7h-8z"/>`));
    return s;
  },

  // Noisy points with a fitted curve (seeded, so each project differs)
  regression: (seed) => {
    const rand = rng(seed);
    const ridge = /ridge/i.test(seed);
    const f = (t: number) => 0.52 + 0.3 * Math.sin(t * Math.PI * 1.7 + 0.5) * (1 - t * 0.25);
    const X = (t: number) => 44 + t * 248;
    const Y = (v: number) => 150 - v * 116;
    let s = `<path class="w" d="M40 26V152H296"/>`;
    const fit = Array.from({ length: 41 }, (_, i) => {
      const t = i / 40;
      return `${i ? 'L' : 'M'}${r1(X(t))} ${r1(Y(f(t)))}`;
    }).join('');
    const pts = Array.from({ length: 18 }, (_, i) => {
      const t = (i + 0.5) / 18;
      return [X(t), Y(f(t) + (rand() - 0.5) * 0.22)];
    });
    if (ridge) {
      s += `<path class="ws dash" d="${pts.map(([x, y], i) => `${i ? 'L' : 'M'}${r1(x)} ${r1(y)}`).join('')}"/>`;
    } else {
      const band = (o: number) =>
        Array.from({ length: 41 }, (_, i) => {
          const t = i / 40;
          return `${r1(X(t))} ${r1(Y(f(t) + o))}`;
        });
      s += `<path class="soft-a" d="M${band(0.09).join('L')}L${band(-0.09).reverse().join('L')}Z"/>`;
    }
    s += `<path class="a" d="${fit}" stroke-width="2"/>`;
    s += `<path class="flow" pathLength="100" d="${fit}" style="--t:3.2s;--d:-1s"/>`;
    pts.forEach(([x, y]) => (s += `<circle class="box" cx="${r1(x)}" cy="${r1(y)}" r="3.2"/>`));
    return s;
  },

  // Grid with walls, explored cells and the shortest path
  pathfinding: () => {
    const cols = 12;
    const rows = 6;
    const ox = 40;
    const oy = 30;
    const c = 20;
    const walls = new Set(['5,0', '5,1', '5,2', '5,3', '8,2', '8,3', '8,4', '8,5', '2,1', '3,1', '10,3', '10,4']);
    const path: Array<[number, number]> = [
      [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [6, 3], [6, 2], [7, 2], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1],
    ];
    const explored = new Set(['0,3', '1,3', '2,3', '3,3', '4,3', '0,5', '1,5', '2,5', '3,5', '4,5', '5,5', '6,5', '7,5', '7,4', '7,3', '6,1', '7,0', '9,0', '9,2', '10,2', '11,2']);
    const onPath = new Set(path.map(([x, y]) => `${x},${y}`));
    let s = '';
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const k = `${x},${y}`;
        const cls = walls.has(k) ? 'fill-s' : explored.has(k) || onPath.has(k) ? 'soft-a' : 'cell';
        s += `<rect class="${cls}" x="${ox + x * c + 2}" y="${oy + y * c + 2}" width="16" height="16" rx="3"/>`;
      }
    const d = path.map(([x, y], i) => `${i ? 'L' : 'M'}${ox + x * c + 10} ${oy + y * c + 10}`).join('');
    s += `<path class="a" d="${d}" stroke-width="2.5"/>`;
    s += `<path class="flow" pathLength="100" d="${d}" style="--t:2.8s;--d:-.6s" stroke-width="3"/>`;
    s += `<circle class="box-a" cx="${ox + 10}" cy="${oy + 4 * c + 10}" r="6"/><circle class="fill-a" cx="${ox + 11 * c + 10}" cy="${oy + c + 10}" r="6"/>`;
    return s;
  },

  // Peers in a mesh, with a small chain of blocks
  network: () => {
    const n: Array<[number, number]> = [
      [56, 58], [118, 34], [186, 54], [252, 36], [86, 124], [156, 108], [226, 118], [290, 86],
    ];
    const links: Array<[number, number, boolean?]> = [
      [0, 1], [1, 2, true], [2, 3], [0, 4], [4, 5, true], [1, 5], [2, 5], [5, 6], [2, 6, true], [3, 7], [6, 7], [3, 6],
    ];
    let s = '';
    links.forEach(([a, b, f], i) => {
      const d = `M${n[a][0]} ${n[a][1]}L${n[b][0]} ${n[b][1]}`;
      s += wire(d, f ? { t: 2 + i * 0.1, d: -i * 0.4 } : undefined);
    });
    n.forEach(([x, y], i) => {
      s += `<circle class="${i === 5 || i === 2 ? 'box-a' : 'box'}" cx="${x}" cy="${y}" r="8"/>`;
      if (i === 5 || i === 2) s += `<circle class="fill-a blink" cx="${x}" cy="${y}" r="3" style="--d:${i * 0.3}s"/>`;
    });
    [0, 1, 2, 3].forEach((i) => {
      const x = 196 + i * 26;
      s += `<rect class="${i === 3 ? 'box-a' : 'box'}" x="${x}" y="146" width="16" height="16" rx="3"/>`;
      if (i) s += `<path class="ws" d="M${x - 10} 154h10"/>`;
    });
    return s;
  },

  // Top-down road: lead car, ego car with sensor arcs, following distance
  driving: () => {
    let s = `<path class="ws" d="M0 46H320M0 146H320"/><path class="w" d="M0 96H320" stroke-dasharray="12 10"/>`;
    s += `<rect class="box" x="150" y="58" width="50" height="26" rx="7"/><path class="w" d="M188 62v18"/>`;
    s += `<rect class="box" x="216" y="108" width="54" height="28" rx="7"/><path class="w" d="M256 112v20"/>`;
    s += `<rect class="box-a" x="52" y="108" width="54" height="28" rx="7"/><path class="a" d="M92 112v20"/>`;
    [16, 28, 40].forEach((r, i) => {
      s += `<path class="a blink" d="M${106 + r * Math.cos(0.6)} ${r1(122 - r * Math.sin(0.6))}A${r} ${r} 0 0 1 ${106 + r * Math.cos(0.6)} ${r1(122 + r * Math.sin(0.6))}" style="--d:${i * 0.35}s;opacity:${1 - i * 0.25}"/>`;
    });
    s += `<path class="ws dash" d="M112 158H210"/><path class="ws" d="M112 153v10M210 153v10"/>`;
    s += `<path class="flow" pathLength="100" d="M0 122H52" style="--t:1.6s"/>`;
    return s;
  },

  // Kanban board: one card moving to the next column
  board: () => {
    let s = '';
    const xs = [26, 122, 218];
    xs.forEach((x, i) => {
      s += `<rect class="col" x="${x}" y="24" width="78" height="132" rx="10"/><rect class="${i === 2 ? 'fill-a' : 'fill-s'}" x="${x + 10}" y="35" width="28" height="5" rx="2.5"/>`;
    });
    const card = (x: number, y: number, cls = 'box') =>
      `<rect class="${cls}" x="${x + 8}" y="${y}" width="62" height="24" rx="6"/><rect class="fill" x="${x + 16}" y="${y + 7}" width="34" height="4" rx="2"/><rect class="fill" x="${x + 16}" y="${y + 14}" width="22" height="4" rx="2"/>`;
    s += card(26, 50) + card(26, 80) + card(122, 50) + card(218, 50, 'box-a');
    s += `<rect class="box dash" x="130" y="80" width="62" height="24" rx="6"/>`;
    s += card(26, 110, 'box-a');
    s += `<path class="a dash" d="M96 122C112 122 116 92 128 92"/><path class="a" d="M124 88l5 4-5 4"/>`;
    return s;
  },

  // Phone with a map and list, linked to media cards
  mobile: () => {
    let s = `<rect class="box" x="50" y="14" width="84" height="152" rx="15"/><path class="ws" d="M82 23h20"/>`;
    s += `<rect class="cell" x="59" y="32" width="66" height="62" rx="7"/><path class="w" d="M59 70c18-6 30 4 66-10M80 32c4 22 2 40 10 62"/>`;
    s += `<path class="a" d="M104 46a8 8 0 0 0-8 8c0 6 8 13 8 13s8-7 8-13a8 8 0 0 0-8-8z"/><circle class="fill-a" cx="104" cy="54" r="2.5"/>`;
    [104, 120, 136].forEach((y) => (s += `<circle class="fill-s" cx="66" cy="${y + 3}" r="4"/><rect class="fill" x="76" y="${y + 1}" width="44" height="5" rx="2.5"/>`));
    [30, 75, 120].forEach((y, i) => {
      s += wire(curve(134, 90, 172, y + 16), { t: 2, d: -i * 0.6 });
      s += `<rect class="box" x="172" y="${y}" width="124" height="32" rx="8"/><rect class="${i === 0 ? 'soft-a' : 'cell'}" x="178" y="${y + 5}" width="22" height="22" rx="5"/>`;
      s += `<rect class="fill" x="208" y="${y + 9}" width="66" height="5" rx="2.5"/><rect class="fill" x="208" y="${y + 19}" width="42" height="5" rx="2.5"/>`;
    });
    s += `<path class="fill-a" d="M186 41l9 5-9 5z"/>`;
    return s;
  },

  // Endless runner: striped sun, perspective floor, a lane
  game: () => {
    const hz = 86;
    const cx = 160;
    let s = '';
    for (let y = hz - 32; y < hz; y += 5) {
      const half = Math.sqrt(34 * 34 - (hz - y) ** 2);
      s += `<path class="a" d="M${r1(cx - half)} ${y}H${r1(cx + half)}" stroke-width="${y > hz - 12 ? 1.2 : 2}"/>`;
    }
    s += `<path class="ws" d="M0 ${hz}H320"/>`;
    [4, 10, 19, 31, 46, 66, 92].forEach((d) => (s += `<path class="w" d="M0 ${hz + d}H320"/>`));
    for (let k = -7; k <= 7; k++) {
      const xb = cx + k * 46;
      s += `<path class="w" d="M${r1(cx + k * 1.2)} ${hz}L${xb} 180"/>`;
    }
    s += `<path class="a" d="M${cx - 3} ${hz}L${cx - 40} 180M${cx + 3} ${hz}L${cx + 40} 180"/>`;
    s += `<g class="bob"><path class="fill-a" d="M${cx} 132l11 18h-22z"/></g><path class="ws" d="M${cx - 6} 156h12M${cx - 4} 162h8"/>`;
    return s;
  },

  // A website wireframe
  website: () => {
    let s = `<rect class="box" x="34" y="20" width="252" height="140" rx="10"/><path class="w" d="M34 40H286"/>`;
    s += [46, 56, 66].map((x) => `<circle class="fill-s" cx="${x}" cy="30" r="3"/>`).join('');
    s += `<rect class="fill" x="110" y="26" width="100" height="8" rx="4"/>`;
    s += `<rect class="fill-s" x="50" y="56" width="96" height="10" rx="5"/><rect class="fill" x="50" y="72" width="124" height="6" rx="3"/><rect class="fill-a" x="50" y="86" width="38" height="12" rx="6"/>`;
    s += `<circle class="soft-a" cx="236" cy="76" r="22"/><circle class="a" cx="236" cy="76" r="22"/>`;
    [50, 124, 198].forEach((x) => (s += `<rect class="box" x="${x}" y="112" width="70" height="34" rx="6"/>`));
    return s;
  },

  // Fallback: the project's first tags as a little graph
  graph: (_seed, tags) => {
    const items = (tags.length ? tags : ['input', 'process', 'output']).slice(0, 4);
    const w = 64;
    const gap = (W - 40 - items.length * w) / Math.max(1, items.length - 1);
    let s = '';
    items.forEach((tag, i) => {
      const x = 20 + i * (w + gap);
      const y = i % 2 ? 98 : 62;
      if (i) {
        const px = 20 + (i - 1) * (w + gap) + w;
        const py = (i - 1) % 2 ? 98 + 10 : 62 + 10;
        s += wire(curve(px, py, x, y + 10), { t: 2, d: -i * 0.5 });
      }
      const label = tag.length > 10 ? `${tag.slice(0, 9)}…` : tag;
      s += `<rect class="${i === items.length - 1 ? 'box-a' : 'box'}" x="${r1(x)}" y="${y}" width="${w}" height="20" rx="6"/><text class="t-tag" x="${r1(x + w / 2)}" y="${y + 14}" text-anchor="middle">${escapeHtml(label)}</text>`;
    });
    return s;
  },
};

/** Guess a drawing from the project's title and tags (used when `art:` is not set). */
export function guessArt(title: string, tags: string[]): ArtKind {
  const t = `${title} ${tags.join(' ')}`.toLowerCase();
  const rules: Array<[RegExp, ArtKind]> = [
    [/\ba\*|pathfind|dijkstra|search algorithm/, 'pathfinding'],
    [/regression/, 'regression'],
    [/classif|clustering|k-means|svm/, 'classify'],
    [/speech|polly|audio|voice/, 'speech'],
    [/\bemail|\bses\b|newsletter/, 'email'],
    [/cruise|lidar|autonomous|autoware|vehicle/, 'driving'],
    [/p2p|peer|blockchain|distributed/, 'network'],
    [/dataflow|beam|bigquery|pipeline|etl|airflow|spark|kafka|dbt|warehouse/, 'pipeline'],
    [/tracker|kanban|crm|dashboard/, 'board'],
    [/android|kotlin|ios|swift|flutter|react native/, 'mobile'],
    [/game|kivy|unity|pygame|godot/, 'game'],
    [/portfolio|website|landing page/, 'website'],
  ];
  return rules.find(([re]) => re.test(t))?.[1] ?? 'graph';
}

/** SVG for a project's card cover. */
export function projectArt(kind: ArtKind, seed: string, tags: string[]) {
  return svg(W, H, art[kind](seed, tags));
}

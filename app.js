import { EXERCISES, CARDIO, GROUPS, WARMUP, COOLDOWN, WARMUP_UPPER, COOLDOWN_UPPER } from "./data.js";

const PLAN_COUNT = 120;
const STRENGTH_SIZE = 9;
const CARDIO_SIZE = 3;
const PLAN_SIZE = STRENGTH_SIZE + CARDIO_SIZE;

const LEG_CAT_ORDER = ["squat", "hinge", "single", "glute", "accessory"];
const LEG_GROUP_CATS = new Set(LEG_CAT_ORDER);

const legSlotsFor = (count, rand) => {
  if (count <= 3) return [["squat"], ["hinge"], ["single", "glute"]];
  if (count === 4) return [["squat"], ["hinge"], ["single"], ["glute", "accessory"]];
  const five = [["squat"], ["hinge"], ["single"], ["glute"], ["accessory"]];
  const extras = Array.from({ length: count - 5 }, () => [choice(LEG_CAT_ORDER, rand)]);
  return [...five, ...extras];
};

const restSlotsFor = (count) => {
  if (count === 1) return [["push", "pull", "core"]];
  if (count === 2) return [["push", "pull"], ["core"]];
  if (count === 3) return [["push"], ["pull"], ["core"]];
  if (count === 4) return [["push"], ["pull"], ["core", "push", "pull"], ["core"]];
  return [["push"], ["pull"], ["push", "pull"], ["core"], ["core"]];
};

const legsBySharePattern = (share) => (index) => {
  const target = (share * STRENGTH_SIZE) / 100;
  const count = Math.floor((index + 1) * target + 1e-9) - Math.floor(index * target + 1e-9);
  return Math.min(STRENGTH_SIZE - 1, Math.max(3, count));
};

const shareProgram = (share) => {
  const legCount = legsBySharePattern(share);
  return (rand, index) => {
    const legs = legCount(index);
    return { legs: legSlotsFor(legs, rand), rest: restSlotsFor(STRENGTH_SIZE - legs) };
  };
};

const FOCUS = {
  legs90: {
    title: "เน้นขาจัดเต็ม",
    sub: "ทั้งตัว · ขา 90% ส่วนอื่น 10%",
    blurb: "ท่าขา 8 ท่า กับท่าช่วงบนหรือแกนกลางลำตัว 1 ท่า",
    split: [["legs", 90], ["rest", 10]],
    hero: "sumo-squat",
    slots: shareProgram(90),
  },
  glutes: {
    title: "เน้นก้น",
    sub: "ทั้งตัว · ขา 90% เน้นก้นเป็นพิเศษ",
    blurb: "ท่าขา 8 ท่าที่เน้นก้นเป็นหลัก และช่วงบนหรือแกนกลางลำตัว 1 ท่า",
    split: [["legs", 90], ["rest", 10]],
    hero: "glute-bridge",
    slots: () => ({
      legs: [["squat"], ["hinge"], ["single"], ["glute"], ["glute"], ["glute"], ["glute", "single"], ["accessory"]],
      rest: [["push", "pull", "core"]],
    }),
  },
  legs80: {
    title: "ขาเยอะหน่อย",
    sub: "ทั้งตัว · ขา 80% ส่วนอื่น 20%",
    blurb: "ท่าขาประมาณ 7 ท่า ช่วงบนและแกนกลางลำตัว 2 ท่า",
    split: [["legs", 80], ["rest", 20]],
    hero: "kb-swing",
    slots: shareProgram(80),
  },
  legs70: {
    title: "ขานำ",
    sub: "ทั้งตัว · ขา 70% ส่วนอื่น 30%",
    blurb: "ท่าขาประมาณ 6 ท่า ช่วงบนและแกนกลางลำตัว 3 ท่า",
    split: [["legs", 70], ["rest", 30]],
    hero: "goblet-squat",
    slots: shareProgram(70),
  },
  legs60: {
    title: "ขาเกินครึ่ง",
    sub: "ทั้งตัว · ขา 60% ส่วนอื่น 40%",
    blurb: "ท่าขาประมาณ 5 ท่า ช่วงบนและแกนกลางลำตัว 4 ท่า",
    split: [["legs", 60], ["rest", 40]],
    hero: "reverse-lunge",
    slots: shareProgram(60),
  },
  legs50: {
    title: "ครึ่งต่อครึ่ง",
    sub: "ทั้งตัว · ขา 50% ส่วนอื่น 50%",
    blurb: "สลับท่าขา ช่วงบน และแกนกลางลำตัว อย่างละครึ่ง",
    split: [["legs", 50], ["rest", 50]],
    hero: "renegade-row",
    slots: shareProgram(50),
  },
  legscore: {
    title: "ขากับหน้าท้อง",
    sub: "ทั้งตัว · ขา 55% แกนกลางลำตัว 33% ช่วงบน 12%",
    blurb: "ท่าขา 5 ท่า แกนกลางลำตัว 3 ท่า และช่วงบน 1 ท่า",
    split: [["legs", 55], ["core", 33], ["rest", 12]],
    hero: "russian-twist",
    slots: () => ({
      legs: [["squat"], ["hinge"], ["single"], ["glute"], ["accessory"]],
      rest: [["push", "pull"], ["core"], ["core"], ["core"]],
    }),
  },
};

const DURATIONS = {
  "1h": { title: "1 ชั่วโมง", minutes: 60, blurb: "เวทท่าละ 3 เซ็ต พักสั้น แล้วคาร์ดิโอประมาณ 15 นาที", hero: "jumping-jacks" },
  "2h": { title: "2 ชั่วโมง", minutes: 120, blurb: "เวทท่าละ 4 เซ็ต หนักขึ้น แล้วคาร์ดิโอประมาณ 30 นาที", hero: "kb-sumo-deadlift" },
};

const byId = Object.fromEntries([...EXERCISES, ...CARDIO].map((e) => [e.id, e]));
const byCat = EXERCISES.reduce((acc, e) => {
  (acc[e.cat] ||= []).push(e);
  return acc;
}, {});

const mulberry32 = (seed) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const hashString = (s) => {
  let h = 2166136261;
  for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
};

function choice(arr, rand) {
  return arr[Math.floor(rand() * arr.length)];
}

const pickFrom = (cats, rand, used, fits = () => true) => {
  const open = (list) => list.filter((e) => !used.has(e.id) && fits(e));
  let pool = open(cats.flatMap((c) => byCat[c]));
  // With one tool a slot can run out of moves; fall back to the other leg moves.
  if (!pool.length) pool = open(LEG_CAT_ORDER.flatMap((c) => byCat[c]));
  const ex = choice(pool, rand);
  used.add(ex.id);
  return ex;
};

const assemble = (legs, rest) => {
  const sortedLegs = [...legs].sort(
    (a, b) => LEG_CAT_ORDER.indexOf(a.cat) - LEG_CAT_ORDER.indexOf(b.cat)
  );
  const upper = rest.filter((e) => e.cat !== "core");
  const core = rest.filter((e) => e.cat === "core");
  if (rest.length < 3) return [...sortedLegs, ...upper, ...core];
  const out = [];
  for (const leg of sortedLegs) {
    out.push(leg);
    if (upper.length) out.push(upper.shift());
  }
  return [...out, ...upper, ...core];
};

const pickCardio = (rand, strength, legFree = false, tool = "both") => {
  const taken = new Set(strength.map((e) => e.id));
  const pool = CARDIO.filter((c) => Boolean(c.legFree) === legFree && fitsTool(c, tool));
  const intervals = pool.filter((c) => c.kind === "interval" && !taken.has(c.twin));
  const steady = pool.filter((c) => c.kind === "steady");
  const first = choice(intervals, rand);
  const last = choice(intervals.filter((c) => c !== first), rand);
  return [first, choice(steady, rand), last];
};

const buildPlan = (focus, rand, index) => {
  const { legs, rest } = FOCUS[focus].slots(rand, index);
  const used = new Set();
  const legPicks = legs.map((cats) => pickFrom(cats, rand, used));
  const restPicks = rest.map((cats) => pickFrom(cats, rand, used));
  const strength = assemble(legPicks, restPicks);
  return [...strength, ...pickCardio(rand, strength)];
};

// Equipment for the custom mix. Most weighted moves work with either tool,
// so they are renamed and redrawn for the one Iris picks; a few only make
// sense with one tool and are left out when she picks the other.
const TOOLS = {
  db: { label: "ดัมเบล", word: "ดัมเบล" },
  both: { label: "ทั้งสองอย่าง" },
  kb: { label: "เคตเทิลเบล", word: "เคตเทิลเบล" },
};
const ONLY_KB = new Set(["kb-swing", "kb-halo", "kb-swing-intervals"]);
const ONLY_DB = new Set(["renegade-row", "hammer-curl", "zottman-curl", "floor-fly", "db-punches", "db-complex"]);
const fitsTool = (ex, tool) => tool === "both" || !(tool === "db" ? ONLY_KB : ONLY_DB).has(ex.id);

const withTool = (ex, tool) => {
  if (tool === "both") return ex;
  const word = TOOLS[tool].word;
  const other = TOOLS[tool === "db" ? "kb" : "db"].word;
  const out = {};
  for (const [k, v] of Object.entries(ex)) out[k] = typeof v === "string" ? v.split(other).join(word) : v;
  if (ex.equip) out.equip = ex.equip.map((e) => ({ ...e, type: tool }));
  return out;
};

const BUCKETS = [
  { id: "legs", label: "ขา", color: "#ff8a6b", groups: ["glutes", "quads", "hams", "outer"] },
  { id: "abs", label: "หน้าท้อง", color: GROUPS.core.color, groups: ["core"] },
  { id: "arms", label: "แขน", color: GROUPS.arms.color, groups: ["arms"] },
  { id: "back", label: "หลัง", color: GROUPS.pull.color, groups: ["pull"] },
  { id: "chest", label: "อกและไหล่", color: GROUPS.push.color, groups: ["push"] },
];
const DEFAULT_MIX = [40, 15, 15, 15, 15];

const bucketIndex = (ex) => BUCKETS.findIndex((b) => b.groups.includes(ex.group));

const allocate = (weights) => {
  const total = weights.reduce((s, w) => s + w, 0);
  if (!total) return weights.map(() => 0);
  const raw = weights.map((w) => (w * STRENGTH_SIZE) / total);
  const counts = raw.map(Math.floor);
  const left = STRENGTH_SIZE - counts.reduce((s, c) => s + c, 0);
  raw
    .map((r, i) => [r - Math.floor(r), i])
    .sort((a, b) => b[0] - a[0])
    .slice(0, left)
    .forEach(([, i]) => counts[i]++);
  return counts;
};

const customLegSlots = (count, rand) => {
  if (count === 0) return [];
  if (count === 1) return [LEG_CAT_ORDER.slice(0, 4)];
  if (count === 2) return [["squat", "single"], ["hinge", "glute"]];
  return legSlotsFor(count, rand);
};

const UPPER_EXERCISES = EXERCISES.filter((e) => !LEG_GROUP_CATS.has(e.cat));

const buildCustom = (weights, seed, tool = "both") => {
  const toolSeed = tool === "both" ? "" : `-${tool}`;
  const rand = mulberry32(hashString(`custom-${weights.join(".")}-${seed}${toolSeed}`));
  const counts = allocate(weights);
  const legFree = counts[0] === 0;
  const used = new Set();
  const fits = (e) => fitsTool(e, tool);
  const allowed = (e) => !used.has(e.id) && !(legFree && e.usesLegs) && fits(e);
  const legs = customLegSlots(counts[0], rand).map((cats) => pickFrom(cats, rand, used, fits));
  const others = BUCKETS.slice(1).flatMap((bucket, i) =>
    Array.from({ length: counts[i + 1] }, () => {
      const pool = UPPER_EXERCISES.filter((e) => bucket.groups.includes(e.group) && allowed(e));
      const ex = choice(pool.length ? pool : UPPER_EXERCISES.filter(allowed), rand);
      used.add(ex.id);
      return ex;
    })
  );
  const upper = others.filter((e) => e.cat !== "core").sort((a, b) => b.compound - a.compound);
  const core = others.filter((e) => e.cat === "core");
  const strength = assemble(legs, [...upper, ...core]);
  const plan = [...strength, ...pickCardio(rand, strength, legFree, tool)].map((e) => withTool(e, tool));
  return { plan, legFree };
};

const planCache = new Map();

const plansFor = (focus, dur) => {
  const key = `${focus}/${dur}`;
  if (planCache.has(key)) return planCache.get(key);
  const rand = mulberry32(hashString(`iris-${key}`));
  const seen = new Set();
  const plans = [];
  for (let attempt = 0; plans.length < PLAN_COUNT && attempt < 50000; attempt++) {
    const plan = buildPlan(focus, rand, plans.length);
    const signature = plan.map((e) => e.id).sort().join("|");
    if (seen.has(signature)) continue;
    seen.add(signature);
    plans.push(plan);
  }
  planCache.set(key, plans);
  return plans;
};

const STRENGTH_RX = {
  "1h": { setsCompound: 3, setsOther: 3, restCompound: 30, restOther: 20, transition: 0.25, warm: 5, cool: 5 },
  "2h": { setsCompound: 4, setsOther: 3, restCompound: 75, restOther: 45, transition: 0.5, warm: 10, cool: 8 },
};

const prescription = (ex, dur) => {
  const long = dur === "2h";
  if (ex.cat === "finisher") {
    const minutes = ex.minutes[long ? 1 : 0];
    return { cardio: true, time: minutes, minutes: minutes + 0.5 };
  }
  const plan = STRENGTH_RX[dur];
  const sets = ex.compound ? plan.setsCompound : plan.setsOther;
  const rest = ex.compound ? plan.restCompound : plan.restOther;
  const reps = ex.reps[long ? 1 : 0];
  const perSide = reps.includes("ข้างละ") ? 2 : 1;
  const top = Math.max(...reps.match(/\d+/g).map(Number));
  const timed = reps.includes("วินาที");
  const work = (timed ? top : reps.includes("ก้าว") ? top * 2 : top * 3) * perSide;
  return {
    sets,
    rest,
    reps,
    timed,
    minutes: (sets * (work + rest)) / 60 + plan.transition,
  };
};

const sessionTiming = (plan, dur) => {
  const { warm, cool } = STRENGTH_RX[dur];
  const rx = plan.map((e) => prescription(e, dur));
  const steadyIndex = plan.findIndex((e) => e.kind === "steady");
  const steady = rx[steadyIndex];
  const cap = plan[steadyIndex].legFree ? 30 : 20;
  const others = rx.filter((r) => r !== steady).reduce((s, r) => s + r.minutes, 0);
  steady.time = Math.min(cap, Math.max(5, Math.round(DURATIONS[dur].minutes - others - warm - cool - 0.5)));
  steady.minutes = steady.time + 0.5;
  return { rx, warm, cool, total: Math.round(others + steady.minutes + warm + cool) };
};

const mix = (hex, target, amount) => {
  const a = hex.match(/\w\w/g).map((h) => parseInt(h, 16));
  const b = target.match(/\w\w/g).map((h) => parseInt(h, 16));
  return (
    "#" +
    a.map((v, i) => Math.round(v + (b[i] - v) * amount).toString(16).padStart(2, "0")).join("")
  );
};

const SKIN = "#f3c4a4";
const SKIN_FAR = "#e0a787";
const HAIR = "#5a3a2e";
const SHOE = "#2e6b57";
const SHOE_FAR = "#23574a";
const SECONDS_PER_POSE = 1.3;
const SPLINE = "0.45 0 0.55 1";

const fmt = ([x, y]) => `${+x.toFixed(1)} ${+y.toFixed(1)}`;

const point = (pose, spec) => {
  if (Array.isArray(spec)) {
    const a = pose[spec[1]];
    const b = pose[spec[2]];
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  }
  return pose[spec];
};

const toe = (pose, i) => {
  const f = pose[`f${i}`];
  const t = pose[`t${i}`] || [8, 0];
  return [f[0] + t[0], f[1] + t[1]];
};

const bunPoint = (pose) => {
  const [hx, hy] = pose.h;
  const [nx, ny] = pose.n;
  const len = Math.hypot(hx - nx, hy - ny) || 1;
  return [hx + ((hx - nx) / len) * 10, hy + ((hy - ny) / len) * 10];
};

const timingAttrs = (count) => {
  const times = [...Array.from({ length: count }, (_, i) => +(i / count).toFixed(4)), 1].join(";");
  const splines = Array(count).fill(SPLINE).join(";");
  return `dur="${(SECONDS_PER_POSE * count).toFixed(1)}s" repeatCount="indefinite" keyTimes="${times}" calcMode="spline" keySplines="${splines}"`;
};

const animate = (attr, values) =>
  values.every((v) => v === values[0])
    ? ""
    : `<animate attributeName="${attr}" values="${[...values, values[0]].join(";")}" ${timingAttrs(values.length)}/>`;

const path = (ds, stroke, width) =>
  `<path d="${ds[0]}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${animate("d", ds)}</path>`;

const circle = (centers, r, fill) =>
  `<circle cx="${centers[0][0]}" cy="${centers[0][1]}" r="${r}" fill="${fill}">${animate("cx", centers.map((c) => c[0]))}${animate("cy", centers.map((c) => c[1]))}</circle>`;

const moving = (points, inner) => {
  const values = points.map(fmt);
  const anim = values.every((v) => v === values[0])
    ? ""
    : `<animateTransform attributeName="transform" type="translate" values="${[...values, values[0]].join(";")}" ${timingAttrs(values.length)}/>`;
  return `<g transform="translate(${values[0]})">${inner}${anim}</g>`;
};

const EQUIP_SHAPES = {
  db: `<circle r="6.5" fill="#55627d"/><circle r="2.6" fill="#c3cde0"/>`,
  kb: `<circle r="4.5" fill="none" stroke="#3d4657" stroke-width="2.6"/><circle cy="9" r="7.5" fill="#3d4657"/><circle cx="-2.6" cy="7" r="1.8" fill="#8f99ad"/>`,
};

const equipLayer = (item) => {
  if (item.layer) return item.layer;
  const ref = JSON.stringify(item.at);
  return /2"/.test(ref) && !/1"/.test(ref) ? "mid" : "front";
};

const renderEquip = (item, poses) => {
  const [dx, dy] = item.offset || [0, 0];
  const points = poses.map((pose) => {
    const [x, y] = point(pose, item.at);
    return [x + dx, y + dy];
  });
  return moving(points, EQUIP_SHAPES[item.type]);
};

const renderProp = (prop) => {
  if (prop.type === "wall")
    return `<rect x="${prop.x}" y="12" width="8" height="132" rx="3" fill="#d4efdd" stroke="#acd9bc" stroke-width="1.5"/>`;
  if (prop.type === "mat")
    return `<rect x="${prop.x}" y="140" width="${prop.w}" height="5" rx="2.5" fill="#9fdcb8"/>`;
  return "";
};

const decorations = (id, color) => {
  const rand = mulberry32(hashString(id));
  const spots = [];
  for (let i = 0; i < 5; i++) {
    const x = 16 + rand() * 168;
    const y = 12 + rand() * 60;
    const r = 2 + rand() * 4;
    const c = i % 2 ? mix(color, "#ffffff", 0.45) : mix("#8fd6a8", "#ffffff", 0.3);
    spots.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${c}"/>`);
  }
  return spots.join("");
};

const figureSVG = (ex, label = ex.name) => {
  const poses = ex.poses;
  const color = GROUPS[ex.group].color;
  const legs = mix(color, "#2b2140", 0.3);
  const legsFar = mix(color, "#2b2140", 0.45);
  const each = (fn) => poses.map(fn);
  const leg = (i) => each((pose) => `M${fmt(pose.p)}L${fmt(pose[`k${i}`])}L${fmt(pose[`f${i}`])}`);
  const shoe = (i) => each((pose) => `M${fmt(pose[`f${i}`])}L${fmt(toe(pose, i))}`);
  const arm = (i) => each((pose) => `M${fmt(pose.n)}L${fmt(pose[`e${i}`])}L${fmt(pose[`w${i}`])}`);
  const torso = each((pose) => `M${fmt(pose.n)}L${fmt(pose.p)}`);
  const equip = ex.equip || [];
  const layer = (name) =>
    equip.filter((e) => equipLayer(e) === name).map((e) => renderEquip(e, poses)).join("");
  const heads = each((pose) => pose.h);
  return `<svg class="fig" viewBox="0 0 200 160" role="img" aria-label="${label}">
    <rect x="2" y="2" width="196" height="156" rx="24" fill="${mix(color, "#ffffff", 0.82)}"/>
    ${decorations(ex.id, color)}
    <line x1="14" y1="145" x2="186" y2="145" stroke="${mix(color, "#ffffff", 0.55)}" stroke-width="3" stroke-linecap="round"/>
    ${(ex.props || []).map(renderProp).join("")}
    ${layer("back")}
    ${path(arm(2), SKIN_FAR, 7.5)}
    ${path(leg(2), legsFar, 12)}
    ${path(shoe(2), SHOE_FAR, 7)}
    ${layer("mid")}
    ${path(torso, color, 18)}
    ${path(leg(1), legs, 12)}
    ${path(shoe(1), SHOE, 7)}
    ${circle(each(bunPoint), 5.5, HAIR)}
    ${circle(heads, 10, HAIR)}
    ${circle(heads, 8.6, SKIN)}
    ${path(arm(1), SKIN, 7.5)}
    ${layer("front")}
  </svg>`;
};

const escapeHtml = (s) =>
  s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const app = document.getElementById("app");

const todayIndex = (focus, dur) => {
  const now = new Date();
  const day = Math.floor(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000
  );
  return ((day + (hashString(focus + dur) % PLAN_COUNT)) % PLAN_COUNT) + 1;
};

const storageKey = (focus, dur, n) => `iris-workout:v3:${focus}:${dur}:${n}`;

const readDone = (key) => {
  try {
    return new Set(JSON.parse(localStorage.getItem(key) || "[]"));
  } catch {
    return new Set();
  }
};

const writeDone = (key, done) => {
  try {
    localStorage.setItem(key, JSON.stringify([...done]));
  } catch {}
};

const pauseIfReducedMotion = () => {
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  app.querySelectorAll("svg.fig").forEach((svg) => {
    svg.pauseAnimations?.();
    svg.setCurrentTime?.(0);
  });
};

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "อรุณสวัสดิ์ ไอริส";
  if (h < 18) return "สวัสดีตอนบ่าย ไอริส";
  return "สวัสดีตอนเย็น ไอริส";
};

const SPLIT_LABELS = { legs: "ขา", rest: "อื่นๆ", core: "หน้าท้อง" };

const splitBar = (split) =>
  `<div class="split" aria-label="${split.map(([k, pct]) => `${SPLIT_LABELS[k]} ${pct}%`).join(" ")}">
    ${split
      .map(
        ([k, pct]) =>
          `<span class="split-${k}" style="width:${pct}%">${pct >= 30 ? `${SPLIT_LABELS[k]} ${pct}%` : ""}</span>`
      )
      .join("")}
  </div>`;

const renderHome = () => {
  app.innerHTML = `
    <header class="hero">
      <p class="eyebrow">${greeting()} 🌿</p>
      <h1>วันนี้จะเล่นอะไรดี?</h1>
      <p class="lede">เวท ${STRENGTH_SIZE} ท่า แล้วปิดท้ายด้วยคาร์ดิโอ ${CARDIO_SIZE} ท่า จัดสัดส่วนเองหรือเลือกแบบสำเร็จรูปก็ได้</p>
    </header>
    <a class="choice choice-wide" href="#/custom">
      <div class="choice-art">${figureSVG(byId["kb-halo"], "จัดสัดส่วนเอง")}</div>
      <div class="choice-body">
        <h2>จัดสัดส่วนเอง</h2>
        <p class="choice-sub">${BUCKETS.map((b) => b.label).join(" · ")}</p>
        <div class="split">${BUCKETS.map((b) => `<span style="width:20%;background:${b.color}"></span>`).join("")}</div>
        <p class="choice-blurb">เลื่อนแถบเลือกเองว่าอยากเล่นส่วนไหนมากน้อยแค่ไหน วันที่ขาล้าก็เลื่อนขาเป็น 0 ได้เลย ความหนักยังเท่าเดิม</p>
      </div>
    </a>
    <h2 class="section-title">แบบสำเร็จรูป · เล่นทั้งตัว เน้นขา</h2>
    <section class="choices">
      ${Object.entries(FOCUS)
        .map(
          ([id, f]) => `
        <a class="choice" href="#/${id}">
          <div class="choice-art">${figureSVG(byId[f.hero], f.title)}</div>
          <div class="choice-body">
            <h2>${f.title}</h2>
            <p class="choice-sub">${f.sub}</p>
            ${splitBar(f.split)}
            <p class="choice-blurb">${f.blurb} + คาร์ดิโอ ${CARDIO_SIZE} ท่า</p>
          </div>
        </a>`
        )
        .join("")}
    </section>`;
  pauseIfReducedMotion();
};

const renderDuration = (focus) => {
  const f = FOCUS[focus];
  app.innerHTML = `
    <nav class="crumbs"><a href="#/">← กลับ</a><span class="pill">${f.title}</span></nav>
    <header class="hero">
      <p class="eyebrow">ขั้นที่ 2 จาก 2</p>
      <h1>วันนี้มีเวลาเท่าไหร่?</h1>
    </header>
    <section class="choices">
      ${Object.entries(DURATIONS)
        .map(
          ([id, d]) => `
        <a class="choice" href="#/${focus}/${id}">
          <div class="choice-art">${figureSVG(byId[d.hero], d.title)}</div>
          <div class="choice-body">
            <h2>${d.title}</h2>
            <p class="choice-blurb">${d.blurb}</p>
          </div>
        </a>`
        )
        .join("")}
    </section>`;
  pauseIfReducedMotion();
};

const rxCells = (ex, rx) => {
  if (rx.cardio && ex.kind === "interval")
    return [["เวลา", `${rx.time} นาที`], ["เล่น", ex.on], ["พัก", ex.off]];
  if (rx.cardio) return [["เวลา", `${rx.time} นาที`], ["ความหนัก", ex.effort]];
  return [
    ["เซ็ต", rx.sets],
    [rx.timed ? "เวลา" : "ครั้ง", rx.reps],
    ["พัก", `${rx.rest} วินาที`],
  ];
};

// ---------- Timer ----------

const numbersIn = (s) => (String(s).match(/\d+/g) || []).map(Number);
const fmtClock = (sec) => {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

const setsKey = (key) => `${key}:sets`;
const readSets = (key) => {
  try {
    return JSON.parse(localStorage.getItem(setsKey(key))) || {};
  } catch {
    return {};
  }
};
const writeSets = (key, sets) => {
  try {
    localStorage.setItem(setsKey(key), JSON.stringify(sets));
  } catch {}
};

const PREP_SECONDS = 5;
const prepPhase = () => ({ label: "เตรียมตัว", kind: "prep", secs: PREP_SECONDS });

const perSide = (rx) => rx.reps.includes("ข้างละ");
const workSeconds = (rx) => Math.max(...numbersIn(rx.reps));

const strengthWork = (rx) => {
  const secs = workSeconds(rx);
  if (!perSide(rx)) return [{ label: "เล่น", kind: "work", secs }];
  return [
    { label: "ข้างแรก", kind: "work", secs },
    { label: "สลับข้าง", kind: "prep", secs: 5 },
    { label: "ข้างที่สอง", kind: "work", secs },
  ];
};

const cardioMoves = (ex) => {
  if (ex.name.includes(" + ")) return ex.name.split(" + ");
  const arrows = ex.cue.split("→").map((s) => s.trim().split(" ท่าละ")[0]);
  return arrows.length > 1 ? arrows : null;
};

const cardioPhases = (ex, rx) => {
  const total = rx.time * 60;
  if (ex.kind !== "interval") return [{ label: ex.effort || "คาร์ดิโอ", kind: "work", secs: total }];
  const off = Math.max(...numbersIn(ex.off));
  const onParts = numbersIn(ex.on);
  const moves = cardioMoves(ex);
  let on;
  if (ex.on.includes("/ท่า")) {
    on = (moves || ["ท่าที่ 1", "ท่าที่ 2"]).map((m) => ({ label: m, kind: "work", secs: onParts[0] }));
  } else if (onParts.length > 1) {
    on = onParts.map((secs, i) => ({ label: moves?.[i] || `ท่าที่ ${i + 1}`, kind: "work", secs }));
  } else {
    on = [{ label: "เล่น", kind: "work", secs: onParts[0] }];
  }
  const roundSecs = on.reduce((s, p) => s + p.secs, 0) + off;
  const rounds = Math.max(1, Math.round(total / roundSecs));
  const phases = [];
  for (let r = 1; r <= rounds; r++) {
    on.forEach((p) => phases.push({ ...p, round: r, rounds }));
    if (r < rounds) phases.push({ label: "พัก", kind: "rest", secs: off, round: r, rounds });
  }
  return phases;
};

let audioCtx = null;
const unlockAudio = () => {
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    audioCtx.resume?.();
  } catch {}
};
const beep = (freq, dur) => {
  if (!audioCtx) return;
  try {
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.45, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  } catch {}
};
const buzz = (pattern) => {
  try {
    navigator.vibrate?.(pattern);
  } catch {}
};

let wakeLock = null;
const holdScreen = async () => {
  try {
    wakeLock = (await navigator.wakeLock?.request("screen")) || null;
  } catch {}
};
const releaseScreen = () => {
  try {
    wakeLock?.release?.();
  } catch {}
  wakeLock = null;
};

const T = { active: false, phases: [], i: 0, endAt: 0, left: 0, total: 0, paused: false, title: "", hash: "", exId: null, interval: 0, lastBeep: null, hideTimer: 0 };
let dock = null;

const ensureDock = () => {
  if (dock) return dock;
  dock = document.createElement("section");
  dock.className = "timer-dock";
  dock.hidden = true;
  dock.setAttribute("aria-live", "polite");
  dock.innerHTML = `
    <div class="timer-head"><span data-t-title></span><span class="timer-round" data-t-round></span></div>
    <div class="timer-main"><span class="timer-phase" data-t-phase></span><span class="timer-clock" data-t-clock>0:00</span></div>
    <div class="timer-bar"><span data-t-bar></span></div>
    <p class="timer-next" data-t-next></p>
    <div class="timer-actions">
      <button type="button" data-t="minus" aria-label="ลด 10 วินาที">−10</button>
      <button type="button" data-t="pause" class="timer-main-btn" aria-label="หยุดชั่วคราว">⏸</button>
      <button type="button" data-t="plus" aria-label="เพิ่ม 10 วินาที">+10</button>
      <button type="button" data-t="skip">ข้าม ⏭</button>
      <button type="button" data-t="stop" aria-label="ปิดตัวจับเวลา">✕</button>
    </div>`;
  document.body.appendChild(dock);
  dock.addEventListener("click", (e) => {
    const action = e.target.closest("[data-t]")?.dataset.t;
    if (!action || !T.active) return action === "stop" && stopTimer();
    if (action === "pause") togglePause();
    if (action === "plus") nudge(10);
    if (action === "minus") nudge(-10);
    if (action === "skip") advance();
    if (action === "stop") stopTimer();
  });
  return dock;
};

const timeLeft = () => (T.paused ? T.left : (T.endAt - Date.now()) / 1000);

const markActiveCard = () => {
  document.querySelectorAll(".ex.is-timing").forEach((el) => el.classList.remove("is-timing"));
  if (!T.active || location.hash !== T.hash) return;
  app.querySelector(`.ex[data-id="${T.exId}"]`)?.classList.add("is-timing");
};

const drawDock = () => {
  const p = T.phases[T.i];
  const left = timeLeft();
  const next = T.phases[T.i + 1];
  dock.dataset.kind = p.kind;
  dock.querySelector("[data-t-title]").textContent = T.title;
  dock.querySelector("[data-t-round]").textContent = p.rounds ? `รอบ ${p.round}/${p.rounds}` : "";
  dock.querySelector("[data-t-phase]").textContent = T.paused ? `${p.label} · หยุดอยู่` : p.label;
  dock.querySelector("[data-t-clock]").textContent = fmtClock(left);
  dock.querySelector("[data-t-bar]").style.width = `${Math.max(0, Math.min(1, left / T.total)) * 100}%`;
  dock.querySelector("[data-t-next]").textContent = next ? `ต่อไป: ${next.label} ${fmtClock(next.secs)}` : p.kind === "rest"
      ? "หายใจลึกๆ พักเสร็จไปต่อเลย 🌿"
      : "อันสุดท้ายแล้ว สู้ๆ 💪";
  const pauseBtn = dock.querySelector('[data-t="pause"]');
  pauseBtn.textContent = T.paused ? "▶" : "⏸";
  pauseBtn.setAttribute("aria-label", T.paused ? "เล่นต่อ" : "หยุดชั่วคราว");
  markActiveCard();
};

const beginPhase = () => {
  const p = T.phases[T.i];
  T.total = p.secs;
  T.left = p.secs;
  T.endAt = Date.now() + p.secs * 1000;
  T.lastBeep = null;
};

const tick = () => {
  if (!T.active) return;
  const left = timeLeft();
  if (!T.paused) {
    const whole = Math.ceil(left);
    if (whole >= 1 && whole <= 3 && T.lastBeep !== whole) {
      T.lastBeep = whole;
      beep(660, 0.12);
    }
    if (left <= 0) return advance();
  }
  drawDock();
};

const advance = () => {
  if (!T.active) return;
  const ended = T.phases[T.i];
  T.i++;
  ended.onEnd?.();
  if (T.i >= T.phases.length) return finishTimer();
  const p = T.phases[T.i];
  beep(p.kind === "work" ? 990 : 520, 0.35);
  buzz(200);
  T.paused = false;
  beginPhase();
  tick();
};

const togglePause = () => {
  if (T.paused) {
    T.endAt = Date.now() + T.left * 1000;
    T.paused = false;
  } else {
    T.left = timeLeft();
    T.paused = true;
  }
  drawDock();
};

const nudge = (secs) => {
  const left = Math.max(1, timeLeft() + secs);
  if (T.paused) T.left = left;
  else T.endAt = Date.now() + left * 1000;
  T.total = Math.max(T.total, left);
  T.lastBeep = null;
  drawDock();
};

const finishTimer = () => {
  clearInterval(T.interval);
  T.active = false;
  beep(880, 0.6);
  buzz([300, 120, 300]);
  releaseScreen();
  dock.dataset.kind = "done";
  dock.querySelector("[data-t-phase]").textContent = "เสร็จแล้ว 🎉";
  dock.querySelector("[data-t-clock]").textContent = "0:00";
  dock.querySelector("[data-t-bar]").style.width = "0%";
  dock.querySelector("[data-t-next]").textContent = "";
  markActiveCard();
  T.hideTimer = setTimeout(() => stopTimer(), 2500);
};

const stopTimer = () => {
  clearInterval(T.interval);
  clearTimeout(T.hideTimer);
  T.active = false;
  releaseScreen();
  if (dock) dock.hidden = true;
  document.body.classList.remove("has-timer");
  markActiveCard();
};

const startTimer = ({ title, exId, phases }) => {
  stopTimer();
  unlockAudio();
  ensureDock();
  Object.assign(T, { active: true, phases, i: 0, paused: false, title, exId, hash: location.hash });
  beginPhase();
  dock.hidden = false;
  document.body.classList.add("has-timer");
  holdScreen();
  T.interval = setInterval(tick, 200);
  beep(520, 0.2);
  tick();
};

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && T.active) {
    holdScreen();
    tick();
  }
});

const timerControls = (ex, rx, setsDone) => {
  if (rx.cardio)
    return `<button class="timer-btn" type="button" data-cardio="${ex.id}">⏱ เริ่มจับเวลา ${rx.time} นาที</button>`;
  const count = Math.min(setsDone, rx.sets);
  const dots = Array.from(
    { length: rx.sets },
    (_, k) =>
      `<button type="button" class="set-dot ${k < count ? "on" : ""}" data-dot="${ex.id}" data-k="${k}" aria-label="เซ็ต ${k + 1}" aria-pressed="${k < count}"></button>`
  ).join("");
  const n = count + 1;
  const work = `${perSide(rx) ? "ข้างละ " : ""}${workSeconds(rx)} วิ`;
  const btn =
    count >= rx.sets
      ? ""
      : rx.timed
        ? `<button class="timer-btn" type="button" data-set="${ex.id}">▶ เริ่มเซ็ต ${n} · ${work}</button>`
        : `<button class="timer-btn" type="button" data-set="${ex.id}">✓ จบเซ็ต ${n} · พัก ${rx.rest} วิ</button>`;
  return `
    <div class="sets"><span class="sets-label">เซ็ต ${count}/${rx.sets}</span><span class="set-dots">${dots}</span></div>
    ${btn}`;
};

const bindTimers = (root, key, plan, timing, rerender) => {
  const hash = location.hash;
  const refresh = () => {
    if (location.hash !== hash) return;
    const y = window.scrollY;
    rerender();
    window.scrollTo(0, y);
  };
  const at = (id) => plan.findIndex((e) => e.id === id);
  const markDone = (id) => {
    const done = readDone(key);
    done.add(id);
    writeDone(key, done);
  };

  root.querySelectorAll("[data-dot]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const id = btn.dataset.dot;
      const k = Number(btn.dataset.k);
      const sets = readSets(key);
      sets[id] = (sets[id] || 0) === k + 1 ? k : k + 1;
      writeSets(key, sets);
      refresh();
    })
  );

  root.querySelectorAll("[data-set]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const id = btn.dataset.set;
      const i = at(id);
      const ex = plan[i];
      const rx = timing.rx[i];
      const n = (readSets(key)[id] || 0) + 1;
      const last = n >= rx.sets;
      const finishSet = () => {
        const sets = readSets(key);
        sets[id] = Math.max(sets[id] || 0, n);
        writeSets(key, sets);
        if (last) markDone(id);
        refresh();
      };
      const rest = { label: last ? "พักก่อนท่าถัดไป" : "พัก", kind: "rest", secs: rx.rest };
      const title = `${ex.name} · เซ็ต ${n}/${rx.sets}`;
      if (rx.timed) {
        const work = strengthWork(rx);
        work[work.length - 1].onEnd = finishSet;
        startTimer({ title, exId: id, phases: [prepPhase(), ...work, rest] });
      } else {
        finishSet();
        startTimer({ title, exId: id, phases: [rest] });
      }
    })
  );

  root.querySelectorAll("[data-cardio]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const id = btn.dataset.cardio;
      const i = at(id);
      const phases = cardioPhases(plan[i], timing.rx[i]);
      phases[phases.length - 1].onEnd = () => {
        markDone(id);
        refresh();
      };
      startTimer({ title: plan[i].name, exId: id, phases: [prepPhase(), ...phases] });
    })
  );

  markActiveCard();
};

const exerciseCard = (ex, i, rx, done, setsDone = 0) => {
  const group = GROUPS[ex.group];
  return `
    <article class="ex ${done ? "is-done" : ""}" style="--c:${group.color};--c-soft:${mix(group.color, "#ffffff", 0.82)}" data-id="${ex.id}">
      <div class="ex-art">${figureSVG(ex)}</div>
      <div class="ex-body">
        <div class="ex-top">
          <span class="num">${i + 1}</span>
          <span class="tag">${group.label}</span>
          ${LEG_GROUP_CATS.has(ex.cat) ? `<span class="tag tag-legs">ขา</span>` : ""}
        </div>
        <h3>${escapeHtml(ex.name)}</h3>
        ${ex.muscles ? `<p class="muscles">${escapeHtml(ex.muscles)}</p>` : ""}
        <dl class="rx">
          ${rxCells(ex, rx)
            .map(([label, value]) => `<div><dt>${label}</dt><dd>${escapeHtml(String(value))}</dd></div>`)
            .join("")}
        </dl>
        <p class="cue">${escapeHtml(ex.cue)}</p>
        ${timerControls(ex, rx, setsDone)}
        <button class="done-btn" type="button" data-toggle="${ex.id}" aria-pressed="${done}">
          ${done ? "✓ เสร็จแล้ว" : "กดเมื่อทำเสร็จ"}
        </button>
      </div>
    </article>`;
};

const planBody = (plan, timing, done, legFree, key) => {
  const doneCount = plan.filter((e) => done.has(e.id)).length;
  const sets = readSets(key);
  const cardioMinutes = timing.rx.filter((r) => r.cardio).reduce((s, r) => s + r.time, 0);
  const cards = (from, to) =>
    plan
      .slice(from, to)
      .map((ex, i) => exerciseCard(ex, from + i, timing.rx[from + i], done.has(ex.id), sets[ex.id] || 0))
      .join("");
  return `
    <div class="progress" aria-live="polite">
      <div class="progress-bar"><span style="width:${(doneCount / PLAN_SIZE) * 100}%"></span></div>
      <p>${doneCount === PLAN_SIZE ? `ครบ ${PLAN_SIZE} ท่าแล้ว! เก่งมากเลย ไอริส 💚🎉` : `ทำแล้ว ${doneCount} จาก ${PLAN_SIZE}`}</p>
    </div>

    <details class="block" open>
      <summary><span>🔥 วอร์มอัพ</span><span class="muted">${timing.warm} นาที</span></summary>
      <ul>${(legFree ? WARMUP_UPPER : WARMUP).map((w) => `<li>${w}</li>`).join("")}</ul>
    </details>

    <h2 class="section-title">💪 เวท ${STRENGTH_SIZE} ท่า</h2>
    <section class="plan">${cards(0, STRENGTH_SIZE)}</section>

    <h2 class="section-title">${legFree ? "🥊 คาร์ดิโอแบบไม่ใช้ขา" : "🏃‍♀️ คาร์ดิโอปิดท้าย"} ${CARDIO_SIZE} ท่า <span class="muted">· ${cardioMinutes} นาที</span></h2>
    <section class="plan">${cards(STRENGTH_SIZE, PLAN_SIZE)}</section>

    <details class="block">
      <summary><span>🧘 คูลดาวน์</span><span class="muted">${timing.cool} นาที</span></summary>
      <ul>${(legFree ? COOLDOWN_UPPER : COOLDOWN).map((w) => `<li>${w}</li>`).join("")}</ul>
    </details>`;
};

const bindToggles = (root, key, done, rerender) =>
  root.querySelectorAll("[data-toggle]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const id = btn.dataset.toggle;
      done.has(id) ? done.delete(id) : done.add(id);
      writeDone(key, done);
      const y = window.scrollY;
      rerender();
      window.scrollTo(0, y);
    })
  );

const meter = (plan) =>
  `<div class="meter">${plan
    .map((e) => `<span style="background:${GROUPS[e.group].color}" title="${escapeHtml(e.name)}"></span>`)
    .join("")}</div>`;

const renderPlan = (focus, dur, n) => {
  const plans = plansFor(focus, dur);
  const plan = plans[n - 1];
  const f = FOCUS[focus];
  const d = DURATIONS[dur];
  const timing = sessionTiming(plan, dur);
  const key = storageKey(focus, dur, n);
  const done = readDone(key);
  const legCount = plan.slice(0, STRENGTH_SIZE).filter((e) => LEG_GROUP_CATS.has(e.cat)).length;
  const today = todayIndex(focus, dur);
  const prev = n === 1 ? plans.length : n - 1;
  const next = n === plans.length ? 1 : n + 1;

  app.innerHTML = `
    <nav class="crumbs">
      <a href="#/">← เริ่มใหม่</a>
      <a class="pill pill-link" href="#/">${f.title}</a>
      <a class="pill pill-link" href="#/${focus}">${d.title}</a>
    </nav>
    <header class="hero hero-plan">
      <p class="eyebrow">${n === today ? "แผนของวันนี้" : `แผนที่ ${n}`} · ประมาณ ${timing.total} นาที</p>
      <h1>${PLAN_SIZE} ท่าของวันนี้</h1>
      ${meter(plan)}
      <p class="lede">ขา ${legCount} ท่า · ช่วงบนและแกนกลางลำตัว ${STRENGTH_SIZE - legCount} ท่า · คาร์ดิโอ ${CARDIO_SIZE} ท่า</p>
      <div class="switcher">
        <a class="btn btn-ghost" href="#/${focus}/${dur}/${prev}" aria-label="แผนก่อนหน้า">‹</a>
        <span class="switcher-label">แผนที่ <b>${n}</b> จาก ${plans.length}</span>
        <a class="btn btn-ghost" href="#/${focus}/${dur}/${next}" aria-label="แผนถัดไป">›</a>
        <button class="btn" type="button" data-shuffle>🔀 สุ่มแผน</button>
        ${n !== today ? `<a class="btn btn-ghost" href="#/${focus}/${dur}/${today}">กลับไปแผนของวันนี้</a>` : ""}
      </div>
    </header>
    ${planBody(plan, timing, done, false, key)}
    <p class="foot">มีแผนใหม่ให้ทุกวัน กดลูกศรหรือปุ่มสุ่มแผนเพื่อดูอีก ${plans.length - 1} แผน</p>`;

  bindToggles(app, key, done, () => renderPlan(focus, dur, n));
  bindTimers(app, key, plan, timing, () => renderPlan(focus, dur, n));
  app.querySelector("[data-shuffle]").addEventListener("click", () => {
    let pick = n;
    while (pick === n) pick = 1 + Math.floor(Math.random() * plans.length);
    location.hash = `#/${focus}/${dur}/${pick}`;
  });
  pauseIfReducedMotion();
};

const CUSTOM_STATE_KEY = "iris-workout:custom";

const readCustomState = () => {
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_STATE_KEY)) || {};
  } catch {
    return {};
  }
};

const parseMix = (text) => {
  const values = String(text || "").split("-").map(Number);
  const valid =
    values.length === BUCKETS.length && values.every((v) => Number.isInteger(v) && v >= 0 && v <= 100);
  return valid ? values : null;
};

const newSeed = () => 1 + Math.floor(Math.random() * 99999);

const renderCustom = (durArg, mixArg, seedArg, toolArg) => {
  const saved = readCustomState();
  const state = {
    tool: TOOLS[toolArg] ? toolArg : TOOLS[saved.tool] ? saved.tool : "both",
    dur: DURATIONS[durArg] ? durArg : DURATIONS[saved.dur] ? saved.dur : "1h",
    mix: parseMix(mixArg) || parseMix(saved.mix) || [...DEFAULT_MIX],
    seed: Number(seedArg) > 0 ? Math.floor(Number(seedArg)) : newSeed(),
  };

  app.innerHTML = `
    <nav class="crumbs"><a href="#/">← กลับ</a><span class="pill">จัดสัดส่วนเอง</span></nav>
    <header class="hero">
      <p class="eyebrow">จัดสัดส่วนเอง</p>
      <h1>อยากเล่นส่วนไหนเท่าไหร่?</h1>
      <p class="lede">เลื่อนแถบแล้วจะได้เวท ${STRENGTH_SIZE} ท่าตามสัดส่วนนั้น ปิดท้ายด้วยคาร์ดิโอ ${CARDIO_SIZE} ท่า</p>
    </header>
    <section class="mixer">
      ${BUCKETS.map(
        (b, i) => `
        <div class="slider-row" style="--c:${b.color}">
          <label for="mix-${b.id}">${b.label}</label>
          <input id="mix-${b.id}" type="range" min="0" max="100" step="5" value="${state.mix[i]}" data-mix="${i}">
          <output for="mix-${b.id}" data-out="${i}"></output>
        </div>`
      ).join("")}
      <div class="mix-bar" data-mixbar></div>
      <div class="tool-row">
        <span class="tool-label">อุปกรณ์</span>
        <div class="seg" role="group" aria-label="อุปกรณ์">
          ${Object.entries(TOOLS)
            .map(
              ([id, t]) =>
                `<button type="button" class="seg-btn" data-tool="${id}" aria-pressed="${id === state.tool}">${t.label}</button>`
            )
            .join("")}
        </div>
      </div>
      <div class="mix-actions">
        <div class="seg" role="group" aria-label="เวลา">
          ${Object.entries(DURATIONS)
            .map(
              ([id, d]) =>
                `<button type="button" class="seg-btn" data-dur="${id}" aria-pressed="${id === state.dur}">${d.title}</button>`
            )
            .join("")}
        </div>
        <button class="btn btn-big" type="button" data-roll>🎲 สุ่มท่าใหม่</button>
      </div>
      <p class="mix-note" data-note></p>
    </section>
    <div data-plan></div>`;

  const inputs = [...app.querySelectorAll("[data-mix]")];
  const planRoot = app.querySelector("[data-plan]");

  const updateMixUI = () => {
    const total = state.mix.reduce((s, w) => s + w, 0);
    const counts = allocate(state.mix);
    inputs.forEach((input, i) => {
      input.style.setProperty("--v", `${state.mix[i]}%`);
      const pct = total ? Math.round((state.mix[i] / total) * 100) : 0;
      app.querySelector(`[data-out="${i}"]`).innerHTML = `${pct}% · <b>${counts[i]} ท่า</b>`;
    });
    app.querySelector("[data-mixbar]").innerHTML = BUCKETS.map((b, i) =>
      counts[i]
        ? `<span style="width:${(counts[i] / STRENGTH_SIZE) * 100}%;background:${b.color}">${counts[i]}</span>`
        : ""
    ).join("");
    app.querySelector("[data-note]").textContent = !total
      ? "เลื่อนอย่างน้อยหนึ่งแถบ แล้วท่าจะขึ้นมาด้านล่าง"
      : counts[0] === 0
        ? "ไม่มีท่าขา คาร์ดิโอจะเป็นแบบไม่ใช้ขาทั้งหมด จำนวนเซ็ตและเวลาเท่าเดิม"
        : "";
  };

  const renderCustomPlan = () => {
    if (!state.mix.some((w) => w > 0)) {
      planRoot.innerHTML = "";
      return;
    }
    const { plan, legFree } = buildCustom(state.mix, state.seed, state.tool);
    const timing = sessionTiming(plan, state.dur);
    const toolKey = state.tool === "both" ? "" : `-${state.tool}`;
    const key = storageKey("custom", state.dur, `${state.mix.join("-")}-${state.seed}${toolKey}`);
    const done = readDone(key);
    const actual = BUCKETS.map((_, i) => plan.slice(0, STRENGTH_SIZE).filter((e) => bucketIndex(e) === i).length);
    planRoot.innerHTML = `
      <header class="hero hero-plan">
        <p class="eyebrow">${DURATIONS[state.dur].title} · ประมาณ ${timing.total} นาที · ${state.tool === "both" ? "ดัมเบล + เคตเทิลเบล" : `${TOOLS[state.tool].label}อย่างเดียว`}</p>
        <h2 class="plan-title">${PLAN_SIZE} ท่าของวันนี้</h2>
        ${meter(plan)}
        <p class="lede">${[...BUCKETS.map((b, i) => (actual[i] ? `${b.label} ${actual[i]}` : "")), `คาร์ดิโอ ${CARDIO_SIZE}`]
          .filter(Boolean)
          .map((t) => `<span class="nowrap">${t}</span>`)
          .join(" · ")}</p>
      </header>
      ${planBody(plan, timing, done, legFree, key)}
      <p class="foot">ไม่ชอบท่าไหน กด 🎲 สุ่มท่าใหม่ได้เลย</p>`;
    bindToggles(planRoot, key, done, renderCustomPlan);
    bindTimers(planRoot, key, plan, timing, renderCustomPlan);
    pauseIfReducedMotion();
  };

  const commit = () => {
    const mix = state.mix.join("-");
    try {
      localStorage.setItem(CUSTOM_STATE_KEY, JSON.stringify({ dur: state.dur, mix, tool: state.tool }));
    } catch {}
    history.replaceState(null, "", `#/custom/${state.dur}/${mix}/${state.seed}/${state.tool}`);
    renderCustomPlan();
  };

  inputs.forEach((input, i) => {
    input.addEventListener("input", () => {
      state.mix[i] = Number(input.value);
      updateMixUI();
    });
    input.addEventListener("change", commit);
  });
  app.querySelectorAll("[data-dur]").forEach((btn) =>
    btn.addEventListener("click", () => {
      state.dur = btn.dataset.dur;
      app.querySelectorAll("[data-dur]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      commit();
    })
  );
  app.querySelectorAll("[data-tool]").forEach((btn) =>
    btn.addEventListener("click", () => {
      state.tool = btn.dataset.tool;
      app.querySelectorAll("[data-tool]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      commit();
    })
  );
  app.querySelector("[data-roll]").addEventListener("click", () => {
    state.seed = newSeed();
    commit();
  });

  updateMixUI();
  commit();
  pauseIfReducedMotion();
};

const route = () => {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const [focus, dur, num, seed, tool] = parts;
  if (focus === "custom") return renderCustom(dur, num, seed, tool);
  if (!focus || !FOCUS[focus]) return renderHome();
  if (!dur || !DURATIONS[dur]) return renderDuration(focus);
  const n = Number(num);
  if (!Number.isInteger(n) || n < 1 || n > PLAN_COUNT) {
    location.replace(`#/${focus}/${dur}/${todayIndex(focus, dur)}`);
    return;
  }
  renderPlan(focus, dur, n);
};

let lastView = "";
window.addEventListener("hashchange", () => {
  const view = location.hash.split("/").slice(0, 3).join("/");
  route();
  if (view !== lastView) window.scrollTo({ top: 0 });
  lastView = view;
});
route();

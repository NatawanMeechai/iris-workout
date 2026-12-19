import { EXERCISES, CARDIO, GROUPS, WARMUP, COOLDOWN } from "./data.js";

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

const pickFrom = (cats, rand, used) => {
  const pool = cats.flatMap((c) => byCat[c]).filter((e) => !used.has(e.id));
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

const pickCardio = (rand, strength) => {
  const taken = new Set(strength.map((e) => e.id));
  const intervals = CARDIO.filter((c) => c.kind === "interval" && !taken.has(c.twin));
  const steady = CARDIO.filter((c) => c.kind === "steady");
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
  "1h": { setsCompound: 3, setsOther: 2, restCompound: 30, restOther: 20, transition: 0.25, warm: 5, cool: 5 },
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
  const steady = rx[plan.findIndex((e) => e.kind === "steady")];
  const others = rx.filter((r) => r !== steady).reduce((s, r) => s + r.minutes, 0);
  steady.time = Math.min(20, Math.max(5, Math.round(DURATIONS[dur].minutes - others - warm - cool - 0.5)));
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

const storageKey = (focus, dur, n) => `iris-workout:v2:${focus}:${dur}:${n}`;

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
      <p class="lede">ทุกแบบเล่นทั้งตัว มีเวท ${STRENGTH_SIZE} ท่า แล้วปิดท้ายด้วยคาร์ดิโอ ${CARDIO_SIZE} ท่า</p>
    </header>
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

const exerciseCard = (ex, i, rx, done) => {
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
        <button class="done-btn" type="button" data-toggle="${ex.id}" aria-pressed="${done}">
          ${done ? "✓ เสร็จแล้ว" : "กดเมื่อทำเสร็จ"}
        </button>
      </div>
    </article>`;
};

const renderPlan = (focus, dur, n) => {
  const plans = plansFor(focus, dur);
  const plan = plans[n - 1];
  const f = FOCUS[focus];
  const d = DURATIONS[dur];
  const timing = sessionTiming(plan, dur);
  const key = storageKey(focus, dur, n);
  const done = readDone(key);
  const strength = plan.slice(0, STRENGTH_SIZE);
  const legCount = strength.filter((e) => LEG_GROUP_CATS.has(e.cat)).length;
  const cardioMinutes = timing.rx.filter((r) => r.cardio).reduce((s, r) => s + r.time, 0);
  const today = todayIndex(focus, dur);
  const prev = n === 1 ? plans.length : n - 1;
  const next = n === plans.length ? 1 : n + 1;
  const doneCount = plan.filter((e) => done.has(e.id)).length;
  const cards = (from, to) =>
    plan
      .slice(from, to)
      .map((ex, i) => exerciseCard(ex, from + i, timing.rx[from + i], done.has(ex.id)))
      .join("");

  app.innerHTML = `
    <nav class="crumbs">
      <a href="#/">← เริ่มใหม่</a>
      <a class="pill pill-link" href="#/">${f.title}</a>
      <a class="pill pill-link" href="#/${focus}">${d.title}</a>
    </nav>
    <header class="hero hero-plan">
      <p class="eyebrow">${n === today ? "แผนของวันนี้" : `แผนที่ ${n}`} · ประมาณ ${timing.total} นาที</p>
      <h1>${PLAN_SIZE} ท่าของวันนี้</h1>
      <div class="meter" aria-label="ท่าขา ${legCount} ท่า ท่าอื่น ${STRENGTH_SIZE - legCount} ท่า คาร์ดิโอ ${CARDIO_SIZE} ท่า">
        ${plan.map((e) => `<span style="background:${GROUPS[e.group].color}" title="${escapeHtml(e.name)}"></span>`).join("")}
      </div>
      <p class="lede">ขา ${legCount} ท่า · ช่วงบนและแกนกลางลำตัว ${STRENGTH_SIZE - legCount} ท่า · คาร์ดิโอ ${CARDIO_SIZE} ท่า</p>
      <div class="switcher">
        <a class="btn btn-ghost" href="#/${focus}/${dur}/${prev}" aria-label="แผนก่อนหน้า">‹</a>
        <span class="switcher-label">แผนที่ <b>${n}</b> จาก ${plans.length}</span>
        <a class="btn btn-ghost" href="#/${focus}/${dur}/${next}" aria-label="แผนถัดไป">›</a>
        <button class="btn" type="button" data-shuffle>🔀 สุ่มแผน</button>
        ${n !== today ? `<a class="btn btn-ghost" href="#/${focus}/${dur}/${today}">กลับไปแผนของวันนี้</a>` : ""}
      </div>
    </header>

    <div class="progress" aria-live="polite">
      <div class="progress-bar"><span style="width:${(doneCount / PLAN_SIZE) * 100}%"></span></div>
      <p>${doneCount === PLAN_SIZE ? `ครบ ${PLAN_SIZE} ท่าแล้ว! เก่งมากเลย ไอริส 💚🎉` : `ทำแล้ว ${doneCount} จาก ${PLAN_SIZE}`}</p>
    </div>

    <details class="block" open>
      <summary><span>🔥 วอร์มอัพ</span><span class="muted">${timing.warm} นาที</span></summary>
      <ul>${WARMUP.map((w) => `<li>${w}</li>`).join("")}</ul>
    </details>

    <h2 class="section-title">💪 เวท ${STRENGTH_SIZE} ท่า</h2>
    <section class="plan">${cards(0, STRENGTH_SIZE)}</section>

    <h2 class="section-title">🏃‍♀️ คาร์ดิโอปิดท้าย ${CARDIO_SIZE} ท่า <span class="muted">· ${cardioMinutes} นาที</span></h2>
    <section class="plan">${cards(STRENGTH_SIZE, PLAN_SIZE)}</section>

    <details class="block">
      <summary><span>🧘 คูลดาวน์</span><span class="muted">${timing.cool} นาที</span></summary>
      <ul>${COOLDOWN.map((w) => `<li>${w}</li>`).join("")}</ul>
    </details>

    <p class="foot">มีแผนใหม่ให้ทุกวัน กดลูกศรหรือปุ่มสุ่มแผนเพื่อดูอีก ${plans.length - 1} แผน</p>`;

  app.querySelectorAll("[data-toggle]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const id = btn.dataset.toggle;
      done.has(id) ? done.delete(id) : done.add(id);
      writeDone(key, done);
      const y = window.scrollY;
      renderPlan(focus, dur, n);
      window.scrollTo(0, y);
    })
  );
  app.querySelector("[data-shuffle]").addEventListener("click", () => {
    let pick = n;
    while (pick === n) pick = 1 + Math.floor(Math.random() * plans.length);
    location.hash = `#/${focus}/${dur}/${pick}`;
  });
  pauseIfReducedMotion();
};

const route = () => {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const [focus, dur, num] = parts;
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

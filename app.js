import { EXERCISES, GROUPS, WARMUP, COOLDOWN } from "./data.js";

const PLAN_COUNT = 120;
const PLAN_SIZE = 7;

const LEG_CAT_ORDER = ["squat", "hinge", "single", "glute", "accessory"];
const LEG_GROUP_CATS = new Set(LEG_CAT_ORDER);

const legSlotsFor = (count, rand) => {
  if (count <= 3) return [["squat"], ["hinge"], ["single", "glute"]];
  if (count === 4) return [["squat"], ["hinge"], ["single"], ["glute", "accessory"]];
  const five = [["squat"], ["hinge"], ["single"], ["glute"], ["accessory"]];
  if (count === 5) return five;
  return [...five, [choice(["squat", "hinge", "single", "glute"], rand)]];
};

const restSlotsFor = (count, rand) => {
  if (count === 1) return [["push", "pull", "core"]];
  if (count === 2) return [[choice(["push", "pull"], rand)], ["core"]];
  if (count === 3) return [["push"], ["pull"], ["core"]];
  return [["push"], ["pull"], [choice(["cardio", "core", "push", "pull"], rand)], ["core"]];
};

const legsBySharePattern = (share) => (index) => {
  const target = (share * PLAN_SIZE) / 100;
  const count = Math.floor((index + 1) * target + 1e-9) - Math.floor(index * target + 1e-9);
  return Math.min(6, Math.max(3, count));
};

const shareProgram = (share) => {
  const legCount = legsBySharePattern(share);
  return (rand, index) => {
    const legs = legCount(index);
    return { legs: legSlotsFor(legs, rand), rest: restSlotsFor(PLAN_SIZE - legs, rand) };
  };
};

const FOCUS = {
  legs90: {
    title: "เน้นขาจัดเต็ม",
    sub: "ทั้งตัว · ขา 90% ส่วนอื่น 10%",
    blurb: "ท่าขา 6 ท่า กับท่าช่วงบนหรือแกนกลางลำตัว 1 ท่า",
    split: [["legs", 90], ["rest", 10]],
    hero: "sumo-squat",
    slots: shareProgram(90),
  },
  glutes: {
    title: "เน้นก้น",
    sub: "ทั้งตัว · ขา 90% เน้นก้นเป็นพิเศษ",
    blurb: "ท่าขา 6 ท่าที่เน้นก้นเป็นหลัก และช่วงบนหรือแกนกลางลำตัว 1 ท่า",
    split: [["legs", 90], ["rest", 10]],
    hero: "hip-thrust",
    slots: () => ({
      legs: [["squat"], ["hinge"], ["single"], ["glute"], ["glute"], ["glute", "accessory"]],
      rest: [["push", "pull", "core"]],
    }),
  },
  legs80: {
    title: "ขาเยอะหน่อย",
    sub: "ทั้งตัว · ขา 80% ส่วนอื่น 20%",
    blurb: "ท่าขา 5–6 ท่า ที่เหลือเป็นช่วงบนและแกนกลางลำตัว",
    split: [["legs", 80], ["rest", 20]],
    hero: "kb-swing",
    slots: shareProgram(80),
  },
  legs70: {
    title: "ขานำ",
    sub: "ทั้งตัว · ขา 70% ส่วนอื่น 30%",
    blurb: "ท่าขาประมาณ 5 ท่า ช่วงบนและแกนกลางลำตัว 2 ท่า",
    split: [["legs", 70], ["rest", 30]],
    hero: "goblet-squat",
    slots: shareProgram(70),
  },
  legs60: {
    title: "ขาเกินครึ่ง",
    sub: "ทั้งตัว · ขา 60% ส่วนอื่น 40%",
    blurb: "ท่าขาประมาณ 4 ท่า ช่วงบนและแกนกลางลำตัว 3 ท่า",
    split: [["legs", 60], ["rest", 40]],
    hero: "reverse-lunge",
    slots: shareProgram(60),
  },
  legs50: {
    title: "ครึ่งต่อครึ่ง",
    sub: "ทั้งตัว · ขา 50% ส่วนอื่น 50%",
    blurb: "สลับท่าขา ช่วงบน และแกนกลางลำตัว",
    split: [["legs", 50], ["rest", 50]],
    hero: "renegade-row",
    slots: shareProgram(50),
  },
  legscore: {
    title: "ขากับหน้าท้อง",
    sub: "ทั้งตัว · ขา 60% แกนกลางลำตัว 30% ช่วงบน 10%",
    blurb: "ท่าขา 4 ท่า แกนกลางลำตัว 2 ท่า และช่วงบน 1 ท่า",
    split: [["legs", 60], ["core", 30], ["rest", 10]],
    hero: "russian-twist",
    slots: () => ({
      legs: [["squat"], ["hinge"], ["single"], ["glute", "accessory"]],
      rest: [["push", "pull"], ["core"], ["core"]],
    }),
  },
};

const DURATIONS = {
  "1h": { title: "1 ชั่วโมง", minutes: 60, blurb: "ท่าละ 3 เซ็ต พักสั้น", hero: "jumping-jacks" },
  "2h": { title: "2 ชั่วโมง", minutes: 120, blurb: "ท่าละ 4–5 เซ็ต หนักขึ้น พักนานขึ้น", hero: "kb-sumo-deadlift" },
};

const byId = Object.fromEntries(EXERCISES.map((e) => [e.id, e]));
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

const buildPlan = (focus, rand, index) => {
  const { legs, rest } = FOCUS[focus].slots(rand, index);
  const used = new Set();
  const legPicks = legs.map((cats) => pickFrom(cats, rand, used));
  const restPicks = rest.map((cats) => pickFrom(cats, rand, used));
  return assemble(legPicks, restPicks);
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

const prescription = (ex, dur) => {
  const long = dur === "2h";
  const sets = long ? (ex.compound ? 5 : 4) : 3;
  const rest = long ? (ex.compound ? 120 : 75) : ex.compound ? 60 : 40;
  const reps = ex.reps[long ? 1 : 0];
  const perSide = reps.includes("ข้างละ") ? 2 : 1;
  const top = Math.max(...reps.match(/\d+/g).map(Number));
  const timed = reps.includes("วินาที");
  const work = (timed ? top : reps.includes("ก้าว") ? top * 2 : top * 3.5) * perSide;
  return { sets, rest, reps, timed, minutes: (sets * (work + rest)) / 60 + 1 };
};

const sessionTiming = (plan, dur) => {
  const rx = plan.map((e) => prescription(e, dur));
  const work = rx.reduce((s, r) => s + r.minutes, 0);
  const remaining = DURATIONS[dur].minutes - work;
  const warm = Math.min(15, Math.max(5, Math.round(remaining * 0.55)));
  const cool = Math.min(15, Math.max(5, Math.round(remaining - warm)));
  return { rx, warm, cool, total: Math.round(work + warm + cool) };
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
const BAND_COLOR = "#ff4f86";
const DUR = "2.6s";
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

const animate = (attr, a, b) =>
  a === b
    ? ""
    : `<animate attributeName="${attr}" values="${a};${b};${a}" dur="${DUR}" repeatCount="indefinite" keyTimes="0;0.5;1" calcMode="spline" keySplines="${SPLINE};${SPLINE}"/>`;

const path = (dA, dB, stroke, width) =>
  `<path d="${dA}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${animate("d", dA, dB)}</path>`;

const circle = (cA, cB, r, fill) =>
  `<circle cx="${cA[0]}" cy="${cA[1]}" r="${r}" fill="${fill}">${animate("cx", cA[0], cB[0])}${animate("cy", cA[1], cB[1])}</circle>`;

const moving = (pA, pB, inner) => {
  const a = fmt(pA);
  const b = fmt(pB);
  const anim =
    a === b
      ? ""
      : `<animateTransform attributeName="transform" type="translate" values="${a};${b};${a}" dur="${DUR}" repeatCount="indefinite" keyTimes="0;0.5;1" calcMode="spline" keySplines="${SPLINE};${SPLINE}"/>`;
  return `<g transform="translate(${a})">${inner}${anim}</g>`;
};

const EQUIP_SHAPES = {
  db: `<circle r="6.5" fill="#55627d"/><circle r="2.6" fill="#c3cde0"/>`,
  kb: `<circle r="4.5" fill="none" stroke="#3d4657" stroke-width="2.6"/><circle cy="9" r="7.5" fill="#3d4657"/><circle cx="-2.6" cy="7" r="1.8" fill="#8f99ad"/>`,
  loop: `<ellipse rx="3.5" ry="8" fill="none" stroke="${BAND_COLOR}" stroke-width="3"/>`,
  cuff: `<circle r="4.5" fill="${BAND_COLOR}"/>`,
};

const equipLayer = (item) => {
  if (item.layer) return item.layer;
  const ref = JSON.stringify(item.at ?? item.a);
  return /2"/.test(ref) && !/1"/.test(ref) ? "mid" : "front";
};

const renderEquip = (item, A, B) => {
  if (item.type === "band") {
    const dA = `M${fmt(point(A, item.a))}L${fmt(point(A, item.b))}`;
    const dB = `M${fmt(point(B, item.a))}L${fmt(point(B, item.b))}`;
    return path(dA, dB, BAND_COLOR, 3.5);
  }
  const off = item.offset || [0, 0];
  const pa = point(A, item.at);
  const pb = point(B, item.at);
  return moving([pa[0] + off[0], pa[1] + off[1]], [pb[0] + off[0], pb[1] + off[1]], EQUIP_SHAPES[item.type]);
};

const renderProp = (prop) => {
  if (prop.type === "wall")
    return `<rect x="${prop.x}" y="12" width="8" height="132" rx="3" fill="#d4efdd" stroke="#acd9bc" stroke-width="1.5"/>`;
  if (prop.type === "bench")
    return `<rect x="${prop.x + 4}" y="${prop.y + 6}" width="4" height="${144 - prop.y - 6}" fill="#4f8f73"/><rect x="${prop.x + prop.w - 8}" y="${prop.y + 6}" width="4" height="${144 - prop.y - 6}" fill="#4f8f73"/><rect x="${prop.x}" y="${prop.y}" width="${prop.w}" height="8" rx="3" fill="#7cc6a0"/>`;
  if (prop.type === "box")
    return `<rect x="${prop.x}" y="${prop.y}" width="${prop.w}" height="${144 - prop.y}" rx="4" fill="#ffd79a" stroke="#efb760" stroke-width="1.5"/>`;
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
  const [A, B] = ex.poses;
  const color = GROUPS[ex.group].color;
  const top = color;
  const legs = mix(color, "#2b2140", 0.3);
  const legsFar = mix(color, "#2b2140", 0.45);
  const armFar = SKIN_FAR;
  const leg = (pose, i) => `M${fmt(pose.p)}L${fmt(pose[`k${i}`])}L${fmt(pose[`f${i}`])}`;
  const shoe = (pose, i) => `M${fmt(pose[`f${i}`])}L${fmt(toe(pose, i))}`;
  const arm = (pose, i) => `M${fmt(pose.n)}L${fmt(pose[`e${i}`])}L${fmt(pose[`w${i}`])}`;
  const torso = (pose) => `M${fmt(pose.n)}L${fmt(pose.p)}`;
  const equip = ex.equip || [];
  const layer = (name) =>
    equip.filter((e) => equipLayer(e) === name).map((e) => renderEquip(e, A, B)).join("");
  const hairA = bunPoint(A);
  const hairB = bunPoint(B);
  return `<svg class="fig" viewBox="0 0 200 160" role="img" aria-label="${label}">
    <rect x="2" y="2" width="196" height="156" rx="24" fill="${mix(color, "#ffffff", 0.82)}"/>
    ${decorations(ex.id, color)}
    <line x1="14" y1="145" x2="186" y2="145" stroke="${mix(color, "#ffffff", 0.55)}" stroke-width="3" stroke-linecap="round"/>
    ${(ex.props || []).map(renderProp).join("")}
    ${layer("back")}
    ${path(arm(A, 2), arm(B, 2), armFar, 7.5)}
    ${path(leg(A, 2), leg(B, 2), legsFar, 12)}
    ${path(shoe(A, 2), shoe(B, 2), SHOE_FAR, 7)}
    ${layer("mid")}
    ${path(torso(A), torso(B), top, 18)}
    ${path(leg(A, 1), leg(B, 1), legs, 12)}
    ${path(shoe(A, 1), shoe(B, 1), SHOE, 7)}
    ${circle(hairA, hairB, 5.5, HAIR)}
    ${circle(A.h, B.h, 10, HAIR)}
    ${circle(A.h, B.h, 8.6, SKIN)}
    ${path(arm(A, 1), arm(B, 1), SKIN, 7.5)}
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

const storageKey = (focus, dur, n) => `iris-workout:${focus}:${dur}:${n}`;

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
      <p class="lede">เลือกแบบที่อยากเล่นได้เลย ทุกแบบเล่นทั้งตัว และเน้นขาเป็นพิเศษ</p>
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
            <p class="choice-blurb">${f.blurb}</p>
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
        <p class="muscles">${escapeHtml(ex.muscles)}</p>
        <dl class="rx">
          <div><dt>เซ็ต</dt><dd>${rx.sets}</dd></div>
          <div><dt>${rx.timed ? "เวลา" : "ครั้ง"}</dt><dd>${escapeHtml(rx.reps)}</dd></div>
          <div><dt>พัก</dt><dd>${rx.rest} วินาที</dd></div>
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
  const legCount = plan.filter((e) => LEG_GROUP_CATS.has(e.cat)).length;
  const today = todayIndex(focus, dur);
  const prev = n === 1 ? plans.length : n - 1;
  const next = n === plans.length ? 1 : n + 1;
  const doneCount = plan.filter((e) => done.has(e.id)).length;

  app.innerHTML = `
    <nav class="crumbs">
      <a href="#/">← เริ่มใหม่</a>
      <a class="pill pill-link" href="#/">${f.title}</a>
      <a class="pill pill-link" href="#/${focus}">${d.title}</a>
    </nav>
    <header class="hero hero-plan">
      <p class="eyebrow">${n === today ? "แผนของวันนี้" : `แผนที่ ${n}`} · ประมาณ ${timing.total} นาที</p>
      <h1>7 ท่าของวันนี้</h1>
      <div class="meter" aria-label="ท่าขา ${legCount} ท่า ท่าอื่น ${PLAN_SIZE - legCount} ท่า">
        ${plan.map((e) => `<span style="background:${GROUPS[e.group].color}" title="${escapeHtml(e.name)}"></span>`).join("")}
      </div>
      <p class="lede">ขา ${legCount} ท่า · ช่วงบนและแกนกลางลำตัว ${PLAN_SIZE - legCount} ท่า</p>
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
      <p>${doneCount === PLAN_SIZE ? "ครบ 7 ท่าแล้ว! เก่งมากเลย ไอริส 💚🎉" : `ทำแล้ว ${doneCount} จาก ${PLAN_SIZE}`}</p>
    </div>

    <details class="block" open>
      <summary><span>🔥 วอร์มอัพ</span><span class="muted">${timing.warm} นาที</span></summary>
      <ul>${WARMUP.map((w) => `<li>${w}</li>`).join("")}</ul>
    </details>

    <section class="plan">
      ${plan.map((ex, i) => exerciseCard(ex, i, timing.rx[i], done.has(ex.id))).join("")}
    </section>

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

const P = (base, overrides) => ({ ...base, ...overrides });

const shift = (pose, dx, dy) =>
  Object.fromEntries(
    Object.entries(pose).map(([k, v]) =>
      k === "t1" || k === "t2" ? [k, v] : [k, [v[0] + dx, v[1] + dy]]
    )
  );

const STAND = {
  h: [100, 34], n: [100, 50], p: [100, 90],
  k1: [102, 115], f1: [104, 140], k2: [98, 115], f2: [96, 140],
  e1: [102, 70], w1: [104, 88], e2: [98, 70], w2: [96, 88],
};
const STAND_FWD = P(STAND, { e1: [119, 54], w1: [137, 54], e2: [117, 56], w2: [135, 56] });

const SQUAT = {
  h: [108, 65], n: [103, 79], p: [80, 112],
  k1: [103, 116], f1: [104, 140], k2: [101, 117], f2: [100, 140],
  e1: [121, 82], w1: [139, 80], e2: [119, 84], w2: [137, 82],
};
const HALF_SQUAT = {
  h: [110, 51], n: [106, 66], p: [88, 102],
  k1: [106, 114], f1: [104, 140], k2: [104, 115], f2: [100, 140],
  e1: [124, 68], w1: [142, 66], e2: [122, 70], w2: [140, 68],
};

const HINGE = {
  h: [138, 71], n: [124, 76], p: [86, 90],
  k1: [94, 114], f1: [100, 140], k2: [92, 115], f2: [98, 140],
  e1: [124, 96], w1: [124, 114], e2: [122, 96], w2: [122, 114],
};

const LYING = { n: [50, 132], h: [36, 130] };
const BRIDGE_A = {
  ...LYING, p: [82, 132],
  k1: [104, 114], f1: [114, 140], k2: [102, 115], f2: [112, 140],
  e1: [66, 136], w1: [82, 136], e2: [64, 137], w2: [80, 137],
};
const BRIDGE_B = P(BRIDGE_A, { p: [84, 112], k1: [106, 110], k2: [104, 111] });

const QUAD = {
  h: [144, 94], n: [130, 102], p: [88, 112],
  k1: [88, 136], f1: [64, 136], t1: [-7, 0], k2: [86, 136], f2: [62, 136], t2: [-7, 0],
  e1: [131, 121], w1: [132, 140], e2: [129, 121], w2: [130, 140],
};

const SIDE = {
  h: [34, 124], n: [50, 130], p: [100, 132],
  k1: [126, 131], f1: [152, 132], k2: [126, 136], f2: [152, 137], t1: [3, -5], t2: [3, -5],
  e1: [70, 124], w1: [78, 136], e2: [38, 138], w2: [26, 128],
};

const FSTAND = {
  h: [100, 34], n: [100, 50], p: [100, 90],
  k1: [108, 115], f1: [112, 140], k2: [92, 115], f2: [88, 140], t1: [6, 0], t2: [-6, 0],
  e1: [114, 68], w1: [118, 86], e2: [86, 68], w2: [82, 86],
};
const FSTAND_HIPS = P(FSTAND, { e1: [116, 66], w1: [106, 86], e2: [84, 66], w2: [94, 86] });

const PUSHUP_A = {
  h: [150, 90], n: [136, 96], p: [88, 115],
  k1: [64, 125], f1: [40, 134], t1: [5, 6], k2: [62, 126], f2: [38, 135], t2: [5, 6],
  e1: [137, 118], w1: [138, 140], e2: [135, 118], w2: [136, 140],
};
const PUSHUP_B = P(PUSHUP_A, {
  h: [149, 118], n: [134, 124], p: [86, 130], k1: [62, 133], k2: [60, 134],
  e1: [120, 116], e2: [118, 117],
});

const KNEEPU_A = {
  h: [150, 92], n: [136, 98], p: [102, 116],
  k1: [80, 134], f1: [60, 120], t1: [-5, -5], k2: [78, 135], f2: [58, 121], t2: [-5, -5],
  e1: [137, 119], w1: [138, 140], e2: [135, 119], w2: [136, 140],
};
const KNEEPU_B = P(KNEEPU_A, { h: [149, 118], n: [134, 124], p: [102, 128], e1: [120, 116], e2: [118, 117] });

const PLANK_A = {
  h: [148, 108], n: [134, 114], p: [90, 122],
  k1: [64, 129], f1: [40, 134], t1: [5, 6], k2: [62, 130], f2: [38, 135], t2: [5, 6],
  e1: [134, 136], w1: [154, 138], e2: [132, 136], w2: [152, 138],
};

const SIDEPLANK_A = {
  h: [146, 104], n: [132, 112], p: [92, 130],
  k1: [66, 134], f1: [40, 138], t1: [0, -6], k2: [66, 135], f2: [40, 139], t2: [0, -6],
  e2: [132, 134], w2: [150, 136], e1: [136, 92], w1: [140, 74],
};

const DEADBUG_A = {
  h: [50, 128], n: [64, 132], p: [104, 132],
  k1: [104, 108], f1: [126, 108], t1: [3, -6], k2: [102, 109], f2: [124, 109], t2: [3, -6],
  e1: [66, 112], w1: [68, 92], e2: [62, 112], w2: [64, 92],
};

const TWIST_A = {
  h: [68, 86], n: [74, 100], p: [90, 134],
  k1: [112, 112], f1: [130, 124], t1: [6, -2], k2: [110, 113], f2: [128, 125], t2: [6, -2],
  e1: [92, 108], w1: [106, 104], e2: [90, 110], w2: [104, 106],
};

const BICYCLE_A = {
  h: [58, 118], n: [70, 124], p: [104, 132],
  k1: [94, 108], f1: [116, 102], t1: [6, 0], k2: [128, 124], f2: [152, 120], t2: [6, -2],
  e1: [66, 108], w1: [56, 114], e2: [64, 108], w2: [54, 114],
};

const HOLLOW_A = {
  h: [58, 116], n: [72, 124], p: [104, 132],
  k1: [128, 128], f1: [152, 122], t1: [5, -5], k2: [128, 129], f2: [152, 123], t2: [5, -5],
  e1: [54, 116], w1: [38, 108], e2: [54, 117], w2: [38, 109],
};

const SUPERMAN_A = {
  h: [146, 130], n: [132, 132], p: [88, 134],
  k1: [64, 135], f1: [40, 135], t1: [-2, -6], k2: [64, 136], f2: [40, 136], t2: [-2, -6],
  e1: [150, 136], w1: [168, 136], e2: [150, 137], w2: [168, 137],
};

const ROW_A = {
  h: [134, 59], n: [122, 68], p: [88, 92],
  k1: [96, 115], f1: [100, 140], k2: [94, 116], f2: [98, 140],
  e1: [122, 88], w1: [122, 106], e2: [120, 88], w2: [120, 106],
};

const KICK_A = {
  h: [110, 37], n: [106, 51], p: [100, 90],
  k1: [102, 115], f1: [104, 140], k2: [98, 115], f2: [96, 140],
  e1: [118, 62], w1: [134, 58], e2: [116, 63], w2: [132, 59],
};

const FLOORPRESS_A = {
  h: [46, 128], n: [60, 132], p: [96, 132],
  k1: [112, 112], f1: [122, 140], k2: [110, 113], f2: [120, 140],
  e1: [62, 112], w1: [62, 94], e2: [58, 112], w2: [58, 94],
};

const DIP_A = {
  h: [90, 58], n: [88, 72], p: [92, 112],
  k1: [116, 118], f1: [134, 140], t1: [2, -6], k2: [114, 119], f2: [132, 140], t2: [2, -6],
  e1: [86, 90], w1: [84, 108], e2: [84, 90], w2: [82, 108],
};
const DIP_B = P(DIP_A, {
  h: [92, 78], n: [90, 92], p: [94, 130], k1: [118, 128], k2: [116, 129],
  e1: [70, 94], e2: [68, 95],
});

const DB = (at) => ({ type: "db", at });
const KB = (at, offset) => ({ type: "kb", at, offset });
const PLATE = (at, offset, layer) => ({ type: "plate", at, offset, layer });
const BAND = (a, b) => ({ type: "band", a, b });
const mid = (a, b) => ["mid", a, b];

export const GROUPS = {
  glutes: { label: "Glutes", color: "#ff7fa3" },
  quads: { label: "Quads", color: "#ff9a52" },
  hams: { label: "Hamstrings", color: "#b77cf5" },
  outer: { label: "Hips & Calves", color: "#2fbfa8" },
  push: { label: "Chest & Shoulders", color: "#4fb0f5" },
  pull: { label: "Back & Arms", color: "#6f86ff" },
  core: { label: "Core", color: "#f5b82e" },
  cardio: { label: "Cardio", color: "#ff6b6b" },
};

export const LEG_CATS = ["squat", "hinge", "single", "glute", "accessory"];

export const EXERCISES = [
  {
    id: "goblet-squat", name: "Goblet Squat", group: "quads", cat: "squat", compound: true,
    muscles: "Quads · Glutes", reps: ["12", "8–10"],
    cue: "Hold the bell at your chest, sit down between your heels, push the floor away to stand.",
    poses: [P(STAND, { e1: [108, 68], w1: [110, 56], e2: [106, 69], w2: [108, 57] }),
            P(SQUAT, { e1: [110, 98], w1: [116, 84], e2: [108, 99], w2: [114, 85] })],
    equip: [KB(mid("w1", "w2"), [0, 2])],
  },
  {
    id: "back-squat", name: "Barbell Back Squat", group: "quads", cat: "squat", compound: true,
    muscles: "Quads · Glutes · Core", reps: ["10", "6–8"],
    cue: "Bar on your upper back, brace your belly, knees track over toes, hips go down and back.",
    poses: [P(STAND, { e1: [90, 62], w1: [96, 48], e2: [88, 63], w2: [94, 49] }),
            P(SQUAT, { e1: [92, 92], w1: [100, 78], e2: [90, 93], w2: [98, 79] })],
    equip: [PLATE("n", [-2, -1], "back")],
  },
  {
    id: "sumo-squat", name: "Sumo Squat", group: "quads", cat: "squat", compound: true,
    muscles: "Inner thighs · Glutes · Quads", reps: ["12", "10"],
    cue: "Wide stance, toes turned out, knees push out over your toes as you lower.",
    poses: [P(FSTAND, { k1: [114, 115], f1: [124, 140], k2: [86, 115], f2: [76, 140], e1: [110, 68], w1: [102, 86], e2: [90, 68], w2: [98, 86] }),
            { h: [100, 55], n: [100, 70], p: [100, 110], k1: [124, 112], f1: [124, 140], k2: [76, 112], f2: [76, 140], t1: [6, 0], t2: [-6, 0], e1: [110, 88], w1: [102, 106], e2: [90, 88], w2: [98, 106] }],
    equip: [KB(mid("w1", "w2"), [0, 2])],
  },
  {
    id: "jump-squat", name: "Jump Squat", group: "quads", cat: "squat", compound: true,
    muscles: "Quads · Glutes · Power", reps: ["10", "12"],
    cue: "Squat, swing your arms and jump. Land softly with bent knees and go straight into the next one.",
    poses: [P(SQUAT, { e1: [86, 100], w1: [72, 108], e2: [84, 101], w2: [70, 109] }),
            P(shift(STAND, 0, -18), { e1: [114, 20], w1: [126, 6], e2: [112, 22], w2: [124, 8], t1: [6, 6], t2: [6, 6] })],
  },
  {
    id: "wall-sit", name: "Wall Sit", group: "quads", cat: "squat", compound: false,
    muscles: "Quads · Glutes", reps: ["40s", "60s"],
    cue: "Back flat on the wall, thighs parallel to the floor, knees over ankles. Breathe and hold.",
    poses: [{ h: [78, 57], n: [78, 72], p: [78, 112], k1: [103, 112], f1: [104, 140], k2: [101, 113], f2: [100, 140], e1: [86, 90], w1: [100, 104], e2: [84, 91], w2: [98, 105] },
            { h: [78, 56], n: [78, 71], p: [78, 112], k1: [103, 112], f1: [104, 140], k2: [101, 113], f2: [100, 140], e1: [87, 89], w1: [101, 103], e2: [85, 90], w2: [99, 104] }],
    props: [{ type: "wall", x: 62 }],
  },
  {
    id: "pulse-squat", name: "Squat + Pulse", group: "quads", cat: "squat", compound: false,
    muscles: "Quads · Glutes", reps: ["15", "20"],
    cue: "Sit into a deep squat, pulse up a few centimeters and back down, then stand. That is one rep.",
    poses: [HALF_SQUAT, SQUAT],
  },
  {
    id: "box-squat", name: "Box Squat", group: "quads", cat: "squat", compound: true,
    muscles: "Quads · Glutes", reps: ["12", "10"],
    cue: "Sit back until you lightly touch the box, keep tension, then drive up without rocking.",
    poses: [STAND_FWD, SQUAT],
    props: [{ type: "box", x: 50, y: 122, w: 30 }],
  },
  {
    id: "rdl", name: "Romanian Deadlift", group: "hams", cat: "hinge", compound: true,
    muscles: "Hamstrings · Glutes", reps: ["10", "8"],
    cue: "Soft knees, push your hips back, weights slide down your legs. Squeeze your glutes to stand.",
    poses: [STAND, HINGE],
    equip: [DB("w2"), DB("w1")],
  },
  {
    id: "sl-rdl", name: "Single-Leg RDL", group: "hams", cat: "hinge", compound: true,
    muscles: "Hamstrings · Glutes · Balance", reps: ["8 / side", "10 / side"],
    cue: "Hinge on one leg while the back leg rises in a straight line with your body. Hips stay square.",
    poses: [STAND, P(HINGE, { k2: [64, 84], f2: [42, 80], t2: [-2, 8] })],
    equip: [DB("w1")],
  },
  {
    id: "kb-swing", name: "Kettlebell Swing", group: "hams", cat: "hinge", compound: true,
    muscles: "Glutes · Hamstrings · Cardio", reps: ["15", "20"],
    cue: "Hike the bell back between your legs, then snap your hips forward. Your hips lift it, not your arms.",
    poses: [P(HINGE, { e1: [116, 100], w1: [104, 114], e2: [114, 100], w2: [102, 114] }), STAND_FWD],
    equip: [KB("w1", [0, 0])],
  },
  {
    id: "good-morning", name: "Good Morning", group: "hams", cat: "hinge", compound: true,
    muscles: "Hamstrings · Lower back · Glutes", reps: ["12", "10"],
    cue: "Bar on your back, soft knees, bow forward with a flat back until you feel the hamstrings.",
    poses: [P(STAND, { e1: [90, 62], w1: [96, 48], e2: [88, 63], w2: [94, 49] }),
            P(HINGE, { e1: [112, 92], w1: [122, 76], e2: [110, 93], w2: [120, 77] })],
    equip: [PLATE("n", [-1, -2], "back")],
  },
  {
    id: "reverse-lunge", name: "Reverse Lunge", group: "quads", cat: "single", compound: true,
    muscles: "Quads · Glutes", reps: ["10 / side", "12 / side"],
    cue: "Step back and drop the back knee toward the floor. Push through the front heel to return.",
    poses: [STAND, { h: [96, 53], n: [96, 68], p: [96, 108], k1: [119, 116], f1: [119, 140], k2: [88, 132], f2: [66, 136], t2: [6, 4], e1: [98, 88], w1: [100, 106], e2: [94, 88], w2: [92, 106] }],
    equip: [DB("w2"), DB("w1")],
  },
  {
    id: "walking-lunge", name: "Walking Lunge", group: "glutes", cat: "single", compound: true,
    muscles: "Glutes · Quads", reps: ["20 steps", "24 steps"],
    cue: "Long steps forward, back knee kisses the floor, chest stays proud.",
    poses: [P(STAND, { e1: [110, 66], w1: [102, 86], e2: [92, 66], w2: [98, 86] }),
            { h: [96, 53], n: [96, 68], p: [96, 108], k1: [119, 116], f1: [119, 140], k2: [88, 132], f2: [66, 136], t2: [6, 4], e1: [106, 84], w1: [98, 104], e2: [88, 84], w2: [94, 104] }],
  },
  {
    id: "bulgarian", name: "Bulgarian Split Squat", group: "glutes", cat: "single", compound: true,
    muscles: "Glutes · Quads", reps: ["8 / side", "10 / side"],
    cue: "Back foot on the bench, lean slightly forward, sink straight down on the front leg.",
    poses: [{ h: [100, 35], n: [99, 50], p: [98, 90], k1: [102, 115], f1: [106, 140], k2: [88, 112], f2: [66, 118], t2: [-8, 0], e1: [100, 70], w1: [100, 88], e2: [97, 70], w2: [97, 88] },
            { h: [102, 55], n: [100, 70], p: [94, 110], k1: [118, 118], f1: [118, 140], k2: [84, 132], f2: [66, 118], t2: [-8, 0], e1: [100, 90], w1: [100, 108], e2: [97, 90], w2: [97, 108] }],
    equip: [DB("w2"), DB("w1")],
    props: [{ type: "bench", x: 34, y: 122, w: 40 }],
  },
  {
    id: "step-up", name: "Step-Up", group: "glutes", cat: "single", compound: true,
    muscles: "Glutes · Quads", reps: ["10 / side", "12 / side"],
    cue: "Whole foot on the box, drive through that heel to stand tall. Lower slowly.",
    poses: [{ h: [99, 35], n: [98, 50], p: [96, 90], k1: [118, 98], f1: [120, 122], k2: [96, 115], f2: [96, 140], e1: [100, 70], w1: [102, 88], e2: [96, 70], w2: [94, 88] },
            { h: [120, 20], n: [120, 35], p: [120, 74], k1: [121, 98], f1: [122, 122], k2: [112, 98], f2: [102, 118], t2: [4, 6], e1: [122, 55], w1: [124, 73], e2: [118, 55], w2: [116, 73] }],
    equip: [DB("w2"), DB("w1")],
    props: [{ type: "box", x: 108, y: 126, w: 46 }],
  },
  {
    id: "curtsy-lunge", name: "Curtsy Lunge", group: "glutes", cat: "single", compound: true,
    muscles: "Side glutes · Quads", reps: ["10 / side", "12 / side"],
    cue: "Cross one leg behind and out to the side, like a curtsy. Keep hips facing forward.",
    poses: [FSTAND_HIPS,
            { h: [104, 56], n: [104, 71], p: [104, 110], k1: [118, 120], f1: [116, 140], t1: [6, 0], k2: [112, 132], f2: [132, 138], t2: [5, 2], e1: [120, 86], w1: [110, 104], e2: [88, 86], w2: [98, 104] }],
  },
  {
    id: "lateral-lunge", name: "Lateral Lunge", group: "quads", cat: "single", compound: true,
    muscles: "Inner thighs · Glutes · Quads", reps: ["10 / side", "12 / side"],
    cue: "Wide stance, shift your hips to one side and bend that knee. Other leg stays straight.",
    poses: [{ h: [106, 41], n: [106, 56], p: [106, 96], k1: [123, 118], f1: [140, 140], k2: [89, 118], f2: [72, 140], t1: [6, 0], t2: [-6, 0], e1: [114, 74], w1: [108, 86], e2: [98, 74], w2: [104, 86] },
            { h: [122, 56], n: [120, 71], p: [114, 110], k1: [136, 116], f1: [140, 140], k2: [93, 125], f2: [72, 140], t1: [6, 0], t2: [-6, 0], e1: [128, 88], w1: [120, 98], e2: [112, 90], w2: [118, 98] }],
  },
  {
    id: "hip-thrust", name: "Hip Thrust", group: "glutes", cat: "glute", compound: true,
    muscles: "Glutes", reps: ["12", "8–10"],
    cue: "Upper back on the bench, chin tucked, drive the bar up until your body is a flat table. Pause and squeeze.",
    poses: [{ h: [44, 102], n: [58, 108], p: [86, 128], k1: [112, 118], f1: [118, 140], k2: [110, 119], f2: [116, 140], e1: [70, 124], w1: [82, 118], e2: [68, 125], w2: [80, 119] },
            { h: [44, 102], n: [58, 108], p: [92, 104], k1: [118, 112], f1: [118, 140], k2: [116, 113], f2: [116, 140], e1: [72, 112], w1: [88, 98], e2: [70, 113], w2: [86, 99] }],
    equip: [PLATE("p", [0, -12], "front")],
    props: [{ type: "bench", x: 12, y: 114, w: 46 }],
  },
  {
    id: "glute-bridge", name: "Glute Bridge", group: "glutes", cat: "glute", compound: false,
    muscles: "Glutes · Hamstrings", reps: ["15", "20"],
    cue: "Feet flat, press through your heels and lift your hips. Squeeze at the top for a second.",
    poses: [BRIDGE_A, BRIDGE_B],
    props: [{ type: "mat", x: 22, w: 120 }],
  },
  {
    id: "banded-bridge", name: "Banded Glute Bridge", group: "glutes", cat: "glute", compound: false,
    muscles: "Glutes · Side glutes", reps: ["15", "20"],
    cue: "Band above the knees. Push knees out against the band the whole time you bridge.",
    poses: [BRIDGE_A, BRIDGE_B],
    equip: [{ type: "loop", at: mid("p", "k1") }],
    props: [{ type: "mat", x: 22, w: 120 }],
  },
  {
    id: "sl-bridge", name: "Single-Leg Glute Bridge", group: "glutes", cat: "glute", compound: false,
    muscles: "Glutes · Hamstrings", reps: ["10 / side", "12 / side"],
    cue: "One foot down, other leg straight. Lift your hips level, without twisting.",
    poses: [P(BRIDGE_A, { k2: [102, 118], f2: [122, 104], t2: [6, -4] }),
            P(BRIDGE_B, { k2: [108, 110], f2: [132, 108], t2: [6, -4] })],
    props: [{ type: "mat", x: 22, w: 130 }],
  },
  {
    id: "donkey-kick", name: "Donkey Kick", group: "glutes", cat: "glute", compound: false,
    muscles: "Glutes", reps: ["15 / side", "20 / side"],
    cue: "On all fours, keep the knee bent and press the sole of your foot toward the ceiling.",
    poses: [QUAD, P(QUAD, { k1: [68, 100], f1: [80, 80], t1: [-7, -3] })],
    props: [{ type: "mat", x: 40, w: 120 }],
  },
  {
    id: "standing-kickback", name: "Standing Glute Kickback", group: "glutes", cat: "glute", compound: false,
    muscles: "Glutes", reps: ["12 / side", "15 / side"],
    cue: "Hands on the wall, kick one straight leg back and squeeze. Do not arch your lower back.",
    poses: [KICK_A, P(KICK_A, { k2: [84, 112], f2: [70, 132], t2: [4, 6] })],
    equip: [{ type: "cuff", at: "f2" }],
    props: [{ type: "wall", x: 136 }],
  },
  {
    id: "band-walk", name: "Banded Side Walk", group: "outer", cat: "accessory", compound: false,
    muscles: "Side glutes · Hips", reps: ["12 steps / side", "15 steps / side"],
    cue: "Band around your shins, stay in a half squat, step wide and keep the band tight.",
    poses: [{ h: [100, 45], n: [100, 60], p: [100, 100], k1: [110, 120], f1: [112, 140], k2: [90, 120], f2: [88, 140], t1: [6, 0], t2: [-6, 0], e1: [116, 76], w1: [106, 96], e2: [84, 76], w2: [94, 96] },
            { h: [104, 45], n: [104, 60], p: [104, 100], k1: [122, 120], f1: [130, 140], k2: [90, 120], f2: [88, 140], t1: [6, 0], t2: [-6, 0], e1: [120, 76], w1: [110, 96], e2: [88, 76], w2: [98, 96] }],
    equip: [BAND(mid("k1", "f1"), mid("k2", "f2"))],
  },
  {
    id: "clamshell", name: "Clamshell", group: "outer", cat: "accessory", compound: false,
    muscles: "Side glutes", reps: ["15 / side", "20 / side"],
    cue: "Lie on your side, feet together, lift the top knee against the band. Hips stay stacked.",
    poses: [P(SIDE, { k1: [120, 126], f1: [142, 134], k2: [122, 134], f2: [142, 138] }),
            P(SIDE, { k1: [114, 108], f1: [140, 133], k2: [122, 134], f2: [142, 138] })],
    equip: [BAND(mid("p", "k1"), mid("p", "k2"))],
    props: [{ type: "mat", x: 16, w: 150 }],
  },
  {
    id: "side-leg-raise", name: "Side-Lying Leg Raise", group: "outer", cat: "accessory", compound: false,
    muscles: "Side glutes · Outer thighs", reps: ["15 / side", "20 / side"],
    cue: "Lie on your side, lift the top leg straight up with toes pointing forward. Lower slowly.",
    poses: [SIDE, P(SIDE, { k1: [125, 120], f1: [149, 106] })],
    props: [{ type: "mat", x: 16, w: 150 }],
  },
  {
    id: "fire-hydrant", name: "Fire Hydrant", group: "outer", cat: "accessory", compound: false,
    muscles: "Side glutes · Hips", reps: ["12 / side", "15 / side"],
    cue: "On all fours, lift one bent knee out to the side as high as your hips allow.",
    poses: [QUAD, P(QUAD, { k1: [100, 118], f1: [78, 120] })],
    props: [{ type: "mat", x: 40, w: 120 }],
  },
  {
    id: "calf-raise", name: "Calf Raise", group: "outer", cat: "accessory", compound: false,
    muscles: "Calves", reps: ["15", "20"],
    cue: "Rise up onto the balls of your feet as high as you can, pause, lower slowly.",
    poses: [STAND, P(shift(STAND, 0, -8), { t1: [7, 8], t2: [7, 8] })],
    equip: [DB("w2"), DB("w1")],
  },
  {
    id: "sl-calf-raise", name: "Single-Leg Calf Raise", group: "outer", cat: "accessory", compound: false,
    muscles: "Calves · Balance", reps: ["12 / side", "15 / side"],
    cue: "Stand on one foot, touch a wall for balance if needed, and rise all the way up.",
    poses: [P(STAND, { k2: [94, 114], f2: [86, 132], t2: [4, 6] }),
            P(shift(STAND, 0, -8), { t1: [7, 8], k2: [94, 106], f2: [86, 124], t2: [4, 6] })],
  },
  {
    id: "push-up", name: "Push-Up", group: "push", cat: "push", compound: true,
    muscles: "Chest · Shoulders · Triceps", reps: ["8–10", "10–12"],
    cue: "Body in a straight line, lower your chest between your hands, push the floor away.",
    poses: [PUSHUP_A, PUSHUP_B],
  },
  {
    id: "knee-push-up", name: "Knee Push-Up", group: "push", cat: "push", compound: true,
    muscles: "Chest · Shoulders · Triceps", reps: ["12", "15"],
    cue: "Knees down, hips in line with shoulders, lower slowly and press up strong.",
    poses: [KNEEPU_A, KNEEPU_B],
    props: [{ type: "mat", x: 50, w: 110 }],
  },
  {
    id: "shoulder-press", name: "Dumbbell Shoulder Press", group: "push", cat: "push", compound: true,
    muscles: "Shoulders · Triceps", reps: ["10", "8–10"],
    cue: "Weights at shoulder height, ribs down, press straight overhead.",
    poses: [P(STAND, { e1: [112, 64], w1: [110, 46], e2: [108, 65], w2: [106, 47] }),
            P(STAND, { e1: [104, 31], w1: [104, 13], e2: [100, 31], w2: [100, 13] })],
    equip: [DB("w2"), DB("w1")],
  },
  {
    id: "bench-dip", name: "Bench Dip", group: "push", cat: "push", compound: false,
    muscles: "Triceps · Shoulders", reps: ["10", "12"],
    cue: "Hands on the bench edge, bend your elbows straight back and lower your hips, then press up.",
    poses: [DIP_A, DIP_B],
    props: [{ type: "bench", x: 40, y: 112, w: 46 }],
  },
  {
    id: "floor-press", name: "Dumbbell Floor Press", group: "push", cat: "push", compound: true,
    muscles: "Chest · Triceps", reps: ["12", "10"],
    cue: "Lie on your back, lower until your elbows touch the floor, press back up together.",
    poses: [FLOORPRESS_A, P(FLOORPRESS_A, { e1: [76, 134], w1: [72, 116], e2: [72, 135], w2: [68, 117] })],
    equip: [DB("w2"), DB("w1")],
    props: [{ type: "mat", x: 22, w: 120 }],
  },
  {
    id: "lateral-raise", name: "Lateral Raise", group: "push", cat: "push", compound: false,
    muscles: "Shoulders", reps: ["12", "15"],
    cue: "Slight bend in the elbows, raise the weights out to shoulder height, lower slowly.",
    poses: [P(FSTAND, { e1: [112, 70], w1: [114, 88], e2: [88, 70], w2: [86, 88] }),
            P(FSTAND, { e1: [118, 54], w1: [136, 56], e2: [82, 54], w2: [64, 56] })],
    equip: [DB("w2"), DB("w1")],
  },
  {
    id: "db-row", name: "Bent-Over Row", group: "pull", cat: "pull", compound: true,
    muscles: "Back · Biceps", reps: ["12", "10"],
    cue: "Hinge forward with a flat back, pull the weights to your hips, squeeze your shoulder blades.",
    poses: [ROW_A, P(ROW_A, { e1: [104, 72], w1: [112, 88], e2: [102, 73], w2: [110, 89] })],
    equip: [DB("w2"), DB("w1")],
  },
  {
    id: "renegade-row", name: "Renegade Row", group: "pull", cat: "pull", compound: true,
    muscles: "Back · Core · Arms", reps: ["8 / side", "10 / side"],
    cue: "High plank on the dumbbells, feet wide, row one weight up without rotating your hips.",
    poses: [PUSHUP_A, P(PUSHUP_A, { e1: [122, 90], w1: [130, 108] })],
    equip: [DB("w2"), DB("w1")],
  },
  {
    id: "bicep-curl", name: "Bicep Curl", group: "pull", cat: "pull", compound: false,
    muscles: "Biceps", reps: ["12", "12–15"],
    cue: "Elbows pinned to your sides, curl up, lower slowly over three seconds.",
    poses: [STAND, P(STAND, { w1: [110, 54], w2: [104, 54] })],
    equip: [DB("w2"), DB("w1")],
  },
  {
    id: "band-pull-apart", name: "Band Pull-Apart", group: "pull", cat: "pull", compound: false,
    muscles: "Upper back · Rear shoulders", reps: ["15", "20"],
    cue: "Arms straight in front at shoulder height, pull the band apart until it touches your chest.",
    poses: [P(FSTAND, { e1: [114, 52], w1: [108, 60], e2: [86, 52], w2: [92, 60] }),
            P(FSTAND, { e1: [120, 50], w1: [140, 50], e2: [80, 50], w2: [60, 50] })],
    equip: [BAND("w1", "w2")],
  },
  {
    id: "superman", name: "Superman", group: "pull", cat: "pull", compound: false,
    muscles: "Lower back · Glutes · Upper back", reps: ["12", "15"],
    cue: "Lie face down, lift arms, chest and legs together. Hold for two seconds at the top.",
    poses: [SUPERMAN_A, P(SUPERMAN_A, { h: [146, 122], n: [132, 128], e1: [150, 120], w1: [166, 110], e2: [150, 121], w2: [166, 111], k1: [64, 130], f1: [41, 122], k2: [64, 131], f2: [41, 123] })],
    props: [{ type: "mat", x: 26, w: 150 }],
  },
  {
    id: "plank", name: "Forearm Plank", group: "core", cat: "core", compound: false,
    muscles: "Core · Shoulders", reps: ["40s", "60s"],
    cue: "Elbows under shoulders, squeeze glutes, pull your belly button in. Straight line head to heels.",
    poses: [PLANK_A, P(PLANK_A, { p: [90, 120], h: [148, 107] })],
    props: [{ type: "mat", x: 30, w: 136 }],
  },
  {
    id: "side-plank", name: "Side Plank", group: "core", cat: "core", compound: false,
    muscles: "Obliques · Side glutes", reps: ["30s / side", "40s / side"],
    cue: "Elbow under shoulder, lift your hips high, top arm reaches up.",
    poses: [SIDEPLANK_A, P(SIDEPLANK_A, { p: [92, 120], k1: [66, 130], k2: [66, 131] })],
    props: [{ type: "mat", x: 30, w: 136 }],
  },
  {
    id: "dead-bug", name: "Dead Bug", group: "core", cat: "core", compound: false,
    muscles: "Deep core", reps: ["10 / side", "12 / side"],
    cue: "Lower back pressed into the floor, extend opposite arm and leg slowly, return, switch.",
    poses: [DEADBUG_A, P(DEADBUG_A, { k1: [128, 128], f1: [152, 124], t1: [6, -4], e2: [46, 122], w2: [30, 116] })],
    props: [{ type: "mat", x: 22, w: 140 }],
  },
  {
    id: "russian-twist", name: "Russian Twist", group: "core", cat: "core", compound: false,
    muscles: "Obliques · Core", reps: ["20", "24"],
    cue: "Lean back with a long spine, feet up or down, rotate the weight from side to side.",
    poses: [TWIST_A, P(TWIST_A, { e1: [82, 118], w1: [96, 128], e2: [80, 120], w2: [94, 130] })],
    equip: [DB("w1")],
    props: [{ type: "mat", x: 50, w: 100 }],
  },
  {
    id: "bicycle-crunch", name: "Bicycle Crunch", group: "core", cat: "core", compound: false,
    muscles: "Obliques · Abs", reps: ["20", "30"],
    cue: "Hands by your head, bring elbow toward the opposite knee while the other leg extends.",
    poses: [BICYCLE_A, P(BICYCLE_A, { k1: [128, 124], f1: [152, 120], t1: [6, -2], k2: [94, 108], f2: [116, 102], t2: [6, 0], h: [60, 116], n: [72, 122] })],
    props: [{ type: "mat", x: 30, w: 136 }],
  },
  {
    id: "hollow-hold", name: "Hollow Hold", group: "core", cat: "core", compound: false,
    muscles: "Abs", reps: ["30s", "40s"],
    cue: "Lower back glued to the floor, arms and legs long and hovering. Bend the knees to make it easier.",
    poses: [HOLLOW_A, P(HOLLOW_A, { f1: [152, 118], f2: [152, 119], k1: [128, 126], k2: [128, 127], w1: [38, 104], w2: [38, 105], e1: [54, 114], e2: [54, 115] })],
    props: [{ type: "mat", x: 22, w: 144 }],
  },
  {
    id: "mountain-climber", name: "Mountain Climbers", group: "core", cat: "core", compound: false,
    muscles: "Core · Cardio", reps: ["30s", "45s"],
    cue: "High plank, drive your knees toward your chest one at a time, quick and controlled.",
    poses: [P(PUSHUP_A, { k1: [110, 118], f1: [96, 134], t1: [6, 4] }), P(PUSHUP_A, { k2: [108, 119], f2: [94, 135], t2: [6, 4] })],
  },
  {
    id: "bird-dog", name: "Bird Dog", group: "core", cat: "core", compound: false,
    muscles: "Core · Lower back · Glutes", reps: ["10 / side", "12 / side"],
    cue: "On all fours, reach one arm forward and the opposite leg back. Keep your hips level.",
    poses: [QUAD, P(QUAD, { k1: [66, 110], f1: [42, 108], t1: [-7, -2], e2: [148, 96], w2: [166, 92] })],
    props: [{ type: "mat", x: 30, w: 144 }],
  },
  {
    id: "jumping-jacks", name: "Jumping Jacks", group: "cardio", cat: "cardio", compound: false,
    muscles: "Full body · Cardio", reps: ["45s", "60s"],
    cue: "Jump feet out while arms go up, jump back in. Stay light on your toes.",
    poses: [P(FSTAND, { k1: [104, 115], f1: [104, 140], k2: [96, 115], f2: [96, 140], e1: [112, 70], w1: [114, 88], e2: [88, 70], w2: [86, 88] }),
            { h: [100, 30], n: [100, 46], p: [100, 86], k1: [114, 110], f1: [126, 134], k2: [86, 110], f2: [74, 134], t1: [6, 0], t2: [-6, 0], e1: [116, 32], w1: [124, 14], e2: [84, 32], w2: [76, 14] }],
  },
];

export const WARMUP = [
  "3–5 min brisk walk, bike or skipping",
  "10 leg swings each direction, each leg",
  "10 bodyweight squats",
  "10 glute bridges",
  "5 inchworms",
];

export const COOLDOWN = [
  "Pigeon stretch, 45s per side",
  "Standing quad stretch, 30s per side",
  "Seated hamstring stretch, 45s",
  "Butterfly stretch, 45s",
  "Child's pose, 60s",
];

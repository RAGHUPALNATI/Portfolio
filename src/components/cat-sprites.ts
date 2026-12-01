// Pixel cat sprites, built from parts (head, body, legs, tail) so every
// frame stays consistent. All frames face right and are 24×15; the cat is
// flipped with CSS when it runs left.
//   k = outline, w = fur, g = fur shade, p = pink

type Part = [rows: string[], x: number, y: number];

const W = 24;
const H = 15;

function compose(...parts: Part[]): string[] {
  const grid = Array.from({ length: H }, () => Array<string>(W).fill("."));
  for (const [rows, x, y] of parts) {
    rows.forEach((row, dy) =>
      [...row].forEach((ch, dx) => {
        const gx = x + dx;
        const gy = y + dy;
        if (ch !== "." && gx >= 0 && gx < W && gy >= 0 && gy < H) grid[gy][gx] = ch;
      }),
    );
  }
  return grid.map((r) => r.join(""));
}

/* ── parts ── */
const HEAD = [
  "k.......k",
  "kk.....kk",
  "kpkkkkkpk",
  "kwwwwwwwk",
  "kwkwwwkwk",
  "kwkwwwkwk",
  "kgwwpwwgk",
  ".kwwwwwk.",
  "..kkkkk..",
];
const HEAD_BLINK = [
  "k.......k",
  "kk.....kk",
  "kpkkkkkpk",
  "kwwwwwwwk",
  "kwwwwwwwk",
  "kkkwwwkkk",
  "kgwwpwwgk",
  ".kwwwwwk.",
  "..kkkkk..",
];
const HEAD_SLEEP = [
  "k.......k",
  "kk.....kk",
  "kpkkkkkpk",
  "kwwwwwwwk",
  "kwwwwwwwk",
  "kkkwwwkkk",
  "kgwwpwwgk",
  ".kkkkkkk.",
];

const BODY = [
  ".kkkkkkkkkkk.",
  "kwwwwwwwwwwwk",
  "kwwwwwwwwwwwk",
  "kwwwwwwwwwwwk",
  "kgggggggggggk",
  ".kkkkkkkkkkk.",
];

// gallop: stretch → pass → gather → pass
const LEGS_STRETCH = [
  ".kwk.......kwk",
  "kwk.........kwk",
  "kk...........kk",
];
const LEGS_PASS_A = [
  "..kwk....kwk..",
  "..kwk....kwk..",
  "..kk.....kk...",
];
const LEGS_GATHER = [
  "....kwk.kwk...",
  ".....kwkwk....",
  ".....kk.kk....",
];
const LEGS_PASS_B = [
  "...kwk....kwk.",
  "...kwk....kwk.",
  "....kk.....kk.",
];

const TAIL_UP = [
  "kk...",
  "kwk..",
  ".kwk.",
  "..kwk",
  "...kw",
];
const TAIL_MID = [
  ".....",
  "k....",
  "kwk..",
  ".kwkk",
  "..kww",
];

const SIT_BODY = [
  ".kwwwwwwwk.",
  "kwwwwwwwwwk",
  "kwwwwwwwwwk",
  "kgwwwwwwwgk",
  "kwwkwwwkwwk",
  "kkkkkkkkkkk",
];
const SIT_TAIL_DOWN = [
  "kk....",
  "kwk...",
  "kwwkkk",
  ".kkkk.",
];
const SIT_TAIL_FLICK = [
  ".k....",
  "kwk...",
  ".kwkkk",
  "..kkk.",
];

const LOAF_BODY = [
  "..kkkkkkkkkk..",
  ".kwwwwwwwwwwk.",
  "kwwwwwwwwwwwwk",
  "kwwwwwwwwwwwwk",
  "kgggggggggggk.",
  ".kkkkkkkkkkk..",
];
const LOAF_TAIL = [
  "kk.....",
  "kwk....",
  "kwk....",
  ".kwkkkk",
];

/* ── frames ── */
// body sits 1px lower on stretch frames and 1px higher on gather → a gallop bounce
const run = (legs: string[], tail: string[], lift: number): string[] =>
  compose(
    [BODY, 3, 6 - lift],
    [tail, 0, 2 - lift],
    [legs, 3, 12 - lift],
    [HEAD, 14, 1 - lift],
  );

export const CAT = {
  run0: run(LEGS_STRETCH, TAIL_MID, 0),
  run1: run(LEGS_PASS_A, TAIL_UP, 0),
  run2: run(LEGS_GATHER, TAIL_UP, 1),
  run3: run(LEGS_PASS_B, TAIL_MID, 0),
  sit: compose([SIT_TAIL_DOWN, 2, 11], [SIT_BODY, 7, 9], [HEAD, 8, 2]),
  sitFlick: compose([SIT_TAIL_FLICK, 2, 11], [SIT_BODY, 7, 9], [HEAD, 8, 2]),
  blink: compose([SIT_TAIL_DOWN, 2, 11], [SIT_BODY, 7, 9], [HEAD_BLINK, 8, 2]),
  sleep: compose([LOAF_TAIL, 1, 11], [LOAF_BODY, 3, 9], [HEAD_SLEEP, 13, 6]),
};

export type CatFrame = keyof typeof CAT;
export const RUN_FRAMES: CatFrame[] = ["run0", "run1", "run2", "run3"];
export const CAT_PALETTE = { k: "#1b1b1f", w: "#fdfdfd", g: "#d9d6e3", p: "#f28fa8" };
export const CAT_W = W;
export const CAT_H = H;

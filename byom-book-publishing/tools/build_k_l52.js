/**
 * Builds Kindergarten Lesson 52: Digit and number 0. (Regular + Advanced)
 * Source: Kindergarten_Lesson 52_Digit and number 0.pptx (#1-#6)
 *   Classwork (Pages 1-3): #1-#4
 *   Homework  (Pages 4-5): Divider + HW #1-#2 (orig #5-#6)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A52 = path.join(ASSETS, "l52");
const A39 = path.join(ASSETS, "l39");
const A33 = path.join(ASSETS, "l33");
const A13 = path.join(ASSETS, "l13");

const LESSON_NUM = 52;
const LESSON_TITLE = "Digit and number 0";
const LESSON_FOLDER = "Lessons 51-60";

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1 (Number 0 Intro) + #2 (Shapes -> Bag & Counts)
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "What happens when nothing is left in a bag or a set? Meet the number 0:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.42, cardW, 2.28);

  kit.addImageFit(p1, path.join(A39, "num0_char.png"), tx + 0.24, 2.54, 1.60, 2.02);
  // 0..9 number line pills top right
  for (let n = 0; n <= 9; n++) {
    const col = n % 5, row = Math.floor(n / 5);
    const cx = tx + 2.18 + col * 0.84, cy = 2.66 + row * 0.90;
    const isZero = n === 0;
    p1.addShape(pres.ShapeType.ellipse, {
      x: cx, y: cy, w: 0.56, h: 0.56,
      fill: { color: isZero ? "FEF2F2" : "EFF6FF" },
      line: { color: isZero ? "DC2626" : "1E293B", width: isZero ? 1.8 : 1.1 },
    });
    p1.addText(String(n), {
      x: cx, y: cy - 0.01, w: 0.56, h: 0.56,
      fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: isZero ? "DC2626" : L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  }

  kit.addHLine(p1, pres, L, g1.cx, 4.92, g1.cw);

  // #2 Exact Original Slide 2:
  tx = kit.addPrompt(p1, pres, L, g1.cx, 5.10, g1.cw, 2,
    "Group the squares, triangles, and circles into 3 separate bags. Count the pieces in each bag and match each to its number. How many pieces stayed outside Bag 1?"
  );
  kit.addCard(p1, pres, L, tx, 5.84, cardW, 4.10);

  // Red loop Bag 1 containing 6 varied blue outline squares + 1 stray square outside = 7 squares
  p1.addShape(pres.ShapeType.roundRect, {
    x: tx + 0.16, y: 6.10, w: 1.98, h: 2.38, rectRadius: 0.45,
    fill: { color: "FFFFFF" }, line: { color: "DC2626", width: 1.6 },
  });
  p1.addText("Bag 1", { x: tx + 0.16, y: 8.52, w: 0.72, h: 0.24, fontFace: kit.HEAD_FONT, fontSize: 9.5, bold: true, color: "DC2626", margin: 0, isTextBox: true });

  const outSquares = [
    [0.44, 6.28, 0.42, 0.42], [1.06, 6.66, 0.34, 0.34], [1.56, 6.38, 0.16, 0.16],
    [1.76, 6.96, 0.16, 0.16], [0.84, 7.62, 0.16, 0.16], [0.46, 7.82, 0.28, 0.28], [1.30, 7.66, 0.42, 0.42],
  ];
  // 6 inside + 1 stray square outside at (tx + 2.72, 7.72)
  outSquares.slice(0, 6).forEach(([sx, sy, sw, sh]) => {
    p1.addShape(pres.ShapeType.rect, { x: tx + sx, y: sy, w: sw, h: sh, fill: { color: "FFFFFF" }, line: { color: "3B82F6", width: 1.4 } });
  });
  p1.addShape(pres.ShapeType.rect, { x: tx + 2.74, y: 7.72, w: 0.30, h: 0.30, fill: { color: "FFFFFF" }, line: { color: "3B82F6", width: 1.4 } });

  // 7 varied hollow blue triangles scattered across middle (exact orig Slide 2!)
  const outTris = [
    [2.32, 6.56, 0.46, 0.56, 0],  [2.44, 8.12, 0.28, 0.34, 0], [3.08, 6.24, 0.32, 0.54, 15],
    [3.32, 7.42, 0.42, 0.26, 0],  [3.68, 6.58, 0.38, 0.28, 180], [4.18, 6.46, 0.46, 0.58, 28],
    [3.74, 7.88, 0.72, 0.34, 0],
  ];
  outTris.forEach(([sx, sy, sw, sh, rot]) => {
    p1.addShape(pres.ShapeType.triangle, { x: tx + sx, y: sy, w: sw, h: sh, rotate: rot, fill: { color: "FFFFFF" }, line: { color: "3B82F6", width: 1.4 } });
  });

  // 6 varied hollow blue circles scattered on right (exact orig Slide 2!)
  const outCircs = [
    [5.06, 6.52, 0.42], [5.72, 6.72, 0.18], [6.08, 6.44, 0.22],
    [5.30, 7.26, 0.24], [5.96, 7.22, 0.36], [5.56, 7.98, 0.38],
  ];
  outCircs.forEach(([sx, sy, sd]) => {
    p1.addShape(pres.ShapeType.ellipse, { x: tx + sx, y: sy, w: sd, h: sd, fill: { color: "FFFFFF" }, line: { color: "3B82F6", width: 1.4 } });
  });

  // Boxes 2, 6, 9, 0, 5, 8, 4, 7, 1, 3
  const nums2 = ["2", "6", "9", "0", "5", "8", "4", "7", "1", "3"];
  nums2.forEach((n, i) => {
    kit.addSignBox(p1, pres, L, tx + 0.42 + i * 0.58, 9.10, 0.44, n);
  });

  p1.addNotes(
    "Page 1 - Classwork #1 & #2 Answer Key:\n" +
    "- #1: 0 represents zero / empty set (nothing inside).\n" +
    "- #2: Bag 1 holds 6 squares, 1 stray square stayed outside Bag 1 (7 squares total). Draw a bag around the 7 triangles (connect to 7) and a bag around the 6 circles (connect to 6). 1 square didn't get into Bag 1."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 (17 Scattered Digits) + #4 (8 Alternating Triangles)
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.02, g2.cw, 3,
    "What does the number 0 mean? Circle all the digits 0 in red, and all the digits 6 in blue. Cross out all the 9s:"
  );
  kit.addCard(p2, pres, L, tx, 1.66, cardW, 3.48);

  // Uniform dark navy digits so students can color-code circling 0 in red and 6 in blue!
  const scatDigits = [
    ["0", 0.56, 1.94], ["6", 1.56, 2.08], ["9", 2.66, 1.88],
    ["6", 3.68, 2.10], ["0", 4.68, 1.94], ["0", 5.66, 2.04],
    ["7", 0.90, 2.98], ["9", 1.98, 2.92], ["0", 3.06, 3.02],
    ["0", 4.22, 2.94], ["9", 5.42, 3.00],
    ["6", 0.60, 4.10], ["1", 1.62, 4.02], ["7", 2.64, 4.12],
    ["6", 3.64, 4.04], ["8", 4.68, 4.10], ["9", 5.68, 4.04],
  ];
  scatDigits.forEach(([d, dx, dy]) => {
    p2.addText(d, {
      x: tx + dx, y: dy, w: 0.54, h: 0.62,
      fontFace: kit.HEAD_FONT, fontSize: 30, bold: true, color: "1E3A8A",
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  });

  kit.addHLine(p2, pres, L, g2.cx, 5.42, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 5.64, g2.cw, 4,
    "Continue the pattern carefully inside each triangle:"
  );
  kit.addCard(p2, pres, L, tx, 6.24, cardW, 2.74);
  kit.addImageFit(p2, path.join(A52, "triangles_8.png"), tx + 0.16, 6.62, cardW - 0.32, 1.96);

  p2.addNotes(
    "Page 2 - Classwork #3 & #4 Answer Key:\n" +
    "- #3: Circle all 5 zeros in RED, circle all 4 sixes in BLUE, and cross out all 4 nines.\n" +
    "- #4: Alternating Up/Down triangles with vertical gray stripes (1, 3, 5, 7) and horizontal gray stripes (2, 4, 6, 8)."
  );

  // =========================================================
  // PAGE 3 (HOMEWORK DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 3);

  // =========================================================
  // PAGE 4 (VERSO - HW): HW #1 (Bear & Fir Trees) + HW #2 (Original Tiger & 3x4 Table)
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "homework");

  tx = kit.addPrompt(p4, pres, L, g4.cx, 1.02, g4.cw, 1,
    "How many fir trees grow on the left of the bear? How many on the right? Circle the numbers:"
  );
  kit.addCard(p4, pres, L, tx, 1.66, cardW, 3.30);

  // Exact Key Findings: Bear in middle-right + 9 fir trees left (7 dark, 2 light) & 3 fir trees right (2 dark, 1 light) + 0..9 circles
  for (let i = 0; i < 9; i++) {
    const isLight = (i === 2 || i === 6);
    const col = i % 5, row = Math.floor(i / 5);
    const fp = path.join(isLight ? A52 : A33, isLight ? "pine_light.png" : "pine_tree.png");
    kit.addImageFit(p4, fp, tx + 0.14 + col * 0.50, 1.78 + row * 0.96, 0.48, 0.90);
  }
  kit.addImageFit(p4, path.join(A52, "bear.png"), tx + 2.90, 1.88, 1.35, 1.90);
  for (let i = 0; i < 3; i++) {
    const isLight = (i === 1);
    const fp = path.join(isLight ? A52 : A33, isLight ? "pine_light.png" : "pine_tree.png");
    kit.addImageFit(p4, fp, tx + 4.46 + i * 0.64, 2.18, 0.58, 1.15);
  }
  // 0..9 circles along bottom of card
  for (let n = 0; n <= 9; n++) {
    const cx = tx + 0.34 + n * 0.60, cy = 4.24;
    p4.addShape(pres.ShapeType.ellipse, { x: cx, y: cy, w: 0.46, h: 0.46, fill: { color: "EFF6FF" }, line: { color: "38BDF8", width: 1.0 } });
    p4.addText(String(n), { x: cx, y: cy - 0.01, w: 0.46, h: 0.46, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  }

  kit.addHLine(p4, pres, L, g4.cx, 5.18, g4.cw);

  // HW #2: Happy Tiger + 3x4 table (R0: 1R,2Y,3B,4G sq; R1: 2R,[],4B,[] circ; R2: [],1Y,[],3G tri) -> shade R2C0 red for 0
  tx = kit.addPrompt(p4, pres, L, g4.cx, 5.38, g4.cw, 2,
    "Determine the rule for the table and fill in the empty cells. Shade the cell that means 0 shapes in red:",
    { isChallenge: isAdv }
  );
  kit.addCard(p4, pres, L, tx, 6.08, cardW, 3.82);

  kit.addImageFit(p4, path.join(A52, "tiger.png"), tx + 0.16, 6.50, 1.72, 2.55);

  const tx0 = tx + 2.02, ty0 = 6.32, tw = 1.06, th = 1.08;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      p4.addShape(pres.ShapeType.rect, {
        x: tx0 + c * tw, y: ty0 + r * th, w: tw, h: th,
        fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.1 },
      });
    }
  }
  const drawGroup = (r, c, kind, col, count) => {
    const x = tx0 + c * tw, y = ty0 + r * th;
    const sz = 0.24;
    const offsets = {
      1: [[0.41, 0.42]],
      2: [[0.20, 0.42], [0.60, 0.42]],
      3: [[0.41, 0.16], [0.20, 0.58], [0.60, 0.58]],
      4: [[0.20, 0.18], [0.60, 0.18], [0.20, 0.60], [0.60, 0.60]],
    }[count] || [];
    offsets.forEach(([ox, oy]) => kit.drawGeo(p4, pres, kind, x + ox, y + oy, sz, sz, col));
  };
  const colsHex = ["EF4444", "FACC15", "3B82F6", "22C55E"];
  [1, 2, 3, 4].forEach((cnt, c) => drawGroup(0, c, "square", colsHex[c], cnt));
  drawGroup(1, 0, "circle", colsHex[0], 2);
  drawGroup(1, 2, "circle", colsHex[2], 4);
  drawGroup(2, 1, "triangle", colsHex[1], 1);
  drawGroup(2, 3, "triangle", colsHex[3], 3);

  p4.addNotes(
    "Page 4 - Homework #1 & #2 Answer Key:\n" +
    "- #1: 9 fir trees on the left (7 dark, 2 light); 3 fir trees on the right (2 dark, 1 light).\n" +
    "- #2: Rule: Row 1 has Squares (1,2,3,4), Row 2 has Circles = Squares + 1 (2 red, [3 yellow], 4 blue, [5 green]), Row 3 has Triangles = Squares - 1 ([0 red -> shade cell RED!], 1 yellow, [2 blue], 3 green)."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson${LESSON_NUM}_Digit_and_Number_0_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  await kit.saveClean(pres, kit.outPathFor(levelKey, fn, LESSON_FOLDER));
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
  console.log(`Built L${LESSON_NUM} Regular + Advanced.`);
})();

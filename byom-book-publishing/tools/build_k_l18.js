/**
 * Builds Kindergarten Lesson 18: Before and After. (Regular + Advanced)
 * Source: Kindergarten_Lesson 18_Before and after.pptx (#1-#7)
 *   Classwork (Pages 1-2): #1-#4
 *   Homework  (Pages 3-4): Divider + HW #1-#3 (original #5-#7)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A18 = path.join(ASSETS, "l18");
const A16 = path.join(ASSETS, "l16");
const A12 = path.join(ASSETS, "l12");
const A11 = path.join(ASSETS, "l11");
const A10 = path.join(ASSETS, "l10");
const LESSON_NUM = 18;
const LESSON_TITLE = "Before and After";

function drawDotDie(slide, pres, x, y, sz, n) {
  slide.addShape(pres.ShapeType.rect, {
    x, y, w: sz, h: sz,
    fill: { color: "ECFDF5" }, line: { color: "1F2937", width: 1.25 },
  });
  const coords = {
    1: [[0.5, 0.5]],
    2: [[0.26, 0.26], [0.74, 0.74]],
    3: [[0.24, 0.24], [0.5, 0.5], [0.76, 0.76]],
    4: [[0.26, 0.26], [0.74, 0.26], [0.26, 0.74], [0.74, 0.74]],
    5: [[0.24, 0.24], [0.76, 0.24], [0.5, 0.5], [0.24, 0.76], [0.76, 0.76]],
  }[n];
  const r = sz * 0.17;
  for (const [fx, fy] of coords) {
    slide.addShape(pres.ShapeType.ellipse, {
      x: x + fx * sz - r / 2, y: y + fy * sz - r / 2, w: r, h: r,
      fill: { color: "1E293B" }, line: { type: "none" },
    });
  }
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 18: Before and After`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 18`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 Draw an arrow from what happened before to what happened later.
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.86, g1.cw, 1,
    "Draw an arrow from what happened before to what happened later."
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.30, cardW, 3.46);
  // Left pair (vertical UP example): Bread (top) <- Wheat (bottom)
  kit.addImageFit(p1, path.join(A18, "p1_bread.png"), tx + 0.20, 2.42, 1.46, 1.24);
  kit.addImageFit(p1, path.join(A18, "p1_wheat.png"), tx + 0.16, 3.92, 1.48, 1.72);
  // Smooth graceful curved brown arrow arching UP from wheat to bread (matching L18_hi/Slide2!)
  kit.addImageFit(p1, path.join(A18, "p1_curved_arrow.png"), tx + 1.38, 3.16, 0.62, 1.34);
  // Center-top pair (horizontal): Bud -> Lily
  kit.addImageFit(p1, path.join(A18, "p1_bud.png"), tx + 2.18, 2.40, 0.90, 1.48);
  kit.addImageFit(p1, path.join(A18, "p1_lily.png"), tx + 3.46, 2.40, 1.18, 1.48);
  // Center-bottom pair (horizontal): Egg -> Chick
  kit.addImageFit(p1, path.join(A18, "p1_egg.png"), tx + 2.14, 4.18, 0.94, 1.38);
  kit.addImageFit(p1, path.join(A18, "p1_chick.png"), tx + 3.44, 4.12, 1.22, 1.48);
  // Right pair (vertical DOWN): Foal (top) -> Horse (bottom)
  kit.addImageFit(p1, path.join(A18, "p1_foal.png"), tx + 5.06, 2.42, 1.30, 1.30);
  kit.addImageFit(p1, path.join(A18, "p1_horse.png"), tx + 4.98, 3.92, 1.44, 1.72);

  kit.addHLine(p1, pres, L, g1.cx, 5.92, g1.cw);

  // #2 What happened before the meeting, and what happened after?
  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.08, g1.cw, 2,
    "What happened before the meeting, and what happened after?"
  );
  kit.addCard(p1, pres, L, tx, 6.52, cardW, 3.64);
  kit.addImageFit(p1, path.join(A18, "p2_red_riding_hood.png"), tx + 0.16, 6.62, cardW - 0.32, 3.44);

  p1.addNotes(
    "Lesson 18 Objectives: Sequence cause-and-effect events ('before' and 'after'), practice repeated +1 and -1 hops on the number line, order numbers 1-5, compare sets with < and >, match equations to pictures, and continue geometric patterns.\n\n" +
    "#1 Answer key: Wheat -> Bread (example, arrow UP); Bud -> Lily (arrow RIGHT); Egg -> Chick (arrow RIGHT); Foal -> Horse (arrow DOWN).\n" +
    "#2 Discussion prompt (Little Red Riding Hood): Before the meeting: Mother baked goodies, Red Riding Hood walked through the woods and met the Wolf, who ran ahead to Grandma's house. After: She noticed Grandma's big eyes/ears/teeth, the woodsman rescued Grandma and Red Riding Hood."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // #3 Solve the problems:
  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.96, g2.cw, 3, "Solve the problems:");
  kit.addCard(p2, pres, L, tx, 1.40, cardW, 3.62);
  // Top number line (+1 +1 +1 +1)
  kit.addImageFit(p2, path.join(A18, "p3_numline_plus.png"), tx + 0.30, 1.50, 6.00, 1.12);
  p2.addText("1 + 1 + 1 + 1 + 1 =", {
    x: tx + 1.24, y: 2.66, w: 3.12, h: 0.44,
    fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading,
    align: "right", valign: "middle", margin: 0, isTextBox: true,
  });
  kit.addSignBox(p2, pres, L, tx + 4.48, 2.65, 0.46, "");

  // Bottom number line (-1 -1 -1)
  kit.addImageFit(p2, path.join(A18, "p3_numline_minus.png"), tx + 0.30, 3.24, 6.00, 1.12);
  p2.addText("5 − 1 − 1 − 1 =", {
    x: tx + 1.44, y: 4.40, w: 2.92, h: 0.44,
    fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading,
    align: "right", valign: "middle", margin: 0, isTextBox: true,
  });
  kit.addSignBox(p2, pres, L, tx + 4.48, 4.39, 0.46, "");

  kit.addHLine(p2, pres, L, g2.cx, 5.20, g2.cw);

  // #4 Finish drawing the pictures. Fill in the empty squares and establish the correct order.
  tx = kit.addPrompt(p2, pres, L, g2.cx, 5.36, g2.cw, 4,
    "Finish drawing the pictures. Fill in the empty squares and establish the correct order.",
    { isChallenge: isAdv }
  );
  kit.addCard(p2, pres, L, tx, 5.88, cardW, 4.28);

  const bW4 = 1.12, bH4 = 2.60, bGap4 = 0.16;
  const bX0 = tx + (cardW - (5 * bW4 + 4 * bGap4)) / 2;
  const bY4 = 6.04;
  const sqVals4 = ["2", "1", "", "3", ""];
  const boxCenters4 = [];

  for (let i = 0; i < 5; i++) {
    const bx = bX0 + i * (bW4 + bGap4);
    kit.addCard(p2, pres, L, bx, bY4, bW4, bH4, { border: "94A3B8", radius: 0.14 });
    const mid = bx + bW4 / 2;
    boxCenters4.push(mid);
    p2.addShape(pres.ShapeType.line, { x: mid, y: bY4 + bH4, w: 0, h: 0.14, line: { color: "64748B", width: 0.9 } });
    kit.addSignBox(p2, pres, L, mid - 0.21, bY4 + bH4 + 0.14, 0.42, sqVals4[i]);
  }
  // Box 1: 2 flowers
  kit.addImageFit(p2, path.join(A12, "p4_flower_pink.png"),   bX0 + 0.16, bY4 + 0.18, 0.80, 1.04);
  kit.addImageFit(p2, path.join(A11, "p7_flower_yellow.png"), bX0 + 0.16, bY4 + 1.34, 0.80, 1.08);
  // Box 3: 5 blue balloons (staggered neatly inside box)
  const bx3 = bX0 + 2 * (bW4 + bGap4);
  const pBal = path.join(A18, "p4_blue_balloon.png");
  [[0.08, 0.10], [0.58, 0.08], [0.34, 0.88], [0.08, 1.62], [0.58, 1.66]].forEach(([dx, dy]) => {
    kit.addImageFit(p2, pBal, bx3 + dx, bY4 + dy, 0.46, 0.84);
  });
  // Box 5: 4 single brown mushrooms (staggered neatly!)
  const bx5 = bX0 + 4 * (bW4 + bGap4);
  const pMush1 = path.join(A16, "p7_mush_brown_1.png");
  [[0.08, 0.36], [0.58, 0.14], [0.10, 1.46], [0.58, 1.66]].forEach(([dx, dy]) => {
    kit.addImageFit(p2, pMush1, bx5 + dx, bY4 + dy, 0.46, 0.78);
  });

  // Bottom 5 dice squares (1..5 dots)
  const dieSz = 0.48, dieGap = 0.22;
  const dieX0 = tx + (cardW - (5 * dieSz + 4 * dieGap)) / 2;
  const dieY = 9.52;
  for (let n = 1; n <= 5; n++) {
    drawDotDie(p2, pres, dieX0 + (n - 1) * (dieSz + dieGap), dieY, dieSz, n);
  }
  // Smooth soft curved example connector from Box 1's [2] to Die 2!
  const exX1 = boxCenters4[0] - 0.06;
  const exY1 = bY4 + bH4 + 0.54;
  const exX2 = dieX0 + 1 * (dieSz + dieGap) + dieSz / 2 + 0.06;
  p2.addImage({
    path: path.join(A18, "p4_soft_curve.png"),
    x: exX1, y: exY1, w: exX2 - exX1, h: dieY - exY1 + 0.04,
  });

  p2.addNotes(
    "#3 Answer key: 1 + 1 + 1 + 1 + 1 = 5; 5 - 1 - 1 - 1 = 2.\n" +
    "#4 Answer key: Box 1 has 2 flowers (connected to 2-dot die); Box 2 draw 1 object and connect to 1-dot die; Box 3 has 5 balloons (write 5, connect to 5-dot die); Box 4 draw 3 objects and connect to 3-dot die; Box 5 has 4 mushrooms (write 4, connect to 4-dot die)."
  );

  // =========================================================
  // PAGE 3 (RECTO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 3);

  // =========================================================
  // PAGE 4 (VERSO - HW): HW #1-#3 (original #5-#7)
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "homework");

  // HW #1 (orig #5): Compare the number of objects in the boxes using the < and > signs.
  tx = kit.addPrompt(p4, pres, L, g4.cx, 0.96, g4.cw, 1,
    "Compare the number of objects in the boxes using the < and > signs."
  );
  const pW5 = 2.06, pGap5 = 0.21, boxW5 = 0.96, boxH5 = 2.16;
  const rowY5 = 1.42;

  const drawPair5 = (col, nL, sym, nR, drawContent) => {
    const px = tx + col * (pW5 + pGap5);
    kit.addCard(p4, pres, L, px, rowY5, boxW5, boxH5, { border: "94A3B8", radius: 0.14 });
    kit.addCard(p4, pres, L, px + boxW5 + 0.14, rowY5, boxW5, boxH5, { border: "94A3B8", radius: 0.14 });
    if (drawContent) drawContent(px, px + boxW5 + 0.14);
    const midL = px + boxW5 / 2;
    const midR = px + boxW5 + 0.14 + boxW5 / 2;
    const midC = px + pW5 / 2;
    p4.addShape(pres.ShapeType.line, { x: midL, y: rowY5 + boxH5, w: 0, h: 0.12, line: { color: "64748B", width: 0.9 } });
    p4.addShape(pres.ShapeType.line, { x: midR, y: rowY5 + boxH5, w: 0, h: 0.12, line: { color: "64748B", width: 0.9 } });
    kit.addSignBox(p4, pres, L, midL - 0.20, rowY5 + boxH5 + 0.12, 0.40, nL);
    kit.addSignBox(p4, pres, L, midC - 0.20, rowY5 + boxH5 + 0.12, 0.40, sym);
    kit.addSignBox(p4, pres, L, midR - 0.20, rowY5 + boxH5 + 0.12, 0.40, nR);
  };

  // Pair 1: 5 brown mushrooms vs 4 strawberries (with 4 pairing lines!)
  const pStr = path.join(A10, "p6_1_strawberry.png");
  drawPair5(0, "", "", "", (lx, rx) => {
    const mCoords = [[0.06, 0.12], [0.50, 0.12], [0.06, 0.80], [0.50, 0.80], [0.28, 1.48]];
    mCoords.forEach(([dx, dy]) => kit.addImageFit(p4, pMush1, lx + dx, rowY5 + dy, 0.40, 0.54));
    const sCoords = [[0.44, 0.08], [0.10, 0.56], [0.46, 1.06], [0.16, 1.56]];
    sCoords.forEach(([dx, dy]) => kit.addImageFit(p4, pStr, rx + dx, rowY5 + dy, 0.42, 0.48));
    // 4 pairing lines connecting top 4 mushrooms to the 4 strawberries
    const lines = [
      [lx + 0.72, rowY5 + 0.34, rx + 0.46, rowY5 + 0.30],
      [lx + 0.32, rowY5 + 0.54, rx + 0.16, rowY5 + 0.78],
      [lx + 0.72, rowY5 + 1.12, rx + 0.48, rowY5 + 1.28],
      [lx + 0.32, rowY5 + 1.24, rx + 0.20, rowY5 + 1.76],
    ];
    for (const [x1, y1, x2, y2] of lines) {
      p4.addShape(pres.ShapeType.line, {
        x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1),
        flipV: y2 < y1,
        line: { color: "92400E", width: 1.0 },
      });
    }
  });
  // Pair 2: 3 pink flowers vs 2 butterflies
  drawPair5(1, "", "", "", (lx, rx) => {
    const pFl = path.join(A12, "p4_flower_pink.png");
    [[0.34, 0.10], [0.08, 0.76], [0.34, 1.44]].forEach(([dx, dy]) =>
      kit.addImageFit(p4, pFl, lx + dx, rowY5 + dy, 0.54, 0.62)
    );
    kit.addImageFit(p4, path.join(A11, "p2_butterfly_orange.png"), rx + 0.10, rowY5 + 0.22, 0.76, 0.78);
    kit.addImageFit(p4, path.join(A11, "p2_butterfly_pink.png"),   rx + 0.12, rowY5 + 1.18, 0.76, 0.78);
  });
  // Pair 3: Empty boxes with 3 [ ] 4
  drawPair5(2, "3", "", "4", null);

  kit.addHLine(p4, pres, L, g4.cx, 4.30, g4.cw);

  // HW #2 (orig #6): Draw lines and write down the answers:
  tx = kit.addPrompt(p4, pres, L, g4.cx, 4.46, g4.cw, 2,
    "Draw lines and write down the answers:",
    { isChallenge: isAdv }
  );
  kit.addCard(p4, pres, L, tx, 4.88, cardW, 2.94);

  const bxW6 = 2.02, bxH6 = 1.24;
  const lx6 = tx + 0.18, rx6 = tx + cardW - 0.18 - bxW6;
  const ty6 = 5.04, by6 = 6.44;
  // Top-left: 2 open umbrellas + 2 closed umbrellas (4 - 2 = 2)
  kit.addCard(p4, pres, L, lx6, ty6, bxW6, bxH6, { border: "94A3B8", radius: 0.12 });
  kit.addImageFit(p4, path.join(A18, "p6_umb_open_blue.png"),   lx6 + 0.12, ty6 + 0.06, 0.82, 0.56);
  kit.addImageFit(p4, path.join(A18, "p6_umb_open_yel.png"),    lx6 + 1.04, ty6 + 0.06, 0.84, 0.56);
  kit.addImageFit(p4, path.join(A18, "p6_umb_closed_yel.png"),  lx6 + 0.14, ty6 + 0.64, 0.82, 0.54);
  kit.addImageFit(p4, path.join(A18, "p6_umb_closed_blue.png"), lx6 + 1.06, ty6 + 0.64, 0.82, 0.54);

  // Bottom-left: 3 DISTINCT watercolor bunnies + 1 wolf (3 + 1 = 4)
  kit.addCard(p4, pres, L, lx6, by6, bxW6, bxH6, { border: "94A3B8", radius: 0.12 });
  kit.addImageFit(p4, path.join(A18, "p6_bunny_1.png"), lx6 + 0.10, by6 + 0.06, 0.58, 0.56);
  kit.addImageFit(p4, path.join(A18, "p6_bunny_2.png"), lx6 + 0.06, by6 + 0.62, 0.66, 0.56);
  kit.addImageFit(p4, path.join(A18, "p6_bunny_3.png"), lx6 + 0.72, by6 + 0.62, 0.64, 0.56);
  kit.addImageFit(p4, path.join(A18, "p6_wolf.png"),    lx6 + 0.94, by6 + 0.06, 0.98, 0.70);

  // Top-right: 2 bees on honey pot + 3 flying bees (2 + 3 = 5)
  kit.addCard(p4, pres, L, rx6, ty6, bxW6, bxH6, { border: "94A3B8", radius: 0.12 });
  const pBee = path.join(A18, "p6_bee.png");
  kit.addImageFit(p4, path.join(A18, "p6_honeypot.png"), rx6 + 0.14, ty6 + 0.52, 0.84, 0.64);
  kit.addImageFit(p4, pBee, rx6 + 0.14, ty6 + 0.34, 0.42, 0.34);
  kit.addImageFit(p4, pBee, rx6 + 0.54, ty6 + 0.42, 0.42, 0.34);
  kit.addImageFit(p4, pBee, rx6 + 1.00, ty6 + 0.08, 0.42, 0.34);
  kit.addImageFit(p4, pBee, rx6 + 1.48, ty6 + 0.14, 0.42, 0.34);
  kit.addImageFit(p4, pBee, rx6 + 1.38, ty6 + 0.58, 0.42, 0.34);

  // Bottom-right: 3 whole eggs + 1 hatching baby croc (4 - 1 = 3)
  kit.addCard(p4, pres, L, rx6, by6, bxW6, bxH6, { border: "94A3B8", radius: 0.12 });
  const pEgg = path.join(A18, "p1_egg.png");
  kit.addImageFit(p4, pEgg, rx6 + 0.08, by6 + 0.12, 0.40, 0.54);
  kit.addImageFit(p4, pEgg, rx6 + 0.84, by6 + 0.08, 0.40, 0.54);
  kit.addImageFit(p4, pEgg, rx6 + 1.50, by6 + 0.28, 0.40, 0.54);
  kit.addImageFit(p4, path.join(A18, "p6_croc.png"), rx6 + 0.50, by6 + 0.44, 0.94, 0.74);

  // Center 4 equations
  const eqs6 = [
    { txt: "3 + 1 =", ans: "4" },
    { txt: "4 − 2 =", ans: "" },
    { txt: "2 + 3 =", ans: "" },
    { txt: "4 − 1 =", ans: "" },
  ];
  const eqX = tx + 2.38;
  eqs6.forEach((e, i) => {
    const ey = 5.14 + i * 0.62;
    p4.addText(e.txt, {
      x: eqX, y: ey, w: 1.22, h: 0.42,
      fontFace: kit.HEAD_FONT, fontSize: 15.5, bold: true, color: L.heading,
      align: "right", valign: "middle", margin: 0, isTextBox: true,
    });
    kit.addSignBox(p4, pres, L, eqX + 1.30, ey, 0.42, e.ans);
  });
  // Smooth soft curved connector from `3 + 1 = [4]` to bottom-left box (3 bunnies + 1 wolf)
  p4.addImage({
    path: path.join(A18, "p6_soft_curve.png"),
    x: lx6 + bxW6 - 0.04, y: 5.26, w: 0.48, h: 1.90,
  });

  kit.addHLine(p4, pres, L, g4.cx, 8.00, g4.cw);

  // HW #3 (orig #7): Continue the pattern:
  tx = kit.addPrompt(p4, pres, L, g4.cx, 8.16, g4.cw, 3, "Continue the pattern:");
  kit.addCard(p4, pres, L, tx, 8.60, cardW, 1.54);
  kit.addImageFit(p4, path.join(A18, "p7_pattern_grid.png"), tx + 0.16, 8.76, cardW - 0.32, 1.22);

  p4.addNotes(
    "Homework #1 (orig #5) Answer key: 5 > 4 (mushrooms vs strawberries); 3 > 2 (flowers vs butterflies); draw 3 items and 4 items, write 3 < 4.\n" +
    "Homework #2 (orig #6) Answer key: 3 + 1 = 4 -> 3 bunnies + 1 wolf (example); 4 - 2 = 2 -> 4 umbrellas (2 open, 2 closed); 2 + 3 = 5 -> 2 bees on honey pot + 3 flying bees; 4 - 1 = 3 -> 4 eggs with 1 hatching baby crocodile.\n" +
    "Homework #3 (orig #7): Trace the solid and dashed tulip + inverted triangle motifs and continue across the grid."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson18_Before_and_After_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, "Lessons 11-20");
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

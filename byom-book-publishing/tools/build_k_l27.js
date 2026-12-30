/**
 * Builds Kindergarten Lesson 27: Digit and Number 7. (Regular + Advanced)
 * Source: Kindergarten_Lesson 27_Digit and number 7.pptx (#1-#8)
 *   Classwork (Pages 1-3): #1-#5
 *   Homework  (Pages 4-6): Divider + HW #1-#3 (original #6-#8)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A27 = path.join(ASSETS, "l27");
const A23 = path.join(ASSETS, "l23");
const A22 = path.join(ASSETS, "l22");
const A21 = path.join(ASSETS, "l21");
const A20 = path.join(ASSETS, "l20");
const A15 = path.join(ASSETS, "l15");
const A12 = path.join(ASSETS, "l12");
const A7  = path.join(ASSETS, "l7");

const LESSON_NUM = 27;
const LESSON_TITLE = "Digit and Number 7";

function drawDomino(slide, pres, x, y, w, h, leftN, rightN) {
  const hw = w / 2;
  slide.addShape(pres.ShapeType.rect, { x, y, w: hw, h, fill: { color: "FDBA74" }, line: { color: "1E293B", width: 1.2 } });
  slide.addShape(pres.ShapeType.rect, { x: x + hw, y, w: hw, h, fill: { color: "FDBA74" }, line: { color: "1E293B", width: 1.2 } });
  const pipPos = {
    1: [[0.5, 0.5]],
    2: [[0.26, 0.26], [0.74, 0.74]],
    3: [[0.24, 0.24], [0.5, 0.5], [0.76, 0.76]],
    4: [[0.26, 0.26], [0.74, 0.26], [0.26, 0.74], [0.74, 0.74]],
    5: [[0.24, 0.24], [0.76, 0.24], [0.5, 0.5], [0.24, 0.76], [0.76, 0.76]],
    6: [[0.25, 0.22], [0.75, 0.22], [0.25, 0.50], [0.75, 0.50], [0.25, 0.78], [0.75, 0.78]],
  };
  const r = Math.min(hw, h) * 0.17;
  for (const [ox, n] of [[x, leftN], [x + hw, rightN]]) {
    for (const [fx, fy] of pipPos[n]) {
      slide.addShape(pres.ShapeType.ellipse, { x: ox + fx * hw - r / 2, y: y + fy * h - r / 2, w: r, h: r, fill: { color: "111827" }, line: { type: "none" } });
    }
  }
}

function drawHoneycomb7(slide, pres, cx, cy, colors7) {
  // 7 flat-topped hexagons: 0=center, 1=top, 2=top-right, 3=bot-right, 4=bot, 5=bot-left, 6=top-left
  const w = 0.54, h = 0.47;
  const dx = w * 0.77, dy = h * 0.51;
  const offsets = [
    [0, 0],
    [0, -h],
    [dx, -dy],
    [dx, dy],
    [0, h],
    [-dx, dy],
    [-dx, -dy],
  ];
  offsets.forEach(([ox, oy], i) => {
    kit.drawGeo(slide, pres, "hexagon", cx + ox - w / 2, cy + oy - h / 2, w, h, colors7[i], "1E293B", 1.2);
  });
}

function drawFactRow(slide, pres, L, x, y, a, op, b, c) {
  const sz = 0.38;
  const putToken = (val, px) => {
    if (val === "") kit.addSignBox(slide, pres, L, px, y, sz, "");
    else slide.addText(val, { x: px, y, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  };
  putToken(a, x);
  slide.addText(op, { x: x + 0.38, y, w: 0.24, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  putToken(b, x + 0.62);
  slide.addText("=", { x: x + 1.00, y, w: 0.24, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  putToken(c, x + 1.26);
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Which is the seventh day of the week? Which is the seventh month of the year? What do you like about that month?"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.46, cardW, 3.30);

  // Number circles 1..7 across top
  for (let i = 0; i < 7; i++) {
    const cx = tx + 0.28 + i * 0.89;
    p1.addShape(pres.ShapeType.ellipse, {
      x: cx, y: 2.66, w: 0.72, h: 0.72,
      fill: { color: i === 6 ? "FEF2F2" : "EFF6FF" },
      line: { color: i === 6 ? "DC2626" : "1E293B", width: 1.3 },
    });
    p1.addText(String(i + 1), {
      x: cx, y: 2.66, w: 0.72, h: 0.72,
      fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: i === 6 ? "DC2626" : L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  }

  // Number line 6 + 1 = 7 on left, 3 dominoes (5|2, 4|3, 6|1) on right
  kit.addImageFit(p1, path.join(A27, "p1_nl_7.png"), tx + 0.18, 3.62, 3.74, 1.10);
  p1.addText("6 + 1 = 7", { x: tx + 0.50, y: 4.86, w: 3.00, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 19, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });

  drawDomino(p1, pres, tx + 4.10, 3.72, 1.10, 0.56, 5, 2);
  drawDomino(p1, pres, tx + 5.32, 3.72, 1.10, 0.56, 4, 3);
  drawDomino(p1, pres, tx + 4.70, 4.54, 1.10, 0.56, 6, 1);

  kit.addHLine(p1, pres, L, g1.cx, 6.00, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.18, g1.cw, 2, "Draw objects so that there are 7 of them in each picture:");
  kit.addCard(p1, pres, L, tx, 6.64, cardW, 3.22);

  const items2 = [
    { img: "p2_beads_6.png",    a: "6", b: "" },
    { img: "vase_5flowers.png", a: "",  b: "" },
    { img: "twig_3leaves.png",  a: "",  b: "" },
  ];
  items2.forEach((it, i) => {
    const bx = tx + 0.22 + i * 2.12;
    kit.addCard(p1, pres, L, bx, 6.84, 1.92, 2.08, { border: "3B82F6", radius: 0.14 });
    kit.addImageFit(p1, path.join(A27, it.img), bx + 0.10, 6.94, 1.72, 1.88);
    const ey = 9.14;
    if (it.a) {
      p1.addText(it.a, { x: bx + 0.36, y: ey, w: 0.42, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    } else {
      kit.addSignBox(p1, pres, L, bx + 0.36, ey, 0.44, "");
    }
    p1.addText("+", { x: bx + 0.82, y: ey, w: 0.28, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p1, pres, L, bx + 1.14, ey, 0.44, it.b);
  });

  p1.addNotes(
    "Lesson 27 Objectives: Introduce digit and number 7 (6+1=7), build 7-part fact families, identify polygons by counting sides, compare sets up to 7, use multi-step number lines, and complete ascending/descending number chains.\n\n" +
    "#1 Discussion: Sunday (or Saturday) is the 7th day of the week; July is the 7th month of the year.\n" +
    "#2 Answer key: 6 beads + 1 more = 7 (6 + 1); 5 flowers in vase + 2 more = 7 (5 + 2); 3 leaves on branch + 4 more = 7 (3 + 4)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 Honeycomb 7-Fact Families
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 3, "Solve the problems and complete each fact family for 7:");
  kit.addCard(p2, pres, L, tx, 1.44, cardW, 8.20);

  const B = "0284C7", Y = "FDE047", R = "EF4444", G = "16A34A";
  const combs = [
    { cols: [Y, B, B, B, B, B, B], eqs: [["1","+","6",""], ["6","+","1",""], ["7","−","1",""], ["7","−","6",""]] },
    { cols: [Y, R, Y, Y, R, Y, Y], eqs: [["2","+","5",""], ["5","+","",""],  ["7","−","2",""], ["","−","",""]] },
    { cols: [Y, G, G, Y, Y, Y, G], eqs: [["3","+","4",""], ["","+","",""],   ["7","−","3",""], ["","−","",""]] },
  ];
  combs.forEach((cb, i) => {
    const ry = 2.66 + i * 2.64;
    drawHoneycomb7(p2, pres, tx + 1.48, ry, cb.cols);
    cb.eqs.forEach((eq, j) => {
      drawFactRow(p2, pres, L, tx + 3.60, ry - 1.00 + j * 0.54, eq[0], eq[1], eq[2], eq[3]);
    });
    if (i < 2) kit.addHLine(p2, pres, L, tx + 0.24, ry + 1.32, cardW - 0.48);
  });

  p2.addNotes(
    "#3 Answer key:\n" +
    "Row 1 (1 yellow + 6 blue): 1+6=7, 6+1=7, 7-1=6, 7-6=1.\n" +
    "Row 2 (2 red + 5 yellow): 2+5=7, 5+2=7, 7-2=5, 7-5=2.\n" +
    "Row 3 (3 green + 4 yellow): 3+4=7, 4+3=7, 7-3=4, 7-4=3."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #4, #5
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 4,
    "Count the number of sides of each polygon, write the number in the circle, and name them:",
    { isChallenge: isAdv }
  );
  kit.addCard(p3, pres, L, tx, 1.56, cardW, 3.64);
  kit.addImageFit(p3, path.join(A27, "p4_polygons.png"), tx + 0.16, 2.02, cardW - 0.32, 2.70);

  kit.addHLine(p3, pres, L, g3.cx, 5.56, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 5.74, g3.cw, 5, "Continue the pattern:");
  kit.addCard(p3, pres, L, tx, 6.20, cardW, 2.50);
  kit.addImageFit(p3, path.join(A27, "p5_pattern_grid.png"), tx + 0.14, 6.66, cardW - 0.28, 1.56);

  p3.addNotes(
    "#4 Answer key (left to right): 4 (quadrilateral), 5 (concave pentagon), 6 (hexagon), 6 (concave hexagon).\n" +
    "#5 Pattern: Repeat large blue circle enclosing a red diamond, alternating with two yellow circles in top and bottom cells."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #6)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1, "Compare the number of objects in each box using <, =, or > symbols:");
  kit.addCard(p5, pres, L, tx, 1.44, cardW, 7.60);

  const pairW = 2.04, capW = 0.96, capH = 5.76, pairGap = 0.15;
  const pStartX = tx + (cardW - (3 * pairW + 2 * pairGap)) / 2;
  const capY = 1.82;
  const boxY = capY + capH + 0.38;

  const drawPairFrames = (px) => {
    kit.addCard(p5, pres, L, px, capY, capW, capH, { border: "3B82F6", radius: 0.16 });
    kit.addCard(p5, pres, L, px + capW + 0.12, capY, capW, capH, { border: "3B82F6", radius: 0.16 });
    p5.addShape(pres.ShapeType.line, { x: px + capW / 2, y: capY + capH, w: 0, h: 0.38, line: { color: "3B82F6", width: 1.2 } });
    p5.addShape(pres.ShapeType.line, { x: px + capW + 0.12 + capW / 2, y: capY + capH, w: 0, h: 0.38, line: { color: "3B82F6", width: 1.2 } });
    kit.addSignBox(p5, pres, L, px + capW / 2 - 0.24, boxY, 0.48, "");
    kit.addSignBox(p5, pres, L, px + pairW / 2 - 0.24, boxY, 0.48, "");
    kit.addSignBox(p5, pres, L, px + capW + 0.12 + capW / 2 - 0.24, boxY, 0.48, "");
  };

  // Pair 1: EXACT 7 leaves vs 6 watercolor ladybugs (7 > 6 - matches original L27 Slide 5!)
  const px1 = pStartX, rx1 = px1 + capW + 0.12;
  drawPairFrames(px1);
  const leaves7 = [
    [path.join(A21, "leaf_monstera.png"), 0.06, 0.14, 0.48, 0.56],
    [path.join(A21, "leaf_oval.png"),     0.44, 0.84, 0.46, 0.56],
    [path.join(A21, "leaf_maple.png"),    0.06, 1.56, 0.48, 0.56],
    [path.join(A27, "leaf_orange.png"),   0.46, 2.34, 0.44, 0.54],
    [path.join(A21, "leaf_oval.png"),     0.06, 3.12, 0.46, 0.56],
    [path.join(A27, "leaf_yellow.png"),   0.44, 3.92, 0.46, 0.56],
    [path.join(A27, "leaf_orange.png"),   0.10, 4.78, 0.48, 0.56],
  ];
  for (const [lp, dx, dy, w, h] of leaves7) kit.addImageFit(p5, lp, px1 + dx, capY + dy, w, h);

  const bugs6 = [
    [path.join(A23, "ladybug_1.png"), 0.06, 0.22],
    [path.join(A23, "ladybug_2.png"), 0.42, 1.06],
    [path.join(A23, "ladybug_3.png"), 0.08, 1.92],
    [path.join(A23, "ladybug_4.png"), 0.42, 2.82],
    [path.join(A23, "ladybug_5.png"), 0.08, 3.74],
    [path.join(A23, "ladybug_1.png"), 0.40, 4.66],
  ];
  for (const [bp, dx, dy] of bugs6) kit.addImageFit(p5, bp, rx1 + dx, capY + dy, 0.48, 0.56);

  // Pair 2: 5 caterpillars vs 3 distinct snails (5 > 3)
  const px2 = pStartX + pairW + pairGap, rx2 = px2 + capW + 0.12;
  drawPairFrames(px2);
  const cats5 = [
    path.join(A27, "caterpillar_1.png"),
    path.join(A27, "caterpillar_2.png"),
    path.join(A12, "p4_caterpillar.png"),
    path.join(A27, "caterpillar_1.png"),
    path.join(A27, "caterpillar_2.png"),
  ];
  cats5.forEach((cp, i) => kit.addImageFit(p5, cp, px2 + 0.08, capY + 0.24 + i * 1.08, 0.80, 0.84));
  const snails3 = [path.join(A27, "snail_1.png"), path.join(A27, "snail_2.png"), path.join(A20, "p1_snail.png")];
  snails3.forEach((sp, i) => kit.addImageFit(p5, sp, rx2 + 0.08, capY + 0.66 + i * 1.68, 0.80, 0.96));

  // Pair 3: 3 stacking rings vs EXACT 7 balls (3 red + 4 blue) (3 < 7 - matches original L27 Slide 5!)
  const px3 = pStartX + 2 * (pairW + pairGap), rx3 = px3 + capW + 0.12;
  drawPairFrames(px3);
  const pRing = path.join(A15, "p2_rings.png");
  for (let i = 0; i < 3; i++) kit.addImageFit(p5, pRing, px3 + 0.10, capY + 0.56 + i * 1.70, 0.76, 1.18);
  const pBlueB = path.join(A27, "ball_blue_stripe.png");
  const pRedB  = path.join(A22, "ball_cricket.png");
  const balls7 = [
    [pBlueB, 0.44, 0.16],
    [pRedB,  0.08, 0.90],
    [pRedB,  0.44, 1.68],
    [pBlueB, 0.08, 2.46],
    [pBlueB, 0.44, 3.24],
    [pRedB,  0.08, 4.02],
    [pBlueB, 0.44, 4.80],
  ];
  for (const [bp, dx, dy] of balls7) kit.addImageFit(p5, bp, rx3 + dx, capY + dy, 0.44, 0.46);

  p5.addNotes(
    "Homework #1 (orig #6) Answer key: Pair 1: 7 > 6 (7 leaves vs 6 ladybugs); Pair 2: 5 > 3 (5 caterpillars vs 3 snails); Pair 3: 3 < 7 (3 stacking rings vs 7 balls)."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #2 (orig #7), HW #3 (orig #8)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 2, "Calculate and fill in the empty squares using the number lines:");
  kit.addCard(p6, pres, L, tx, 1.44, cardW, 4.30);

  // 3 number lines left + matching equations right
  kit.addImageFit(p6, path.join(A27, "p7_nl_1.png"), tx + 0.18, 1.64, 3.84, 1.06);
  p6.addText("4 + 1 + 2 =", { x: tx + 4.18, y: 2.02, w: 1.56, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p6, pres, L, tx + 5.84, 2.02, 0.42, "");

  kit.addImageFit(p6, path.join(A27, "p7_nl_2.png"), tx + 0.18, 2.98, 3.84, 1.06);
  p6.addText("7 − 2 − 2 =", { x: tx + 4.18, y: 3.36, w: 1.56, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p6, pres, L, tx + 5.84, 3.36, 0.42, "");

  kit.addImageFit(p6, path.join(A27, "p7_nl_3.png"), tx + 0.18, 4.32, 3.84, 1.06);
  p6.addText("2 + 3 +", { x: tx + 4.12, y: 4.70, w: 0.96, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p6, pres, L, tx + 5.14, 4.70, 0.42, "");
  p6.addText("=", { x: tx + 5.58, y: 4.70, w: 0.24, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p6, pres, L, tx + 5.84, 4.70, 0.42, "");

  kit.addHLine(p6, pres, L, g6.cx, 6.02, g6.cw);

  tx = kit.addPrompt(p6, pres, L, g6.cx, 6.20, g6.cw, 3, "Fill in the empty circles in order:", { isChallenge: isAdv });
  kit.addCard(p6, pres, L, tx, 6.66, cardW, 2.98);
  kit.addImageFit(p6, path.join(A27, "p8_number_chains.png"), tx + 0.14, 7.06, cardW - 0.28, 2.18);

  p6.addNotes(
    "Homework #2 (orig #7) Answer key: 4+1+2 = 7; 7-2-2 = 3; 2+3+2 = 7.\n" +
    "Homework #3 (orig #8) Answer key: Top-left: 1, 2, 3, 4, 5, 6, 7; Bottom-left: 7, 6, 5, 4, 3, 2, 1; Right outer curved arch: 7, 6, 5, 4, 3, 2, 1; Inner C-loop: 0, 1, 2, 3, 4, 5, 6."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson27_Digit_and_Number_7_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, "Lessons 21-30");
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

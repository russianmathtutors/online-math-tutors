/**
 * Builds Kindergarten Lesson 25: Measurement of Length - Longer and Shorter. (Regular + Advanced)
 * Source: Kindergarten_Lesson 25_Measurement of length_longer and shorter .pptx (#1-#11)
 *   Classwork (Pages 1-4): #1-#8
 *   Homework  (Pages 5-7): Divider + HW #1-#3 (original #9-#11)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A25 = path.join(ASSETS, "l25");
const A24 = path.join(ASSETS, "l24");
const A23 = path.join(ASSETS, "l23");
const A22 = path.join(ASSETS, "l22");
const A21 = path.join(ASSETS, "l21");
const A18 = path.join(ASSETS, "l18");
const A17 = path.join(ASSETS, "l17");
const A15 = path.join(ASSETS, "l15");
const A14 = path.join(ASSETS, "l14");
const A13 = path.join(ASSETS, "l13");
const A12 = path.join(ASSETS, "l12");
const A11 = path.join(ASSETS, "l11");
const A10 = path.join(ASSETS, "l10");
const A4  = path.join(ASSETS, "l4");

const LESSON_NUM = 25;
const LESSON_TITLE = "Measurement of Length: Longer and Shorter";

function drawDieSquare(slide, pres, x, y, sz, n) {
  slide.addShape(pres.ShapeType.roundRect, {
    x, y, w: sz, h: sz, rectRadius: 0.14,
    fill: { color: "FFFFFF" }, line: { color: "3B82F6", width: 1.3 },
  });
  if (!n) return;
  const coords = {
    1: [[0.5, 0.5]],
    2: [[0.26, 0.26], [0.74, 0.74]],
    3: [[0.24, 0.24], [0.5, 0.5], [0.76, 0.76]],
    4: [[0.26, 0.26], [0.74, 0.26], [0.26, 0.74], [0.74, 0.74]],
    5: [[0.24, 0.24], [0.76, 0.24], [0.5, 0.5], [0.24, 0.76], [0.76, 0.76]],
    6: [[0.22, 0.26], [0.50, 0.26], [0.78, 0.26], [0.22, 0.74], [0.50, 0.74], [0.78, 0.74]],
  }[n];
  const r = sz * 0.17;
  for (const [fx, fy] of coords) {
    slide.addShape(pres.ShapeType.ellipse, {
      x: x + fx * sz - r / 2, y: y + fy * sz - r / 2, w: r, h: r,
      fill: { color: "111827" }, line: { type: "none" },
    });
  }
}

function drawTapeDiagram(slide, pres, L, x, y, w, splitFrac, leftLbl, rightLbl, topLbl) {
  // Horizontal segment + 3 vertical ticks + curved top brace
  slide.addShape(pres.ShapeType.line, { x, y, w, h: 0, line: { color: "1E293B", width: 1.5 } });
  const sx = x + w * splitFrac;
  for (const tx of [x, sx, x + w]) {
    slide.addShape(pres.ShapeType.line, { x: tx, y: y - 0.08, w: 0, h: 0.16, line: { color: "1E293B", width: 1.4 } });
  }
  slide.addShape(pres.ShapeType.arc, { x, y: y - 0.22, w, h: 0.44, angleRange: [180, 360], line: { color: "475569", width: 1.1 } });
  if (topLbl) {
    slide.addText(topLbl, { x, y: y - 0.52, w, h: 0.28, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  }
  if (leftLbl) {
    slide.addText(leftLbl, { x, y: y + 0.08, w: w * splitFrac, h: 0.28, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  }
  if (rightLbl) {
    slide.addText(rightLbl, { x: sx, y: y + 0.08, w: w * (1 - splitFrac), h: 0.28, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  }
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

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1, "Who is taller? Who is shorter?");
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.34, cardW, 3.10);

  kit.addCard(p1, pres, L, tx + 0.22, 2.54, 2.98, 2.70, { border: "3B82F6", radius: 0.16 });
  kit.addImageFit(p1, path.join(A25, "p1_pair_left.png"), tx + 0.34, 2.64, 2.74, 2.50);

  kit.addCard(p1, pres, L, tx + 3.40, 2.54, 2.98, 2.70, { border: "3B82F6", radius: 0.16 });
  kit.addImageFit(p1, path.join(A25, "p1_pair_right.png"), tx + 3.52, 2.64, 2.74, 2.50);

  kit.addHLine(p1, pres, L, g1.cx, 5.70, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 5.88, g1.cw, 2,
    "Measure the length of a table with hand-spans, cubits, and arms-length."
  );
  kit.addCard(p1, pres, L, tx, 6.36, cardW, 3.52);

  const units = [
    ["Hand-Span", "p2_hand_span.png"],
    ["Cubit", "p2_cubit.png"],
    ["Arms-Length", "p2_arms_length.png"],
  ];
  units.forEach(([lbl, img], i) => {
    const ux = tx + 0.20 + i * 2.12;
    kit.addCard(p1, pres, L, ux + 0.16, 6.56, 1.66, 0.38, { border: "3B82F6", fill: "EFF6FF", radius: 0.10 });
    p1.addText(lbl, { x: ux + 0.16, y: 6.56, w: 1.66, h: 0.38, fontFace: kit.HEAD_FONT, fontSize: 12, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addImageFit(p1, path.join(A25, img), ux + 0.06, 7.06, 1.88, 2.62);
  });

  p1.addNotes(
    "Lesson 25 Objectives: Compare heights (taller/shorter), explore non-standard length units (hand-span, cubit, arms-length) and standard centimeters, review spatial prepositions, compare sets, and read part-whole tape diagrams.\n\n" +
    "#1 Answer key: Left box: the boy in the cap is taller, the girl in the orange dress is shorter. Right box: the girl with the phone is taller, the boy in the red shirt is shorter.\n" +
    "#2 Hands-on activity: Have students measure their desk with hand-spans, cubits, and arms-length and notice that bigger units give smaller counts."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 3,
    "Come up with a story using the words: on, under, above, behind, in front, right, and left."
  );
  kit.addCard(p2, pres, L, tx, 1.56, cardW, 4.56);
  kit.addImageFit(p2, path.join(A25, "p3_kitchen.png"), tx + 0.18, 1.72, cardW - 0.36, 4.24);

  kit.addHLine(p2, pres, L, g2.cx, 6.40, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 6.58, g2.cw, 4, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 7.04, cardW, 2.50);
  kit.addImageFit(p2, path.join(A25, "p4_pattern_grid.png"), tx + 0.14, 7.50, cardW - 0.28, 1.56);

  p2.addNotes(
    "#3 Spatial vocabulary check: Cat is ON the stool; ball is UNDER the stool; kettle is ON the stove; framed picture is ABOVE the stove; stove is BEHIND the cat; rabbit is IN FRONT of the counter / to the RIGHT of the cat; yellow door is on the LEFT; trash bin is on the RIGHT.\n" +
    "#4 Pattern: Alternate blue hourglass (yellow top) and yellow hourglass (blue top), with red circles between them."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5, #6
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 5, "Draw dots in the empty boxes if needed:");
  kit.addCard(p3, pres, L, tx, 1.44, cardW, 3.36);

  const dotEqs = [
    { x: tx + 0.26, y: 1.74, a: 5, op: "+", b: 0, c: 6 },
    { x: tx + 3.46, y: 1.74, a: 0, op: "−", b: 2, c: 2 },
    { x: tx + 0.26, y: 3.34, a: 0, op: "+", b: 3, c: 5 },
    { x: tx + 3.46, y: 3.34, a: 6, op: "−", b: 0, c: 6 },
  ];
  for (const de of dotEqs) {
    drawDieSquare(p3, pres, de.x, de.y, 0.72, de.a);
    p3.addText(de.op, { x: de.x + 0.74, y: de.y, w: 0.30, h: 0.72, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    drawDieSquare(p3, pres, de.x + 1.06, de.y, 0.72, de.b);
    p3.addText("=", { x: de.x + 1.80, y: de.y, w: 0.30, h: 0.72, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    drawDieSquare(p3, pres, de.x + 2.12, de.y, 0.72, de.c);
  }

  kit.addHLine(p3, pres, L, g3.cx, 5.06, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 5.24, g3.cw, 6,
    "How many red, blue, yellow, and green measuring sticks fit in the line segment? What do you notice?",
    { isChallenge: isAdv }
  );
  kit.addCard(p3, pres, L, tx, 5.82, cardW, 3.84);
  kit.addImageFit(p3, path.join(A25, "p6_yardsticks.png"), tx + 0.18, 6.26, cardW - 0.36, 2.94);

  p3.addNotes(
    "#5 Answer key: 5 + 1 = 6; 4 - 2 = 2; 2 + 3 = 5; 6 - 0 = 6 (leave empty box blank with 0 dots!).\n" +
    "#6 Answer key: Red = 6, Blue = 4, Yellow = 3, Green = 2. Key takeaway: All four line segments have the SAME length, so the longer the measuring unit, the fewer units fit!"
  );

  // =========================================================
  // PAGE 4 (VERSO - CW): #7, #8
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "classwork");

  tx = kit.addPrompt(p4, pres, L, g4.cx, 0.98, g4.cw, 7, "Calculate and check if your answers are correct using a number line:");
  kit.addCard(p4, pres, L, tx, 1.44, cardW, 3.46);

  const eqs7 = [
    ["2 + 1 =", 0, 0], ["6 − 2 =", 1, 0], ["2 − 1 + 3 =", 2, 0],
    ["4 − 3 =", 0, 1], ["3 + 2 =", 1, 1], ["2 + 4 − 1 =", 2, 1],
  ];
  for (const [txt, col, row] of eqs7) {
    const ex = tx + 0.18 + col * 2.14;
    const ey = 1.72 + row * 0.78;
    p4.addText(txt, { x: ex, y: ey, w: 1.44, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p4, pres, L, ex + 1.52, ey, 0.44, "");
  }
  kit.addImageFit(p4, path.join(A25, "p7_nl_plain.png"), tx + 0.34, 3.58, cardW - 0.68, 1.06);

  kit.addHLine(p4, pres, L, g4.cx, 5.18, g4.cw);

  tx = kit.addPrompt(p4, pres, L, g4.cx, 5.36, g4.cw, 8, "Fill in the empty spaces:");
  kit.addCard(p4, pres, L, tx, 5.82, cardW, 3.92);

  const b8w = 1.98, b8h = 2.52, b8g = 0.16;
  const b8x0 = tx + (cardW - (3 * b8w + 2 * b8g)) / 2;
  const b8y = 6.10;

  // Box 1: 5 strawberries + 1 orange -> 5 + [ ]
  kit.addCard(p4, pres, L, b8x0, b8y, b8w, b8h, { border: "3B82F6", radius: 0.16 });
  const pStr1 = path.join(A10, "p6_1_strawberry.png");
  const pStr2 = path.join(A11, "p7_strawberry_2.png");
  kit.addImageFit(p4, pStr1, b8x0 + 0.10, b8y + 0.16, 0.56, 0.78);
  kit.addImageFit(p4, pStr2, b8x0 + 0.70, b8y + 0.14, 0.56, 0.78);
  kit.addImageFit(p4, path.join(A25, "orange.png"), b8x0 + 1.30, b8y + 0.24, 0.58, 0.66);
  kit.addImageFit(p4, pStr2, b8x0 + 0.10, b8y + 1.36, 0.56, 0.78);
  kit.addImageFit(p4, pStr1, b8x0 + 0.70, b8y + 1.44, 0.56, 0.78);
  kit.addImageFit(p4, pStr2, b8x0 + 1.30, b8y + 1.38, 0.56, 0.78);
  kit.addSignBox(p4, pres, L, b8x0 + 0.36, b8y + b8h + 0.28, 0.48, "5");
  p4.addText("+", { x: b8x0 + 0.86, y: b8y + b8h + 0.28, w: 0.26, h: 0.48, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, b8x0 + 1.14, b8y + b8h + 0.28, 0.48, "");

  // Box 2: 2 chocolate bars + 4 candies -> [ ] + [ ]
  const bx2 = b8x0 + b8w + b8g;
  kit.addCard(p4, pres, L, bx2, b8y, b8w, b8h, { border: "3B82F6", radius: 0.16 });
  kit.addImageFit(p4, path.join(A24, "chocolate.png"), bx2 + 0.12, b8y + 0.20, 0.76, 0.90);
  kit.addImageFit(p4, path.join(A24, "chocolate.png"), bx2 + 0.12, b8y + 1.34, 0.76, 0.90);
  const pCan1 = path.join(A4, "p9_candy.png"), pCan2 = path.join(A24, "candy_blue.png");
  kit.addImageFit(p4, pCan1, bx2 + 0.94, b8y + 0.24, 0.46, 0.54);
  kit.addImageFit(p4, pCan2, bx2 + 1.44, b8y + 0.42, 0.46, 0.54);
  kit.addImageFit(p4, pCan2, bx2 + 0.94, b8y + 1.38, 0.46, 0.54);
  kit.addImageFit(p4, pCan1, bx2 + 1.44, b8y + 1.56, 0.46, 0.54);
  kit.addSignBox(p4, pres, L, bx2 + 0.36, b8y + b8h + 0.28, 0.48, "");
  p4.addText("+", { x: bx2 + 0.86, y: b8y + b8h + 0.28, w: 0.26, h: 0.48, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, bx2 + 1.14, b8y + b8h + 0.28, 0.48, "");

  // Box 3: 3 loaves of bread + 3 pretzels -> [ ] + [ ]
  const bx3 = b8x0 + 2 * (b8w + b8g);
  kit.addCard(p4, pres, L, bx3, b8y, b8w, b8h, { border: "3B82F6", radius: 0.16 });
  const pBrd = path.join(A18, "p1_bread.png");
  const pPrt = path.join(A11, "p7_pretzel.png");
  kit.addImageFit(p4, pBrd, bx3 + 0.10, b8y + 0.18, 0.72, 0.64);
  kit.addImageFit(p4, pBrd, bx3 + 0.10, b8y + 0.92, 0.72, 0.64);
  kit.addImageFit(p4, pBrd, bx3 + 0.14, b8y + 1.66, 0.72, 0.64);
  kit.addImageFit(p4, pPrt, bx3 + 1.12, b8y + 0.18, 0.74, 0.64);
  kit.addImageFit(p4, pPrt, bx3 + 1.12, b8y + 0.92, 0.74, 0.64);
  kit.addImageFit(p4, pPrt, bx3 + 1.06, b8y + 1.66, 0.74, 0.64);
  kit.addSignBox(p4, pres, L, bx3 + 0.36, b8y + b8h + 0.28, 0.48, "");
  p4.addText("+", { x: bx3 + 0.86, y: b8y + b8h + 0.28, w: 0.26, h: 0.48, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, bx3 + 1.14, b8y + b8h + 0.28, 0.48, "");

  p4.addNotes(
    "#7 Answer key: 2+1=3, 4-3=1, 6-2=4, 3+2=5, 2-1+3=4, 2+4-1=5.\n" +
    "#8 Answer key: 5 + 1 (5 strawberries + 1 orange = 6); 2 + 4 (2 chocolate bars + 4 candies = 6); 3 + 3 (3 loaves of bread + 3 pretzels = 6)."
  );

  // =========================================================
  // PAGE 5 (RECTO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 5);

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #1 (orig #9)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 1, "Compare the number of objects in each box using <, =, or > symbols:");
  kit.addCard(p6, pres, L, tx, 1.44, cardW, 7.60);

  const pairW = 2.04, capW = 0.96, capH = 5.76, pairGap = 0.15;
  const pStartX = tx + (cardW - (3 * pairW + 2 * pairGap)) / 2;
  const capY = 1.82;
  const boxY = capY + capH + 0.38;

  const drawPairFrames = (px) => {
    kit.addCard(p6, pres, L, px, capY, capW, capH, { border: "3B82F6", radius: 0.16 });
    kit.addCard(p6, pres, L, px + capW + 0.12, capY, capW, capH, { border: "3B82F6", radius: 0.16 });
    p6.addShape(pres.ShapeType.line, { x: px + capW / 2, y: capY + capH, w: 0, h: 0.38, line: { color: "3B82F6", width: 1.2 } });
    p6.addShape(pres.ShapeType.line, { x: px + capW + 0.12 + capW / 2, y: capY + capH, w: 0, h: 0.38, line: { color: "3B82F6", width: 1.2 } });
    kit.addSignBox(p6, pres, L, px + capW / 2 - 0.24, boxY, 0.48, "");
    kit.addSignBox(p6, pres, L, px + pairW / 2 - 0.24, boxY, 0.48, "");
    kit.addSignBox(p6, pres, L, px + capW + 0.12 + capW / 2 - 0.24, boxY, 0.48, "");
  };

  // Pair 1: 5 balls (3 red + 2 footballs) vs 3 balls (2 red + 1 football) -> 5 > 3
  const px1 = pStartX, rx1 = px1 + capW + 0.12;
  drawPairFrames(px1);
  kit.addImageFit(p6, path.join(A22, "ball_cricket.png"), px1 + 0.14, capY + 0.24, 0.66, 0.66);
  kit.addImageFit(p6, path.join(A25, "football.png"),     px1 + 0.10, capY + 1.22, 0.76, 0.62);
  kit.addImageFit(p6, path.join(A25, "football.png"),     px1 + 0.10, capY + 2.34, 0.76, 0.62);
  kit.addImageFit(p6, path.join(A22, "ball_cricket.png"), px1 + 0.14, capY + 3.44, 0.66, 0.66);
  kit.addImageFit(p6, path.join(A22, "ball_cricket.png"), px1 + 0.14, capY + 4.62, 0.66, 0.66);
  kit.addImageFit(p6, path.join(A25, "football.png"),     rx1 + 0.10, capY + 0.74, 0.76, 0.62);
  kit.addImageFit(p6, path.join(A22, "ball_cricket.png"), rx1 + 0.14, capY + 2.48, 0.66, 0.66);
  kit.addImageFit(p6, path.join(A22, "ball_cricket.png"), rx1 + 0.14, capY + 4.24, 0.66, 0.66);

  // Pair 2: 3 distinct birds vs 3 distinct sheep -> 3 = 3
  const px2 = pStartX + pairW + pairGap, rx2 = px2 + capW + 0.12;
  drawPairFrames(px2);
  kit.addImageFit(p6, path.join(A23, "hummingbird.png"),  px2 + 0.08, capY + 0.50, 0.80, 0.90);
  kit.addImageFit(p6, path.join(A23, "bird_swallow.png"), px2 + 0.08, capY + 2.36, 0.80, 0.90);
  kit.addImageFit(p6, path.join(A23, "bird_blue.png"),    px2 + 0.08, capY + 4.22, 0.80, 0.90);
  kit.addImageFit(p6, path.join(A22, "sheep_1.png"),      rx2 + 0.08, capY + 0.50, 0.80, 0.94);
  kit.addImageFit(p6, path.join(A25, "sheep_2.png"),      rx2 + 0.08, capY + 2.36, 0.80, 0.94);
  kit.addImageFit(p6, path.join(A25, "sheep_3.png"),      rx2 + 0.08, capY + 4.22, 0.80, 0.94);

  // Pair 3: 4 toys (rings, red car, drum, sailboat) vs 5 candles -> 4 < 5
  const px3 = pStartX + 2 * (pairW + pairGap), rx3 = px3 + capW + 0.12;
  drawPairFrames(px3);
  kit.addImageFit(p6, path.join(A15, "p2_rings.png"),    px3 + 0.12, capY + 0.34, 0.72, 0.96);
  kit.addImageFit(p6, path.join(A4,  "p9_car.png"),      px3 + 0.08, capY + 1.84, 0.80, 0.74);
  kit.addImageFit(p6, path.join(A12, "p8_drum.png"),     px3 + 0.12, capY + 3.12, 0.72, 0.82);
  kit.addImageFit(p6, path.join(A15, "p2_sailboat.png"), px3 + 0.08, capY + 4.44, 0.80, 0.96);
  kit.addImageFit(p6, path.join(A21, "candle_4.png"),    rx3 + 0.18, capY + 0.18, 0.60, 0.92);
  kit.addImageFit(p6, path.join(A21, "candle_2.png"),    rx3 + 0.18, capY + 1.24, 0.60, 0.94);
  kit.addImageFit(p6, path.join(A21, "candle_1.png"),    rx3 + 0.16, capY + 2.34, 0.64, 0.92);
  kit.addImageFit(p6, path.join(A21, "candle_3.png"),    rx3 + 0.16, capY + 3.44, 0.64, 0.96);
  kit.addImageFit(p6, path.join(A21, "candle_2.png"),    rx3 + 0.18, capY + 4.60, 0.60, 0.94);

  p6.addNotes(
    "Homework #1 (orig #9) Answer key: Pair 1: 5 > 3 (5 balls vs 3 balls); Pair 2: 3 = 3 (3 birds vs 3 sheep); Pair 3: 4 < 5 (4 toys vs 5 candles)."
  );

  // =========================================================
  // PAGE 7 (RECTO - HW): HW #2 (orig #10), HW #3 (orig #11)
  // =========================================================
  const p7 = pres.addSlide({ masterName });
  const g7 = kit.addPageChrome(p7, pres, L, LESSON_NUM, LESSON_TITLE, 7, "homework");

  tx = kit.addPrompt(p7, pres, L, g7.cx, 0.98, g7.cw, 2,
    "Make up stories about the pictures and look at the diagrams. Finish the charts and calculate:"
  );
  kit.addCard(p7, pres, L, tx, 1.56, cardW, 4.10);

  const d10w = 1.98, d10h = 1.88, d10g = 0.16;
  const d10x0 = tx + (cardW - (3 * d10w + 2 * d10g)) / 2;
  const d10y = 1.80;

  // Box 1: 2 green apples + 3 pears (2 + 3 = _)
  kit.addCard(p7, pres, L, d10x0, d10y, d10w, d10h, { border: "3B82F6", radius: 0.14 });
  kit.addImageFit(p7, path.join(A14, "p11_apple_green.png"), d10x0 + 0.12, d10y + 0.16, 0.56, 0.62);
  kit.addImageFit(p7, path.join(A14, "p11_apple_green.png"), d10x0 + 0.14, d10y + 1.04, 0.56, 0.62);
  kit.addImageFit(p7, path.join(A10, "p6_1_pear.png"), d10x0 + 0.74, d10y + 0.14, 0.54, 0.74);
  kit.addImageFit(p7, path.join(A25, "pear_2.png"),    d10x0 + 1.34, d10y + 0.34, 0.54, 0.74);
  kit.addImageFit(p7, path.join(A10, "p6_1_pear.png"), d10x0 + 0.88, d10y + 1.04, 0.54, 0.74);
  drawTapeDiagram(p7, pres, L, d10x0 + 0.12, 4.30, 1.74, 0.40, "2", "3", "?");
  p7.addText("2 + 3 =", { x: d10x0 + 0.12, y: 4.94, w: 1.06, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p7, pres, L, d10x0 + 1.24, 4.94, 0.42, "");

  // Box 2: 3 distinct mice + 1 orange cat (3 + 1 = _)
  const x10_2 = d10x0 + d10w + d10g;
  kit.addCard(p7, pres, L, x10_2, d10y, d10w, d10h, { border: "3B82F6", radius: 0.14 });
  kit.addImageFit(p7, path.join(A17, "p3_mouse_1.png"), x10_2 + 0.08, d10y + 0.14, 0.56, 0.64);
  kit.addImageFit(p7, path.join(A17, "p3_mouse_2.png"), x10_2 + 0.94, d10y + 0.08, 0.52, 0.58);
  kit.addImageFit(p7, path.join(A17, "p3_mouse_3.png"), x10_2 + 1.38, d10y + 1.06, 0.54, 0.66);
  kit.addImageFit(p7, path.join(A11, "p7_cat.png"),     x10_2 + 0.48, d10y + 0.64, 0.90, 1.10);
  drawTapeDiagram(p7, pres, L, x10_2 + 0.12, 4.30, 1.74, 0.72, "3", "1", "?");
  p7.addText("3 + 1 =", { x: x10_2 + 0.12, y: 4.94, w: 1.06, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p7, pres, L, x10_2 + 1.24, 4.94, 0.42, "");

  // Box 3: 3 ships + 3 rowboats (3 + 3 = _)
  const x10_3 = d10x0 + 2 * (d10w + d10g);
  kit.addCard(p7, pres, L, x10_3, d10y, d10w, d10h, { border: "3B82F6", radius: 0.14 });
  for (let i = 0; i < 3; i++) {
    kit.addImageFit(p7, path.join(A13, "p7_ship.png"),    x10_3 + 0.08 + i * 0.62, d10y + 0.18, 0.58, 0.72);
    kit.addImageFit(p7, path.join(A13, "p7_rowboat.png"), x10_3 + 0.08 + i * 0.62, d10y + 1.08, 0.58, 0.60);
  }
  drawTapeDiagram(p7, pres, L, x10_3 + 0.12, 4.30, 1.74, 0.50, "3", "3", "?");
  p7.addText("3 + 3 =", { x: x10_3 + 0.12, y: 4.94, w: 1.06, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p7, pres, L, x10_3 + 1.24, 4.94, 0.42, "");

  kit.addHLine(p7, pres, L, g7.cx, 5.92, g7.cw);

  // HW #3 (orig #11): Physically EXACT 6.0 cm (2.3622 in) segment split at 2.0 cm (0.7874 in) + 4.0 cm (1.5748 in)!
  tx = kit.addPrompt(p7, pres, L, g7.cx, 6.10, g7.cw, 3,
    "Measure the line segment and its parts with a centimeter ruler. Fill in the empty squares:",
    { isChallenge: isAdv }
  );
  kit.addCard(p7, pres, L, tx, 6.66, cardW, 3.16);

  const cm = 1 / 2.54; // 0.393700787 in per cm!
  const segX = tx + 0.46, segY = 8.22;
  const segW = 6 * cm; // EXACT 6.00 cm printed!
  const splitW = 2 * cm; // EXACT 2.00 cm left, 4.00 cm right!
  p7.addShape(pres.ShapeType.line, { x: segX, y: segY, w: segW, h: 0, line: { color: "1E293B", width: 1.8 } });
  for (const sx of [segX, segX + splitW, segX + segW]) {
    p7.addShape(pres.ShapeType.line, { x: sx, y: segY - 0.10, w: 0, h: 0.20, line: { color: "1E293B", width: 1.6 } });
  }
  p7.addShape(pres.ShapeType.arc, { x: segX, y: segY - 0.28, w: segW, h: 0.56, angleRange: [180, 360], line: { color: "475569", width: 1.1 } });

  // Top whole box + "cm"
  kit.addSignBox(p7, pres, L, segX + segW / 2 - 0.44, segY - 0.80, 0.40, "");
  p7.addText("cm", { x: segX + segW / 2 + 0.02, y: segY - 0.80, w: 0.54, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  // Bottom part 1 (2 cm) + part 2 (4 cm)
  kit.addSignBox(p7, pres, L, segX + 0.02, segY + 0.24, 0.40, "");
  p7.addText("cm", { x: segX + 0.46, y: segY + 0.24, w: 0.46, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p7, pres, L, segX + splitW + 0.36, segY + 0.24, 0.40, "");
  p7.addText("cm", { x: segX + splitW + 0.80, y: segY + 0.24, w: 0.46, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });

  // 4 cm equations on right
  const cmEqs = ["2 cm + 4 cm =", "4 cm + 2 cm =", "6 cm − 2 cm =", "6 cm − 4 cm ="];
  cmEqs.forEach((eq, i) => {
    const ey = 6.96 + i * 0.66;
    p7.addText(eq, { x: tx + 3.26, y: ey, w: 2.02, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 14.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p7, pres, L, tx + 5.36, ey, 0.42, "");
    p7.addText("cm", { x: tx + 5.84, y: ey, w: 0.56, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  });

  p7.addNotes(
    "Homework #2 (orig #10) Answer key: 2+3=5 (2 apples + 3 pears); 3+1=4 (3 mice + 1 cat); 3+3=6 (3 ships + 3 rowboats).\n" +
    "Homework #3 (orig #11) Answer key: Exact printed segment length = 6 cm (parts 2 cm and 4 cm). Equations: 2+4=6 cm, 4+2=6 cm, 6-2=4 cm, 6-4=2 cm."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson25_Measurement_of_Length_Longer_and_Shorter_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, "Lessons 21-30");
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

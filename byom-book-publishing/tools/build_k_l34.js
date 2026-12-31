/**
 * Builds Kindergarten Lesson 34: Volume: Measurement and Comparison. (Regular + Advanced)
 * Source: Kindergarten_Lesson 34_Volume_measurement and comparison of volume.pptx (#1-#9)
 *   Classwork (Pages 1-3): #1-#6
 *   Homework  (Pages 4-6): Divider + HW #1-#3 (original #7-#9)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A34 = path.join(ASSETS, "l34");

const LESSON_NUM = 34;
const LESSON_TITLE = "Volume: Measurement and Comparison";
const LESSON_FOLDER = "Lessons 31-40";

function drawDotCard(slide, pres, x, y, w, h, n) {
  slide.addShape(pres.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.14,
    fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.5 },
  });
  const pos = {
    1: [[0.50, 0.50]],
    1.1: [[0.78, 0.76]],
    2: [[0.22, 0.24], [0.78, 0.76]],
    3: [[0.22, 0.24], [0.50, 0.50], [0.78, 0.76]],
    4: [[0.22, 0.24], [0.78, 0.24], [0.22, 0.76], [0.78, 0.76]],
    5: [[0.22, 0.24], [0.78, 0.24], [0.50, 0.50], [0.22, 0.76], [0.78, 0.76]],
    6: [[0.20, 0.24], [0.50, 0.24], [0.80, 0.24], [0.20, 0.76], [0.50, 0.76], [0.80, 0.76]],
  }[n] || [];
  const r = 0.12;
  for (const [fx, fy] of pos) {
    slide.addShape(pres.ShapeType.ellipse, { x: x + fx * w - r / 2, y: y + fy * h - r / 2, w: r, h: r, fill: { color: "111827" }, line: { type: "none" } });
  }
}

function drawShapePill(slide, pres, x, y, w, h, shapes, dashed = false) {
  slide.addShape(pres.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.14,
    fill: { color: "FFFFFF" },
    line: { color: "38BDF8", width: 1.5, dashType: dashed ? "dash" : "solid" },
  });
  if (!shapes || shapes.length === 0) return;
  const n = shapes.length;
  const sz = Math.min(0.46, (w - 0.24) / n - 0.08);
  const gap = (w - n * sz) / (n + 1);
  shapes.forEach(([kind, col], i) => {
    const sx = x + gap + i * (sz + gap);
    const sy = y + (h - sz) / 2;
    kit.drawGeo(slide, pres, kind, sx, sy, sz, sz, col, "1E293B", 1.3);
  });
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

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.86, g1.cw, 1,
    "The yellow pitcher could fit seven glasses of milk, and the blue pitcher could fit eight glasses. Circle the pitcher with the greatest volume in red."
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.66, cardW, 3.16);
  kit.addImageFit(p1, path.join(A34, "p1_pitchers_scene.png"), tx + 0.20, 2.78, cardW - 0.40, 2.92);

  kit.addHLine(p1, pres, L, g1.cx, 6.08, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.30, g1.cw, 2, "Find the mistakes. Draw additional dots if needed:");
  kit.addCard(p1, pres, L, tx, 6.80, cardW, 3.06);

  const dotEqs = [
    { x: tx + 0.22, y: 7.12, a: 4, op: "+", b: 1.1, c: 6 },
    { x: tx + 3.52, y: 7.12, a: 2, op: "+", b: 3,   c: 4 },
    { x: tx + 0.22, y: 8.54, a: 5, op: "-", b: 2,   c: 2 },
    { x: tx + 3.52, y: 8.54, a: 3, op: "-", b: 1,   c: 1 },
  ];
  dotEqs.forEach(({ x, y, a, op, b, c }) => {
    drawDotCard(p1, pres, x, y, 0.72, 0.80, a);
    p1.addText(op, { x: x + 0.72, y, w: 0.30, h: 0.80, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    drawDotCard(p1, pres, x + 1.02, y, 0.72, 0.80, b);
    p1.addText("=", { x: x + 1.74, y, w: 0.30, h: 0.80, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    drawDotCard(p1, pres, x + 2.04, y, 0.72, 0.80, c);
  });

  p1.addNotes(
    "Page 1 - Classwork (#1-#2):\n" +
    "- #1: Circle the tall blue pitcher in red (8 glasses > 7 glasses).\n" +
    "- #2: Top-left: draw 1 dot on the second card (4 + 2 = 6). Top-right: draw 1 dot on the answer card (2 + 3 = 5). Bottom-left: draw 1 dot on the answer card (5 - 2 = 3). Bottom-right: draw 1 dot on the answer card (3 - 1 = 2)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4, #5
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.10, g2.cw, 3,
    "Count the number of squares. Color the shapes that have the same volume with the same color:"
  );
  kit.addCard(p2, pres, L, tx, 1.66, cardW, 2.18);
  kit.addImageFit(p2, path.join(A34, "p3_cubes_1.png"), tx + 0.30, 1.84, 1.80, 1.82);
  kit.addImageFit(p2, path.join(A34, "p3_cubes_2.png"), tx + 2.38, 1.78, 1.94, 1.94);
  kit.addImageFit(p2, path.join(A34, "p3_cubes_3.png"), tx + 4.54, 1.80, 1.86, 1.88);

  kit.addHLine(p2, pres, L, g2.cx, 4.06, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.24, g2.cw, 4,
    "Which bucket will the boy use to fill up the brown barrel with fewer tries?"
  );
  kit.addCard(p2, pres, L, tx, 4.74, cardW, 2.24);
  const floorY = 6.80;
  kit.addImageFit(p2, path.join(A34, "boy_cap.png"),     tx + 0.38, floorY - 1.90, 1.36, 1.92, "center", "bottom");
  kit.addImageFit(p2, path.join(A34, "bucket_blue.png"), tx + 2.02, floorY - 1.16, 1.04, 1.18, "center", "bottom");
  kit.addImageFit(p2, path.join(A34, "bucket_red.png"),  tx + 3.28, floorY - 0.80, 0.86, 0.82, "center", "bottom");
  kit.addImageFit(p2, path.join(A34, "barrel_wood.png"), tx + 4.46, floorY - 1.66, 1.66, 1.68, "center", "bottom");

  kit.addHLine(p2, pres, L, g2.cx, 7.18, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 7.36, g2.cw, 5, "Continue drawing steps on the number line and solve:");
  kit.addCard(p2, pres, L, tx, 7.82, cardW, 2.26);

  // Two stacked large 4.02" number lines + equations on right for huge, bold ticks!
  kit.addImageFit(p2, path.join(A34, "p5_nl_3p2.png"), tx + 0.20, 7.88, 4.02, 1.10);
  p2.addText("3 + 2 + 2 =", { x: tx + 4.30, y: 8.26, w: 1.50, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p2, pres, L, tx + 5.88, 8.26, 0.44, "");

  kit.addImageFit(p2, path.join(A34, "p5_nl_7.png"), tx + 0.20, 9.10, 4.02, 0.86);
  p2.addText("7 + 1 - 4 =", { x: tx + 4.30, y: 9.32, w: 1.50, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p2, pres, L, tx + 5.88, 9.32, 0.44, "");

  p2.addNotes(
    "Page 2 - Classwork (#3-#5):\n" +
    "- #3: Left solid = 7 cubes, middle solid = 8 cubes, right solid = 7 cubes. Color the left and right solids the same color.\n" +
    "- #4: The larger blue bucket holds more water, so it fills the wooden barrel in fewer tries.\n" +
    "- #5: 3 + 2 + 2 = 7 (hop +2 to 5, then +2 to 7); 7 + 1 - 4 = 4 (hop +1 to 8, then -4 back to 4)."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #6
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.18, g3.cw, 6, "Compare the number of objects in each box using < = > symbols:");
  kit.addCard(p3, pres, L, tx, 1.72, cardW, 5.20);

  const by = 5.96;
  // Pair 1 (example): p6_example_pair.png at exact 1.96x3.16 matching Pairs 2 & 3 dead-flush!
  kit.addImageFit(p3, path.join(A34, "p6_example_pair.png"), tx + 0.20, 2.06, 1.96, 3.16);
  p3.addShape(pres.ShapeType.line, { x: tx + 0.65, y: 5.22, w: 0, h: 0.74, line: { color: "38BDF8", width: 1.3 } });
  p3.addShape(pres.ShapeType.line, { x: tx + 1.67, y: 5.22, w: 0, h: 0.74, line: { color: "38BDF8", width: 1.3 } });
  kit.addSignBox(p3, pres, L, tx + 0.43, by, 0.44, "4");
  kit.addSignBox(p3, pres, L, tx + 0.94, by, 0.44, ">");
  kit.addSignBox(p3, pres, L, tx + 1.45, by, 0.44, "3");

  // Pair 2: 4 vertical rects vs 6 semicircles (4 < 6)
  const q2x = tx + 2.34;
  p3.addShape(pres.ShapeType.roundRect, { x: q2x, y: 2.06, w: 0.92, h: 3.16, rectRadius: 0.16, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.5 } });
  p3.addShape(pres.ShapeType.roundRect, { x: q2x + 1.00, y: 2.06, w: 0.92, h: 3.16, rectRadius: 0.16, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.5 } });
  [[0.10, 2.26], [0.48, 2.86], [0.10, 3.44], [0.48, 4.02]].forEach(([dx, ry]) => {
    p3.addShape(pres.ShapeType.rect, { x: q2x + dx, y: ry, w: 0.32, h: 0.96, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.5 } });
  });
  for (let i = 0; i < 6; i++) {
    const sx = (i % 2 === 0) ? q2x + 1.08 : q2x + 1.24;
    kit.addImageFit(p3, path.join(A34, "semicircle_dome.png"), sx, 2.24 + i * 0.48, 0.62, 0.36);
  }
  p3.addShape(pres.ShapeType.line, { x: q2x + 0.46, y: 5.22, w: 0, h: 0.74, line: { color: "38BDF8", width: 1.3 } });
  p3.addShape(pres.ShapeType.line, { x: q2x + 1.46, y: 5.22, w: 0, h: 0.74, line: { color: "38BDF8", width: 1.3 } });
  kit.addSignBox(p3, pres, L, q2x + 0.24, by, 0.44, "");
  kit.addSignBox(p3, pres, L, q2x + 0.74, by, 0.44, "");
  kit.addSignBox(p3, pres, L, q2x + 1.24, by, 0.44, "");

  // Pair 3: 3 squares vs 5 tilted ovals (3 < 5)
  const q3x = tx + 4.46;
  p3.addShape(pres.ShapeType.roundRect, { x: q3x, y: 2.06, w: 0.92, h: 3.16, rectRadius: 0.16, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.5 } });
  p3.addShape(pres.ShapeType.roundRect, { x: q3x + 1.00, y: 2.06, w: 0.92, h: 3.16, rectRadius: 0.16, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.5 } });
  [[0.38, 2.38], [0.12, 3.36], [0.36, 4.38]].forEach(([dx, sy]) => {
    kit.drawGeo(p3, pres, "square", q3x + dx, sy, 0.40, 0.40, "FFFFFF", "1E293B", 1.5);
  });
  for (let i = 0; i < 5; i++) {
    p3.addShape(pres.ShapeType.ellipse, { x: q3x + 1.12, y: 2.26 + i * 0.56, w: 0.68, h: 0.36, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.4 }, rotate: -22 });
  }
  p3.addShape(pres.ShapeType.line, { x: q3x + 0.46, y: 5.22, w: 0, h: 0.74, line: { color: "38BDF8", width: 1.3 } });
  p3.addShape(pres.ShapeType.line, { x: q3x + 1.46, y: 5.22, w: 0, h: 0.74, line: { color: "38BDF8", width: 1.3 } });
  kit.addSignBox(p3, pres, L, q3x + 0.24, by, 0.44, "");
  kit.addSignBox(p3, pres, L, q3x + 0.74, by, 0.44, "");
  kit.addSignBox(p3, pres, L, q3x + 1.24, by, 0.44, "");

  p3.addNotes(
    "Page 3 - Classwork #6:\n" +
    "- Pair 1 = 4 > 3 (example). Pair 2 = 4 < 6 (4 rectangles vs 6 semicircles). Pair 3 = 3 < 5 (3 squares vs 5 ovals)."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #7), HW #2 (orig #8)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.12, g5.cw, 1,
    "Find the missing numbers. Check if your solution is correct using a number line."
  );
  kit.addCard(p5, pres, L, tx, 1.66, cardW, 3.84);

  // 4 equations in 2x2 roomy grid on left + cute sheep with laptop on right + 0..8 number line below!
  const eqRow = (ex, ey, tok1, op, tok2, res) => {
    const sz = 0.42;
    const put = (v, px) => {
      if (v === "") kit.addSignBox(p5, pres, L, px, ey, sz, "");
      else p5.addText(v, { x: px, y: ey, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    };
    put(tok1, ex);
    p5.addText(op, { x: ex + 0.42, y: ey, w: 0.24, h: sz, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    put(tok2, ex + 0.66);
    p5.addText("=", { x: ex + 1.08, y: ey, w: 0.24, h: sz, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    put(res, ex + 1.34);
  };
  eqRow(tx + 0.36, 1.94, "3", "+", "", "3");
  eqRow(tx + 2.52, 1.94, "",  "+", "2", "8");
  eqRow(tx + 0.36, 2.74, "8", "-", "", "3");
  eqRow(tx + 2.52, 2.74, "5", "+", "", "8");

  kit.addImageFit(p5, path.join(A34, "sheep_laptop.png"), tx + 4.58, 1.88, 1.80, 1.80);
  kit.addImageFit(p5, path.join(A34, "p7_nl_0_8.png"), tx + 0.26, 3.92, 5.20, 1.24);

  kit.addHLine(p5, pres, L, g5.cx, 5.82, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 6.08, g5.cw, 2, "Continue the pattern:");
  kit.addCard(p5, pres, L, tx, 6.58, cardW, 2.66);
  kit.addImageFit(p5, path.join(A34, "p8_pattern_grid.png"), tx + 0.14, 6.84, cardW - 0.28, 2.14);

  p5.addNotes(
    "Page 5 - Homework #1-#2 (original #7-#8):\n" +
    "- HW #1 (extended number line to 0..8 so 8 can be checked): 3 + 0 = 3, 6 + 2 = 8, 8 - 5 = 3, 5 + 3 = 8.\n" +
    "- HW #2: Continue tracing the stepped blue wave line and alternating lower/upper red circles."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #3 (orig #9)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 1.16, g6.cw, 3,
    "Draw the missing shapes. What do you notice? How to find the whole and how to find the parts?"
  );
  kit.addCard(p6, pres, L, tx, 1.78, cardW, 5.96);

  const PART_A = [["triangle", "FDE047"], ["circle", "16A34A"]];
  const PART_B = [["triangle", "EF2424"], ["square", "1D6FB8"]];
  const WHOLE  = [...PART_A, ...PART_B];

  // Row 1: [ ] + [red tri, blue sq] = [whole]
  const ry1 = 2.16;
  drawShapePill(p6, pres, tx + 0.20, ry1, 1.48, 0.78, [], true);
  p6.addText("+", { x: tx + 1.70, y: ry1, w: 0.34, h: 0.78, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawShapePill(p6, pres, tx + 2.06, ry1, 1.48, 0.78, PART_B);
  p6.addText("=", { x: tx + 3.56, y: ry1, w: 0.34, h: 0.78, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawShapePill(p6, pres, tx + 3.92, ry1, 2.48, 0.78, WHOLE);

  // Row 2: [       ] - [yellow tri, green circ] = [red tri, blue sq]
  const ry2 = 3.44;
  drawShapePill(p6, pres, tx + 0.20, ry2, 2.48, 0.78, [], true);
  p6.addText("-", { x: tx + 2.70, y: ry2, w: 0.34, h: 0.78, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawShapePill(p6, pres, tx + 3.06, ry2, 1.48, 0.78, PART_A);
  p6.addText("=", { x: tx + 4.56, y: ry2, w: 0.34, h: 0.78, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawShapePill(p6, pres, tx + 4.92, ry2, 1.48, 0.78, PART_B);

  // Row 3 (FIXED source leftover-squares bug -> empty dashed result box!): [whole] - [yellow tri, green circ] = [ ]
  const ry3 = 4.94;
  drawShapePill(p6, pres, tx + 0.20, ry3, 2.48, 0.78, WHOLE);
  p6.addText("-", { x: tx + 2.70, y: ry3, w: 0.34, h: 0.78, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawShapePill(p6, pres, tx + 3.06, ry3, 1.48, 0.78, PART_A);
  p6.addText("=", { x: tx + 4.56, y: ry3, w: 0.34, h: 0.78, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawShapePill(p6, pres, tx + 4.92, ry3, 1.48, 0.78, [], true);

  // Row 4: [red tri, blue sq] + [ ] = [whole]
  const ry4 = 6.22;
  drawShapePill(p6, pres, tx + 0.20, ry4, 1.48, 0.78, PART_B);
  p6.addText("+", { x: tx + 1.70, y: ry4, w: 0.34, h: 0.78, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawShapePill(p6, pres, tx + 2.06, ry4, 1.48, 0.78, [], true);
  p6.addText("=", { x: tx + 3.56, y: ry4, w: 0.34, h: 0.78, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawShapePill(p6, pres, tx + 3.92, ry4, 2.48, 0.78, WHOLE);

  p6.addNotes(
    "Page 6 - Homework #3 (original #9, fixed stray source squares in Row 3 right box to an empty drawing box):\n" +
    "- Row 1: draw yellow triangle + green circle (part = whole - other part).\n" +
    "- Row 2: draw all 4 shapes (whole = part + part).\n" +
    "- Row 3: draw red triangle + blue square (part = whole - other part).\n" +
    "- Row 4: draw yellow triangle + green circle (part = whole - other part)."
  );

  const suffix = isAdv ? "Advanced" : "Regular";
  const outPath = kit.outPathFor(levelKey, `RMT_BYOM_Kindergarten_Lesson34_Volume_Measurement_and_Comparison_${suffix}.pptx`, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

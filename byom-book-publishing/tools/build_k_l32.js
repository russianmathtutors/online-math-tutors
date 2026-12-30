/**
 * Builds Kindergarten Lesson 32: Digit and Number 8. (Regular + Advanced)
 * Source: Kindergarten_Lesson 32_Digit and number 8.pptx (#1-#10)
 *   Classwork (Pages 1-3): #1-#6
 *   Homework  (Pages 4-6): Divider + HW #1-#4 (original #7-#10)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A32 = path.join(ASSETS, "l32");
const A29 = path.join(ASSETS, "l29");
const A30 = path.join(ASSETS, "l30");

const LESSON_NUM = 32;
const LESSON_TITLE = "Digit and Number 8";
const LESSON_FOLDER = "Lessons 31-40";

function drawDotCard(slide, pres, x, y, w, h, n) {
  slide.addShape(pres.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.14,
    fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.5 },
  });
  if (!n) return;
  const pos = {
    4: [[0.22, 0.24], [0.78, 0.24], [0.22, 0.76], [0.78, 0.76]],
    5: [[0.22, 0.24], [0.78, 0.24], [0.50, 0.50], [0.22, 0.76], [0.78, 0.76]],
    6: [[0.20, 0.24], [0.50, 0.24], [0.80, 0.24], [0.20, 0.76], [0.50, 0.76], [0.80, 0.76]],
  }[n] || [];
  const r = 0.14;
  for (const [fx, fy] of pos) {
    slide.addShape(pres.ShapeType.ellipse, { x: x + fx * w - r / 2, y: y + fy * h - r / 2, w: r, h: r, fill: { color: "111827" }, line: { type: "none" } });
  }
}

function drawFactRow(slide, pres, L, x, y, a, op, b, c) {
  const sz = 0.40;
  const put = (val, px) => {
    if (val === "") kit.addSignBox(slide, pres, L, px, y, sz, "");
    else slide.addText(val, { x: px, y, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  };
  put(a, x);
  slide.addText(op, { x: x + 0.40, y, w: 0.24, h: sz, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  put(b, x + 0.64);
  slide.addText("=", { x: x + 1.04, y, w: 0.24, h: sz, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  put(c, x + 1.30);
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

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.86, g1.cw, 1, "Draw lines and write down the answers:");
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.34, cardW, 2.32);

  // Two stacked large 4.08" number lines + equations on right for huge kid-friendly ticks!
  kit.addImageFit(p1, path.join(A32, "p1_nl_5.png"), tx + 0.22, 2.48, 4.08, 0.94);
  p1.addText("5 + 1 + 2 =", { x: tx + 4.38, y: 2.72, w: 1.44, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p1, pres, L, tx + 5.90, 2.72, 0.44, "");

  kit.addImageFit(p1, path.join(A32, "p1_nl_8.png"), tx + 0.22, 3.58, 4.08, 0.94);
  p1.addText("8 - 2 - 3 =", { x: tx + 4.38, y: 3.82, w: 1.44, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p1, pres, L, tx + 5.90, 3.82, 0.44, "");

  kit.addHLine(p1, pres, L, g1.cx, 4.92, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 5.14, g1.cw, 2,
    "The weight of the duck is 1 kg. The rabbit weighs 3 kg. Who is lighter? Who is heavier? How to make their weights equal? Fill in the empty squares:"
  );
  kit.addCard(p1, pres, L, tx, 5.96, cardW, 4.02);

  // Left scale: tilted right-down (Duck 1 kg on high left pan, Rabbit 3 kg on low right pan)
  const sc1 = kit.addImageFit(p1, path.join(A29, "scale_right_down.png"), tx + 0.24, 7.36, 2.86, 1.14);
  const l1PanY = sc1.y + sc1.h * 0.258;
  const r1PanY = sc1.y + sc1.h * 0.462;
  kit.addImageFit(p1, path.join(A32, "duck.png"), sc1.x + sc1.w * 0.08, l1PanY - 1.06, 0.98, 1.08, "center", "bottom");
  kit.addImageFit(p1, path.join(A32, "rabbit.png"), sc1.x + sc1.w * 0.59, r1PanY - 1.16, 1.02, 1.18, "center", "bottom");

  // Left equations stacked on 2 roomy rows with generous 0.42" writing boxes!
  const ey1 = 8.70, ey2 = 9.26;
  kit.addSignBox(p1, pres, L, tx + 0.58, ey1, 0.42, "");
  p1.addText("kg  <", { x: tx + 1.04, y: ey1, w: 0.58, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p1, pres, L, tx + 1.66, ey1, 0.42, "");
  p1.addText("kg", { x: tx + 2.14, y: ey1, w: 0.34, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "left", valign: "middle", margin: 0, isTextBox: true });

  kit.addSignBox(p1, pres, L, tx + 0.58, ey2, 0.42, "");
  p1.addText("kg  >", { x: tx + 1.04, y: ey2, w: 0.58, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p1, pres, L, tx + 1.66, ey2, 0.42, "");
  p1.addText("kg", { x: tx + 2.14, y: ey2, w: 0.34, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "left", valign: "middle", margin: 0, isTextBox: true });

  // Right scale: level balanced (Rabbit 3 kg on left pan, Duck 1 kg + 2 kg weight on right pan)
  const sc2 = kit.addImageFit(p1, path.join(A29, "scale_level.png"), tx + 3.48, 7.36, 2.86, 1.14);
  const balPanY = sc2.y + sc2.h * 0.358;
  kit.addImageFit(p1, path.join(A32, "rabbit.png"), sc2.x + sc2.w * 0.08, balPanY - 1.16, 1.00, 1.18, "center", "bottom");
  kit.addImageFit(p1, path.join(A30, "weight_2.png"), sc2.x + sc2.w * 0.54, balPanY - 0.56, 0.46, 0.58, "center", "bottom");
  kit.addImageFit(p1, path.join(A32, "duck.png"), sc2.x + sc2.w * 0.67, balPanY - 1.04, 0.90, 1.06, "center", "bottom");

  // Right equation with generous 0.42" boxes!
  const eyR = 8.96;
  kit.addSignBox(p1, pres, L, tx + 3.60, eyR, 0.42, "");
  p1.addText("kg +", { x: tx + 4.06, y: eyR, w: 0.50, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p1, pres, L, tx + 4.60, eyR, 0.42, "");
  p1.addText("kg = 3 kg", { x: tx + 5.06, y: eyR, w: 1.24, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "left", valign: "middle", margin: 0, isTextBox: true });

  p1.addNotes(
    "Page 1 - Classwork (#1-#2):\n" +
    "- #1: 5 + 1 + 2 = 8 (hop +1 to 6, then +2 to 8); 8 - 2 - 3 = 3 (hop -2 to 6, then -3 to 3).\n" +
    "- #2: The duck (1 kg) is lighter; the rabbit (3 kg) is heavier. 1 kg < 3 kg, 3 kg > 1 kg. Add a 2 kg weight to the duck's side: 1 kg + 2 kg = 3 kg (or 2 kg + 1 kg = 3 kg)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.12, g2.cw, 3, 'Game: "Mirror."');
  kit.addCard(p2, pres, L, tx, 1.62, cardW, 2.86);
  kit.addImageFit(p2, path.join(A32, "p3_mirror_circles.png"), tx + 0.24, 1.84, 2.48, 2.42);
  kit.addImageFit(p2, path.join(A32, "p3_mirror_octagons.png"), tx + 2.94, 1.84, 3.44, 2.42);

  kit.addHLine(p2, pres, L, g2.cx, 4.72, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.94, g2.cw, 4, "Compare the number of objects in each box using < = > symbols:");
  kit.addCard(p2, pres, L, tx, 5.44, cardW, 4.52);

  // Pair 1 (example): p4_example_pair.png + 4 < 7
  kit.addImageFit(p2, path.join(A32, "p4_example_pair.png"), tx + 0.20, 5.66, 1.96, 2.76);
  const by = 8.92;
  kit.addSignBox(p2, pres, L, tx + 0.36, by, 0.44, "4");
  kit.addSignBox(p2, pres, L, tx + 0.96, by, 0.44, "<");
  kit.addSignBox(p2, pres, L, tx + 1.56, by, 0.44, "7");
  p2.addShape(pres.ShapeType.line, { x: tx + 0.58, y: 8.42, w: 0, h: 0.50, line: { color: "38BDF8", width: 1.3 } });
  p2.addShape(pres.ShapeType.line, { x: tx + 1.78, y: 8.42, w: 0, h: 0.50, line: { color: "38BDF8", width: 1.3 } });

  // Pair 2: 3 tall rectangles vs 4 semicircles (3 < 4)
  const p2x = tx + 2.34;
  p2.addShape(pres.ShapeType.roundRect, { x: p2x, y: 5.72, w: 0.92, h: 2.66, rectRadius: 0.16, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.5 } });
  p2.addShape(pres.ShapeType.roundRect, { x: p2x + 1.00, y: 5.72, w: 0.92, h: 2.66, rectRadius: 0.16, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.5 } });
  p2.addShape(pres.ShapeType.rect, { x: p2x + 0.09, y: 6.42, w: 0.33, h: 1.12, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.5 } });
  p2.addShape(pres.ShapeType.rect, { x: p2x + 0.50, y: 5.88, w: 0.33, h: 1.12, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.5 } });
  p2.addShape(pres.ShapeType.rect, { x: p2x + 0.50, y: 7.14, w: 0.33, h: 1.12, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.5 } });
  for (let i = 0; i < 4; i++) {
    kit.addImageFit(p2, path.join(A32, "semicircle_dome.png"), p2x + 1.10, 5.96 + i * 0.60, 0.72, 0.44);
  }
  p2.addShape(pres.ShapeType.line, { x: p2x + 0.46, y: 8.38, w: 0, h: 0.54, line: { color: "38BDF8", width: 1.3 } });
  p2.addShape(pres.ShapeType.line, { x: p2x + 1.46, y: 8.38, w: 0, h: 0.54, line: { color: "38BDF8", width: 1.3 } });
  kit.addSignBox(p2, pres, L, p2x + 0.24, by, 0.44, "");
  kit.addSignBox(p2, pres, L, p2x + 0.74, by, 0.44, "");
  kit.addSignBox(p2, pres, L, p2x + 1.24, by, 0.44, "");

  // Pair 3: 4 squares vs 3 triangles (4 > 3)
  const p3x = tx + 4.46;
  p2.addShape(pres.ShapeType.roundRect, { x: p3x, y: 5.72, w: 0.92, h: 2.66, rectRadius: 0.16, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.5 } });
  p2.addShape(pres.ShapeType.roundRect, { x: p3x + 1.00, y: 5.72, w: 0.92, h: 2.66, rectRadius: 0.16, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.5 } });
  [[0.12, 5.94], [0.46, 6.46], [0.12, 7.08], [0.46, 7.72]].forEach(([dx, sy]) => {
    kit.drawGeo(p2, pres, "square", p3x + dx, sy, 0.36, 0.36, "FFFFFF", "1E293B", 1.5);
  });
  [[1.14, 5.94], [1.44, 6.84], [1.14, 7.68]].forEach(([dx, ty]) => {
    kit.drawGeo(p2, pres, "triangle", p3x + dx, ty, 0.42, 0.42, "FFFFFF", "1E293B", 1.5);
  });
  p2.addShape(pres.ShapeType.line, { x: p3x + 0.46, y: 8.38, w: 0, h: 0.54, line: { color: "38BDF8", width: 1.3 } });
  p2.addShape(pres.ShapeType.line, { x: p3x + 1.46, y: 8.38, w: 0, h: 0.54, line: { color: "38BDF8", width: 1.3 } });
  kit.addSignBox(p2, pres, L, p3x + 0.24, by, 0.44, "");
  kit.addSignBox(p2, pres, L, p3x + 0.74, by, 0.44, "");
  kit.addSignBox(p2, pres, L, p3x + 1.24, by, 0.44, "");

  p2.addNotes(
    "Page 2 - Classwork (#3-#4):\n" +
    "- #3 Mirror Game (corrected left top row to true mirror reflection: Red, Blue | Blue, Red): Left right-half rows = [Blue, Red], [Red, Blue], [Blue, Red]. Right right-half rows = [Green, Red, Yellow], [Red, Blue, Red], [Yellow, Red, Green].\n" +
    "- #4: Pair 1 = 4 < 7 (example). Pair 2 = 3 < 4. Pair 3 = 4 > 3."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5, #6
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.14, g3.cw, 5, "Draw dots on empty sides and fill in the blank squares:");
  kit.addCard(p3, pres, L, tx, 1.66, cardW, 3.04);

  const dPairs = [{ n: 6, label: "6" }, { n: 4, label: "4" }, { n: 5, label: "5" }];
  dPairs.forEach((dp, i) => {
    const dx = tx + 0.22 + i * 2.12;
    drawDotCard(p3, pres, dx, 2.02, 0.88, 0.96, dp.n);
    drawDotCard(p3, pres, dx + 1.00, 2.02, 0.88, 0.96, 0);
    p3.addText(`${dp.label} +`, { x: dx + 0.04, y: 3.60, w: 0.56, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p3, pres, L, dx + 0.66, 3.60, 0.44, "");
    p3.addText("= 8", { x: dx + 1.16, y: 3.60, w: 0.64, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "left", valign: "middle", margin: 0, isTextBox: true });
  });

  kit.addHLine(p3, pres, L, g3.cx, 5.04, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 5.34, g3.cw, 6, "Continue the pattern:");
  kit.addCard(p3, pres, L, tx, 5.84, cardW, 2.74);
  kit.addImageFit(p3, path.join(A32, "p6_pattern_grid.png"), tx + 0.14, 6.12, cardW - 0.28, 2.18);

  p3.addNotes(
    "Page 3 - Classwork (#5-#6):\n" +
    "- #5: 6 + 2 = 8 (draw 2 dots), 4 + 4 = 8 (draw 4 dots), 5 + 3 = 8 (draw 3 dots).\n" +
    "- #6: Continue the alternating green-roof/red-house and cyan/yellow inverted-triangle pattern."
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

  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.12, g5.cw, 1, "Finish drawing the charts and fill in the empty squares:");
  kit.addCard(p5, pres, L, tx, 1.62, cardW, 4.18);

  // 3 picture boxes + matched whole-part charts + equations (un-swapped so mushrooms=5-1, leaves=4+4, apples=7-3!)
  const boxW = 2.02, boxH = 1.64, boxY = 1.84;
  for (let i = 0; i < 3; i++) {
    const bx = tx + 0.16 + i * 2.14;
    p5.addShape(pres.ShapeType.roundRect, { x: bx, y: boxY, w: boxW, h: boxH, rectRadius: 0.16, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.4 } });
  }
  // Box 1: 4 brown mushrooms + 1 red fly-agaric = 5 -> chart 5 / 1 & ?, 5 - 1 = [ ]
  const m1x = tx + 0.16;
  [[0.10, 0.72], [0.42, 0.16], [1.14, 0.12], [1.46, 0.74]].forEach(([dx, dy]) => {
    kit.addImageFit(p5, path.join(A32, "mush_brown.png"), m1x + dx, boxY + dy, 0.48, 0.68);
  });
  kit.addImageFit(p5, path.join(A32, "mush_red.png"), m1x + 0.74, boxY + 0.80, 0.56, 0.72);
  kit.addImageFit(p5, path.join(A32, "p7_chart_mush.png"), m1x + 0.08, 3.68, 1.86, 0.90);
  p5.addText("5 - 1 =", { x: m1x + 0.22, y: 4.86, w: 0.96, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p5, pres, L, m1x + 1.24, 4.86, 0.44, "");

  // Box 2: 4 yellow maple leaves + 4 green leaves = 8 -> chart ? / 4 & 4, 4 + 4 = [ ]
  const m2x = tx + 2.30;
  [[0.12, 0.12], [0.60, 0.24], [1.06, 0.88], [1.50, 0.88]].forEach(([dx, dy]) => {
    kit.addImageFit(p5, path.join(A32, "leaf_yellow.png"), m2x + dx, boxY + dy, 0.46, 0.64);
  });
  [[1.04, 0.12], [1.50, 0.12], [0.14, 0.88], [0.60, 0.88]].forEach(([dx, dy]) => {
    kit.addImageFit(p5, path.join(A32, "leaf_green.png"), m2x + dx, boxY + dy, 0.46, 0.64);
  });
  kit.addImageFit(p5, path.join(A32, "p7_chart_leaf.png"), m2x + 0.08, 3.68, 1.86, 0.90);
  p5.addText("4 + 4 =", { x: m2x + 0.22, y: 4.86, w: 0.96, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p5, pres, L, m2x + 1.24, 4.86, 0.44, "");

  // Box 3: 4 whole red apples + 3 bitten red apples = 7 -> chart 7 / 3 & ?, 7 - 3 = [ ]
  const m3x = tx + 4.44;
  [[0.12, 0.12], [0.78, 0.12], [0.12, 0.92], [0.64, 0.86]].forEach(([dx, dy]) => {
    kit.addImageFit(p5, path.join(A32, "apple_whole.png"), m3x + dx, boxY + dy, 0.48, 0.58);
  });
  [[1.36, 0.16], [1.14, 0.96], [1.54, 0.72]].forEach(([dx, dy]) => {
    kit.addImageFit(p5, path.join(A32, "apple_bitten.png"), m3x + dx, boxY + dy, 0.44, 0.56);
  });
  kit.addImageFit(p5, path.join(A32, "p7_chart_apple.png"), m3x + 0.08, 3.68, 1.86, 0.90);
  p5.addText("7 - 3 =", { x: m3x + 0.22, y: 4.86, w: 0.96, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p5, pres, L, m3x + 1.24, 4.86, 0.44, "");

  kit.addHLine(p5, pres, L, g5.cx, 6.06, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 6.28, g5.cw, 2,
    "Replace stars with + or - symbols. Check if your answers are correct using the number line."
  );
  kit.addCard(p5, pres, L, tx, 6.84, cardW, 3.06);

  // Two unit star equations stacked cleanly on 2 rows so zero text wraps!
  const drawUnitEq = (ex, ey, n1, n2, n3, res, unit) => {
    p5.addText(`${n1} ${unit}`, { x: ex, y: ey, w: 0.72, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    p5.addShape(pres.ShapeType.star5, { x: ex + 0.80, y: ey + 0.06, w: 0.30, h: 0.30, fill: { color: "FACC15" }, line: { color: "1E293B", width: 1.1 } });
    p5.addText(`${n2} ${unit}`, { x: ex + 1.16, y: ey, w: 0.72, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    p5.addShape(pres.ShapeType.star5, { x: ex + 1.94, y: ey + 0.06, w: 0.30, h: 0.30, fill: { color: "FACC15" }, line: { color: "1E293B", width: 1.1 } });
    p5.addText(`${n3} ${unit}  =  ${res} ${unit}`, { x: ex + 2.32, y: ey, w: 1.72, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "left", valign: "middle", margin: 0, isTextBox: true });
  };
  drawUnitEq(tx + 1.24, 7.04, 3, 2, 7, 8, "kg");
  drawUnitEq(tx + 1.24, 7.62, 5, 1, 2, 4, "cm");
  kit.addImageFit(p5, path.join(A32, "p8_nl_0_8.png"), tx + 0.74, 8.32, 5.12, 1.24);

  p5.addNotes(
    "Page 5 - Homework #1-#2 (original #7-#8):\n" +
    "- HW #1 (un-swapped charts to match pictures): 5 mushrooms -> 5 - 1 = 4; 8 leaves -> 4 + 4 = 8; 7 apples -> 7 - 3 = 4.\n" +
    "- HW #2: 3 kg - 2 kg + 7 kg = 8 kg; 5 cm + 1 cm - 2 cm = 4 cm."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #3 (orig #9), HW #4 (orig #10)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 1.12, g6.cw, 3,
    "Into what groups can these shapes be divided? Group these shapes in different ways and calculate:"
  );
  kit.addCard(p6, pres, L, tx, 1.72, cardW, 4.02);

  // Shapes on left (1 big green tri, 2 green circles, 4 small red tris, 1 red circle = 8 shapes)
  kit.drawGeo(p6, pres, "triangle", tx + 0.34, 2.02, 1.48, 1.56, "16A34A", "1E293B", 1.5);
  kit.drawGeo(p6, pres, "circle", tx + 0.28, 3.92, 0.74, 0.74, "16A34A", "1E293B", 1.5);
  kit.drawGeo(p6, pres, "circle", tx + 1.24, 4.24, 0.74, 0.74, "16A34A", "1E293B", 1.5);

  kit.drawGeo(p6, pres, "triangle", tx + 2.06, 2.10, 0.74, 0.74, "EF2424", "1E293B", 1.5);
  kit.drawGeo(p6, pres, "triangle", tx + 3.06, 2.46, 0.74, 0.74, "EF2424", "1E293B", 1.5);
  kit.drawGeo(p6, pres, "triangle", tx + 2.28, 3.30, 0.74, 0.74, "EF2424", "1E293B", 1.5);
  kit.drawGeo(p6, pres, "triangle", tx + 3.08, 4.02, 0.74, 0.74, "EF2424", "1E293B", 1.5);
  kit.drawGeo(p6, pres, "circle", tx + 2.24, 4.58, 0.74, 0.74, "EF2424", "1E293B", 1.5);

  // 4 fact-family rows on right (grouped by size: 7 small + 1 big = 8!)
  drawFactRow(p6, pres, L, tx + 4.46, 2.26, "7", "+", "", "");
  drawFactRow(p6, pres, L, tx + 4.46, 2.98, "", "+", "", "");
  drawFactRow(p6, pres, L, tx + 4.46, 3.70, "8", "-", "7", "");
  drawFactRow(p6, pres, L, tx + 4.46, 4.42, "", "-", "", "");

  kit.addHLine(p6, pres, L, g6.cx, 6.02, g6.cw);

  tx = kit.addPrompt(p6, pres, L, g6.cx, 6.26, g6.cw, 4, "Continue the pattern:");
  kit.addCard(p6, pres, L, tx, 6.76, cardW, 2.66);
  kit.addImageFit(p6, path.join(A32, "p10_pattern_grid.png"), tx + 0.14, 7.00, cardW - 0.28, 2.18);

  p6.addNotes(
    "Page 6 - Homework #3-#4 (original #9-#10):\n" +
    "- HW #3: Shapes can be grouped by size (7 small + 1 big = 8), by color (5 red + 3 green = 8), or by shape (5 triangles + 3 circles = 8). Matching the starter 7 + [ ] = [ ]: 7 + 1 = 8, 1 + 7 = 8, 8 - 7 = 1, 8 - 1 = 7.\n" +
    "- HW #4: Repeat the 3-color-cycling twin-tower castle pattern (Navy/Yellow/Red, Yellow/Red/Blue, Red/Blue/Yellow)."
  );

  const suffix = isAdv ? "Advanced" : "Regular";
  const outPath = kit.outPathFor(levelKey, `RMT_BYOM_Kindergarten_Lesson32_Digit_and_Number_8_${suffix}.pptx`, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

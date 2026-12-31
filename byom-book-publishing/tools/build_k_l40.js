/**
 * Builds Kindergarten Lesson 40: Digit and Number 0. (Regular + Advanced)
 * Source: Kindergarten_Lesson 40_Digit and number 0.pptx (#1-#8)
 *   Classwork (Pages 1-3): #1-#4
 *   Homework  (Pages 4-6): Divider + HW #1-#4 (original #5-#8)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A40 = path.join(ASSETS, "l40");
const A32 = path.join(ASSETS, "l32");
const A33 = path.join(ASSETS, "l33");

const LESSON_NUM = 40;
const LESSON_TITLE = "Digit and Number 0";
const LESSON_FOLDER = "Lessons 31-40";

function drawBondTree(slide, pres, L, cx, topY, whole, leftPart) {
  // Top square box with red whole number
  const sq = 0.62;
  slide.addShape(pres.ShapeType.rect, { x: cx - sq / 2, y: topY, w: sq, h: sq, fill: { color: "EFF6FF" }, line: { color: "1E293B", width: 1.5 } });
  slide.addText(String(whole), { x: cx - sq / 2, y: topY, w: sq, h: sq, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: "DC2626", align: "center", valign: "middle", margin: 0, isTextBox: true });

  const botY = topY + 1.30;
  const dx = 0.42;
  const cr = 0.48; // Generous 0.48" writing circle!
  // Connecting branches
  slide.addShape(pres.ShapeType.line, { x: cx - dx, y: topY + sq, w: dx, h: botY - (topY + sq), flipH: true, line: { color: "1E293B", width: 1.6 } });
  slide.addShape(pres.ShapeType.line, { x: cx,      y: topY + sq, w: dx, h: botY - (topY + sq), line: { color: "1E293B", width: 1.6 } });

  // Left circle (given part)
  slide.addShape(pres.ShapeType.ellipse, { x: cx - dx - cr / 2, y: botY, w: cr, h: cr, fill: { color: "EFF6FF" }, line: { color: "1E293B", width: 1.5 } });
  slide.addText(String(leftPart), { x: cx - dx - cr / 2, y: botY, w: cr, h: cr, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });

  // Right circle (blank for kid handwriting!)
  slide.addShape(pres.ShapeType.ellipse, { x: cx + dx - cr / 2, y: botY, w: cr, h: cr, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.5 } });
}

function drawStarEq(slide, pres, L, x, y, a, b, c) {
  slide.addText(String(a), { x, y, w: 0.30, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  slide.addShape(pres.ShapeType.star5, { x: x + 0.34, y: y + 0.05, w: 0.28, h: 0.28, fill: { color: "FACC15" }, line: { color: "1E293B", width: 1.1 } });
  slide.addText(`${b} = ${c}`, { x: x + 0.66, y, w: 0.96, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "left", valign: "middle", margin: 0, isTextBox: true });
}

function drawImgPill(slide, pres, x, y, w, h, imgPath, count, dashed = false) {
  slide.addShape(pres.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.14,
    fill: { color: "FFFFFF" },
    line: { color: "38BDF8", width: 1.5, dashType: dashed ? "dash" : "solid" },
  });
  if (!imgPath || count <= 0) return;
  const cw = (w - 0.16) / count;
  for (let i = 0; i < count; i++) {
    kit.addImageFit(slide, imgPath, x + 0.08 + i * cw + 0.02, y + 0.08, cw - 0.04, h - 0.16);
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

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.86, g1.cw, 1,
    "Fill in the empty squares. What do all these shapes have in common?"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.38, cardW, 4.30);

  // Top 16x3 grid + two equations
  kit.addImageFit(p1, path.join(A40, "p1_grid_top.png"), tx + 0.24, 2.54, cardW - 0.48, 1.24);
  const drawSum3 = (ex, ey, t1, t2, t3) => {
    const sz = 0.36;
    const put = (v, px) => {
      if (v === "") kit.addSignBox(p1, pres, L, px, ey, sz, "");
      else p1.addText(v, { x: px, y: ey, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    };
    put(t1, ex);
    p1.addText("+", { x: ex + 0.36, y: ey, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    put(t2, ex + 0.58);
    p1.addText("+", { x: ex + 0.94, y: ey, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    put(t3, ex + 1.16);
    p1.addText("=", { x: ex + 1.52, y: ey, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    put("", ex + 1.76);
  };
  drawSum3(tx + 0.66, 3.94, "2", "4", "3");
  drawSum3(tx + 3.84, 3.94, "2", "5", "");

  // Bottom 16x3 grid + two equations
  kit.addImageFit(p1, path.join(A40, "p1_grid_bot.png"), tx + 0.24, 4.62, cardW - 0.48, 1.24);
  drawSum3(tx + 0.66, 6.06, "3", "5", "");
  drawSum3(tx + 3.84, 6.06, "3", "",  "");

  kit.addHLine(p1, pres, L, g1.cx, 6.92, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 7.12, g1.cw, 2, "Continue the pattern:");
  kit.addCard(p1, pres, L, tx, 7.60, cardW, 2.38);
  kit.addImageFit(p1, path.join(A40, "p2_pattern_grid.png"), tx + 0.14, 7.80, cardW - 0.28, 1.98);

  p1.addNotes(
    "Page 1 - Classwork (#1-#2):\n" +
    "- #1: 2+4+3=9, 2+5+2=9, 3+5+1=9, 3+3+3=9. All 4 shapes have the exact same area (9 square units)!\n" +
    "- #2: Alternate a blue circle with a green triangle inside and a blue triangle with a red circle inside."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 (8 Number-Bond Trees for 8 & 9)
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.18, g2.cw, 3, "Write the missing parts of the number:");
  kit.addCard(p2, pres, L, tx, 1.74, cardW, 6.04);

  [1, 2, 3, 4].forEach((lp, i) => {
    const cx = tx + 0.88 + i * 1.62;
    drawBondTree(p2, pres, L, cx, 2.34, 8, lp);
    drawBondTree(p2, pres, L, cx, 5.14, 9, lp);
  });

  p2.addNotes(
    "Page 2 - Classwork #3:\n" +
    "- Top row (8): 1 & 7, 2 & 6, 3 & 5, 4 & 4.\n" +
    "- Bottom row (9): 1 & 8, 2 & 7, 3 & 6, 4 & 5."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #4 (Zero Property with Objects)
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.18, g3.cw, 4,
    "Draw the missing objects and fill in the empty squares. What do you notice?"
  );
  kit.addCard(p3, pres, L, tx, 1.74, cardW, 6.10);

  // Row 1: 4 red mushrooms + [ ] = 4 red mushrooms -> 4 + 0 = [ ]
  const r1 = 2.18;
  drawImgPill(p3, pres, tx + 0.16, r1, 1.44, 0.76, path.join(A32, "mush_red.png"), 4);
  p3.addText("+", { x: tx + 1.60, y: r1, w: 0.28, h: 0.76, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawImgPill(p3, pres, tx + 1.88, r1, 1.10, 0.76, null, 0);
  p3.addText("=", { x: tx + 2.98, y: r1, w: 0.28, h: 0.76, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawImgPill(p3, pres, tx + 3.26, r1, 1.44, 0.76, path.join(A32, "mush_red.png"), 4);
  p3.addText("4 + 0 =", { x: tx + 4.84, y: r1 + 0.16, w: 1.04, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p3, pres, L, tx + 5.96, r1 + 0.16, 0.44, "");

  // Row 2: [ ] + 3 blue flags = 3 blue flags -> 0 + 3 = [ ]
  const r2 = 3.52;
  drawImgPill(p3, pres, tx + 0.16, r2, 1.10, 0.76, null, 0);
  p3.addText("+", { x: tx + 1.26, y: r2, w: 0.28, h: 0.76, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawImgPill(p3, pres, tx + 1.54, r2, 1.44, 0.76, path.join(A33, "flag_blue.png"), 3);
  p3.addText("=", { x: tx + 2.98, y: r2, w: 0.28, h: 0.76, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawImgPill(p3, pres, tx + 3.26, r2, 1.44, 0.76, path.join(A33, "flag_blue.png"), 3);
  p3.addText("0 + 3 =", { x: tx + 4.84, y: r2 + 0.16, w: 1.04, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p3, pres, L, tx + 5.96, r2 + 0.16, 0.44, "");

  // Row 3: 5 green circles - [ ] = [ ] -> 5 - 0 = [ ]
  const r3 = 5.08;
  p3.addShape(pres.ShapeType.roundRect, { x: tx + 0.16, y: r3, w: 1.88, h: 0.76, rectRadius: 0.14, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.5 } });
  for (let i = 0; i < 5; i++) {
    kit.drawGeo(p3, pres, "circle", tx + 0.26 + i * 0.34, r3 + 0.22, 0.31, 0.31, "16A34A", "1E293B", 1.3);
  }
  p3.addText("-", { x: tx + 2.04, y: r3, w: 0.26, h: 0.76, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawImgPill(p3, pres, tx + 2.30, r3, 0.90, 0.76, null, 0);
  p3.addText("=", { x: tx + 3.20, y: r3, w: 0.26, h: 0.76, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawImgPill(p3, pres, tx + 3.46, r3, 1.24, 0.76, null, 0, true);
  p3.addText("5 - 0 =", { x: tx + 4.84, y: r3 + 0.16, w: 1.04, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p3, pres, L, tx + 5.96, r3 + 0.16, 0.44, "");

  // Row 4: 2 pink flowers - 2 pink flowers = [ ] -> 2 - 2 = [ ]
  const r4 = 6.42;
  drawImgPill(p3, pres, tx + 0.16, r4, 1.44, 0.76, path.join(A40, "flower_pink6.png"), 2);
  p3.addText("-", { x: tx + 1.60, y: r4, w: 0.28, h: 0.76, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawImgPill(p3, pres, tx + 1.88, r4, 1.44, 0.76, path.join(A40, "flower_pink6.png"), 2);
  p3.addText("=", { x: tx + 3.32, y: r4, w: 0.28, h: 0.76, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawImgPill(p3, pres, tx + 3.60, r4, 1.10, 0.76, null, 0, true);
  p3.addText("2 - 2 =", { x: tx + 4.84, y: r4 + 0.16, w: 1.04, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p3, pres, L, tx + 5.96, r4 + 0.16, 0.44, "");

  p3.addNotes(
    "Page 3 - Classwork #4:\n" +
    "- 4 + 0 = 4; 0 + 3 = 3; 5 - 0 = 5 (draw 5 green circles); 2 - 2 = 0 (leave empty!)."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #5), HW #2 (orig #6)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.12, g5.cw, 1,
    "Replace the stars with + or - symbols if possible. Is it possible to replace any stars with either a + or a -? Cross out incorrect equalities."
  );
  kit.addCard(p5, pres, L, tx, 1.88, cardW, 3.16);

  // 3x3 exact grid of intentional trick zero equalities!
  const eqs9 = [
    [4, 0, 0], [2, 0, 2], [4, 3, 0],
    [0, 5, 5], [0, 8, 9], [1, 0, 0],
    [7, 0, 7], [9, 9, 0], [0, 4, 4],
  ];
  eqs9.forEach(([a, b, c], idx) => {
    const col = idx % 3, row = Math.floor(idx / 3);
    drawStarEq(p5, pres, L, tx + 0.36 + col * 2.16, 2.28 + row * 0.88, a, b, c);
  });

  kit.addHLine(p5, pres, L, g5.cx, 5.36, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 5.62, g5.cw, 2, "Continue the pattern:");
  kit.addCard(p5, pres, L, tx, 6.12, cardW, 2.74);
  kit.addImageFit(p5, path.join(A40, "p6_pattern_grid.png"), tx + 0.14, 6.40, cardW - 0.28, 2.18);

  p5.addNotes(
    "Page 5 - Homework #1-#2 (original #5-#6):\n" +
    "- HW #1: Both + and - work for 2 * 0 = 2 and 7 * 0 = 7! Single-sign valid: 0 + 5 = 5, 9 - 9 = 0, 0 + 4 = 4. Cross out incorrect equalities: 4 * 0 = 0, 4 * 3 = 0, 0 * 8 = 9, 1 * 0 = 0.\n" +
    "- HW #2: Each clover rotates the 3 circle colors (Red, Yellow, Green) clockwise around the purple center triangle."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #3 (orig #7), HW #4 (orig #8)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 1.16, g6.cw, 3, "Color all flowers the same way as the first flower.");
  kit.addCard(p6, pres, L, tx, 1.68, cardW, 3.06);
  kit.addImageFit(p6, path.join(A40, "p7_flowers.png"), tx + 0.12, 2.02, cardW - 0.24, 2.38);

  kit.addHLine(p6, pres, L, g6.cx, 5.14, g6.cw);

  tx = kit.addPrompt(p6, pres, L, g6.cx, 5.42, g6.cw, 4,
    "Color the smaller circles so that the big circle is between the red and blue circles, and the yellow circle is to the left of the red circle, but to the right of the green circle."
  );
  kit.addCard(p6, pres, L, tx, 6.24, cardW, 2.74);

  // Exact 8 circles: 3 small, 1 BIG, 1 small, 3 BIG (generous margins!)
  const circSpec = [0.50, 0.50, 0.50, 0.86, 0.50, 0.86, 0.86, 0.86];
  const gapC = 0.08;
  const totalW = circSpec.reduce((s, d) => s + d, 0) + (circSpec.length - 1) * gapC;
  let cx0 = tx + (cardW - totalW) / 2;
  const baseMidY = 7.62;
  circSpec.forEach((d) => {
    p6.addShape(pres.ShapeType.ellipse, {
      x: cx0, y: baseMidY - d / 2, w: d, h: d,
      fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.6 },
    });
    cx0 += d + gapC;
  });

  p6.addNotes(
    "Page 6 - Homework #3-#4 (original #7-#8):\n" +
    "- HW #3: Follow the clockwise cyclic petal order of Flower 1 (Brown -> Blue -> Red -> Yellow -> Purple -> Pink -> Green) rotated to match the given petals on Flowers 2, 3, and 4.\n" +
    "- HW #4: From left to right, color the 4 small circles: Green (1st), Yellow (2nd), Red (3rd), [leave 4th big circle uncolored], Blue (5th). Leave the remaining big circles uncolored."
  );

  const suffix = isAdv ? "Advanced" : "Regular";
  const outPath = kit.outPathFor(levelKey, `RMT_BYOM_Kindergarten_Lesson40_Digit_and_Number_0_${suffix}.pptx`, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

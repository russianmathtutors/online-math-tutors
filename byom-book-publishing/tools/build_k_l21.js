/**
 * Builds Kindergarten Lesson 21: Digits and Numbers 1, 2, 3, 4, 5. (Regular + Advanced)
 * Source: Kindergarten_Lesson 21_Digits and numbers 1, 2, 3, 4, 5.pptx (#1-#8, duplicate #7 resolved)
 *   Classwork (Pages 1-3): #1-#6
 *   Homework  (Pages 4-6): Divider + HW #1-#3 (original #7a, #7b, #8)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A21 = path.join(ASSETS, "l21");
const A12 = path.join(ASSETS, "l12");
const A11 = path.join(ASSETS, "l11");
const A10 = path.join(ASSETS, "l10");

const LESSON_NUM = 21;
const LESSON_TITLE = "Digits and Numbers 1, 2, 3, 4, 5";

function drawCountStrip(slide, pres, L, x, y, w, h, crossList = []) {
  const cw = w / 5;
  for (let i = 0; i < 5; i++) {
    const cx = x + i * cw;
    slide.addShape(pres.ShapeType.rect, {
      x: cx, y, w: cw, h,
      fill: { color: "FFFFFF" }, line: { color: "3B82F6", width: 0.9 },
    });
    slide.addText(String(i + 1), {
      x: cx, y, w: cw, h,
      fontFace: kit.HEAD_FONT, fontSize: 12, bold: true, color: L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
    if (crossList.includes(i + 1)) {
      slide.addShape(pres.ShapeType.line, {
        x: cx + 0.04, y: y + 0.04, w: cw - 0.08, h: h - 0.08, flipV: true,
        line: { color: "DC2626", width: 1.4 },
      });
    }
  }
}

function drawNumberHouse(slide, pres, L, x, yBottom, w, roofNum, roofColor, leftNums) {
  const rows = leftNums.length;
  const rowH = 0.44;
  const bodyH = rows * rowH;
  const roofH = 0.64;
  const bodyY = yBottom - bodyH;
  const roofY = bodyY - roofH;

  slide.addShape(pres.ShapeType.triangle, {
    x: x - 0.06, y: roofY, w: w + 0.12, h: roofH,
    fill: { color: roofColor }, line: { color: "1E293B", width: 1.3 },
  });
  // Roof circle badge
  const br = 0.34;
  slide.addShape(pres.ShapeType.ellipse, {
    x: x + w / 2 - br / 2, y: roofY + roofH - br - 0.06, w: br, h: br,
    fill: { color: "EEF6FF" }, line: { color: "1E293B", width: 1.1 },
  });
  slide.addText(String(roofNum), {
    x: x + w / 2 - br / 2, y: roofY + roofH - br - 0.06, w: br, h: br,
    fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading,
    align: "center", valign: "middle", margin: 0, isTextBox: true,
  });

  for (let r = 0; r < rows; r++) {
    const ry = bodyY + r * rowH;
    slide.addShape(pres.ShapeType.rect, {
      x, y: ry, w: w / 2, h: rowH,
      fill: { color: "F8FAFC" }, line: { color: "1E293B", width: 1.2 },
    });
    slide.addText(String(leftNums[r]), {
      x, y: ry, w: w / 2, h: rowH,
      fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
    slide.addShape(pres.ShapeType.rect, {
      x: x + w / 2, y: ry, w: w / 2, h: rowH,
      fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.2 },
    });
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

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Count the objects on each picture and cross out the extra numbers. What do you notice?"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.44, cardW, 3.66);

  const bxW = 1.48, bxH = 2.66, stripH = 0.34, gap = 0.14;
  const startX = tx + (cardW - (4 * bxW + 3 * gap)) / 2;
  const bxY = 2.64;

  // Box 1: 4 distinct lit candles (example: cross out 1, 2, 3, 5 leaving 4)
  kit.addCard(p1, pres, L, startX, bxY, bxW, bxH, { border: "3B82F6", radius: 0.06 });
  kit.addImageFit(p1, path.join(A21, "candle_1.png"), startX + 0.08, bxY + 0.16, 0.64, 1.05);
  kit.addImageFit(p1, path.join(A21, "candle_2.png"), startX + 0.78, bxY + 0.08, 0.62, 1.15);
  kit.addImageFit(p1, path.join(A21, "candle_3.png"), startX + 0.10, bxY + 1.34, 0.68, 1.18);
  kit.addImageFit(p1, path.join(A21, "candle_4.png"), startX + 0.80, bxY + 1.38, 0.60, 1.12);
  drawCountStrip(p1, pres, L, startX, bxY + bxH + 0.06, bxW, stripH, [1, 2, 3, 5]);

  // Box 2: 3 distinct green leaves
  const x2 = startX + (bxW + gap);
  kit.addCard(p1, pres, L, x2, bxY, bxW, bxH, { border: "3B82F6", radius: 0.06 });
  kit.addImageFit(p1, path.join(A21, "leaf_maple.png"),    x2 + 0.08, bxY + 0.72, 0.66, 0.82);
  kit.addImageFit(p1, path.join(A21, "leaf_oval.png"),     x2 + 0.70, bxY + 0.14, 0.68, 0.88);
  kit.addImageFit(p1, path.join(A21, "leaf_monstera.png"), x2 + 0.44, bxY + 1.62, 0.84, 0.88);
  drawCountStrip(p1, pres, L, x2, bxY + bxH + 0.06, bxW, stripH);

  // Box 3: 2 distinct strawberries
  const x3 = startX + 2 * (bxW + gap);
  kit.addCard(p1, pres, L, x3, bxY, bxW, bxH, { border: "3B82F6", radius: 0.06 });
  kit.addImageFit(p1, path.join(A10, "p6_1_strawberry.png"), x3 + 0.14, bxY + 0.24, 0.76, 1.02);
  kit.addImageFit(p1, path.join(A11, "p7_strawberry_2.png"), x3 + 0.56, bxY + 1.36, 0.80, 1.06);
  drawCountStrip(p1, pres, L, x3, bxY + bxH + 0.06, bxW, stripH);

  // Box 4: 1 watercolor red pencil rotated down-left matching original
  const x4 = startX + 3 * (bxW + gap);
  kit.addCard(p1, pres, L, x4, bxY, bxW, bxH, { border: "3B82F6", radius: 0.06 });
  kit.addImageFit(p1, path.join(A21, "pencil_red_down.png"), x4 + 0.16, bxY + 0.46, 1.16, 1.72);
  drawCountStrip(p1, pres, L, x4, bxY + bxH + 0.06, bxW, stripH);

  kit.addHLine(p1, pres, L, g1.cx, 6.32, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.50, g1.cw, 2, "Continue the pattern:");
  kit.addCard(p1, pres, L, tx, 6.96, cardW, 2.34);
  kit.addImageFit(p1, path.join(A21, "p2_pattern_grid.png"), tx + 0.14, 7.34, cardW - 0.28, 1.56);

  p1.addNotes(
    "Lesson 21 Objectives: Review numbers 1 to 5, number bonds (composition of 2, 3, 4, 5), seasonal sequence, addition/subtraction with shapes and number lines, and geometric patterns.\n\n" +
    "#1 Answer key: 4 candles (example), 3 leaves, 2 strawberries, 1 pencil. Pattern: the number of objects decreases by 1 each time (4, 3, 2, 1).\n" +
    "#2 Pattern: Continue the alternating red circle and blue inverted triangle in row 2, diagonal strokes and red dots in row 1, and the stepped blue wave in row 3."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 3,
    "Write down the numbers in the empty cells. The roof number shows how many people live on each floor."
  );
  kit.addCard(p2, pres, L, tx, 1.56, cardW, 3.30);
  const baseY = 4.62;
  drawNumberHouse(p2, pres, L, tx + 0.34, baseY, 1.24, 3, "EF4444", [2]);
  drawNumberHouse(p2, pres, L, tx + 1.90, baseY, 1.24, 4, "F59E0B", [2, 1]);
  drawNumberHouse(p2, pres, L, tx + 3.46, baseY, 1.24, 3, "2563EB", [1, 2, 2]);
  drawNumberHouse(p2, pres, L, tx + 5.02, baseY, 1.24, 5, "16A34A", [5, 3, 2, 4]);

  kit.addHLine(p2, pres, L, g2.cx, 5.10, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 5.28, g2.cw, 4,
    "How can the numbers 2, 3, 4, and 5 be broken into parts? Finish drawing the dots on the ladybugs.",
    { isChallenge: isAdv }
  );
  kit.addCard(p2, pres, L, tx, 5.86, cardW, 3.96);
  kit.addImageFit(p2, path.join(A21, "p4_ladybugs.png"), tx + 0.14, 6.26, cardW - 0.28, 3.16);

  p2.addNotes(
    "#3 Answer key (left to right): House 3 -> 2+1; House 4 -> 2+2, 1+3; House 3 -> 1+2, 2+1, 2+1; House 5 -> 5+0, 3+2, 2+3, 4+1.\n" +
    "#4 Answer key (ladybug wing dot pairs): 2 = (1,1); 3 = (2,1), (1,2); 4 = (1,3), (2,2), (3,1); 5 = (1,4), (2,3), (3,2), (4,1)."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5, #6
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 5,
    "What was before and what was after? Number the pictures in order and name the seasons of the year."
  );
  kit.addCard(p3, pres, L, tx, 1.56, cardW, 3.86);

  const sw = 1.48, sh = 3.22, sgap = 0.14;
  const sx0 = tx + (cardW - (4 * sw + 3 * sgap)) / 2;
  const sy0 = 1.88;
  for (let i = 1; i <= 4; i++) {
    const sx = sx0 + (i - 1) * (sw + sgap);
    kit.addCard(p3, pres, L, sx, sy0, sw, sh, { border: "3B82F6", radius: 0.04 });
    kit.addImageFit(p3, path.join(A21, `p5_season_${i}.png`), sx + 0.04, sy0 + 0.04, sw - 0.08, sh - 0.08);
    // Generous 0.46" writing circle top-left (Winter = panel 2 prefilled with "1")
    p3.addShape(pres.ShapeType.ellipse, {
      x: sx + 0.08, y: sy0 + 0.08, w: 0.46, h: 0.46,
      fill: { color: "EFF6FF" }, line: { color: "2563EB", width: 1.5 },
    });
    if (i === 2) {
      p3.addText("1", {
        x: sx + 0.08, y: sy0 + 0.08, w: 0.46, h: 0.46,
        fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading,
        align: "center", valign: "middle", margin: 0, isTextBox: true,
      });
    }
  }

  kit.addHLine(p3, pres, L, g3.cx, 5.66, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 5.84, g3.cw, 6, "Color the circles without breaking the pattern:");
  kit.addCard(p3, pres, L, tx, 6.30, cardW, 3.30);
  kit.addImageFit(p3, path.join(A21, "p6_bead_chain.png"), tx + 0.16, 6.66, cardW - 0.32, 2.58);

  p3.addNotes(
    "#5 Answer key: Starting with Winter = 1 (2nd picture), Spring = 2 (3rd picture), Summer = 3 (4th picture), Autumn = 4 (1st picture).\n" +
    "#6 Answer key: Repeating 3-color pattern: Green, Red, Yellow, Green, Red, Yellow, Green, Red, Yellow, Green, Red, Yellow, Green, Red, Yellow, Green, Red."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #7a)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1,
    "Fill in the boxes with the shapes and numbers to match the whole with the parts.",
    { isChallenge: isAdv }
  );
  kit.addCard(p5, pres, L, tx, 1.56, cardW, 8.20);

  // 4 rows of shape equations + numeric equations on right (fitted cleanly inside 6.60" card!)
  const rowYs = [2.10, 3.85, 6.00, 7.75];
  const b1x = tx + 0.14, b1w = 1.24;
  const b2x = tx + 1.66, b2w = 1.24;
  const b3x = tx + 3.18, b3w = 1.30;
  const bh = 0.88;
  const eqBaseX = tx + 4.70;

  const drawOp = (slide, sym, x, y) => {
    slide.addText(sym, {
      x, y, w: 0.28, h: bh,
      fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  };
  const drawNumRow = (slide, y, a, op, b, c) => {
    const ny = y + 0.21;
    kit.addSignBox(slide, pres, L, eqBaseX, ny, 0.42, a);
    slide.addText(op, {
      x: eqBaseX + 0.42, y: ny, w: 0.24, h: 0.42,
      fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
    kit.addSignBox(slide, pres, L, eqBaseX + 0.66, ny, 0.42, b);
    slide.addText("=", {
      x: eqBaseX + 1.08, y: ny, w: 0.22, h: 0.42,
      fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
    kit.addSignBox(slide, pres, L, eqBaseX + 1.30, ny, 0.42, c);
  };

  // Row 1: [2 blue triangles] + [3 green squares] = [ ] | 2 + 3 = _
  kit.addCard(p5, pres, L, b1x, rowYs[0], b1w, bh, { border: "3B82F6", radius: 0.10 });
  kit.drawGeo(p5, pres, "triangle", b1x + 0.18, rowYs[0] + 0.22, 0.36, 0.40, "1D4ED8");
  kit.drawGeo(p5, pres, "triangle", b1x + 0.68, rowYs[0] + 0.22, 0.36, 0.40, "1D4ED8");
  drawOp(p5, "+", b1x + b1w, rowYs[0]);
  kit.addCard(p5, pres, L, b2x, rowYs[0], b2w, bh, { border: "3B82F6", radius: 0.10 });
  for (let i = 0; i < 3; i++) kit.drawGeo(p5, pres, "square", b2x + 0.10 + i * 0.36, rowYs[0] + 0.28, 0.30, 0.30, "16A34A");
  drawOp(p5, "=", b2x + b2w, rowYs[0]);
  kit.addCard(p5, pres, L, b3x, rowYs[0], b3w, bh, { border: "3B82F6", radius: 0.10, dash: true });
  drawNumRow(p5, rowYs[0], "2", "+", "3", "");

  // Row 2: [ ] + [ ] = [ ] | 3 + _ = _
  kit.addCard(p5, pres, L, b1x, rowYs[1], b1w, bh, { border: "3B82F6", radius: 0.10, dash: true });
  drawOp(p5, "+", b1x + b1w, rowYs[1]);
  kit.addCard(p5, pres, L, b2x, rowYs[1], b2w, bh, { border: "3B82F6", radius: 0.10, dash: true });
  drawOp(p5, "=", b2x + b2w, rowYs[1]);
  kit.addCard(p5, pres, L, b3x, rowYs[1], b3w, bh, { border: "3B82F6", radius: 0.10, dash: true });
  drawNumRow(p5, rowYs[1], "3", "+", "", "");

  // Divider between addition and subtraction groups
  kit.addHLine(p5, pres, L, tx + 0.20, 5.30, cardW - 0.40);

  // Row 3: [5 red hexagons] - [3 yellow trapezoids] = [ ] | 5 - 3 = _ (matches original slide!)
  kit.addCard(p5, pres, L, b1x, rowYs[2], b1w, bh, { border: "3B82F6", radius: 0.10 });
  kit.drawGeo(p5, pres, "hexagon", b1x + 0.12, rowYs[2] + 0.10, 0.30, 0.28, "EF4444");
  kit.drawGeo(p5, pres, "hexagon", b1x + 0.47, rowYs[2] + 0.10, 0.30, 0.28, "EF4444");
  kit.drawGeo(p5, pres, "hexagon", b1x + 0.82, rowYs[2] + 0.10, 0.30, 0.28, "EF4444");
  kit.drawGeo(p5, pres, "hexagon", b1x + 0.28, rowYs[2] + 0.48, 0.30, 0.28, "EF4444");
  kit.drawGeo(p5, pres, "hexagon", b1x + 0.66, rowYs[2] + 0.48, 0.30, 0.28, "EF4444");
  drawOp(p5, "−", b1x + b1w, rowYs[2]);
  kit.addCard(p5, pres, L, b2x, rowYs[2], b2w, bh, { border: "3B82F6", radius: 0.10 });
  for (let i = 0; i < 3; i++) kit.drawGeo(p5, pres, "trapezoid", b2x + 0.08 + i * 0.36, rowYs[2] + 0.29, 0.32, 0.30, "FACC15");
  drawOp(p5, "=", b2x + b2w, rowYs[2]);
  kit.addCard(p5, pres, L, b3x, rowYs[2], b3w, bh, { border: "3B82F6", radius: 0.10, dash: true });
  drawNumRow(p5, rowYs[2], "5", "−", "3", "");

  // Row 4: [ ] - [ ] = [ ] | 5 - _ = _
  kit.addCard(p5, pres, L, b1x, rowYs[3], b1w, bh, { border: "3B82F6", radius: 0.10, dash: true });
  drawOp(p5, "−", b1x + b1w, rowYs[3]);
  kit.addCard(p5, pres, L, b2x, rowYs[3], b2w, bh, { border: "3B82F6", radius: 0.10, dash: true });
  drawOp(p5, "=", b2x + b2w, rowYs[3]);
  kit.addCard(p5, pres, L, b3x, rowYs[3], b3w, bh, { border: "3B82F6", radius: 0.10, dash: true });
  drawNumRow(p5, rowYs[3], "5", "−", "", "");

  p5.addNotes(
    "Homework #1 (orig #7a) Answer key:\n" +
    "Row 1: 2 blue triangles + 3 green squares = 5 shapes (2 + 3 = 5).\n" +
    "Row 2: 3 green squares + 2 blue triangles = 5 shapes (3 + 2 = 5).\n" +
    "Row 3: 5 red hexagons - 3 yellow trapezoids -> 5 - 3 = 2 (matches original slide).\n" +
    "Row 4: 5 - 2 = 3."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #2 (orig #7b), HW #3 (orig #8)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 2, "Solve the problem using a number line:");
  kit.addCard(p6, pres, L, tx, 1.44, cardW, 4.30);

  kit.addImageFit(p6, path.join(A21, "p7_nl_plus.png"), tx + 0.30, 1.62, cardW - 0.60, 1.24);
  p6.addText("1 + 1 + 1 =", {
    x: tx + 1.80, y: 2.94, w: 1.90, h: 0.44,
    fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading,
    align: "right", valign: "middle", margin: 0, isTextBox: true,
  });
  kit.addSignBox(p6, pres, L, tx + 3.84, 2.93, 0.46, "");

  kit.addImageFit(p6, path.join(A21, "p7_nl_minus.png"), tx + 0.30, 3.68, cardW - 0.60, 1.24);
  p6.addText("5 − 1 − 1 − 1 =", {
    x: tx + 1.50, y: 5.02, w: 2.20, h: 0.44,
    fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading,
    align: "right", valign: "middle", margin: 0, isTextBox: true,
  });
  kit.addSignBox(p6, pres, L, tx + 3.84, 5.01, 0.46, "");

  kit.addHLine(p6, pres, L, g6.cx, 6.02, g6.cw);

  tx = kit.addPrompt(p6, pres, L, g6.cx, 6.20, g6.cw, 3, "Continue the pattern:");
  kit.addCard(p6, pres, L, tx, 6.66, cardW, 2.50);
  kit.addImageFit(p6, path.join(A21, "p8_bus_grid.png"), tx + 0.14, 7.12, cardW - 0.28, 1.56);

  p6.addNotes(
    "Homework #2 (orig #7b) Answer key: 1 + 1 + 1 = 3 (draw one more +1 jump from 2 to 3); 5 - 1 - 1 - 1 = 2 (draw two more -1 jumps from 4 to 3 to 2).\n" +
    "Homework #3 (orig #8): Finish coloring the second yellow school bus and red STOP sign, then continue alternating bus and STOP sign across the grid."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson21_Digits_and_Numbers_1_2_3_4_5_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, "Lessons 21-30");
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

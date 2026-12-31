/**
 * Builds Kindergarten Lesson 33: Volume: Measurement and Comparison. (Regular + Advanced)
 * Source: Kindergarten_Lesson 33_Volume_measurement and comparison of volume.pptx (#1-#8)
 *   Classwork (Pages 1-3): #1-#5 (orig #1-#4 + #4 mosaic)
 *   Homework  (Pages 4-6): Divider + HW #1-#4 (original #5-#8)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A33 = path.join(ASSETS, "l33");

const LESSON_NUM = 33;
const LESSON_TITLE = "Volume: Measurement and Comparison";
const LESSON_FOLDER = "Lessons 31-40";

function drawDotCard(slide, pres, x, y, w, h, n) {
  slide.addShape(pres.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.14,
    fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.5 },
  });
  if (!n) return;
  const pos = {
    1: [[0.50, 0.50]],
    2: [[0.22, 0.24], [0.78, 0.76]],
    3: [[0.22, 0.24], [0.50, 0.50], [0.78, 0.76]],
  }[n] || [];
  const r = 0.14;
  for (const [fx, fy] of pos) {
    slide.addShape(pres.ShapeType.ellipse, { x: x + fx * w - r / 2, y: y + fy * h - r / 2, w: r, h: r, fill: { color: "111827" }, line: { type: "none" } });
  }
}

function drawFactRow(slide, pres, L, x, y, a, op, b, c) {
  const sz = 0.36;
  const put = (val, px) => {
    if (val === "") kit.addSignBox(slide, pres, L, px, y, sz, "");
    else slide.addText(val, { x: px, y, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  };
  put(a, x);
  slide.addText(op, { x: x + 0.36, y, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  put(b, x + 0.58);
  slide.addText("=", { x: x + 0.94, y, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  put(c, x + 1.18);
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
    "Which cup can hold more water? Is it always possible to figure that out by just looking at cups? How to compare two cups by their volumes?"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.66, cardW, 2.74);

  // 3 cup-comparison sub-cards (Pair 2 lime mug sized wide & comparable in height for a real volume puzzle!)
  const cups = [
    ["cup_red.png", 0.72, 1.16, "cup_green_wide.png", 0.96, 1.48],
    ["cup_red.png", 0.72, 1.16, "cup_lime_mug.png",   1.14, 1.12],
    ["cup_red.png", 0.72, 1.16, "cup_green_tall.png", 0.86, 1.48],
  ];
  cups.forEach(([f1, w1, h1, f2, w2, h2], i) => {
    const cx = tx + 0.16 + i * 2.14;
    p1.addShape(pres.ShapeType.roundRect, { x: cx, y: 2.92, w: 2.00, h: 2.20, rectRadius: 0.16, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.4 } });
    const baseLineY = 4.86;
    kit.addImageFit(p1, path.join(A33, f1), cx + 0.10, baseLineY - h1, w1, h1, "center", "bottom");
    kit.addImageFit(p1, path.join(A33, f2), cx + 2.00 - w2 - 0.08, baseLineY - h2, w2, h2, "center", "bottom");
  });

  kit.addHLine(p1, pres, L, g1.cx, 5.68, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 5.92, g1.cw, 2, "Divide the six shapes into parts:");
  kit.addCard(p1, pres, L, tx, 6.42, cardW, 3.38);

  [1, 2, 3].forEach((k, i) => {
    const colX = tx + 0.22 + i * 2.14;
    kit.addImageFit(p1, path.join(A33, `p2_dots_${k}.png`), colX, 6.76, 1.92, 1.32);
    p1.addText(`6 = ${k} +`, { x: colX + 0.08, y: 8.56, w: 1.12, h: 0.46, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p1, pres, L, colX + 1.26, 8.56, 0.46, "");
  });

  p1.addNotes(
    "Page 1 - Classwork (#1-#2):\n" +
    "- #1: Pair 1 (red vs taller & wider green): the green cup clearly holds more. Pairs 2 & 3 (tall vs wide, or tall narrow vs medium): hard to tell by eye alone; pour water from one into the other or measure both with a small cup!\n" +
    "- #2: 6 = 1 + 5, 6 = 2 + 4, 6 = 3 + 3."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.14, g2.cw, 3, "Into what parts can the number 7 be broken down?");
  kit.addCard(p2, pres, L, tx, 1.66, cardW, 3.04);

  [1, 2, 3].forEach((n, i) => {
    const dx = tx + 0.22 + i * 2.12;
    drawDotCard(p2, pres, dx, 2.04, 0.88, 0.96, n);
    drawDotCard(p2, pres, dx + 1.00, 2.04, 0.88, 0.96, 0);
    if (n === 1) {
      p2.addText("7 = 1 +", { x: dx + 0.14, y: 3.60, w: 0.98, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
      kit.addSignBox(p2, pres, L, dx + 1.18, 3.60, 0.44, "");
    } else {
      p2.addText("7 =", { x: dx + 0.04, y: 3.60, w: 0.50, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
      kit.addSignBox(p2, pres, L, dx + 0.58, 3.60, 0.44, "");
      p2.addText("+", { x: dx + 1.04, y: 3.60, w: 0.24, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
      kit.addSignBox(p2, pres, L, dx + 1.30, 3.60, 0.44, "");
    }
  });

  kit.addHLine(p2, pres, L, g2.cx, 5.04, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 5.34, g2.cw, 4, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 5.84, cardW, 2.94);
  kit.addImageFit(p2, path.join(A33, "p4_pattern_grid.png"), tx + 0.14, 6.14, cardW - 0.28, 2.34);

  p2.addNotes(
    "Page 2 - Classwork (#3-#4):\n" +
    "- #3: 7 = 1 + 6 (draw 6 dots), 7 = 2 + 5 (draw 5 dots), 7 = 3 + 4 (draw 4 dots).\n" +
    "- #4: Trace and repeat the blue stepped polyomino shape across the 24-column grid."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5 (orig #4 mosaic)
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.18, g3.cw, 5, "Color all the triangles in red and all the quadrilaterals in blue:");
  kit.addCard(p3, pres, L, tx, 1.74, cardW, 5.60);
  kit.addImageFit(p3, path.join(A33, "p4_mosaic.png"), tx + 0.20, 2.28, cardW - 0.40, 4.46);

  // Helpful compact visual color key below mosaic
  kit.drawGeo(p3, pres, "triangle", tx + 1.30, 6.72, 0.40, 0.36, "EF2424", "1E293B", 1.2);
  p3.addText("Triangles = Red", { x: tx + 1.80, y: 6.72, w: 1.60, h: 0.36, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  kit.drawGeo(p3, pres, "square", tx + 3.66, 6.72, 0.36, 0.36, "0EA5E9", "1E293B", 1.2);
  p3.addText("Quadrilaterals = Blue", { x: tx + 4.12, y: 6.72, w: 2.36, h: 0.36, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });

  p3.addNotes(
    "Page 3 - Classwork #5 (original #4 mosaic):\n" +
    "- Count the sides of each polygon carefully: every 3-sided shape (triangle) is colored red, and every 4-sided shape (quadrilateral) is colored blue."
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

  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.12, g5.cw, 1, "Divide the number 8 into parts:");
  kit.addCard(p5, pres, L, tx, 1.62, cardW, 4.30);

  const candySets = [
    { fn: "candy_yellow_red.png", part: 1 },
    { fn: "candy_choco.png", part: 2 },
    { fn: "candy_green_pink.png", part: 3 },
    { fn: "candy_purple_orange.png", part: 4 },
  ];
  // 2x2 layout of big clean ovals so all 8 candies are roomy & super easy to circle/divide by hand!
  const relPos8 = [
    [0.14, 0.24], [0.46, 0.12], [0.72, 0.24],
    [0.08, 0.56], [0.40, 0.48], [0.70, 0.56],
    [0.24, 0.74], [0.56, 0.74],
  ];
  candySets.forEach((cs, idx) => {
    const col = idx % 2, row = Math.floor(idx / 2);
    const ox = tx + 0.26 + col * 3.16;
    const oy = 1.78 + row * 2.06;
    const ow = 2.90, oh = 1.38;
    p5.addShape(pres.ShapeType.ellipse, { x: ox, y: oy, w: ow, h: oh, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.5 } });
    // Badge '8' at top-left
    kit.addSignBox(p5, pres, L, ox + 0.04, oy + 0.06, 0.34, "8");
    relPos8.forEach(([fx, fy], k) => {
      const adjX = (idx === 0 && k === 2) ? 0.80 : fx;
      const adjY = (idx === 0 && k === 2) ? 0.14 : fy;
      kit.addImageFit(p5, path.join(A33, cs.fn), ox + 0.28 + adjX * (ow - 0.86), oy + 0.08 + adjY * (oh - 0.44), 0.42, 0.38);
    });
    // Example red curved cut line separating 1 top-right candy cleanly in Oval 1
    if (idx === 0) {
      kit.addImageFit(p5, path.join(A33, "p5_divider_arc.png"), ox + ow * 0.51, oy + 0.03, 1.12, 0.72);
    }
    p5.addText(`8 = ${cs.part} +`, { x: ox + 0.48, y: oy + oh + 0.12, w: 1.18, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p5, pres, L, ox + 1.72, oy + oh + 0.12, 0.42, "");
  });

  kit.addHLine(p5, pres, L, g5.cx, 6.18, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 6.44, g5.cw, 2, "Continue the pattern:");
  kit.addCard(p5, pres, L, tx, 6.94, cardW, 2.54);
  kit.addImageFit(p5, path.join(A33, "p6_pattern_grid.png"), tx + 0.14, 7.18, cardW - 0.28, 2.06);

  p5.addNotes(
    "Page 5 - Homework #1-#2 (original #5-#6):\n" +
    "- HW #1: Draw a line separating each candy set into parts: 8 = 1 + 7, 8 = 2 + 6, 8 = 3 + 5, 8 = 4 + 4.\n" +
    "- HW #2: Repeat the geometric tractor pattern (yellow wheels / red cab, green wheels / blue cab)."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #3 (orig #7), HW #4 (orig #8)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 1.12, g6.cw, 3, "Find the whole and the parts. Fill in the empty squares:");
  kit.addCard(p6, pres, L, tx, 1.62, cardW, 4.10);

  const bars = [
    { fn: "p7_bar_5.png", rows: [["3", "+", "2", ""], ["2", "+", "3", ""], ["5", "-", "3", ""], ["5", "-", "2", ""]] },
    { fn: "p7_bar_8.png", rows: [["5", "+", "3", ""], ["3", "+", "", ""], ["8", "-", "5", ""], ["", "-", "", ""]] },
    { fn: "p7_bar_6.png", rows: [["5", "+", "1", ""], ["", "+", "", ""], ["", "-", "", ""], ["", "-", "", ""]] },
  ];
  bars.forEach((b, i) => {
    const colX = tx + 0.20 + i * 2.14;
    kit.addImageFit(p6, path.join(A33, b.fn), colX, 1.84, 1.98, 0.90);
    b.rows.forEach(([a, op, c2, res], r) => {
      drawFactRow(p6, pres, L, colX + 0.20, 3.04 + r * 0.62, a, op, c2, res);
    });
  });

  kit.addHLine(p6, pres, L, g6.cx, 6.02, g6.cw);

  tx = kit.addPrompt(p6, pres, L, g6.cx, 6.28, g6.cw, 4, "Arrange the pictures in different ways:");
  kit.addCard(p6, pres, L, tx, 6.78, cardW, 3.06);

  // 6 groups of 3 boxes (2 rows x 3 cols) matching original L33 Slide 6
  const perms = [
    ["apple_green.png", "pine_tree.png", "flag_blue.png"],
    ["pine_tree.png", null, null],
    ["flag_blue.png", null, null],
    ["apple_green.png", null, null],
    ["pine_tree.png", null, null],
    [null, null, null],
  ];
  perms.forEach((grp, idx) => {
    const col = idx % 3, row = Math.floor(idx / 3);
    const gx = tx + 0.22 + col * 2.14;
    const gy = 7.22 + row * 1.24;
    grp.forEach((fn, k) => {
      const bx = gx + k * 0.64;
      p6.addShape(pres.ShapeType.rect, { x: bx, y: gy, w: 0.56, h: 0.72, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.4 } });
      if (fn) kit.addImageFit(p6, path.join(A33, fn), bx + 0.05, gy + 0.06, 0.46, 0.60);
    });
  });

  p6.addNotes(
    "Page 6 - Homework #3-#4 (original #7-#8):\n" +
    "- HW #3: Bar 1 = 3+2=5, 2+3=5, 5-3=2, 5-2=3. Bar 2 = 5+3=8, 3+5=8, 8-5=3, 8-3=5. Bar 3 = 5+1=6, 1+5=6, 6-5=1, 6-1=5.\n" +
    "- HW #4: All 6 permutations of (Apple, Tree, Flag): (A,T,F), (A,F,T), (T,A,F), (T,F,A), (F,A,T), (F,T,A)."
  );

  const suffix = isAdv ? "Advanced" : "Regular";
  const outPath = kit.outPathFor(levelKey, `RMT_BYOM_Kindergarten_Lesson33_Volume_Measurement_and_Comparison_${suffix}.pptx`, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

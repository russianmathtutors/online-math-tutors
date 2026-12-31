/**
 * Builds Kindergarten Lesson 48: Properties of Objects and Symbols. (Regular + Advanced)
 * Source: Kindergarten_Lesson 48_Properties of objects and symbols.pptx (#1-#9)
 *   Classwork (Pages 1-3): Legend + #1-#5
 *   Homework  (Pages 4-6): Divider + HW #1-#4 (original #6-#9)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A48 = path.join(ASSETS, "l48");
const A44 = path.join(ASSETS, "l44");
const A42 = path.join(ASSETS, "l42");
const A46 = path.join(ASSETS, "l46");

const LESSON_NUM = 48;
const LESSON_TITLE = "Properties of Objects and Symbols";
const LESSON_FOLDER = "Lessons 41-50";

function symPath(f) {
  return path.join(A44, f);
}

function drawSymBox(slide, pres, x, y, sz, symFile = null) {
  slide.addShape(pres.ShapeType.rect, { x, y, w: sz, h: sz, fill: { color: "EFF6FF" }, line: { color: "38BDF8", width: 1.1 } });
  if (symFile) kit.addImageFit(slide, symPath(symFile), x + 0.04, y + 0.04, sz - 0.08, sz - 0.08);
}

function drawSymTree(slide, pres, cx, topY, syms, shapeFn = null) {
  if (shapeFn) shapeFn();
  const boxY = topY + 0.72, sz = 0.44, gap = 0.54;
  const xs = [cx - gap - sz / 2, cx - sz / 2, cx + gap - sz / 2];
  const vx = cx, vy = topY + 0.08;
  slide.addShape(pres.ShapeType.line, { x: xs[0] + sz / 2, y: vy, w: vx - (xs[0] + sz / 2), h: boxY - vy, flipH: true, line: { color: "1E293B", width: 1.1 } });
  slide.addShape(pres.ShapeType.line, { x: vx, y: vy, w: 0, h: boxY - vy, line: { color: "1E293B", width: 1.1 } });
  slide.addShape(pres.ShapeType.line, { x: vx, y: vy, w: xs[2] + sz / 2 - vx, h: boxY - vy, line: { color: "1E293B", width: 1.1 } });
  xs.forEach((bx, i) => drawSymBox(slide, pres, bx, boxY, sz, syms ? syms[i] : null));
}

function drawStrip3(slide, pres, x, y, syms) {
  const sz = 0.40;
  syms.forEach((s, i) => drawSymBox(slide, pres, x + i * sz, y, sz, s));
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + Symbol Key Box + #1 Tag Objects
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // Reference Key card (Color, Shape, Size)
  const cardW = g1.cw - 0.50; // 6.60
  const rx = g1.cx + 0.50;
  kit.addCard(p1, pres, L, rx, 1.94, cardW, 3.30, { border: "38BDF8", fill: "F8FAFC", radius: 0.14 });
  const legCols = [
    { hdr: "Color", x: rx + 0.24, rows: [
      [path.join(A48, "oak_leaf.png"),     symPath("sym_col_green.png")],
      [path.join(A48, "red_beanie.png"),   symPath("sym_col_red.png")],
      [path.join(A48, "blue_pitcher.png"), symPath("sym_col_blue.png")],
    ]},
    { hdr: "Shape", x: rx + 2.38, rows: [
      [path.join(A46, "ball_orange.png"),  symPath("sym_shape_circle.png")],
      [path.join(A48, "paper_plane.png"),  symPath("sym_shape_triangle.png")],
      [path.join(A48, "square_clock.png"), symPath("sym_shape_square.png")],
    ]},
    { hdr: "Size", x: rx + 4.52, rows: [
      [path.join(A48, "house_small.png"),  symPath("sym_small_y.png")],
      [path.join(A48, "house_large.png"),  symPath("sym_large_y.png")],
    ]},
  ];
  for (const lc of legCols) {
    p1.addText(lc.hdr, { x: lc.x, y: 2.08, w: 1.84, h: 0.28, fontFace: kit.HEAD_FONT, fontSize: 12, bold: true, color: L.heading, align: "center", margin: 0, isTextBox: true });
    kit.addCard(p1, pres, L, lc.x, 2.40, 1.84, 2.66, { border: "93C5FD", radius: 0.10 });
    lc.rows.forEach(([imgL, imgR], rIdx) => {
      const ry = 2.54 + rIdx * 0.84;
      kit.addImageFit(p1, imgL, lc.x + 0.14, ry, 0.56, 0.64);
      p1.addShape(pres.ShapeType.line, { x: lc.x + 0.80, y: ry + 0.32, w: 0.30, h: 0, line: { color: "1E293B", width: 1.2 } });
      kit.addImageFit(p1, imgR, lc.x + 1.18, ry + 0.08, 0.50, 0.48);
    });
  }

  kit.addHLine(p1, pres, L, g1.cx, 5.46, g1.cw);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 5.66, g1.cw, 1,
    "Mark the size, color, and shape of the shapes below with symbols:"
  );
  kit.addCard(p1, pres, L, tx, 6.20, cardW, 3.30);

  drawSymTree(p1, pres, tx + 1.12, 7.66, ["sym_small_y.png", "sym_col_yellow.png", "sym_shape_circle.png"], () => {
    kit.drawGeo(p1, pres, "circle", tx + 1.12 - 0.22, 6.96, 0.44, 0.44, "FACC15");
  });
  drawSymTree(p1, pres, tx + 3.30, 7.66, null, () => {
    kit.drawGeo(p1, pres, "square", tx + 3.30 - 0.38, 6.72, 0.76, 0.76, "16A34A");
  });
  drawSymTree(p1, pres, tx + 5.48, 7.66, null, () => {
    kit.drawGeo(p1, pres, "triangle", tx + 5.48 - 0.24, 6.94, 0.48, 0.46, "EF4444");
  });

  p1.addNotes(
    "Page 1 - Classwork #1:\n" +
    "- Example: Small / Yellow / Circle.\n" +
    "- Middle: Large / Green / Square.\n" +
    "- Right: Small / Red / Triangle."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #2 Draw Shapes + #3 Hatched Sequence + #4 Pattern
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 2, "Draw shapes according to the symbols:");
  kit.addCard(p2, pres, L, tx, 1.46, cardW, 2.74);

  drawSymTree(p2, pres, tx + 1.12, 2.70, ["sym_large_y.png", "sym_col_purple.png", "sym_shape_triangle.png"], () => {
    kit.drawGeo(p2, pres, "triangle", tx + 1.12 - 0.42, 1.72, 0.84, 0.78, "7E22CE");
  });
  drawSymTree(p2, pres, tx + 3.30, 2.70, ["sym_small_y.png", "sym_col_red.png", "sym_shape_square.png"], null);
  drawSymTree(p2, pres, tx + 5.48, 2.70, ["sym_large_y.png", "sym_col_yellow.png", "sym_shape_circle.png"], null);

  kit.addHLine(p2, pres, L, g2.cx, 4.42, g2.cw);

  // FIXED missing #3 prompt text from original L48 Slide 3!
  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.60, g2.cw, 3, "Continue the hatching pattern inside the squares:");
  kit.addCard(p2, pres, L, tx, 5.08, cardW, 1.72);

  const sqFiles = [
    "sq_hatch_sf.png", "sq_hatch_sb.png", "sq_hatch_df.png", "sq_hatch_db.png",
    "sq_hatch_blank.png", "sq_hatch_blank.png", "sq_hatch_blank.png", "sq_hatch_blank.png",
  ];
  for (let i = 0; i < 8; i++) {
    const sx = tx + 0.16 + i * 0.79;
    if (i < 7) {
      p2.addShape(pres.ShapeType.line, { x: sx + 0.64, y: 5.94, w: 0.15, h: 0, line: { color: "475569", width: 1.2 } });
    }
    kit.addImageFit(p2, path.join(A48, sqFiles[i]), sx, 5.62, 0.64, 0.64);
  }

  kit.addHLine(p2, pres, L, g2.cx, 7.02, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 7.20, g2.cw, 4, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 7.68, cardW, 2.26);
  kit.addImageFit(p2, path.join(A48, "p4_pattern_grid.png"), tx + 0.14, 7.86, cardW - 0.28, 1.90);

  p2.addNotes(
    "Page 2 - Classwork (#2-#4):\n" +
    "- #2: Purple large triangle (example); Small red square; Large yellow circle.\n" +
    "- #3 (added missing prompt from original Slide 3): Alternate bottom-left-to-top-right and top-left-to-bottom-right diagonal hatching.\n" +
    "- #4: 1 red triangle + 1 yellow star, 2 red triangles + 2 yellow stars, 3 red triangles + 3 yellow stars."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5 Count & Circle Shapes by Frame Rules
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 5,
    "Circle all shapes described by the frames. Cross out the number at the bottom showing how many are circled, and cross out how many are NOT circled:"
  );
  kit.addCard(p3, pres, L, tx, 1.72, cardW, 6.80);

  // Left 3 rule strips with counts: 3 Large Yellow Circles, 2 Small Red Squares, 3 Small Green Triangles
  const r5 = [
    ["3", "sym_large_y.png", "sym_col_yellow.png", "sym_shape_circle.png"],
    ["2", "sym_small_y.png", "sym_col_red.png",    "sym_shape_square.png"],
    ["3", "sym_small_y.png", "sym_col_green.png",  "sym_shape_triangle.png"],
  ];
  r5.forEach(([cnt, s1, s2, s3], i) => {
    const ry = 2.18 + i * 1.62;
    drawSymBox(p3, pres, tx + 0.22, ry, 0.42, null);
    p3.addText(cnt, { x: tx + 0.22, y: ry, w: 0.42, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    drawSymBox(p3, pres, tx + 0.64, ry, 0.42, s1);
    drawSymBox(p3, pres, tx + 1.06, ry, 0.42, s2);
    drawSymBox(p3, pres, tx + 1.48, ry, 0.42, s3);
  });

  // Right field of 14 shapes matching L48 Slide 4 (cleanly bounded inside cardW = 6.60)
  const fx = tx + 1.98, fy = 2.02;
  kit.drawGeo(p3, pres, "circle",   fx + 0.18, fy + 0.22, 0.70, 0.70, "FACC15"); // lg yellow circ 1
  kit.drawGeo(p3, pres, "circle",   fx + 1.38, fy + 0.20, 0.24, 0.24, "FACC15"); // sm yellow circ
  kit.drawGeo(p3, pres, "circle",   fx + 1.98, fy + 0.56, 0.70, 0.70, "FACC15"); // lg yellow circ 2
  kit.drawGeo(p3, pres, "triangle", fx + 2.98, fy + 0.22, 0.24, 0.24, "16A34A"); // sm green tri 1
  kit.drawGeo(p3, pres, "square",   fx + 3.60, fy + 0.14, 0.70, 0.70, "EF4444"); // lg red sq
  kit.drawGeo(p3, pres, "rect",     fx + 0.08, fy + 1.80, 0.46, 0.24, "16A34A"); // sm green rect
  kit.drawGeo(p3, pres, "circle",   fx + 0.94, fy + 1.62, 0.70, 0.70, "FACC15"); // lg yellow circ 3
  kit.drawGeo(p3, pres, "triangle", fx + 2.06, fy + 2.14, 0.24, 0.24, "16A34A"); // sm green tri 2
  kit.drawGeo(p3, pres, "triangle", fx + 2.84, fy + 1.60, 0.24, 0.24, "16A34A"); // sm green tri 3
  kit.drawGeo(p3, pres, "triangle", fx + 3.22, fy + 1.32, 0.66, 0.64, "FACC15"); // lg yellow tri
  kit.drawGeo(p3, pres, "triangle", fx + 4.06, fy + 2.18, 0.24, 0.24, "EA580C"); // sm orange tri
  kit.drawGeo(p3, pres, "circle",   fx + 0.36, fy + 3.12, 0.24, 0.24, "FACC15"); // sm yellow circ 2
  kit.drawGeo(p3, pres, "square",   fx + 1.54, fy + 3.44, 0.26, 0.26, "EF4444"); // sm red sq 1
  kit.drawGeo(p3, pres, "square",   fx + 2.66, fy + 3.18, 0.26, 0.26, "EF4444"); // sm red sq 2
  kit.drawGeo(p3, pres, "rect",     fx + 3.44, fy + 3.04, 0.88, 0.68, "0284C7"); // lg blue rect

  // Bottom number circles 1..8
  for (let n = 1; n <= 8; n++) {
    const nx = tx + 0.54 + (n - 1) * 0.72;
    p3.addShape(pres.ShapeType.ellipse, { x: nx, y: 7.56, w: 0.50, h: 0.50, fill: { color: "EFF6FF" }, line: { color: "38BDF8", width: 1.3 } });
    p3.addText(String(n), { x: nx, y: 7.56, w: 0.50, h: 0.50, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  }

  p3.addNotes(
    "Page 3 - Classwork #5:\n" +
    "- Total shapes = 15 (8 circled: 3 large yellow circles + 2 small red squares + 3 small green triangles; 7 not circled).\n" +
    "- Cross out 8 (circled) and 7 (not circled). Large shapes = 6; Circles = 5; Green shapes = 4."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #6) Draw Sequence, HW #2 (orig #7) Grid Sums, HW #3 (orig #8)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1,
    "Draw shapes that are described by the frames. Notice what changes from one shape to the next:",
    { isChallenge: isAdv }
  );
  kit.addCard(p5, pres, L, tx, 1.54, cardW, 2.26);
  const hwRules = [
    ["sym_large_y.png", "sym_col_green.png",  "sym_shape_square.png"],
    ["sym_small_y.png", "sym_col_green.png",  "sym_shape_square.png"],
    ["sym_small_y.png", "sym_col_yellow.png", "sym_shape_circle.png"],
    ["sym_large_y.png", "sym_col_red.png",    "sym_shape_triangle.png"],
  ];
  hwRules.forEach((r, i) => {
    const rx = tx + 0.20 + i * 1.60;
    drawStrip3(p5, pres, rx, 1.74, r);
    kit.addCard(p5, pres, L, rx, 2.26, 1.20, 1.32, { dash: true, border: L.inputBorder, radius: 0.08 });
  });

  kit.addHLine(p5, pres, L, g5.cx, 4.00, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 4.18, g5.cw, 2, "Fill in the empty squares:");
  kit.addCard(p5, pres, L, tx, 4.66, cardW, 2.46);

  // Build exact 16x3 colored block strip for L48 #7 (Left: 5 purple + 3 blue + 1 green; Right: 4 blue + 2 yellow + 4 red)
  const gx0 = tx + 0.34, gy0 = 4.86, cs = 0.37;
  const blkMap = {};
  for (let c = 0; c < 5; c++) blkMap[`0,${c}`] = "9333EA";
  for (let c = 1; c < 4; c++) blkMap[`1,${c}`] = "0369A1";
  blkMap[`2,1`] = "16A34A";
  for (let c = 8; c < 12; c++) blkMap[`0,${c}`] = "0369A1";
  for (let c = 10; c < 12; c++) blkMap[`1,${c}`] = "FACC15";
  for (let c = 9; c < 13; c++) blkMap[`2,${c}`] = "DC2626";
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 16; c++) {
      const col = blkMap[`${r},${c}`] || "EFF6FF";
      p5.addShape(pres.ShapeType.rect, { x: gx0 + c * cs, y: gy0 + r * cs, w: cs, h: cs, fill: { color: col }, line: { color: "334155", width: blkMap[`${r},${c}`] ? 1.2 : 0.7 } });
    }
  }
  p5.addText("5 + 3 + 1 =", { x: tx + 0.38, y: 6.22, w: 1.32, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p5, pres, L, tx + 1.78, 6.22, 0.42, "");
  p5.addText("4 + 2 +", { x: tx + 3.44, y: 6.22, w: 0.90, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p5, pres, L, tx + 4.42, 6.22, 0.42, "");
  p5.addText("=", { x: tx + 4.86, y: 6.22, w: 0.24, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p5, pres, L, tx + 5.14, 6.22, 0.42, "");

  kit.addHLine(p5, pres, L, g5.cx, 7.34, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 7.50, g5.cw, 3, "Continue the pattern:");
  kit.addCard(p5, pres, L, tx, 7.98, cardW, 2.06);
  kit.addImageFit(p5, path.join(A48, "p8_pattern_grid.png"), tx + 0.14, 8.12, cardW - 0.28, 1.76);

  p5.addNotes(
    "Page 5 - Homework (#1-#3):\n" +
    "- HW #1 (orig #6): Large green square -> Small green square (size changes) -> Small yellow circle (color & shape change) -> Large red triangle (size, color & shape change).\n" +
    "- HW #2 (orig #7): 5 + 3 + 1 = 9; 4 + 2 + 4 = 10.\n" +
    "- HW #3 (orig #8): Growing concentric yellow circles (1, 2, 3 rings)."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #4 (orig #9) Matching 6 Flowers
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 4, "Color the flowers so that they all match the first flower:");
  kit.addCard(p6, pres, L, tx, 1.54, cardW, 7.40);

  for (let i = 1; i <= 6; i++) {
    const col = (i - 1) % 3, row = Math.floor((i - 1) / 3);
    kit.addImageFit(p6, path.join(A48, `flower_${i}.png`), tx + 0.24 + col * 2.12, 2.00 + row * 3.30, 1.92, 2.60);
  }

  p6.addNotes(
    "Page 6 - Homework #4 (orig #9):\n" +
    "- Color the empty petals on flowers 2-6 to match the top-left reference flower (top=green, clockwise: cyan, orange, pink, yellow, navy, red, purple)."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson48_Properties_of_Objects_and_Symbols_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

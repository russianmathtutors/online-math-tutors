/**
 * Builds Kindergarten Lesson 44: Symbols. (Regular + Advanced)
 * Source: Kindergarten_Lesson 44_Symbols.pptx (#1-#9)
 *   Classwork (Pages 1-3): #1-#6
 *   Homework  (Pages 4-6): Divider + HW #1-#3 (original #7-#9)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A44 = path.join(ASSETS, "l44");

const LESSON_NUM = 44;
const LESSON_TITLE = "Symbols";
const LESSON_FOLDER = "Lessons 41-50";

function symPath(name) {
  return path.join(A44, name);
}

function drawSymBox(slide, pres, x, y, sz, symFile = null) {
  slide.addShape(pres.ShapeType.rect, { x, y, w: sz, h: sz, fill: { color: "EFF6FF" }, line: { color: "38BDF8", width: 1.1 } });
  if (symFile) {
    kit.addImageFit(slide, symPath(symFile), x + 0.04, y + 0.04, sz - 0.08, sz - 0.08);
  }
}

function drawSymbolTree(slide, pres, cx, topY, syms, shapeFn = null) {
  if (shapeFn) shapeFn();
  const boxY = topY + 0.72, sz = 0.44, gap = 0.56;
  const xs = [cx - gap - sz / 2, cx - sz / 2, cx + gap - sz / 2];
  // 3 connecting spokes from vertex (cx, topY + 0.14) to box tops
  const vx = cx, vy = topY + 0.10;
  slide.addShape(pres.ShapeType.line, { x: xs[0] + sz / 2, y: vy, w: vx - (xs[0] + sz / 2), h: boxY - vy, flipH: true, line: { color: "1E293B", width: 1.1 } });
  slide.addShape(pres.ShapeType.line, { x: vx, y: vy, w: 0, h: boxY - vy, line: { color: "1E293B", width: 1.1 } });
  slide.addShape(pres.ShapeType.line, { x: vx, y: vy, w: xs[2] + sz / 2 - vx, h: boxY - vy, line: { color: "1E293B", width: 1.1 } });
  xs.forEach((bx, i) => drawSymBox(slide, pres, bx, boxY, sz, syms ? syms[i] : null));
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1 Weather Symbols + #2 Size Symbols
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1, "What kind of weather do these symbols represent?");
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.38, cardW, 3.60);

  // 5 weather cards (3 top, 2 bottom centered)
  const wCards = [
    { img: "weather_sun.png",    x: tx + 0.24, y: 2.54, w: 1.90, h: 1.44 },
    { img: "weather_cloudy.png", x: tx + 2.34, y: 2.54, w: 1.90, h: 1.44 },
    { img: "weather_partly.png", x: tx + 4.44, y: 2.54, w: 1.90, h: 1.44 },
    { img: "weather_rain.png",   x: tx + 1.24, y: 4.24, w: 1.90, h: 1.52 },
    { img: "weather_snow.png",   x: tx + 3.44, y: 4.24, w: 1.90, h: 1.52 },
  ];
  for (const wc of wCards) {
    kit.addCard(p1, pres, L, wc.x, wc.y, wc.w, wc.h, { border: "38BDF8", radius: 0.14 });
    kit.addImageFit(p1, symPath(wc.img), wc.x + 0.16, wc.y + 0.10, wc.w - 0.32, wc.h - 0.20);
  }

  kit.addHLine(p1, pres, L, g1.cx, 6.20, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.38, g1.cw, 2,
    "Mark the large shape with the large-size symbol and the small one with the small-size symbol:"
  );
  kit.addCard(p1, pres, L, tx, 6.94, cardW, 2.74);

  // Legend row at top of #2 card
  p1.addText("Large =", { x: tx + 1.10, y: 7.10, w: 0.86, h: 0.38, fontFace: kit.HEAD_FONT, fontSize: 12, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  drawSymBox(p1, pres, tx + 2.02, 7.08, 0.42, "sym_large_y.png");
  p1.addText("Small =", { x: tx + 3.30, y: 7.10, w: 0.86, h: 0.38, fontFace: kit.HEAD_FONT, fontSize: 12, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  drawSymBox(p1, pres, tx + 4.22, 7.08, 0.42, "sym_small_y.png");

  // 3 groups (Circles, Squares, 3 Triangles)
  kit.addCard(p1, pres, L, tx + 0.20, 7.72, 1.88, 1.16, { fill: "EFF6FF", border: "38BDF8", radius: 0.08 });
  kit.drawGeo(p1, pres, "circle", tx + 0.44, 8.06, 0.50, 0.50, "EF4444");
  kit.drawGeo(p1, pres, "circle", tx + 1.12, 7.90, 0.82, 0.82, "16A34A");
  drawSymBox(p1, pres, tx + 0.48, 8.94, 0.42, "sym_small_y.png");
  drawSymBox(p1, pres, tx + 1.32, 8.94, 0.42, null);

  kit.addCard(p1, pres, L, tx + 2.34, 7.72, 1.88, 1.16, { fill: "EFF6FF", border: "38BDF8", radius: 0.08 });
  kit.drawGeo(p1, pres, "square", tx + 2.58, 7.92, 0.78, 0.78, "0369A1");
  kit.drawGeo(p1, pres, "square", tx + 3.54, 8.08, 0.48, 0.48, "D946EF");
  drawSymBox(p1, pres, tx + 2.76, 8.94, 0.42, null);
  drawSymBox(p1, pres, tx + 3.57, 8.94, 0.42, null);

  kit.addCard(p1, pres, L, tx + 4.48, 7.72, 1.92, 1.16, { fill: "EFF6FF", border: "38BDF8", radius: 0.08 });
  kit.drawGeo(p1, pres, "triangle", tx + 4.62, 8.14, 0.42, 0.38, "FACC15");
  kit.drawGeo(p1, pres, "triangle", tx + 5.14, 7.94, 0.68, 0.62, "EF4444");
  kit.drawGeo(p1, pres, "triangle", tx + 5.90, 8.14, 0.42, 0.38, "16A34A");
  drawSymBox(p1, pres, tx + 4.62, 8.94, 0.42, null);
  drawSymBox(p1, pres, tx + 5.27, 8.94, 0.42, null);
  drawSymBox(p1, pres, tx + 5.90, 8.94, 0.42, null);

  p1.addNotes(
    "Page 1 - Classwork (#1-#2):\n" +
    "- #1: Sunny, cloudy/overcast, partly cloudy, rainy, snowy.\n" +
    "- #2: Group 1 = Small, Large; Group 2 = Large, Small; Group 3 = Small, Large, Small."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 Pattern + #4 Tag Symbols + #5 Build Pictures
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 3, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 1.44, cardW, 1.92);
  kit.addImageFit(p2, symPath("p3_pattern_grid.png"), tx + 0.14, 1.60, cardW - 0.28, 1.60);

  kit.addHLine(p2, pres, L, g2.cx, 3.54, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 3.70, g2.cw, 4,
    "Mark the size, shape, and color of the following shapes with symbols:"
  );
  kit.addCard(p2, pres, L, tx, 4.18, cardW, 2.22);

  drawSymbolTree(p2, pres, tx + 1.12, 4.96, ["sym_small_y.png", "sym_col_navy.png", "sym_shape_triangle.png"], () => {
    kit.drawGeo(p2, pres, "triangle", tx + 1.12 - 0.34, 4.34, 0.68, 0.56, "1E3A8A");
  });
  drawSymbolTree(p2, pres, tx + 3.30, 4.96, null, () => {
    kit.drawGeo(p2, pres, "circle", tx + 3.30 - 0.46, 4.26, 0.92, 0.72, "EF4444");
  });
  drawSymbolTree(p2, pres, tx + 5.48, 4.96, null, () => {
    kit.drawGeo(p2, pres, "square", tx + 5.48 - 0.30, 4.34, 0.60, 0.58, "0369A1");
  });

  kit.addHLine(p2, pres, L, g2.cx, 6.58, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 6.74, g2.cw, 5,
    "Draw pictures in the boxes below using the indicated shapes:"
  );
  kit.addCard(p2, pres, L, tx, 7.22, cardW, 2.86);

  // Two recipe strips + generous blank drawing cards directly underneath (fixed from original!)
  const drawRecipe = (rx, ry, items) => {
    const cw = 0.98, rh = 0.68;
    items.forEach(([cnt, ySym, shSym], i) => {
      const cx = rx + i * cw;
      p2.addShape(pres.ShapeType.rect, { x: cx, y: ry, w: cw, h: rh, fill: { color: "EFF6FF" }, line: { color: "38BDF8", width: 1.0 } });
      p2.addText(cnt, { x: cx + 0.04, y: ry, w: 0.24, h: rh, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
      kit.addImageFit(p2, symPath(ySym), cx + 0.26, ry + 0.14, 0.34, 0.40);
      kit.addImageFit(p2, symPath(shSym), cx + 0.60, ry + 0.16, 0.34, 0.36);
    });
    kit.addCard(p2, pres, L, rx, ry + 0.78, items.length * cw, 1.56, { dash: true, border: L.inputBorder, radius: 0.10 });
  };
  drawRecipe(tx + 0.22, 7.42, [
    ["2", "sym_small_y.png", "sym_shape_triangle.png"],
    ["1", "sym_large_y.png", "sym_shape_circle.png"],
    ["2", "sym_small_y.png", "sym_shape_square.png"],
  ]);
  drawRecipe(tx + 3.44, 7.42, [
    ["1", "sym_large_y.png", "sym_shape_square.png"],
    ["1", "sym_large_y.png", "sym_shape_circle.png"],
    ["4", "sym_small_y.png", "sym_shape_triangle.png"],
  ]);

  p2.addNotes(
    "Page 2 - Classwork (#3-#5):\n" +
    "- #4: Small/Navy/Triangle (given); Large/Red/Circle; Small/Blue/Square.\n" +
    "- #5: Left box: draw a picture (such as a toy or figure) with 2 small triangles, 1 large circle, and 2 small squares. Right box: 1 large square, 1 large circle, and 4 small triangles (e.g. a cat or house)."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #6 Number Web (8, 9, 10)
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.08, g3.cw, 6,
    "Write down the missing numbers in the empty squares:"
  );
  kit.addCard(p3, pres, L, tx, 1.62, cardW, 7.20);

  // Draw crisp 12 boxes (top 4? No 4 top, 2 side, 4 bottom -> 3 + 2 + 3 + 4 = 12) + center circles 8, 9, 10
  const targets = {
    8:  { cx: tx + 2.04, cy: 5.10 },
    9:  { cx: tx + 3.30, cy: 5.10 },
    10: { cx: tx + 4.56, cy: 5.10 },
  };
  const boxes = [
    // Top row of 4 boxes (wait original had 6 top! Let's check: top row has 6, mid row 2, bottom row 6 = 14! Look at L44 Slide 5 carefully!)
    // Actually original L44 Slide 5 has:
    // Top row (6): [3+[]] -> 8, [[]+2] -> 8, [3+[]] -> 9, [[]+1] -> 9, [6+[]] -> 10, [[]+2] -> 10
    // Mid row (2): [[]+1] -> 8, [5+[]] -> 10
    // Bottom row (6): [4+[]] -> 8, [9-[]] -> 8, [[]+4] -> 9, [2+[]] -> 9, [9+[]] -> 10, [[]+7] -> 10
    { x: tx + 0.22, y: 2.06, tok: ["3",  "+", ""],  t: 8 },
    { x: tx + 1.24, y: 2.06, tok: ["",   "+", "2"], t: 8 },
    { x: tx + 2.26, y: 2.06, tok: ["3",  "+", ""],  t: 9 },
    { x: tx + 3.28, y: 2.06, tok: ["",   "+", "1"], t: 9 },
    { x: tx + 4.30, y: 2.06, tok: ["6",  "+", ""],  t: 10 },
    { x: tx + 5.32, y: 2.06, tok: ["",   "+", "2"], t: 10 },

    { x: tx + 0.22, y: 4.82, tok: ["",   "+", "1"], t: 8 },
    { x: tx + 5.32, y: 4.82, tok: ["5",  "+", ""],  t: 10 },

    { x: tx + 0.22, y: 7.72, tok: ["4",  "+", ""],  t: 8 },
    { x: tx + 1.24, y: 7.72, tok: ["9",  "−", ""],  t: 8 },
    { x: tx + 2.26, y: 7.72, tok: ["",   "+", "4"], t: 9 },
    { x: tx + 3.28, y: 7.72, tok: ["2",  "+", ""],  t: 9 },
    { x: tx + 4.30, y: 7.72, tok: ["9",  "+", ""],  t: 10 },
    { x: tx + 5.32, y: 7.72, tok: ["",   "+", "7"], t: 10 },
  ];
  const bw = 0.96, bh = 0.56;
  for (const bx of boxes) {
    const x1 = bx.x + bw / 2;
    const y1 = bx.y < 3.0 ? bx.y + bh : bx.y > 6.5 ? bx.y : bx.y + bh / 2;
    const tPt = targets[bx.t];
    const x2 = tPt.cx + (bx.y === 4.82 ? (bx.x < 3 ? -0.32 : 0.32) : 0);
    const y2 = bx.y < 3.0 ? tPt.cy - 0.32 : bx.y > 6.5 ? tPt.cy + 0.32 : tPt.cy;
    p3.addShape(pres.ShapeType.line, {
      x: Math.min(x1, x2), y: Math.min(y1, y2),
      w: Math.abs(x2 - x1), h: Math.abs(y2 - y1),
      flipH: (x1 > x2) !== (y1 > y2) ? true : false, // Note in PPTX line flipV when negative slope
      line: { color: "475569", width: 1.2 },
    });
  }
  // Draw center target circles + expression boxes on top of connector lines
  for (const [val, pt] of Object.entries(targets)) {
    const cr = 0.68;
    p3.addShape(pres.ShapeType.ellipse, { x: pt.cx - cr / 2, y: pt.cy - cr / 2, w: cr, h: cr, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.8 } });
    p3.addText(val, { x: pt.cx - cr / 2, y: pt.cy - cr / 2, w: cr, h: cr, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: "DC2626", align: "center", valign: "middle", margin: 0, isTextBox: true });
  }
  for (const bx of boxes) {
    p3.addShape(pres.ShapeType.rect, { x: bx.x, y: bx.y, w: bw, h: bh, fill: { color: "EFF6FF" }, line: { color: "38BDF8", width: 1.2 } });
    const [a, op, b] = bx.tok;
    const ey = bx.y + 0.10, sq = 0.36;
    if (a === "") kit.addSignBox(p3, pres, L, bx.x + 0.08, ey, sq, "");
    else p3.addText(a, { x: bx.x + 0.08, y: ey, w: 0.24, h: sq, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    p3.addText(op, { x: bx.x + (a === "" ? 0.44 : 0.32), y: ey, w: 0.20, h: sq, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    if (b === "") kit.addSignBox(p3, pres, L, bx.x + 0.52, ey, sq, "");
    else p3.addText(b, { x: bx.x + 0.64, y: ey, w: 0.24, h: sq, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  }

  p3.addNotes(
    "Page 3 - Classwork #6 Answer key:\n" +
    "- Target 8: 3+[5], [6]+2, [7]+1, 4+[4], 9-[1].\n" +
    "- Target 9: 3+[6], [8]+1, [5]+4, 2+[7].\n" +
    "- Target 10: 6+[4], [8]+2, 5+[5], 9+[1], [3]+7."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #7) Draw Missing Shapes from Symbol Trees
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1,
    "Draw the missing shapes described by the symbols below (the first one is done as an example):",
    { isChallenge: isAdv }
  );
  kit.addCard(p5, pres, L, tx, 1.54, cardW, 7.20);

  const trees = [
    { cx: tx + 1.12, y: 3.16, syms: ["sym_small_y.png", "sym_col_pink.png", "sym_shape_circle.png"], ex: true },
    { cx: tx + 3.30, y: 3.16, syms: ["sym_small_y.png", "sym_col_navy.png", "sym_shape_triangle.png"] },
    { cx: tx + 5.48, y: 3.16, syms: ["sym_large_y.png", "sym_col_green.png", "sym_shape_square.png"] },
    { cx: tx + 1.12, y: 6.72, syms: ["sym_small_y.png", "sym_col_olive.png", "sym_shape_square.png"] },
    { cx: tx + 3.30, y: 6.72, syms: [null, "sym_col_yellow.png", "sym_shape_oval.png"] },
    { cx: tx + 5.48, y: 6.72, syms: ["sym_small_y.png", "sym_col_red.png", "sym_shape_circle.png"] },
  ];
  for (const tr of trees) {
    drawSymbolTree(p5, pres, tr.cx, tr.y, tr.syms, tr.ex ? () => {
      // Properly SMALL pink circle matching [small Y | pink | circle] (fixed from oversized example!)
      kit.drawGeo(p5, pres, "circle", tr.cx - 0.25, tr.y - 0.62, 0.50, 0.50, "E879F9");
    } : null);
  }

  p5.addNotes(
    "Page 5 - Homework #1 (orig #7):\n" +
    "- Row 1: Small pink circle (example, sized smaller to match Small symbol), Small navy triangle, Large green square.\n" +
    "- Row 2: Small dark-green square, Yellow oval (any size), Small red circle."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #2 (orig #8) Stump Scene + HW #3 (orig #9) Star Pattern
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 2,
    "What did the artist hide behind the stump? Look closely at the scene and explain:"
  );
  kit.addCard(p6, pres, L, tx, 1.54, cardW, 4.10);
  kit.addImageFit(p6, symPath("p8_stump_scene.png"), tx + 0.16, 1.66, cardW - 0.32, 3.86);

  kit.addHLine(p6, pres, L, g6.cx, 5.88, g6.cw);

  tx = kit.addPrompt(p6, pres, L, g6.cx, 6.08, g6.cw, 3, "Continue the pattern:");
  kit.addCard(p6, pres, L, tx, 6.56, cardW, 2.34);
  kit.addImageFit(p6, symPath("p9_pattern_grid.png"), tx + 0.14, 6.76, cardW - 0.28, 1.94);

  p6.addNotes(
    "Page 6 - Homework (#2-#3):\n" +
    "- HW #2 (orig #8): 5 bird tail feathers peek up from behind the tree stump (the hidden bird is behind the stump!).\n" +
    "- HW #3 (orig #9): Alternate red circle with yellow star and green square with yellow star."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson44_Symbols_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

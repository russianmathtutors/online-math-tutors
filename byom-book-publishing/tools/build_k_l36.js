/**
 * Builds Kindergarten Lesson 36: Digit and Number 9. (Regular + Advanced)
 * Source: Kindergarten_Lesson 36_Digit and number 9.pptx (#1-#10)
 *   Classwork (Pages 1-3): #1-#6
 *   Homework  (Pages 4-6): Divider + HW #1-#4 (original #8a, #8b, #9, #10)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A36 = path.join(ASSETS, "l36");
const A32 = path.join(ASSETS, "l32");

const LESSON_NUM = 36;
const LESSON_TITLE = "Digit and Number 9";
const LESSON_FOLDER = "Lessons 31-40";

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

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.86, g1.cw, 1,
    "How to name all the objects in the picture in one word? Group them and make up all possible equalities."
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.48, cardW, 3.66);

  // 3x3 plants grid on left (3 trees, 3 stemmed flowers, 3 blossoms)
  const plantGrid = [
    ["tree_oak.png", "tree_lime.png", "tree_emerald.png"],
    ["flower_lily.png", "flower_daisy.png", "flower_sunflower.png"],
    ["blossom_magenta.png", "blossom_red.png", "blossom_pink.png"],
  ];
  plantGrid.forEach((row, r) => {
    row.forEach((fn, c) => {
      kit.addImageFit(p1, path.join(A36, fn), tx + 0.30 + c * 1.18, 2.66 + r * 1.12, 1.02, 1.00);
    });
  });

  // 4 fact-family rows on right
  drawFactRow(p1, pres, L, tx + 4.38, 2.94, "6", "+", "3", "");
  drawFactRow(p1, pres, L, tx + 4.38, 3.64, "",  "+", "",  "");
  drawFactRow(p1, pres, L, tx + 4.38, 4.34, "",  "-", "",  "");
  drawFactRow(p1, pres, L, tx + 4.38, 5.04, "",  "-", "",  "");

  kit.addHLine(p1, pres, L, g1.cx, 6.38, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.58, g1.cw, 2, "Color the pictures in different ways:");
  kit.addCard(p1, pres, L, tx, 7.06, cardW, 2.90);

  // 6 groups of 3 botanical leaves (2 rows x 3 cols)
  const leafGroups = [
    ["leaf_yellow.png", "leaf_green.png", "leaf_red.png"],
    ["leaf_green.png",  "leaf_bw.png",    "leaf_bw.png"],
    ["leaf_red.png",    "leaf_bw.png",    "leaf_bw.png"],
    ["leaf_yellow.png", "leaf_bw.png",    "leaf_bw.png"],
    ["leaf_bw.png",     "leaf_bw.png",    "leaf_bw.png"],
    ["leaf_bw.png",     "leaf_bw.png",    "leaf_bw.png"],
  ];
  leafGroups.forEach((grp, idx) => {
    const col = idx % 3, row = Math.floor(idx / 3);
    const gx = tx + 0.24 + col * 2.12;
    const gy = 7.46 + row * 1.14;
    grp.forEach((fn, k) => {
      const bx = gx + k * 0.62;
      p1.addShape(pres.ShapeType.rect, { x: bx, y: gy, w: 0.62, h: 0.72, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.3 } });
      kit.addImageFit(p1, path.join(A36, fn), bx + 0.05, gy + 0.05, 0.52, 0.62);
    });
  });

  p1.addNotes(
    "Page 1 - Classwork (#1-#2):\n" +
    "- #1: All objects are 'plants' (6 flowers + 3 trees = 9): 6+3=9, 3+6=9, 9-6=3, 9-3=6.\n" +
    "- #2: All 6 color permutations of Yellow, Green, Red leaves: (Y,G,R), (G,Y,R), (R,Y,G), (Y,R,G), (G,R,Y), (R,G,Y)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4, #5
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.10, g2.cw, 3, "Draw the symbols as shown in the example:");
  kit.addCard(p2, pres, L, tx, 1.60, cardW, 2.38);

  // Legend box centered at top of card
  const lgX = tx + 1.44, lgY = 1.76, lgW = 3.72, lgH = 0.86;
  p2.addShape(pres.ShapeType.roundRect, { x: lgX, y: lgY, w: lgW, h: lgH, rectRadius: 0.14, fill: { color: "F8FAFC" }, line: { color: "38BDF8", width: 1.5 } });
  // Legend 1: Tri (+)
  kit.drawGeo(p2, pres, "triangle", lgX + 0.18, lgY + 0.12, 0.66, 0.62, "FFFFFF", "1E293B", 1.5);
  p2.addText("+", { x: lgX + 0.18, y: lgY + 0.28, w: 0.66, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: "DC2626", align: "center", valign: "middle", margin: 0, isTextBox: true });
  // Legend 2: Circle (-)
  kit.drawGeo(p2, pres, "circle", lgX + 1.06, lgY + 0.12, 0.62, 0.62, "FFFFFF", "1E293B", 1.5);
  p2.addText("-", { x: lgX + 1.06, y: lgY + 0.12, w: 0.62, h: 0.62, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: "DC2626", align: "center", valign: "middle", margin: 0, isTextBox: true });
  // Legend 3: Rect (x)
  p2.addShape(pres.ShapeType.rect, { x: lgX + 1.88, y: lgY + 0.16, w: 0.68, h: 0.54, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.5 } });
  p2.addText("x", { x: lgX + 1.88, y: lgY + 0.16, w: 0.68, h: 0.54, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: "DC2626", align: "center", valign: "middle", margin: 0, isTextBox: true });
  // Legend 4: Oval (/)
  p2.addShape(pres.ShapeType.ellipse, { x: lgX + 2.74, y: lgY + 0.16, w: 0.80, h: 0.54, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.5 } });
  p2.addText("\u00F7", { x: lgX + 2.74, y: lgY + 0.16, w: 0.80, h: 0.54, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: "DC2626", align: "center", valign: "middle", margin: 0, isTextBox: true });

  // 11 blank target shapes cleanly centered inside card
  const seq11 = ["circle", "rect", "circle", "triangle", "oval", "triangle", "rect", "circle", "oval", "triangle", "rect"];
  const gap11 = 0.068;
  const total11 = seq11.reduce((s, k) => s + (k === "oval" ? 0.60 : 0.46), 0) + (seq11.length - 1) * gap11;
  let sx = tx + (cardW - total11) / 2;
  seq11.forEach((k) => {
    const w = k === "oval" ? 0.60 : 0.46;
    const h = 0.46;
    if (k === "oval") p2.addShape(pres.ShapeType.ellipse, { x: sx, y: 3.12, w, h, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.5 } });
    else if (k === "rect") p2.addShape(pres.ShapeType.rect, { x: sx, y: 3.12, w, h, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.5 } });
    else kit.drawGeo(p2, pres, k, sx, 3.12, w, h, "FFFFFF", "1E293B", 1.5);
    sx += w + gap11;
  });

  kit.addHLine(p2, pres, L, g2.cx, 4.18, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.36, g2.cw, 4, "Draw lines and find the answer:");
  kit.addCard(p2, pres, L, tx, 4.86, cardW, 2.24);
  kit.addImageFit(p2, path.join(A36, "p4_nl_0_9.png"), tx + 0.22, 5.02, 3.86, 0.88);
  p2.addText("9 - 3 - 4 =", { x: tx + 4.18, y: 5.24, w: 1.48, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p2, pres, L, tx + 5.74, 5.24, 0.44, "");

  kit.addImageFit(p2, path.join(A36, "p4_nl_0_9.png"), tx + 0.22, 6.06, 3.86, 0.88);
  p2.addText("2 + 5 + 1 =", { x: tx + 4.18, y: 6.28, w: 1.48, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p2, pres, L, tx + 5.74, 6.28, 0.44, "");

  kit.addHLine(p2, pres, L, g2.cx, 7.30, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 7.50, g2.cw, 5, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 7.98, cardW, 2.02);
  kit.addImageFit(p2, path.join(A36, "p5_pattern_grid.png"), tx + 0.14, 8.14, cardW - 0.28, 1.70);

  p2.addNotes(
    "Page 2 - Classwork (#3-#5):\n" +
    "- #3: Draw + in triangles, - in circles, x in rectangles, and division sign in ovals.\n" +
    "- #4: 9 - 3 - 4 = 2; 2 + 5 + 1 = 8.\n" +
    "- #5: Continue tracing and drawing the geometric blue mice across the 24-column grid."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #6 (9 Cats vs 8 Dogs Pairing!)
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.14, g3.cw, 6,
    "Pair up the cats with the dogs. Did any pets remain without their pair? Who was it? How many?"
  );
  kit.addCard(p3, pres, L, tx, 1.74, cardW, 7.60);

  // Red pairing arc on top-left pair (cat_1 <-> dog_1)
  kit.addImageFit(p3, path.join(A36, "p6_pair_arc.png"), tx + 0.86, 1.98, 1.24, 0.42);

  // 9 distinct watercolor cats (using all 4 varied poses!) + 8 distinct watercolor dogs (all 4 varied poses!)
  const pets = [
    // Row 1 (3 cats, 2 dogs)
    ["cat_1.png", 0.26, 2.16], ["dog_1.png", 1.78, 2.22], ["cat_2.png", 3.06, 2.16], ["cat_4.png", 4.18, 2.18], ["dog_2.png", 5.44, 2.22],
    // Row 2 (3 cats, 2 dogs)
    ["dog_4.png", 0.28, 4.02], ["cat_3.png", 1.38, 3.68], ["dog_3.png", 2.66, 4.18], ["cat_1.png", 4.18, 3.84], ["cat_2.png", 5.44, 4.38],
    // Row 3 (2 cats, 1 dog mid-low)
    ["cat_4.png", 1.30, 5.14], ["cat_3.png", 3.48, 5.46],
    // Row 4 (1 cat, 4 dogs -> wait check totals!)
    ["dog_3.png", 0.22, 6.64], ["cat_2.png", 1.62, 6.80], ["dog_2.png", 2.86, 6.68], ["dog_1.png", 4.16, 6.82], ["dog_4.png", 5.42, 6.64],
  ];
  // Double-check count in code: cats = 3+3+2+1 = 9; dogs = 2+2+0+4 = 8! Exact match!
  pets.forEach(([fn, dx, py]) => {
    kit.addImageFit(p3, path.join(A36, fn), tx + dx, py, 1.00, 1.00);
  });

  // Single-line crisp answer prompt at bottom of card (fits cleanly on 1 line!)
  p3.addText("Who remained without a pair?", {
    x: tx + 0.20, y: 8.50, w: 2.94, h: 0.46,
    fontFace: kit.HEAD_FONT, fontSize: 12.0, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true,
  });
  p3.addShape(pres.ShapeType.line, { x: tx + 3.16, y: 8.84, w: 1.24, h: 0, line: { color: L.heading, width: 1.3 } });
  p3.addText("How many?", {
    x: tx + 4.46, y: 8.50, w: 1.20, h: 0.46,
    fontFace: kit.HEAD_FONT, fontSize: 12.0, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true,
  });
  kit.addSignBox(p3, pres, L, tx + 5.76, 8.50, 0.46, "");

  p3.addNotes(
    "Page 3 - Classwork #6:\n" +
    "- There are 9 blue-gray cats and 8 golden-orange dogs. After pairing 1-to-1, 1 cat remains without a pair (9 > 8 by 1)."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #8a), HW #2 (orig #8b Ski Maze)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.10, g5.cw, 1,
    "Draw lines between pictures and charts. Find the whole and the parts:"
  );
  kit.addCard(p5, pres, L, tx, 1.60, cardW, 3.68);

  const bxY = 1.76, bW = 1.98, bH = 1.48;
  for (let i = 0; i < 3; i++) {
    p5.addShape(pres.ShapeType.roundRect, { x: tx + 0.18 + i * 2.14, y: bxY, w: bW, h: bH, rectRadius: 0.16, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.4 } });
  }
  // Box 1: 2 wolves + 5 sheep
  const x1 = tx + 0.18;
  kit.addImageFit(p5, path.join(A36, "wolf.png"), x1 + 0.08, bxY + 0.12, 0.56, 0.58);
  kit.addImageFit(p5, path.join(A36, "wolf.png"), x1 + 0.08, bxY + 0.78, 0.56, 0.58);
  [[0.70, 0.08], [1.34, 0.08], [1.02, 0.46], [0.70, 0.84], [1.34, 0.84]].forEach(([dx, dy]) => {
    kit.addImageFit(p5, path.join(A36, "sheep.png"), x1 + dx, bxY + dy, 0.54, 0.54);
  });

  // Box 2: 2 flying birds + 3 perched birds
  const x2 = tx + 2.32;
  kit.addImageFit(p5, path.join(A36, "bird_fly.png"), x2 + 0.20, bxY + 0.08, 0.72, 0.60);
  kit.addImageFit(p5, path.join(A36, "bird_fly.png"), x2 + 1.04, bxY + 0.08, 0.72, 0.60);
  [0.14, 0.74, 1.32].forEach((dx) => {
    kit.addImageFit(p5, path.join(A36, "bird_perch.png"), x2 + dx, bxY + 0.78, 0.54, 0.60);
  });

  // Box 3: 3 red apples + 6 tangerines
  const x3 = tx + 4.46;
  [[0.76, 0.08], [0.16, 0.86], [1.40, 0.76]].forEach(([dx, dy]) => {
    kit.addImageFit(p5, path.join(A32, "apple_whole.png"), x3 + dx, bxY + dy, 0.46, 0.50);
  });
  [[0.14, 0.12], [1.44, 0.14], [0.46, 0.48], [1.04, 0.52], [0.72, 0.94], [1.14, 0.96]].forEach(([dx, dy]) => {
    kit.addImageFit(p5, path.join(A36, "tangerine.png"), x3 + dx, bxY + dy, 0.40, 0.40);
  });

  // Red starter curve from Box 1 bottom to Chart 3 top
  kit.addImageFit(p5, path.join(A36, "p8_starter_curve.png"), tx + 1.06, 3.24, 4.38, 0.52);

  // 3 Whole-part charts + equations
  const charts = [
    { fn: "p8_chart_1.png", eq: "5 - 2 =" },
    { fn: "p8_chart_2.png", eq: "3 + 6 =" },
    { fn: "p8_chart_3.png", eq: "2 + 5 =" },
  ];
  charts.forEach((ch, i) => {
    const cx = tx + 0.18 + i * 2.14;
    kit.addImageFit(p5, path.join(A36, ch.fn), cx + 0.08, 3.72, 1.82, 0.82);
    p5.addText(ch.eq, { x: cx + 0.22, y: 4.68, w: 0.96, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p5, pres, L, cx + 1.24, 4.68, 0.42, "");
  });

  kit.addHLine(p5, pres, L, g5.cx, 5.48, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 5.66, g5.cw, 2,
    "Look, Jake has lost one of his skis. Help him find the way to get it back."
  );
  kit.addCard(p5, pres, L, tx, 6.20, cardW, 3.78);

  // Winter ski maze + Snowman left + Boy Skier top-right + Lost Red Ski bottom-left
  kit.addImageFit(p5, path.join(A36, "p8_ski_maze.png"), tx + 1.12, 6.90, 5.26, 2.52);
  kit.addImageFit(p5, path.join(A36, "snowman.png"),     tx + 0.14, 7.26, 0.96, 1.48);
  kit.addImageFit(p5, path.join(A36, "boy_skier.png"),   tx + 5.40, 6.26, 1.02, 0.96);
  kit.addImageFit(p5, path.join(A36, "lost_ski.png"),    tx + 1.38, 9.42, 1.24, 0.48);

  p5.addNotes(
    "Page 5 - Homework #1-#2 (original #8a-#8b):\n" +
    "- HW #1: Box 1 (2 wolves + 5 sheep) -> Chart 3 (2 + 5 = 7, example); Box 2 (2 flying + 3 perched birds) -> Chart 1 (5 - 2 = 3); Box 3 (3 apples + 6 oranges) -> Chart 2 (3 + 6 = 9).\n" +
    "- HW #2: Trace the unique open snow path from Jake at the top-right opening down to his lost red ski at the bottom-left exit."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #3 (orig #9), HW #4 (orig #10)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 1.14, g6.cw, 3, "Draw shapes, so that there are 9 of them in each picture:");
  kit.addCard(p6, pres, L, tx, 1.66, cardW, 3.60);

  const sBoxes = [
    { kind: "circle",   col: "16A34A", n: 7 },
    { kind: "triangle", col: "EF2424", n: 5 },
    { kind: "square",   col: "1D6FB8", n: 6 },
    { kind: "oval",     col: "C25E14", n: 8 },
  ];
  sBoxes.forEach((sb, idx) => {
    const bx = tx + 0.16 + idx * 1.60;
    const by = 1.96, bw = 1.48, bh = 2.94;
    p6.addShape(pres.ShapeType.rect, { x: bx, y: by, w: bw, h: bh, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.5 } });
    for (let k = 0; k < sb.n; k++) {
      const c = k % 3, r = Math.floor(k / 3);
      const sx = bx + 0.14 + c * 0.44;
      const sy = by + 0.24 + r * 0.90;
      if (sb.kind === "oval") {
        p6.addShape(pres.ShapeType.ellipse, { x: sx, y: sy + 0.04, w: 0.36, h: 0.24, fill: { color: sb.col }, line: { color: "1E293B", width: 1.3 }, rotate: -40 });
      } else {
        kit.drawGeo(p6, pres, sb.kind, sx, sy, 0.34, 0.34, sb.col, "1E293B", 1.3);
      }
    }
  });

  kit.addHLine(p6, pres, L, g6.cx, 5.56, g6.cw);

  tx = kit.addPrompt(p6, pres, L, g6.cx, 5.82, g6.cw, 4, "Continue the pattern:");
  kit.addCard(p6, pres, L, tx, 6.32, cardW, 2.94);
  kit.addImageFit(p6, path.join(A36, "p10_pattern_grid.png"), tx + 0.14, 6.56, cardW - 0.28, 2.46);

  p6.addNotes(
    "Page 6 - Homework #3-#4 (original #9-#10):\n" +
    "- HW #3: Draw 2 green circles (7+2=9), 4 red triangles (5+4=9), 3 blue squares (6+3=9), 1 brown oval (8+1=9).\n" +
    "- HW #4: Trace and repeat the blue-petal / green-square / red-diamond / yellow-center flower medallions."
  );

  const suffix = isAdv ? "Advanced" : "Regular";
  const outPath = kit.outPathFor(levelKey, `RMT_BYOM_Kindergarten_Lesson36_Digit_and_Number_9_${suffix}.pptx`, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

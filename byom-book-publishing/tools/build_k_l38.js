/**
 * Builds Kindergarten Lesson 38: Area: Measurement of Area. (Regular + Advanced)
 * Source: Kindergarten_Lesson 38_Area_measurement of area.pptx (#1-#7)
 *   Classwork (Pages 1-3): #1-#4
 *   Homework  (Pages 4-6): Divider + HW #1-#3 (original #5-#7)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A38 = path.join(ASSETS, "l38");

const LESSON_NUM = 38;
const LESSON_TITLE = "Area: Measurement of Area";
const LESSON_FOLDER = "Lessons 31-40";

function drawShapePill(slide, pres, x, y, w, h, shapes, dashed = false) {
  slide.addShape(pres.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.14,
    fill: { color: "FFFFFF" },
    line: { color: "38BDF8", width: 1.5, dashType: dashed ? "dash" : "solid" },
  });
  if (!shapes || shapes.length === 0) return;
  const n = shapes.length;
  const sz = Math.min(0.40, (w - 0.18) / n - 0.05);
  const gap = (w - n * sz) / (n + 1);
  shapes.forEach(([kind, col], i) => {
    kit.drawGeo(slide, pres, kind, x + gap + i * (sz + gap), y + (h - sz) / 2, sz, sz, col, "1E293B", 1.3);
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
  // PAGE 1 (RECTO - CW): Opener + #1 (Unit Square Mirror Game)
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Unit square. Mirror game: Draw identical shapes on the other side of the line and count the number of square units in each of them. What do all these shapes have in common?"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.74, cardW, 5.40);
  kit.addImageFit(p1, path.join(A38, "p1_mirror_grid.png"), tx + 0.18, 3.04, cardW - 0.36, 4.30);

  p1.addText("Each shape has area =", { x: tx + 0.96, y: 7.46, w: 2.76, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 14.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p1, pres, L, tx + 3.80, 7.46, 0.44, "");
  p1.addText("square units", { x: tx + 4.32, y: 7.46, w: 1.50, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 14.5, bold: true, color: L.heading, align: "left", valign: "middle", margin: 0, isTextBox: true });

  p1.addNotes(
    "Page 1 - Classwork #1:\n" +
    "- Reflect each of the 6 colored tetrominoes across its thick vertical mirror line. All 6 shapes have the exact same area: 4 square units!"
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #2, #3
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.14, g2.cw, 2, "Draw lines and write down the answers:");
  kit.addCard(p2, pres, L, tx, 1.66, cardW, 3.56);

  // Two large, ultra-readable 0..9 number lines (FIXED start dots 4 and 5!)
  kit.addImageFit(p2, path.join(A38, "p2_nl_4.png"), tx + 0.24, 1.94, 4.08, 1.04);
  p2.addText("4 + 3 + 2 =", { x: tx + 4.36, y: 2.24, w: 1.48, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p2, pres, L, tx + 5.92, 2.24, 0.44, "");

  kit.addImageFit(p2, path.join(A38, "p2_nl_5.png"), tx + 0.24, 3.56, 4.08, 1.04);
  p2.addText("5 + 4 - 4 =", { x: tx + 4.36, y: 3.86, w: 1.48, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p2, pres, L, tx + 5.92, 3.86, 0.44, "");

  kit.addHLine(p2, pres, L, g2.cx, 5.52, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 5.80, g2.cw, 3, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 6.30, cardW, 2.94);
  kit.addImageFit(p2, path.join(A38, "p3_pattern_grid.png"), tx + 0.14, 6.54, cardW - 0.28, 2.46);

  p2.addNotes(
    "Page 2 - Classwork (#2-#3):\n" +
    "- #2 (fixed number lines to 0..9 with start dots at 4 and 5): 4 + 3 + 2 = 9; 5 + 4 - 4 = 5.\n" +
    "- #3: Repeat alternating green/red diamonds in the top two rows and yellow/navy stars in the bottom two rows."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #4
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.18, g3.cw, 4,
    "Draw missing shapes and fill in the empty squares. What do you notice?"
  );
  kit.addCard(p3, pres, L, tx, 1.74, cardW, 6.10);

  const G3 = [["circle", "16A34A"], ["circle", "EF2424"], ["circle", "EF2424"]];
  const Y1 = [["square", "FDE047"]];
  const ALL4 = [...G3, ...Y1];

  const rows4 = [
    { y: 2.18, s1: G3,   w1: 1.44, op: "+", s2: Y1,   w2: 0.78, w3: 1.72, eq: "3 + 1 =" },
    { y: 3.52, s1: ALL4, w1: 1.72, op: "-", s2: G3,   w2: 1.44, w3: 0.78, eq: "4 - 3 =" },
    { y: 5.08, s1: ALL4, w1: 1.72, op: "-", s2: Y1,   w2: 0.78, w3: 1.44, eq: "4 - 1 =" },
    { y: 6.42, s1: Y1,   w1: 0.78, op: "+", s2: G3,   w2: 1.44, w3: 1.72, eq: "1 + 3 =" },
  ];
  rows4.forEach((r) => {
    const x1 = tx + 0.16;
    drawShapePill(p3, pres, x1, r.y, r.w1, 0.74, r.s1);
    p3.addText(r.op, { x: x1 + r.w1, y: r.y, w: 0.28, h: 0.74, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    const x2 = x1 + r.w1 + 0.28;
    drawShapePill(p3, pres, x2, r.y, r.w2, 0.74, r.s2);
    p3.addText("=", { x: x2 + r.w2, y: r.y, w: 0.28, h: 0.74, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    const x3 = x2 + r.w2 + 0.28;
    drawShapePill(p3, pres, x3, r.y, r.w3, 0.74, [], true);

    p3.addText(r.eq, { x: tx + 4.86, y: r.y + 0.15, w: 1.02, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p3, pres, L, tx + 5.96, r.y + 0.15, 0.44, "");
  });

  p3.addNotes(
    "Page 3 - Classwork #4:\n" +
    "- Row 1: draw all 4 shapes, 3 + 1 = 4. Row 2: draw 1 yellow square, 4 - 3 = 1. Row 3: draw 1 green + 2 red circles, 4 - 1 = 3. Row 4: draw all 4 shapes, 1 + 3 = 4."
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
    "Write down the missing numbers. Color the same stripes with the same color:"
  );
  kit.addCard(p5, pres, L, tx, 1.72, cardW, 3.60);

  // 4 horizontal 9-cell number strips (FIXED off-by-one typo on Strip 2: '2' moved to col 7 so 9..1 matches Strip 4!)
  const strips = [
    ["", "2", "3", "", "", "", "7", "", ""],  // 1..9
    ["", "", "7", "6", "", "", "", "2", ""],  // 9..1 (fixed!)
    ["1", "", "", "", "5", "6", "", "", ""],  // 1..9
    ["", "8", "7", "", "", "4", "", "", ""],  // 9..1
  ];
  const cellW = 0.64, cellH = 0.56;
  const sx0 = tx + (cardW - 9 * cellW) / 2;
  strips.forEach((vals, row) => {
    const sy = 2.02 + row * 0.78;
    vals.forEach((v, col) => {
      p5.addShape(pres.ShapeType.rect, {
        x: sx0 + col * cellW, y: sy, w: cellW, h: cellH,
        fill: { color: "EFF6FF" }, line: { color: "38BDF8", width: 1.4 },
      });
      if (v) {
        p5.addText(v, {
          x: sx0 + col * cellW, y: sy, w: cellW, h: cellH,
          fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading,
          align: "center", valign: "middle", margin: 0, isTextBox: true,
        });
      }
    });
  });

  kit.addHLine(p5, pres, L, g5.cx, 5.62, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 5.88, g5.cw, 2, "Continue the pattern:");
  kit.addCard(p5, pres, L, tx, 6.38, cardW, 2.94);
  kit.addImageFit(p5, path.join(A38, "p6_pattern_grid.png"), tx + 0.14, 6.62, cardW - 0.28, 2.46);

  p5.addNotes(
    "Page 5 - Homework #1-#2 (original #5-#6):\n" +
    "- HW #1 (fixed off-by-one '2' in Strip 2): Strips 1 & 3 are 1,2,3,4,5,6,7,8,9 (same color); Strips 2 & 4 are 9,8,7,6,5,4,3,2,1 (same color).\n" +
    "- HW #2: Alternate red and green stylized pine-tree ornaments across the grid."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #3 (orig #7 Build Houses)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 1.16, g6.cw, 3,
    "Game: Let's build houses. Build houses as shown in the example:"
  );
  kit.addCard(p6, pres, L, tx, 1.72, cardW, 7.10);

  const drawHouse = (hx, roofCol, roofNum, exFill, exTxt) => {
    // Trapezoid roof
    p6.addShape(pres.ShapeType.trapezoid, { x: hx, y: 2.16, w: 2.40, h: 0.88, fill: { color: roofCol }, line: { color: "1E293B", width: 1.8 } });
    // White circle with red number
    p6.addShape(pres.ShapeType.ellipse, { x: hx + 0.88, y: 2.28, w: 0.64, h: 0.64, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.5 } });
    p6.addText(roofNum, { x: hx + 0.88, y: 2.28, w: 0.64, h: 0.64, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: "DC2626", align: "center", valign: "middle", margin: 0, isTextBox: true });
    // 2x2 rooms below roof
    const rw = 1.04, rh = 0.84, rx0 = hx + 0.16, ry0 = 3.04;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        const isEx = (r === 0 && c === 1);
        p6.addShape(pres.ShapeType.rect, {
          x: rx0 + c * rw, y: ry0 + r * rh, w: rw, h: rh,
          fill: { color: isEx ? exFill : "FFFFFF" }, line: { color: "1E293B", width: 1.6 },
        });
        if (isEx) {
          p6.addText(exTxt, {
            x: rx0 + c * rw, y: ry0 + r * rh, w: rw, h: rh,
            fontFace: kit.HEAD_FONT, fontSize: 15.5, bold: true, color: "111827",
            align: "center", valign: "middle", margin: 0, isTextBox: true,
          });
        }
      }
    }
  };
  drawHouse(tx + 0.36, "B45309", "8", "9333EA", "4 + 4");
  drawHouse(tx + 3.44, "16A34A", "9", "EC72D8", "1 + 8");

  // Smooth red curved example arcs from room center-right (y=3.44) directly to brick top-center (y=7.04)
  kit.addImageFit(p6, path.join(A38, "p7_curve_left.png"),  tx + 2.56, 3.44, 0.86, 3.60);
  kit.addImageFit(p6, path.join(A38, "p7_curve_right.png"), tx + 5.64, 3.44, 0.86, 3.60);

  // 8 colorful bricks in 2 staggered rows below
  const bricks = [
    { x: tx + 0.22, y: 5.54, col: "1D6FB8", txt: "2 + 6", fg: "FFFFFF" },
    { x: tx + 1.80, y: 5.54, col: "FDE047", txt: "7 + 2", fg: "111827" },
    { x: tx + 3.38, y: 5.54, col: "EF2424", txt: "5 + 3", fg: "FFFFFF" },
    { x: tx + 4.96, y: 5.54, col: "16A34A", txt: "4 + 5", fg: "FFFFFF" },
    { x: tx + 0.88, y: 7.04, col: "FDBA74", txt: "1 + 7", fg: "111827" },
    { x: tx + 2.38, y: 7.04, col: "9333EA", txt: "4 + 4", fg: "FFFFFF" },
    { x: tx + 3.88, y: 7.04, col: "92400E", txt: "6 + 3", fg: "FFFFFF" },
    { x: tx + 5.38, y: 7.04, col: "EC72D8", txt: "1 + 8", fg: "111827" },
  ];
  bricks.forEach((b) => {
    p6.addShape(pres.ShapeType.rect, { x: b.x, y: b.y, w: 1.06, h: 0.72, fill: { color: b.col }, line: { color: "1E293B", width: 1.5 } });
    p6.addText(b.txt, { x: b.x, y: b.y, w: 1.06, h: 0.72, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: b.fg, align: "center", valign: "middle", margin: 0, isTextBox: true });
  });

  p6.addNotes(
    "Page 6 - Homework #3 (original #7):\n" +
    "- House 8 bricks: 4 + 4 (purple, example), 2 + 6 (blue), 5 + 3 (red), 1 + 7 (peach).\n" +
    "- House 9 bricks: 1 + 8 (pink, example), 7 + 2 (yellow), 4 + 5 (green), 6 + 3 (brown)."
  );

  const suffix = isAdv ? "Advanced" : "Regular";
  const outPath = kit.outPathFor(levelKey, `RMT_BYOM_Kindergarten_Lesson38_Area_Measurement_of_Area_${suffix}.pptx`, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

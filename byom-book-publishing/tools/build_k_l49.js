/**
 * Builds Kindergarten Lesson 49: Properties of Objects and Symbols. (Regular + Advanced)
 * Source: Kindergarten_Lesson 49_Properties of objects and symbols.pptx (#1-#7)
 *   Classwork (Pages 1-3): Legend + #1-#5
 *   Homework  (Pages 4-5): Divider + HW #1-#2 (original #6-#7)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A49 = path.join(ASSETS, "l49");
const A44 = path.join(ASSETS, "l44");

const LESSON_NUM = 49;
const LESSON_TITLE = "Properties of Objects and Symbols";
const LESSON_FOLDER = "Lessons 41-50";

function symPath(f) {
  return path.join(A44, f);
}

function drawSymBox(slide, pres, x, y, sz, symFile = null) {
  slide.addShape(pres.ShapeType.rect, { x, y, w: sz, h: sz, fill: { color: "EFF6FF" }, line: { color: "38BDF8", width: 1.1 } });
  if (symFile) kit.addImageFit(slide, symPath(symFile), x + 0.04, y + 0.04, sz - 0.08, sz - 0.08);
}

function drawStrip3(slide, pres, x, y, sz, syms) {
  (syms || [null, null, null]).forEach((s, i) => drawSymBox(slide, pres, x + i * sz, y, sz, s));
}

function drawPolyBlocks(slide, pres, ox, oy, cellSz, coords, fillCol) {
  for (const [r, c] of coords) {
    slide.addShape(pres.ShapeType.rect, {
      x: ox + c * cellSz, y: oy + r * cellSz, w: cellSz, h: cellSz,
      fill: { color: fillCol }, line: { color: "1E293B", width: 1.1 },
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
  // PAGE 1 (RECTO - CW): Opener + Negation Symbols Legend + #1 Cross Out Unused
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  const cardW = g1.cw - 0.50; // 6.60
  const rx = g1.cx + 0.50;
  kit.addCard(p1, pres, L, rx, 1.94, cardW, 2.26, { border: "38BDF8", fill: "F8FAFC", radius: 0.14 });

  // 4 negation examples inside top card
  const negRows = [
    { x: rx + 0.24, y: 2.16, syms: ["sym_small_y.png",     "sym_col_red.png",     "sym_shape_circle.png"],     res: ["circle",   "EF4444", 0.34] },
    { x: rx + 0.24, y: 3.12, syms: ["sym_large_y_not.png", "sym_col_red.png",     "sym_shape_circle.png"],     res: ["circle",   "EF4444", 0.54] }, // NOT large? Wait L49 Slide 2: top-left has small Y -> small red circle; bottom-left has slashed large Y -> large! Actually small Y slashed = NOT small = large! Let's use sym_small_y_not.png -> large red circle!
    { x: rx + 3.44, y: 2.16, syms: ["sym_small_y.png",     "sym_col_red_not.png", "sym_shape_circle.png"],     res: ["circle",   "1E3A8A", 0.34] },
    { x: rx + 3.44, y: 3.12, syms: ["sym_small_y.png",     "sym_col_red.png",     "sym_shape_circle_not.png"], res: ["triangle", "EF4444", 0.38] },
  ];
  negRows[1].syms[0] = "sym_small_y_not.png";
  for (const nr of negRows) {
    kit.addCard(p1, pres, L, nr.x, nr.y, 2.90, 0.72, { border: "93C5FD", radius: 0.08 });
    drawStrip3(p1, pres, nr.x + 0.14, nr.y + 0.14, 0.44, nr.syms);
    p1.addShape(pres.ShapeType.line, { x: nr.x + 1.56, y: nr.y + 0.36, w: 0.48, h: 0, line: { color: "1E293B", width: 1.4, endArrowType: "triangle" } });
    const [k, c, dsz] = nr.res;
    kit.drawGeo(p1, pres, k, nr.x + 2.40 - dsz / 2, nr.y + 0.36 - dsz / 2, dsz, dsz, c);
  }

  kit.addHLine(p1, pres, L, g1.cx, 4.44, g1.cw);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 4.64, g1.cw, 1,
    "Cross out the frames that indicate properties NOT used for the shape in the center:"
  );
  kit.addCard(p1, pres, L, tx, 5.20, cardW, 4.10);

  const drawFrameGrid3x3 = (fx, fy, centerKind, centerCol, centerSz) => {
    kit.addCard(p1, pres, L, fx, fy, 2.74, 3.30, { border: "38BDF8", radius: 0.12 });
    const cells = [
      ["sym_col_yellow.png", "sym_col_navy.png", "sym_col_red.png"],
      ["sym_shape_square.png", null, "sym_small_y.png"],
      ["sym_shape_oval.png", "sym_shape_circle.png", "sym_large_y.png"],
    ];
    cells.forEach((row, r) => row.forEach((s, c) => {
      const cx = fx + 0.24 + c * 0.88, cy = fy + 0.26 + r * 1.00;
      if (s) drawSymBox(p1, pres, cx, cy, 0.50, s);
      else kit.drawGeo(p1, pres, centerKind, cx + 0.25 - centerSz / 2, cy + 0.25 - centerSz / 2, centerSz, centerSz, centerCol);
    }));
  };
  drawFrameGrid3x3(tx + 0.28, 5.60, "triangle", "FACC15", 0.56);
  drawFrameGrid3x3(tx + 3.58, 5.60, "circle",   "EF4444", 0.64);

  p1.addNotes(
    "Page 1 - Classwork #1:\n" +
    "- Left box (small yellow triangle): keep Yellow and Small Y; cross out Navy, Red, Square, Oval, Circle, Large Y.\n" +
    "- Right box (large red circle): keep Red, Circle, and Large Y; cross out Yellow, Navy, Square, Oval, Small Y."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #2 Draw Flowers + #3 Equal-Area Polyominoes + #4 Pattern
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 2,
    "Draw the flowers described by the symbol frames onto the bare stems:"
  );
  kit.addCard(p2, pres, L, tx, 1.50, cardW, 2.74);

  drawStrip3(p2, pres, tx + 0.22, 1.72, 0.44, ["sym_small_y_not.png", "sym_col_navy.png",     "sym_shape_circle.png"]);
  drawStrip3(p2, pres, tx + 0.22, 2.58, 0.44, ["sym_small_y.png",     "sym_col_navy_not.png", "sym_shape_circle.png"]);
  drawStrip3(p2, pres, tx + 0.22, 3.44, 0.44, ["sym_small_y.png",     "sym_col_navy.png",     "sym_shape_circle_not.png"]);
  kit.addImageFit(p2, path.join(A49, "p2_flower_girl.png"), tx + 1.80, 1.62, 4.62, 2.50);

  kit.addHLine(p2, pres, L, g2.cx, 4.44, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.62, g2.cw, 3,
    "Color the shapes that have the same area using the same color:"
  );
  kit.addCard(p2, pres, L, tx, 5.10, cardW, 2.18);

  // 4 polyominoes matching L49 Slide 4 (Red=7, Purple=8, Pink=8, Blue=7!)
  drawPolyBlocks(p2, pres, tx + 0.28, 5.42, 0.44, [[0,0],[0,1],[1,1],[1,2],[2,0],[2,1],[2,2]], "EF4444"); // 7 sq
  drawPolyBlocks(p2, pres, tx + 1.86, 5.42, 0.44, [[0,0],[0,1],[0,2],[1,0],[1,2],[2,0],[2,1],[2,2]], "7E22CE"); // 8 sq (hollow 3x3)
  drawPolyBlocks(p2, pres, tx + 3.44, 5.42, 0.44, [[0,0],[0,1],[0,2],[1,0],[1,1],[2,0],[2,1],[2,2]], "E879F9"); // 8 sq (C-shape)
  drawPolyBlocks(p2, pres, tx + 5.02, 5.42, 0.44, [[0,1],[0,2],[1,0],[1,2],[2,0],[2,1],[2,2]], "0284C7"); // 7 sq

  kit.addHLine(p2, pres, L, g2.cx, 7.46, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 7.62, g2.cw, 4, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 8.06, cardW, 2.02);
  kit.addImageFit(p2, path.join(A49, "p4_pattern_grid.png"), tx + 0.14, 8.20, cardW - 0.28, 1.72);

  p2.addNotes(
    "Page 2 - Classwork (#2-#4):\n" +
    "- #2: Flower 1 = large blue circle flower; Flower 2 = small non-blue circle flower; Flower 3 = small blue non-circle flower.\n" +
    "- #3: Shape 1 (7 squares) and Shape 4 (7 squares) share area 7; Shape 2 (8 squares) and Shape 3 (8 squares) share area 8.\n" +
    "- #4: Growing circle towers: 1, 2, 4, 6."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5 Negated Rules + Odd One Out
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.08, g3.cw, 5,
    "Circle all the shapes indicated by the frames. Which circled shape is not like the others?"
  );
  kit.addCard(p3, pres, L, tx, 1.66, cardW, 6.20);

  drawStrip3(p3, pres, tx + 0.30, 1.94, 0.44, ["sym_small_y.png",     "sym_col_navy.png",    "sym_shape_circle_not.png"]);
  drawStrip3(p3, pres, tx + 2.64, 1.94, 0.44, ["sym_large_y.png",     "sym_col_red_not.png", "sym_shape_square.png"]);
  drawStrip3(p3, pres, tx + 4.98, 1.94, 0.44, ["sym_small_y_not.png", "sym_col_red.png",     "sym_shape_circle_not.png"]);

  // 6 shapes below (matching L49 Slide 5 exact layout!)
  kit.drawGeo(p3, pres, "square", tx + 0.50, 5.20, 0.46, 0.46, "1E3A8A"); // small navy square -> circled (#1)
  kit.drawGeo(p3, pres, "circle", tx + 1.48, 6.32, 0.46, 0.46, "1E3A8A"); // small navy circle
  kit.drawGeo(p3, pres, "square", tx + 2.02, 3.64, 0.84, 0.84, "EF4444"); // large red square -> circled (#3)
  kit.drawGeo(p3, pres, "square", tx + 3.04, 5.98, 0.84, 0.84, "1E3A8A"); // large navy square -> circled (#2)
  kit.drawGeo(p3, pres, "circle", tx + 4.30, 3.64, 0.84, 0.84, "1E3A8A"); // large navy circle
  kit.drawGeo(p3, pres, "circle", tx + 5.36, 5.96, 0.84, 0.84, "EF4444"); // large red circle

  p3.addNotes(
    "Page 3 - Classwork #5:\n" +
    "- Circled shapes: small navy square (frame 1), large navy square (frame 2), large red square (frame 3).\n" +
    "- Odd one out among the circled squares: the small navy square (the only small one) or the large red square (the only red one)."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #6) Beads String + HW #2 (orig #7) Flower Beds
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1,
    "Collect 8 identical beads on a string. How many beads are left over? Circle the correct number:",
    { isChallenge: isAdv }
  );
  kit.addCard(p5, pres, L, tx, 1.54, cardW, 2.86);

  // Smooth wavy black string + 15 beads (9 yellow, 3 blue, 2 red, 1 green -> exact count matching L49 Slide 6: 15 - 8 = 7!)
  kit.addImageFit(p5, path.join(A49, "p6_bead_string.png"), tx + 0.20, 2.26, 0.98, 0.98);
  const beads = [
    [1.14, 0.20, "FACC15"], [1.74, 0.34, "1E3A8A"], [2.36, 0.24, "EF4444"], [3.02, 0.54, "FACC15"],
    [3.70, 0.22, "FACC15"], [4.38, 0.34, "FACC15"], [5.08, 0.24, "1E3A8A"], [5.72, 0.32, "FACC15"],
    [1.82, 1.08, "FACC15"], [2.52, 0.92, "FACC15"], [3.46, 0.96, "EF4444"], [4.08, 0.88, "1E3A8A"],
    [5.34, 0.90, "FACC15"], [5.86, 0.98, "16A34A"], [5.58, 1.44, "FACC15"],
  ];
  for (const [bx, by, bcol] of beads) {
    kit.drawGeo(p5, pres, "circle", tx + bx, 1.66 + by, 0.26, 0.26, bcol);
  }
  ["5", "6", "7", "8"].forEach((num, i) => {
    kit.addSignBox(p5, pres, L, tx + 2.02 + i * 0.66, 3.68, 0.44, num);
  });

  kit.addHLine(p5, pres, L, g5.cx, 4.64, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 4.82, g5.cw, 2,
    "Make the right flower bed match the left one. Describe the upper-right and lower-left corners using symbols in the frames below:"
  );
  kit.addCard(p5, pres, L, tx, 5.50, cardW, 4.24);

  // Two 3x3 flower beds (cell = 0.84)
  const bsz = 0.82, lx = tx + 0.44, rxBed = tx + 3.68, by0 = 5.76;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    p5.addShape(pres.ShapeType.rect, { x: lx + c * bsz, y: by0 + r * bsz, w: bsz, h: bsz, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.2 } });
    p5.addShape(pres.ShapeType.rect, { x: rxBed + c * bsz, y: by0 + r * bsz, w: bsz, h: bsz, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.2 } });
  }
  // Left bed contents matching L49 Slide 6:
  kit.drawGeo(p5, pres, "circle",   lx + 0.50,           by0 + 0.08, 0.24, 0.24, "FACC15"); // top-left 2 circles
  kit.drawGeo(p5, pres, "circle",   lx + 0.10,           by0 + 0.44, 0.24, 0.24, "EF4444");
  kit.drawGeo(p5, pres, "circle",   lx + 2 * bsz + 0.12, by0 + 0.12, 0.58, 0.58, "1E3A8A"); // top-right large blue circle
  // Center 5 small red dots (4 corners + center)
  [[0.12,0.12],[0.52,0.12],[0.32,0.32],[0.12,0.52],[0.52,0.52]].forEach(([dx, dy]) => {
    kit.drawGeo(p5, pres, "circle", lx + bsz + dx, by0 + bsz + dy, 0.18, 0.18, "EF4444");
  });
  kit.drawGeo(p5, pres, "triangle", lx + 0.24,           by0 + 2 * bsz + 0.24, 0.34, 0.34, "16A34A"); // lower-left small green triangle
  kit.drawGeo(p5, pres, "square",   lx + 2 * bsz + 0.24, by0 + 2 * bsz + 0.24, 0.34, 0.34, "FACC15"); // lower-right small yellow square

  // Bottom symbol frames for Upper-Right & Lower-Left descriptions
  drawStrip3(p5, pres, tx + 1.56, 8.76, 0.52, null);
  drawStrip3(p5, pres, tx + 3.52, 8.76, 0.52, null);

  p5.addNotes(
    "Page 5 - Homework (#1-#2):\n" +
    "- HW #1 (orig #6): 8 yellow beads go on the string, leaving 7 beads (1 yellow, 3 blue, 2 red, 1 green) -> circle 7.\n" +
    "- HW #2 (orig #7): Copy all flowers into the matching cells on the right. Upper-right = Large / Blue / Circle; Lower-left = Small / Green / Triangle."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson49_Properties_of_Objects_and_Symbols_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

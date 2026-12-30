/**
 * Builds Kindergarten Lesson 37: Area: Measurement of Area. (Regular + Advanced)
 * Source: Kindergarten_Lesson 37_Area_measurement of area.pptx (#1-#9)
 *   Classwork (Pages 1-3): #1-#6
 *   Homework  (Pages 4-6): Divider + HW #1-#3 (original #7-#9)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A37 = path.join(ASSETS, "l37");

const LESSON_NUM = 37;
const LESSON_TITLE = "Area: Measurement of Area";
const LESSON_FOLDER = "Lessons 31-40";

function drawStarEq(slide, pres, L, x, y, a, b, c) {
  slide.addText(String(a), { x, y, w: 0.34, h: 0.38, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  slide.addShape(pres.ShapeType.star5, { x: x + 0.40, y: y + 0.04, w: 0.30, h: 0.30, fill: { color: "FACC15" }, line: { color: "1E293B", width: 1.2 } });
  slide.addText(`${b}  =  ${c}`, { x: x + 0.76, y, w: 1.18, h: 0.38, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "left", valign: "middle", margin: 0, isTextBox: true });
}

function drawPolyomino(slide, pres, ox, oy, cs, cells, fillCol) {
  cells.forEach(([c, r]) => {
    slide.addShape(pres.ShapeType.rect, {
      x: ox + c * cs, y: oy + r * cs, w: cs, h: cs,
      fill: { color: fillCol }, line: { color: "1E293B", width: 1.4 },
    });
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
  // PAGE 1 (RECTO - CW): Opener + #1, #2, #3
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.86, g1.cw, 1, "Which shape takes up more space (larger area)?");
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.34, cardW, 2.02);

  // Shape 1: 3x3 (9 squares): Green corners, Red edges, Yellow center
  const c1 = 0.42;
  const g3x3 = [
    ["16A34A", "EF2424", "16A34A"],
    ["EF2424", "FDE047", "EF2424"],
    ["16A34A", "EF2424", "16A34A"],
  ];
  g3x3.forEach((row, r) => row.forEach((col, c) => {
    p1.addShape(pres.ShapeType.rect, { x: tx + 0.56 + c * c1, y: 2.72 + r * c1, w: c1, h: c1, fill: { color: col }, line: { color: "1E293B", width: 1.4 } });
  }));
  // Shape 2: 2x4 (8 squares)
  const g2x4 = [
    ["1D6FB8", "FDE047"],
    ["FDE047", "EF2424"],
    ["EF2424", "FDE047"],
    ["FDE047", "1D6FB8"],
  ];
  g2x4.forEach((row, r) => row.forEach((col, c) => {
    p1.addShape(pres.ShapeType.rect, { x: tx + 2.86 + c * c1, y: 2.50 + r * c1, w: c1, h: c1, fill: { color: col }, line: { color: "1E293B", width: 1.4 } });
  }));
  // Shape 3: 4x2 (8 squares)
  const g4x2 = [
    ["1D6FB8", "EF2424", "1D6FB8", "EF2424"],
    ["EF2424", "1D6FB8", "EF2424", "1D6FB8"],
  ];
  g4x2.forEach((row, r) => row.forEach((col, c) => {
    p1.addShape(pres.ShapeType.rect, { x: tx + 4.52 + c * c1, y: 2.94 + r * c1, w: c1, h: c1, fill: { color: col }, line: { color: "1E293B", width: 1.4 } });
  }));

  kit.addHLine(p1, pres, L, g1.cx, 4.58, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 4.76, g1.cw, 2,
    "Replace stars with + or - symbols. Check if your answers are correct using a number line:"
  );
  kit.addCard(p1, pres, L, tx, 5.32, cardW, 2.40);
  drawStarEq(p1, pres, L, tx + 0.72, 5.46, 5, 2, 7);
  drawStarEq(p1, pres, L, tx + 3.82, 5.46, 9, 4, 5);
  drawStarEq(p1, pres, L, tx + 0.72, 5.96, 9, 6, 3);
  drawStarEq(p1, pres, L, tx + 3.82, 5.96, 1, 8, 9);
  kit.addImageFit(p1, path.join(A37, "p2_nl_0_9.png"), tx + 0.56, 6.46, 5.48, 1.14);

  kit.addHLine(p1, pres, L, g1.cx, 7.92, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 8.10, g1.cw, 3, "Which shape is extra?");
  kit.addCard(p1, pres, L, tx, 8.56, cardW, 1.46);
  kit.addImageFit(p1, path.join(A37, "p3_pies.png"), tx + 0.30, 8.66, cardW - 0.60, 1.26);

  p1.addNotes(
    "Page 1 - Classwork (#1-#3):\n" +
    "- #1: The 3x3 square has the largest area (9 squares vs 8 squares and 8 squares).\n" +
    "- #2 (extended number line to 0..9): 5 + 2 = 7, 9 - 4 = 5, 9 - 6 = 3, 1 + 8 = 9.\n" +
    "- #3: The red circle is split into 5 (an odd number of) parts, while the others have 4, 6, and 2 (even numbers of) parts."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #4 (8 Area-Matching Polyominoes)
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.18, g2.cw, 4, "Color the shapes that have the same area using the same color:");
  kit.addCard(p2, pres, L, tx, 1.74, cardW, 5.74);

  const cs = 0.44;
  // Row 1: Green X (5), Yellow (6), White I (7), White J (4)
  drawPolyomino(p2, pres, tx + 0.28, 2.38, cs, [[0,0],[2,0],[1,1],[0,2],[2,2]], "16A34A");
  drawPolyomino(p2, pres, tx + 1.94, 2.38, cs, [[0,0],[1,0],[1,1],[2,1],[0,2],[1,2]], "FDE047");
  drawPolyomino(p2, pres, tx + 3.60, 2.38, cs, [[0,0],[1,0],[2,0],[1,1],[0,2],[1,2],[2,2]], "FFFFFF");
  drawPolyomino(p2, pres, tx + 5.36, 2.38, cs, [[1,0],[1,1],[0,2],[1,2]], "FFFFFF");

  // Row 2: Yellow (6), White Arch (7), White T (4), White Z (5)
  drawPolyomino(p2, pres, tx + 0.28, 5.14, cs, [[1,0],[2,0],[1,1],[2,1],[0,2],[1,2]], "FDE047");
  drawPolyomino(p2, pres, tx + 1.94, 5.14, cs, [[0,0],[1,0],[2,0],[0,1],[2,1],[0,2],[2,2]], "FFFFFF");
  drawPolyomino(p2, pres, tx + 3.82, 5.14, cs, [[1,0],[0,1],[1,1],[1,2]], "FFFFFF");
  drawPolyomino(p2, pres, tx + 5.14, 5.14, cs, [[0,0],[1,0],[1,1],[1,2],[2,2]], "FFFFFF");

  p2.addNotes(
    "Page 2 - Classwork #4:\n" +
    "- Area = 5 squares (Green): Top-1 (X) and Bottom-4 (Z).\n" +
    "- Area = 6 squares (Yellow): Top-2 and Bottom-1 (example).\n" +
    "- Area = 7 squares (choose 3rd color): Top-3 (I) and Bottom-2 (Arch).\n" +
    "- Area = 4 squares (choose 4th color): Top-4 (J) and Bottom-3 (T)."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5, #6
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.14, g3.cw, 5,
    "How do you think, which shape has a larger area? Compare them by counting the number of their parts:"
  );
  kit.addCard(p3, pres, L, tx, 1.74, cardW, 3.68);
  kit.addImageFit(p3, path.join(A37, "p5_tri_swan.png"),  tx + 0.56, 2.02, 2.38, 2.34);
  kit.addImageFit(p3, path.join(A37, "p5_tri_crown.png"), tx + 3.56, 2.02, 2.60, 2.34);

  // Count + compare boxes below both mosaics
  p3.addText("Parts:", { x: tx + 0.96, y: 4.66, w: 0.72, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p3, pres, L, tx + 1.76, 4.66, 0.44, "");
  kit.addSignBox(p3, pres, L, tx + 3.08, 4.66, 0.44, "");
  p3.addText("Parts:", { x: tx + 4.02, y: 4.66, w: 0.72, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p3, pres, L, tx + 4.82, 4.66, 0.44, "");

  kit.addHLine(p3, pres, L, g3.cx, 5.72, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 5.98, g3.cw, 6, "Continue the pattern:");
  kit.addCard(p3, pres, L, tx, 6.48, cardW, 2.94);
  kit.addImageFit(p3, path.join(A37, "p6_pattern_grid.png"), tx + 0.14, 6.72, cardW - 0.28, 2.46);

  p3.addNotes(
    "Page 3 - Classwork (#5-#6):\n" +
    "- #5: Both shapes are made of 11 equal triangles (11 = 11), so they have the same area!\n" +
    "- #6: Continue tracing the blue peak/valley wave with alternating lower and upper red circles."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #7 Trains)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.18, g5.cw, 1,
    "Determine the wagon number by counting the points on the train. Find the missing numbers and fill in the empty spaces:"
  );
  kit.addCard(p5, pres, L, tx, 1.84, cardW, 5.88);

  const drawDotBed = (bx, by, w, h, rows, cols) => {
    p5.addShape(pres.ShapeType.roundRect, { x: bx, y: by, w, h, rectRadius: 0.08, fill: { color: "FFFBEB" }, line: { color: "EA580C", width: 2.0 } });
    // Two wheels underneath
    p5.addShape(pres.ShapeType.ellipse, { x: bx + 0.18, y: by + h - 0.02, w: 0.24, h: 0.24, fill: { color: "FACC15" }, line: { color: "1E293B", width: 1.2 } });
    p5.addShape(pres.ShapeType.ellipse, { x: bx + w - 0.42, y: by + h - 0.02, w: 0.24, h: 0.24, fill: { color: "FACC15" }, line: { color: "1E293B", width: 1.2 } });
    const dr = 0.13;
    const dx = (w - 0.20) / cols;
    const dy = (h - 0.14) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        p5.addShape(pres.ShapeType.ellipse, {
          x: bx + 0.10 + (c + 0.5) * dx - dr / 2,
          y: by + 0.07 + (r + 0.5) * dy - dr / 2,
          w: dr, h: dr, fill: { color: "EF2424" }, line: { type: "none" },
        });
      }
    }
  };

  const drawEqWagon = (wx, wy, w, h, num) => {
    kit.addImageFit(p5, path.join(A37, "train_wagon.png"), wx, wy, w, h);
    // Clean, large kid-friendly equation inside wagon + generous 0.40" writing box!
    const ey = wy + h * 0.31;
    p5.addText(`${num} +`, { x: wx + 0.08, y: ey, w: 0.44, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p5, pres, L, wx + 0.54, ey, 0.40, "");
  };

  // Train 1 (top, facing LEFT): Loco + 8-dot flatbed + 4 spacious wagons (1+, 2+, 3+, 4+)
  const t1y = 2.54;
  kit.addImageFit(p5, path.join(A37, "train_loco_left.png"), tx + 0.08, t1y + 0.02, 0.90, 0.94);
  drawDotBed(tx + 1.00, t1y + 0.14, 1.00, 0.68, 2, 4); // 8 red dots
  [1, 2, 3, 4].forEach((n, i) => {
    drawEqWagon(tx + 2.06 + i * 1.12, t1y - 0.04, 1.10, 1.06, n);
  });

  // Train 2 (bottom, facing RIGHT): 4 spacious wagons (4+, 3+, 2+, 1+) + 9-dot flatbed + Loco Right
  const t2y = 5.20;
  [4, 3, 2, 1].forEach((n, i) => {
    drawEqWagon(tx + 0.08 + i * 1.12, t2y - 0.04, 1.10, 1.06, n);
  });
  drawDotBed(tx + 4.58, t2y + 0.10, 1.00, 0.72, 3, 3); // 9 red dots
  kit.addImageFit(p5, path.join(A37, "train_loco_right.png"), tx + 5.62, t2y + 0.02, 0.90, 0.94);

  p5.addNotes(
    "Page 5 - Homework #1 (original #7):\n" +
    "- Top train (8 dots): 1 + 7, 2 + 6, 3 + 5, 4 + 4.\n" +
    "- Bottom train (9 dots): 4 + 5, 3 + 6, 2 + 7, 1 + 8."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #2 (orig #8), HW #3 (orig #9)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 1.10, g6.cw, 2,
    "Draw lines between pictures and charts. Mark the whole and the parts on the line:"
  );
  kit.addCard(p6, pres, L, tx, 1.66, cardW, 3.84);

  const bxY = 1.82, bW = 1.98, bH = 1.64;
  // Box 1: 3 sailing ships + 6 cargo boats (= 9 -> 6 + 3 = 9)
  const b1 = tx + 0.18;
  p6.addShape(pres.ShapeType.roundRect, { x: b1, y: bxY, w: bW, h: bH, rectRadius: 0.16, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.4 } });
  [[0.08, 0.08], [0.22, 0.56], [0.08, 1.06]].forEach(([dx, dy]) => {
    kit.addImageFit(p6, path.join(A37, "ship_sail.png"), b1 + dx, bxY + dy, 0.54, 0.50);
  });
  [[0.74, 0.12], [1.34, 0.24], [0.74, 0.62], [1.34, 0.72], [0.74, 1.10], [1.34, 1.18]].forEach(([dx, dy]) => {
    kit.addImageFit(p6, path.join(A37, "boat_cargo.png"), b1 + dx, bxY + dy, 0.54, 0.42);
  });

  // Box 2 (FIXED count: 5 open + 2 closed = 7 umbrellas to match 7 - 2 = 5!):
  const b2 = tx + 2.32;
  p6.addShape(pres.ShapeType.roundRect, { x: b2, y: bxY, w: bW, h: bH, rectRadius: 0.16, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.4 } });
  kit.addImageFit(p6, path.join(A37, "umb_open_blue.png"),     b2 + 0.10, bxY + 0.12, 0.54, 0.58);
  kit.addImageFit(p6, path.join(A37, "umb_open_yellow.png"),   b2 + 0.72, bxY + 0.12, 0.54, 0.58);
  kit.addImageFit(p6, path.join(A37, "umb_closed_blue.png"),   b2 + 1.38, bxY + 0.12, 0.48, 0.58);
  kit.addImageFit(p6, path.join(A37, "umb_open_yellow.png"),   b2 + 0.08, bxY + 0.88, 0.52, 0.58);
  kit.addImageFit(p6, path.join(A37, "umb_open_blue.png"),     b2 + 0.58, bxY + 0.88, 0.52, 0.58);
  kit.addImageFit(p6, path.join(A37, "umb_open_blue.png"),     b2 + 1.06, bxY + 0.88, 0.52, 0.58);
  kit.addImageFit(p6, path.join(A37, "umb_closed_yellow.png"), b2 + 1.50, bxY + 0.88, 0.44, 0.58);

  // Box 3: Empty dashed drawing box for student to draw 4 + 5 = 9!
  const b3 = tx + 4.46;
  p6.addShape(pres.ShapeType.roundRect, { x: b3, y: bxY, w: bW, h: bH, rectRadius: 0.16, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.4, dashType: "dash" } });

  // 3 blank whole-part charts + equations
  ["6 + 3 =", "7 - 2 =", "4 + 5 ="].forEach((eq, i) => {
    const cx = tx + 0.18 + i * 2.14;
    kit.addImageFit(p6, path.join(A37, "p8_chart_blank.png"), cx + 0.08, 3.84, 1.82, 0.72);
    p6.addText(eq, { x: cx + 0.22, y: 4.82, w: 0.96, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p6, pres, L, cx + 1.24, 4.82, 0.44, "");
  });

  kit.addHLine(p6, pres, L, g6.cx, 5.74, g6.cw);

  tx = kit.addPrompt(p6, pres, L, g6.cx, 5.98, g6.cw, 3, "Continue the pattern:");
  kit.addCard(p6, pres, L, tx, 6.48, cardW, 2.94);
  kit.addImageFit(p6, path.join(A37, "p9_pattern_grid.png"), tx + 0.14, 6.72, cardW - 0.28, 2.46);

  p6.addNotes(
    "Page 6 - Homework #2-#3 (original #8-#9):\n" +
    "- HW #2 (fixed Box 2 umbrella count to 5 open + 2 closed = 7 so it matches 7 - 2 = 5): Box 1 (6 cargo boats + 3 sailboats) -> 6 + 3 = 9; Box 2 (7 umbrellas - 2 closed) -> 7 - 2 = 5; Box 3: draw 4 + 5 objects to match 4 + 5 = 9.\n" +
    "- HW #3: Color and repeat the symmetrical fortress silhouette."
  );

  const suffix = isAdv ? "Advanced" : "Regular";
  const outPath = kit.outPathFor(levelKey, `RMT_BYOM_Kindergarten_Lesson37_Area_Measurement_of_Area_${suffix}.pptx`, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

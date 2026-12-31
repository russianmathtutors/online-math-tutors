/**
 * Builds Kindergarten Lesson 47: Repetition. (Regular + Advanced)
 * Source: Kindergarten_Lesson 47_Repetition.pptx (#1-#9)
 *   Classwork (Pages 1-3): #1-#5
 *   Homework  (Pages 4-6): Divider + HW #1-#4 (original #6-#9)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A47 = path.join(ASSETS, "l47");
const A44 = path.join(ASSETS, "l44");
const A41 = path.join(ASSETS, "l41");

const LESSON_NUM = 47;
const LESSON_TITLE = "Repetition";
const LESSON_FOLDER = "Lessons 41-50";

function drawDieSquare(slide, pres, x, y, sz, n) {
  slide.addShape(pres.ShapeType.roundRect, {
    x, y, w: sz, h: sz, rectRadius: 0.08,
    fill: { color: n > 0 ? "FDBA74" : "FFFFFF" },
    line: { color: "1E293B", width: 1.2 },
  });
  const pips = {
    1: [[0.5, 0.5]],
    2: [[0.25, 0.75], [0.75, 0.25]],
    3: [[0.24, 0.76], [0.5, 0.5], [0.76, 0.24]],
    4: [[0.26, 0.26], [0.74, 0.26], [0.26, 0.74], [0.74, 0.74]],
    5: [[0.24, 0.24], [0.76, 0.24], [0.5, 0.5], [0.24, 0.76], [0.76, 0.76]],
    6: [[0.26, 0.22], [0.74, 0.22], [0.26, 0.5], [0.74, 0.5], [0.26, 0.78], [0.74, 0.78]],
  };
  if (n > 0) {
    const r = sz * 0.16;
    for (const [fx, fy] of pips[n]) {
      slide.addShape(pres.ShapeType.ellipse, { x: x + fx * sz - r / 2, y: y + fy * sz - r / 2, w: r, h: r, fill: { color: "111827" }, line: { type: "none" } });
    }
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
  // PAGE 1 (RECTO - CW): Opener + #1 Missing Dots on Die Faces (9 & 10)
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Draw the missing dots on the die faces. The whole is shown at the bottom of each oval:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.46, cardW, 7.10);

  const ovals = [
    { dice: [2, 4, 0], whole: "9" },
    { dice: [5, 0, 2], whole: "9" },
    { dice: [0, 6, 1], whole: "9" },
    { dice: [4, 4, 0], whole: "10" },
    { dice: [0, 5, 2], whole: "10" },
    { dice: [3, 0, 6], whole: "10" },
  ];
  ovals.forEach((ov, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const ox = tx + 0.24 + col * 3.16, oy = 2.84 + row * 2.18;
    p1.addShape(pres.ShapeType.ellipse, { x: ox, y: oy, w: 2.96, h: 1.56, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.4 } });
    ov.dice.forEach((dVal, j) => {
      drawDieSquare(p1, pres, ox + 0.36 + j * 0.80, oy + 0.44, 0.64, dVal);
    });
    const bx = ox + 1.24, by = oy + 1.38;
    p1.addShape(pres.ShapeType.rect, { x: bx, y: by, w: 0.48, h: 0.36, fill: { color: "EFF6FF" }, line: { color: "DC2626", width: 1.2 } });
    p1.addText(ov.whole, { x: bx, y: by, w: 0.48, h: 0.36, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: "DC2626", align: "center", valign: "middle", margin: 0, isTextBox: true });
  });

  p1.addNotes(
    "Page 1 - Classwork #1 Answer key:\n" +
    "- Row 1 (sum 9): 2+4+[3] | 5+[2]+2.\n" +
    "- Row 2 (sum 9 / 10): [2]+6+1 | 4+4+[2].\n" +
    "- Row 3 (sum 10): [3]+5+2 | 3+[1]+6."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #2 Property Matrix Tables
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 2,
    "Determine the properties of the shapes in the rows and columns of each table, and draw the missing shapes:"
  );
  kit.addCard(p2, pres, L, tx, 1.56, cardW, 7.20);

  // Left 3x4 table: cols = [blank, small Y, large Y]; rows = Circle, Triangle, Square
  const cw1 = 0.86, ch1 = 1.06, xT1 = tx + 0.24, yT1 = 2.50;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      const bg = r === 0 ? "EFF6FF" : "FFFFFF";
      p2.addShape(pres.ShapeType.rect, { x: xT1 + c * cw1, y: yT1 + r * ch1, w: cw1, h: ch1, fill: { color: bg }, line: { color: "38BDF8", width: 1.1 } });
    }
  }
  kit.addImageFit(p2, path.join(A44, "sym_small_y.png"), xT1 + cw1 + 0.16, yT1 + 0.26, 0.54, 0.54);
  kit.addImageFit(p2, path.join(A44, "sym_large_y.png"), xT1 + 2 * cw1 + 0.16, yT1 + 0.26, 0.54, 0.54);
  // Row shapes: Circle (med, sm, lg), Triangle (med, sm, -), Square (med, -, lg) matching L47 Slide 3!
  kit.drawGeo(p2, pres, "circle",   xT1 + 0.23,            yT1 + ch1 + 0.33, 0.40, 0.40, "FFFFFF");
  kit.drawGeo(p2, pres, "circle",   xT1 + cw1 + 0.28,      yT1 + ch1 + 0.38, 0.30, 0.30, "FFFFFF");
  kit.drawGeo(p2, pres, "circle",   xT1 + 2 * cw1 + 0.12,  yT1 + ch1 + 0.22, 0.62, 0.62, "FFFFFF");
  kit.drawGeo(p2, pres, "triangle", xT1 + 0.19,            yT1 + 2 * ch1 + 0.30, 0.48, 0.46, "FFFFFF");
  kit.drawGeo(p2, pres, "triangle", xT1 + cw1 + 0.27,      yT1 + 2 * ch1 + 0.38, 0.32, 0.32, "FFFFFF");
  kit.drawGeo(p2, pres, "square",   xT1 + 0.22,            yT1 + 3 * ch1 + 0.32, 0.42, 0.42, "FFFFFF");
  kit.drawGeo(p2, pres, "square",   xT1 + 2 * cw1 + 0.12,  yT1 + 3 * ch1 + 0.22, 0.62, 0.62, "FFFFFF");

  // Right 5x4 table: cols = [blank, blue scribble, red scribble, green, yellow]; rows = [headers, Circles, Squares, Triangles]
  const cw2 = 0.72, ch2 = 1.06, xT2 = tx + 2.94, yT2 = 2.50;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5; c++) {
      const bg = r === 0 ? "EFF6FF" : "FFFFFF";
      p2.addShape(pres.ShapeType.rect, { x: xT2 + c * cw2, y: yT2 + r * ch2, w: cw2, h: ch2, fill: { color: bg }, line: { color: "38BDF8", width: 1.1 } });
    }
  }
  kit.addImageFit(p2, path.join(A47, "scribble_blue.png"), xT2 + cw2 + 0.14, yT2 + 0.18, 0.44, 0.70);
  kit.addImageFit(p2, path.join(A47, "scribble_red.png"),  xT2 + 2 * cw2 + 0.14, yT2 + 0.18, 0.44, 0.70);
  // Circles row
  kit.drawGeo(p2, pres, "circle", xT2 + cw2 + 0.18,     yT2 + ch2 + 0.35, 0.36, 0.36, "2563EB");
  kit.drawGeo(p2, pres, "circle", xT2 + 2 * cw2 + 0.18, yT2 + ch2 + 0.35, 0.36, 0.36, "EF4444");
  kit.drawGeo(p2, pres, "circle", xT2 + 3 * cw2 + 0.18, yT2 + ch2 + 0.35, 0.36, 0.36, "16A34A");
  kit.drawGeo(p2, pres, "circle", xT2 + 4 * cw2 + 0.18, yT2 + ch2 + 0.35, 0.36, 0.36, "FACC15");
  // Rects/Squares row
  kit.drawGeo(p2, pres, "rect", xT2 + 3 * cw2 + 0.14, yT2 + 2 * ch2 + 0.39, 0.44, 0.28, "16A34A");
  kit.drawGeo(p2, pres, "rect", xT2 + 4 * cw2 + 0.14, yT2 + 2 * ch2 + 0.39, 0.44, 0.28, "FACC15");
  // Triangles row
  kit.drawGeo(p2, pres, "triangle", xT2 + 0.16,            yT2 + 3 * ch2 + 0.34, 0.40, 0.38, "FFFFFF");
  kit.drawGeo(p2, pres, "triangle", xT2 + 3 * cw2 + 0.16,  yT2 + 3 * ch2 + 0.34, 0.40, 0.38, "16A34A");

  p2.addNotes(
    "Page 2 - Classwork #2:\n" +
    "- Left table: row header shapes = Circle, Triangle, Square; fill empty cells with large triangle and small square.\n" +
    "- Right table: fill col 1 top header with uncolored Circle & col 1 row 2 with uncolored Rectangle; col 4 & 5 top headers with Green & Yellow splats; draw blue/red rectangles and blue/red/yellow triangles."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #3 Stars + NL, #4 Polycubes Volume, #5 Fraction Pattern
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 3,
    "Replace the stars with + or - symbols and check your answers on the number line:"
  );
  kit.addCard(p3, pres, L, tx, 1.54, cardW, 2.26);

  const drawStar3 = (sx, sy, a, b, c, r) => {
    p3.addText(String(a), { x: sx, y: sy, w: 0.34, h: 0.38, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    p3.addShape(pres.ShapeType.star5, { x: sx + 0.38, y: sy + 0.05, w: 0.24, h: 0.24, fill: { color: "FACC15" }, line: { color: "1E293B", width: 1.0 } });
    p3.addText(String(b), { x: sx + 0.64, y: sy, w: 0.28, h: 0.38, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    p3.addShape(pres.ShapeType.star5, { x: sx + 0.94, y: sy + 0.05, w: 0.24, h: 0.24, fill: { color: "FACC15" }, line: { color: "1E293B", width: 1.0 } });
    p3.addText(`${c} = ${r}`, { x: sx + 1.22, y: sy, w: 0.72, h: 0.38, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "left", valign: "middle", margin: 0, isTextBox: true });
  };
  drawStar3(tx + 0.22, 1.78, 4,  2, 3, 9);
  drawStar3(tx + 2.34, 1.78, 7,  1, 6, 2);
  drawStar3(tx + 4.46, 1.78, 10, 3, 2, 5);
  kit.addImageFit(p3, path.join(A41, "p4_nl_0_10.png"), tx + 0.66, 2.48, 5.28, 1.18);

  kit.addHLine(p3, pres, L, g3.cx, 4.02, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 4.20, g3.cw, 4,
    "Count the number of cubes. Color the shapes that have the same volume using the same color:"
  );
  kit.addCard(p3, pres, L, tx, 4.74, cardW, 2.44);
  kit.addImageFit(p3, path.join(A47, "p4_polycubes.png"), tx + 0.24, 4.92, cardW - 0.48, 2.08);

  kit.addHLine(p3, pres, L, g3.cx, 7.36, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 7.52, g3.cw, 5, "Continue the pattern:");
  kit.addCard(p3, pres, L, tx, 7.98, cardW, 2.06);
  kit.addImageFit(p3, path.join(A47, "p5_pattern_grid.png"), tx + 0.14, 8.14, cardW - 0.28, 1.74);

  p3.addNotes(
    "Page 3 - Classwork (#3-#5):\n" +
    "- #3: 4 + 2 + 3 = 9; 7 + 1 - 6 = 2; 10 - 3 - 2 = 5.\n" +
    "- #4: Left shape has 7 cubes; middle and right shapes both have 8 cubes (same volume -> color middle & right the same color).\n" +
    "- #5: Full circle, 3/4 circle, 1/2 circle, 1/4 circle repeat."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #6) Color-by-Number Sailboat
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1,
    "Solve the problems and paint the picture using the color key:",
    { isChallenge: isAdv }
  );
  kit.addCard(p5, pres, L, tx, 1.54, cardW, 7.40);

  // Sailboat color-by-number card on top, 9 color swatches cleanly below
  kit.addImageFit(p5, path.join(A47, "p6_sailboat_coloring.png"), tx + 0.20, 1.74, cardW - 0.40, 4.40);

  const keyItems = [
    ["2", "Gray",       "9CA3AF"], ["3", "Yellow",    "FACC15"], ["4", "Green",      "16A34A"],
    ["5", "Red",        "DC2626"], ["6", "Orange",    "EA580C"], ["7", "Blue",       "2563EB"],
    ["8", "Purple",     "7E22CE"], ["9", "Light Blue","7DD3FC"], ["10","Dark Green", "14532D"],
  ];
  keyItems.forEach(([num, name, col], idx) => {
    const colIdx = idx % 3, rowIdx = Math.floor(idx / 3);
    const kx = tx + 0.34 + colIdx * 2.08, ky = 6.46 + rowIdx * 0.78;
    p5.addShape(pres.ShapeType.roundRect, { x: kx, y: ky, w: 0.70, h: 0.44, rectRadius: 0.08, fill: { color: col }, line: { color: "1E293B", width: 1.1 } });
    p5.addShape(pres.ShapeType.line, { x: kx + 0.76, y: ky + 0.22, w: 0.36, h: 0, line: { color: "1E293B", width: 1.3, endArrowType: "triangle" } });
    kit.addSignBox(p5, pres, L, kx + 1.18, ky + 0.02, 0.40, num);
  });

  p5.addNotes(
    "Page 5 - Homework #1 (orig #6):\n" +
    "- Added crisp 2-10 addition and subtraction expressions to the original blank sailboat line art so every key color (2=Gray, 3=Yellow, 4=Green, 5=Red, 6=Orange, 7=Blue, 8=Purple, 9=Light Blue, 10=Dark Green) is used cleanly."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #2 (orig #7), HW #3 (orig #8), HW #4 (orig #9)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 2,
    "Find the rule and circle adjacent pairs of numbers in each box:"
  );
  kit.addCard(p6, pres, L, tx, 1.48, cardW, 2.36);

  const pairGrids = [
    ["1  5  4  7  3  6", "3  2  7  9  0  2", "4  4  5  6  3  8"],
    ["2  3  0  8  6  1", "4  4  2  5  3  9", "8  7  1  1  6  2"],
    ["9  1  5  8  6  4", "4  2  8  4  7  1", "7  3  0  5  5  2"],
  ];
  const pairOvals = [
    [[0, 1, 2], [1, 3, 4]],   // Box 1 (sum 9): (5 4), (9 0)
    [[1, 0, 1], [2, 4, 5]],   // Box 2 (sum 8): (4 4), (6 2)
    [[0, 4, 5], [2, 3, 4]],   // Box 3 (sum 10): (6 4), (5 5)
  ];
  pairGrids.forEach((rowsTxt, gIdx) => {
    const gx = tx + 0.24 + gIdx * 2.10;
    kit.addCard(p6, pres, L, gx, 1.66, 1.92, 1.96, { border: "38BDF8", radius: 0.10 });
    rowsTxt.forEach((rt, rIdx) => {
      const nums = rt.split("  ");
      nums.forEach((dgt, cIdx) => {
        p6.addText(dgt, {
          x: gx + 0.12 + cIdx * 0.28, y: 1.80 + rIdx * 0.58, w: 0.28, h: 0.44,
          fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true,
        });
      });
    });
    for (const [rIdx, cStart, cEnd] of pairOvals[gIdx]) {
      p6.addShape(pres.ShapeType.ellipse, {
        x: gx + 0.12 + cStart * 0.28 - 0.02, y: 1.85 + rIdx * 0.58,
        w: (cEnd - cStart + 1) * 0.28 + 0.04, h: 0.34,
        fill: { type: "none" }, line: { color: "DC2626", width: 1.4 },
      });
    }
  });

  kit.addHLine(p6, pres, L, g6.cx, 4.04, g6.cw);

  tx = kit.addPrompt(p6, pres, L, g6.cx, 4.22, g6.cw, 3,
    "Write down the missing numbers so each row or vertical pair matches the number at the top:"
  );
  kit.addCard(p6, pres, L, tx, 4.76, cardW, 2.46);

  const tbl8 = [
    { top: "7", grid: [["1","2","0","4"], ["3","1","","1"], ["2","4","",""]] },
    { top: "8", grid: [["2","3","1",""],  ["0","","4","1"], ["","2","","5"]] },
    { top: "9", grid: [["5","","3",""],  ["1","2","","4"], ["","6","1",""]] },
  ];
  tbl8.forEach((tb, gIdx) => {
    const gx = tx + 0.26 + gIdx * 2.10;
    p6.addShape(pres.ShapeType.ellipse, { x: gx + 0.72, y: 4.88, w: 0.44, h: 0.36, fill: { color: "EFF6FF" }, line: { color: "DC2626", width: 1.3 } });
    p6.addText(tb.top, { x: gx + 0.72, y: 4.88, w: 0.44, h: 0.36, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: "DC2626", align: "center", valign: "middle", margin: 0, isTextBox: true });
    tb.grid.forEach((row, r) => {
      row.forEach((val, c) => {
        kit.addSignBox(p6, pres, L, gx + c * 0.48, 5.34 + r * 0.56, 0.40, val);
      });
    });
  });

  kit.addHLine(p6, pres, L, g6.cx, 7.42, g6.cw);

  tx = kit.addPrompt(p6, pres, L, g6.cx, 7.58, g6.cw, 4, "Continue the pattern:");
  kit.addCard(p6, pres, L, tx, 8.02, cardW, 2.02);
  kit.addImageFit(p6, path.join(A47, "p9_pattern_grid.png"), tx + 0.14, 8.16, cardW - 0.28, 1.72);

  p6.addNotes(
    "Page 6 - Homework (#2-#4):\n" +
    "- HW #2 (orig #7): Left box pairs sum to 9 (5+4, 9+0, 4+5 or 6+3); Middle pairs sum to 8 (0+8, 4+4, 6+2); Right pairs sum to 10 (9+1 or 6+4, 2+8, 7+3 or 5+5).\n" +
    "- HW #3 (orig #8): Every 4-cell row sums to the circled top number (7, 8, or 9): Table 7 -> [1,2,0,4], [3,1,2,1], [2,4,1,0]; Table 8 -> [2,3,1,2], [0,3,4,1], [1,2,0,5]; Table 9 -> [5,1,3,0], [1,2,2,4], [2,6,1,0].\n" +
    "- HW #4 (orig #9): Increasing polygon sides: 3 (triangle), 4 (square), 5 (pentagon), 6 (hexagon)."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson47_Repetition_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

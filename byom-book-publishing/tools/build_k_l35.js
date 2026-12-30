/**
 * Builds Kindergarten Lesson 35: Digit and Number 9. (Regular + Advanced)
 * Source: Kindergarten_Lesson 35_Digit and number 9.pptx (#1-#9)
 *   Classwork (Pages 1-3): #1-#6
 *   Homework  (Pages 4-6): Divider + HW #1-#3 (original #7-#9)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A35 = path.join(ASSETS, "l35");

const LESSON_NUM = 35;
const LESSON_TITLE = "Digit and Number 9";
const LESSON_FOLDER = "Lessons 31-40";

function drawDomino(slide, pres, x, y, w, h, leftN, rightN) {
  const hw = w / 2;
  slide.addShape(pres.ShapeType.rect, { x, y, w: hw, h, fill: { color: "FDBA74" }, line: { color: "1E293B", width: 1.2 } });
  slide.addShape(pres.ShapeType.rect, { x: x + hw, y, w: hw, h, fill: { color: "FDBA74" }, line: { color: "1E293B", width: 1.2 } });
  const pipPos = {
    3: [[0.24, 0.24], [0.5, 0.5], [0.76, 0.76]],
    4: [[0.26, 0.26], [0.74, 0.26], [0.26, 0.74], [0.74, 0.74]],
    5: [[0.24, 0.24], [0.76, 0.24], [0.5, 0.5], [0.24, 0.76], [0.76, 0.76]],
    6: [[0.25, 0.22], [0.75, 0.22], [0.25, 0.50], [0.75, 0.50], [0.25, 0.78], [0.75, 0.78]],
  };
  const r = Math.min(hw, h) * 0.17;
  for (const [ox, n] of [[x, leftN], [x + hw, rightN]]) {
    for (const [fx, fy] of pipPos[n]) {
      slide.addShape(pres.ShapeType.ellipse, { x: ox + fx * hw - r / 2, y: y + fy * h - r / 2, w: r, h: r, fill: { color: "111827" }, line: { type: "none" } });
    }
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

function drawStarEq(slide, pres, L, x, y, a, b, c) {
  slide.addText(String(a), { x, y, w: 0.34, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  slide.addShape(pres.ShapeType.star5, { x: x + 0.40, y: y + 0.05, w: 0.30, h: 0.30, fill: { color: "FACC15" }, line: { color: "1E293B", width: 1.2 } });
  slide.addText(`${b}  =  ${c}`, { x: x + 0.76, y, w: 1.20, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "left", valign: "middle", margin: 0, isTextBox: true });
}

function drawDiamond9(slide, pres, cx, cy, kind, colors9, sz = 0.32, step = 0.35) {
  // 9 positions in a 3x3 rotated diamond (offsets in grid units):
  // top (0,-2), row1 (-1,-1),(1,-1), mid (-2,0),(0,0),(2,0), row3 (-1,1),(1,1), bot (0,2)
  const pts = [
    [0, -2], [-1, -1], [1, -1], [-2, 0], [0, 0], [2, 0], [-1, 1], [1, 1], [0, 2],
  ];
  pts.forEach(([ox, oy], i) => {
    const px = cx + ox * step - sz / 2;
    const py = cy + oy * step - sz / 2;
    kit.drawGeo(slide, pres, kind, px, py, sz, sz, colors9[i], "1E293B", 1.2);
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
  // PAGE 1 (RECTO - CW): Opener + #1, #2
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.86, g1.cw, 1,
    "Which is the ninth day of the week? Which is the ninth month of the year? What do you like about that month?"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.44, cardW, 3.44);

  // Number circles 1..9 across top
  for (let i = 0; i < 9; i++) {
    const cx = tx + 0.16 + i * 0.70;
    p1.addShape(pres.ShapeType.ellipse, {
      x: cx, y: 2.60, w: 0.60, h: 0.60,
      fill: { color: i === 8 ? "FEF2F2" : "EFF6FF" },
      line: { color: i === 8 ? "DC2626" : "1E293B", width: 1.3 },
    });
    p1.addText(String(i + 1), {
      x: cx, y: 2.60, w: 0.60, h: 0.60,
      fontFace: kit.HEAD_FONT, fontSize: 15.5, bold: true, color: i === 8 ? "DC2626" : L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  }

  // Left: 2 dominoes (5|4, 6|3); Center: 2 number lines (8+1=9, 5+4=9); Right: cheerful numeral 9 character
  drawDomino(p1, pres, tx + 0.18, 3.60, 1.06, 0.54, 5, 4);
  drawDomino(p1, pres, tx + 0.18, 4.78, 1.06, 0.54, 6, 3);

  kit.addImageFit(p1, path.join(A35, "p1_nl_8p1.png"), tx + 1.40, 3.34, 3.74, 1.02);
  p1.addText("8 + 1 = 9", { x: tx + 1.40, y: 4.30, w: 3.74, h: 0.30, fontFace: kit.HEAD_FONT, fontSize: 15.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });

  kit.addImageFit(p1, path.join(A35, "p1_nl_5p4.png"), tx + 1.40, 4.60, 3.74, 1.02);
  p1.addText("5 + 4 = 9", { x: tx + 1.40, y: 5.54, w: 3.74, h: 0.30, fontFace: kit.HEAD_FONT, fontSize: 15.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });

  kit.addImageFit(p1, path.join(A35, "num9_char.png"), tx + 5.26, 3.52, 1.18, 2.04);

  kit.addHLine(p1, pres, L, g1.cx, 6.10, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.28, g1.cw, 2,
    "Draw enough red circles to get a total of 9 circles in each chain. How can you break down the number 9? What parts?"
  );
  kit.addCard(p1, pres, L, tx, 6.90, cardW, 3.06);
  kit.addImageFit(p1, path.join(A35, "p2_bead_chains.png"), tx + 0.14, 7.06, cardW - 0.28, 2.74);

  p1.addNotes(
    "Page 1 - Classwork (#1-#2):\n" +
    "- #1: There is no 9th day of the week (a week has 7 days). The 9th month of the year is September. 8 + 1 = 9, 5 + 4 = 9, 6 + 3 = 9.\n" +
    "- #2: Chain 1 = 8 blue + 1 red (example); Chain 2 = 7 blue + draw 2 red; Chain 3 = 6 blue + draw 3 red; Chain 4 = 5 blue + draw 4 red."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4, #5
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.10, g2.cw, 3,
    "Replace stars with + or - symbols. Check if your answers are correct using a number line:"
  );
  kit.addCard(p2, pres, L, tx, 1.66, cardW, 2.66);

  drawStarEq(p2, pres, L, tx + 0.72, 1.82, 8, 2, 6);
  drawStarEq(p2, pres, L, tx + 3.82, 1.82, 8, 4, 4);
  drawStarEq(p2, pres, L, tx + 0.72, 2.38, 9, 7, 2);
  drawStarEq(p2, pres, L, tx + 3.82, 2.38, 4, 5, 9);
  kit.addImageFit(p2, path.join(A35, "p3_nl_0_9.png"), tx + 0.56, 2.98, 5.48, 1.18);

  kit.addHLine(p2, pres, L, g2.cx, 4.54, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.74, g2.cw, 4, "Why can each of these shapes be extra?");
  kit.addCard(p2, pres, L, tx, 5.22, cardW, 1.68);
  kit.addImageFit(p2, path.join(A35, "p4_striped_shapes.png"), tx + 0.24, 5.38, cardW - 0.48, 1.36);

  kit.addHLine(p2, pres, L, g2.cx, 7.12, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 7.32, g2.cw, 5, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 7.80, cardW, 2.18);
  kit.addImageFit(p2, path.join(A35, "p5_pattern_grid.png"), tx + 0.14, 7.98, cardW - 0.28, 1.82);

  p2.addNotes(
    "Page 2 - Classwork (#3-#5):\n" +
    "- #3 (extended number line to 0..9 so 9 fits): 8 - 2 = 6, 8 - 4 = 4, 9 - 7 = 2, 4 + 5 = 9.\n" +
    "- #4: Triangle = only 3-sided shape; Circle = only round shape (no corners); Red trapezoid = only red shape; Rectangle = only shape with vertical stripes.\n" +
    "- #5: Continue tracing the stepped blue wave and alternating lower/upper red circles."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #6
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.18, g3.cw, 6, "Find the whole and the parts. Fill in the empty squares:");
  kit.addCard(p3, pres, L, tx, 1.72, cardW, 5.96);

  // 3 geometric diamond-9 clusters across top
  const cY = 3.16;
  // Cluster 1: 5 red + 4 blue circles (red = top, left, center, right, bot; blue = 4 diagonals)
  drawDiamond9(p3, pres, tx + 1.14, cY, "circle",
    ["EF2424", "1D6FB8", "1D6FB8", "EF2424", "EF2424", "EF2424", "1D6FB8", "1D6FB8", "EF2424"],
    0.34, 0.36);

  // Cluster 2: 7 green + 2 yellow squares (plus 4 white inner gaps shown by crisp border!)
  const sCx = tx + 3.32, sSz = 0.33;
  const sqGrid = [
    [0, -2, "16A34A"],
    [-1, -1, "16A34A"], [0, -1, "FFFFFF"], [1, -1, "16A34A"],
    [-2, 0, "FDE047"],  [-1, 0, "FFFFFF"], [0, 0, "16A34A"], [1, 0, "FFFFFF"], [2, 0, "FDE047"],
    [-1, 1, "16A34A"],  [0, 1, "FFFFFF"],  [1, 1, "16A34A"],
    [0, 2, "16A34A"],
  ];
  sqGrid.forEach(([gx, gy, col]) => {
    p3.addShape(pres.ShapeType.rect, { x: sCx + gx * sSz - sSz / 2, y: cY + gy * sSz - sSz / 2, w: sSz, h: sSz, fill: { color: col }, line: { color: "1E293B", width: 1.2 } });
  });

  // Cluster 3: 8 blue + 1 red hexagons (red in center)
  drawDiamond9(p3, pres, tx + 5.46, cY, "hexagon",
    ["1D6FB8", "1D6FB8", "1D6FB8", "1D6FB8", "EF2424", "1D6FB8", "1D6FB8", "1D6FB8", "1D6FB8"],
    0.34, 0.36);

  const factSets = [
    [["5", "+", "4", ""], ["4", "+", "5", ""], ["9", "-", "5", ""], ["9", "-", "4", ""]],
    [["7", "+", "2", ""], ["2", "+", "", ""], ["9", "-", "7", ""], ["", "-", "", ""]],
    [["8", "+", "1", ""], ["", "+", "", ""], ["", "-", "", ""], ["", "-", "", ""]],
  ];
  factSets.forEach((rows, idx) => {
    const fx = tx + 0.36 + idx * 2.16;
    rows.forEach(([a, op, b, c], r) => {
      drawFactRow(p3, pres, L, fx, 4.74 + r * 0.68, a, op, b, c);
    });
  });

  p3.addNotes(
    "Page 3 - Classwork #6:\n" +
    "- Group 1 (5 red + 4 blue circles): 5+4=9, 4+5=9, 9-5=4, 9-4=5.\n" +
    "- Group 2 (7 green + 2 yellow squares): 7+2=9, 2+7=9, 9-7=2, 9-2=7.\n" +
    "- Group 3 (8 blue + 1 red hexagons): 8+1=9, 1+8=9, 9-8=1, 9-1=8."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #7 Clocks)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.18, g5.cw, 1, "What time is it?");
  kit.addCard(p5, pres, L, tx, 1.72, cardW, 7.20);

  const topClocks = [3, 5, 8, 6];
  const botClocks = [7, 9, 2, 4];
  topClocks.forEach((h, i) => {
    kit.addImageFit(p5, path.join(A35, `clock_${h}.png`), tx + 0.18 + i * 1.60, 2.08, 1.44, 1.44);
  });

  // Starter red curve connecting 3:00 clock bottom-right directly to circle 3 top
  kit.addImageFit(p5, path.join(A35, "p7_starter_curve.png"), tx + 1.04, 3.42, 0.90, 1.54);

  // 9 number circles 1..9 across middle
  for (let i = 0; i < 9; i++) {
    const cx = tx + 0.18 + i * 0.70;
    p5.addShape(pres.ShapeType.ellipse, {
      x: cx, y: 4.94, w: 0.58, h: 0.58,
      fill: { color: "EFF6FF" }, line: { color: "38BDF8", width: 1.4 },
    });
    p5.addText(String(i + 1), {
      x: cx, y: 4.94, w: 0.58, h: 0.58,
      fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  }

  botClocks.forEach((h, i) => {
    kit.addImageFit(p5, path.join(A35, `clock_${h}.png`), tx + 0.18 + i * 1.60, 6.76, 1.44, 1.44);
  });

  p5.addNotes(
    "Page 5 - Homework #1 (original #7):\n" +
    "- Match each clock to its hour: Top row = 3:00 (example), 5:00, 8:00, 6:00. Bottom row = 7:00, 9:00, 2:00, 4:00. (Circle 1 has no matching clock.)"
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #2 (orig #8), HW #3 (orig #9)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 1.12, g6.cw, 2, "Break down the groups in different ways:");
  kit.addCard(p6, pres, L, tx, 1.62, cardW, 3.36);

  const c1Cols = ["EF2424", "EF2424", "EF2424", "1D6FB8", "EF2424", "EF2424", "EF2424", "EF2424", "EF2424"];
  const wCols  = Array(9).fill("FFFFFF");
  for (let i = 0; i < 4; i++) {
    const cx = tx + 0.84 + i * 1.64;
    drawDiamond9(p6, pres, cx, 2.86, "circle", i === 0 ? c1Cols : wCols, 0.27, 0.29);
    p6.addText(`${i + 1} +`, { x: cx - 0.62, y: 4.24, w: 0.56, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p6, pres, L, cx + 0.02, 4.24, 0.42, "");
  }

  kit.addHLine(p6, pres, L, g6.cx, 5.26, g6.cw);

  tx = kit.addPrompt(p6, pres, L, g6.cx, 5.48, g6.cw, 3, "Fill in the empty circles:");
  kit.addCard(p6, pres, L, tx, 5.98, cardW, 3.60);
  kit.addImageFit(p6, path.join(A35, "p9_chains.png"), tx + 0.14, 6.24, cardW - 0.28, 3.08);

  p6.addNotes(
    "Page 6 - Homework #2-#3 (original #8-#9):\n" +
    "- HW #2: Color and complete: 1 + 8, 2 + 7, 3 + 6, 4 + 5.\n" +
    "- HW #3: Top-left chain = 1, 2, 3, 4, 5, 6, 7, 8, 9; Right chain = 9, 8, 7, 6, 5, 4, 3, 2, 1; Bottom chain = 1, 2, 3, 4, 5, 6, 7, 8, 9."
  );

  const suffix = isAdv ? "Advanced" : "Regular";
  const outPath = kit.outPathFor(levelKey, `RMT_BYOM_Kindergarten_Lesson35_Digit_and_Number_9_${suffix}.pptx`, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

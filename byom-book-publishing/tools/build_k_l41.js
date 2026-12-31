/**
 * Builds Kindergarten Lesson 41: Number 10. (Regular + Advanced)
 * Source: Kindergarten_Lesson 41_Number 10 .pptx (#1-#6)
 *   Classwork (Pages 1-3): #1-#4
 *   Homework  (Pages 4-6): Divider + HW #1-#2 (original #5-#6)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A41 = path.join(ASSETS, "l41");

const LESSON_NUM = 41;
const LESSON_TITLE = "Number 10";
const LESSON_FOLDER = "Lessons 41-50";

function drawDominoDots(slide, pres, x, y, w, h, leftN, rightN) {
  const hw = w / 2;
  slide.addShape(pres.ShapeType.rect, { x, y, w: hw, h, fill: { color: "FDBA74" }, line: { color: "1E293B", width: 1.2 } });
  slide.addShape(pres.ShapeType.rect, { x: x + hw, y, w: hw, h, fill: { color: "FDBA74" }, line: { color: "1E293B", width: 1.2 } });
  const pipPos = {
    1: [[0.5, 0.5]],
    2: [[0.26, 0.74], [0.74, 0.26]],
    3: [[0.24, 0.76], [0.5, 0.5], [0.76, 0.24]],
    4: [[0.26, 0.26], [0.74, 0.26], [0.26, 0.74], [0.74, 0.74]],
    5: [[0.24, 0.24], [0.76, 0.24], [0.5, 0.5], [0.24, 0.76], [0.76, 0.76]],
    6: [[0.25, 0.22], [0.75, 0.22], [0.25, 0.50], [0.75, 0.50], [0.25, 0.78], [0.75, 0.78]],
  };
  const r = Math.min(hw, h) * 0.16;
  for (const [ox, n] of [[x, leftN], [x + hw, rightN]]) {
    for (const [fx, fy] of pipPos[n]) {
      slide.addShape(pres.ShapeType.ellipse, { x: ox + fx * hw - r / 2, y: y + fy * h - r / 2, w: r, h: r, fill: { color: "111827" }, line: { type: "none" } });
    }
  }
}

function drawFactCol(slide, pres, L, x, y, rows) {
  const sz = 0.36;
  rows.forEach(([a, op, b, c], i) => {
    const ry = y + i * 0.56;
    const put = (val, px) => {
      if (val === "") kit.addSignBox(slide, pres, L, px, ry, sz, "");
      else slide.addText(val, { x: px, y: ry, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    };
    put(a, x);
    slide.addText(op, { x: x + 0.36, y: ry, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    put(b, x + 0.58);
    slide.addText("=", { x: x + 0.94, y: ry, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    put(c, x + 1.18);
  });
}

function draw2x5Chain(slide, pres, L, x, y, redN) {
  // 2 rows x 5 columns connected circles with STRICTLY separated red and blue subgraphs matching L41 Slide 4!
  const cols = 5, rows = 2;
  const dx = 0.34, dy = 0.34, r = 0.22;
  const cx = (c) => x + c * dx + r / 2;
  const cy = (rw) => y + rw * dy + r / 2;
  const isRed = (c, rw) => (c * 2 + rw) < redN;

  // Horizontal edges ONLY between same-color adjacent circles
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols - 1; col++) {
      const aRed = isRed(col, row), bRed = isRed(col + 1, row);
      if (aRed === bRed) {
        slide.addShape(pres.ShapeType.line, {
          x: cx(col), y: cy(row), w: dx, h: 0,
          line: { color: aRed ? "DC2626" : "0284C7", width: 1.5 },
        });
      }
    }
  }
  // Outer/boundary vertical edges matching L41 Slide 4:
  // Red perimeter vertical at col 0 (for redN >= 3) & even-right vertical at col (redN/2 - 1) (for even redN >= 4)
  if (redN >= 3) {
    slide.addShape(pres.ShapeType.line, { x: cx(0), y: cy(0), w: 0, h: dy, line: { color: "DC2626", width: 1.5 } });
  }
  if (redN % 2 === 0 && redN >= 4) {
    const rc = redN / 2 - 1;
    slide.addShape(pres.ShapeType.line, { x: cx(rc), y: cy(0), w: 0, h: dy, line: { color: "DC2626", width: 1.5 } });
  }
  // Blue perimeter vertical at right col 4 (for redN <= 8) & even-left vertical at col (redN/2) (for even redN <= 6)
  if (redN <= 8) {
    slide.addShape(pres.ShapeType.line, { x: cx(4), y: cy(0), w: 0, h: dy, line: { color: "0284C7", width: 1.5 } });
  }
  if (redN % 2 === 0 && redN <= 6) {
    const bc = redN / 2;
    slide.addShape(pres.ShapeType.line, { x: cx(bc), y: cy(0), w: 0, h: dy, line: { color: "0284C7", width: 1.5 } });
  }
  // Diagonal cut edges on odd redN (connecting bottom-left circle to top-right circle within same color component!)
  if (redN % 2 === 1) {
    const k = (redN - 1) / 2;
    if (redN >= 3) {
      // Red diagonal: (col k-1, row 1) -> (col k, row 0)
      slide.addShape(pres.ShapeType.line, {
        x: cx(k - 1), y: cy(0), w: dx, h: dy, flipV: true,
        line: { color: "DC2626", width: 1.5 },
      });
    }
    if (redN <= 7) {
      // Blue diagonal: (col k, row 1) -> (col k+1, row 0)
      slide.addShape(pres.ShapeType.line, {
        x: cx(k), y: cy(0), w: dx, h: dy, flipV: true,
        line: { color: "0284C7", width: 1.5 },
      });
    }
  }

  // Circles ordered top-to-bottom per column
  for (let col = 0; col < cols; col++) {
    for (let row = 0; row < rows; row++) {
      slide.addShape(pres.ShapeType.ellipse, {
        x: x + col * dx, y: y + row * dy, w: r, h: r,
        fill: { color: isRed(col, row) ? "EF4444" : "38BDF8" },
        line: { color: "1E293B", width: 1.0 },
      });
    }
  }
  // Equation below: "N + [ ]"
  const ey = y + 0.72;
  slide.addText(`${redN}  +`, {
    x: x + 0.16, y: ey, w: 0.62, h: 0.40,
    fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true,
  });
  kit.addSignBox(slide, pres, L, x + 0.84, ey, 0.40, "");
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1 (Number 10 Intro)
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Which is the tenth month of the year? What season of the year is it?"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.46, cardW, 7.10);

  // Number circles 1-10 in two clean rows of 5
  const cr = 0.56, cgx = 1.24;
  for (let n = 1; n <= 10; n++) {
    const col = (n - 1) % 5;
    const row = Math.floor((n - 1) / 5);
    const cx = tx + 0.52 + col * cgx;
    const cy = 2.84 + row * 0.96;
    const isTen = n === 10;
    p1.addShape(pres.ShapeType.ellipse, {
      x: cx, y: cy, w: cr, h: cr,
      fill: { color: isTen ? "FEF2F2" : "EFF6FF" },
      line: { color: isTen ? "DC2626" : "1E293B", width: isTen ? 1.8 : 1.2 },
    });
    p1.addText(String(n), {
      x: cx, y: cy, w: cr, h: cr,
      fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: isTen ? "DC2626" : L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  }

  // Dominoes + 0..10 Number lines (Fixed "9 + 1 = 10" from original "9 + 1 = 9" typo!)
  drawDominoDots(p1, pres, tx + 0.28, 5.20, 1.36, 0.68, 4, 5);
  kit.addImageFit(p1, path.join(A41, "p1_nl_9p1.png"), tx + 1.84, 4.94, 4.50, 1.18);
  p1.addText("9 + 1 = 10", {
    x: tx + 1.84, y: 6.12, w: 4.50, h: 0.34,
    fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true,
  });

  drawDominoDots(p1, pres, tx + 0.28, 6.96, 1.36, 0.68, 6, 4);
  kit.addImageFit(p1, path.join(A41, "p1_nl_6p4.png"), tx + 1.84, 6.72, 4.50, 1.18);
  p1.addText("6 + 4 = 10", {
    x: tx + 1.84, y: 7.90, w: 4.50, h: 0.34,
    fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true,
  });

  // Friendly character "1" + "0" at bottom-right
  kit.addImageFit(p1, path.join(A41, "num1_char.png"), tx + 2.26, 8.34, 1.05, 1.12);
  kit.addImageFit(p1, path.join(A41, "num0_char.png"), tx + 3.28, 8.34, 1.15, 1.12);

  p1.addNotes(
    "Page 1 - Classwork #1:\n" +
    "- Tenth month: October (autumn / fall).\n" +
    "- Number lines: 9 + 1 = 10 (fixed from typo '9 + 1 = 9' in original slide) and 6 + 4 = 10."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #2 Whole & Parts of 10 + #3 Break 10 All Ways
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 2,
    "Find the whole and the parts. Fill in the empty squares. What parts can the number 10 be broken down into? Make your drawing."
  );
  kit.addCard(p2, pres, L, tx, 1.56, cardW, 3.84);

  // Group 1 (Left): 7 blue circles + 3 red circles
  const g1Pts = [
    [0.14, 0.10, "38BDF8"], [0.62, 0.10, "EF4444"], [1.14, 0.10, "38BDF8"],
    [0.36, 0.40, "38BDF8"], [0.92, 0.40, "38BDF8"],
    [0.14, 0.74, "EF4444"], [0.62, 0.74, "38BDF8"], [1.14, 0.74, "EF4444"],
    [0.36, 1.02, "38BDF8"], [0.92, 1.02, "38BDF8"],
  ];
  for (const [dx, dy, col] of g1Pts) {
    kit.drawGeo(p2, pres, "circle", tx + 0.34 + dx, 1.64 + dy, 0.26, 0.26, col);
  }
  drawFactCol(p2, pres, L, tx + 0.28, 3.16, [["7","+","3","10"], ["3","+","7",""], ["10","−","7",""], ["10","−","3",""]]);

  // Group 2 (Mid): 6 yellow triangles + 4 green squares
  const g2Items = [
    ["triangle", 0.18, 0.08, "FACC15"], ["triangle", 0.64, 0.08, "FACC15"], ["triangle", 1.10, 0.08, "FACC15"],
    ["square",   0.38, 0.42, "16A34A"], ["square",   0.88, 0.42, "16A34A"],
    ["square",   0.38, 0.74, "16A34A"], ["square",   0.88, 0.74, "16A34A"],
    ["triangle", 0.18, 1.04, "FACC15"], ["triangle", 0.64, 1.04, "FACC15"], ["triangle", 1.10, 1.04, "FACC15"],
  ];
  for (const [k, dx, dy, col] of g2Items) {
    kit.drawGeo(p2, pres, k, tx + 2.48 + dx, 1.62 + dy, 0.26, 0.26, col);
  }
  drawFactCol(p2, pres, L, tx + 2.46, 3.16, [["6","+","4",""], ["4","+","6",""], ["10","−","6",""], ["10","−","4",""]]);

  // Group 3 (Right): 8 yellow ovals + 2 red ovals
  const g3Ovals = [
    [0.54, 0.08, "FACC15"],
    [0.24, 0.32, "FACC15"], [0.84, 0.32, "FACC15"],
    [0.02, 0.58, "FACC15"], [0.40, 0.58, "EF4444"], [0.76, 0.58, "EF4444"], [1.14, 0.58, "FACC15"],
    [0.24, 0.84, "FACC15"], [0.84, 0.84, "FACC15"],
    [0.54, 1.06, "FACC15"],
  ];
  for (const [dx, dy, col] of g3Ovals) {
    kit.drawGeo(p2, pres, "oval", tx + 4.68 + dx, 1.64 + dy, 0.34, 0.21, col);
  }
  drawFactCol(p2, pres, L, tx + 4.66, 3.16, [["8","+","2",""], ["2","+","8",""], ["10","−","8",""], ["10","−","2",""]]);

  kit.addHLine(p2, pres, L, g2.cx, 5.56, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 5.72, g2.cw, 3,
    "Break the number 10 into parts in every possible way. Find similar pictures:"
  );
  kit.addCard(p2, pres, L, tx, 6.26, cardW, 3.84);
  for (let redN = 1; redN <= 9; redN++) {
    const col = (redN - 1) % 3;
    const row = Math.floor((redN - 1) / 3);
    draw2x5Chain(p2, pres, L, tx + 0.36 + col * 2.12, 6.42 + row * 1.22, redN);
  }

  p2.addNotes(
    "Page 2 - Classwork (#2-#3):\n" +
    "- #2: 7+3=10, 3+7=10, 10-7=3, 10-3=7 | 6+4=10, 4+6=10, 10-6=4, 10-4=6 | 8+2=10, 2+8=10, 10-8=2, 10-2=8.\n" +
    "- #3: 1+9, 2+8, 3+7, 4+6, 5+5, 6+4, 7+3, 8+2, 9+1. Similar pairs: (1+9, 9+1), (2+8, 8+2), (3+7, 7+3), (4+6, 6+4)."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #4 Number Line Calculations
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.18, g3.cw, 4,
    "Draw hops on the number lines and find the answer:"
  );
  kit.addCard(p3, pres, L, tx, 1.74, cardW, 4.90);

  // Row 1: 0..10 number line + 4 + 3 + 3 = [ ]
  kit.addImageFit(p3, path.join(A41, "p4_nl_0_10.png"), tx + 0.24, 2.34, 4.30, 1.00);
  p3.addText("4 + 3 + 3 =", {
    x: tx + 4.62, y: 2.52, w: 1.24, h: 0.44,
    fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true,
  });
  kit.addSignBox(p3, pres, L, tx + 5.94, 2.52, 0.44, "");

  // Row 2: 0..10 number line + 10 - 8 + 6 = [ ]
  kit.addImageFit(p3, path.join(A41, "p4_nl_0_10.png"), tx + 0.24, 4.52, 4.30, 1.00);
  p3.addText("10 − 8 + 6 =", {
    x: tx + 4.52, y: 4.70, w: 1.34, h: 0.44,
    fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true,
  });
  kit.addSignBox(p3, pres, L, tx + 5.94, 4.70, 0.44, "");

  p3.addNotes(
    "Page 3 - Classwork #4:\n" +
    "- 4 + 3 + 3 = 10 (start at 4, hop +3 to 7, hop +3 to 10).\n" +
    "- 10 - 8 + 6 = 8 (start at 10, hop -8 to 2, hop +6 to 8)."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #5) Leaf Pattern + HW #2 (orig #6) Triangles & Quads
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1, "Continue the pattern:", { isChallenge: isAdv });
  kit.addCard(p5, pres, L, tx, 1.44, cardW, 2.18);
  kit.addImageFit(p5, path.join(A41, "p5_pattern_grid.png"), tx + 0.14, 1.62, cardW - 0.28, 1.82);

  kit.addHLine(p5, pres, L, g5.cx, 3.84, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 4.02, g5.cw, 2,
    "Color all triangles yellow and all quadrilaterals red, as shown in the example:"
  );
  kit.addCard(p5, pres, L, tx, 4.56, cardW, 5.10);
  // Mini legend inside card top
  kit.drawGeo(p5, pres, "triangle", tx + 1.50, 4.78, 0.34, 0.30, "FACC15");
  p5.addText("= Yellow (Triangles)", { x: tx + 1.92, y: 4.78, w: 1.80, h: 0.30, fontFace: kit.BODY_FONT, fontSize: 10.5, bold: true, color: L.ink, valign: "middle", margin: 0, isTextBox: true });
  kit.drawGeo(p5, pres, "trapezoid", tx + 3.82, 4.78, 0.38, 0.30, "EF4444");
  p5.addText("= Red (Quadrilaterals)", { x: tx + 4.28, y: 4.78, w: 1.90, h: 0.30, fontFace: kit.BODY_FONT, fontSize: 10.5, bold: true, color: L.ink, valign: "middle", margin: 0, isTextBox: true });

  kit.addImageFit(p5, path.join(A41, "p6_house_mosaic.png"), tx + 0.22, 5.20, cardW - 0.44, 4.20);

  p5.addNotes(
    "Page 5 - Homework (#1-#2):\n" +
    "- HW #1 (orig #5): Trace and continue repeating the jagged green maple-leaf motif across the grid.\n" +
    "- HW #2 (orig #6): Every shape in the stained-glass house has either 3 sides (triangle -> yellow) or 4 sides (quadrilateral -> red)."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson41_Number_10_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

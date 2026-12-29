/**
 * Builds Kindergarten Lesson 11: Digit and Number 3. Ray and Line Segment. (Regular + Advanced)
 * Source: Kindergarten_Lesson 11_Digit and number 3. Ray and line segment.pptx (11 problems, #1-#11)
 *   Classwork (Pages 1-3): #1-#8
 *   Homework  (Pages 4-5): Divider + HW #1-#3 (original #9-#11)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A11 = path.join(ASSETS, "l11");
const LESSON_NUM = 11;
const LESSON_TITLE = "Digit and Number 3. Ray and Line Segment";

function addDomino(slide, pres, x, y, w, h, leftDots, rightDots) {
  slide.addShape(pres.ShapeType.rect, {
    x, y, w, h,
    fill: { color: "E5F0DC" }, line: { color: "1E293B", width: 1.0 },
  });
  slide.addShape(pres.ShapeType.line, {
    x: x + w / 2, y, w: 0, h,
    line: { color: "1E293B", width: 1.0 },
  });
  const coords = {
    0: [],
    1: [[0.5, 0.5]],
    2: [[0.26, 0.74], [0.74, 0.26]],
    3: [[0.24, 0.76], [0.50, 0.50], [0.76, 0.24]],
    4: [[0.26, 0.26], [0.74, 0.26], [0.26, 0.74], [0.74, 0.74]],
  };
  const dSz = Math.min(w / 2, h) * 0.20;
  const drawHalf = (hx, dots) => {
    for (const [rx, ry] of (coords[dots] || [])) {
      slide.addShape(pres.ShapeType.ellipse, {
        x: hx + rx * (w / 2) - dSz / 2,
        y: y + ry * h - dSz / 2,
        w: dSz, h: dSz,
        fill: { color: "1E293B" }, line: { type: "none" },
      });
    }
  };
  drawHalf(x, leftDots);
  drawHalf(x + w / 2, rightDots);
}

function addYellowDie3(slide, pres, x, y, sz) {
  // Simple clean isometric die showing 3 on front, 1 on top, 2 on right
  const dx = sz * 0.28;
  const dy = sz * 0.24;
  // Front square
  slide.addShape(pres.ShapeType.rect, {
    x, y: y + dy, w: sz, h: sz,
    fill: { color: "FDE68A" }, line: { color: "1E293B", width: 1.0 },
  });
  // Top face (parallelogram approximated cleanly via freeform-free native rect/rhombus or crisp polygon)
  slide.addShape(pres.ShapeType.parallelogram, {
    x: x, y: y, w: sz + dx, h: dy,
    fill: { color: "FEF3C7" }, line: { color: "1E293B", width: 1.0 },
    flipH: true,
  });
  // Right face (thin side accent)
  slide.addShape(pres.ShapeType.rect, {
    x: x + sz, y: y + dy * 0.5, w: dx * 0.72, h: sz,
    fill: { color: "FCD34D" }, line: { color: "1E293B", width: 0.9 },
  });
  // 3 front dots
  const dSz = sz * 0.17;
  for (const [rx, ry] of [[0.24, 0.76], [0.50, 0.50], [0.76, 0.24]]) {
    slide.addShape(pres.ShapeType.ellipse, {
      x: x + rx * sz - dSz / 2, y: y + dy + ry * sz - dSz / 2, w: dSz, h: dSz,
      fill: { color: "1E293B" }, line: { type: "none" },
    });
  }
  // 1 top dot
  slide.addShape(pres.ShapeType.ellipse, {
    x: x + (sz + dx) * 0.5 - dSz * 0.45, y: y + dy * 0.5 - dSz * 0.30, w: dSz * 0.9, h: dSz * 0.6,
    fill: { color: "1E293B" }, line: { type: "none" },
  });
}

function addNumberToken(slide, pres, L, cx, cy, r, num, highlight = false) {
  slide.addShape(pres.ShapeType.ellipse, {
    x: cx - r, y: cy - r, w: r * 2, h: r * 2,
    fill: { color: highlight ? "FDE2C8" : "FCE8D5" },
    line: { color: highlight ? "DC2626" : "D9A074", width: highlight ? 1.4 : 1.0 },
  });
  slide.addText(String(num), {
    x: cx - r, y: cy - r - 0.01, w: r * 2, h: r * 2,
    fontFace: kit.HEAD_FONT, fontSize: 14, bold: true,
    color: highlight ? "B91C1C" : L.heading,
    align: "center", valign: "middle", margin: 0, isTextBox: true,
  });
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 11: Digit and Number 3`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 11`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2, #3
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 Number 3 Intro visual + question
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Which is the third day of the week? Which is the third month of the year? What do you like about that month?",
    { h: 0.44, fontSize: 11.2 }
  );
  const cardW1 = g1.rightEdge - tx;
  kit.addCard(p1, pres, L, tx, 2.40, cardW1, 1.86, { border: "38BDF8", borderW: 1.0 });

  // Callout pill for the intentional mistake in top domino ([2|2] = 4 instead of 3!)
  kit.addCard(p1, pres, L, tx + 0.14, 2.50, 3.32, 0.32, { fill: "FEF9C3", border: "EAB308", borderW: 0.9, radius: 0.12 });
  p1.addText("We are learning number 3. What's wrong here?", {
    x: tx + 0.16, y: 2.50, w: 3.28, h: 0.32,
    fontFace: kit.BODY_FONT, fontSize: 8.6, bold: true, color: "854D0E",
    align: "center", valign: "middle", margin: 0, isTextBox: true,
  });

  // Two dominoes (Top: [2|2] intentional error; Bottom: [3|0] correct!)
  addDomino(p1, pres, tx + 0.24, 2.94, 1.32, 0.52, 2, 2);
  addDomino(p1, pres, tx + 0.24, 3.58, 1.32, 0.52, 3, 0);

  // Yellow die (3 front, crisp 3D isometric PNG)
  kit.addImageFit(p1, path.join(A11, "die_3.png"), tx + 1.82, 2.94, 1.12, 1.12);

  // Stepping tokens 1, 2, 3
  addNumberToken(p1, pres, L, tx + 3.65, 3.80, 0.27, 1, false);
  addNumberToken(p1, pres, L, tx + 4.55, 3.38, 0.27, 2, false);
  addNumberToken(p1, pres, L, tx + 5.45, 2.94, 0.27, 3, true);

  kit.addHLine(p1, pres, L, g1.cx, 4.44, g1.cw);

  // #2 Put as many dots on the right of the picture as there are objects on the left side.
  tx = kit.addPrompt(p1, pres, L, g1.cx, 4.60, g1.cw, 2,
    "Put as many dots on the right of the picture as there are objects on the left side.",
    { fontSize: 11.4 }
  );
  const b2W = 2.06;
  const b2H = 1.92;
  const b2Gap = 0.21;
  const b2Y = 5.06;
  for (let i = 0; i < 3; i++) {
    const bx = tx + i * (b2W + b2Gap);
    kit.addCard(p1, pres, L, bx, b2Y, b2W, b2H, { border: "94A3B8", radius: 0.14 });
    p1.addShape(pres.ShapeType.line, {
      x: bx + b2W / 2, y: b2Y + 0.04, w: 0, h: b2H - 0.08,
      line: { color: "94A3B8", width: 0.9 },
    });
  }
  // Box 1: 1 oak tree
  kit.addImageFit(p1, path.join(A11, "p2_oak_tree.png"), tx + 0.08, b2Y + 0.18, b2W / 2 - 0.16, b2H - 0.36);
  // Box 2: 2 fish
  const bx2 = tx + (b2W + b2Gap);
  kit.addImageFit(p1, path.join(A11, "p2_fish_blue.png"), bx2 + 0.08, b2Y + 0.16, b2W / 2 - 0.16, 0.74);
  kit.addImageFit(p1, path.join(A11, "p2_fish_teal.png"), bx2 + 0.08, b2Y + 1.00, b2W / 2 - 0.16, 0.74);
  // Box 3: 3 butterflies
  const bx3 = tx + 2 * (b2W + b2Gap);
  kit.addImageFit(p1, path.join(A11, "p2_butterfly_orange.png"), bx3 + 0.08, b2Y + 0.12, 0.56, 0.50);
  kit.addImageFit(p1, path.join(A11, "p2_butterfly_orange.png"), bx3 + 0.40, b2Y + 0.70, 0.56, 0.50);
  kit.addImageFit(p1, path.join(A11, "p2_butterfly_orange.png"), bx3 + 0.10, b2Y + 1.28, 0.56, 0.50);

  kit.addHLine(p1, pres, L, g1.cx, 7.16, g1.cw);

  // #3 Color the digit three and finish drawing the fish scales.
  tx = kit.addPrompt(p1, pres, L, g1.cx, 7.32, g1.cw, 3,
    "Color the digit three and finish drawing the fish scales."
  );
  kit.addCard(p1, pres, L, tx, 7.78, g1.rightEdge - tx, 2.34);
  kit.addImageFit(p1, path.join(A11, "p3_fish_scales_3.png"), tx + 0.14, 7.86, g1.rightEdge - tx - 0.28, 2.18);

  p1.addNotes(
    "Lesson 11 Objectives: Form an understanding of the number and digit 3, count up to 3, reinforce numbers 1 and 2, and introduce rays and line segments.\n\n" +
    "#1 Answer key: Wednesday is the 3rd day of the week (or Tuesday if counting Sunday as 1st; confirm classroom convention). March is the 3rd month of the year. What's wrong in the box? The top domino shows 2 + 2 = 4 dots instead of 3 (should be 2 + 1 or 1 + 2).\n" +
    "#2 Answer key: Box 1 (1 tree) -> 1 dot; Box 2 (2 fish) -> 2 dots; Box 3 (3 butterflies) -> 3 dots.\n" +
    "#3 Answer key: Color the large outline digit 3 following the red stroke arrow, then trace all dashed 3-shaped fish scales across the fish."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #4, #5, #6
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // #4 What is unknown, the part or the whole? Draw shapes in empty boxes.
  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 4,
    "What is unknown, the part or the whole? Draw shapes in empty boxes.",
    { isChallenge: isAdv }
  );
  kit.addCard(p2, pres, L, tx, 1.44, g2.rightEdge - tx, 2.24);
  const bx0 = tx + 0.18;
  // Row 1: [yellow rect, red circle, blue tri, blue tri] + [empty] = [yellow rect, red circle, blue tri, blue tri, blue circle]
  const r1y = 1.66;
  kit.addCard(p2, pres, L, bx0, r1y, 1.82, 0.74, { border: "94A3B8" });
  kit.drawGeo(p2, pres, "rect",     bx0 + 0.10, r1y + 0.20, 0.44, 0.34, "FFC000");
  kit.drawGeo(p2, pres, "circle",   bx0 + 0.62, r1y + 0.20, 0.34, 0.34, "C00000");
  kit.drawGeo(p2, pres, "triangle", bx0 + 1.02, r1y + 0.18, 0.34, 0.36, "0070C0");
  kit.drawGeo(p2, pres, "triangle", bx0 + 1.40, r1y + 0.18, 0.34, 0.36, "0070C0");

  p2.addText("+", { x: bx0 + 1.82, y: r1y, w: 0.34, h: 0.74, fontFace: kit.BODY_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p2, pres, L, bx0 + 2.16, r1y, 1.44, 0.74, { border: "94A3B8", dash: true });
  p2.addText("=", { x: bx0 + 3.60, y: r1y, w: 0.34, h: 0.74, fontFace: kit.BODY_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p2, pres, L, bx0 + 3.94, r1y, 2.28, 0.74, { border: "94A3B8" });
  kit.drawGeo(p2, pres, "rect",     bx0 + 4.04, r1y + 0.20, 0.44, 0.34, "FFC000");
  kit.drawGeo(p2, pres, "circle",   bx0 + 4.56, r1y + 0.20, 0.34, 0.34, "C00000");
  kit.drawGeo(p2, pres, "triangle", bx0 + 4.96, r1y + 0.18, 0.34, 0.36, "0070C0");
  kit.drawGeo(p2, pres, "triangle", bx0 + 5.34, r1y + 0.18, 0.34, 0.36, "0070C0");
  kit.drawGeo(p2, pres, "circle",   bx0 + 5.76, r1y + 0.20, 0.34, 0.34, "0070C0");

  // Row 2: [empty] - [green tri, red oval, red square] = [yellow circle, blue rect]
  const r2y = 2.66;
  kit.addCard(p2, pres, L, bx0, r2y, 2.24, 0.74, { border: "94A3B8", dash: true });
  p2.addText("−", { x: bx0 + 2.24, y: r2y, w: 0.34, h: 0.74, fontFace: kit.BODY_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p2, pres, L, bx0 + 2.58, r2y, 1.72, 0.74, { border: "94A3B8" });
  kit.drawGeo(p2, pres, "triangle", bx0 + 2.68, r2y + 0.18, 0.36, 0.36, "00B050");
  kit.drawGeo(p2, pres, "oval",     bx0 + 3.12, r2y + 0.22, 0.54, 0.30, "C00000");
  kit.drawGeo(p2, pres, "square",   bx0 + 3.76, r2y + 0.20, 0.36, 0.36, "C00000");
  p2.addText("=", { x: bx0 + 4.30, y: r2y, w: 0.34, h: 0.74, fontFace: kit.BODY_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p2, pres, L, bx0 + 4.64, r2y, 1.58, 0.74, { border: "94A3B8" });
  kit.drawGeo(p2, pres, "circle",   bx0 + 4.92, r2y + 0.20, 0.34, 0.34, "FFC000");
  kit.drawGeo(p2, pres, "rect",     bx0 + 5.50, r2y + 0.20, 0.46, 0.34, "0070C0");

  kit.addHLine(p2, pres, L, g2.cx, 3.92, g2.cw);

  // #5 Draw the missing objects:
  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.10, g2.cw, 5, "Draw the missing objects:");
  const b5W = 2.00;
  const b5H = 1.66;
  const b5Gap = 0.30;
  const b5Y = 4.56;
  [1, 2, 3].forEach((n, idx) => {
    const bx = tx + idx * (b5W + b5Gap);
    kit.addCard(p2, pres, L, bx, b5Y, b5W, b5H, { border: "92400E", borderW: 1.2, radius: 0.04 });
    // Stem + numbered square below
    const midX = bx + b5W / 2;
    p2.addShape(pres.ShapeType.line, { x: midX, y: b5Y + b5H, w: 0, h: 0.22, line: { color: "92400E", width: 1.2 } });
    kit.addSignBox(p2, pres, L, midX - 0.22, b5Y + b5H + 0.22, 0.44, String(n));
  });
  kit.addImageFit(p2, path.join(A11, "p5_two_pencils.png"), tx + (b5W + b5Gap) + 0.18, b5Y + 0.14, b5W - 0.36, b5H - 0.28);

  kit.addHLine(p2, pres, L, g2.cx, 7.12, g2.cw);

  // #6 Continue the pattern: (Exact 4 x 17 grid from L11_hi/Slide4.PNG)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 7.30, g2.cw, 6, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 7.78, g2.rightEdge - tx, 2.20);
  const gx6 = tx + 0.16;
  const cols6 = 17;
  const rows6 = 4;
  const cw6 = 6.28 / cols6; // 0.3694" exact square cells
  const ch6 = cw6;
  const gy6 = 7.78 + (2.20 - rows6 * ch6) / 2;
  for (let r = 0; r < rows6; r++) {
    for (let c = 0; c < cols6; c++) {
      p2.addShape(pres.ShapeType.rect, {
        x: gx6 + c * cw6, y: gy6 + r * ch6, w: cw6, h: ch6,
        fill: { color: "FFFFFF" }, line: { color: "1F2937", width: 0.75 },
      });
    }
  }
  // Row 0 shapes: edge-to-edge inside exact square cells (touching all 4 grid borders!)
  const r0Shapes = [
    [2, "circle", "C00000", "solid"],
    [4, "triangle", "0070C0", "solid"],
    [6, "circle", "FFFFFF", "solid"],
    [8, "triangle", "FFFFFF", "solid"],
    [10, "circle", "FFFFFF", "dash"],
    [12, "triangle", "FFFFFF", "dash"],
  ];
  for (const [c, kind, fill, dash] of r0Shapes) {
    p2.addShape(kind === "circle" ? pres.ShapeType.ellipse : pres.ShapeType.triangle, {
      x: gx6 + c * cw6, y: gy6, w: cw6, h: ch6,
      fill: { color: fill }, line: { color: "1F2937", width: 1.15, dashType: dash },
    });
  }
  // Rows 2-3 green funnel zigzag pattern (solid unit cols 0..5, dashed unit cols 5..10)
  const GRN6 = "4D7C35";
  const drawFunnelLine = (x1, y1, x2, y2, dash = false) => {
    const minX = Math.min(x1, x2), minY = Math.min(y1, y2);
    const w = Math.abs(x2 - x1), h = Math.abs(y2 - y1);
    const flipV = (x1 < x2 && y1 > y2) || (x1 > x2 && y1 < y2);
    p2.addShape(pres.ShapeType.line, {
      x: minX, y: minY, w, h, flipV,
      line: { color: GRN6, width: 2.0, dashType: dash ? "dash" : "solid" },
    });
  };
  const pt6 = (col, row) => [gx6 + col * cw6, gy6 + row * ch6];
  // Solid unit: (0,4)-(2,4)-(2,3)-(1,2)-(4,2)-(3,3)-(3,4)-(6,4)-(6,3)
  const solidSegs = [
    [pt6(0, 4), pt6(2, 4)],
    [pt6(2, 4), pt6(2, 3)],
    [pt6(2, 3), pt6(1, 2)],
    [pt6(1, 2), pt6(4, 2)],
    [pt6(4, 2), pt6(3, 3)],
    [pt6(3, 3), pt6(3, 4)],
    [pt6(3, 4), pt6(6, 4)],
    [pt6(6, 4), pt6(6, 3)],
  ];
  for (const [a, b] of solidSegs) drawFunnelLine(a[0], a[1], b[0], b[1], false);
  // Dashed second unit: (6,3)-(5,2)-(8,2)-(7,3)-(7,4)-(10,4)
  const dashSegs = [
    [pt6(6, 3), pt6(5, 2)],
    [pt6(5, 2), pt6(8, 2)],
    [pt6(8, 2), pt6(7, 3)],
    [pt6(7, 3), pt6(7, 4)],
    [pt6(7, 4), pt6(10, 4)],
  ];
  for (const [a, b] of dashSegs) drawFunnelLine(a[0], a[1], b[0], b[1], true);

  p2.addNotes(
    "#4 Answer key: Row 1 unknown is a PART -> draw 1 blue circle. Row 2 unknown is the WHOLE -> draw all 5 shapes (green triangle, red oval, red square, yellow circle, blue rectangle).\n" +
    "#5 Answer key: Draw 1 pencil in box '1' and 3 pencils in box '3' (box '2' already shows 2 pencils).\n" +
    "#6 Answer key: Top row alternates red circle and blue triangle separated by 1 blank square. Bottom green zigzag repeats the T-shaped funnel every 4 columns."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #7, #8
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  // #7 Finish drawing pictures in the last column of the table.
  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 7,
    "Finish drawing pictures in the last column of the table."
  );
  const tW = g3.rightEdge - tx; // 6.60"
  const colW = tW / 3;          // 2.20"
  const rowH = 1.24;
  const tY = 1.46;
  // Draw crisp 4x3 table
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      p3.addShape(pres.ShapeType.rect, {
        x: tx + c * colW, y: tY + r * rowH, w: colW, h: rowH,
        fill: { color: c === 2 ? "FAFCFF" : "FFFFFF" },
        line: { color: "64748B", width: 0.95 },
      });
    }
  }
  const cellImg = (r, c, relPath, slot, scale = 1.0) => {
    const cx0 = tx + c * colW;
    const cy0 = tY + r * rowH;
    const halfW = colW * 0.46;
    const xPos = slot === "left" ? cx0 + 0.08 : slot === "right" ? cx0 + colW * 0.50 : cx0 + 0.14;
    const boxW = slot === "full" ? colW - 0.28 : halfW;
    const boxH = (rowH - 0.18) * scale;
    const yPos = cy0 + (rowH - boxH) / 2;
    kit.addImageFit(p3, path.join(ASSETS, relPath), xPos, yPos, boxW, boxH);
  };
  // Row 0: 2 distinct cats (cream + ginger) | 2 distinct balls | 1 fish (+ draw 2nd)
  cellImg(0, 0, "l11/p7_cat_cream.png", "left", 0.90);
  cellImg(0, 0, "l11/p7_cat.png",       "right", 0.94);
  cellImg(0, 1, "l7/p1_ball_blue.png",  "left", 0.84);
  cellImg(0, 1, "l7/p1_ball_red.png",   "right", 0.84);
  cellImg(0, 2, "l11/p2_fish_orange.png", "left", 0.78);
  // Row 1: big black-white mother cow + small brown calf | V-pair carrots | 1 flower (+ draw 2nd)
  cellImg(1, 0, "l11/p7_cow.png",        "left", 0.96);
  cellImg(1, 0, "l11/p7_calf_brown.png", "right", 0.68);
  cellImg(1, 1, "l11/p7_carrot_flip.png", "left", 0.90);
  cellImg(1, 1, "l11/p7_carrot.png",      "right", 0.90);
  cellImg(1, 2, "l11/p7_flower_yellow.png", "left", 0.90);
  // Row 2: 2 distinct strawberries | 2 distinct trees | 1 pretzel (+ draw 2nd)
  cellImg(2, 0, "l4/p11_r2c3_strawberry.png", "left", 0.76);
  cellImg(2, 0, "l11/p7_strawberry_2.png",    "right", 0.86);
  cellImg(2, 1, "l13/p8_birch.png", "left", 0.94);
  cellImg(2, 1, "l11/p2_oak_tree.png", "right", 0.94);
  cellImg(2, 2, "l11/p7_pretzel.png", "left", 0.82);
  // Row 3: rocking horse + duck | 2 candles | 1 apple (+ draw 2nd)
  cellImg(3, 0, "l11/p7_horse.png", "left", 0.90);
  cellImg(3, 0, "l11/p7_duck.png", "right", 0.76);
  cellImg(3, 1, "l11/p7_candles.png", "full", 0.94);
  cellImg(3, 2, "l5/p3_red_apple.png", "left", 0.84);

  kit.addHLine(p3, pres, L, g3.cx, 6.66, g3.cw);

  // #8 Find straight lines, rays, and line segments. Circle straight lines in blue, rays in yellow, and line segments in green.
  tx = kit.addPrompt(p3, pres, L, g3.cx, 6.84, g3.cw, 8,
    "Find straight lines, rays, and line segments. Circle straight lines in blue, rays in yellow, and line segments in green.",
    { h: 0.48, fontSize: 11.2, isChallenge: isAdv }
  );
  kit.addCard(p3, pres, L, tx, 7.42, g3.rightEdge - tx, 2.70);
  kit.addImageFit(p3, path.join(A11, "p8_lines_rays_segs.png"), tx + 0.14, 7.50, g3.rightEdge - tx - 0.28, 2.54);

  p3.addNotes(
    "#7 Answer key: Every cell in columns 1 and 2 has a pair (2 items). Complete column 3 by drawing a 2nd fish, a 2nd flower, a 2nd pretzel, and a 2nd apple.\n" +
    "#8 Answer key: Circle the 2 straight lines (no endpoints) in BLUE, the 2 rays (1 red endpoint) in YELLOW, and the 2 line segments (2 red endpoints) in GREEN. Leave the 3 curved lines uncircled."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1-#3 (original #9-#11)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  // HW #1 (orig #9): Make up a story from the pictures and write down the answer.
  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1,
    "Make up a story from the pictures and write down the answer."
  );
  const c9W = (g5.rightEdge - tx - 0.28) / 2; // 3.16"
  const c9Y = 1.44;
  const c9H = 2.26;
  // Left card: hedgehog + turtle, 1 + 1 = [ ]
  kit.addCard(p5, pres, L, tx, c9Y, c9W, c9H, { border: "94A3B8" });
  kit.addImageFit(p5, path.join(ASSETS, "l10", "p6_1_hedgehog.png"), tx + 0.20, c9Y + 0.14, 1.25, 1.24);
  kit.addImageFit(p5, path.join(A11, "p9_turtle.png"), tx + 1.62, c9Y + 0.14, 1.36, 1.24);
  const eq9Y = c9Y + 1.56;
  kit.addSignBox(p5, pres, L, tx + 0.56, eq9Y, 0.48, "1");
  p5.addText("+", { x: tx + 1.04, y: eq9Y, w: 0.30, h: 0.48, fontFace: kit.BODY_FONT, fontSize: 17, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p5, pres, L, tx + 1.34, eq9Y, 0.48, "1");
  p5.addText("=", { x: tx + 1.82, y: eq9Y, w: 0.30, h: 0.48, fontFace: kit.BODY_FONT, fontSize: 17, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p5, pres, L, tx + 2.12, eq9Y, 0.48, "");

  // Right card: fresh tulip + wilted tulip, 2 - 1 = [ ]
  const rx9 = tx + c9W + 0.28;
  kit.addCard(p5, pres, L, rx9, c9Y, c9W, c9H, { border: "94A3B8" });
  kit.addImageFit(p5, path.join(A11, "p9_tulip_up.png"), rx9 + 0.36, c9Y + 0.14, 1.12, 1.26);
  kit.addImageFit(p5, path.join(A11, "p9_tulip_wilted.png"), rx9 + 1.66, c9Y + 0.14, 1.12, 1.26);
  kit.addSignBox(p5, pres, L, rx9 + 0.56, eq9Y, 0.48, "2");
  p5.addText("−", { x: rx9 + 1.04, y: eq9Y, w: 0.30, h: 0.48, fontFace: kit.BODY_FONT, fontSize: 17, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p5, pres, L, rx9 + 1.34, eq9Y, 0.48, "1");
  p5.addText("=", { x: rx9 + 1.82, y: eq9Y, w: 0.30, h: 0.48, fontFace: kit.BODY_FONT, fontSize: 17, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p5, pres, L, rx9 + 2.12, eq9Y, 0.48, "");

  kit.addHLine(p5, pres, L, g5.cx, 3.92, g5.cw);

  // HW #2 (orig #10): What do these pictures have in common? Color the longest blue, shortest red, middle yellow.
  tx = kit.addPrompt(p5, pres, L, g5.cx, 4.08, g5.cw, 2,
    "What do these pictures have in common? Color the longest line segment or object blue, the shortest one red, and the middle one yellow.",
    { h: 0.48, fontSize: 11.1 }
  );
  const b10W = 2.08;
  const b10H = 1.98;
  const b10Gap = 0.18;
  const b10Y = 4.66;
  for (let i = 0; i < 3; i++) {
    kit.addCard(p5, pres, L, tx + i * (b10W + b10Gap), b10Y, b10W, b10H, { border: "92400E", borderW: 1.0, radius: 0.16 });
  }
  kit.addImageFit(p5, path.join(A11, "p10_logs.png"), tx + 0.12, b10Y + 0.14, b10W - 0.24, b10H - 0.28);
  kit.addImageFit(p5, path.join(A11, "p10_nails.png"), tx + (b10W + b10Gap) + 0.12, b10Y + 0.14, b10W - 0.24, b10H - 0.28);

  // Box 3: 3 crisp horizontal line segments (longest top, shortest mid, medium bottom)
  const sx10 = tx + 2 * (b10W + b10Gap) + 0.22;
  const segLens = [1.62, 0.84, 1.18];
  const segYs = [b10Y + 0.44, b10Y + 0.98, b10Y + 1.52];
  segLens.forEach((len, idx) => {
    const sy = segYs[idx];
    p5.addShape(pres.ShapeType.line, { x: sx10, y: sy, w: len, h: 0, line: { color: "1E293B", width: 1.6 } });
    for (const ex of [sx10, sx10 + len]) {
      p5.addShape(pres.ShapeType.ellipse, { x: ex - 0.055, y: sy - 0.055, w: 0.11, h: 0.11, fill: { color: "B91C1C" }, line: { type: "none" } });
    }
  });

  kit.addHLine(p5, pres, L, g5.cx, 6.86, g5.cw);

  // HW #3 (orig #11): Show a part of the straight line that was cut off...
  tx = kit.addPrompt(p5, pres, L, g5.cx, 7.04, g5.cw, 3,
    "Show a part of the straight line that was cut off. How many endpoints does the line segment have? Draw the line segment through points 1 and 2.",
    { h: 0.48, fontSize: 11.1, isChallenge: isAdv }
  );
  kit.addCard(p5, pres, L, tx, 7.64, g5.rightEdge - tx, 2.48);
  // Left half: scissors cutting straight line
  kit.addImageFit(p5, path.join(A11, "p11_scissors_cut.png"), tx + 0.16, 7.82, 3.30, 2.10);
  // Vertical subtle divider
  p5.addShape(pres.ShapeType.line, { x: tx + 3.64, y: 7.82, w: 0, h: 2.12, line: { color: L.hairline, width: 0.85, dashType: "dash" } });
  // Right top: cut-off line segment with 2 red end markers
  const segX = tx + 4.02;
  const segY = 8.24;
  p5.addShape(pres.ShapeType.line, { x: segX, y: segY, w: 2.16, h: 0, line: { color: "F59E0B", width: 4.0 } });
  p5.addShape(pres.ShapeType.line, { x: segX + 0.72, y: segY, w: 0.72, h: 0, line: { color: "1E293B", width: 4.5 } });
  for (const ex of [segX, segX + 2.16]) {
    p5.addShape(pres.ShapeType.line, { x: ex, y: segY - 0.12, w: 0, h: 0.24, line: { color: "B91C1C", width: 2.2 } });
  }
  // Right bottom: points 1 and 2 for drawing a line segment
  const pt1 = [tx + 4.18, 9.38];
  const pt2 = [tx + 5.96, 9.58];
  for (const [px, py, lbl] of [[pt1[0], pt1[1], "1"], [pt2[0], pt2[1], "2"]]) {
    p5.addShape(pres.ShapeType.ellipse, { x: px - 0.065, y: py - 0.065, w: 0.13, h: 0.13, fill: { color: "1E293B" }, line: { type: "none" } });
    p5.addText(lbl, { x: px + 0.08, y: py - 0.26, w: 0.28, h: 0.26, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, margin: 0, isTextBox: true });
  }

  p5.addNotes(
    "HW #1 (orig #9) Answer key: Left: 1 hedgehog + 1 turtle = 2 animals (1 + 1 = 2). Right: 2 tulips minus 1 wilted tulip = 1 fresh tulip left (2 - 1 = 1).\n" +
    "HW #2 (orig #10) Answer key: All 3 cards compare length (longest, middle, shortest). Color the top item BLUE (longest: log, long nail, top segment), the middle item RED (shortest: matchstick, screw, middle segment), and the bottom item YELLOW (medium: pencil, medium nail, bottom segment).\n" +
    "HW #3 (orig #11) Answer key: A line segment has 2 endpoints. Connect points 1 and 2 cleanly with a straight ruler."
  );

  const outFile = kit.outPathFor(
    levelKey,
    `RMT_BYOM_Kindergarten_Lesson11_Digit_and_Number_3_Ray_and_Line_Segment_${kit.LEVELS[levelKey].levelTitle}.pptx`,
    "Lessons 11-20"
  );
  await kit.saveClean(pres, outFile);
  console.log("Saved:", outFile);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

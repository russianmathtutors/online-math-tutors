/**
 * Builds Kindergarten Lesson 13: Digit and Number 4 (Regular + Advanced)
 * Source: Kindergarten_Lesson 13_Digit and number 4.pptx (9 problems, #1-#9)
 *   Classwork (Pages 1-2): #1-#6
 *   Homework  (Pages 3-4): Divider + HW #1-#3 (original #7-#9)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A13 = path.join(ASSETS, "l13");
const A11 = path.join(ASSETS, "l11");
const LESSON_NUM = 13;
const LESSON_TITLE = "Digit and Number 4";

function addDomino(slide, pres, x, y, w, h, leftDots, rightDots) {
  slide.addShape(pres.ShapeType.rect, {
    x, y, w, h, fill: { color: "E5F0DC" }, line: { color: "1E293B", width: 0.95 },
  });
  slide.addShape(pres.ShapeType.line, {
    x: x + w / 2, y, w: 0, h, line: { color: "1E293B", width: 0.95 },
  });
  const coords = {
    0: [],
    1: [[0.5, 0.5]],
    2: [[0.26, 0.74], [0.74, 0.26]],
    3: [[0.24, 0.76], [0.50, 0.50], [0.76, 0.24]],
    4: [[0.26, 0.26], [0.74, 0.26], [0.26, 0.74], [0.74, 0.74]],
  };
  const dSz = Math.min(w / 2, h) * 0.21;
  const drawHalf = (hx, dots) => {
    for (const [rx, ry] of (coords[dots] || [])) {
      slide.addShape(pres.ShapeType.ellipse, {
        x: hx + rx * (w / 2) - dSz / 2, y: y + ry * h - dSz / 2, w: dSz, h: dSz,
        fill: { color: "1E293B" }, line: { type: "none" },
      });
    }
  };
  drawHalf(x, leftDots);
  drawHalf(x + w / 2, rightDots);
}

function addYellowDie4(slide, pres, x, y, sz) {
  const dx = sz * 0.26;
  const dy = sz * 0.22;
  slide.addShape(pres.ShapeType.rect, {
    x, y: y + dy, w: sz, h: sz,
    fill: { color: "FDE68A" }, line: { color: "1E293B", width: 1.0 },
  });
  slide.addShape(pres.ShapeType.parallelogram, {
    x, y, w: sz + dx, h: dy, flipH: true,
    fill: { color: "FEF3C7" }, line: { color: "1E293B", width: 1.0 },
  });
  slide.addShape(pres.ShapeType.rect, {
    x: x + sz, y: y + dy * 0.5, w: dx * 0.72, h: sz,
    fill: { color: "FCD34D" }, line: { color: "1E293B", width: 0.9 },
  });
  const dSz = sz * 0.17;
  for (const [rx, ry] of [[0.26, 0.26], [0.74, 0.26], [0.26, 0.74], [0.74, 0.74]]) {
    slide.addShape(pres.ShapeType.ellipse, {
      x: x + rx * sz - dSz / 2, y: y + dy + ry * sz - dSz / 2, w: dSz, h: dSz,
      fill: { color: "1E293B" }, line: { type: "none" },
    });
  }
  slide.addShape(pres.ShapeType.ellipse, {
    x: x + (sz + dx) * 0.5 - dSz * 0.45, y: y + dy * 0.5 - dSz * 0.30, w: dSz * 0.9, h: dSz * 0.6,
    fill: { color: "1E293B" }, line: { type: "none" },
  });
}

function addToken(slide, pres, L, cx, cy, r, num, highlight = false) {
  slide.addShape(pres.ShapeType.ellipse, {
    x: cx - r, y: cy - r, w: r * 2, h: r * 2,
    fill: { color: highlight ? "FDE2C8" : "FCE8D5" },
    line: { color: highlight ? "DC2626" : "D9A074", width: highlight ? 1.4 : 1.0 },
  });
  if (num !== "") {
    slide.addText(String(num), {
      x: cx - r, y: cy - r - 0.01, w: r * 2, h: r * 2,
      fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true,
      color: highlight ? "B91C1C" : L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  }
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 13: Digit and Number 4`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 13`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2, #3
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 Number 4 intro
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Which is the fourth day of the week? Which is the fourth month of the year? What do you like about that month?",
    { h: 0.44, fontSize: 11.2 }
  );
  kit.addCard(p1, pres, L, tx, 2.38, g1.rightEdge - tx, 1.72, { border: "38BDF8", borderW: 1.0 });
  addDomino(p1, pres, tx + 0.18, 2.49, 1.12, 0.44, 4, 0);
  addDomino(p1, pres, tx + 0.18, 3.01, 1.12, 0.44, 3, 1);
  addDomino(p1, pres, tx + 0.18, 3.53, 1.12, 0.44, 2, 2);
  kit.addImageFit(p1, path.join(A13, "die_4.png"), tx + 1.50, 2.66, 1.08, 1.08);
  addToken(p1, pres, L, tx + 3.04, 3.74, 0.24, 1, false);
  addToken(p1, pres, L, tx + 3.94, 3.42, 0.24, 2, false);
  addToken(p1, pres, L, tx + 4.84, 3.08, 0.24, 3, false);
  addToken(p1, pres, L, tx + 5.74, 2.74, 0.24, 4, true);

  kit.addHLine(p1, pres, L, g1.cx, 4.26, g1.cw);

  // #2 Draw ants inside the ant hill. The number of ants should match the number of fish.
  tx = kit.addPrompt(p1, pres, L, g1.cx, 4.42, g1.cw, 2,
    "Draw ants inside the ant hill. The number of ants should match the number of fish.",
    { h: 0.46, fontSize: 11.2 }
  );
  kit.addCard(p1, pres, L, tx, 4.94, g1.rightEdge - tx, 1.70);
  kit.addImageFit(p1, path.join(A13, "p2_fishbowl_4.png"), tx + 0.62, 5.01, 2.00, 1.56);
  kit.addImageFit(p1, path.join(A13, "p2_anthill.png"),    tx + 3.68, 5.03, 2.26, 1.52);

  kit.addHLine(p1, pres, L, g1.cx, 6.80, g1.cw);

  // #3 Look closely. What should be written inside the empty circles and squares?
  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.96, g1.cw, 3,
    "Look closely. What should be written inside the empty circles and squares?"
  );
  kit.addCard(p1, pres, L, tx, 7.42, g1.rightEdge - tx, 2.74);

  const drawSlot3 = (cx0, cy0, imgPath, circLabel, dotsCount, inBlueCircle = false) => {
    // Left peach circle + connector line
    addToken(p1, pres, L, cx0 + 0.30, cy0 + 0.64, 0.22, circLabel, false);
    p1.addShape(pres.ShapeType.line, { x: cx0 + 0.52, y: cy0 + 0.64, w: 0.36, h: 0, line: { color: "475569", width: 1.0 } });
    // Center image (optionally framed in pale-blue circle like cat & chicks)
    if (inBlueCircle) {
      p1.addShape(pres.ShapeType.ellipse, {
        x: cx0 + 0.90, y: cy0 + 0.06, w: 1.24, h: 1.18,
        fill: { color: "E0F2FE" }, line: { color: "0284C7", width: 1.0 },
      });
      kit.addImageFit(p1, imgPath, cx0 + 1.02, cy0 + 0.16, 1.00, 0.98);
    } else {
      kit.addImageFit(p1, imgPath, cx0 + 0.88, cy0 + 0.08, 1.28, 1.14);
    }
    // Right green square + connector line
    p1.addShape(pres.ShapeType.line, { x: cx0 + 2.16, y: cy0 + 0.64, w: 0.34, h: 0, line: { color: "475569", width: 1.0 } });
    const sx = cx0 + 2.50, sy = cy0 + 0.42, ss = 0.44;
    p1.addShape(pres.ShapeType.rect, {
      x: sx, y: sy, w: ss, h: ss,
      fill: { color: "E5F0DC" }, line: { color: "1E293B", width: 1.0 },
    });
    if (dotsCount === 2) {
      p1.addShape(pres.ShapeType.ellipse, { x: sx + 0.07, y: sy + 0.27, w: 0.10, h: 0.10, fill: { color: "B91C1C" }, line: { type: "none" } });
      p1.addShape(pres.ShapeType.ellipse, { x: sx + 0.27, y: sy + 0.07, w: 0.10, h: 0.10, fill: { color: "B91C1C" }, line: { type: "none" } });
    }
  };
  const col2X = tx + 3.36;
  drawSlot3(tx + 0.12, 7.50, path.join(A13, "p2_fishbowl_4.png"),    "",  0, false);
  drawSlot3(col2X,     7.50, path.join(A13, "p3_anthill_4ants.png"), "",  0, false);
  drawSlot3(tx + 0.12, 8.82, path.join(A11, "p7_cat.png"),           "1", 0, true);
  drawSlot3(col2X,     8.82, path.join(A13, "p3_chicks_2.png"),      "",  2, true);

  p1.addNotes(
    "Lesson 13 Objectives: Form an understanding of the number and digit 4, count up to 4, correlate quantity with digits and dots, and group objects by color, shape, and size.\n\n" +
    "#1 Answer key: Thursday is the 4th day of the week (or Wednesday if starting on Sunday). April is the 4th month of the year.\n" +
    "#2 Answer key: There are 4 fish in the bowl -> draw 4 ants inside the anthill.\n" +
    "#3 Answer key: Write the digit inside each peach circle and draw matching dots inside each green square: Fishbowl = 4 & 4 dots; Anthill = 4 & 4 dots; Cat = 1 (given) & 1 dot; Chicks = 2 & 2 dots (given)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #4, #5, #6
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // #4 Group the following shapes by their colors, shapes, and sizes:
  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 4,
    "Group the following shapes by their colors, shapes, and sizes:",
    { isChallenge: isAdv }
  );
  const c4W = 2.04;
  const c4H = 2.26;
  const c4Gap = 0.24;
  const c4Y = 1.44;
  for (let i = 0; i < 3; i++) {
    const bx = tx + i * (c4W + c4Gap);
    kit.addCard(p2, pres, L, bx, c4Y, c4W, c4H, { border: "94A3B8", radius: 0.22 });
    // Exact 5 shapes matching L13_hi/Slide4.PNG:
    // Big blue square (top-left), small yellow square (top-right), small blue circle (mid-left), small yellow circle (mid-right), small red circle (bottom-center)
    kit.drawGeo(p2, pres, "square", bx + 0.24, c4Y + 0.24, 0.60, 0.60, "0070C0");
    kit.drawGeo(p2, pres, "square", bx + 1.24, c4Y + 0.34, 0.40, 0.40, "FFC000");
    kit.drawGeo(p2, pres, "circle", bx + 0.34, c4Y + 1.06, 0.40, 0.40, "0070C0");
    kit.drawGeo(p2, pres, "circle", bx + 1.38, c4Y + 1.08, 0.40, 0.40, "FFC000");
    kit.drawGeo(p2, pres, "circle", bx + 0.88, c4Y + 1.62, 0.40, 0.40, "C00000");
    if (i === 0) {
      // Example brown grouping loops on Box 1 (grouping by color: blue group + red singleton)
      p2.addShape(pres.ShapeType.roundRect, {
        x: bx + 0.14, y: c4Y + 0.14, w: 0.80, h: 1.44, rectRadius: 0.36,
        fill: { type: "none" }, line: { color: "B45309", width: 1.5 },
      });
      p2.addShape(pres.ShapeType.roundRect, {
        x: bx + 0.78, y: c4Y + 1.54, w: 0.60, h: 0.56, rectRadius: 0.28,
        fill: { type: "none" }, line: { color: "B45309", width: 1.5 },
      });
    }
  }

  kit.addHLine(p2, pres, L, g2.cx, 3.92, g2.cw);

  // #5 Continue the pattern: (Exact 3 x 20 square-cell grid with edge-to-edge shapes from L13_hi/Slide4.PNG)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.10, g2.cw, 5, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 4.56, g2.rightEdge - tx, 1.66);
  const gx5 = tx + 0.14;
  const cols5 = 20;
  const cw5 = 6.32 / cols5; // 0.316" exact square cells
  const ch5 = cw5;
  const gy5 = 4.56 + (1.66 - 3 * ch5) / 2;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < cols5; c++) {
      p2.addShape(pres.ShapeType.rect, {
        x: gx5 + c * cw5, y: gy5 + r * ch5, w: cw5, h: ch5,
        fill: { color: "FFFFFF" }, line: { color: "1F2937", width: 0.75 },
      });
    }
  }
  const addGridSym = (c, r, kind, fill) => {
    p2.addShape(kind === "circle" ? pres.ShapeType.ellipse : pres.ShapeType.rect, {
      x: gx5 + c * cw5, y: gy5 + r * ch5, w: cw5, h: ch5,
      fill: { color: fill }, line: { color: "1F2937", width: 0.95 },
    });
  };
  // Block 1 (cols 1-2): row 1 blue circ, red sq; row 2 green sq, yellow circ
  addGridSym(1, 1, "circle", "0070C0"); addGridSym(2, 1, "rect",   "C00000");
  addGridSym(1, 2, "rect",   "3B5E2B"); addGridSym(2, 2, "circle", "FFC000");
  // Block 2 (cols 4-5): row 1 yellow circ, green sq; row 2 red sq, blue circ
  addGridSym(4, 1, "circle", "FFC000"); addGridSym(5, 1, "rect",   "3B5E2B");
  addGridSym(4, 2, "rect",   "C00000"); addGridSym(5, 2, "circle", "0070C0");
  // Block 3 (cols 7-8): blue circ (solid), pale pink sq, pale green sq, white circ
  addGridSym(7, 1, "circle", "0070C0"); addGridSym(8, 1, "rect",   "FADBD8");
  addGridSym(7, 2, "rect",   "EBF5E5"); addGridSym(8, 2, "circle", "FFFFFF");

  kit.addHLine(p2, pres, L, g2.cx, 6.44, g2.cw);

  // #6 Color the shapes. (Exact 13 numbered shapes from L13_hi/Slide5.PNG!)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 6.60, g2.cw, 6, "Color the shapes.");
  kit.addCard(p2, pres, L, tx, 7.06, g2.rightEdge - tx, 3.06);
  // Shapes: [kind, dx, dy, w, h, label, fill, rotate]
  const shapes6 = [
    ["triangle",  0.18, 0.34, 0.78, 0.76, "2", "FFFFFF", 0],
    ["circle",    1.32, 0.44, 0.38, 0.38, "1", "C00000", 0],
    ["hexagon",   2.02, 0.38, 0.62, 0.56, "1", "FFFFFF", 0],
    ["square",    2.96, 0.22, 0.72, 0.72, "3", "FFFFFF", 0],
    ["circle",    4.18, 0.28, 0.36, 0.36, "2", "FFFFFF", 0],
    ["circle",    5.06, 0.24, 0.36, 0.36, "3", "FFC000", 0],
    ["circle",    5.66, 0.24, 0.80, 0.80, "2", "FFFFFF", 0],
    ["trapezoid", 0.20, 1.56, 1.06, 0.64, "1", "FFFFFF", 0],
    ["triangle",  1.52, 1.40, 0.48, 0.46, "3", "FFFFFF", 0],
    ["circle",    2.24, 1.50, 0.84, 0.84, "2", "00B050", 0],
    ["rect",      3.22, 1.30, 0.56, 0.30, "3", "FFFFFF", 0],
    ["square",    4.28, 0.96, 0.40, 0.40, "3", "FFFFFF", 0],
    ["triangle",  3.84, 1.56, 0.76, 0.74, "1", "C00000", 0],
    ["rect",      4.96, 1.12, 0.74, 0.38, "3", "FFFFFF", -34],
    ["circle",    5.12, 2.04, 0.36, 0.36, "2", "FFFFFF", 0],
    ["circle",    5.66, 1.66, 0.80, 0.80, "1", "FFFFFF", 0],
  ];
  const map6 = {
    triangle: pres.ShapeType.triangle,
    circle: pres.ShapeType.ellipse,
    hexagon: pres.ShapeType.hexagon,
    square: pres.ShapeType.rect,
    rect: pres.ShapeType.rect,
    trapezoid: pres.ShapeType.trapezoid,
  };
  for (const [kind, dx, dy, w, h, lbl, fill, rot] of shapes6) {
    p2.addShape(map6[kind], {
      x: tx + dx, y: 7.18 + dy, w, h, rotate: rot || 0,
      fill: { color: fill }, line: { color: "1E293B", width: 1.05 },
    });
    const darkFill = fill === "C00000" || fill === "00B050";
    p2.addText(lbl, {
      x: tx + dx, y: 7.18 + dy + (kind === "triangle" ? h * 0.24 : 0),
      w, h: kind === "triangle" ? h * 0.76 : h,
      fontFace: kit.HEAD_FONT, fontSize: 11.5, bold: true,
      color: darkFill ? "FFFFFF" : L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  }

  p2.addNotes(
    "#4 Answer key: Card 1 = by COLOR (2 blue, 2 yellow, 1 red - finish circling the 2 yellow shapes); Card 2 = by SHAPE (2 squares, 3 circles); Card 3 = by SIZE (1 big blue square, 4 small shapes).\n" +
    "#5 Answer key: Each 2x2 block alternates with 1 blank column between blocks; colors swap diagonally each time (blue-circle/red-square/green-square/yellow-circle <-> yellow-circle/green-square/red-square/blue-circle).\n" +
    "#6 Answer key: Color all '1' shapes RED, all '2' shapes GREEN, and all '3' shapes YELLOW (matching the already-colored examples)."
  );

  // =========================================================
  // PAGE 3 (RECTO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 3);

  // =========================================================
  // PAGE 4 (VERSO - HW): HW #1-#3 (original #7-#9)
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "homework");

  // HW #1 (orig #7): Which object is extra?
  tx = kit.addPrompt(p4, pres, L, g4.cx, 0.98, g4.cw, 1, "Which object is extra?");
  kit.addCard(p4, pres, L, tx, 1.44, g4.rightEdge - tx, 1.88);
  const w7 = (g4.rightEdge - tx - 0.56) / 4;
  ["l13/p7_ship.png", "l4/p9_car.png", "l13/p7_rowboat.png", "l13/p7_sailboat.png"].forEach((rel, idx) => {
    kit.addImageFit(p4, path.join(ASSETS, rel), tx + 0.14 + idx * (w7 + 0.10), 1.60, w7, 1.56);
  });

  kit.addHLine(p4, pres, L, g4.cx, 3.56, g4.cw);

  // HW #2 (orig #8): How to group the trees? Group them and name the property you used to divide them. Write down the answer:
  tx = kit.addPrompt(p4, pres, L, g4.cx, 3.74, g4.cw, 2,
    "How to group the trees? Group them and name the property you used to divide them. Write down the answer:",
    { h: 0.46, fontSize: 11.2, isChallenge: isAdv }
  );
  kit.addCard(p4, pres, L, tx, 4.28, g4.rightEdge - tx, 2.74);

  // Left: 4 equations
  const eqX = tx + 0.28;
  const eqRows = [
    ["2", "+", "1", "="],
    ["1", "+", "",  "="],
    ["3", "−", "2", "="],
    ["3", "−", "1", "="],
  ];
  eqRows.forEach(([a, op, b, eq], idx) => {
    const ry = 4.44 + idx * 0.60;
    p4.addText(a, { x: eqX, y: ry, w: 0.36, h: 0.46, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    p4.addText(op, { x: eqX + 0.36, y: ry, w: 0.28, h: 0.46, fontFace: kit.BODY_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    if (b) {
      p4.addText(b, { x: eqX + 0.64, y: ry, w: 0.44, h: 0.46, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    } else {
      kit.addSignBox(p4, pres, L, eqX + 0.64, ry, 0.46, "");
    }
    p4.addText(eq, { x: eqX + 1.12, y: ry, w: 0.28, h: 0.46, fontFace: kit.BODY_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p4, pres, L, eqX + 1.44, ry, 0.46, "");
  });
  // Right: 1 big oak tree + 2 small trees (birch + pine)
  kit.addImageFit(p4, path.join(A11, "p2_oak_tree.png"), tx + 2.66, 4.42, 1.72, 2.42);
  kit.addImageFit(p4, path.join(A13, "p8_birch.png"),    tx + 4.56, 4.54, 0.88, 1.32);
  kit.addImageFit(p4, path.join(A13, "p8_pine.png"),     tx + 5.50, 4.54, 0.88, 1.32);

  kit.addHLine(p4, pres, L, g4.cx, 7.24, g4.cw);

  // HW #3 (orig #9): Continue the pattern: (Houses on exact 3 x 24 grid from L13_hi/Slide6.PNG!)
  tx = kit.addPrompt(p4, pres, L, g4.cx, 7.42, g4.cw, 3, "Continue the pattern:");
  kit.addCard(p4, pres, L, tx, 7.88, g4.rightEdge - tx, 2.16);
  const gx9 = tx + 0.14;
  const gy9 = 8.24;
  const cols9 = 21; // 7 houses x 3 cols each!
  const cw9 = 6.32 / cols9; // ~0.301"
  const ch9 = 0.44;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < cols9; c++) {
      p4.addShape(pres.ShapeType.rect, {
        x: gx9 + c * cw9, y: gy9 + r * ch9, w: cw9, h: ch9,
        fill: { color: "FFFFFF" }, line: { color: "1F2937", width: 0.70 },
      });
    }
  }
  // Draw 3 starter houses (House 1 & 2 solid yellow w/ red circle window; House 3 faded trace guide!)
  const drawHouse = (startCol, faded = false) => {
    const x0 = gx9 + startCol * cw9;
    const wallFill = faded ? "FEF9E7" : "FCD34D";
    const winFill = faded ? "FADBD8" : "C0392B";
    const borderCol = faded ? "93B5E1" : "1D4ED8";
    // Base connector line left (1 col)
    p4.addShape(pres.ShapeType.line, { x: x0 - cw9, y: gy9 + 3 * ch9, w: cw9, h: 0, line: { color: borderCol, width: 1.8 } });
    // Pentagonal house body spanning 2 cols, rows 1..3 (gable top at row 1 mid, eaves at row 2)
    p4.addShape(pres.ShapeType.rect, {
      x: x0, y: gy9 + 2 * ch9, w: 2 * cw9, h: ch9,
      fill: { color: wallFill }, line: { color: borderCol, width: 1.6 },
    });
    p4.addShape(pres.ShapeType.triangle, {
      x: x0, y: gy9 + ch9, w: 2 * cw9, h: ch9,
      fill: { color: wallFill }, line: { color: borderCol, width: 1.6 },
    });
    // Hide horizontal seam between triangle and rect
    p4.addShape(pres.ShapeType.rect, {
      x: x0 + 0.02, y: gy9 + 2 * ch9 - 0.02, w: 2 * cw9 - 0.04, h: 0.05,
      fill: { color: wallFill }, line: { type: "none" },
    });
    // Round red window centered on seam
    const wSz = cw9 * 0.84;
    p4.addShape(pres.ShapeType.ellipse, {
      x: x0 + cw9 - wSz / 2, y: gy9 + 2 * ch9 - wSz / 2, w: wSz, h: wSz,
      fill: { color: winFill }, line: { color: "1E293B", width: 0.9 },
    });
  };
  drawHouse(1, false);
  drawHouse(4, false);
  drawHouse(7, true);

  p4.addNotes(
    "HW #1 (orig #7) Answer key: The red car is extra because it travels on land, while the other 3 (cargo ship, wooden rowboat, sailboat) travel on water.\n" +
    "HW #2 (orig #8) Answer key: Group by SIZE (1 big oak tree + 2 small trees: birch and pine) OR by TYPE (2 leafy/deciduous trees + 1 evergreen pine). Equations: 2 + 1 = 3, 1 + 2 = 3, 3 - 2 = 1, 3 - 1 = 2.\n" +
    "HW #3 (orig #9) Answer key: Continue drawing identical yellow houses with red circular windows, leaving 1 blank grid column between each house."
  );

  const outFile = kit.outPathFor(
    levelKey,
    `RMT_BYOM_Kindergarten_Lesson13_Digit_and_Number_4_${kit.LEVELS[levelKey].levelTitle}.pptx`,
    "Lessons 11-20"
  );
  await kit.saveClean(pres, outFile);
  console.log("Saved:", outFile);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

/**
 * Builds Kindergarten Lesson 12: Closed and Open Shapes. Polylines and Polygons. (Regular + Advanced)
 * Source: Kindergarten_Lesson 12_Closed and open shapes. Polylines and polygons.pptx (9 problems, #1-#9)
 *   Classwork (Pages 1-3): #1-#6
 *   Homework  (Pages 4-5): Divider + HW #1-#3 (original #7-#9)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A12 = path.join(ASSETS, "l12");
const A11 = path.join(ASSETS, "l11");
const LESSON_NUM = 12;
const LESSON_TITLE = "Closed and Open Shapes. Polylines and Polygons";

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 12: Closed and Open Shapes`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 12`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 Rabbit & Puppy meadow paths (extra headroom for 2-line Lesson 12 opener title)
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 2.12, g1.cw, 1,
    "Outline the path the rabbit walks with a red pencil. Draw the way the puppy walks with a blue pencil. Which of them walks on a closed line, and which does not?",
    { h: 0.62, fontSize: 11.0 }
  );
  kit.addCard(p1, pres, L, tx, 2.82, g1.rightEdge - tx, 3.24);
  kit.addImageFit(p1, path.join(A12, "p1_meadow_paths.png"), tx + 0.12, 2.90, g1.rightEdge - tx - 0.24, 3.08);

  kit.addHLine(p1, pres, L, g1.cx, 6.26, g1.cw);

  // #2 Outline the open lines and color in the closed lines using your favorite color:
  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.44, g1.cw, 2,
    "Outline the open lines and color in the closed lines using your favorite color:"
  );
  kit.addCard(p1, pres, L, tx, 6.90, g1.rightEdge - tx, 3.16);
  kit.addImageFit(p1, path.join(A12, "p2_closed_open.png"), tx + 0.12, 7.00, g1.rightEdge - tx - 0.24, 2.96);

  p1.addNotes(
    "Lesson 12 Objectives: Distinguish closed vs open lines and shapes, introduce polylines and polygons (triangles, quadrilaterals, pentagons), and reinforce counting & part-whole equations up to 3.\n\n" +
    "#1 Answer key: The rabbit walks on a CLOSED oval path (returns to the same red starting point); the puppy walks on an OPEN path (starts at one red dot and ends at a different red dot).\n" +
    "#2 Answer key: Color the 6 CLOSED shapes (top-left boot blob, top-right star blob, bottom-left circle, triangle, kidney shape, and bottom-right E-shaped contour) and trace the 2 OPEN lines (top-middle wavy curve and middle-left zigzag)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // #3 Cross out unnecessary numbers.
  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 3, "Cross out unnecessary numbers.");
  const b3W = 1.50;
  const b3H = 2.06;
  const b3Gap = 0.20;
  const b3Y = 1.44;
  const stripH = 0.44;

  const drawNumStrip = (bx, crossList) => {
    const cellW = b3W / 3;
    for (let k = 1; k <= 3; k++) {
      const cx0 = bx + (k - 1) * cellW;
      const cy0 = b3Y + b3H - stripH;
      p2.addShape(pres.ShapeType.rect, {
        x: cx0, y: cy0, w: cellW, h: stripH,
        fill: { color: "FFFFFF" }, line: { color: "64748B", width: 0.9 },
      });
      p2.addText(String(k), {
        x: cx0, y: cy0, w: cellW, h: stripH,
        fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading,
        align: "center", valign: "middle", margin: 0, isTextBox: true,
      });
      if (crossList.includes(k)) {
        // Red X through example unnecessary numbers
        p2.addShape(pres.ShapeType.line, { x: cx0 + 0.10, y: cy0 + 0.08, w: cellW - 0.20, h: stripH - 0.16, line: { color: "B91C1C", width: 1.6 } });
        p2.addShape(pres.ShapeType.line, { x: cx0 + 0.10, y: cy0 + 0.08, w: cellW - 0.20, h: stripH - 0.16, flipV: true, line: { color: "B91C1C", width: 1.6 } });
      }
    }
  };

  for (let i = 0; i < 4; i++) {
    const bx = tx + i * (b3W + b3Gap);
    p2.addShape(pres.ShapeType.rect, {
      x: bx, y: b3Y, w: b3W, h: b3H - stripH,
      fill: { color: "FFFFFF" }, line: { color: "64748B", width: 0.9 },
    });
    drawNumStrip(bx, i === 0 ? [2, 3] : []);
  }
  // Card 1: 1 oak tree
  kit.addImageFit(p2, path.join(A11, "p2_oak_tree.png"), tx + 0.14, b3Y + 0.10, b3W - 0.28, b3H - stripH - 0.20);
  // Card 2: 3 butterflies
  const c2x = tx + (b3W + b3Gap);
  kit.addImageFit(p2, path.join(A11, "p2_butterfly_pink.png"),   c2x + 0.10, b3Y + 0.10, 0.64, 0.56);
  kit.addImageFit(p2, path.join(A11, "p2_butterfly_blue.png"),   c2x + 0.78, b3Y + 0.54, 0.64, 0.56);
  kit.addImageFit(p2, path.join(A11, "p2_butterfly_orange.png"), c2x + 0.12, b3Y + 0.96, 0.64, 0.56);
  // Card 3: 1 matryoshka
  const c3x = tx + 2 * (b3W + b3Gap);
  kit.addImageFit(p2, path.join(A12, "p3_matryoshka.png"), c3x + 0.18, b3Y + 0.10, b3W - 0.36, b3H - stripH - 0.20);
  // Card 4: 2 bunnies
  const c4x = tx + 3 * (b3W + b3Gap);
  kit.addImageFit(p2, path.join(ASSETS, "l10", "p6_1_bunny.png"), c4x + 0.06, b3Y + 0.20, 0.68, 1.24);
  kit.addImageFit(p2, path.join(ASSETS, "l10", "p6_1_bunny.png"), c4x + 0.76, b3Y + 0.34, 0.68, 1.10);

  kit.addHLine(p2, pres, L, g2.cx, 3.74, g2.cw);

  // #4 Finish drawing and write down the answers: (4 spacious rows!)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 3.92, g2.cw, 4,
    "Finish drawing and write down the answers:",
    { isChallenge: isAdv }
  );
  kit.addCard(p2, pres, L, tx, 4.38, g2.rightEdge - tx, 5.54);

  const imgBut = path.join(A11, "p2_butterfly_pink.png");
  const imgCat = path.join(A12, "p4_caterpillar.png");
  const imgFlw = path.join(A12, "p4_flower_pink.png");

  const drawItems = (items, bx, by, bw, bh) => {
    const n = items.length;
    if (n === 0) return;
    const slotW = (bw - 0.16) / n;
    items.forEach((pImg, i) => {
      kit.addImageFit(p2, pImg, bx + 0.08 + i * slotW, by + 0.08, slotW - 0.04, bh - 0.16);
    });
  };

  const rows4 = [
    { left: [imgBut, imgCat], op: "+", mid: [imgFlw], right: [], n1: "2", n2: "1", n3: "", y: 4.64, lw: 1.24, mw: 0.84, rw: 1.48 },
    { left: [imgFlw], op: "+", mid: [imgBut, imgCat], right: [], n1: "1", n2: "",  n3: "", y: 5.88, lw: 0.84, mw: 1.24, rw: 1.48 },
    { left: [imgBut, imgCat, imgFlw], op: "−", mid: [imgCat, imgFlw], right: [], n1: "3", n2: "2", n3: "", y: 7.36, lw: 1.62, mw: 1.12, rw: 0.82 },
    { left: [imgBut, imgCat, imgFlw], op: "−", mid: [imgBut], right: [], n1: "3", n2: "",  n3: "", y: 8.60, lw: 1.62, mw: 0.82, rw: 1.12 },
  ];
  const bh4 = 0.86;
  const rx0 = tx + 0.14;
  for (const row of rows4) {
    let cur = rx0;
    kit.addCard(p2, pres, L, cur, row.y, row.lw, bh4, { border: "94A3B8" });
    drawItems(row.left, cur, row.y, row.lw, bh4);
    cur += row.lw;

    p2.addText(row.op, { x: cur, y: row.y, w: 0.26, h: bh4, fontFace: kit.BODY_FONT, fontSize: 17, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    cur += 0.26;

    kit.addCard(p2, pres, L, cur, row.y, row.mw, bh4, { border: "94A3B8" });
    drawItems(row.mid, cur, row.y, row.mw, bh4);
    cur += row.mw;

    p2.addText("=", { x: cur, y: row.y, w: 0.26, h: bh4, fontFace: kit.BODY_FONT, fontSize: 17, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    cur += 0.26;

    kit.addCard(p2, pres, L, cur, row.y, row.rw, bh4, { border: "94A3B8", dash: true });

    // Right-hand number equation boxes (comfortably inside right card edge!)
    const nx0 = tx + 4.48;
    const ny0 = row.y + (bh4 - 0.46) / 2;
    kit.addSignBox(p2, pres, L, nx0, ny0, 0.46, row.n1);
    p2.addText(row.op, { x: nx0 + 0.46, y: ny0, w: 0.24, h: 0.46, fontFace: kit.BODY_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p2, pres, L, nx0 + 0.70, ny0, 0.46, row.n2);
    p2.addText("=", { x: nx0 + 1.16, y: ny0, w: 0.24, h: 0.46, fontFace: kit.BODY_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p2, pres, L, nx0 + 1.40, ny0, 0.46, row.n3);
  }

  p2.addNotes(
    "#3 Answer key: Card 1 (1 tree) -> cross out 2, 3 (example); Card 2 (3 butterflies) -> cross out 1, 2; Card 3 (1 matryoshka) -> cross out 2, 3; Card 4 (2 bunnies) -> cross out 1, 3.\n" +
    "#4 Answer key: Row 1: draw butterfly + caterpillar + flower, 2 + 1 = 3. Row 2: draw flower + butterfly + caterpillar, 1 + 2 = 3. Row 3: draw butterfly, 3 - 2 = 1. Row 4: draw caterpillar + flower, 3 - 1 = 2."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5, #6
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  // #5 What should the last picture be? Draw it.
  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 5,
    "What should the last picture be? Draw it."
  );
  const b5W = 1.52;
  const b5H = 2.48;
  const b5Gap = 0.17;
  const b5Y = 1.54;
  ["p5_onion1.png", "p5_onion2.png", "p5_onion3.png", null].forEach((fn, idx) => {
    const bx = tx + idx * (b5W + b5Gap);
    kit.addCard(p3, pres, L, bx, b5Y, b5W, b5H, {
      border: "92400E", borderW: 1.15, radius: 0.04, dash: fn === null,
    });
    if (fn) {
      kit.addImageFit(p3, path.join(A12, fn), bx + 0.12, b5Y + 0.14, b5W - 0.24, b5H - 0.28);
    } else {
      p3.addText("?", {
        x: bx, y: b5Y, w: b5W, h: b5H,
        fontFace: kit.HEAD_FONT, fontSize: 38, bold: true, color: "DC2626",
        align: "center", valign: "middle", margin: 0, isTextBox: true,
      });
    }
  });

  kit.addHLine(p3, pres, L, g3.cx, 4.46, g3.cw);

  // #6 Continue the pattern: (Exact 3 x 20 square-cell grid with edge-to-edge shapes from L12_hi/Slide5.PNG)
  tx = kit.addPrompt(p3, pres, L, g3.cx, 4.70, g3.cw, 6, "Continue the pattern:");
  kit.addCard(p3, pres, L, tx, 5.20, g3.rightEdge - tx, 1.90);
  const gx6 = tx + 0.14;
  const cols6 = 20;
  const rows6 = 3;
  const cw6 = 6.32 / cols6; // 0.316" exact square cells
  const ch6 = cw6;
  const gy6 = 5.20 + (1.90 - rows6 * ch6) / 2;
  for (let r = 0; r < rows6; r++) {
    for (let c = 0; c < cols6; c++) {
      p3.addShape(pres.ShapeType.rect, {
        x: gx6 + c * cw6, y: gy6 + r * ch6, w: cw6, h: ch6,
        fill: { color: "FFFFFF" }, line: { color: "1F2937", width: 0.75 },
      });
    }
  }
  // Row 0: col 1 red tri, col 3 green sq, col 5 pale-pink tri, col 7 pale-green sq (edge-to-edge!)
  const topPat = [
    [1, "triangle", "C00000"],
    [3, "rect",     "4D7C35"],
    [5, "triangle", "FADBD8"],
    [7, "rect",     "E9F5E3"],
  ];
  for (const [c, kind, fill] of topPat) {
    p3.addShape(kind === "triangle" ? pres.ShapeType.triangle : pres.ShapeType.rect, {
      x: gx6 + c * cw6, y: gy6, w: cw6, h: ch6,
      fill: { color: fill }, line: { color: "1F2937", width: 1.0 },
    });
  }
  // Row 2: col 1 blue, col 3 blue, col 5 yellow, col 7 pale blue, col 9 pale blue, col 11 pale yellow (edge-to-edge!)
  const botPat = [
    [1, "0070C0"], [3, "0070C0"], [5, "FFC000"],
    [7, "DDEBF7"], [9, "DDEBF7"], [11, "FFF4CC"],
  ];
  for (const [c, fill] of botPat) {
    p3.addShape(pres.ShapeType.ellipse, {
      x: gx6 + c * cw6,
      y: gy6 + 2 * ch6,
      w: cw6, h: ch6,
      fill: { color: fill }, line: { color: "1F2937", width: 1.0 },
    });
  }

  p3.addNotes(
    "#5 Answer key: The onion grows 1 more green sprout each step (1 -> 2 -> 3 -> 4). Draw an onion with 4 green sprouts (and longer roots) in the last box.\n" +
    "#6 Answer key: Top row repeats (red triangle, blank, green square, blank). Bottom row repeats (blue circle, blank, blue circle, blank, yellow circle, blank)."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1-#2 (original #7-#8)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  // HW #1 (orig #7): How many line segments does each shape contain? Which polyline does not belong?
  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1,
    "How many line segments does each shape contain? Which polyline does not belong?",
    { h: 0.44, fontSize: 11.2 }
  );
  kit.addCard(p5, pres, L, tx, 1.50, g5.rightEdge - tx, 3.24);
  kit.addImageFit(p5, path.join(A12, "p7_polylines.png"), tx + 0.16, 1.66, g5.rightEdge - tx - 0.32, 2.24);
  const segBoxX = [tx + 0.84, tx + 3.04, tx + 5.20];
  for (const bx of segBoxX) {
    kit.addSignBox(p5, pres, L, bx, 4.10, 0.46, "");
  }

  kit.addHLine(p5, pres, L, g5.cx, 5.00, g5.cw);

  // HW #2 (orig #8): Find line segments, curved lines, and polylines:
  tx = kit.addPrompt(p5, pres, L, g5.cx, 5.20, g5.cw, 2,
    "Find line segments, curved lines, and polylines:"
  );
  kit.addCard(p5, pres, L, tx, 5.68, g5.rightEdge - tx, 3.60);
  kit.addImageFit(p5, path.join(A12, "p8_nails.png"),      tx + 0.18, 5.88, 1.72, 1.24);
  kit.addImageFit(p5, path.join(A12, "p8_belt.png"),       tx + 0.18, 7.50, 2.04, 1.44);
  kit.addImageFit(p5, path.join(A12, "p8_jumprope.png"),   tx + 2.24, 5.92, 2.12, 1.50);
  kit.addImageFit(p5, path.join(A12, "p8_pencil_red.png"), tx + 3.04, 7.64, 1.08, 1.32);
  kit.addImageFit(p5, path.join(A12, "p8_drum.png"),       tx + 4.46, 6.18, 2.02, 2.48);

  p5.addNotes(
    "HW #1 (orig #7) Answer key: Left W-polyline = 5 line segments (open); middle Z-polyline = 4 line segments (open); right pentagon = 5 line segments (CLOSED). Odd one out: either the middle shape (4 segments instead of 5) or the right pentagon (closed polyline instead of open).\n" +
    "HW #2 (orig #8) Answer key: Line segments = nails, red pencil, drumsticks; curved lines = curved leather belt, jump rope, drum strap; polyline = zigzag pattern around the drum."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #3-#4 (original #9-#10)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  // HW #3 (orig #9): Find triangles, quadrilaterals, and pentagons. How can they be called in one word?
  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 3,
    "Find triangles, quadrilaterals, and pentagons. How can they be called in one word?",
    { h: 0.44, fontSize: 11.2, isChallenge: isAdv }
  );
  kit.addCard(p6, pres, L, tx, 1.50, g6.rightEdge - tx, 3.68);
  kit.addImageFit(p6, path.join(A12, "p9_polygons.png"), tx + 0.16, 1.66, g6.rightEdge - tx - 0.32, 3.36);

  kit.addHLine(p6, pres, L, g6.cx, 5.44, g6.cw);

  // HW #4 (orig #10): Connect the points to make a triangle. How many sides and vertices do they have?
  tx = kit.addPrompt(p6, pres, L, g6.cx, 5.64, g6.cw, 4,
    "Connect the points to make a triangle. How many sides and vertices do they have?",
    { h: 0.44, fontSize: 11.2 }
  );
  kit.addCard(p6, pres, L, tx, 6.18, g6.rightEdge - tx, 3.84);
  const addTriDot = (x, y, lbl, dx, dy) => {
    p6.addShape(pres.ShapeType.ellipse, {
      x: x - 0.06, y: y - 0.06, w: 0.12, h: 0.12,
      fill: { color: "991B1B" }, line: { type: "none" },
    });
    p6.addText(String(lbl), {
      x: x + dx, y: y + dy, w: 0.28, h: 0.28,
      fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  };
  const tbW = 2.86, tbH = 2.52, tbY = 6.56;
  const tb1X = tx + 0.30, tb2X = tx + 3.44;
  p6.addShape(pres.ShapeType.rect, { x: tb1X, y: tbY, w: tbW, h: tbH, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.15 } });
  p6.addShape(pres.ShapeType.rect, { x: tb2X, y: tbY, w: tbW, h: tbH, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.15 } });
  // Box 1 dots: 1 (bottom-left), 2 (top-right), 3 (bottom-right)
  addTriDot(tb1X + 0.46, tbY + 1.88, "1", -0.32, -0.10);
  addTriDot(tb1X + 1.94, tbY + 0.56, "2",  0.08, -0.22);
  addTriDot(tb1X + 2.38, tbY + 2.04, "3",  0.10, -0.14);
  // Box 2 dots: 2 (top-left), 3 (bottom-left), 1 (mid-right)
  addTriDot(tb2X + 0.48, tbY + 0.54, "2", -0.32, -0.14);
  addTriDot(tb2X + 0.90, tbY + 2.10, "3", -0.32, -0.12);
  addTriDot(tb2X + 2.40, tbY + 1.66, "1",  0.10, -0.22);

  // Clean answer line below boxes
  p6.addText("Sides:", { x: tx + 1.18, y: 9.36, w: 0.90, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p6, pres, L, tx + 2.16, 9.36, 0.44, "");
  p6.addText("Vertices:", { x: tx + 3.30, y: 9.36, w: 1.12, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p6, pres, L, tx + 4.50, 9.36, 0.44, "");

  p6.addNotes(
    "HW #3 (orig #9) Answer key: 3 triangles, 2 quadrilaterals, 1 pentagon. One word for all of them: POLYGONS.\n" +
    "HW #4 (orig #10) Answer key: Connect points 1-2-3-1 with straight ruler lines in each box to form two triangles. Every triangle has 3 sides and 3 vertices."
  );

  const outFile = kit.outPathFor(
    levelKey,
    `RMT_BYOM_Kindergarten_Lesson12_Closed_and_Open_Shapes_Polylines_and_Polygons_${kit.LEVELS[levelKey].levelTitle}.pptx`,
    "Lessons 11-20"
  );
  await kit.saveClean(pres, outFile);
  console.log("Saved:", outFile);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

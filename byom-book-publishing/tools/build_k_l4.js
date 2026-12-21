/**
 * Builds Kindergarten Lesson 4: Comparison (Regular + Advanced)
 * Source: Kindergarten_Lesson 4_Comparison.pptx (11 problems, #1-#11)
 *   Classwork (Pages 1-3): #1-#8
 *   Homework  (Pages 4-6): Divider + HW #1-#3 (original #9-#11)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets", "l4");
const LESSON_NUM = 4;
const LESSON_TITLE = "Comparison";

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 4: Comparison`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 4`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2, #3
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 Change the color. What else is changing?
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.90, g1.cw, 1, "Change the color. What else is changing?");
  kit.addCard(p1, pres, L, tx, 2.30, g1.rightEdge - tx, 1.24);
  const row1Shapes = [
    { k: "hexagon",  w: 0.78, h: 0.70, f: "B91C1C" },
    { k: "oval",     w: 0.80, h: 0.68, f: "FFFFFF" },
    { k: "rect",     w: 0.44, h: 0.70, f: "FFFFFF" },
    { k: "circle",   w: 0.70, h: 0.70, f: "FFFFFF" },
    { k: "triangle", w: 0.78, h: 0.70, f: "FFFFFF" },
    { k: "square",   w: 0.70, h: 0.70, f: "FFFFFF" },
  ];
  row1Shapes.forEach((sh, i) => {
    const cxCell = tx + 0.56 + i * 1.09;
    kit.drawGeo(p1, pres, sh.k, cxCell - sh.w / 2, 2.92 - sh.h / 2, sh.w, sh.h, sh.f);
  });

  kit.addHLine(p1, pres, L, g1.cx, 3.74, g1.cw);

  // #2 Change the shape and size of the following objects. Did the color change too?
  tx = kit.addPrompt(p1, pres, L, g1.cx, 3.92, g1.cw, 2, "Change the shape and size of the following objects. Did the color change too?", { h: 0.42 });
  kit.addCard(p1, pres, L, tx, 4.44, g1.rightEdge - tx, 1.66);
  const row2Items = [
    { k: "triangle", x: tx + 0.24, y: 4.62, w: 1.18, h: 1.30, f: "15803D", ax: tx + 1.50 },
    { k: "circle",   x: tx + 2.58, y: 4.90, w: 0.78, h: 0.78, f: "B45309", ax: tx + 3.46 },
    { k: "square",   x: tx + 4.64, y: 5.04, w: 0.50, h: 0.50, f: "FACC15", ax: tx + 5.26 },
  ];
  row2Items.forEach((it) => {
    kit.drawGeo(p1, pres, it.k, it.x, it.y, it.w, it.h, it.f);
    p1.addShape(pres.ShapeType.line, {
      x: it.ax, y: 5.28, w: 0.56, h: 0,
      line: { color: "334155", width: 1.35, endArrowType: "triangle" },
    });
  });

  kit.addHLine(p1, pres, L, g1.cx, 6.28, g1.cw);

  // #3 Find familiar shapes in the drawings and color them.
  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.46, g1.cw, 3, "Find familiar shapes in the drawings and color them.");
  // Color key legend bar
  kit.addCard(p1, pres, L, tx, 6.88, g1.rightEdge - tx, 0.56, { fill: L.zoneBg });
  p1.addText("Color key:", {
    x: tx + 0.20, y: 6.88, w: 1.05, h: 0.56,
    fontFace: kit.HEAD_FONT, fontSize: 9.8, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true,
  });
  const key3 = [
    { k: "triangle",  w: 0.34, h: 0.32, f: "B91C1C" },
    { k: "circle",    w: 0.32, h: 0.32, f: "FACC15" },
    { k: "oval",      w: 0.44, h: 0.26, f: "FACC15" },
    { k: "trapezoid", w: 0.46, h: 0.28, f: "15803D" },
    { k: "square",    w: 0.30, h: 0.30, f: "2563EB" },
    { k: "rect",      w: 0.20, h: 0.34, f: "B45309" },
  ];
  key3.forEach((sh, i) => {
    const cxK = tx + 1.65 + i * 0.84;
    kit.drawGeo(p1, pres, sh.k, cxK - sh.w / 2, 7.16 - sh.h / 2, sh.w, sh.h, sh.f);
  });
  kit.addCard(p1, pres, L, tx, 7.56, g1.rightEdge - tx, 2.48);
  // p3_lineart.png: 2000 x 660 -> w = 6.32, h = 2.09
  p1.addImage({
    path: path.join(ASSETS, "p3_lineart.png"),
    x: tx + 0.14, y: 7.75, w: 6.32, h: 2.09,
  });

  p1.addNotes(
    "Lesson 4 Objective (Comparison): Compare objects by color, shape, and size; build equal and unequal sets using = and ≠.\n\n" +
    "#1 Answer key: Color each shape differently (e.g., red -> yellow -> blue -> green -> orange -> purple). Notice the SHAPE changes too (hexagon -> oval -> rectangle -> circle -> triangle -> square).\n" +
    "#2 Answer key: Change both shape AND size next to each arrow (e.g., large green triangle -> small green circle; medium brown circle -> large brown square; small yellow square -> big yellow triangle). The COLOR stays the same!\n" +
    "#3 Answer key: Triangles = red; circles = yellow; ovals = yellow; trapezoids = green; squares = blue; vertical rectangles = brown."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #4, #5, #6
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // #4 Which one doesn't belong:
  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.00, g2.cw, 4, "Which one doesn't belong:");
  kit.addCard(p2, pres, L, tx, 1.44, g2.rightEdge - tx, 2.06);
  // p4_animals_row.png: 1263 x 331 -> w = 6.28, h = 1.65
  p2.addImage({
    path: path.join(ASSETS, "p4_animals_row.png"),
    x: tx + 0.16, y: 1.65, w: 6.28, h: 1.65,
  });

  kit.addHLine(p2, pres, L, g2.cx, 3.72, g2.cw);

  // #5 How does the last shape look? (Challenge star in Advanced? Standard per original, keep crisp vector!)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 3.92, g2.cw, 5, "How does the last shape look?");
  kit.addCard(p2, pres, L, tx, 4.36, g2.rightEdge - tx, 2.34);
  // Shape 1 (6 horizontal segments inside tall vertical stem): 4 gaps with 2 close bars top & bottom
  const drawComb = (x0, y0, h, w, ysFrac) => {
    p2.addShape(pres.ShapeType.line, { x: x0, y: y0, w: 0, h, line: { color: "1E293B", width: 1.4 } });
    ysFrac.forEach((f) => {
      p2.addShape(pres.ShapeType.line, { x: x0, y: y0 + f * h, w, h: 0, line: { color: "1E293B", width: 1.4 } });
    });
  };
  drawComb(tx + 0.36, 4.66, 1.72, 1.10, [0, 0.16, 0.33, 0.67, 0.84, 1.0]);
  drawComb(tx + 1.98, 4.66, 1.72, 1.10, [0, 0.33, 0.67, 1.0]);
  drawComb(tx + 3.60, 4.66, 1.72, 1.10, [0, 1.0]);
  p2.addText("?", {
    x: tx + 5.20, y: 4.92, w: 1.00, h: 1.20,
    fontFace: kit.HEAD_FONT, fontSize: 34, bold: true, color: "DC2626",
    align: "center", valign: "middle", margin: 0, isTextBox: true,
  });

  kit.addHLine(p2, pres, L, g2.cx, 6.92, g2.cw);

  // #6 Continue the pattern (3 x 16 grid with exact blue diamond-crosses + yellow diamond-crosses + red circles!)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 7.12, g2.cw, 6, "Continue the pattern.");
  kit.addCard(p2, pres, L, tx, 7.56, g2.rightEdge - tx, 2.26);
  const gx6 = tx + 0.22;
  const gy6 = 7.98;
  const cw6 = 6.16 / 16; // 0.385"
  const ch6 = 0.44;
  const rowFills6 = ["4A90D9", "CFE0F5", "ECF3FA"];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 16; c++) {
      p2.addShape(pres.ShapeType.rect, {
        x: gx6 + c * cw6, y: gy6 + r * ch6, w: cw6, h: ch6,
        fill: { color: rowFills6[r] }, line: { color: "1F2937", width: 0.75 },
      });
    }
  }
  const drawDiamondCross = (startCol, fillCol) => {
    const dx = gx6 + startCol * cw6;
    const dw = cw6 * 2;
    const dh = ch6 * 2;
    p2.addShape(pres.ShapeType.diamond, {
      x: dx, y: gy6, w: dw, h: dh,
      fill: fillCol ? { color: fillCol } : { type: "none" },
      line: { color: "111827", width: 1.2 },
    });
    p2.addShape(pres.ShapeType.line, { x: dx, y: gy6 + ch6, w: dw, h: 0, line: { color: "111827", width: 1.2 } });
    p2.addShape(pres.ShapeType.line, { x: dx + cw6, y: gy6, w: 0, h: dh, line: { color: "111827", width: 1.2 } });
  };
  const drawGridCircle = (col, fillCol) => {
    const cxO = gx6 + col * cw6;
    const dO = cw6;
    const cyO = gy6 + ch6 - dO / 2;
    p2.addShape(pres.ShapeType.ellipse, {
      x: cxO, y: cyO, w: dO, h: dO,
      fill: fillCol ? { color: fillCol } : { type: "none" },
      line: { color: "111827", width: 1.2 },
    });
  };
  drawDiamondCross(0, "4A90D9");
  drawGridCircle(2, "DC2626");
  drawDiamondCross(3, "FFCA28");
  drawGridCircle(5, "DC2626");
  drawDiamondCross(6, null);
  drawGridCircle(8, null);
  drawDiamondCross(9, null);
  drawGridCircle(11, null);

  p2.addNotes(
    "#4 Answer key: Butterfly does not belong (it is an insect; the hen, bluebird, and owl are all birds).\n" +
    "#5 Answer key: Each shape removes 2 inner horizontal bars (6 -> 4 -> 2 -> 0). The last shape is just the vertical left line by itself (or the student draws the bracket with no bars inside - accept a single vertical segment!).\n" +
    "#6 Answer key: Repeat the sequence blue crossed diamond, red circle, yellow crossed diamond, red circle. Color the outlined ones accordingly and continue through col 15."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #7 Equal Sets + #8 Correct Sign Boxes
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  // #7 Put the shapes in boxes so that you get the same sets in each of them.
  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.00, g3.cw, 7, "Put the shapes in boxes so that you get the same sets in each of them.", { h: 0.40 });
  kit.addCard(p3, pres, L, tx, 1.52, g3.rightEdge - tx, 3.20);
  const top7 = [
    { k: "circle",   w: 0.56, h: 0.56, f: "3B6EA5", x: tx + 0.52 },
    { k: "square",   w: 0.54, h: 0.54, f: "C00000", x: tx + 1.32 },
    { k: "triangle", w: 0.56, h: 0.54, f: "C00000", x: tx + 2.12 },
    { k: "circle",   w: 0.56, h: 0.56, f: "3B6EA5", x: tx + 2.94 },
    { k: "triangle", w: 0.56, h: 0.54, f: "C00000", x: tx + 3.74 },
    { k: "circle",   w: 0.34, h: 0.34, f: "3B6EA5", x: tx + 4.56 },
    { k: "square",   w: 0.54, h: 0.54, f: "C00000", x: tx + 5.20 },
    { k: "circle",   w: 0.34, h: 0.34, f: "3B6EA5", x: tx + 6.02 },
  ];
  top7.forEach((sh) => {
    kit.drawGeo(p3, pres, sh.k, sh.x - sh.w / 2, 2.10 - sh.h / 2, sh.w, sh.h, sh.f);
  });
  kit.addCard(p3, pres, L, tx + 0.22, 2.66, 2.74, 1.80, { border: "60A5FA", borderW: 1.1 });
  kit.addSignBox(p3, pres, L, tx + 3.09, 3.35, 0.42, "=");
  kit.addCard(p3, pres, L, tx + 3.64, 2.66, 2.74, 1.80, { border: "60A5FA", borderW: 1.1 });

  kit.addHLine(p3, pres, L, g3.cx, 5.02, g3.cw);

  // #8 Draw the shapes in boxes so that all the signs are placed correctly.
  tx = kit.addPrompt(p3, pres, L, g3.cx, 5.24, g3.cw, 8, "Draw the shapes in boxes so that all the signs are placed correctly.", { h: 0.40, isChallenge: isAdv });
  kit.addCard(p3, pres, L, tx, 5.76, g3.rightEdge - tx, 3.60);

  // Pair 1 (top): [yellow circle, red triangle, yellow square, red circle] = [   ]
  const bx1 = tx + 0.46;
  const by1 = 6.04;
  kit.addCard(p3, pres, L, bx1, by1, 2.34, 1.38, { border: "94A3B8" });
  kit.drawGeo(p3, pres, "circle",   bx1 + 0.34, by1 + 0.14, 0.48, 0.48, "FACC15");
  kit.drawGeo(p3, pres, "triangle", bx1 + 1.44, by1 + 0.14, 0.52, 0.48, "DC2626");
  kit.drawGeo(p3, pres, "square",   bx1 + 0.34, by1 + 0.76, 0.48, 0.48, "FACC15");
  kit.drawGeo(p3, pres, "circle",   bx1 + 1.46, by1 + 0.76, 0.48, 0.48, "DC2626");
  kit.addSignBox(p3, pres, L, bx1 + 2.64, by1 + 0.48, 0.42, "=");
  kit.addCard(p3, pres, L, bx1 + 3.36, by1, 2.34, 1.38, { border: "94A3B8", dash: true });

  // Pair 2 (bottom): [green square, green square, red star, green circle] != [   ]
  const bx2 = tx + 0.46;
  const by2 = 7.72;
  kit.addCard(p3, pres, L, bx2, by2, 2.34, 1.38, { border: "94A3B8" });
  kit.drawGeo(p3, pres, "square", bx2 + 0.34, by2 + 0.14, 0.48, 0.48, "15803D");
  kit.drawGeo(p3, pres, "square", bx2 + 1.46, by2 + 0.14, 0.48, 0.48, "15803D");
  kit.drawGeo(p3, pres, "star",   bx2 + 0.34, by2 + 0.76, 0.50, 0.50, "DC2626");
  kit.drawGeo(p3, pres, "circle", bx2 + 1.46, by2 + 0.76, 0.48, 0.48, "15803D");
  kit.addSignBox(p3, pres, L, bx2 + 2.64, by2 + 0.48, 0.42, "≠");
  kit.addCard(p3, pres, L, bx2 + 3.36, by2, 2.34, 1.38, { border: "94A3B8", dash: true });

  p3.addNotes(
    "#7 Answer key: Each box gets the exact same set of 4 shapes: 1 large blue circle, 1 small blue circle, 1 red square, and 1 red triangle.\n" +
    "#8 Answer key: Top (=): Draw the exact same 4 shapes (yellow circle, red triangle, yellow square, red circle) in any arrangement. Bottom (≠): Draw any set that differs by at least one shape, color, or count (e.g., omit the star or change a color/count)."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER, 45° Hatching)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW, 45° Hatching): HW #1 (Orig #9) + HW #2 (Orig #10)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  // HW #1 (Orig #9): Put the = or ≠ sign (blank sign box!)
  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.00, g5.cw, 1, "Put the = or ≠ sign:");
  kit.addCard(p5, pres, L, tx, 1.44, g5.rightEdge - tx, 2.18);
  kit.addCard(p5, pres, L, tx + 0.18, 1.62, 2.74, 1.82, { border: "94A3B8" });
  kit.addSignBox(p5, pres, L, tx + 3.09, 2.32, 0.42, ""); // EMPTY blank box so student writes = or ≠!
  kit.addCard(p5, pres, L, tx + 3.68, 1.62, 2.74, 1.82, { border: "94A3B8" });

  // Left box objects (car, rings, puppy, candy)
  p5.addImage({ path: path.join(ASSETS, "p9_car.png"),   x: tx + 0.96, y: 1.78, w: 0.92, h: 0.57 });
  p5.addImage({ path: path.join(ASSETS, "p9_rings.png"), x: tx + 0.30, y: 2.34, w: 0.80, h: 0.86 });
  p5.addImage({ path: path.join(ASSETS, "p9_puppy.png"), x: tx + 1.38, y: 2.40, w: 0.78, h: 0.87 });
  p5.addImage({ path: path.join(ASSETS, "p9_candy.png"), x: tx + 2.18, y: 1.86, w: 0.62, h: 0.54 });

  // Right box objects (exact same 4 objects rearranged cleanly with generous spacing!)
  p5.addImage({ path: path.join(ASSETS, "p9_puppy.png"), x: tx + 3.80, y: 2.38, w: 0.78, h: 0.87 });
  p5.addImage({ path: path.join(ASSETS, "p9_rings.png"), x: tx + 4.54, y: 1.72, w: 0.76, h: 0.82 });
  p5.addImage({ path: path.join(ASSETS, "p9_car.png"),   x: tx + 5.40, y: 1.84, w: 0.88, h: 0.55 });
  p5.addImage({ path: path.join(ASSETS, "p9_candy.png"), x: tx + 5.26, y: 2.72, w: 0.62, h: 0.54 });

  kit.addHLine(p5, pres, L, g5.cx, 3.88, g5.cw);

  // HW #2 (Orig #10): Who is calling whom? (Exact verified 3-pair maze + 6 cohesive characters!)
  tx = kit.addPrompt(p5, pres, L, g5.cx, 4.10, g5.cw, 2, "Who is calling whom?", { isChallenge: isAdv });
  kit.addCard(p5, pres, L, tx, 4.54, g5.rightEdge - tx, 3.66);
  // Maze canvas 6.60 x 3.63 inside card
  p5.addImage({
    path: path.join(ASSETS, "p10_maze.png"),
    x: tx, y: 4.55, w: 6.60, h: 3.63,
  });
  // Place 6 characters cleanly at the exact anchor zones!
  p5.addImage({ path: path.join(ASSETS, "p10_boy.png"),        x: tx + 0.34, y: 4.66, w: 0.76, h: 1.36 });
  p5.addImage({ path: path.join(ASSETS, "p10_cat_phone.png"),  x: tx + 2.66, y: 4.66, w: 0.94, h: 1.21 });
  p5.addImage({ path: path.join(ASSETS, "p10_koala.png"),      x: tx + 5.38, y: 4.66, w: 1.00, h: 1.15 });
  p5.addImage({ path: path.join(ASSETS, "p10_cat_rotary.png"), x: tx + 0.32, y: 6.80, w: 1.04, h: 1.22 });
  p5.addImage({ path: path.join(ASSETS, "p10_banana.png"),     x: tx + 3.04, y: 6.72, w: 0.72, h: 1.30 });
  p5.addImage({ path: path.join(ASSETS, "p10_girl.png"),       x: tx + 5.42, y: 6.72, w: 0.84, h: 1.30 });

  // Answer lines beneath maze
  p5.addText("1)  Boy  ↔  _______________      2)  Cat (blue phone)  ↔  _______________      3)  Cat (rotary)  ↔  _______________", {
    x: tx, y: 8.38, w: g5.rightEdge - tx, h: 0.44,
    fontFace: kit.BODY_FONT, fontSize: 9.6, color: L.muted, align: "center", valign: "middle", margin: 0, isTextBox: true,
  });

  p5.addNotes(
    "Original #9 (HW #1) Answer key: = (both boxes contain the exact same 4 objects: ring stacker, red car, white puppy, striped candy, just arranged differently).\n" +
    "Original #10 (HW #2) Answer key (verified maze endpoints):\n" +
    "  1) Boy ↔ Girl\n" +
    "  2) Cat (blue phone) ↔ Banana\n" +
    "  3) Cat (yellow rotary phone) ↔ Koala"
  );

  // =========================================================
  // PAGE 6 (VERSO - HW, 45° Hatching): HW #3 (Orig #11 - 3x4 color x category matrix!)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 1.04, g6.cw, 3, "Draw suitable objects in the empty cells.");
  const colLabels = ["Clothing", "Dishware", "Fruit", "Vegetable"];
  const rowLabels = [
    { t: "Green",  c: "15803D" },
    { t: "Red",    c: "B91C1C" },
    { t: "Yellow", c: "B45309" },
  ];
  const tx11 = tx;
  const ty11 = 1.68;
  const cellW11 = 1.48;
  const cellH11 = 1.68;
  const lblW = 0.68;

  // Column header hints? NO - keep authentic to Peterson (just blank clean grid without giving away answers!)
  // Wait: draw a clean crisp 3 x 4 matrix table with white cells & subtle hairline grid, exact matching icon sizes!
  const startX11 = tx + (6.60 - 4 * cellW11) / 2;
  const imgGrid = [
    [
      { f: "p11_r1c1_pants.png",      w: 0.78, h: 1.32 },
      { f: "p11_r1c2_mug.png",        w: 1.12, h: 0.92 },
      { f: "p11_r1c3_pear.png",       w: 0.80, h: 1.22 },
      { f: "p11_r1c4_cucumber.png",   w: 1.08, h: 1.15 },
    ],
    [
      { f: "p11_r2c1_sweater.png",    w: 1.16, h: 1.07 },
      { f: "p11_r2c2_teapot.png",     w: 1.22, h: 1.01 },
      { f: "p11_r2c3_strawberry.png", w: 0.90, h: 1.10 },
      null,
    ],
    [
      { f: "p11_r3c1_skirt.png",      w: 1.12, h: 1.04 },
      null,
      { f: "p11_r3c3_bananas.png",    w: 1.14, h: 1.05 },
      { f: "p11_r3c4_pepper.png",     w: 0.92, h: 1.13 },
    ],
  ];

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      const cxC = startX11 + c * cellW11;
      const cyC = ty11 + r * cellH11;
      p6.addShape(pres.ShapeType.rect, {
        x: cxC, y: cyC, w: cellW11, h: cellH11,
        fill: { color: "FFFFFF" }, line: { color: L.hairline, width: 1.0 },
      });
      const item = imgGrid[r][c];
      if (item) {
        p6.addImage({
          path: path.join(ASSETS, item.f),
          x: cxC + (cellW11 - item.w) / 2,
          y: cyC + (cellH11 - item.h) / 2,
          w: item.w, h: item.h,
        });
      } else {
        p6.addShape(pres.ShapeType.roundRect, {
          x: cxC + 0.16, y: cyC + 0.18, w: cellW11 - 0.32, h: cellH11 - 0.36, rectRadius: 0.08,
          fill: { color: L.zoneBg }, line: { color: L.inputBorder, width: 0.9, dashType: "dash" },
        });
      }
    }
  }

  p6.addNotes(
    "Original #11 (HW #3) Answer key: Rows share COLOR (green, red, yellow); columns share CATEGORY (clothing, dishware, fruit, vegetable).\n" +
    "  - Row 2, Col 4 (empty): Any RED vegetable (e.g., red tomato, red radish, red bell pepper).\n" +
    "  - Row 3, Col 2 (empty): Any YELLOW dishware item (e.g., yellow cup/mug, yellow plate, yellow teapot, yellow bowl)."
  );

  const filename = `RMT_BYOM_Kindergarten_Lesson4_Comparison_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, filename);
  await kit.saveClean(pres, outPath);
  console.log(`Built K-L4 ${levelKey}:`, outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

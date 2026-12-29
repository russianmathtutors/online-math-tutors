/**
 * Builds Kindergarten Lesson 20: Math Games (Regular + Advanced)
 * Source: Kindergarten_Lesson 20_Repetition_Math games.pptx (11 problems, #1-#11)
 *   Classwork (Pages 1-3): #1-#8
 *   Homework  (Pages 4-5): Divider + HW #1-#3 (original #9-#11)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A20 = path.join(ASSETS, "l20");
const A19 = path.join(ASSETS, "l19");
const A18 = path.join(ASSETS, "l18");
const A17 = path.join(ASSETS, "l17");
const A16 = path.join(ASSETS, "l16");
const A12 = path.join(ASSETS, "l12");
const A11 = path.join(ASSETS, "l11");
const A10 = path.join(ASSETS, "l10");
const LESSON_NUM = 20;
const LESSON_TITLE = "Math Games";

function addTokenStrip(slide, pres, L, cx, y, crossList = []) {
  const r = 0.165;
  const step = 0.37;
  const startX = cx - 2 * step;
  for (let k = 1; k <= 5; k++) {
    const x = startX + (k - 1) * step;
    slide.addShape(pres.ShapeType.ellipse, {
      x: x - r, y, w: r * 2, h: r * 2,
      fill: { color: "FCE8D5" }, line: { color: "D9A074", width: 0.9 },
    });
    slide.addText(String(k), {
      x: x - r, y: y - 0.01, w: r * 2, h: r * 2,
      fontFace: kit.HEAD_FONT, fontSize: 10.5, bold: true, color: L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
    if (crossList.includes(k)) {
      slide.addShape(pres.ShapeType.line, { x: x - r + 0.04, y: y + 0.04, w: r * 2 - 0.08, h: r * 2 - 0.08, line: { color: "B91C1C", width: 1.3 } });
      slide.addShape(pres.ShapeType.line, { x: x - r + 0.04, y: y + 0.04, w: r * 2 - 0.08, h: r * 2 - 0.08, flipV: true, line: { color: "B91C1C", width: 1.3 } });
    }
  }
}

function addDominoHalf(slide, pres, L, x, y, w, h, leftDots, rightDots, totalLabel) {
  slide.addShape(pres.ShapeType.rect, { x, y, w, h, fill: { color: "FEFCE8" }, line: { color: "1E293B", width: 1.0 } });
  slide.addShape(pres.ShapeType.line, { x: x + w / 2, y, w: 0, h, line: { color: "1E293B", width: 1.0 } });
  const coords = {
    0: [],
    1: [[0.5, 0.5]],
    2: [[0.24, 0.24], [0.76, 0.76]],
    3: [[0.22, 0.22], [0.50, 0.50], [0.78, 0.78]],
    4: [[0.24, 0.24], [0.76, 0.24], [0.24, 0.76], [0.76, 0.76]],
  };
  const dSz = 0.095;
  const drawSide = (hx, dots) => {
    for (const [rx, ry] of (coords[dots] || [])) {
      slide.addShape(pres.ShapeType.ellipse, {
        x: hx + rx * (w / 2) - dSz / 2, y: y + ry * h - dSz / 2, w: dSz, h: dSz,
        fill: { color: "1E293B" }, line: { type: "none" },
      });
    }
  };
  drawSide(x, leftDots);
  drawSide(x + w / 2, rightDots);
  kit.addSignBox(slide, pres, L, x + w / 2 - 0.20, y + h + 0.14, 0.40, String(totalLabel));
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 20: Math Games`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 20`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 Select the appropriate number and cross out the rest:
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Select the appropriate number and cross out the rest:"
  );
  kit.addCard(p1, pres, L, tx, 2.32, g1.rightEdge - tx, 3.88);

  // Top row (3 ovals): 2 ducks, 1 snail (example), 4 vases
  const topY = 2.46, ovW = 1.94, ovH = 1.24;
  // Oval 1: 2 ducks in blue pond (facing each other naturally!)
  p1.addShape(pres.ShapeType.ellipse, { x: tx + 0.18, y: topY, w: ovW, h: ovH, fill: { color: "E0F2FE" }, line: { color: "0284C7", width: 1.0 } });
  kit.addImageFit(p1, path.join(A20, "p1_duck_flip.png"), tx + 0.30, topY + 0.34, 0.80, 0.72);
  kit.addImageFit(p1, path.join(A20, "p1_duck.png"),      tx + 1.14, topY + 0.16, 0.80, 0.72);
  addTokenStrip(p1, pres, L, tx + 0.18 + ovW / 2, topY + ovH + 0.08, []);

  // Oval 2: 1 snail in pale green oval (2,3,4,5 crossed out!)
  const o2x = tx + 2.33;
  p1.addShape(pres.ShapeType.ellipse, { x: o2x, y: topY, w: ovW, h: ovH, fill: { color: "DCFCE7" }, line: { color: "16A34A", width: 1.0 } });
  kit.addImageFit(p1, path.join(A20, "p1_snail.png"), o2x + 0.36, topY + 0.14, 1.22, 0.96);
  addTokenStrip(p1, pres, L, o2x + ovW / 2, topY + ovH + 0.08, [2, 3, 4, 5]);

  // Oval 3: 4 vases in warm cream oval
  const o3x = tx + 4.48;
  p1.addShape(pres.ShapeType.ellipse, { x: o3x, y: topY, w: ovW, h: ovH, fill: { color: "FEF9C3" }, line: { color: "A16207", width: 1.0 } });
  kit.addImageFit(p1, path.join(A10, "p6_1_vase.png"), o3x + 0.24, topY + 0.28, 0.44, 0.56);
  kit.addImageFit(p1, path.join(A10, "p6_1_vase.png"), o3x + 0.74, topY + 0.08, 0.44, 0.52);
  kit.addImageFit(p1, path.join(A10, "p6_1_vase.png"), o3x + 0.74, topY + 0.62, 0.46, 0.54);
  kit.addImageFit(p1, path.join(A10, "p6_1_vase.png"), o3x + 1.26, topY + 0.28, 0.44, 0.56);
  addTokenStrip(p1, pres, L, o3x + ovW / 2, topY + ovH + 0.08, []);

  // Bottom row (2 groups): 4 DIFFERENT watercolor bunnies on orange card | 5 ladybugs on maple leaf
  const botY = 4.30;
  kit.addCard(p1, pres, L, tx + 0.26, botY, 2.86, 1.32, { fill: "FFEDD5", border: "EA580C", radius: 0.48 });
  const bunnies4 = [
    path.join(A18, "p6_bunny_1.png"),
    path.join(A18, "p6_bunny_2.png"),
    path.join(A18, "p6_bunny_3.png"),
    path.join(A10, "p6_1_bunny.png"),
  ];
  bunnies4.forEach((fp, i) => {
    kit.addImageFit(p1, fp, tx + 0.36 + i * 0.67, botY + 0.14, 0.64, 1.04);
  });
  addTokenStrip(p1, pres, L, tx + 1.69, botY + 1.40, []);

  const b2x = tx + 3.46;
  kit.addCard(p1, pres, L, b2x, botY, 2.86, 1.32, { fill: "ECFCCB", border: "65A30D", radius: 0.22 });
  kit.addImageFit(p1, path.join(A16, "p4_maple_leaf.png"), b2x + 0.14, botY + 0.04, 2.58, 1.24);
  const lbPos = [[0.56, 0.30], [1.14, 0.22], [1.74, 0.18], [0.96, 0.74], [1.62, 0.72]];
  for (const [dx, dy] of lbPos) {
    kit.addImageFit(p1, path.join(A20, "p1_ladybug.png"), b2x + dx, botY + dy, 0.42, 0.42);
  }
  addTokenStrip(p1, pres, L, b2x + 1.43, botY + 1.40, []);

  kit.addHLine(p1, pres, L, g1.cx, 6.38, g1.cw);

  // #2 Ordinal numbering right-to-left (combines #2.1 and #2.2 cleanly!)
  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.54, g1.cw, 2,
    "Number the toys in the top row from right to left (1 to 5). Then write each toy's ordinal number from the first row in the bottom row.",
    { h: 0.46, fontSize: 10.9 }
  );
  const toys = {
    balloon: path.join(A18, "p4_blue_balloon.png"),
    bunny:   path.join(A10, "p6_1_bunny.png"),
    truck:   path.join(A19, "p1_truck.png"),
    bear:    path.join(A20, "p2_teddy.png"),
    doll:    path.join(A20, "p2_doll.png"),
  };
  const drawToyRow = (ry, order) => {
    kit.addCard(p1, pres, L, tx, ry, g1.rightEdge - tx, 1.46);
    const slotW = (g1.rightEdge - tx - 0.20) / 5;
    order.forEach((k, i) => {
      const sx = tx + 0.10 + i * slotW;
      kit.addImageFit(p1, toys[k], sx + 0.12, ry + 0.08, slotW - 0.24, 0.86);
      kit.addSignBox(p1, pres, L, sx + (slotW - 0.38) / 2, ry + 1.00, 0.38, "");
    });
  };
  drawToyRow(7.08, ["balloon", "bunny", "truck", "bear", "doll"]);
  drawToyRow(8.68, ["bear", "truck", "doll", "bunny", "balloon"]);

  p1.addNotes(
    "Lesson 20 Objectives: Comprehensive Kindergarten repetition & math games covering counting 1-5, ordinal numbers right-to-left, comparing quantities, domino number bonds, part-whole equations, spatial prepositions, and number houses.\n\n" +
    "#1 Answer key: Ducks = 2; Snail = 1 (example); Vases = 4; Bunnies = 4; Ladybugs = 5.\n" +
    "#2 Answer key: Top row numbered RIGHT-to-LEFT: Balloon=5, Bunny=4, Truck=3, Teddy Bear=2, Doll=1. Bottom row matching those ordinal numbers: Teddy Bear=2, Truck=3, Doll=1, Bunny=4, Balloon=5."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4, #5
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // #3 Are there more circles or squares in the picture? By how many?
  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.96, g2.cw, 3,
    "Are there more circles or squares in the picture? By how many?",
    { isChallenge: isAdv }
  );
  kit.addCard(p2, pres, L, tx, 1.40, g2.rightEdge - tx, 2.86);
  // Exact 9 circles (4G, 2R, 3B) + 10 squares (2R, 5Y, 2G, 1B) matching L20_hi/Slide4.PNG!
  const shapes3 = [
    ["circle", 0.64, 0.24, "00A852"], ["square", 2.22, 0.14, "FCE214"], ["square", 3.58, 0.14, "E01E1E"],
    ["circle", 1.62, 0.50, "E01E1E"], ["circle", 2.78, 0.52, "00A852"], ["circle", 4.24, 0.44, "0070C0"], ["circle", 5.66, 0.44, "00A852"],
    ["square", 0.24, 1.18, "E01E1E"], ["square", 1.06, 0.84, "FCE214"], ["square", 2.02, 1.42, "00A852"],
    ["square", 2.72, 1.24, "FCE214"], ["square", 3.58, 1.16, "00A852"], ["circle", 4.66, 1.26, "E01E1E"], ["square", 5.32, 1.10, "FCE214"],
    ["circle", 0.80, 1.82, "00A852"], ["square", 1.46, 1.98, "0070C0"], ["circle", 3.18, 1.90, "0070C0"],
    ["square", 4.08, 1.84, "FCE214"], ["circle", 5.38, 1.98, "0070C0"],
  ];
  for (const [k, dx, dy, col] of shapes3) {
    kit.drawGeo(p2, pres, k, tx + dx, 1.48 + dy, 0.44, 0.44, col);
  }

  kit.addHLine(p2, pres, L, g2.cx, 4.44, g2.cw);

  // #4 Continue the pattern: (3 x 20 house + 3-tier spruce tree grid from L20_hi/Slide4.PNG)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.60, g2.cw, 4, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 5.04, g2.rightEdge - tx, 1.66);
  const gx4 = tx + 0.14, cols4 = 20, cw4 = 6.32 / cols4, ch4 = cw4, gy4 = 5.04 + (1.66 - 3 * ch4) / 2;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < cols4; c++) {
      p2.addShape(pres.ShapeType.rect, {
        x: gx4 + c * cw4, y: gy4 + r * ch4, w: cw4, h: ch4,
        fill: { color: r === 0 ? "EBF3FC" : "FFFFFF" }, line: { color: "1F2937", width: 0.72 },
      });
    }
  }
  const drawPatHouse4 = (c0, colored) => {
    const x = gx4 + c0 * cw4;
    p2.addShape(pres.ShapeType.triangle, { x, y: gy4, w: 2 * cw4, h: ch4, fill: { color: colored ? "78350F" : "FFFFFF" }, line: { color: "1F2937", width: 1.15 } });
    p2.addShape(pres.ShapeType.rect,     { x, y: gy4 + ch4, w: 2 * cw4, h: 2 * ch4, fill: { color: colored ? "0070C0" : "FFFFFF" }, line: { color: "1F2937", width: 1.15 } });
    p2.addShape(pres.ShapeType.rect,     { x: x + cw4 * 0.5, y: gy4 + ch4 + ch4 * 0.45, w: cw4, h: ch4 * 1.05, fill: { color: colored ? "FFC000" : "FFFFFF" }, line: { color: "1F2937", width: 1.0 } });
  };
  const drawSpruce4 = (c0, dashed) => {
    const dash = dashed ? "dash" : "solid";
    const mx = gx4 + (c0 + 1) * cw4;
    p2.addShape(pres.ShapeType.line, { x: mx, y: gy4, w: 0, h: 3 * ch4, line: { color: "00A852", width: 1.8, dashType: dash } });
    for (let r = 0; r < 3; r++) {
      const yTop = gy4 + r * ch4;
      p2.addShape(pres.ShapeType.line, { x: gx4 + c0 * cw4, y: yTop, w: cw4, h: ch4, flipV: true, line: { color: "00A852", width: 1.8, dashType: dash } });
      p2.addShape(pres.ShapeType.line, { x: mx,             y: yTop, w: cw4, h: ch4,              line: { color: "00A852", width: 1.8, dashType: dash } });
    }
  };
  drawPatHouse4(1, true);  drawSpruce4(4, false);
  drawPatHouse4(7, false); drawSpruce4(10, true);

  kit.addHLine(p2, pres, L, g2.cx, 6.90, g2.cw);

  // #5 Draw the missing dots on the empty halves. The number under each domino shows the whole.
  tx = kit.addPrompt(p2, pres, L, g2.cx, 7.06, g2.cw, 5,
    "Draw the missing dots on the empty halves. The number under each domino shows the whole.",
    { h: 0.46, fontSize: 11.1 }
  );
  kit.addCard(p2, pres, L, tx, 7.62, g2.rightEdge - tx, 2.24);
  const doms5 = [[1, 0, 3], [2, 0, 4], [4, 0, 5], [0, 1, 4], [3, 0, 5]];
  const dW5 = 1.12, dH5 = 0.66, dGap5 = 0.17;
  doms5.forEach(([ld, rd, tot], idx) => {
    addDominoHalf(p2, pres, L, tx + 0.16 + idx * (dW5 + dGap5), 8.06, dW5, dH5, ld, rd, tot);
  });

  p2.addNotes(
    "#3 Answer key: 9 circles vs 10 squares -> MORE squares than circles, by 1 (10 - 9 = 1).\n" +
    "#4 Answer key: Alternate 2-column brown-roof blue house (yellow window) and 2-column green spruce tree, leaving 1 blank column between shapes.\n" +
    "#5 Answer key: Draw missing dots: [1|2]=3, [2|2]=4, [4|1]=5, [3|1]=4, [3|2]=5."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #6, #7, #8
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  // #6 What is unknown, whole or part? Draw the missing shapes:
  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.96, g3.cw, 6,
    "What is unknown, whole or part? Draw the missing shapes:"
  );
  kit.addCard(p3, pres, L, tx, 1.42, g3.rightEdge - tx, 2.30);
  const bx6 = tx + 0.16;
  // Row 1: [yel circ, red tri, red tri, blue rect] - [empty] = [yel circ, blue rect]
  const r6a = 1.66;
  kit.addCard(p3, pres, L, bx6, r6a, 1.98, 0.74, { border: "94A3B8" });
  kit.drawGeo(p3, pres, "circle",   bx6 + 0.10, r6a + 0.20, 0.34, 0.34, "FFC000");
  kit.drawGeo(p3, pres, "triangle", bx6 + 0.50, r6a + 0.18, 0.36, 0.36, "C00000");
  kit.drawGeo(p3, pres, "triangle", bx6 + 0.92, r6a + 0.18, 0.36, 0.36, "C00000");
  kit.drawGeo(p3, pres, "rect",     bx6 + 1.36, r6a + 0.20, 0.50, 0.34, "0070C0");
  p3.addText("−", { x: bx6 + 1.98, y: r6a, w: 0.32, h: 0.74, fontFace: kit.BODY_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p3, pres, L, bx6 + 2.30, r6a, 1.84, 0.74, { border: "94A3B8", dash: true });
  p3.addText("=", { x: bx6 + 4.14, y: r6a, w: 0.32, h: 0.74, fontFace: kit.BODY_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p3, pres, L, bx6 + 4.46, r6a, 1.80, 0.74, { border: "94A3B8" });
  kit.drawGeo(p3, pres, "circle",   bx6 + 4.76, r6a + 0.20, 0.34, 0.34, "FFC000");
  kit.drawGeo(p3, pres, "rect",     bx6 + 5.44, r6a + 0.20, 0.50, 0.34, "0070C0");

  // Row 2: [empty] + [green oval, red sq, red sq] = [red circ, red circ, green oval, red sq, red sq]
  const r6b = 2.68;
  kit.addCard(p3, pres, L, bx6, r6b, 1.56, 0.74, { border: "94A3B8", dash: true });
  p3.addText("+", { x: bx6 + 1.56, y: r6b, w: 0.32, h: 0.74, fontFace: kit.BODY_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p3, pres, L, bx6 + 1.88, r6b, 1.66, 0.74, { border: "94A3B8" });
  kit.drawGeo(p3, pres, "oval",   bx6 + 1.98, r6b + 0.24, 0.52, 0.28, "00A852");
  kit.drawGeo(p3, pres, "square", bx6 + 2.60, r6b + 0.19, 0.36, 0.36, "C00000");
  kit.drawGeo(p3, pres, "square", bx6 + 3.06, r6b + 0.19, 0.36, 0.36, "C00000");
  p3.addText("=", { x: bx6 + 3.54, y: r6b, w: 0.32, h: 0.74, fontFace: kit.BODY_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p3, pres, L, bx6 + 3.86, r6b, 2.40, 0.74, { border: "94A3B8" });
  kit.drawGeo(p3, pres, "circle", bx6 + 3.96, r6b + 0.20, 0.34, 0.34, "C00000");
  kit.drawGeo(p3, pres, "circle", bx6 + 4.38, r6b + 0.20, 0.34, 0.34, "C00000");
  kit.drawGeo(p3, pres, "oval",   bx6 + 4.80, r6b + 0.24, 0.50, 0.28, "00A852");
  kit.drawGeo(p3, pres, "square", bx6 + 5.38, r6b + 0.20, 0.34, 0.34, "C00000");
  kit.drawGeo(p3, pres, "square", bx6 + 5.80, r6b + 0.20, 0.34, 0.34, "C00000");

  kit.addHLine(p3, pres, L, g3.cx, 3.96, g3.cw);

  // #7 Color the hats so that they look identical:
  tx = kit.addPrompt(p3, pres, L, g3.cx, 4.14, g3.cw, 7,
    "Color the hats so that they look identical:",
    { isChallenge: isAdv }
  );
  kit.addCard(p3, pres, L, tx, 4.60, g3.rightEdge - tx, 2.34);
  kit.addImageFit(p3, path.join(A20, "p7_four_hats.png"), tx + 0.16, 4.78, g3.rightEdge - tx - 0.32, 1.98);

  kit.addHLine(p3, pres, L, g3.cx, 7.18, g3.cw);

  // #8 Continue the pattern: (3 x 20 grid: yellow U + blue dot + green square + red dot from L20_hi/Slide6.PNG)
  tx = kit.addPrompt(p3, pres, L, g3.cx, 7.36, g3.cw, 8, "Continue the pattern:");
  kit.addCard(p3, pres, L, tx, 7.82, g3.rightEdge - tx, 1.96);
  const gx8 = tx + 0.14, cols8 = 20, cw8 = 6.32 / cols8, ch8 = cw8, gy8 = 7.82 + (1.96 - 3 * ch8) / 2;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < cols8; c++) {
      p3.addShape(pres.ShapeType.rect, {
        x: gx8 + c * cw8, y: gy8 + r * ch8, w: cw8, h: ch8,
        fill: { color: "FFFFFF" }, line: { color: "1F2937", width: 0.72 },
      });
    }
  }
  const drawUnit8 = (c0, dashed) => {
    const dash = dashed ? "dash" : "solid";
    const fillY = dashed ? "FFFFFF" : "FCD34D";
    const fillG = dashed ? "FFFFFF" : "46B978";
    const fillB = dashed ? "FFFFFF" : "0070C0";
    const fillR = dashed ? "FFFFFF" : "C00000";
    // Yellow U (cols c0+1, c0+2, c0+3)
    p3.addShape(pres.ShapeType.rect, { x: gx8 + (c0 + 1) * cw8, y: gy8 + ch8,     w: cw8, h: 2 * ch8, fill: { color: fillY }, line: { color: "1F2937", width: 1.25, dashType: dash } });
    p3.addShape(pres.ShapeType.rect, { x: gx8 + (c0 + 2) * cw8, y: gy8 + 2 * ch8, w: cw8, h: ch8,     fill: { color: fillY }, line: { color: "1F2937", width: 1.25, dashType: dash } });
    p3.addShape(pres.ShapeType.rect, { x: gx8 + (c0 + 3) * cw8, y: gy8 + ch8,     w: cw8, h: 2 * ch8, fill: { color: fillY }, line: { color: "1F2937", width: 1.25, dashType: dash } });
    // Blue circle inside center bottom of U (edge-to-edge!)
    const dSz = cw8;
    p3.addShape(pres.ShapeType.ellipse, { x: gx8 + (c0 + 2) * cw8, y: gy8 + 2 * ch8, w: dSz, h: dSz, fill: { color: fillB }, line: { color: "1F2937", width: 1.1, dashType: dash } });
    // Green square at (c0+5, row 2) + red circle at (c0+5, row 1) (edge-to-edge!)
    p3.addShape(pres.ShapeType.rect,    { x: gx8 + (c0 + 5) * cw8, y: gy8 + 2 * ch8, w: cw8, h: ch8, fill: { color: fillG }, line: { color: "1F2937", width: 1.25, dashType: dash } });
    p3.addShape(pres.ShapeType.ellipse, { x: gx8 + (c0 + 5) * cw8, y: gy8 + ch8, w: dSz, h: dSz, fill: { color: fillR }, line: { color: "1F2937", width: 1.1, dashType: dash } });
  };
  drawUnit8(0, false);
  drawUnit8(6, true);

  p3.addNotes(
    "#6 Answer key: Row 1 unknown is a PART -> draw 2 red triangles. Row 2 unknown is a PART -> draw 2 red circles.\n" +
    "#7 Answer key: Combine all 4 clues so every hat has: GREEN bottom cuff, RED middle band, YELLOW crown, and BLUE pom-pom!\n" +
    "#8 Answer key: Repeat the 6-column unit (blank, yellow U-block with blue circle in center bottom, blank, green bottom block topped with red circle)."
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

  // HW #1 (orig #9): Draw the following objects around the tree:
  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.96, g5.cw, 1,
    "Draw the following objects around the tree:"
  );
  kit.addCard(p5, pres, L, tx, 1.40, g5.rightEdge - tx, 3.32);
  // Left open drawing field with centered oak tree (plenty of white room above, under, left, right, in front!)
  kit.addImageFit(p5, path.join(A11, "p2_oak_tree.png"), tx + 1.26, 2.02, 1.72, 2.16);
  // Subtle divider before legend
  p5.addShape(pres.ShapeType.line, { x: tx + 4.30, y: 1.56, w: 0, h: 3.00, line: { color: L.hairline, width: 0.85, dashType: "dash" } });
  // 6-item spatial legend on right
  const leg9 = [
    [path.join(A20, "p9_sun.png"),              "- above"],
    [path.join(A17, "p3_bird.png"),             "- on"],
    [path.join(A16, "p7_mush_red_1.png"),       "- under"],
    [path.join(A11, "p7_flower_yellow.png"),    "- in front"],
    [path.join(ASSETS, "l8", "p2_stump.png"),   "- on the right"],
    [path.join(A10, "p6_1_bunny.png"),          "- on the left"],
  ];
  leg9.forEach(([fp, lbl], idx) => {
    const ly = 1.50 + idx * 0.52;
    kit.addImageFit(p5, fp, tx + 4.44, ly, 0.48, 0.44);
    p5.addText(lbl, { x: tx + 5.00, y: ly, w: 1.50, h: 0.44, fontFace: kit.BODY_FONT, fontSize: 10.5, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  });

  kit.addHLine(p5, pres, L, g5.cx, 4.88, g5.cw);

  // HW #2 (orig #10): Number houses (2, 3, 4, 5)
  tx = kit.addPrompt(p5, pres, L, g5.cx, 5.04, g5.cw, 2,
    "Write down the numbers in the empty rooms so that the exact given number of people live on each floor.",
    { h: 0.44, fontSize: 10.9 }
  );
  kit.addCard(p5, pres, L, tx, 5.54, g5.rightEdge - tx, 2.12);
  const houseNums = [2, 3, 4, 5];
  const hW = 1.24, hGap = 0.34, floorH = 0.34, roofH = 0.36;
  const baseY10 = 7.50;
  houseNums.forEach((N, idx) => {
    const hx = tx + 0.28 + idx * (hW + hGap);
    const floors = N - 1;
    const topWallY = baseY10 - floors * floorH;
    // Green triangle roof
    p5.addShape(pres.ShapeType.triangle, { x: hx, y: topWallY - roofH, w: hW, h: roofH, fill: { color: "4D7C35" }, line: { color: "1E293B", width: 1.0 } });
    // Roof number circle
    const cSz = 0.26;
    p5.addShape(pres.ShapeType.ellipse, { x: hx + (hW - cSz) / 2, y: topWallY - cSz - 0.03, w: cSz, h: cSz, fill: { color: "FEF3C7" }, line: { color: "1E293B", width: 0.85 } });
    p5.addText(String(N), { x: hx + (hW - cSz) / 2, y: topWallY - cSz - 0.04, w: cSz, h: cSz, fontFace: kit.HEAD_FONT, fontSize: 10.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    for (let f = 0; f < floors; f++) {
      const fy = topWallY + f * floorH;
      p5.addShape(pres.ShapeType.rect, { x: hx, y: fy, w: hW / 2, h: floorH, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 0.95 } });
      p5.addShape(pres.ShapeType.rect, { x: hx + hW / 2, y: fy, w: hW / 2, h: floorH, fill: { color: "FAFCFF" }, line: { color: "1E293B", width: 0.95 } });
      p5.addText(String(f + 1), { x: hx, y: fy, w: hW / 2, h: floorH, fontFace: kit.HEAD_FONT, fontSize: 12, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    }
  });

  kit.addHLine(p5, pres, L, g5.cx, 7.82, g5.cw);

  // HW #3 (orig #11): Draw lines correctly: (3 picture boxes -> 3 sum expressions)
  tx = kit.addPrompt(p5, pres, L, g5.cx, 7.98, g5.cw, 3,
    "Draw lines to match each box with the correct sum:"
  );
  const bx11W = 2.04, bx11H = 1.12, bx11Gap = 0.24, y11 = 8.40;
  for (let i = 0; i < 3; i++) {
    kit.addCard(p5, pres, L, tx + i * (bx11W + bx11Gap), y11, bx11W, bx11H, { border: "94A3B8", radius: 0.14 });
  }
  // Box 1: 2 small brown mushrooms + 2 red mushrooms + 1 big brown mushroom -> 2 + 2 + 1
  kit.addImageFit(p5, path.join(A16, "p7_mush_brown_1.png"), tx + 0.10, y11 + 0.08, 0.42, 0.44);
  kit.addImageFit(p5, path.join(A16, "p7_mush_brown_1.png"), tx + 0.56, y11 + 0.08, 0.42, 0.44);
  kit.addImageFit(p5, path.join(A16, "p7_mush_brown_1.png"), tx + 1.24, y11 + 0.10, 0.68, 0.92);
  kit.addImageFit(p5, path.join(A16, "p7_mush_red_1.png"),   tx + 0.22, y11 + 0.58, 0.46, 0.46);
  kit.addImageFit(p5, path.join(A16, "p7_mush_red_1.png"),   tx + 0.72, y11 + 0.58, 0.46, 0.46);

  // Box 2: 2 cherries + 1 banana + 1 pear + 1 strawberry -> 2 + 1 + 1 + 1
  const b11_2 = tx + (bx11W + bx11Gap);
  kit.addImageFit(p5, path.join(A10, "p6_2_cherries.png"),          b11_2 + 0.10, y11 + 0.08, 0.60, 0.54);
  kit.addImageFit(p5, path.join(ASSETS, "l4", "p10_banana.png"),    b11_2 + 1.18, y11 + 0.08, 0.66, 0.50);
  kit.addImageFit(p5, path.join(A10, "p6_1_pear.png"),              b11_2 + 0.56, y11 + 0.46, 0.54, 0.60);
  kit.addImageFit(p5, path.join(A10, "p6_1_strawberry.png"),        b11_2 + 1.32, y11 + 0.54, 0.48, 0.52);

  // Box 3: 3 pink lilies + 1 yellow flower + 1 pink flower -> 3 + 1 + 1
  const b11_3 = tx + 2 * (bx11W + bx11Gap);
  kit.addImageFit(p5, path.join(A18, "p1_lily.png"),                b11_3 + 0.08, y11 + 0.10, 0.46, 0.52);
  kit.addImageFit(p5, path.join(A18, "p1_lily.png"),                b11_3 + 0.44, y11 + 0.48, 0.46, 0.56);
  kit.addImageFit(p5, path.join(A18, "p1_lily.png"),                b11_3 + 0.78, y11 + 0.10, 0.46, 0.52);
  kit.addImageFit(p5, path.join(A11, "p7_flower_yellow.png"),       b11_3 + 1.24, y11 + 0.08, 0.46, 0.58);
  kit.addImageFit(p5, path.join(A12, "p4_flower_pink.png"),         b11_3 + 1.50, y11 + 0.56, 0.46, 0.48);

  // 3 expression pills below
  const exprs11 = [["3 + 1 + 1", "DCFCE7"], ["2 + 2 + 1", "FEF9C3"], ["2 + 1 + 1 + 1", "E0F2FE"]];
  exprs11.forEach(([txt, fill], i) => {
    const px = tx + i * (bx11W + bx11Gap) + 0.14;
    kit.addCard(p5, pres, L, px, 9.76, bx11W - 0.28, 0.40, { fill, border: "64748B", radius: 0.08 });
    p5.addText(txt, { x: px, y: 9.76, w: bx11W - 0.28, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  });
  // Smooth graceful curved brown example line from Box 1 bottom-center -> middle pill (2 + 2 + 1) top-center!
  p5.addImage({ path: path.join(A20, "p11_soft_curve.png"), x: tx + 0.98, y: 9.51, w: 2.36, h: 0.26 });

  p5.addNotes(
    "HW #1 (orig #9) Answer key: Draw sun ABOVE the tree, bird ON a branch, mushroom UNDER the tree, flower IN FRONT of the trunk, tree stump ON THE RIGHT, and bunny ON THE LEFT.\n" +
    "HW #2 (orig #10) Answer key: House 2: [1|1]. House 3: [1|2], [2|1]. House 4: [1|3], [2|2], [3|1]. House 5: [1|4], [2|3], [3|2], [4|1].\n" +
    "HW #3 (orig #11) Answer key: Box 1 (2 small brown + 2 red + 1 big mushroom) -> 2 + 2 + 1 (example); Box 2 (2 cherries + 1 banana + 1 pear + 1 strawberry) -> 2 + 1 + 1 + 1; Box 3 (3 pink lilies + 1 yellow flower + 1 pink flower) -> 3 + 1 + 1."
  );

  const outFile = kit.outPathFor(
    levelKey,
    `RMT_BYOM_Kindergarten_Lesson20_Repetition_Math_Games_${kit.LEVELS[levelKey].levelTitle}.pptx`,
    "Lessons 11-20"
  );
  await kit.saveClean(pres, outFile);
  console.log("Saved:", outFile);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

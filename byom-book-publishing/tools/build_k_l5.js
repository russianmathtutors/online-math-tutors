/**
 * Builds Kindergarten Lesson 5: Addition (Regular + Advanced)
 * Source: Kindergarten_Lesson 5_Addition.pptx (11 problems, #1-#11)
 *   Classwork (Pages 1-3): #1-#7
 *   Homework  (Pages 4-6): Divider + HW #1-#4 (original #8-#11)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets", "l5");
const LESSON_NUM = 5;
const LESSON_TITLE = "Addition";

// Draw circle split in 2 halves (left/right) with exact color fill on one half
function drawHalfCircle(slide, pres, cx, cy, d, leftFill, rightFill) {
  // Base white circle outline
  slide.addShape(pres.ShapeType.ellipse, {
    x: cx, y: cy, w: d, h: d,
    fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.2 },
  });
  if (leftFill) {
    slide.addShape(pres.ShapeType.pie, {
      x: cx, y: cy, w: d, h: d,
      fill: { color: leftFill }, line: { color: "1E293B", width: 1.0 },
      angleRange: [90, 270],
    });
  }
  if (rightFill) {
    slide.addShape(pres.ShapeType.pie, {
      x: cx, y: cy, w: d, h: d,
      fill: { color: rightFill }, line: { color: "1E293B", width: 1.0 },
      angleRange: [270, 90],
    });
  }
  slide.addShape(pres.ShapeType.line, {
    x: cx + d / 2, y: cy, w: 0, h: d,
    line: { color: "1E293B", width: 1.1 },
  });
}

// Draw circle split into 3 equal sectors (top-left, top-right, bottom)
function drawThirdCircle(slide, pres, cx, cy, d, fillTopLeft, fillBot) {
  slide.addShape(pres.ShapeType.ellipse, {
    x: cx, y: cy, w: d, h: d,
    fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.2 },
  });
  if (fillTopLeft) {
    slide.addShape(pres.ShapeType.pie, {
      x: cx, y: cy, w: d, h: d,
      fill: { color: fillTopLeft }, line: { color: "1E293B", width: 1.0 },
      angleRange: [150, 270],
    });
  }
  if (fillBot) {
    slide.addShape(pres.ShapeType.pie, {
      x: cx, y: cy, w: d, h: d,
      fill: { color: fillBot }, line: { color: "1E293B", width: 1.0 },
      angleRange: [30, 150],
    });
  }
  // 3 radial lines from center
  const r = d / 2;
  const mx = cx + r;
  const my = cy + r;
  slide.addShape(pres.ShapeType.line, { x: mx, y: my - r, w: 0, h: r, line: { color: "1E293B", width: 1.1 } });
  const dx = r * Math.cos(Math.PI / 6);
  const dy = r * Math.sin(Math.PI / 6);
  slide.addShape(pres.ShapeType.line, { x: mx - dx, y: my, w: dx, h: dy, flipV: true, line: { color: "1E293B", width: 1.1 } });
  slide.addShape(pres.ShapeType.line, { x: mx, y: my, w: dx, h: dy, line: { color: "1E293B", width: 1.1 } });
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 5: Addition`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 5`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2, #3
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 Count the first part, count the second part and count the whole.
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1, "Count the first part, count the second part and count the whole.");
  kit.addCard(p1, pres, L, tx, 2.28, g1.rightEdge - tx, 1.98);
  kit.addCard(p1, pres, L, tx + 0.16, 2.46, 1.72, 0.80, { border: "38BDF8" });
  p1.addImage({ path: path.join(ASSETS, "p1_mush_red.png"), x: tx + 0.28, y: 2.58, w: 1.48, h: 0.57 });
  p1.addText("+", { x: tx + 1.88, y: 2.46, w: 0.34, h: 0.80, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p1, pres, L, tx + 2.22, 2.46, 1.84, 0.80, { border: "38BDF8" });
  p1.addImage({ path: path.join(ASSETS, "p1_mush_brown.png"), x: tx + 2.30, y: 2.60, w: 1.68, h: 0.52 });
  p1.addText("=", { x: tx + 4.06, y: 2.46, w: 0.34, h: 0.80, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p1, pres, L, tx + 4.40, 2.46, 2.04, 0.80, { border: "38BDF8" });
  p1.addImage({ path: path.join(ASSETS, "p1_mush_red.png"), x: tx + 4.46, y: 2.67, w: 0.84, h: 0.32 });
  p1.addImage({ path: path.join(ASSETS, "p1_mush_brown.png"), x: tx + 5.30, y: 2.68, w: 1.08, h: 0.33 });
  // Hedgehogs on grass below
  p1.addImage({ path: path.join(ASSETS, "p1_hedgehogs_grass.png"), x: tx + 0.16, y: 3.40, w: 6.28, h: 0.70 });

  kit.addHLine(p1, pres, L, g1.cx, 4.44, g1.cw);

  // #2 Put apples in boxes. What do you notice?
  tx = kit.addPrompt(p1, pres, L, g1.cx, 4.62, g1.cw, 2, "Put apples in boxes. What do you notice?");
  kit.addCard(p1, pres, L, tx, 5.02, g1.rightEdge - tx, 1.88);
  kit.addCard(p1, pres, L, tx + 0.16, 5.20, 1.82, 0.78, { border: "38BDF8" });
  p1.addText("+", { x: tx + 1.98, y: 5.20, w: 0.36, h: 0.78, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p1, pres, L, tx + 2.34, 5.20, 1.82, 0.78, { border: "38BDF8" });
  p1.addText("=", { x: tx + 4.16, y: 5.20, w: 0.36, h: 0.78, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p1, pres, L, tx + 4.52, 5.20, 1.92, 0.78, { border: "38BDF8" });
  p1.addImage({ path: path.join(ASSETS, "p2_hedgehogs_grass.png"), x: tx + 0.16, y: 6.08, w: 6.28, h: 0.72 });

  kit.addHLine(p1, pres, L, g1.cx, 7.06, g1.cw);

  // #3 Add the parts and compare the results. What do you notice?
  tx = kit.addPrompt(p1, pres, L, g1.cx, 7.24, g1.cw, 3, "Add the parts and compare the results. What do you notice?");
  kit.addCard(p1, pres, L, tx, 7.64, g1.rightEdge - tx, 2.40);
  // Row 1: 4 green + 1 red = [ ]
  kit.addCard(p1, pres, L, tx + 0.30, 7.80, 1.56, 0.96, { border: "38BDF8" });
  p1.addImage({ path: path.join(ASSETS, "p3_green_apples4.png"), x: tx + 0.66, y: 7.86, w: 0.84, h: 0.86 });
  p1.addText("+", { x: tx + 1.94, y: 7.80, w: 0.36, h: 0.96, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p1, pres, L, tx + 2.38, 7.80, 1.56, 0.96, { border: "38BDF8" });
  p1.addImage({ path: path.join(ASSETS, "p3_red_apple.png"), x: tx + 2.86, y: 7.97, w: 0.60, h: 0.63 });
  p1.addText("=", { x: tx + 4.02, y: 7.80, w: 0.36, h: 0.96, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p1, pres, L, tx + 4.46, 7.80, 1.84, 0.96, { border: "38BDF8", dash: true });
  // Row 2: 1 red + 4 green = [ ]
  kit.addCard(p1, pres, L, tx + 0.30, 8.92, 1.56, 0.96, { border: "38BDF8" });
  p1.addImage({ path: path.join(ASSETS, "p3_red_apple.png"), x: tx + 0.78, y: 9.09, w: 0.60, h: 0.63 });
  p1.addText("+", { x: tx + 1.94, y: 8.92, w: 0.36, h: 0.96, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p1, pres, L, tx + 2.38, 8.92, 1.56, 0.96, { border: "38BDF8" });
  p1.addImage({ path: path.join(ASSETS, "p3_green_apples4.png"), x: tx + 2.74, y: 8.98, w: 0.84, h: 0.86 });
  p1.addText("=", { x: tx + 4.02, y: 8.92, w: 0.36, h: 0.96, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p1, pres, L, tx + 4.46, 8.92, 1.84, 0.96, { border: "38BDF8", dash: true });

  p1.addNotes(
    "Lesson 5 Objective (Addition): Introduce addition as combining two parts into a whole and discover the commutative property (swapping parts does not change the whole).\n\n" +
    "#1 Answer key: First part = 2 red mushrooms; second part = 3 brown mushrooms; whole = 5 mushrooms (2 + 3 = 5).\n" +
    "#2 Answer key: Left hedgehog has 3 red apples, right hedgehog has 2 red apples. Draw 3 apples + 2 apples = 5 apples in the whole box.\n" +
    "#3 Answer key: Both sums give 5 apples total (4 green + 1 red = 5, and 1 red + 4 green = 5). Swapping the parts does not change the whole!"
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #4, #5, #6
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // #4 Come up with names for each picture. Which object or animal does not belong? Circle it with red color.
  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.00, g2.cw, 4, "Come up with names for each picture. Which object or animal does not belong? Circle it with red color.", { h: 0.42 });
  kit.addCard(p2, pres, L, tx, 1.54, 3.16, 2.38);
  p2.addImage({ path: path.join(ASSETS, "p4_box1.png"), x: tx + 0.36, y: 1.68, w: 2.44, h: 2.14 });
  kit.addCard(p2, pres, L, tx + 3.44, 1.54, 3.16, 2.38);
  p2.addImage({ path: path.join(ASSETS, "p4_box2.png"), x: tx + 3.74, y: 1.68, w: 2.56, h: 2.12 });

  kit.addHLine(p2, pres, L, g2.cx, 4.14, g2.cw);

  // #5 Continue the pattern and color the shapes. (Garland clothesline, exact vector!)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.34, g2.cw, 5, "Continue the pattern and color the shapes.");
  kit.addCard(p2, pres, L, tx, 4.76, g2.rightEdge - tx, 1.72);
  // 5 scallops across card
  const rStart = tx + 0.16;
  const scallopW = 1.25;
  for (let i = 0; i < 5; i++) {
    const sx = rStart + i * scallopW;
    p2.addShape(pres.ShapeType.line, { x: sx, y: 5.06, w: scallopW * 0.5, h: 0.10, line: { color: "334155", width: 1.8 } });
    p2.addShape(pres.ShapeType.line, { x: sx + scallopW * 0.5, y: 5.06, w: scallopW * 0.5, h: 0.10, flipV: true, line: { color: "334155", width: 1.8 } });
    if (i > 0) {
      p2.addShape(pres.ShapeType.ellipse, { x: sx - 0.05, y: 5.00, w: 0.10, h: 0.12, fill: { type: "none" }, line: { color: "334155", width: 1.5 } });
    }
  }
  const hangGroups = [
    { startX: rStart + 0.24, fills: ["B91C1C", "3B6EA5", "15803D"] },
    { startX: rStart + 1.50, fills: ["B91C1C", "FFFFFF", "FFFFFF"] },
    { startX: rStart + 2.75, fills: ["FFFFFF", "FFFFFF", "FFFFFF"] },
  ];
  const hangKinds = ["square", "circle", "triangle"];
  hangGroups.forEach((hg) => {
    hangKinds.forEach((k, idx) => {
      const hx = hg.startX + idx * 0.34;
      p2.addShape(pres.ShapeType.line, { x: hx + 0.14, y: 5.14, w: 0, h: 0.66, line: { color: "334155", width: 1.5 } });
      kit.drawGeo(p2, pres, k, hx, 5.80, 0.28, 0.28, hg.fills[idx]);
    });
  });

  kit.addHLine(p2, pres, L, g2.cx, 6.72, g2.cw);

  // #6 Help the ant to get home. (Authentic solvable maze!)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 6.92, g2.cw, 6, "Help the ant to get home.", { isChallenge: isAdv });
  kit.addCard(p2, pres, L, tx, 7.34, g2.rightEdge - tx, 2.70);
  // p6_ant_maze.png: 756 x 274 -> w = 6.32, h = 2.29
  p2.addImage({
    path: path.join(ASSETS, "p6_ant_maze.png"),
    x: tx + 0.14, y: 7.55, w: 6.32, h: 2.29,
  });

  p2.addNotes(
    "#4 Answer key: Left box = Insects (plus baby chick -> circle the CHICK in red). Right box = Trees (plus pink flower -> circle the FLOWER in red).\n" +
    "#5 Answer key: Repeat the pattern: red square, blue circle, green triangle along all scallops.\n" +
    "#6 Answer key: Trace the continuous yellow path from the ant on the right to the ant house on the left hill."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #7 Circles Pattern
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.04, g3.cw, 7, "Continue the pattern and color the circles:");
  kit.addCard(p3, pres, L, tx, 1.50, g3.rightEdge - tx, 2.58);
  const d7 = 0.62;
  const gap7 = 0.17;
  const sx7 = tx + 0.24;
  // Row 1: halves [blue-L, green-R, blue-L, green-R, empty x 4]
  const row1H = [
    ["00A2E8", null], [null, "15803D"], ["00A2E8", null], [null, "15803D"],
    [null, null], [null, null], [null, null], [null, null],
  ];
  row1H.forEach(([lf, rf], i) => {
    drawHalfCircle(p3, pres, sx7 + i * (d7 + gap7), 1.98, d7, lf, rf);
  });
  // Row 2: thirds [yellow-TL, blue-B, yellow-TL, blue-B, empty x 4]
  const row2T = [
    ["FACC15", null], [null, "00A2E8"], ["FACC15", null], [null, "00A2E8"],
    [null, null], [null, null], [null, null], [null, null],
  ];
  row2T.forEach(([tl, bot], i) => {
    drawThirdCircle(p3, pres, sx7 + i * (d7 + gap7), 2.98, d7, tl, bot);
  });

  p3.addNotes(
    "#7 Answer key:\n" +
    "  Row 1 (halves): alternate left-half blue, right-half green, left-half blue, right-half green.\n" +
    "  Row 2 (thirds): alternate top-left third yellow, bottom third blue, top-left third yellow, bottom third blue."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER, 45° Hatching)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW, 45° Hatching): HW #1 (Orig #8) + HW #2 (Orig #9)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  // HW #1 (Orig #8): Find identical pictures and match them:
  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.00, g5.cw, 1, "Find identical pictures and match them:");
  kit.addCard(p5, pres, L, tx, 1.44, g5.rightEdge - tx, 3.04);
  // p8_gnomes.png: 601 x 266 -> w = 6.08, h = 2.69
  p5.addImage({ path: path.join(ASSETS, "p8_gnomes.png"), x: tx + 0.26, y: 1.62, w: 6.08, h: 2.69 });

  kit.addHLine(p5, pres, L, g5.cx, 4.74, g5.cw);

  // HW #2 (Orig #9): Paint circles above the line blue, triangles below the line yellow:
  tx = kit.addPrompt(p5, pres, L, g5.cx, 4.94, g5.cw, 2, "Paint the circles above the line in blue, and the triangles below the line in yellow:", { h: 0.44, fontSize: 11.2 });
  kit.addCard(p5, pres, L, tx, 5.48, g5.rightEdge - tx, 4.44);
  // Red dividing line at y = 7.72
  p5.addShape(pres.ShapeType.line, { x: tx + 0.28, y: 7.72, w: 6.04, h: 0, line: { color: "DC2626", width: 1.6 } });
  // Above line: hexagon, square, rect, circle(L), triangle, circle(R), oval
  kit.drawGeo(p5, pres, "hexagon",  tx + 0.68, 5.76, 0.92, 0.78, "FFFFFF");
  kit.drawGeo(p5, pres, "square",   tx + 2.02, 6.18, 0.80, 0.80, "FFFFFF");
  kit.drawGeo(p5, pres, "rect",     tx + 3.60, 5.68, 1.50, 0.76, "FFFFFF");
  kit.drawGeo(p5, pres, "circle",   tx + 0.60, 6.82, 0.82, 0.74, "FFFFFF");
  kit.drawGeo(p5, pres, "triangle", tx + 2.52, 6.52, 1.18, 1.04, "FFFFFF");
  kit.drawGeo(p5, pres, "circle",   tx + 3.92, 6.56, 0.86, 0.78, "FFFFFF");
  kit.drawGeo(p5, pres, "oval",     tx + 4.92, 7.04, 1.24, 0.56, "FFFFFF");
  // Below line: hexagon, circle(L), rot-rect, square, triangle(L), triangle(R), circle(R)
  kit.drawGeo(p5, pres, "hexagon",  tx + 0.52, 7.90, 0.90, 0.78, "FFFFFF");
  kit.drawGeo(p5, pres, "circle",   tx + 1.58, 8.20, 0.86, 0.76, "FFFFFF");
  p5.addShape(pres.ShapeType.rect, {
    x: tx + 2.74, y: 8.16, w: 1.56, h: 0.68, rotate: 32,
    fill: { color: "FFFFFF" }, line: { color: "1F2937", width: 1.15 },
  });
  kit.drawGeo(p5, pres, "square",   tx + 4.86, 7.96, 0.80, 0.78, "FFFFFF");
  kit.drawGeo(p5, pres, "triangle", tx + 0.44, 8.80, 1.12, 0.96, "FFFFFF");
  kit.drawGeo(p5, pres, "triangle", tx + 2.18, 8.76, 1.12, 0.96, "FFFFFF");
  kit.drawGeo(p5, pres, "circle",   tx + 4.62, 8.94, 0.92, 0.80, "FFFFFF");

  p5.addNotes(
    "Original #8 (HW #1) Answer key: Compare hat colors/stripes, tassel color, and mouth expression carefully to connect the identical picture pair (top-left and bottom-right both have red-white striped hat, yellow tassel, and worried mouth!).\n" +
    "Original #9 (HW #2) Answer key: Color ONLY the 2 circles/round shapes above the red line in BLUE (do not color the flat oval). Color ONLY the 2 triangles below the red line in YELLOW."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW, 45° Hatching): HW #3 (Orig #10) + HW #4 (Orig #11)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  // HW #3 (Orig #10): Shelf + Table spatial box coloring
  tx = kit.addPrompt(p6, pres, L, g6.cx, 1.00, g6.cw, 3, "Color the box on top of the table red, the box under the table blue, and the box below the books green.", { h: 0.42 });
  kit.addCard(p6, pres, L, tx, 1.54, g6.rightEdge - tx, 3.66);
  // p10_shelf_table.png: 402 x 331 -> w = 4.02, h = 3.31
  p6.addImage({ path: path.join(ASSETS, "p10_shelf_table.png"), x: tx + 1.29, y: 1.72, w: 4.02, h: 3.31 });

  kit.addHLine(p6, pres, L, g6.cx, 5.44, g6.cw);

  // HW #4 (Orig #11): Does the whole change if you swap parts?
  tx = kit.addPrompt(p6, pres, L, g6.cx, 5.66, g6.cw, 4, "Does the whole change if you swap parts?", { isChallenge: isAdv });
  kit.addCard(p6, pres, L, tx, 6.10, g6.rightEdge - tx, 3.80);

  const drawEqRow = (ry, leftShapes, rightShapes, emptyAll = false) => {
    kit.addCard(p6, pres, L, tx + 0.30, ry, 1.76, 0.72, { border: "38BDF8" });
    p6.addText("+", { x: tx + 2.06, y: ry, w: 0.36, h: 0.72, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addCard(p6, pres, L, tx + 2.42, ry, 1.76, 0.72, { border: "38BDF8" });
    p6.addText("=", { x: tx + 4.18, y: ry, w: 0.36, h: 0.72, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addCard(p6, pres, L, tx + 4.54, ry, 1.76, 0.72, { border: "38BDF8", dash: true });
    if (!emptyAll) {
      leftShapes.forEach((sh) => kit.drawGeo(p6, pres, sh.k, tx + 0.30 + sh.x, ry + 0.18, sh.w || 0.36, sh.h || 0.36, sh.f));
      rightShapes.forEach((sh) => kit.drawGeo(p6, pres, sh.k, tx + 2.42 + sh.x, ry + 0.18, sh.w || 0.36, sh.h || 0.36, sh.f));
    }
  };

  drawEqRow(6.30,
    [{ k: "star", x: 0.34, f: "B45309", w: 0.38, h: 0.38 }, { k: "trapezoid", x: 0.96, f: "15803D", w: 0.46, h: 0.36 }],
    [{ k: "star", x: 0.70, f: "B45309", w: 0.38, h: 0.38 }]
  );
  drawEqRow(7.16, [], [], true);
  drawEqRow(8.16,
    [{ k: "triangle", x: 0.16, f: "FACC15" }, { k: "triangle", x: 0.68, f: "FACC15" }, { k: "square", x: 1.20, f: "B91C1C" }],
    [{ k: "triangle", x: 0.38, f: "FACC15" }, { k: "circle", x: 1.00, f: "3B6EA5" }]
  );
  drawEqRow(9.02, [], [], true);

  p6.addNotes(
    "Original #10 (HW #3) Answer key: Box on top of the round table (next to apple) = RED; box under the round table = BLUE; box on the bottom shelf below the books (next to radio) = GREEN.\n" +
    "Original #11 (HW #4) Answer key: No, swapping the parts does NOT change the whole!\n" +
    "  Pair 1: [star, trapezoid] + [star] = [star, trapezoid, star]. Swapped: [star] + [star, trapezoid] = [star, trapezoid, star].\n" +
    "  Pair 2: [yellow tri, yellow tri, red sq] + [yellow tri, blue circ] = all 5 shapes. Swapped gives the exact same 5 shapes!"
  );

  const filename = `RMT_BYOM_Kindergarten_Lesson5_Addition_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, filename);
  await kit.saveClean(pres, outPath);
  console.log(`Built K-L5 ${levelKey}:`, outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

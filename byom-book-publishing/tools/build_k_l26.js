/**
 * Builds Kindergarten Lesson 26: Measurement of Length - Longer and Shorter. (Regular + Advanced)
 * Source: Kindergarten_Lesson 26_Measurement of length_longer and shorter.pptx (#1-#10)
 *   Classwork (Pages 1-4): #1-#7
 *   Homework  (Pages 5-7): Divider + HW #1-#3 (original #8-#10)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A26 = path.join(ASSETS, "l26");
const A12 = path.join(ASSETS, "l12");

const LESSON_NUM = 26;
const LESSON_TITLE = "Measurement of Length: Longer and Shorter";
const CM = 1 / 2.54; // Exact physical inches per centimeter on printed US Letter!

function drawTiltedExactSegment(slide, pres, cx, cy, lengthCm, angleDeg) {
  // Draw an exact-length segment centered at (cx, cy) rotated by angleDeg, with perpendicular end ticks
  const L = lengthCm * CM;
  const rad = (angleDeg * Math.PI) / 180;
  const dx = Math.cos(rad) * L;
  const dy = Math.sin(rad) * L;
  const x1 = cx - dx / 2, y1 = cy - dy / 2;
  const x2 = cx + dx / 2, y2 = cy + dy / 2;

  const minX = Math.min(x1, x2), minY = Math.min(y1, y2);
  const w = Math.abs(dx), h = Math.abs(dy);
  // Vector line goes top-left -> bottom-right unless flipV/flipH is set
  const flipV = (x1 < x2 && y1 > y2) || (x1 > x2 && y1 < y2);
  slide.addShape(pres.ShapeType.line, {
    x: minX, y: minY, w, h, flipV,
    line: { color: "1E293B", width: 1.8 },
  });
  // Perpendicular end ticks (0.16 in long)
  const tL = 0.08;
  const px = -Math.sin(rad) * tL, py = Math.cos(rad) * tL;
  for (const [ex, ey] of [[x1, y1], [x2, y2]]) {
    const tx1 = ex - px, ty1 = ey - py, tx2 = ex + px, ty2 = ey + py;
    const tFlipV = (tx1 < tx2 && ty1 > ty2) || (tx1 > tx2 && ty1 < ty2);
    slide.addShape(pres.ShapeType.line, {
      x: Math.min(tx1, tx2), y: Math.min(ty1, ty2),
      w: Math.abs(tx2 - tx1), h: Math.abs(ty2 - ty1), flipV: tFlipV,
      line: { color: "1E293B", width: 1.6 },
    });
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
  // PAGE 1 (RECTO - CW): Opener + #1, #2
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1, "Compare the bars by length using the symbols <, =, or >:");
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.34, cardW, 2.66);

  const pairs = [
    { cW: 1.46, kW: 1.46 }, // C = K
    { cW: 1.86, kW: 1.24 }, // C > K
    { cW: 1.24, kW: 1.86 }, // C < K
  ];
  pairs.forEach((pr, i) => {
    const bx = tx + 0.22 + i * 2.12;
    p1.addShape(pres.ShapeType.rect, { x: bx, y: 2.62, w: pr.cW, h: 0.36, fill: { color: "0284C7" }, line: { color: "1E293B", width: 1.2 } });
    p1.addText("C", { x: bx, y: 2.62, w: pr.cW, h: 0.36, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0, isTextBox: true });
    p1.addShape(pres.ShapeType.rect, { x: bx, y: 3.24, w: pr.kW, h: 0.36, fill: { color: "EF4444" }, line: { color: "1E293B", width: 1.2 } });
    p1.addText("K", { x: bx, y: 3.24, w: pr.kW, h: 0.36, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0, isTextBox: true });
    // C [ ] K
    p1.addText("C", { x: bx + 0.16, y: 4.02, w: 0.36, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p1, pres, L, bx + 0.58, 4.02, 0.44, "");
    p1.addText("K", { x: bx + 1.08, y: 4.02, w: 0.36, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  });

  kit.addHLine(p1, pres, L, g1.cx, 5.26, g1.cw);

  // #2 Measure exact printed lengths with a cm ruler: 6 cm, 4 cm, 5 cm!
  tx = kit.addPrompt(p1, pres, L, g1.cx, 5.44, g1.cw, 2, "Measure the length of each line segment with a centimeter ruler:");
  kit.addCard(p1, pres, L, tx, 5.90, cardW, 3.88);

  drawTiltedExactSegment(p1, pres, tx + 1.28, 7.26, 6.0, -30);
  drawTiltedExactSegment(p1, pres, tx + 3.44, 7.26, 4.0,  34);
  drawTiltedExactSegment(p1, pres, tx + 5.40, 7.26, 5.0,  22);

  for (const lx of [tx + 0.78, tx + 2.94, tx + 4.92]) {
    kit.addSignBox(p1, pres, L, lx, 8.86, 0.44, "");
    p1.addText("cm", { x: lx + 0.50, y: 8.86, w: 0.52, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 14.5, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  }

  p1.addNotes(
    "Lesson 26 Objectives: Compare lengths with <, =, >, measure segments and polygon sides in exact centimeters, compare path lengths by counting footsteps, match equal ribbons, complete 6-bead strings, and solve a color-by-sum juggling clown.\n\n" +
    "#1 Answer key: C = K; C > K; C < K.\n" +
    "#2 Answer key (exact physical printed lengths on US Letter): Left = 6 cm, Middle = 4 cm, Right = 5 cm."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 3,
    "Compare the path length between the birch and the fir tree, between the fir tree and the oak, and between the oak and the birch."
  );
  kit.addCard(p2, pres, L, tx, 1.58, cardW, 4.44);
  kit.addImageFit(p2, path.join(A26, "p3_winter_forest.png"), tx + 0.16, 1.72, cardW - 0.32, 3.60);

  // Quick answer boxes at bottom of card for counting footprints cleanly
  const paths = ["Birch to Fir:", "Fir to Oak:", "Oak to Birch:"];
  paths.forEach((lbl, i) => {
    const px = tx + 0.24 + i * 2.12;
    p2.addText(lbl, { x: px, y: 5.44, w: 1.24, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 11.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p2, pres, L, px + 1.32, 5.44, 0.40, "");
  });

  kit.addHLine(p2, pres, L, g2.cx, 6.26, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 6.44, g2.cw, 4, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 6.90, cardW, 2.50);
  kit.addImageFit(p2, path.join(A26, "p4_pattern_grid.png"), tx + 0.14, 7.36, cardW - 0.28, 1.56);

  p2.addNotes(
    "#3 Answer key (counting snow footprints): Birch to Fir = 5 steps; Fir to Oak = 4 steps (shortest); Oak to Birch = 9 steps (longest). Notice 5 + 4 = 9.\n" +
    "#4 Pattern: Color the chimney houses green with red square windows and yellow moon circles on the blue grid, then continue the pattern."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5, #6
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 5, "Color the ribbons of the same length with the same color:");
  kit.addCard(p3, pres, L, tx, 1.44, cardW, 4.10);
  kit.addImageFit(p3, path.join(A26, "p5_ribbons.png"), tx + 0.18, 1.66, cardW - 0.36, 3.66);

  kit.addHLine(p3, pres, L, g3.cx, 5.82, g3.cw);

  // #6 Measure exact 5.0 cm segment split at 2.0 cm + 3.0 cm!
  tx = kit.addPrompt(p3, pres, L, g3.cx, 6.00, g3.cw, 6,
    "Measure the line segment and its parts with a centimeter ruler. Fill in the empty squares:",
    { isChallenge: isAdv }
  );
  kit.addCard(p3, pres, L, tx, 6.56, cardW, 3.24);

  const segX = tx + 0.56, segY = 8.18;
  const segW = 5 * CM;   // EXACT 5.00 cm!
  const splitW = 2 * CM; // EXACT 2.00 cm + 3.00 cm!
  p3.addShape(pres.ShapeType.line, { x: segX, y: segY, w: segW, h: 0, line: { color: "1E293B", width: 1.8 } });
  for (const sx of [segX, segX + splitW, segX + segW]) {
    p3.addShape(pres.ShapeType.line, { x: sx, y: segY - 0.10, w: 0, h: 0.20, line: { color: "1E293B", width: 1.6 } });
  }
  p3.addShape(pres.ShapeType.arc, { x: segX, y: segY - 0.26, w: segW, h: 0.52, angleRange: [180, 360], line: { color: "475569", width: 1.1 } });

  kit.addSignBox(p3, pres, L, segX + segW / 2 - 0.42, segY - 0.78, 0.40, "");
  p3.addText("cm", { x: segX + segW / 2 + 0.04, y: segY - 0.78, w: 0.50, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });

  kit.addSignBox(p3, pres, L, segX - 0.04, segY + 0.24, 0.40, "");
  p3.addText("cm", { x: segX + 0.40, y: segY + 0.24, w: 0.46, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p3, pres, L, segX + splitW + 0.22, segY + 0.24, 0.40, "");
  p3.addText("cm", { x: segX + splitW + 0.66, y: segY + 0.24, w: 0.46, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });

  const cmEqs6 = ["2 cm + 3 cm =", "3 cm + 2 cm =", "5 cm − 2 cm =", "5 cm − 3 cm ="];
  cmEqs6.forEach((eq, i) => {
    const ey = 6.86 + i * 0.66;
    p3.addText(eq, { x: tx + 3.26, y: ey, w: 2.02, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 14.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p3, pres, L, tx + 5.36, ey, 0.42, "");
    p3.addText("cm", { x: tx + 5.84, y: ey, w: 0.56, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  });

  p3.addNotes(
    "#5 Answer key (matching ribbon pairs, top=1 to bottom=8): Pair A = ribbons 1 & 4 (longest); Pair B = ribbons 3 & 6 (medium-long); Pair C = ribbons 2 & 8 (medium-short); Pair D = ribbons 5 & 7 (shortest).\n" +
    "#6 Answer key: Exact printed segment = 5 cm (parts 2 cm and 3 cm). Equations: 2+3=5 cm, 3+2=5 cm, 5-2=3 cm, 5-3=2 cm."
  );

  // =========================================================
  // PAGE 4 (VERSO - CW): #7 Measure exact whole-cm polygon sides!
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "classwork");

  tx = kit.addPrompt(p4, pres, L, g4.cx, 0.98, g4.cw, 7, "Measure the sides of the following shapes with a centimeter ruler:");
  kit.addCard(p4, pres, L, tx, 1.44, cardW, 8.26);

  // Shape 1 (Top-left): EXACT 3-4-5 cm right triangle! (base = 4 cm, vertical right leg = 3 cm, hypotenuse = 5 cm!)
  const tX = tx + 0.72, tY = 2.08;
  const tW = 4 * CM; // 1.5748 in (4.0 cm)
  const tH = 3 * CM; // 1.1811 in (3.0 cm)
  p4.addShape(pres.ShapeType.rtTriangle, {
    x: tX, y: tY, w: tW, h: tH, flipH: true,
    fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.6 },
  });
  // Hypotenuse label (5 cm) centered cleanly near hypotenuse midpoint
  kit.addSignBox(p4, pres, L, tX + 0.04, tY + 0.06, 0.40, "");
  p4.addText("cm", { x: tX + 0.48, y: tY + 0.06, w: 0.44, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  // Right vertical leg label (3 cm)
  kit.addSignBox(p4, pres, L, tX + tW + 0.16, tY + tH / 2 - 0.20, 0.40, "");
  p4.addText("cm", { x: tX + tW + 0.60, y: tY + tH / 2 - 0.20, w: 0.44, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  // Bottom leg label (4 cm)
  kit.addSignBox(p4, pres, L, tX + tW / 2 - 0.42, tY + tH + 0.16, 0.40, "");
  p4.addText("cm", { x: tX + tW / 2 + 0.02, y: tY + tH + 0.16, w: 0.44, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });

  // Shape 2 (Right): EXACT 4 cm x 6 cm vertical rectangle!
  const vW = 4 * CM; // 1.5748 in
  const vH = 6 * CM; // 2.3622 in
  const vX = tx + 4.02, vY = 2.48;
  p4.addShape(pres.ShapeType.rect, { x: vX, y: vY, w: vW, h: vH, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.6 } });
  // Top, Bottom, Left, Right labels
  kit.addSignBox(p4, pres, L, vX + vW / 2 - 0.42, vY - 0.52, 0.40, "");
  p4.addText("cm", { x: vX + vW / 2 + 0.02, y: vY - 0.52, w: 0.44, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, vX + vW / 2 - 0.42, vY + vH + 0.14, 0.40, "");
  p4.addText("cm", { x: vX + vW / 2 + 0.02, y: vY + vH + 0.14, w: 0.44, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, vX - 0.94, vY + vH / 2 - 0.20, 0.40, "");
  p4.addText("cm", { x: vX - 0.50, y: vY + vH / 2 - 0.20, w: 0.44, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, vX + vW + 0.10, vY + vH / 2 - 0.20, 0.40, "");
  p4.addText("cm", { x: vX + vW + 0.54, y: vY + vH / 2 - 0.20, w: 0.44, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });

  // Shape 3 (Bottom-left/center): EXACT 5 cm x 3 cm horizontal rectangle!
  const hW = 5 * CM; // 1.9685 in
  const hH = 3 * CM; // 1.1811 in
  const hX = tx + 1.48, hY = 6.90;
  p4.addShape(pres.ShapeType.rect, { x: hX, y: hY, w: hW, h: hH, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.6 } });
  kit.addSignBox(p4, pres, L, hX + hW / 2 - 0.42, hY - 0.52, 0.40, "");
  p4.addText("cm", { x: hX + hW / 2 + 0.02, y: hY - 0.52, w: 0.44, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, hX + hW / 2 - 0.42, hY + hH + 0.14, 0.40, "");
  p4.addText("cm", { x: hX + hW / 2 + 0.02, y: hY + hH + 0.14, w: 0.44, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, hX - 0.94, hY + hH / 2 - 0.20, 0.40, "");
  p4.addText("cm", { x: hX - 0.50, y: hY + hH / 2 - 0.20, w: 0.44, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, hX + hW + 0.12, hY + hH / 2 - 0.20, 0.40, "");
  p4.addText("cm", { x: hX + hW + 0.56, y: hY + hH / 2 - 0.20, w: 0.44, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });

  p4.addNotes(
    "#7 Answer key (exact physical printed centimeter lengths on US Letter): Right triangle = 3 cm, 4 cm, 5 cm; Vertical rectangle = 4 cm x 6 cm; Horizontal rectangle = 5 cm x 3 cm. Point out that opposite sides of every rectangle have equal length."
  );

  // =========================================================
  // PAGE 5 (RECTO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 5);

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #1 (orig #8), HW #2 (orig #9)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 1, "Draw circles on each string so the total number of circles is 6:");
  kit.addCard(p6, pres, L, tx, 1.44, cardW, 4.44);

  const bStrs = [
    { img: "p8_str_1_5.png", x: tx + 0.18, y: 1.70, a: "1", b: "5" },
    { img: "p8_str_2.png",   x: tx + 2.34, y: 1.70, a: "2", b: ""  },
    { img: "p8_str_3.png",   x: tx + 4.50, y: 1.70, a: "3", b: ""  },
    { img: "p8_str_4.png",   x: tx + 0.18, y: 3.84, a: "4", b: ""  },
    { img: "p8_str_5.png",   x: tx + 2.34, y: 3.84, a: "",  b: ""  },
  ];
  for (const bs of bStrs) {
    kit.addImageFit(p6, path.join(A26, bs.img), bs.x, bs.y, 1.94, 0.72);
    const ey = bs.y + 0.88;
    if (bs.a) {
      p6.addText(bs.a, { x: bs.x + 0.36, y: ey, w: 0.40, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    } else {
      kit.addSignBox(p6, pres, L, bs.x + 0.36, ey, 0.42, "");
    }
    p6.addText("+", { x: bs.x + 0.80, y: ey, w: 0.28, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    if (bs.b) {
      p6.addText(bs.b, { x: bs.x + 1.12, y: ey, w: 0.40, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    } else {
      kit.addSignBox(p6, pres, L, bs.x + 1.12, ey, 0.42, "");
    }
  }
  kit.addImageFit(p6, path.join(A12, "p4_caterpillar.png"), tx + 4.74, 3.84, 1.56, 1.48);

  kit.addHLine(p6, pres, L, g6.cx, 6.16, g6.cw);

  tx = kit.addPrompt(p6, pres, L, g6.cx, 6.34, g6.cw, 2, "Continue the pattern:");
  kit.addCard(p6, pres, L, tx, 6.80, cardW, 2.50);
  kit.addImageFit(p6, path.join(A26, "p9_pattern_grid.png"), tx + 0.14, 7.26, cardW - 0.28, 1.56);

  p6.addNotes(
    "Homework #1 (orig #8) Answer key: 1+5 (example), 2+4 (draw 4 blue circles), 3+3 (draw 3 blue circles), 4+2 (draw 2 blue circles), 5+1 (draw 1 blue circle).\n" +
    "Homework #2 (orig #9): Repeat two blue diagonal strokes and one yellow dot across the top row, and continue the red sawtooth-and-step line along the bottom row."
  );

  // =========================================================
  // PAGE 7 (RECTO - HW): HW #3 (orig #10) Juggling Clown Coloring Page!
  // =========================================================
  const p7 = pres.addSlide({ masterName });
  const g7 = kit.addPageChrome(p7, pres, L, LESSON_NUM, LESSON_TITLE, 7, "homework");

  tx = kit.addPrompt(p7, pres, L, g7.cx, 0.98, g7.cw, 3, "Calculate and color the picture using the color key:", { isChallenge: isAdv });
  kit.addCard(p7, pres, L, tx, 1.44, cardW, 8.28);

  kit.addImageFit(p7, path.join(A26, "p10_clown_coloring.png"), tx + 0.08, 1.54, cardW - 0.16, 6.12);
  kit.addHLine(p7, pres, L, tx + 0.24, 7.76, cardW - 0.48);

  const clownKey = [
    ["1", "EF4444", "Red"],
    ["2", "FDE047", "Yellow"],
    ["3", "EC4899", "Pink"],
    ["4", "16A34A", "Green"],
    ["5", "F59E0B", "Orange"],
    ["6", "0284C7", "Blue"],
  ];
  clownKey.forEach(([num, hex, name], i) => {
    const kx = tx + 0.26 + i * 1.04;
    p7.addShape(pres.ShapeType.roundRect, { x: kx, y: 7.98, w: 0.88, h: 0.56, rectRadius: 0.08, fill: { color: hex }, line: { color: "1E293B", width: 1.2 } });
    p7.addText(name, { x: kx, y: 8.58, w: 0.88, h: 0.28, fontFace: kit.BODY_FONT, fontSize: 9.5, bold: true, color: L.muted, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p7, pres, L, kx + 0.20, 8.92, 0.48, num);
  });

  p7.addNotes(
    "Homework #3 (orig #10) Color key: 1=Red, 2=Yellow, 3=Pink, 4=Green, 5=Orange, 6=Blue. Evaluate every addition and subtraction expression (values 1 to 6) to color the juggling clown and circus ring."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson26_Measurement_of_Length_Longer_and_Shorter_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, "Lessons 21-30");
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

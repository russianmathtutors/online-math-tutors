/**
 * Builds Kindergarten Lesson 7: Subtraction (Regular + Advanced)
 * Source: Kindergarten_Lesson 7_Subtraction.pptx (10 problems, #1-#10)
 *   Classwork (Pages 1-3): #1-#7
 *   Homework  (Pages 4-5): Divider + HW #1-#3 (original #8-#10)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets", "l7");
const LESSON_NUM = 7;
const LESSON_TITLE = "Subtraction";

function drawEqRow(slide, pres, L, x, y, boxSpecs, op1, op2) {
  const bw = 1.88;
  const ops = [op1, op2];
  let cx = x;
  for (let i = 0; i < 3; i++) {
    kit.addCard(slide, pres, L, cx, y, bw, 0.72, { border: "94A3B8" });
    (boxSpecs[i] || []).forEach((sh) => {
      kit.drawGeo(slide, pres, sh.k, cx + sh.x, y + (0.72 - (sh.h || 0.34)) / 2, sh.w || 0.34, sh.h || 0.34, sh.f);
    });
    cx += bw;
    if (i < 2) {
      slide.addText(ops[i], {
        x: cx, y, w: 0.34, h: 0.72,
        fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading,
        align: "center", valign: "middle", margin: 0, isTextBox: true,
      });
      cx += 0.34;
    }
  }
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 7: Subtraction`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 7`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2, #3
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 Draw the balls that will remain. What do you notice? (Clean vector boxes + crisp single balls!)
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1, "Draw the balls that will remain. What do you notice?");
  kit.addCard(p1, pres, L, tx, 2.28, g1.rightEdge - tx, 2.52);
  const redBall = path.join(ASSETS, "p1_ball_red.png");
  const blueBall = path.join(ASSETS, "p1_ball_blue.png");

  // Row 1: [2 red + 3 blue] - [3 blue] = [ ]
  kit.addCard(p1, pres, L, tx + 0.34, 2.44, 1.62, 1.00, { border: "94A3B8" });
  kit.addImageFit(p1, redBall,  tx + 0.44, 2.50, 0.46, 0.46);
  kit.addImageFit(p1, redBall,  tx + 1.02, 2.90, 0.46, 0.46);
  kit.addImageFit(p1, blueBall, tx + 1.06, 2.54, 0.28, 0.28);
  kit.addImageFit(p1, blueBall, tx + 1.50, 2.70, 0.28, 0.28);
  kit.addImageFit(p1, blueBall, tx + 0.56, 3.06, 0.28, 0.28);
  p1.addText("−", { x: tx + 2.02, y: 2.44, w: 0.34, h: 1.00, fontFace: kit.BODY_FONT, fontSize: 22, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p1, pres, L, tx + 2.42, 2.44, 1.62, 1.00, { border: "94A3B8" });
  kit.addImageFit(p1, blueBall, tx + 2.66, 2.58, 0.30, 0.30);
  kit.addImageFit(p1, blueBall, tx + 3.44, 2.66, 0.30, 0.30);
  kit.addImageFit(p1, blueBall, tx + 3.02, 3.00, 0.30, 0.30);
  p1.addText("=", { x: tx + 4.10, y: 2.44, w: 0.34, h: 1.00, fontFace: kit.BODY_FONT, fontSize: 22, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p1, pres, L, tx + 4.50, 2.44, 1.76, 1.00, { border: "94A3B8", dash: true });

  // Row 2: [2 red + 3 blue] - [2 red] = [ ]
  kit.addCard(p1, pres, L, tx + 0.34, 3.64, 1.62, 1.00, { border: "94A3B8" });
  kit.addImageFit(p1, redBall,  tx + 0.44, 3.70, 0.46, 0.46);
  kit.addImageFit(p1, redBall,  tx + 1.02, 4.10, 0.46, 0.46);
  kit.addImageFit(p1, blueBall, tx + 1.06, 3.74, 0.28, 0.28);
  kit.addImageFit(p1, blueBall, tx + 1.50, 3.90, 0.28, 0.28);
  kit.addImageFit(p1, blueBall, tx + 0.56, 4.26, 0.28, 0.28);
  p1.addText("−", { x: tx + 2.02, y: 3.64, w: 0.34, h: 1.00, fontFace: kit.BODY_FONT, fontSize: 22, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p1, pres, L, tx + 2.42, 3.64, 1.62, 1.00, { border: "94A3B8" });
  kit.addImageFit(p1, redBall,  tx + 2.60, 3.76, 0.48, 0.48);
  kit.addImageFit(p1, redBall,  tx + 3.30, 4.02, 0.48, 0.48);
  p1.addText("=", { x: tx + 4.10, y: 3.64, w: 0.34, h: 1.00, fontFace: kit.BODY_FONT, fontSize: 22, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p1, pres, L, tx + 4.50, 3.64, 1.76, 1.00, { border: "94A3B8", dash: true });

  kit.addHLine(p1, pres, L, g1.cx, 5.02, g1.cw);

  // #2 Draw a chain of shapes so that only one property changes: shape, color, or size.
  tx = kit.addPrompt(p1, pres, L, g1.cx, 5.20, g1.cw, 2, "Draw a chain of shapes so that only one property changes: shape, color, or size.", { h: 0.40 });
  kit.addCard(p1, pres, L, tx, 5.70, g1.rightEdge - tx, 1.18);
  kit.drawGeo(p1, pres, "circle", tx + 0.62, 5.95, 0.68, 0.68, "0070C0");
  p1.addShape(pres.ShapeType.line, { x: tx + 1.54, y: 6.29, w: 0.54, h: 0, line: { color: "334155", width: 1.4, endArrowType: "triangle" } });
  kit.drawGeo(p1, pres, "circle", tx + 2.30, 5.95, 0.68, 0.68, "FFC83D");
  p1.addShape(pres.ShapeType.line, { x: tx + 3.22, y: 6.29, w: 0.54, h: 0, line: { color: "334155", width: 1.4, endArrowType: "triangle" } });
  p1.addShape(pres.ShapeType.line, { x: tx + 4.90, y: 6.29, w: 0.54, h: 0, line: { color: "334155", width: 1.4, endArrowType: "triangle" } });

  kit.addHLine(p1, pres, L, g1.cx, 7.12, g1.cw);

  // #3 Find familiar shapes in the drawings and color them.
  tx = kit.addPrompt(p1, pres, L, g1.cx, 7.30, g1.cw, 3, "Find familiar shapes in the drawings and color them.");
  kit.addCard(p1, pres, L, tx, 7.70, g1.rightEdge - tx, 0.52, { fill: L.zoneBg });
  p1.addText("Color key:", { x: tx + 0.20, y: 7.70, w: 1.05, h: 0.52, fontFace: kit.HEAD_FONT, fontSize: 9.8, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  [
    { k: "oval",      w: 0.48, h: 0.28, f: "B45309" },
    { k: "square",    w: 0.30, h: 0.30, f: "FACC15" },
    { k: "triangle",  w: 0.36, h: 0.32, f: "15803D" },
    { k: "circle",    w: 0.32, h: 0.32, f: "0070C0" },
    { k: "trapezoid", w: 0.46, h: 0.28, f: "B91C1C" },
  ].forEach((sh, i) => {
    const cxK = tx + 1.80 + i * 0.96;
    kit.drawGeo(p1, pres, sh.k, cxK - sh.w / 2, 7.96 - sh.h / 2, sh.w, sh.h, sh.f);
  });
  kit.addCard(p1, pres, L, tx, 8.32, g1.rightEdge - tx, 1.72);
  kit.addImageFit(p1, path.join(ASSETS, "p3_lineart.png"), tx + 0.14, 8.40, 6.32, 1.56);

  p1.addNotes(
    "Lesson 7 Objective (Subtraction): Introduce subtraction as removing one part from a whole and noticing that Whole - Part 1 = Part 2, and Whole - Part 2 = Part 1.\n\n" +
    "#1 Answer key:\n  Row 1: 2 big red balls remain.\n  Row 2: 3 small blue balls remain.\n" +
    "#2 Answer key: Example chain (1 change each step): big blue circle -> big yellow circle (color) -> big yellow square (shape) -> small yellow square (size).\n" +
    "#3 Answer key: Ovals = brown; squares = yellow; triangles = green; circles = blue; trapezoids = red."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #4, #5, #6
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // #4 Subtract first and second small box from the larger one (100% vector!)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.00, g2.cw, 4, "Subtract the first and then the second small box from the larger one. What do you notice?", { h: 0.40 });
  kit.addCard(p2, pres, L, tx, 1.50, g2.rightEdge - tx, 3.44);
  const bx4 = tx + 0.14;
  drawEqRow(p2, pres, L, bx4, 1.66, [
    [{ k: "triangle", x: 0.24, f: "FACC15" }, { k: "triangle", x: 0.76, f: "FACC15" }, { k: "circle", x: 1.28, f: "B91C1C" }],
    [{ k: "triangle", x: 0.48, f: "FACC15" }, { k: "triangle", x: 1.04, f: "FACC15" }],
    [],
  ], "−", "=");
  // Subtle rounded highlight + arrow matching original L7 #4 (shows removing the grouped part!)
  p2.addShape(pres.ShapeType.roundRect, { x: bx4 + 0.16, y: 1.76, w: 1.02, h: 0.52, rectRadius: 0.24, fill: { type: "none" }, line: { color: "0284C7", width: 1.1 } });
  p2.addShape(pres.ShapeType.arc, { x: bx4 + 0.68, y: 1.56, w: 1.58, h: 0.34, angleRange: [190, 350], line: { color: "334155", width: 1.0, endArrowType: "triangle" } });
  drawEqRow(p2, pres, L, bx4, 2.48, [
    [{ k: "triangle", x: 0.24, f: "FACC15" }, { k: "triangle", x: 0.76, f: "FACC15" }, { k: "circle", x: 1.28, f: "B91C1C" }],
    [{ k: "circle", x: 0.77, f: "B91C1C" }],
    [],
  ], "−", "=");
  p2.addShape(pres.ShapeType.ellipse, { x: bx4 + 1.19, y: 2.58, w: 0.52, h: 0.52, fill: { type: "none" }, line: { color: "0284C7", width: 1.1 } });
  p2.addShape(pres.ShapeType.arc, { x: bx4 + 1.44, y: 2.38, w: 0.84, h: 0.32, angleRange: [190, 350], line: { color: "334155", width: 1.0, endArrowType: "triangle" } });
  drawEqRow(p2, pres, L, bx4, 3.30, [
    [{ k: "circle", x: 0.14, f: "B91C1C" }, { k: "circle", x: 0.58, f: "B91C1C" }, { k: "square", x: 1.02, f: "0070C0" }, { k: "square", x: 1.44, f: "0070C0" }],
    [{ k: "square", x: 0.50, f: "0070C0" }, { k: "square", x: 1.04, f: "0070C0" }],
    [],
  ], "−", "=");
  drawEqRow(p2, pres, L, bx4, 4.12, [
    [{ k: "circle", x: 0.14, f: "B91C1C" }, { k: "circle", x: 0.58, f: "B91C1C" }, { k: "square", x: 1.02, f: "0070C0" }, { k: "square", x: 1.44, f: "0070C0" }],
    [{ k: "circle", x: 0.50, f: "B91C1C" }, { k: "circle", x: 1.04, f: "B91C1C" }],
    [],
  ], "−", "=");

  kit.addHLine(p2, pres, L, g2.cx, 5.16, g2.cw);

  // #5 Finish drawing the following pictures. Color hidden triangles, circles, and squares.
  tx = kit.addPrompt(p2, pres, L, g2.cx, 5.36, g2.cw, 5, "Finish drawing the following pictures. Color hidden triangles, circles, and squares.", { h: 0.40 });
  kit.addCard(p2, pres, L, tx, 5.86, g2.rightEdge - tx, 1.94);
  // p5_half_draw.png: 585 x 195 -> w = 5.10, h = 1.70
  kit.addImageFit(p2, path.join(ASSETS, "p5_half_draw.png"), tx + 0.26, 5.96, 6.08, 1.74);

  kit.addHLine(p2, pres, L, g2.cx, 7.98, g2.cw);

  // #6 Continue the pattern (3 x 16 grid!)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 8.16, g2.cw, 6, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 8.58, g2.rightEdge - tx, 1.44);
  const gx6 = tx + 0.16;
  const gy6 = 8.76;
  const cw6 = 6.28 / 16;
  const ch6 = 0.36;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 16; c++) {
      p2.addShape(pres.ShapeType.rect, {
        x: gx6 + c * cw6, y: gy6 + r * ch6, w: cw6, h: ch6,
        fill: { color: "FFFFFF" }, line: { color: "334155", width: 0.75 },
      });
    }
  }
  [0, 1, 3, 4, 6, 7].forEach((c) => {
    p2.addShape(pres.ShapeType.line, { x: gx6 + c * cw6, y: gy6, w: cw6, h: ch6, flipV: true, line: { color: "0070C0", width: 1.5 } });
  });
  [2, 5, 8].forEach((c) => {
    p2.addShape(pres.ShapeType.ellipse, { x: gx6 + c * cw6 + cw6 / 2 - 0.05, y: gy6 + ch6 / 2 - 0.05, w: 0.10, h: 0.10, fill: { color: "B91C1C" }, line: { type: "none" } });
  });
  const invTris = [[0, "C00000"], [3, "FFCA28"], [6, "C00000"], [9, "4A90D9"]];
  invTris.forEach(([col, fill]) => {
    p2.addShape(pres.ShapeType.triangle, {
      x: gx6 + col * cw6, y: gy6 + 2 * ch6, w: cw6 * 2, h: ch6, flipV: true,
      fill: { color: fill }, line: { color: "1E3A8A", width: 1.1 },
    });
  });

  p2.addNotes(
    "#4 Answer key: Pair 1 = [1 red circle], [2 yellow triangles]. Pair 2 = [2 red circles], [2 blue squares]. Taking away one part leaves the other part!\n" +
    "#5 Answer key: Complete the missing right half of the sun and cuckoo clock, and color hidden triangles, circles, and squares.\n" +
    "#6 Answer key: Row 1 repeats [/, /, red dot]. Row 3 repeats wide inverted triangles alternating red, yellow, red, blue (with 1 blank column between)."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #7 Mittens Left/Right
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");
  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.04, g3.cw, 7, "Show which mittens should be worn on the right hand and which on the left.", { isChallenge: isAdv });
  kit.addCard(p3, pres, L, tx, 1.54, g3.rightEdge - tx, 3.60);
  kit.addImageFit(p3, path.join(ASSETS, "p7_mittens.png"), tx + 0.14, 1.84, 6.32, 3.00);
  p3.addNotes(
    "#7 Answer key (palms facing us, thumbs point outward!):\n" +
    "  LEFT hand (left palm, thumb on left): slot 1 (blue diamond), slot 3 (pink striped), slot 5 (green flower).\n" +
    "  RIGHT hand (right palm, thumb on right): slot 2 (green flower), slot 4 (blue diamond - shown with starter arrow), slot 6 (pink striped)."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER, 45° Hatching)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW, 45° Hatching): HW #1 (#8), HW #2 (#9), HW #3 (#10)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  // HW #1 (Orig #8): Find the animals in the middle and circle them in red.
  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.00, g5.cw, 1, "Find the animals in the middle and circle them in red.");
  kit.addCard(p5, pres, L, tx, 1.44, 2.50, 0.96);
  kit.addImageFit(p5, path.join(ASSETS, "p8_row1.png"), tx + 0.10, 1.52, 2.30, 0.80);
  kit.addCard(p5, pres, L, tx + 2.68, 1.44, 3.92, 0.96);
  kit.addImageFit(p5, path.join(ASSETS, "p8_row2.png"), tx + 2.80, 1.52, 3.68, 0.80);
  kit.addCard(p5, pres, L, tx, 2.54, 6.60, 1.04);
  kit.addImageFit(p5, path.join(ASSETS, "p8_row3.png"), tx + 0.14, 2.60, 6.32, 0.92);

  kit.addHLine(p5, pres, L, g5.cx, 3.74, g5.cw);

  // HW #2 (Orig #9): Subtract. What do you notice?
  tx = kit.addPrompt(p5, pres, L, g5.cx, 3.94, g5.cw, 2, "Subtract. What do you notice?");
  kit.addCard(p5, pres, L, tx, 4.38, g5.rightEdge - tx, 3.44);
  const bx9 = tx + 0.14;
  // Row 1: [flag, pineapple, flower] - [flower, pineapple] = [ ]
  drawEqRow(p5, pres, L, bx9, 4.54, [[], [], []], "−", "=");
  kit.addImageFit(p5, path.join(ASSETS, "p9_icons_3.png"), bx9 + 0.12, 4.62, 1.64, 0.56);
  kit.addImageFit(p5, path.join(ASSETS, "p9_icons_2.png"), bx9 + 2.34, 4.62, 1.64, 0.56);
  // Row 2: [flag, pineapple, flower] - [flag] = [ ]
  drawEqRow(p5, pres, L, bx9, 5.36, [[], [], []], "−", "=");
  kit.addImageFit(p5, path.join(ASSETS, "p9_icons_3.png"), bx9 + 0.12, 5.44, 1.64, 0.56);
  kit.addImageFit(p5, path.join(ASSETS, "p9_icon_flag.png"), bx9 + 2.34, 5.46, 1.64, 0.52);
  // Row 3: [yellow sq, blue tri, red tri, green circ] - [yellow sq, green circ] = [ ]
  drawEqRow(p5, pres, L, bx9, 6.18, [
    [{ k: "square", x: 0.14, f: "FACC15" }, { k: "triangle", x: 0.58, f: "0070C0" }, { k: "triangle", x: 1.02, f: "B91C1C" }, { k: "circle", x: 1.44, f: "15803D" }],
    [{ k: "square", x: 0.46, f: "FACC15" }, { k: "circle", x: 1.08, f: "15803D" }],
    [],
  ], "−", "=");
  // Row 4: [yellow sq, blue tri, red tri, green circ] - [blue tri, red tri] = [ ]
  drawEqRow(p5, pres, L, bx9, 7.00, [
    [{ k: "square", x: 0.14, f: "FACC15" }, { k: "triangle", x: 0.58, f: "0070C0" }, { k: "triangle", x: 1.02, f: "B91C1C" }, { k: "circle", x: 1.44, f: "15803D" }],
    [{ k: "triangle", x: 0.46, f: "0070C0" }, { k: "triangle", x: 1.08, f: "B91C1C" }],
    [],
  ], "−", "=");

  kit.addHLine(p5, pres, L, g5.cx, 8.06, g5.cw);

  // HW #3 (Orig #10): Between shapes
  tx = kit.addPrompt(p5, pres, L, g5.cx, 8.26, g5.cw, 3, "Which shape is between the red triangle and the blue circle? What is the shape's color between the pink square and the brown triangle? Where is the blue circle?", { h: 0.44, fontSize: 10.6 });
  kit.addCard(p5, pres, L, tx, 8.80, g5.rightEdge - tx, 1.24);
  const sh10 = [
    { k: "square",    f: "EC4899" },
    { k: "triangle",  f: "B91C1C" },
    { k: "triangle",  f: "92400E" },
    { k: "circle",    f: "0EA5E9" },
    { k: "trapezoid", f: "16A34A" },
  ];
  sh10.forEach((sh, i) => {
    kit.drawGeo(p5, pres, sh.k, tx + 0.50 + i * 1.24, 9.08, sh.k === "trapezoid" ? 0.78 : 0.68, 0.68, sh.f);
  });

  p5.addNotes(
    "Original #8 (HW #1) Answer key: Top-left box = COW; Top-right box = DOG; Bottom box = CHICKEN / HEN.\n" +
    "Original #9 (HW #2) Answer key:\n  Row 1: [red flag]. Row 2: [pineapple, pink flower].\n  Row 3: [blue triangle, red triangle]. Row 4: [yellow square, green circle].\n" +
    "Original #10 (HW #3) Answer key: Between red triangle and blue circle = BROWN TRIANGLE; color between pink square and brown triangle = RED; the blue circle is between the brown triangle and the green trapezoid (4th from left)."
  );

  const filename = `RMT_BYOM_Kindergarten_Lesson7_Subtraction_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, filename);
  await kit.saveClean(pres, outPath);
  console.log(`Built K-L7 ${levelKey}:`, outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

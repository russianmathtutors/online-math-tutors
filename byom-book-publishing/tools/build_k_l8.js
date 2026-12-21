/**
 * Builds Kindergarten Lesson 8: Digit and Number 1. One and Many. (Regular + Advanced)
 * Source: Kindergarten_Lesson 8_Digit and Number  1, one and many.pptx (11 problems, #1-#11)
 *   Classwork (Pages 1-3): #1-#7
 *   Homework  (Pages 4-6): Divider + HW #1-#4 (original #8-#11)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets", "l8");
const LESSON_NUM = 8;
const LESSON_TITLE = "Digit and Number 1. One and Many.";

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
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 8: Digit and Number 1`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 8`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2, #3
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 What should you put in an empty box? Draw it.
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1, "What should you put in an empty box? Draw it.");
  kit.addCard(p1, pres, L, tx, 2.28, g1.rightEdge - tx, 1.84);
  drawEqRow(p1, pres, L, tx + 0.14, 2.42, [
    [{ k: "triangle", x: 0.14, f: "FACC15" }, { k: "square", x: 0.58, f: "FACC15" }, { k: "circle", x: 1.02, f: "FACC15" }, { k: "square", x: 1.44, f: "15803D" }],
    [{ k: "square", x: 0.48, f: "FACC15" }, { k: "square", x: 1.04, f: "15803D" }],
    [],
  ], "−", "=");
  drawEqRow(p1, pres, L, tx + 0.14, 3.26, [
    [{ k: "square", x: 0.24, f: "0070C0" }, { k: "circle", x: 0.76, f: "B91C1C" }, { k: "circle", x: 1.28, f: "B91C1C" }],
    [{ k: "triangle", x: 0.77, f: "FACC15" }],
    [],
  ], "+", "=");

  kit.addHLine(p1, pres, L, g1.cx, 4.34, g1.cw);

  // #2 Color one mushroom brown and all other mushrooms yellow.
  tx = kit.addPrompt(p1, pres, L, g1.cx, 4.54, g1.cw, 2, "Color one mushroom brown and all other mushrooms yellow.");
  kit.addCard(p1, pres, L, tx, 4.96, g1.rightEdge - tx, 2.38);
  // p2_stump.png: 452 x 202 -> w = 4.68, h = 2.09
  p1.addImage({ path: path.join(ASSETS, "p2_stump.png"), x: tx + 0.96, y: 5.10, w: 4.68, h: 2.09 });

  kit.addHLine(p1, pres, L, g1.cx, 7.56, g1.cw);

  // #3 Which object doesn't belong? Is there any other solution? How many solutions are there?
  tx = kit.addPrompt(p1, pres, L, g1.cx, 7.76, g1.cw, 3, "Which object doesn't belong? Is there any other solution? How many solutions are there?", { h: 0.42, isChallenge: isAdv });
  kit.addCard(p1, pres, L, tx, 8.28, g1.rightEdge - tx, 1.70);
  // Exact 4 shapes: BIG yellow triangle, SMALL yellow circle, SMALL yellow triangle, SMALL red triangle!
  kit.drawGeo(p1, pres, "triangle", tx + 0.86, 8.54, 1.12, 1.12, "FACC15");
  kit.drawGeo(p1, pres, "circle",   tx + 2.48, 8.84, 0.56, 0.56, "FACC15");
  kit.drawGeo(p1, pres, "triangle", tx + 3.66, 8.84, 0.56, 0.56, "FACC15");
  kit.drawGeo(p1, pres, "triangle", tx + 4.84, 8.84, 0.56, 0.56, "B91C1C");

  p1.addNotes(
    "Lesson 8 Objective (Digit and Number 1, One and Many): Introduce digit 1, contrast one vs many, and practice multi-attribute classification.\n\n" +
    "#1 Answer key: Row 1 = [yellow triangle, yellow circle]. Row 2 = [blue square, 2 red circles, yellow triangle].\n" +
    "#2 Answer key: Color any ONE mushroom brown, and ALL remaining mushrooms yellow (1 brown + many yellow).\n" +
    "#3 Answer key: 3 solutions!\n  - By SIZE: big yellow triangle (only large shape).\n  - By SHAPE: small yellow circle (only circle; others are triangles).\n  - By COLOR: small red triangle (only red shape; others are yellow)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #4, #5
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // #4 Arrange flowers in different ways. (3 pairs of vases + rabbit holding 2 flowers!)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.00, g2.cw, 4, "Arrange the 2 flowers in the vases in different ways.");
  kit.addCard(p2, pres, L, tx, 1.46, g2.rightEdge - tx, 2.38);
  // 3 identical pairs of vases spaced cleanly across left/center + rabbit holding 2 flowers on right
  const vpW = 1.38;
  const vpH = 0.85;
  const vpGap = 0.24;
  const vpX0 = tx + 0.16;
  for (let i = 0; i < 3; i++) {
    const vx = vpX0 + i * (vpW + vpGap);
    p2.addImage({ path: path.join(ASSETS, "p4_vase_pair.png"), x: vx, y: 2.34, w: vpW, h: vpH });
    p2.addText(`Way ${i + 1}`, {
      x: vx, y: 3.28, w: vpW, h: 0.28,
      fontFace: kit.BODY_FONT, fontSize: 9.5, color: L.muted, align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  }
  p2.addImage({ path: path.join(ASSETS, "p4_rabbit_flowers.png"), x: tx + 4.98, y: 1.62, w: 1.38, h: 2.02 });

  kit.addHLine(p2, pres, L, g2.cx, 4.10, g2.cw);

  // #5 Put the right shapes into the boxes. Come up with some new addition examples...
  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.30, g2.cw, 5, "Put the right shapes into the boxes. Come up with some new addition examples with the new shapes. Don't use the same shapes over and over again.", { h: 0.44 });
  kit.addCard(p2, pres, L, tx, 4.86, g2.rightEdge - tx, 3.68);
  drawEqRow(p2, pres, L, tx + 0.14, 5.04, [
    [{ k: "square", x: 0.48, f: "0070C0" }, { k: "square", x: 1.04, f: "0070C0" }],
    [{ k: "circle", x: 0.28, f: "B91C1C" }, { k: "circle", x: 0.77, f: "B91C1C" }, { k: "circle", x: 1.26, f: "FACC15" }],
    [],
  ], "+", "=");
  drawEqRow(p2, pres, L, tx + 0.14, 5.88, [[], [], []], "+", "=");
  drawEqRow(p2, pres, L, tx + 0.14, 6.72, [[], [], []], "+", "=");
  drawEqRow(p2, pres, L, tx + 0.14, 7.56, [[], [], []], "+", "=");

  p2.addNotes(
    "#4 Answer key (3 ways to arrange 2 flowers between 2 vases): Way 1 = 2 left, 0 right; Way 2 = 1 left, 1 right; Way 3 = 0 left, 2 right.\n" +
    "#5 Answer key: Row 1 whole = [2 blue squares, 2 red circles, 1 yellow circle] (5 shapes total). Rows 2-4: student creates 3 new addition examples using different shapes/colors."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #6 Grouping + #7 Checkerboard Pattern
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  // #6 How are shapes grouped? Arrange these shapes in boxes. Is there any other way to arrange these shapes?
  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.00, g3.cw, 6, "How are shapes grouped? Arrange these shapes in boxes. Is there any other way to arrange these shapes?", { h: 0.42, isChallenge: isAdv });
  kit.addCard(p3, pres, L, tx, 1.54, g3.rightEdge - tx, 2.74);
  // Left grouped-shapes loops ([2 red sq] and [blue sq, blue circ])
  p3.addShape(pres.ShapeType.ellipse, { x: tx + 0.24, y: 1.84, w: 1.38, h: 1.98, fill: { color: "FFFFFF" }, line: { color: "92400E", width: 1.2 } });
  kit.drawGeo(p3, pres, "square", tx + 0.48, 2.26, 0.36, 0.36, "B91C1C");
  kit.drawGeo(p3, pres, "square", tx + 0.94, 2.86, 0.36, 0.36, "B91C1C");
  p3.addShape(pres.ShapeType.ellipse, { x: tx + 1.76, y: 1.84, w: 1.26, h: 1.98, fill: { color: "FFFFFF" }, line: { color: "92400E", width: 1.2 } });
  kit.drawGeo(p3, pres, "square", tx + 2.30, 2.22, 0.36, 0.36, "0070C0");
  kit.drawGeo(p3, pres, "circle", tx + 1.98, 2.88, 0.38, 0.38, "0070C0");
  // Right clean editable boxes to arrange them by COLOR & by SHAPE
  p3.addText("By color:", { x: tx + 3.22, y: 1.76, w: 1.20, h: 0.24, fontFace: kit.HEAD_FONT, fontSize: 9.2, bold: true, color: L.muted, margin: 0, isTextBox: true });
  kit.addCard(p3, pres, L, tx + 3.22, 2.02, 0.92, 0.68, { border: "94A3B8" });
  p3.addText("+", { x: tx + 4.14, y: 2.02, w: 0.26, h: 0.68, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p3, pres, L, tx + 4.40, 2.02, 0.92, 0.68, { border: "94A3B8" });
  p3.addText("=", { x: tx + 5.32, y: 2.02, w: 0.26, h: 0.68, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p3, pres, L, tx + 5.58, 2.02, 0.88, 0.68, { border: "94A3B8", dash: true });

  p3.addText("By shape:", { x: tx + 3.22, y: 2.92, w: 1.20, h: 0.24, fontFace: kit.HEAD_FONT, fontSize: 9.2, bold: true, color: L.muted, margin: 0, isTextBox: true });
  kit.addCard(p3, pres, L, tx + 3.22, 3.18, 0.92, 0.68, { border: "94A3B8" });
  p3.addText("+", { x: tx + 4.14, y: 3.18, w: 0.26, h: 0.68, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p3, pres, L, tx + 4.40, 3.18, 0.92, 0.68, { border: "94A3B8" });
  p3.addText("=", { x: tx + 5.32, y: 3.18, w: 0.26, h: 0.68, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p3, pres, L, tx + 5.58, 3.18, 0.88, 0.68, { border: "94A3B8", dash: true });

  kit.addHLine(p3, pres, L, g3.cx, 4.56, g3.cw);

  // #7 Continue the pattern: (3 x 16 checkerboard w/ blue tiles + colored/empty dots!)
  tx = kit.addPrompt(p3, pres, L, g3.cx, 4.78, g3.cw, 7, "Continue the pattern:");
  kit.addCard(p3, pres, L, tx, 5.22, g3.rightEdge - tx, 1.84);
  const gx7 = tx + 0.16;
  const gy7 = 5.56;
  const cw7 = 6.28 / 16;
  const ch7 = 0.39;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 16; c++) {
      const isBlue = (c < 5 && (r + c) % 2 === 0) || (r === 1 && c === 5);
      p3.addShape(pres.ShapeType.rect, {
        x: gx7 + c * cw7, y: gy7 + r * ch7, w: cw7, h: ch7,
        fill: { color: isBlue ? "0070C0" : "FFFFFF" }, line: { color: "1F2937", width: 0.75 },
      });
    }
  }
  const dots7 = [
    [0, 1, "FACC15"], [0, 3, "FFFFFF"],
    [1, 0, "B91C1C"], [1, 2, "B91C1C"], [1, 4, "FFFFFF"],
    [2, 1, "FACC15"], [2, 3, "FFFFFF"],
  ];
  dots7.forEach(([r, c, fill]) => {
    const dr = 0.065;
    p3.addShape(pres.ShapeType.ellipse, {
      x: gx7 + c * cw7 + cw7 / 2 - dr, y: gy7 + r * ch7 + ch7 / 2 - dr, w: dr * 2, h: dr * 2,
      fill: { color: fill }, line: { color: "1F2937", width: 1.0 },
    });
  });

  p3.addNotes(
    "#6 Answer key: Currently grouped by COLOR: [2 red squares] + [blue square, blue circle] = 4 shapes. Another way is by SHAPE: [3 squares (2 red, 1 blue)] + [1 blue circle] = 4 shapes!\n" +
    "#7 Answer key: Continue checkerboard blue tiles; white tiles hold yellow dots in rows 0 & 2 and red dots in row 1."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER, 45° Hatching)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW, 45° Hatching): HW #1 (#8) + HW #2 (#9)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  // HW #1 (Orig #8): Clowns collars coloring
  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.00, g5.cw, 1,
    "What is the difference between these clowns? Paint the collar of the middle clown green. Paint the collar of the clown on the right side blue and paint the collar of the clown on the left yellow.",
    { h: 0.44, fontSize: 10.8 }
  );
  kit.addCard(p5, pres, L, tx, 1.56, g5.rightEdge - tx, 2.86);
  // p8_clowns.png: 477 x 215 -> w = 5.66, h = 2.55
  p5.addImage({ path: path.join(ASSETS, "p8_clowns.png"), x: tx + 0.47, y: 1.72, w: 5.66, h: 2.55 });

  kit.addHLine(p5, pres, L, g5.cx, 4.68, g5.cw);

  // HW #2 (Orig #9): Draw the last shape (inward square spiral!)
  tx = kit.addPrompt(p5, pres, L, g5.cx, 4.90, g5.cw, 2, "Draw the last shape:", { isChallenge: isAdv });
  kit.addCard(p5, pres, L, tx, 5.34, g5.rightEdge - tx, 2.18);
  const bw9 = 1.56;
  const bh9 = 1.66;
  for (let i = 0; i < 4; i++) {
    p5.addShape(pres.ShapeType.rect, {
      x: tx + 0.18 + i * bw9, y: 5.60, w: bw9, h: bh9,
      fill: { color: "FFFFFF" }, line: { color: "CBD5E1", width: 0.9 },
    });
  }
  const drawSpiral = (ox, oy, segs) => {
    const col = "111827";
    const w = 2.0;
    const L9 = (x, y, dx, dy) => p5.addShape(pres.ShapeType.line, { x, y, w: dx, h: dy, line: { color: col, width: w } });
    // Seg 1: top horiz right
    if (segs >= 1) L9(ox + 0.28, oy + 0.24, 1.00, 0);
    // Seg 2: right vert down
    if (segs >= 2) L9(ox + 1.28, oy + 0.24, 0, 1.18);
    // Seg 3: bottom horiz left
    if (segs >= 3) L9(ox + 0.28, oy + 1.42, 1.00, 0);
    // Seg 4: left vert up (shorter)
    if (segs >= 4) L9(ox + 0.28, oy + 0.48, 0, 0.94);
    // Seg 5: inner top horiz right
    if (segs >= 5) L9(ox + 0.28, oy + 0.48, 0.76, 0);
    // Seg 6: inner right vert down
    if (segs >= 6) L9(ox + 1.04, oy + 0.48, 0, 0.70);
  };
  drawSpiral(tx + 0.18, 5.60, 2);
  drawSpiral(tx + 0.18 + bw9, 5.60, 4);
  drawSpiral(tx + 0.18 + 2 * bw9, 5.60, 6);
  p5.addText("?", { x: tx + 0.18 + 3 * bw9, y: 5.60, w: bw9, h: bh9, fontFace: kit.HEAD_FONT, fontSize: 28, bold: true, color: L.muted, align: "center", valign: "middle", margin: 0, isTextBox: true });

  p5.addNotes(
    "Original #8 (HW #1) Answer key: Note differences in hats, balloons, suit colors, and buttons. Collar colors: LEFT clown = YELLOW; MIDDLE clown = GREEN; RIGHT clown = BLUE.\n" +
    "Original #9 (HW #2) Answer key: Each step adds 2 more inward spiral segments (2 -> 4 -> 6 -> 8). Add the bottom inner horizontal segment going left and the inner vertical segment going up."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW, 45° Hatching): HW #3 (#10) + HW #4 (#11)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  // HW #3 (Orig #10): Color the digit one and finish drawing the hedgehog's needles.
  tx = kit.addPrompt(p6, pres, L, g6.cx, 1.00, g6.cw, 3, "Color the digit one and finish drawing the hedgehog's needles.");
  kit.addCard(p6, pres, L, tx, 1.46, g6.rightEdge - tx, 3.16);
  // p10_hedgehog_1.png: 582 x 281 -> w = 5.76, h = 2.78
  p6.addImage({ path: path.join(ASSETS, "p10_hedgehog_1.png"), x: tx + 0.42, y: 1.65, w: 5.76, h: 2.78 });

  kit.addHLine(p6, pres, L, g6.cx, 4.92, g6.cw);

  // HW #4 (Orig #11): Continue the pattern: (3 x 16 grid!)
  tx = kit.addPrompt(p6, pres, L, g6.cx, 5.14, g6.cw, 4, "Continue the pattern:");
  kit.addCard(p6, pres, L, tx, 5.58, g6.rightEdge - tx, 1.84);
  const gx11 = tx + 0.16;
  const gy11 = 5.90;
  const cw11 = 6.28 / 16;
  const ch11 = 0.40;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 16; c++) {
      p6.addShape(pres.ShapeType.rect, {
        x: gx11 + c * cw11, y: gy11 + r * ch11, w: cw11, h: ch11,
        fill: { color: "FFFFFF" }, line: { color: "334155", width: 0.75 },
      });
    }
  }
  [0, 1, 2, 4, 5, 6].forEach((c) => {
    p6.addShape(pres.ShapeType.line, { x: gx11 + c * cw11, y: gy11, w: cw11, h: ch11, flipV: true, line: { color: "0070C0", width: 1.5 } });
  });
  p6.addShape(pres.ShapeType.ellipse, { x: gx11 + 3 * cw11 + cw11 / 2 - 0.05, y: gy11 + ch11 / 2 - 0.05, w: 0.10, h: 0.10, fill: { color: "B91C1C" }, line: { type: "none" } });
  [0, 2, 4, 6].forEach((c) => {
    kit.drawGeo(p6, pres, "circle", gx11 + c * cw11 + 0.03, gy11 + 2 * ch11 + 0.04, cw11 - 0.06, ch11 - 0.08, "FFCA28");
  });
  [1, 5].forEach((c) => {
    kit.drawGeo(p6, pres, "triangle", gx11 + c * cw11 + 0.03, gy11 + 2 * ch11 + 0.04, cw11 - 0.06, ch11 - 0.08, "C00000");
  });

  p6.addNotes(
    "Original #10 (HW #3) Answer key: Color the large digit 1 and trace all small dotted 1s that form the hedgehog's needles.\n" +
    "Original #11 (HW #4) Answer key: Row 1 repeats [/, /, /, red dot]. Row 3 repeats [yellow circle, red triangle, yellow circle, blank]."
  );

  const filename = `RMT_BYOM_Kindergarten_Lesson8_Digit_and_Number_1_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, filename);
  await kit.saveClean(pres, outPath);
  console.log(`Built K-L8 ${levelKey}:`, outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

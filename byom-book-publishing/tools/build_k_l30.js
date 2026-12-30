/**
 * Builds Kindergarten Lesson 30: Heavier and Lighter - Measurement and Comparison of Weight. (Regular + Advanced)
 * Source: Kindergarten_Lesson 30_Heavier and lighter_measurement and comparision of weight.pptx (#1-#9)
 *   Classwork (Pages 1-3): #1-#6
 *   Homework  (Pages 4-6): Divider + HW #1-#3 (original #7-#9)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A30 = path.join(ASSETS, "l30");
const A29 = path.join(ASSETS, "l29");
const A23 = path.join(ASSETS, "l23");
const A18 = path.join(ASSETS, "l18");
const A15 = path.join(ASSETS, "l15");
const A14 = path.join(ASSETS, "l14");
const A11 = path.join(ASSETS, "l11");
const A10 = path.join(ASSETS, "l10");
const A5  = path.join(ASSETS, "l5");
const A4  = path.join(ASSETS, "l4");

const LESSON_NUM = 30;
const LESSON_TITLE = "Heavier and Lighter: Measurement and Comparison of Weight";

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

  // Generous breathing room below 2-line Lesson 30 opener title + objects sitting FLUSH on pans!
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 2.16, g1.cw, 1,
    "How many apples balance the hedgehog? How many nuts balance the squirrel? Which of them is heavier?",
    { isChallenge: isAdv }
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.72, cardW, 4.02);

  const pScale = path.join(A29, "scale_level.png");
  const pHedge = path.join(A10, "p6_1_hedgehog.png");
  const pAcorn = path.join(A30, "acorn.png");
  const pApple = path.join(A30, "apple_red.png");

  // Scale pan surface sits at scaleY + 0.371 (scale 460x174 at h=1.04, pan line is at 62/174 = 35.63% -> +0.371")
  // Top-left scale: Hedgehog = 1 red apple (flush on pan at y = 3.83!)
  kit.addImageFit(p1, pScale, tx + 0.24, 3.46, 2.86, 1.04);
  kit.addImageFit(p1, pHedge, tx + 0.44, 3.13, 0.94, 0.72, "center", "bottom");
  kit.addImageFit(p1, pApple, tx + 2.12, 3.21, 0.60, 0.64, "center", "bottom");

  // Top-right scale: Squirrel = 3 acorns (flush on pan at y = 3.83!)
  kit.addImageFit(p1, pScale, tx + 3.46, 3.46, 2.86, 1.04);
  kit.addImageFit(p1, path.join(A30, "squirrel.png"), tx + 3.74, 3.05, 0.86, 0.80, "center", "bottom");
  for (let i = 0; i < 3; i++) kit.addImageFit(p1, pAcorn, tx + 5.14 + i * 0.34, 3.49, 0.32, 0.36, "center", "bottom");

  // Bottom-right scale: Hedgehog = EXACT 6 acorns (3-2-1 pyramid matching original L30 Slide 2!)
  kit.addImageFit(p1, pScale, tx + 3.02, 5.46, 2.86, 1.04);
  kit.addImageFit(p1, pHedge, tx + 3.22, 5.13, 0.94, 0.72, "center", "bottom");
  for (let i = 0; i < 3; i++) kit.addImageFit(p1, pAcorn, tx + 4.70 + i * 0.34, 5.49, 0.32, 0.36, "center", "bottom");
  kit.addImageFit(p1, pAcorn, tx + 4.86, 5.19, 0.32, 0.36, "center", "bottom");
  kit.addImageFit(p1, pAcorn, tx + 5.20, 5.19, 0.32, 0.36, "center", "bottom");
  kit.addImageFit(p1, pAcorn, tx + 5.03, 4.89, 0.32, 0.36, "center", "bottom");

  // Bottom-left visual comparison clue: 1 transparent red apple vs 3 acorns
  kit.addCard(p1, pres, L, tx + 0.28, 5.04, 2.38, 1.24, { border: "CBD5E1", fill: "F8FAFC", radius: 0.12 });
  kit.addImageFit(p1, pApple, tx + 0.44, 5.30, 0.64, 0.72);
  for (let i = 0; i < 3; i++) kit.addImageFit(p1, pAcorn, tx + 1.32 + i * 0.38, 5.48, 0.34, 0.40);

  kit.addHLine(p1, pres, L, g1.cx, 6.96, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 7.12, g1.cw, 2, "Draw a picture that matches the problem:");
  kit.addCard(p1, pres, L, tx, 7.56, cardW, 2.36, { border: "3B82F6", radius: 0.14 });
  p1.addShape(pres.ShapeType.roundRect, { x: tx + 0.12, y: 7.68, w: 1.06, h: 0.46, rectRadius: 0.08, fill: { color: "FEF2F2" }, line: { color: "3B82F6", width: 1.1 } });
  p1.addText("3 + 4", { x: tx + 0.12, y: 7.68, w: 1.06, h: 0.46, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: "DC2626", align: "center", valign: "middle", margin: 0, isTextBox: true });

  p1.addNotes(
    "Lesson 30 Objectives: Understand why a common unit is needed to compare weights, recognize different types of weight scales, introduce the kilogram (1 kg, 2 kg, 5 kg weights), solve missing-part shape equations, and practice visual-spatial overlap.\n\n" +
    "#1 Answer key: Hedgehog balances 1 apple; squirrel balances 3 acorns. From those two scales alone we CANNOT tell who is heavier because apples and acorns have different weights! The 3rd scale measures the hedgehog in acorns (6 acorns), proving the hedgehog (6 acorns) is heavier than the squirrel (3 acorns).\n" +
    "#2 Creative drawing: Students draw any two groups of 3 and 4 objects (e.g., 3 apples + 4 pears = 7 fruits)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 Find Weight Scales, #4 Pattern
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 3, "What kinds of weight scales are shown below? Find and circle all weight scales in red:");
  kit.addCard(p2, pres, L, tx, 1.46, cardW, 4.54);

  // 8 measuring & storage tools arranged cleanly in 2 rows of 4 (4 scales mixed with 4 non-scales!)
  const tools8 = [
    ["tool_ruler.png",       0, 0],
    ["scale_hanging_pan.png", 1, 0],
    ["scale_spring.png",     2, 0],
    ["scale_dial.png",       3, 0],
    ["tool_bucket.png",      0, 1],
    ["tool_barrel.png",      1, 1],
    ["tool_tape.png",        2, 1],
    ["scale_table.png",      3, 1],
  ];
  for (const [img, col, row] of tools8) {
    kit.addImageFit(p2, path.join(A30, img), tx + 0.24 + col * 1.56, 1.74 + row * 2.08, 1.40, 1.78);
  }

  kit.addHLine(p2, pres, L, g2.cx, 6.26, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 6.44, g2.cw, 4, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 6.90, cardW, 2.50);
  kit.addImageFit(p2, path.join(A30, "p4_pattern_grid.png"), tx + 0.14, 7.36, cardW - 0.28, 1.56);

  p2.addNotes(
    "#3 Answer key (circle these 4 weight scales in red): Hanging pan balance scale, hanging spring scale, countertop dial grocery scale, and tabletop two-pan balance scale. (Non-scales: wooden ruler, measuring bucket, barrel, and tape measure.)\n" +
    "#4 Pattern: Alternate (yellow sun + green house) and (blue moon + yellow house), all with red roofs."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5 Missing Shapes, #6 Symbol Coding Grid
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 5, "Draw the missing shapes. How do you find the whole? How do you find a part?", { isChallenge: isAdv });
  kit.addCard(p3, pres, L, tx, 1.56, cardW, 3.80);

  const drawShapeBox = (slide, x, y, w, h, shapes, dash = false) => {
    kit.addCard(slide, pres, L, x, y, w, h, { border: "3B82F6", radius: 0.12, dash });
    if (!shapes.length) return;
    const sz = 0.34, sp = 0.06;
    const totalW = shapes.length * sz + (shapes.length - 1) * sp;
    let sx = x + (w - totalW) / 2;
    const sy = y + (h - sz) / 2;
    for (const [k, c] of shapes) {
      kit.drawGeo(slide, pres, k, sx, sy, sz, sz, c);
      sx += sz + sp;
    }
  };

  const rows5 = [
    {
      y: 1.82, op: "+",
      L: [], lw: 1.44, ld: true,
      M: [["triangle","EF4444"],["square","0284C7"],["square","0284C7"]], mw: 1.54, md: false,
      R: [["circle","FDE047"],["circle","FDE047"],["triangle","EF4444"],["square","0284C7"],["square","0284C7"]], rw: 2.34, rd: false,
    },
    {
      y: 3.04, op: "−",
      L: [["circle","16A34A"],["circle","16A34A"],["triangle","FDE047"],["triangle","FDE047"],["triangle","FDE047"],["square","EF4444"]], lw: 2.58, ld: false,
      M: [], mw: 0.88, md: true,
      R: [["circle","16A34A"],["circle","16A34A"],["triangle","FDE047"],["triangle","FDE047"],["triangle","FDE047"]], rw: 2.18, rd: false,
    },
    {
      y: 4.26, op: "−",
      L: [], lw: 2.34, ld: true,
      M: [["circle","EF4444"],["triangle","0284C7"]], mw: 1.24, md: false,
      R: [["square","16A34A"],["square","16A34A"],["square","EF4444"]], rw: 1.64, rd: false,
    },
  ];
  for (const r5 of rows5) {
    const lx = tx + 0.16;
    const opX = lx + r5.lw + 0.04;
    const mx = opX + 0.34;
    const eqX = mx + r5.mw + 0.04;
    const rx = eqX + 0.34;
    drawShapeBox(p3, lx, r5.y, r5.lw, 0.78, r5.L, r5.ld);
    p3.addText(r5.op, { x: opX, y: r5.y, w: 0.30, h: 0.78, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    drawShapeBox(p3, mx, r5.y, r5.mw, 0.78, r5.M, r5.md);
    p3.addText("=", { x: eqX, y: r5.y, w: 0.30, h: 0.78, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    drawShapeBox(p3, rx, r5.y, r5.rw, 0.78, r5.R, r5.rd);
  }

  kit.addHLine(p3, pres, L, g3.cx, 5.62, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 5.80, g3.cw, 6, "Draw the matching symbols inside each shape, as shown in the key:");
  kit.addCard(p3, pres, L, tx, 6.26, cardW, 3.24);
  kit.addImageFit(p3, path.join(A30, "p6_symbol_grid.png"), tx + 0.16, 6.62, cardW - 0.32, 2.52);

  p3.addNotes(
    "#5 Answer key: Row 1 missing part = 2 yellow circles; Row 2 missing part = 1 red square; Row 3 missing whole = 1 red circle, 1 blue triangle, 2 green squares, 1 red square. Rule: To find the whole, add the parts; to find a missing part, subtract the known part from the whole.\n" +
    "#6 Attention task: Draw a red dot inside every flower, a red minus (-) inside every apple, and a red plus (+) inside every house."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #7), HW #2 (orig #8)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1,
    "Find the 1-kilogram weights in the picture. Compare the weights of the tomato and the pineapple:"
  );
  kit.addCard(p5, pres, L, tx, 1.56, cardW, 3.54);

  // Left scale: Tomato = 1 kg (sitting dead-flush on pan at y = 3.11!)
  kit.addImageFit(p5, pScale, tx + 0.24, 2.74, 2.86, 1.04);
  kit.addImageFit(p5, path.join(A15, "p11_tomato.png"), tx + 0.56, 2.41, 0.72, 0.72, "center", "bottom");
  kit.addImageFit(p5, path.join(A30, "weight_1.png"),   tx + 2.24, 2.46, 0.44, 0.66, "center", "bottom");
  p5.addText("Tomato =", { x: tx + 0.46, y: 4.30, w: 1.16, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p5, pres, L, tx + 1.70, 4.30, 0.40, "");
  p5.addText("kg", { x: tx + 2.16, y: 4.30, w: 0.46, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });

  // Right scale: Pineapple = 1 kg + 1 kg (sitting dead-flush on pan at y = 3.11!)
  kit.addImageFit(p5, pScale, tx + 3.46, 2.74, 2.86, 1.04);
  kit.addImageFit(p5, path.join(A14, "p11_pineapple.png"), tx + 3.80, 1.95, 0.78, 1.18, "center", "bottom");
  kit.addImageFit(p5, path.join(A30, "weight_1.png"),      tx + 5.24, 2.46, 0.44, 0.66, "center", "bottom");
  kit.addImageFit(p5, path.join(A30, "weight_1.png"),      tx + 5.72, 2.46, 0.44, 0.66, "center", "bottom");
  p5.addText("Pineapple =", { x: tx + 3.54, y: 4.30, w: 1.38, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p5, pres, L, tx + 5.00, 4.30, 0.40, "");
  p5.addText("kg", { x: tx + 5.46, y: 4.30, w: 0.46, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });

  kit.addHLine(p5, pres, L, g5.cx, 5.38, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 5.56, g5.cw, 2,
    "Color the shapes differently so that the circle lies ON TOP of the square and the triangle lies BELOW the oval:",
    { isChallenge: isAdv }
  );
  kit.addCard(p5, pres, L, tx, 6.14, cardW, 3.44);
  kit.addImageFit(p5, path.join(A30, "p8_overlap_shapes.png"), tx + 0.24, 6.66, cardW - 0.48, 2.40);

  p5.addNotes(
    "Homework #1 (orig #7) Answer key: Tomato = 1 kg; Pineapple = 2 kg (1 kg + 1 kg). The pineapple is heavier than the tomato by 1 kg.\n" +
    "Homework #2 (orig #8): Color the ENTIRE circle (including the overlapping region) in one color and the visible part of the square in another color; color the ENTIRE oval (including the overlapping region) in one color and the visible part of the triangle in another color."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #3 (orig #9) Find Weights of the Animals
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 3,
    "Check out the different iron weights (1 kg, 2 kg, 5 kg). Find the weight of each animal:"
  );
  kit.addCard(p6, pres, L, tx, 1.56, cardW, 8.10);

  const w1 = path.join(A30, "weight_1.png"), w2 = path.join(A30, "weight_2.png"), w5 = path.join(A30, "weight_5.png");
  const animals9 = [
    {
      x: tx + 0.20, y: 1.84, animal: path.join(A11, "p7_cat_cream.png"),
      weights: [[w1, 0.36, 0.54], [w1, 0.36, 0.54], [w2, 0.44, 0.62]],
      prefilled: "1 kg + 1 kg + 2 kg =",
    },
    {
      x: tx + 3.40, y: 1.84, animal: path.join(A18, "p6_bunny_1.png"),
      weights: [[w2, 0.46, 0.64], [w5, 0.58, 0.78]],
      blanks: 2,
    },
    {
      x: tx + 0.20, y: 5.76, animal: path.join(A23, "fox_1.png"),
      weights: [[w1, 0.36, 0.54], [w2, 0.42, 0.60], [w2, 0.42, 0.60]],
      blanks: 3,
    },
    {
      x: tx + 3.40, y: 5.76, animal: path.join(A4, "p9_puppy.png"),
      weights: [[w1, 0.40, 0.58], [w5, 0.58, 0.78]],
      blanks: 2,
    },
  ];

  for (const a9 of animals9) {
    kit.addCard(p6, pres, L, a9.x, a9.y, 3.00, 3.60, { border: "3B82F6", radius: 0.16 });
    kit.addImageFit(p6, pScale, a9.x + 0.14, a9.y + 1.38, 2.72, 1.00);
    // Pan top sits at a9.y + 1.38 + 0.356 = a9.y + 1.736 -> align bottom of animal & weights dead-flush!
    kit.addImageFit(p6, a9.animal, a9.x + 0.34, a9.y + 0.61, 1.00, 1.14, "center", "bottom");
    let wx = a9.x + (a9.weights.length === 3 ? 1.56 : 1.68);
    for (const [wp, ww, wh] of a9.weights) {
      kit.addImageFit(p6, wp, wx, a9.y + 1.75 - wh, ww, wh, "center", "bottom");
      wx += ww + 0.04;
    }
    // Equation below
    const ey = a9.y + 2.76;
    if (a9.prefilled) {
      p6.addText(a9.prefilled, { x: a9.x + 0.06, y: ey, w: 1.98, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 11.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
      kit.addSignBox(p6, pres, L, a9.x + 2.10, ey, 0.40, "");
      p6.addText("kg", { x: a9.x + 2.54, y: ey, w: 0.38, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 11.5, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
    } else if (a9.blanks === 2) {
      kit.addSignBox(p6, pres, L, a9.x + 0.18, ey, 0.38, "");
      p6.addText("kg +", { x: a9.x + 0.58, y: ey, w: 0.44, h: 0.38, fontFace: kit.HEAD_FONT, fontSize: 11.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
      kit.addSignBox(p6, pres, L, a9.x + 1.04, ey, 0.38, "");
      p6.addText("kg =", { x: a9.x + 1.44, y: ey, w: 0.46, h: 0.38, fontFace: kit.HEAD_FONT, fontSize: 11.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
      kit.addSignBox(p6, pres, L, a9.x + 1.94, ey, 0.38, "");
      p6.addText("kg", { x: a9.x + 2.36, y: ey, w: 0.36, h: 0.38, fontFace: kit.HEAD_FONT, fontSize: 11.5, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
    } else {
      // 3 blanks: []kg+[]kg+[]kg=[]kg - enlarged generous 0.36" writing boxes!
      const sz = 0.36;
      kit.addSignBox(p6, pres, L, a9.x + 0.06, ey + 0.02, sz, "");
      p6.addText("kg+", { x: a9.x + 0.42, y: ey + 0.02, w: 0.35, h: sz, fontFace: kit.HEAD_FONT, fontSize: 10.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
      kit.addSignBox(p6, pres, L, a9.x + 0.77, ey + 0.02, sz, "");
      p6.addText("kg+", { x: a9.x + 1.13, y: ey + 0.02, w: 0.35, h: sz, fontFace: kit.HEAD_FONT, fontSize: 10.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
      kit.addSignBox(p6, pres, L, a9.x + 1.48, ey + 0.02, sz, "");
      p6.addText("kg=", { x: a9.x + 1.84, y: ey + 0.02, w: 0.35, h: sz, fontFace: kit.HEAD_FONT, fontSize: 10.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
      kit.addSignBox(p6, pres, L, a9.x + 2.19, ey + 0.02, sz, "");
      p6.addText("kg", { x: a9.x + 2.57, y: ey + 0.02, w: 0.34, h: sz, fontFace: kit.HEAD_FONT, fontSize: 10.5, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
    }
  }

  p6.addNotes(
    "Homework #3 (orig #9) Answer key: Cat = 1 + 1 + 2 = 4 kg; Bunny = 2 + 5 = 7 kg; Fox = 1 + 2 + 2 = 5 kg; Puppy = 1 + 5 = 6 kg."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson30_Heavier_and_Lighter_Weight_Comparison_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, "Lessons 21-30");
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

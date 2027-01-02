/**
 * Builds Kindergarten Lesson 59: Subtraction. (Regular + Advanced)
 * Source: Kindergarten_Lesson 59_Subtraction.pptx (#1-#7)
 *   Classwork (Pages 1-3): #1-#5
 *   Homework  (Pages 4-5): Divider + HW #1-#2 (orig #6-#7)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A59 = path.join(ASSETS, "l59");
const A51 = path.join(ASSETS, "l51");
const A53 = path.join(ASSETS, "l53");
const A11 = path.join(ASSETS, "l11");

const LESSON_NUM = 59;
const LESSON_TITLE = "Subtraction";
const LESSON_FOLDER = "Lessons 51-60";

const BAG_TIE = path.join(ASSETS, "brand", "bag_tie.png");
function drawBag(slide, pres, x, y, w, h, border = "3B82F6") {
  slide.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.12, fill: { color: "FFFFFF" }, line: { color: border, width: 1.2 } });
  kit.addImageFit(slide, BAG_TIE, x + w / 2 - 0.14, y - 0.10, 0.28, 0.14);
}

function drawSubBagRow(slide, pres, L, x, y, bw, bh, fnL, fnM, fnR) {
  drawBag(slide, pres, x, y, bw, bh);
  slide.addText("-", { x: x + bw, y, w: 0.34, h: bh, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawBag(slide, pres, x + bw + 0.34, y, bw, bh);
  slide.addText("=", { x: x + bw * 2 + 0.34, y, w: 0.34, h: bh, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawBag(slide, pres, x + bw * 2 + 0.68, y, bw, bh);
  if (fnL) fnL(x, y);
  if (fnM) fnM(x + bw + 0.34, y);
  if (fnR) fnR(x + bw * 2 + 0.68, y);
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1 (Inverse Subtraction Rule) + #2 (Diamond Bags)
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Study the picture and remember the rule:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.40, cardW, 3.30);

  kit.addImageFit(p1, path.join(A51, "boy_pointing.png"), tx + 0.14, 2.66, 0.96, 1.84);
  kit.addImageFit(p1, path.join(A53, "girl_waving.png"),  tx + 0.94, 2.66, 0.96, 1.84);

  // [R○, G■] - [G■] = [R○] (with red slash on G■ in whole bag!)
  drawSubBagRow(p1, pres, L, tx + 2.04, 2.64, 1.20, 0.80,
    (bx, by) => {
      kit.drawGeo(p1, pres, "circle", bx + 0.20, by + 0.24, 0.30, 0.30, "EF4444");
      kit.drawGeo(p1, pres, "square", bx + 0.68, by + 0.24, 0.30, 0.30, "22C55E");
      p1.addShape(pres.ShapeType.line, { x: bx + 0.64, y: by + 0.20, w: 0.38, h: 0.38, flipV: true, line: { color: "DC2626", width: 1.6 } });
    },
    (bx, by) => kit.drawGeo(p1, pres, "square", bx + 0.45, by + 0.24, 0.30, 0.30, "22C55E"),
    (bx, by) => kit.drawGeo(p1, pres, "circle", bx + 0.45, by + 0.24, 0.30, 0.30, "EF4444")
  );
  // [R○, G■] - [R○] = [G■] (with red slash on R○ in whole bag!)
  drawSubBagRow(p1, pres, L, tx + 2.04, 3.74, 1.20, 0.80,
    (bx, by) => {
      kit.drawGeo(p1, pres, "circle", bx + 0.20, by + 0.24, 0.30, 0.30, "EF4444");
      p1.addShape(pres.ShapeType.line, { x: bx + 0.16, y: by + 0.20, w: 0.38, h: 0.38, flipV: true, line: { color: "DC2626", width: 1.6 } });
      kit.drawGeo(p1, pres, "square", bx + 0.68, by + 0.24, 0.30, 0.30, "22C55E");
    },
    (bx, by) => kit.drawGeo(p1, pres, "circle", bx + 0.45, by + 0.24, 0.30, 0.30, "EF4444"),
    (bx, by) => kit.drawGeo(p1, pres, "square", bx + 0.45, by + 0.24, 0.30, 0.30, "22C55E")
  );
  // RULE banner
  kit.addCard(p1, pres, L, tx + 0.24, 4.94, 6.12, 0.56, { border: "60A5FA", fill: "EFF6FF" });
  p1.addText([
    { text: "RULE: ", options: { bold: true, color: "DC2626" } },
    { text: "If one part is subtracted from the whole, then the other part remains, and vice versa.", options: { bold: true, color: L.heading } },
  ], { x: tx + 0.34, y: 4.94, w: 5.92, h: 0.56, fontFace: kit.BODY_FONT, fontSize: 9.8, align: "center", valign: "middle", margin: 0, isTextBox: true });

  kit.addHLine(p1, pres, L, g1.cx, 5.94, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.14, g1.cw, 2,
    "Perform subtraction with shapes and write the missing numbers:"
  );
  kit.addCard(p1, pres, L, tx, 6.68, cardW, 3.24);
  // Two rows matching L59 Slide 3: 3-2=[ ] and 3-1=[ ] + choice boxes 1, 2, 4, 5!
  const drawWholeDiamonds = (bx, by) => {
    kit.drawGeo(p1, pres, "diamond", bx + 0.16, by + 0.24, 0.26, 0.34, "92400E");
    kit.drawGeo(p1, pres, "diamond", bx + 0.54, by + 0.24, 0.26, 0.34, "92400E");
    kit.drawGeo(p1, pres, "diamond", bx + 0.92, by + 0.24, 0.26, 0.34, "22C55E");
  };
  drawSubBagRow(p1, pres, L, tx + 0.26, 6.86, 1.32, 0.84,
    drawWholeDiamonds,
    (bx, by) => {
      kit.drawGeo(p1, pres, "diamond", bx + 0.32, by + 0.24, 0.26, 0.34, "92400E");
      kit.drawGeo(p1, pres, "diamond", bx + 0.72, by + 0.24, 0.26, 0.34, "92400E");
    },
    null
  );
  p1.addText("3 - 2 =", { x: tx + 1.66, y: 7.78, w: 0.94, h: 0.36, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p1, pres, L, tx + 2.68, 7.76, 0.38, "");

  drawSubBagRow(p1, pres, L, tx + 0.26, 8.32, 1.32, 0.84,
    drawWholeDiamonds,
    (bx, by) => {
      kit.drawGeo(p1, pres, "diamond", bx + 0.52, by + 0.24, 0.26, 0.34, "22C55E");
    },
    null
  );
  p1.addText("3 - 1 =", { x: tx + 1.66, y: 9.24, w: 0.94, h: 0.36, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p1, pres, L, tx + 2.68, 9.22, 0.38, "");

  ["1", "2", "4", "5"].forEach((v, i) => {
    kit.addSignBox(p1, pres, L, tx + 5.72, 6.96 + i * 0.68, 0.44, v);
  });

  p1.addNotes(
    "Page 1 - Classwork #1 & #2 Answer Key:\n" +
    "- #1: Part-whole subtraction rule: Whole - Part 1 = Part 2 and Whole - Part 2 = Part 1.\n" +
    "- #2: Top: 1 green diamond remains (3 - 2 = 1). Bottom: 2 brown diamonds remain (3 - 1 = 2). Choice bank: 1, 2 (4 & 5 are decoys)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 (Monkey 4-1 & Elephant 5-2) + #4 (Boy Lightbulb 10 Small Y Circles)
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.02, g2.cw, 3,
    "Create subtraction problems using the pictures and connect with matching equalities:"
  );
  kit.addCard(p2, pres, L, tx, 1.54, cardW, 3.22);

  // Two cleanly framed story panels matching ORIG L59 Slide 3 (5-3=2 monkey apples, 5-2=3 elephant butterflies)
  kit.addCard(p2, pres, L, tx + 0.24, 1.70, 2.94, 2.02, { border: "CBD5E1", fill: "FFFFFF" });
  kit.addImageFit(p2, path.join(A59, "monkey_4apples.png"),         tx + 0.34, 1.78, 2.74, 1.86);
  kit.addCard(p2, pres, L, tx + 3.42, 1.70, 2.94, 2.02, { border: "CBD5E1", fill: "FFFFFF" });
  kit.addImageFit(p2, path.join(A59, "elephant_5butterflies.png"), tx + 3.52, 1.78, 2.74, 1.86);

  ["4 - 1 = 3", "5 - 2 = 3", "5 - 3 = 2", "3 - 2 = 1"].forEach((eq, i) => {
    const ex = tx + 0.32 + i * 1.56;
    kit.addCard(p2, pres, L, ex, 3.98, 1.36, 0.52, { border: "60A5FA", fill: "EFF6FF" });
    p2.addText(eq, { x: ex, y: 3.98, w: 1.36, h: 0.52, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  });

  kit.addHLine(p2, pres, L, g2.cx, 4.96, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 5.14, g2.cw, 4,
    "Connect 10 identical beads with a line. Underline the number of blue shapes. Cross out the number of large shapes. Circle the number of triangles:",
    { fontSize: 10.6, h: 0.56 }
  );
  kit.addCard(p2, pres, L, tx, 5.82, cardW, 4.08);

  kit.addImageFit(p2, path.join(A59, "boy_lightbulb.png"), tx + 0.16, 6.26, 1.48, 2.40);

  // EXACT 27 shapes matching ORIG L59 Slide 4 (Yellow, Blue, Red only - zero green!):
  //   - Identical beads (small yellow circles): 10
  //   - Blue shapes: 9  (sm B tri, LG B sq, LG B rtri, sm B cir, sm B tri, LG B cir, sm B sq, sm B cir, sm B sq)
  //   - Large shapes (>= 0.44): 6 (LG B sq, LG Y tri, LG B rtri, LG Y cir, LG Y tri, LG B cir)
  //   - Triangles: 7 (sm B tri, LG Y tri, LG B rtri, sm R tri, sm B tri, LG Y tri, sm Y tri)
  const sc = [
    // Row 1
    ["circle",   "FACC15", 0.22, 0.22, 1.88, 6.02], // bead 1
    ["triangle", "3B82F6", 0.26, 0.26, 2.28, 6.36], // blue 1, tri 1
    ["square",   "3B82F6", 0.44, 0.44, 2.82, 6.00], // blue 2, large 1
    ["triangle", "FACC15", 0.46, 0.46, 3.62, 5.98], // large 2, tri 2
    ["circle",   "FACC15", 0.22, 0.22, 4.30, 6.02], // bead 2
    ["rtri",     "3B82F6", 0.46, 0.46, 4.86, 5.98], // blue 3, large 3, tri 3
    ["circle",   "FACC15", 0.22, 0.22, 5.52, 6.14], // bead 3
    ["circle",   "FACC15", 0.22, 0.22, 6.08, 6.04], // bead 4
    // Row 2
    ["circle",   "EF4444", 0.26, 0.26, 3.26, 6.64], // red circle
    ["circle",   "FACC15", 0.22, 0.22, 3.88, 6.84], // bead 5
    ["circle",   "3B82F6", 0.24, 0.24, 4.52, 6.66], // blue 4
    // Row 3
    ["circle",   "FACC15", 0.48, 0.48, 1.92, 7.12], // large 4
    ["triangle", "EF4444", 0.26, 0.26, 2.74, 7.14], // tri 4
    ["circle",   "FACC15", 0.22, 0.22, 3.24, 7.50], // bead 6
    ["triangle", "3B82F6", 0.26, 0.26, 3.86, 7.46], // blue 5, tri 5
    ["circle",   "FACC15", 0.22, 0.22, 4.42, 7.50], // bead 7
    ["triangle", "FACC15", 0.46, 0.46, 4.88, 7.18], // large 5, tri 6
    ["triangle", "FACC15", 0.26, 0.26, 5.52, 7.24], // tri 7
    ["circle",   "3B82F6", 0.48, 0.48, 5.90, 6.90], // blue 6, large 6
    // Row 4
    ["square",   "3B82F6", 0.26, 0.26, 1.88, 8.20], // blue 7
    ["circle",   "FACC15", 0.22, 0.22, 2.48, 7.90], // bead 8
    ["square",   "FACC15", 0.26, 0.26, 2.86, 8.26], // small yellow square
    ["circle",   "3B82F6", 0.24, 0.24, 3.74, 8.26], // blue 8
    ["square",   "EF4444", 0.26, 0.26, 4.38, 8.24], // small red square
    ["circle",   "FACC15", 0.22, 0.22, 5.06, 8.26], // bead 9
    ["circle",   "FACC15", 0.22, 0.22, 5.58, 7.94], // bead 10
    ["square",   "3B82F6", 0.26, 0.26, 6.06, 8.20], // blue 9
  ];
  sc.forEach(([k, col, w, h, sx, sy]) => {
    if (k === "rtri") {
      p2.addShape(pres.ShapeType.rtTriangle, { x: tx + sx, y: sy, w, h, fill: { color: col }, line: { color: "1E293B", width: 1.0 } });
    } else {
      kit.drawGeo(p2, pres, k, tx + sx, sy, w, h, col);
    }
  });

  for (let n = 0; n <= 10; n++) {
    kit.addSignBox(p2, pres, L, tx + 0.34 + n * 0.54, 9.20, 0.44, String(n));
  }

  p2.addNotes(
    "Page 2 - Classwork #3 & #4 Answer Key:\n" +
    "- #3: Monkey w/ apples = 5 - 3 = 2 (3 eaten apple cores, 2 whole apples left); Elephant w/ butterflies = 5 - 2 = 3 (2 flying away, 3 on trunk); 4-1=3 and 3-2=1 are decoys.\n" +
    "- #4: Connect the 10 identical small yellow beads; Underline 9 (9 blue shapes); Cross out 6 (6 large shapes); Circle 7 (7 triangles)."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5 (Postman 10-House Street Network)
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.02, g3.cw, 5,
    "Help the postman deliver letters along the streets ONLY to the houses labeled number 4:",
    { isChallenge: isAdv }
  );
  kit.addCard(p3, pres, L, tx, 1.66, cardW, 7.60);
  kit.addImageFit(p3, path.join(A59, "postman_streets.png"), tx + 0.14, 1.82, cardW - 0.28, 7.18);
  kit.addImageFit(p3, path.join(A11, "p2_butterfly_pink.png"), tx + 0.32, 7.60, 1.18, 1.08);

  p3.addNotes(
    "Page 3 - Classwork #5 Answer Key:\n" +
    "- Deliver letters to all 6 houses that equal 4: 10 - 6 = 4, 8 - 4 = 4, 7 - 3 = 4, 9 - 5 = 4, 5 - 1 = 4, 6 - 2 = 4.\n" +
    "- Skip houses: 6 - 3 = 3, 8 - 3 = 5, 7 - 4 = 3, 10 - 5 = 5."
  );

  // =========================================================
  // PAGE 4 (HOMEWORK DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (Original Cat 3 Fix-Mistake Subtractions) + HW #2 (Original Girl & 4x3 Analogy Grid)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.02, g5.cw, 1,
    "Find and fix the mistake in each subtraction (cross out an extra shape or add a missing one):"
  );
  kit.addCard(p5, pres, L, tx, 1.64, cardW, 3.32);
  kit.addImageFit(p5, path.join(A59, "cat_orange.png"), tx + 0.14, 2.34, 1.38, 1.90);

  // Exact Key Findings 3 mistake rows:
  // R1: [Y○,Y■,2Y△]-[Y△]=[Y○,Y■,Y△] (Wait: 2Y△ minus 1Y△ SHOULD leave Y○,Y■,Y△? Look at original mistake -> let's make sure every row has a CLEAR countable error:
  //   R1: [Y○,Y■,2Y△] - [Y△] = [Y○,Y■,Y■] -> square instead of triangle left! OR [Y○,Y■,2Y△] - [Y△] = [Y○,Y■] (missing Y△!). Yes! Missing remaining Y△ matches Slide 6!
  //   R2: [G○,B○,R■,2R△] - [R■,2R△] = [G○,B○,R■] -> extra R■ left behind!
  //   R3: [2 Y ovals, 4 Y tall rects] - [4 Y tall rects] = [1 Y oval] -> missing 2nd Y oval!
  drawSubBagRow(p5, pres, L, tx + 1.62, 1.84, 1.32, 0.84,
    (bx, by) => {
      kit.drawGeo(p5, pres, "circle", bx + 0.12, by + 0.14, 0.24, 0.24, "FACC15");
      kit.drawGeo(p5, pres, "square", bx + 0.44, by + 0.14, 0.24, 0.24, "FACC15");
      kit.drawGeo(p5, pres, "triangle", bx + 0.24, by + 0.46, 0.24, 0.24, "FACC15");
      kit.drawGeo(p5, pres, "triangle", bx + 0.62, by + 0.46, 0.24, 0.24, "FACC15");
    },
    (bx, by) => kit.drawGeo(p5, pres, "triangle", bx + 0.54, by + 0.30, 0.24, 0.24, "FACC15"),
    (bx, by) => { kit.drawGeo(p5, pres, "circle", bx + 0.24, by + 0.30, 0.24, 0.24, "FACC15"); kit.drawGeo(p5, pres, "square", bx + 0.64, by + 0.30, 0.24, 0.24, "FACC15"); }
  );
  drawSubBagRow(p5, pres, L, tx + 1.62, 2.88, 1.32, 0.84,
    (bx, by) => {
      kit.drawGeo(p5, pres, "circle", bx + 0.10, by + 0.14, 0.22, 0.22, "22C55E");
      kit.drawGeo(p5, pres, "circle", bx + 0.40, by + 0.14, 0.22, 0.22, "3B82F6");
      kit.drawGeo(p5, pres, "square", bx + 0.70, by + 0.14, 0.22, 0.22, "EF4444");
      kit.drawGeo(p5, pres, "triangle", bx + 0.24, by + 0.46, 0.22, 0.22, "EF4444");
      kit.drawGeo(p5, pres, "triangle", bx + 0.58, by + 0.46, 0.22, 0.22, "EF4444");
    },
    (bx, by) => {
      kit.drawGeo(p5, pres, "square", bx + 0.16, by + 0.30, 0.22, 0.22, "EF4444");
      kit.drawGeo(p5, pres, "triangle", bx + 0.46, by + 0.30, 0.22, 0.22, "EF4444");
      kit.drawGeo(p5, pres, "triangle", bx + 0.76, by + 0.30, 0.22, 0.22, "EF4444");
    },
    (bx, by) => {
      kit.drawGeo(p5, pres, "circle", bx + 0.14, by + 0.30, 0.22, 0.22, "22C55E");
      kit.drawGeo(p5, pres, "circle", bx + 0.46, by + 0.30, 0.22, 0.22, "3B82F6");
      kit.drawGeo(p5, pres, "square", bx + 0.78, by + 0.30, 0.22, 0.22, "EF4444");
    }
  );
  drawSubBagRow(p5, pres, L, tx + 1.62, 3.92, 1.32, 0.84,
    (bx, by) => {
      kit.drawGeo(p5, pres, "oval", bx + 0.12, by + 0.14, 0.38, 0.20, "FACC15");
      kit.drawGeo(p5, pres, "oval", bx + 0.62, by + 0.14, 0.38, 0.20, "FACC15");
      for (let i = 0; i < 4; i++) kit.drawGeo(p5, pres, "rect", bx + 0.16 + i * 0.24, by + 0.44, 0.16, 0.28, "FACC15");
    },
    (bx, by) => { for (let i = 0; i < 4; i++) kit.drawGeo(p5, pres, "rect", bx + 0.16 + i * 0.24, by + 0.28, 0.16, 0.28, "FACC15"); },
    (bx, by) => { kit.drawGeo(p5, pres, "oval", bx + 0.46, by + 0.32, 0.38, 0.20, "FACC15"); }
  );

  kit.addHLine(p5, pres, L, g5.cx, 5.18, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 5.38, g5.cw, 2,
    "Compare the pictures in each row and finish drawing the missing picture in the last column:",
    { isChallenge: isAdv }
  );
  kit.addCard(p5, pres, L, tx, 6.02, cardW, 3.88);
  kit.addImageFit(p5, path.join(A59, "girl_smiling.png"), tx + 0.12, 6.66, 1.34, 2.75);
  kit.addImageFit(p5, path.join(A59, "analogy_grid.png"), tx + 1.54, 6.18, 4.92, 3.56);

  p5.addNotes(
    "Page 5 - Homework #1 & #2 Answer Key:\n" +
    "- #1: Row 1 is missing a yellow triangle in the result bag (draw 1 Y△). Row 2 left an extra red square in the result bag (cross out R■). Row 3 is missing a 2nd yellow oval in the result bag (draw 1 Y oval).\n" +
    "- #2: Finish the last column matching each row's rule: Row 1 (full & empty) draw an empty vase next to the flower vase; Row 2 (big & small) draw a small ball next to the big volleyball; Row 3 (inside & outside) draw a yellow square with red dot outside; Row 4 (tall & short) draw a small bush/short tree next to the tall tree."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson${LESSON_NUM}_Subtraction_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  await kit.saveClean(pres, kit.outPathFor(levelKey, fn, LESSON_FOLDER));
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
  console.log(`Built L${LESSON_NUM} Regular + Advanced.`);
})();

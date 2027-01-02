/**
 * Builds Kindergarten Lesson 58: Subtraction. (Regular + Advanced)
 * Source: Kindergarten_Lesson 58_Subtraction.pptx (#1-#6)
 *   Classwork (Pages 1-2): #1-#4
 *   Homework  (Pages 3-4): Divider + HW #1-#2 (orig #5-#6)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A58 = path.join(ASSETS, "l58");
const A18 = path.join(ASSETS, "l18");
const A33 = path.join(ASSETS, "l33");

const LESSON_NUM = 58;
const LESSON_TITLE = "Subtraction";
const LESSON_FOLDER = "Lessons 51-60";

const BAG_TIE = path.join(ASSETS, "brand", "bag_tie.png");
function drawBag(slide, pres, x, y, w, h, border = "3B82F6") {
  slide.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.12, fill: { color: "FFFFFF" }, line: { color: border, width: 1.2 } });
  kit.addImageFit(slide, BAG_TIE, x + w / 2 - 0.14, y - 0.10, 0.28, 0.14);
}

function drawSubBagRow(slide, pres, L, x, y, bw, bh, renderLeft, renderMid, renderRight) {
  drawBag(slide, pres, x, y, bw, bh);
  slide.addText("-", { x: x + bw, y, w: 0.34, h: bh, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawBag(slide, pres, x + bw + 0.34, y, bw, bh);
  slide.addText("=", { x: x + bw * 2 + 0.34, y, w: 0.34, h: bh, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawBag(slide, pres, x + bw * 2 + 0.68, y, bw, bh);
  if (renderLeft) renderLeft(x, y, bw, bh);
  if (renderMid) renderMid(x + bw + 0.34, y, bw, bh);
  if (renderRight) renderRight(x + bw * 2 + 0.68, y, bw, bh);
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1 (Bee Intro) + #2 (Monkey 3 Bag Subtractions)
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Study how subtraction takes a part away from the whole bag:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.40, cardW, 1.84);

  kit.addImageFit(p1, path.join(A18, "p6_bee.png"), tx + 0.16, 2.66, 1.12, 1.24);
  drawSubBagRow(p1, pres, L, tx + 1.56, 2.86, 1.28, 0.94,
    (bx, by) => { kit.drawGeo(p1, pres, "circle", bx + 0.24, by + 0.30, 0.32, 0.32, "EF4444"); kit.drawGeo(p1, pres, "square", bx + 0.72, by + 0.30, 0.32, 0.32, "22C55E"); },
    (bx, by) => { kit.drawGeo(p1, pres, "circle", bx + 0.48, by + 0.30, 0.32, 0.32, "EF4444"); },
    (bx, by) => { kit.drawGeo(p1, pres, "square", bx + 0.48, by + 0.30, 0.32, 0.32, "22C55E"); }
  );

  kit.addHLine(p1, pres, L, g1.cx, 4.46, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 4.66, g1.cw, 2,
    "Perform subtraction with objects and draw the remaining shapes in each empty bag:"
  );
  kit.addCard(p1, pres, L, tx, 5.20, cardW, 4.66);

  kit.addImageFit(p1, path.join(A58, "monkey.png"), tx + 0.14, 6.26, 1.48, 2.38);

  const drawPennantFlag = (fx, fy) => {
    p1.addShape(pres.ShapeType.line, { x: fx, y: fy, w: 0, h: 0.62, line: { color: "1E40AF", width: 1.5 } });
    p1.addShape(pres.ShapeType.rtTriangle, { x: fx, y: fy + 0.02, w: 0.30, h: 0.34, rotate: 90, fill: { color: "FFFFFF" }, line: { color: "1E40AF", width: 1.4 } });
  };
  const drawRectFlag = (fx, fy) => {
    p1.addShape(pres.ShapeType.line, { x: fx, y: fy, w: 0, h: 0.62, line: { color: "1E40AF", width: 1.5 } });
    p1.addShape(pres.ShapeType.rect, { x: fx, y: fy + 0.02, w: 0.32, h: 0.28, fill: { color: "FFFFFF" }, line: { color: "1E40AF", width: 1.4 } });
  };
  // Row A: [triangle pennant + rectangular flag] - [rectangular flag] = []
  drawSubBagRow(p1, pres, L, tx + 1.72, 5.54, 1.28, 1.00,
    (bx, by) => { drawPennantFlag(bx + 0.26, by + 0.18); drawRectFlag(bx + 0.72, by + 0.18); },
    (bx, by) => { drawRectFlag(bx + 0.48, by + 0.18); },
    null
  );
  // Row B: [1 large white sq, 2 small white sq] - [2 small white sq] = []
  drawSubBagRow(p1, pres, L, tx + 1.72, 7.02, 1.28, 1.00,
    (bx, by) => { kit.drawGeo(p1, pres, "square", bx + 0.16, by + 0.28, 0.42, 0.42, "FFFFFF"); kit.drawGeo(p1, pres, "square", bx + 0.68, by + 0.22, 0.22, 0.22, "FFFFFF"); kit.drawGeo(p1, pres, "square", bx + 0.68, by + 0.54, 0.22, 0.22, "FFFFFF"); },
    (bx, by) => { kit.drawGeo(p1, pres, "square", bx + 0.34, by + 0.38, 0.24, 0.24, "FFFFFF"); kit.drawGeo(p1, pres, "square", bx + 0.70, by + 0.38, 0.24, 0.24, "FFFFFF"); },
    null
  );
  // Row C: [brown circle, 2 yellow ovals] - [brown circle] = []
  drawSubBagRow(p1, pres, L, tx + 1.72, 8.50, 1.28, 1.00,
    (bx, by) => { kit.drawGeo(p1, pres, "circle", bx + 0.14, by + 0.34, 0.32, 0.32, "92400E"); kit.drawGeo(p1, pres, "oval", bx + 0.58, by + 0.22, 0.52, 0.24, "FACC15"); kit.drawGeo(p1, pres, "oval", bx + 0.58, by + 0.54, 0.52, 0.24, "FACC15"); },
    (bx, by) => { kit.drawGeo(p1, pres, "circle", bx + 0.48, by + 0.34, 0.32, 0.32, "92400E"); },
    null
  );

  p1.addNotes(
    "Page 1 - Classwork #1 & #2 Answer Key:\n" +
    "- #1: Red circle + green square minus red circle leaves green square.\n" +
    "- #2: Row 1 = 1 blue flag; Row 2 = 1 large white square; Row 3 = 2 yellow ovals."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 (Glasses Boy & Sub Cards) + #4 (3x3 Color Grid Subtraction)
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.02, g2.cw, 3,
    "Make up subtraction problems using the bags and write the missing numbers:"
  );
  kit.addCard(p2, pres, L, tx, 1.54, cardW, 3.84);

  kit.addImageFit(p2, path.join(A58, "boy_glasses.png"), tx + 0.12, 2.08, 1.24, 2.74);

  // Two clearly separated sub-cards so each bag row is unmistakably paired with its equation & choice tiles!
  const drawSubProblemCard = (cy, eqLabel, leftChoices, rightChoices, fnL, fnM) => {
    kit.addCard(p2, pres, L, tx + 1.44, cy, 5.00, 1.66, { border: "BFDBFE", fill: "F8FAFC" });
    // Bag row inside sub-card
    drawSubBagRow(p2, pres, L, tx + 1.88, cy + 0.22, 1.14, 0.72, fnL, fnM, null);
    // Centered equation pill flanked by choice tiles on left and right
    const ey = cy + 1.12;
    leftChoices.forEach((nv, i) => kit.addSignBox(p2, pres, L, tx + 1.62 + i * 0.42, ey, 0.36, nv));
    kit.addCard(p2, pres, L, tx + 2.98, ey - 0.04, 1.90, 0.44, { border: "3B82F6", fill: "DBEAFE" });
    p2.addText(eqLabel, { x: tx + 3.04, y: ey - 0.04, w: 1.18, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p2, pres, L, tx + 4.30, ey, 0.36, "");
    rightChoices.forEach((nv, i) => kit.addSignBox(p2, pres, L, tx + 5.00 + i * 0.42, ey, 0.36, nv));
  };

  drawSubProblemCard(1.70, "4 - 1 =", ["2", "1", "0"], ["5", "3", "4"],
    (bx, by) => { for (let i = 0; i < 4; i++) kit.drawGeo(p2, pres, "circle", bx + 0.14 + (i % 2) * 0.52, by + 0.10 + Math.floor(i / 2) * 0.30, 0.22, 0.22, "38BDF8"); },
    (bx, by) => { kit.drawGeo(p2, pres, "circle", bx + 0.46, by + 0.25, 0.22, 0.22, "38BDF8"); }
  );
  drawSubProblemCard(3.54, "6 - 2 =", ["1", "9", "8"], ["4", "3", "0"], null, null);

  kit.addHLine(p2, pres, L, g2.cx, 5.56, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 5.72, g2.cw, 4,
    "Draw a curve around shapes from Row 1 Col 2, Row 2 Col 3, and Row 3 Col 1. Complete the subtraction using ONLY those shapes and match the true equality:",
    { isChallenge: isAdv }
  );
  kit.addCard(p2, pres, L, tx, 6.44, cardW, 3.46);

  // 3x3 Color Grid left: C0:R○,Y○,B○; C1:R■,Y■,B■; C2:R△,Y△,B△
  const gx = tx + 0.22, gy = 6.78, gsz = 0.66;
  const gCols = ["EF4444", "FACC15", "3B82F6"];
  const gKinds = ["circle", "square", "triangle"];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    p2.addShape(pres.ShapeType.rect, { x: gx + c * gsz, y: gy + r * gsz, w: gsz, h: gsz, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.1 } });
    kit.drawGeo(p2, pres, gKinds[c], gx + c * gsz + 0.16, gy + r * gsz + 0.16, 0.34, 0.34, gCols[r]);
  }
  // Right: [ ] - [Y△] = [ ] + 4 equations (3-1=2, 3+2=5, 4-1=3, 3+1=4)
  drawSubBagRow(p2, pres, L, tx + 2.48, 6.80, 1.10, 0.88,
    null,
    (bx, by) => { kit.drawGeo(p2, pres, "triangle", bx + 0.38, by + 0.26, 0.34, 0.34, "FACC15"); },
    null
  );
  const eqBoxes = [
    ["3 - 1 = 2", tx + 2.54, 8.12], ["3 + 2 = 5", tx + 4.44, 8.12],
    ["4 - 1 = 3", tx + 2.84, 8.94], ["3 + 1 = 4", tx + 4.74, 8.94],
  ];
  eqBoxes.forEach(([txt, ex, ey]) => {
    kit.addCard(p2, pres, L, ex, ey, 1.48, 0.50, { border: "60A5FA", fill: "EFF6FF" });
    p2.addText(txt, { x: ex, y: ey, w: 1.48, h: 0.50, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  });

  p2.addNotes(
    "Page 2 - Classwork #3 & #4 Answer Key:\n" +
    "- #3: 3 small blue circles in whole bag; 4 - 1 = 3, 6 - 2 = 4.\n" +
    "- #4: Target 3 shapes: Red square (R1C2), Yellow triangle (R2C3), Blue circle (R3C1). Whole bag = [R■, Y△, B○] - [Y△] = [R■, B○]. Matching equality: 3 - 1 = 2."
  );

  // =========================================================
  // PAGE 3 (HOMEWORK DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 3);

  // =========================================================
  // PAGE 4 (VERSO - HW): HW #1 (Zigzag Squares) + HW #2 (Bead Bags)
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "homework");

  tx = kit.addPrompt(p4, pres, L, g4.cx, 1.02, g4.cw, 1,
    "Continue the pattern along the zigzag chain. Follow the dashed guides and arrows:"
  );
  kit.addCard(p4, pres, L, tx, 1.56, cardW, 3.30);
  kit.addImageFit(p4, path.join(A58, "zigzag_squares.png"), tx + 0.16, 2.28, 6.28, 2.22);
  kit.addImageFit(p4, path.join(A58, "boy_plus_sign.png"),  tx + 5.10, 1.66, 1.18, 1.58);

  kit.addHLine(p4, pres, L, g4.cx, 5.10, g4.cw);

  tx = kit.addPrompt(p4, pres, L, g4.cx, 5.30, g4.cw, 2,
    "Complete each subtraction equation using the bead bags and match to the correct answer:",
    { isChallenge: isAdv }
  );
  kit.addCard(p4, pres, L, tx, 5.84, cardW, 4.02);

  const drawBeads4 = (bx, by) => {
    for (let i = 0; i < 3; i++) kit.drawGeo(p4, pres, "circle", bx + 0.12 + i * 0.26, by + 0.31, 0.22, 0.22, "FACC15", "92400E");
    kit.drawGeo(p4, pres, "circle", bx + 0.90, by + 0.31, 0.22, 0.22, "1E3A8A", "0F172A");
  };
  // Top subtraction bag row: [3Y, 1N] - [1N] = [3Y]  and  4 - 1 = [ ]
  drawSubBagRow(p4, pres, L, tx + 1.00, 6.08, 1.26, 0.84,
    drawBeads4,
    (bx, by) => { kit.drawGeo(p4, pres, "circle", bx + 0.52, by + 0.31, 0.22, 0.22, "1E3A8A", "0F172A"); },
    (bx, by) => { for (let i = 0; i < 3; i++) kit.drawGeo(p4, pres, "circle", bx + 0.24 + i * 0.28, by + 0.31, 0.22, 0.22, "FACC15", "92400E"); }
  );
  p4.addText("4 - 1 =", { x: tx + 2.16, y: 7.04, w: 1.04, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, tx + 3.28, 7.04, 0.42, "");

  // Second row: [3Y, 1N] - [3Y] = [1N]  and  4 - 3 = [ ]
  drawSubBagRow(p4, pres, L, tx + 1.00, 7.64, 1.26, 0.84,
    drawBeads4,
    (bx, by) => { for (let i = 0; i < 3; i++) kit.drawGeo(p4, pres, "circle", bx + 0.24 + i * 0.28, by + 0.31, 0.22, 0.22, "FACC15", "92400E"); },
    (bx, by) => { kit.drawGeo(p4, pres, "circle", bx + 0.52, by + 0.31, 0.22, 0.22, "1E3A8A", "0F172A"); }
  );
  p4.addText("4 - 3 =", { x: tx + 2.16, y: 8.60, w: 1.04, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, tx + 3.28, 8.60, 0.42, "");

  // Choice boxes [1, 2, 3, 5] centered bottom
  ["1", "2", "3", "5"].forEach((v, i) => {
    kit.addSignBox(p4, pres, L, tx + 1.88 + i * 0.78, 9.20, 0.48, v);
  });

  p4.addNotes(
    "Page 4 - Homework #1 & #2 Answer Key:\n" +
    "- #1: Copy '/' hatching into cols 1 & 4, '|' into cols 2 & 5, and '\\' into cols 3 & 6.\n" +
    "- #2: 4 - 1 = 3 (3 gold beads remain); 4 - 3 = 1 (1 navy bead remains); 2 and 5 are decoys."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson${LESSON_NUM}_Subtraction_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  await kit.saveClean(pres, kit.outPathFor(levelKey, fn, LESSON_FOLDER));
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
  console.log(`Built L${LESSON_NUM} Regular + Advanced.`);
})();

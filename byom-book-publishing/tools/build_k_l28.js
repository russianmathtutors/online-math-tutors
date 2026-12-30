/**
 * Builds Kindergarten Lesson 28: Digit and Number 7. (Regular + Advanced)
 * Source: Kindergarten_Lesson 28_Digit and number 7.pptx (#1-#9)
 *   Classwork (Pages 1-4): #1-#6
 *   Homework  (Pages 5-7): Divider + HW #1-#3 (original #7-#9)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A28 = path.join(ASSETS, "l28");
const A25 = path.join(ASSETS, "l25");
const A24 = path.join(ASSETS, "l24");
const A23 = path.join(ASSETS, "l23");
const A13 = path.join(ASSETS, "l13");

const LESSON_NUM = 28;
const LESSON_TITLE = "Digit and Number 7";
const CM = 1 / 2.54;

function drawFactRow(slide, pres, L, x, y, a, op, b, c) {
  const sz = 0.36;
  const putToken = (val, px) => {
    if (val === "") kit.addSignBox(slide, pres, L, px, y, sz, "");
    else slide.addText(val, { x: px, y, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  };
  putToken(a, x);
  slide.addText(op, { x: x + 0.36, y, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  putToken(b, x + 0.58);
  slide.addText("=", { x: x + 0.94, y, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  putToken(c, x + 1.18);
}

function drawSegBar7(slide, pres, L, x, y, w, whiteN, greenN) {
  const cw = w / 7, ch = 0.22;
  for (let i = 0; i < 7; i++) {
    slide.addShape(pres.ShapeType.rect, {
      x: x + i * cw, y, w: cw, h: ch,
      fill: { color: i < whiteN ? "FFFFFF" : "16A34A" }, line: { color: "1E293B", width: 1.1 },
    });
  }
  const splitX = x + whiteN * cw;
  for (const vx of [x, splitX, x + w]) {
    slide.addShape(pres.ShapeType.line, { x: vx, y: y - 0.08, w: 0, h: ch + 0.16, line: { color: "1E293B", width: 1.5 } });
  }
  slide.addShape(pres.ShapeType.arc, { x, y: y - 0.22, w, h: 0.40, angleRange: [180, 360], line: { color: "475569", width: 1.0 } });
  slide.addText("7", { x, y: y - 0.46, w, h: 0.24, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: "DC2626", align: "center", valign: "middle", margin: 0, isTextBox: true });
  slide.addText(String(whiteN), { x, y: y + ch + 0.06, w: whiteN * cw, h: 0.24, fontFace: kit.HEAD_FONT, fontSize: 12.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  slide.addText(String(greenN), { x: splitX, y: y + ch + 0.06, w: greenN * cw, h: 0.24, fontFace: kit.HEAD_FONT, fontSize: 12.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
}

function drawTapeDiagram(slide, pres, L, x, y, w, splitFrac, topLbl, leftLbl, rightLbl) {
  slide.addShape(pres.ShapeType.line, { x, y, w, h: 0, line: { color: "1E293B", width: 1.5 } });
  const sx = x + w * splitFrac;
  for (const tx of [x, sx, x + w]) {
    slide.addShape(pres.ShapeType.line, { x: tx, y: y - 0.08, w: 0, h: 0.16, line: { color: "1E293B", width: 1.4 } });
  }
  slide.addShape(pres.ShapeType.arc, { x, y: y - 0.20, w, h: 0.40, angleRange: [180, 360], line: { color: "475569", width: 1.1 } });
  if (topLbl) slide.addText(topLbl, { x, y: y - 0.46, w, h: 0.24, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  if (leftLbl) slide.addText(leftLbl, { x, y: y + 0.06, w: w * splitFrac, h: 0.24, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  if (rightLbl) slide.addText(rightLbl, { x: sx, y: y + 0.06, w: w * (1 - splitFrac), h: 0.24, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1, "Group the 7 circles in different ways, color them, and complete each sum:");
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.36, cardW, 7.36);

  // 2 columns x 3 rows of big spacious ovals with 7 naturally scattered circles inside!
  const dotLayouts = [
    [[0.10, 0.30], [0.46, 0.14], [0.44, 0.44], [0.76, 0.36], [0.28, 0.68], [0.52, 0.74], [0.72, 0.66]], // Ex 1: 1 red far-left, 6 green cleanly right of divider!
    [[0.18, 0.24], [0.56, 0.16], [0.32, 0.48], [0.76, 0.42], [0.16, 0.66], [0.44, 0.74], [0.66, 0.68]],
    [[0.36, 0.16], [0.62, 0.24], [0.14, 0.46], [0.42, 0.48], [0.80, 0.36], [0.54, 0.70], [0.74, 0.64]],
    [[0.32, 0.14], [0.12, 0.42], [0.44, 0.42], [0.70, 0.34], [0.26, 0.70], [0.56, 0.74], [0.74, 0.62]],
    [[0.46, 0.12], [0.16, 0.30], [0.42, 0.44], [0.66, 0.40], [0.20, 0.68], [0.48, 0.74], [0.76, 0.64]],
    [[0.40, 0.18], [0.64, 0.24], [0.16, 0.44], [0.40, 0.48], [0.62, 0.56], [0.80, 0.44], [0.34, 0.74]],
  ];
  for (let i = 0; i < 6; i++) {
    const col = i % 2, row = Math.floor(i / 2);
    const ox = tx + 0.36 + col * 3.16;
    const oy = 2.60 + row * 2.36;
    const ow = 2.64, oh = 1.54;
    p1.addShape(pres.ShapeType.ellipse, { x: ox, y: oy, w: ow, h: oh, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.4 } });
    // Badge "7" top-right
    p1.addShape(pres.ShapeType.ellipse, { x: ox + ow - 0.50, y: oy - 0.04, w: 0.44, h: 0.44, fill: { color: "FFFFFF" }, line: { color: "3B82F6", width: 1.3 } });
    p1.addText("7", { x: ox + ow - 0.50, y: oy - 0.04, w: 0.44, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: "DC2626", align: "center", valign: "middle", margin: 0, isTextBox: true });

    if (i === 0) {
      // Clean divider line separating 1 red circle from 6 green circles (zero touch/overlap!)
      p1.addShape(pres.ShapeType.line, { x: ox + 0.54, y: oy + 0.06, w: 0.52, h: 1.24, flipV: true, line: { color: "1E293B", width: 1.4 } });
    }
    dotLayouts[i].forEach(([fx, fy], di) => {
      const fill = i === 0 ? (di === 0 ? "EF4444" : "16A34A") : "FFFFFF";
      p1.addShape(pres.ShapeType.ellipse, {
        x: ox + fx * ow, y: oy + fy * oh, w: 0.30, h: 0.30,
        fill: { color: fill }, line: { color: "1E293B", width: 1.2 },
      });
    });

    // Equation below: (i+1) + [ ]
    const ey = oy + oh + 0.14;
    p1.addText(`${i + 1} +`, { x: ox + 0.54, y: ey, w: 0.68, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p1, pres, L, ox + 1.32, ey, 0.42, "");
  }

  p1.addNotes(
    "Lesson 28 Objectives: Decompose 7 into all six addition pairs, find identical visual strips, solve 7-bar fact families, interpret tape diagrams and two-step number lines, measure cm segments, and match mittens with equal expressions.\n\n" +
    "#1 Answer key: 1+6 (example), 2+5, 3+4, 4+3, 5+2, 6+1."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #2 Identical 4-Cell Strips (Fixed True Red Example!)
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 2,
    "Find and connect the matching strips with a line. How many pairs are there?",
    { isChallenge: isAdv }
  );
  kit.addCard(p2, pres, L, tx, 1.46, cardW, 7.60);

  // 4x4 grid of 4-cell strips matching exact patterns from L28 Slide 3!
  const strips = [
    [[0,0,0,1], [1,0,0,0], [0,1,0,1], [1,0,1,0]],
    [[0,1,0,0], [0,0,1,1], [1,0,0,1], [0,1,1,0]],
    [[1,1,0,0], [0,1,0,0], [1,0,1,0], [0,0,1,0]],
    [[1,1,0,0], [1,0,0,1], [0,0,1,0], [0,0,1,1]],
  ];
  const stW = 1.36, stH = 0.48, cellW = stW / 4;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const sx = tx + 0.24 + c * 1.58;
      const sy = 2.06 + r * 1.58;
      for (let k = 0; k < 4; k++) {
        p2.addShape(pres.ShapeType.rect, {
          x: sx + k * cellW, y: sy, w: cellW, h: stH,
          fill: { color: strips[r][c][k] ? "0EA5E9" : "FFFFFF" },
          line: { color: "1E293B", width: 1.2 },
        });
      }
    }
  }
  // FIXED mathematically TRUE red starter line connecting Row 3 Col 1 [1,1,0,0] to Row 4 Col 1 [1,1,0,0]!
  p2.addShape(pres.ShapeType.arc, {
    x: tx + 0.08, y: 5.46, w: 0.34, h: 1.58, angleRange: [90, 270],
    line: { color: "DC2626", width: 1.8 },
  });

  // Answer box at bottom of card (single clean line!)
  p2.addText("Total number of matching pairs:", { x: tx + 0.62, y: 8.26, w: 3.68, h: 0.46, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p2, pres, L, tx + 4.44, 8.26, 0.46, "");

  p2.addNotes(
    "#2 Answer key: There are 6 matching pairs total (and 4 unpaired strips):\n" +
    "1) [B,B,W,W]: R3C1 & R4C1 (connected in red as example - fixed from source slide which accidentally connected R1C2 to R4C1).\n" +
    "2) [W,B,W,W]: R2C1 & R3C2.\n" +
    "3) [W,W,B,B]: R2C2 & R4C4.\n" +
    "4) [B,W,W,B]: R2C3 & R4C2.\n" +
    "5) [B,W,B,W]: R1C4 & R3C3.\n" +
    "6) [W,W,B,W]: R3C4 & R4C3."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #3, #4 (Recovered Pattern Grid!)
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 3, "Solve the problems and fill in the empty squares:");
  kit.addCard(p3, pres, L, tx, 1.44, cardW, 4.72);

  const barCols = [
    { w: 6, g: 1, eqs: [["6","+","1",""], ["1","+","6",""], ["7","−","6",""], ["7","−","1",""]] },
    { w: 5, g: 2, eqs: [["5","+","2",""], ["2","+","",""],  ["7","−","5",""], ["","−","",""]] },
    { w: 4, g: 3, eqs: [["4","+","3",""], ["","+","",""],   ["7","−","4",""], ["","−","",""]] },
  ];
  barCols.forEach((bc, i) => {
    const cx = tx + 0.24 + i * 2.12;
    drawSegBar7(p3, pres, L, cx, 2.14, 1.88, bc.w, bc.g);
    bc.eqs.forEach((eq, j) => {
      drawFactRow(p3, pres, L, cx + 0.14, 2.94 + j * 0.74, eq[0], eq[1], eq[2], eq[3]);
    });
  });

  kit.addHLine(p3, pres, L, g3.cx, 6.42, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 6.60, g3.cw, 4, "Continue the pattern:");
  kit.addCard(p3, pres, L, tx, 7.06, cardW, 2.50);
  kit.addImageFit(p3, path.join(A28, "p4_pattern_grid.png"), tx + 0.14, 7.52, cardW - 0.28, 1.56);

  p3.addNotes(
    "#3 Answer key: Col 1: 6+1=7, 1+6=7, 7-6=1, 7-1=6; Col 2: 5+2=7, 2+5=7, 7-5=2, 7-2=5; Col 3: 4+3=7, 3+4=7, 7-4=3, 7-3=4.\n" +
    "#4 Pattern (recovered from hidden Z-order shapes behind the table in source slide): Green pillar + yellow diamond (with red center dot and red top triangle) + green pillar; color the outline repeat and continue across the grid."
  );

  // =========================================================
  // PAGE 4 (VERSO - CW): #5, #6
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "classwork");

  tx = kit.addPrompt(p4, pres, L, g4.cx, 0.98, g4.cw, 5, "Finish drawing the charts and fill in the empty squares:");
  kit.addCard(p4, pres, L, tx, 1.44, cardW, 4.10);

  const d5w = 1.98, d5h = 1.88, d5g = 0.16;
  const d5x0 = tx + (cardW - (3 * d5w + 2 * d5g)) / 2;
  const d5y = 1.66;

  // Box 1: 5 varied leafy/green trees + 2 bare winter trees (7 - 2 = _)
  kit.addCard(p4, pres, L, d5x0, d5y, d5w, d5h, { border: "3B82F6", radius: 0.14 });
  const pBare = path.join(A28, "tree_bare.png"), pLeaf = path.join(A28, "tree_leafy.png");
  const pBirch = path.join(A13, "p8_birch.png"), pPine = path.join(A13, "p8_pine.png");
  kit.addImageFit(p4, pBare,  d5x0 + 0.08, d5y + 0.12, 0.56, 0.72);
  kit.addImageFit(p4, pLeaf,  d5x0 + 0.70, d5y + 0.12, 0.56, 0.72);
  kit.addImageFit(p4, pBirch, d5x0 + 1.32, d5y + 0.12, 0.56, 0.72);
  kit.addImageFit(p4, pPine,  d5x0 + 0.06, d5y + 1.00, 0.46, 0.74);
  kit.addImageFit(p4, pLeaf,  d5x0 + 0.52, d5y + 1.00, 0.46, 0.74);
  kit.addImageFit(p4, pBirch, d5x0 + 0.98, d5y + 1.00, 0.46, 0.74);
  kit.addImageFit(p4, pBare,  d5x0 + 1.44, d5y + 1.00, 0.46, 0.74);
  drawTapeDiagram(p4, pres, L, d5x0 + 0.12, 4.18, 1.74, 0.30, "7", "", "?");
  p4.addText("7 − 2 =", { x: d5x0 + 0.12, y: 4.84, w: 1.06, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, d5x0 + 1.24, 4.84, 0.42, "");

  // Box 2: 1 mother hen + 4 smaller chickens (4 + 1 = _)
  const x5_2 = d5x0 + d5w + d5g;
  kit.addCard(p4, pres, L, x5_2, d5y, d5w, d5h, { border: "3B82F6", radius: 0.14 });
  kit.addImageFit(p4, path.join(A23, "hen_3.png"),   x5_2 + 0.08, d5y + 0.36, 0.86, 1.22);
  kit.addImageFit(p4, path.join(A23, "hen_1.png"),   x5_2 + 0.94, d5y + 0.14, 0.48, 0.68);
  kit.addImageFit(p4, path.join(A23, "hen_2.png"),   x5_2 + 1.44, d5y + 0.14, 0.48, 0.68);
  kit.addImageFit(p4, path.join(A23, "chick_1.png"), x5_2 + 0.94, d5y + 1.04, 0.48, 0.64);
  kit.addImageFit(p4, path.join(A23, "hen_2.png"),   x5_2 + 1.44, d5y + 1.04, 0.48, 0.64);
  drawTapeDiagram(p4, pres, L, x5_2 + 0.12, 4.18, 1.74, 0.78, "?", "", "");
  p4.addText("4 + 1 =", { x: x5_2 + 0.12, y: 4.84, w: 1.06, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, x5_2 + 1.24, 4.84, 0.42, "");

  // Box 3: 5 intact teacups + 1 broken blue cup (6 - 1 = _)
  const x5_3 = d5x0 + 2 * (d5w + d5g);
  kit.addCard(p4, pres, L, x5_3, d5y, d5w, d5h, { border: "3B82F6", radius: 0.14 });
  kit.addImageFit(p4, path.join(A24, "cup_striped.png"), x5_3 + 0.08, d5y + 0.12, 0.56, 0.68);
  kit.addImageFit(p4, path.join(A24, "cup_pink.png"),    x5_3 + 1.32, d5y + 0.12, 0.56, 0.68);
  kit.addImageFit(p4, path.join(A24, "cup_plaid.png"),   x5_3 + 0.68, d5y + 0.46, 0.58, 0.68);
  kit.addImageFit(p4, path.join(A24, "cup_teal.png"),    x5_3 + 0.08, d5y + 1.06, 0.52, 0.66);
  kit.addImageFit(p4, path.join(A24, "cup_green.png"),   x5_3 + 0.72, d5y + 1.08, 0.52, 0.66);
  kit.addImageFit(p4, path.join(A24, "cup_broken.png"),  x5_3 + 1.34, d5y + 1.02, 0.56, 0.72);
  drawTapeDiagram(p4, pres, L, x5_3 + 0.12, 4.18, 1.74, 0.22, "", "", "?");
  p4.addText("6 − 1 =", { x: x5_3 + 0.12, y: 4.84, w: 1.06, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, x5_3 + 1.24, 4.84, 0.42, "");

  kit.addHLine(p4, pres, L, g4.cx, 5.80, g4.cw);

  tx = kit.addPrompt(p4, pres, L, g4.cx, 5.98, g4.cw, 6, "Look at the number lines and calculate:", { isChallenge: isAdv });
  kit.addCard(p4, pres, L, tx, 6.44, cardW, 3.44);

  // Stacked vertically at generous 4.10" width so both number lines & labels are bold and crystal-clear!
  kit.addImageFit(p4, path.join(A28, "p6_nl_1.png"), tx + 0.16, 6.64, 4.16, 1.32);
  p4.addText("7 − 2 − 4 =", { x: tx + 4.40, y: 7.12, w: 1.48, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 15.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, tx + 5.96, 7.12, 0.44, "");

  kit.addHLine(p4, pres, L, tx + 0.24, 8.12, cardW - 0.48);

  kit.addImageFit(p4, path.join(A28, "p6_nl_2.png"), tx + 0.16, 8.26, 4.16, 1.48);
  p4.addText("4 + 3 − 5 =", { x: tx + 4.40, y: 8.78, w: 1.48, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 15.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, tx + 5.96, 8.78, 0.44, "");

  p4.addNotes(
    "#5 Answer key: 7-2=5 (label left part 2); 4+1=5 (label parts 4 and 1); 6-1=5 (label whole 6 and left part 1).\n" +
    "#6 Answer key: Left = 7 - 2 - 4 = 1; Right = 4 + 3 - 5 = 2 (fixed upside-down '+3' and duplicate '7-2-4' equation from source slide)."
  );

  // =========================================================
  // PAGE 5 (RECTO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 5);

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #1 (orig #7), HW #2 (orig #8)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 1, "Write down the answers and check if they are correct using a number line:");
  kit.addCard(p6, pres, L, tx, 1.44, cardW, 3.46);

  const eqs7 = [
    ["1 + 5 =", 0, 0], ["6 − 1 + 2 =", 1, 0], ["1 + 1 + 1 + 4 =", 2, 0],
    ["4 − 3 =", 0, 1], ["3 + 2 − 4 =", 1, 1], ["2 − 1 + 6 − 3 =", 2, 1],
  ];
  for (const [txt, col, row] of eqs7) {
    const ex = tx + 0.14 + col * 2.16;
    const ey = 1.72 + row * 0.78;
    p6.addText(txt, { x: ex, y: ey, w: 1.54, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p6, pres, L, ex + 1.60, ey, 0.42, "");
  }
  kit.addImageFit(p6, path.join(A25, "p7_nl_plain.png"), tx + 0.34, 3.58, cardW - 0.68, 1.06);

  kit.addHLine(p6, pres, L, g6.cx, 5.18, g6.cw);

  // HW #2 (orig #8): EXACT cm lengths: 3 cm, 5 cm, 6 cm, 3 cm, 7 cm!
  tx = kit.addPrompt(p6, pres, L, g6.cx, 5.36, g6.cw, 2,
    "Measure the lengths of the line segments with a centimeter ruler. Color the longest one red, and color the equal ones green:"
  );
  kit.addCard(p6, pres, L, tx, 5.94, cardW, 3.84);

  const segs8 = [
    { cm: 3, xOff: 1.98 },
    { cm: 5, xOff: 0.82 },
    { cm: 6, xOff: 0.82 },
    { cm: 3, xOff: 1.56 },
    { cm: 7, xOff: 0.42 },
  ];
  segs8.forEach((sg, i) => {
    const sy = 6.40 + i * 0.72;
    const sx = tx + sg.xOff;
    const sw = sg.cm * CM; // Exact printed physical cm!
    p6.addShape(pres.ShapeType.line, { x: sx, y: sy, w: sw, h: 0, line: { color: "1E293B", width: 1.8 } });
    p6.addShape(pres.ShapeType.line, { x: sx, y: sy - 0.10, w: 0, h: 0.20, line: { color: "1E293B", width: 1.6 } });
    p6.addShape(pres.ShapeType.line, { x: sx + sw, y: sy - 0.10, w: 0, h: 0.20, line: { color: "1E293B", width: 1.6 } });
    kit.addSignBox(p6, pres, L, tx + 5.26, sy - 0.20, 0.40, "");
    p6.addText("cm", { x: tx + 5.72, y: sy - 0.20, w: 0.50, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  });

  p6.addNotes(
    "Homework #1 (orig #7) Answer key: 1+5=6; 4-3=1; 6-1+2=7; 3+2-4=1; 1+1+1+4=7; 2-1+6-3=4.\n" +
    "Homework #2 (orig #8) Answer key (exact printed lengths): Seg 1 = 3 cm (green), Seg 2 = 5 cm, Seg 3 = 6 cm, Seg 4 = 3 cm (green), Seg 5 = 7 cm (longest -> red)."
  );

  // =========================================================
  // PAGE 7 (RECTO - HW): HW #3 (orig #9) Matching Mittens!
  // =========================================================
  const p7 = pres.addSlide({ masterName });
  const g7 = kit.addPageChrome(p7, pres, L, LESSON_NUM, LESSON_TITLE, 7, "homework");

  tx = kit.addPrompt(p7, pres, L, g7.cx, 0.98, g7.cw, 3,
    "Solve the expressions and color the mittens of each matching pair in the same color:",
    { isChallenge: isAdv }
  );
  kit.addCard(p7, pres, L, tx, 1.54, cardW, 5.20);
  kit.addImageFit(p7, path.join(A28, "p9_mittens.png"), tx + 0.16, 1.98, cardW - 0.32, 4.32);

  p7.addNotes(
    "Homework #3 (orig #9) Answer key (4 matching pairs): 2+5 = 3+4 (= 7); 7-1 = 2+4 (= 6); 1+4 = 7-2 (= 5, red example line); 7-3 = 2+2 (= 4)."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson28_Digit_and_Number_7_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, "Lessons 21-30");
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

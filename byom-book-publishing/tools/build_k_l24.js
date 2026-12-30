/**
 * Builds Kindergarten Lesson 24: Digit and Number 6. (Regular + Advanced)
 * Source: Kindergarten_Lesson 24_Digit and number 6.pptx (#1-#9)
 *   Classwork (Pages 1-3): #1-#6
 *   Homework  (Pages 4-6): Divider + HW #1-#3 (original #7-#9)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A27 = path.join(ASSETS, "l27");
const A24 = path.join(ASSETS, "l24");
const A22 = path.join(ASSETS, "l22");
const A21 = path.join(ASSETS, "l21");
const A18 = path.join(ASSETS, "l18");
const A16 = path.join(ASSETS, "l16");
const A15 = path.join(ASSETS, "l15");
const A14 = path.join(ASSETS, "l14");
const A13 = path.join(ASSETS, "l13");
const A10 = path.join(ASSETS, "l10");
const A5  = path.join(ASSETS, "l5");
const A4  = path.join(ASSETS, "l4");

const LESSON_NUM = 24;
const LESSON_TITLE = "Digit and Number 6";

function drawDieSquare(slide, pres, x, y, sz, n) {
  slide.addShape(pres.ShapeType.roundRect, {
    x, y, w: sz, h: sz, rectRadius: 0.14,
    fill: { color: "FFFFFF" }, line: { color: "3B82F6", width: 1.3 },
  });
  const coords = {
    1: [[0.5, 0.5]],
    2: [[0.26, 0.74], [0.74, 0.26]],
    3: [[0.24, 0.24], [0.5, 0.5], [0.76, 0.76]],
    4: [[0.26, 0.26], [0.74, 0.26], [0.26, 0.74], [0.74, 0.74]],
    5: [[0.24, 0.24], [0.76, 0.24], [0.5, 0.5], [0.24, 0.76], [0.76, 0.76]],
  }[n];
  const r = sz * 0.18;
  for (const [fx, fy] of coords) {
    slide.addShape(pres.ShapeType.ellipse, {
      x: x + fx * sz - r / 2, y: y + fy * sz - r / 2, w: r, h: r,
      fill: { color: "111827" }, line: { type: "none" },
    });
  }
}

function drawFactRow(slide, pres, L, x, y, a, op, b, c) {
  const sz = 0.38;
  const putToken = (val, px) => {
    if (val === "") kit.addSignBox(slide, pres, L, px, y, sz, "");
    else slide.addText(val, { x: px, y, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  };
  putToken(a, x);
  slide.addText(op, { x: x + 0.38, y, w: 0.24, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  putToken(b, x + 0.62);
  slide.addText("=", { x: x + 1.00, y, w: 0.24, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  putToken(c, x + 1.26);
}

function drawCountStrip6(slide, pres, L, x, y, w, h, crossList = []) {
  const cw = w / 6;
  for (let i = 0; i < 6; i++) {
    const cx = x + i * cw;
    slide.addShape(pres.ShapeType.rect, { x: cx, y, w: cw, h, fill: { color: "FFFFFF" }, line: { color: "3B82F6", width: 0.9 } });
    slide.addText(String(i + 1), { x: cx, y, w: cw, h, fontFace: kit.HEAD_FONT, fontSize: 11, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    if (crossList.includes(i + 1)) {
      slide.addShape(pres.ShapeType.line, { x: cx + 0.03, y: y + 0.04, w: cw - 0.06, h: h - 0.08, flipV: true, line: { color: "DC2626", width: 1.3 } });
    }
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

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1, "Draw lines and write down the answers:");
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.34, cardW, 4.02);

  const mbW = 2.02, mbH = 1.66;
  const lx = tx + 0.16, rx = tx + cardW - 0.16 - mbW;
  const ty = 2.52, by = 4.48;

  // Top-left: 3 varied cucumbers + 2 varied tomatoes (3 + 2 = 5 example!)
  kit.addCard(p1, pres, L, lx, ty, mbW, mbH, { border: "3B82F6", radius: 0.14 });
  kit.addImageFit(p1, path.join(A4,  "p11_r1c4_cucumber.png"), lx + 0.08, ty + 0.10, 0.58, 0.62);
  kit.addImageFit(p1, path.join(A22, "cucumber_2.png"),        lx + 0.72, ty + 0.08, 0.58, 0.62);
  kit.addImageFit(p1, path.join(A4,  "p11_r1c4_cucumber.png"), lx + 1.36, ty + 0.10, 0.58, 0.62);
  kit.addImageFit(p1, path.join(A15, "p11_tomato.png"),        lx + 0.30, ty + 0.88, 0.64, 0.66);
  kit.addImageFit(p1, path.join(A22, "tomato_2.png"),          lx + 1.08, ty + 0.88, 0.64, 0.66);

  // Bottom-left: 5 intact teacups + 1 broken blue teacup (6 - 1 = 5)
  kit.addCard(p1, pres, L, lx, by, mbW, mbH, { border: "3B82F6", radius: 0.14 });
  kit.addImageFit(p1, path.join(A24, "cup_pink.png"),    lx + 0.08, by + 0.10, 0.58, 0.64);
  kit.addImageFit(p1, path.join(A24, "cup_plaid.png"),   lx + 0.72, by + 0.16, 0.58, 0.64);
  kit.addImageFit(p1, path.join(A24, "cup_teal.png"),    lx + 1.36, by + 0.10, 0.58, 0.64);
  kit.addImageFit(p1, path.join(A24, "cup_green.png"),   lx + 0.08, by + 0.88, 0.58, 0.64);
  kit.addImageFit(p1, path.join(A24, "cup_broken.png"),  lx + 0.72, by + 0.90, 0.60, 0.64);
  kit.addImageFit(p1, path.join(A24, "cup_striped.png"), lx + 1.36, by + 0.88, 0.58, 0.64);

  // Top-right: 4 cars (2 green + 2 red) + 1 ship (4 + 1 = 5)
  kit.addCard(p1, pres, L, rx, ty, mbW, mbH, { border: "3B82F6", radius: 0.14 });
  kit.addImageFit(p1, path.join(A15, "p9_car_green.png"), rx + 0.12, ty + 0.08, 0.82, 0.46);
  kit.addImageFit(p1, path.join(A15, "p9_car_green.png"), rx + 1.08, ty + 0.08, 0.82, 0.46);
  kit.addImageFit(p1, path.join(A4,  "p9_car.png"),       rx + 0.12, ty + 0.58, 0.82, 0.46);
  kit.addImageFit(p1, path.join(A4,  "p9_car.png"),       rx + 1.08, ty + 0.58, 0.82, 0.46);
  kit.addImageFit(p1, path.join(A13, "p7_ship.png"),      rx + 0.52, ty + 1.06, 0.98, 0.54);

  // Bottom-right: Cohesive twig with 4 attached leaves + 2 fallen maple leaves below (= 6 leaves total -> 6 - 2 = 4!)
  kit.addCard(p1, pres, L, rx, by, mbW, mbH, { border: "3B82F6", radius: 0.14 });
  kit.addImageFit(p1, path.join(A24, "twig_4leaves.png"), rx + 0.12, by + 0.06, 1.78, 0.92);
  kit.addImageFit(p1, path.join(A21, "leaf_maple.png"),   rx + 0.26, by + 1.02, 0.54, 0.54);
  kit.addImageFit(p1, path.join(A21, "leaf_maple.png"),   rx + 1.18, by + 1.02, 0.54, 0.54);

  const eqs1 = [
    { txt: "6 − 2 =", ans: "" },
    { txt: "4 + 1 =", ans: "" },
    { txt: "6 − 1 =", ans: "" },
    { txt: "3 + 2 =", ans: "5" },
  ];
  const eqX = tx + 2.38;
  eqs1.forEach((e, i) => {
    const ey = 2.74 + i * 0.90;
    p1.addText(e.txt, { x: eqX, y: ey, w: 1.18, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 15.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p1, pres, L, eqX + 1.26, ey, 0.42, e.ans);
  });
  kit.addImageFit(p1, path.join(A24, "p1_curve.png"), lx + mbW - 0.02, 2.86, 0.50, 2.86);

  kit.addHLine(p1, pres, L, g1.cx, 6.58, g1.cw);

  // #2 Hexagon
  const tx2 = kit.addQuestionBadge(p1, pres, L, g1.cx, 6.76, 2, false);
  p1.addText([
    { text: "How many angles and sides do the following shapes have? This shape is called a ", options: { color: L.ink } },
    { text: "hexagon", options: { color: "DC2626" } },
    { text: ". Draw the second one:", options: { color: L.ink } },
  ], {
    x: tx2, y: 6.77, w: g1.rightEdge - tx2, h: 0.56,
    fontFace: kit.HEAD_FONT, fontSize: 11.4, bold: true, valign: "top", lineSpacing: 15, margin: 0, isTextBox: true,
  });
  kit.addCard(p1, pres, L, tx2, 7.36, cardW, 2.62);
  kit.addImageFit(p1, path.join(A24, "p2_hexagons.png"), tx2 + 0.18, 7.56, cardW - 0.36, 2.22);

  p1.addNotes(
    "Lesson 24 Objectives: Practice number 6 addition/subtraction, introduce the hexagon (6 angles, 6 sides), complete fact families of 6, apply two-property shape changes, match number lines, and solve a color-by-number butterfly.\n\n" +
    "#1 Answer key: 3+2=5 -> 3 cucumbers + 2 tomatoes (example); 6-2=4 -> 6 leaves (2 fallen); 4+1=5 -> 4 cars + 1 ship; 6-1=5 -> 6 cups (1 broken).\n" +
    "#2 Answer key: A hexagon has 6 angles and 6 sides. Connect dots 1-2-3-4-5-6-1 to complete the second hexagon."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 3, "Fill in the empty squares:");
  kit.addCard(p2, pres, L, tx, 1.44, cardW, 4.46);

  const diceCols = [
    { d1: 5, d2: 1, eqs: [["5","+","1",""], ["1","+","5",""], ["6","−","5",""], ["6","−","1",""]] },
    { d1: 4, d2: 2, eqs: [["4","+","2",""], ["2","+","",""],  ["6","−","4",""], ["","−","",""]] },
    { d1: 3, d2: 3, eqs: [["3","+","3",""], ["","+","",""],   ["6","−","3",""], ["","−","",""]] },
  ];
  diceCols.forEach((col, ci) => {
    const cx = tx + 0.24 + ci * 2.12;
    drawDieSquare(p2, pres, cx + 0.14, 1.72, 0.72, col.d1);
    drawDieSquare(p2, pres, cx + 1.00, 1.72, 0.72, col.d2);
    col.eqs.forEach((eq, ri) => {
      drawFactRow(p2, pres, L, cx + 0.12, 2.80 + ri * 0.72, eq[0], eq[1], eq[2], eq[3]);
    });
  });

  kit.addHLine(p2, pres, L, g2.cx, 6.18, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 6.36, g2.cw, 4,
    "Draw shapes by changing two properties (color, size, or shape) in each step:",
    { isChallenge: isAdv }
  );
  kit.addCard(p2, pres, L, tx, 6.86, cardW, 2.94);

  // Big yellow triangle -> small red triangle -> blank -> blank -> blank
  const sy4 = 7.72;
  kit.drawGeo(p2, pres, "triangle", tx + 0.20, sy4 - 0.16, 1.04, 1.12, "FDE047");
  p2.addShape(pres.ShapeType.rightArrow, { x: tx + 1.32, y: sy4 + 0.34, w: 0.42, h: 0.20, fill: { color: L.heading }, line: { type: "none" } });
  kit.drawGeo(p2, pres, "triangle", tx + 1.84, sy4 + 0.18, 0.62, 0.68, "EF4444");
  for (let i = 0; i < 3; i++) {
    const ax = tx + 2.56 + i * 1.32;
    p2.addShape(pres.ShapeType.rightArrow, { x: ax, y: sy4 + 0.34, w: 0.42, h: 0.20, fill: { color: L.heading }, line: { type: "none" } });
    kit.addCard(p2, pres, L, ax + 0.48, sy4 - 0.14, 0.78, 1.14, { border: L.inputBorder, dash: true, fill: "FAFCFF" });
  }

  p2.addNotes(
    "#3 Answer key: Col 1 (5,1): 5+1=6, 1+5=6, 6-5=1, 6-1=5; Col 2 (4,2): 4+2=6, 2+4=6, 6-4=2, 6-2=4; Col 3 (3,3): 3+3=6, 3+3=6, 6-3=3, 6-3=3.\n" +
    "#4 Sample answer: Big yellow triangle -> small red triangle (changed size & color) -> big blue triangle or big red circle (change any 2 of size/color/shape at each arrow)."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5, #6
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 5, "Solve the problems and draw lines to match each number line:", { isChallenge: isAdv });
  kit.addCard(p3, pres, L, tx, 1.44, cardW, 4.88);

  // Unmistakable matching layout (2 number lines on TOP, 4 centered equations in MIDDLE, 2 number lines on BOTTOM!)
  kit.addImageFit(p3, path.join(A24, "p5_nl_1.png"), tx + 0.12, 1.54, 3.12, 0.96);
  kit.addImageFit(p3, path.join(A24, "p5_nl_2.png"), tx + 3.36, 1.54, 3.12, 0.96);

  // Follow exact 1, 2, 3, 4 order matching NL 1 (top-left), NL 2 (top-right), NL 3 (bot-left), NL 4 (bot-right)!
  const eq5 = ["1 + 2 + 2 =", "5 − 1 − 3 =", "2 + 3 + 1 =", "5 − 2 − 2 ="];
  eq5.forEach((txt, i) => {
    const ey = 2.82 + i * 0.52;
    p3.addText(txt, { x: tx + 1.90, y: ey, w: 1.72, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p3, pres, L, tx + 3.72, ey, 0.40, "");
  });

  kit.addImageFit(p3, path.join(A24, "p5_nl_3.png"), tx + 0.12, 5.16, 3.12, 0.96);
  kit.addImageFit(p3, path.join(A24, "p5_nl_4.png"), tx + 3.36, 5.16, 3.12, 0.96);

  kit.addHLine(p3, pres, L, g3.cx, 6.58, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 6.76, g3.cw, 6, "Draw the missing objects in the empty squares without breaking the pattern:");
  kit.addCard(p3, pres, L, tx, 7.22, cardW, 2.54);

  // 4 clearly separated 3-box groups (2 groups per row: tight 0.08" inside group, wide 0.52" between groups!)
  const pRedA = path.join(A5, "p3_red_apple.png");
  const pPear = path.join(A10, "p6_1_pear.png");
  const pGrnA = path.join(A14, "p11_apple_green.png");
  const pat6 = [null, pRedA, null, pPear, pRedA, null, pPear, null, pGrnA, null, null, null];
  const boxS = 0.86, inGap = 0.08, grpGap = 0.52;
  const rowW = 6 * boxS + 4 * inGap + grpGap; // 6.00"
  const gx0 = tx + (cardW - rowW) / 2;
  for (let i = 0; i < 12; i++) {
    const r = Math.floor(i / 6), c = i % 6;
    const grp = Math.floor(c / 3), pos = c % 3;
    const bx = gx0 + grp * (3 * boxS + 2 * inGap + grpGap) + pos * (boxS + inGap);
    const by = 7.48 + r * 1.08;
    kit.addCard(p3, pres, L, bx, by, boxS, boxS, { border: "3B82F6", radius: 0.06 });
    if (pat6[i]) kit.addImageFit(p3, pat6[i], bx + 0.09, by + 0.09, boxS - 0.18, boxS - 0.18);
  }

  p3.addNotes(
    "#5 Answer key: NL1 (1+2+2=5) -> 1+2+2=5; NL2 (5-1-3=1, fixed landing dot on 1 instead of 2) -> 5-1-3=1; NL3 (2+3+1=6) -> 2+3+1=6; NL4 (5-2-2=1) -> 5-2-2=1.\n" +
    "#6 Answer key: Repeating 3-fruit cycle: [Pear, Red Apple, Green Apple] x 4."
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

  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1, "Count the objects on each picture and cross out the unnecessary numbers:");
  kit.addCard(p5, pres, L, tx, 1.44, cardW, 3.86);

  const b7w = 1.48, b7h = 2.80, b7g = 0.14;
  const b7x0 = tx + (cardW - (4 * b7w + 3 * b7g)) / 2;
  const b7y = 1.72;

  // Box 1: 3 animals (bunny, sheep, wolf) -> example crossing out 1,2,4,5,6 leaving 3
  kit.addCard(p5, pres, L, b7x0, b7y, b7w, b7h, { border: "3B82F6", radius: 0.06 });
  kit.addImageFit(p5, path.join(A18, "p6_bunny_1.png"), b7x0 + 0.08, b7y + 0.94, 0.56, 0.86);
  kit.addImageFit(p5, path.join(A22, "sheep_1.png"),    b7x0 + 0.54, b7y + 0.12, 0.86, 0.92);
  kit.addImageFit(p5, path.join(A18, "p6_wolf.png"),    b7x0 + 0.44, b7y + 1.56, 0.96, 1.06);
  drawCountStrip6(p5, pres, L, b7x0, b7y + b7h + 0.06, b7w, 0.34, [1, 2, 4, 5, 6]);

  // Box 2: 6 treats (2 chocolate bars, 3 candies, 1 strawberry)
  const x7_2 = b7x0 + (b7w + b7g);
  kit.addCard(p5, pres, L, x7_2, b7y, b7w, b7h, { border: "3B82F6", radius: 0.06 });
  kit.addImageFit(p5, path.join(A24, "chocolate.png"),       x7_2 + 0.08, b7y + 0.12, 0.62, 0.72);
  kit.addImageFit(p5, path.join(A24, "chocolate.png"),       x7_2 + 0.78, b7y + 0.24, 0.62, 0.72);
  kit.addImageFit(p5, path.join(A4,  "p9_candy.png"),        x7_2 + 0.08, b7y + 1.06, 0.50, 0.50);
  kit.addImageFit(p5, path.join(A24, "candy_blue.png"),      x7_2 + 0.52, b7y + 1.02, 0.50, 0.50);
  kit.addImageFit(p5, path.join(A4,  "p9_candy.png"),        x7_2 + 0.96, b7y + 1.24, 0.50, 0.50);
  kit.addImageFit(p5, path.join(A10, "p6_1_strawberry.png"), x7_2 + 0.38, b7y + 1.84, 0.72, 0.84);
  drawCountStrip6(p5, pres, L, x7_2, b7y + b7h + 0.06, b7w, 0.34);

  // Box 3: 4 winter clothes (2 hats, 1 sweater, 1 scarf)
  const x7_3 = b7x0 + 2 * (b7w + b7g);
  kit.addCard(p5, pres, L, x7_3, b7y, b7w, b7h, { border: "3B82F6", radius: 0.06 });
  kit.addImageFit(p5, path.join(A16, "p3_hat_pink.png"),      x7_3 + 0.08, b7y + 0.18, 0.64, 0.62);
  kit.addImageFit(p5, path.join(A16, "p3_hat.png"),           x7_3 + 0.78, b7y + 0.36, 0.62, 0.64);
  kit.addImageFit(p5, path.join(A4,  "p11_r2c1_sweater.png"), x7_3 + 0.06, b7y + 1.48, 0.76, 1.04);
  kit.addImageFit(p5, path.join(A16, "p3_scarf_red.png"),     x7_3 + 0.78, b7y + 1.48, 0.64, 1.08);
  drawCountStrip6(p5, pres, L, x7_3, b7y + b7h + 0.06, b7w, 0.34);

  // Box 4: 5 distinct bees
  const x7_4 = b7x0 + 3 * (b7w + b7g);
  kit.addCard(p5, pres, L, x7_4, b7y, b7w, b7h, { border: "3B82F6", radius: 0.06 });
  kit.addImageFit(p5, path.join(A22, "bee_1.png"),  x7_4 + 0.08, b7y + 0.16, 0.62, 0.64);
  kit.addImageFit(p5, path.join(A22, "bee_2.png"),  x7_4 + 0.80, b7y + 0.18, 0.60, 0.62);
  kit.addImageFit(p5, path.join(A22, "bee_3.png"),  x7_4 + 0.44, b7y + 1.00, 0.60, 0.62);
  kit.addImageFit(p5, path.join(A18, "p6_bee.png"), x7_4 + 0.08, b7y + 1.88, 0.62, 0.64);
  kit.addImageFit(p5, path.join(A22, "bee_1.png"),  x7_4 + 0.80, b7y + 1.88, 0.62, 0.64);
  drawCountStrip6(p5, pres, L, x7_4, b7y + b7h + 0.06, b7w, 0.34);

  kit.addHLine(p5, pres, L, g5.cx, 5.56, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 5.74, g5.cw, 2, "Continue the pattern:");
  kit.addCard(p5, pres, L, tx, 6.20, cardW, 2.50);
  kit.addImageFit(p5, path.join(A24, "p8_pattern_grid.png"), tx + 0.14, 6.66, cardW - 0.28, 1.56);

  p5.addNotes(
    "Homework #1 (orig #7) Answer key: Box 1 = 3 animals (example); Box 2 = 6 treats; Box 3 = 4 winter clothes; Box 4 = 5 bees.\n" +
    "Homework #2 (orig #8): Continue repeating yellow sun circle, green tent outline, and red square across the 24-column grid."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #3 (orig #9) Color-by-Number Butterfly!
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 3,
    "Solve the problems and color the butterfly using the color key:"
  );
  kit.addCard(p6, pres, L, tx, 1.44, cardW, 8.20);

  // Spacious butterfly coloring illustration on top + crisp horizontal color key bar at bottom!
  kit.addImageFit(p6, path.join(A24, "p9_butterfly.png"), tx + 0.18, 1.66, cardW - 0.36, 5.76);

  kit.addHLine(p6, pres, L, tx + 0.24, 7.64, cardW - 0.48);
  const keyColors = [
    ["1", "F59E0B", "Orange"],
    ["2", "FDE047", "Yellow"],
    ["3", "EF4444", "Red"],
    ["4", "16A34A", "Green"],
    ["5", "7E22CE", "Purple"],
    ["6", "0EA5E9", "Blue"],
  ];
  keyColors.forEach(([num, hex, name], i) => {
    const kx = tx + 0.26 + i * 1.04;
    p6.addShape(pres.ShapeType.roundRect, { x: kx, y: 7.90, w: 0.88, h: 0.56, rectRadius: 0.08, fill: { color: hex }, line: { color: "1E293B", width: 1.2 } });
    p6.addText(name, { x: kx, y: 8.50, w: 0.88, h: 0.28, fontFace: kit.BODY_FONT, fontSize: 9.5, bold: true, color: L.muted, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p6, pres, L, kx + 0.20, 8.84, 0.48, num);
  });

  p6.addNotes(
    "Homework #3 (orig #9) Answer key (1=Orange, 2=Yellow, 3=Red, 4=Green, 5=Purple, 6=Blue - exact original regions):\n" +
    "Upper Left Wing: 6-3=3 (Red), 1+1=2 (Yellow), 1+5=6 (Blue), 2+2=4 (Green).\n" +
    "Upper Right Wing: 5-2=3 (Red), center circle left blank matching original (color symmetrically Yellow = 2), 4+2=6 (Blue), 1+3=4 (Green).\n" +
    "Lower Left Wing: 4-1=3 (Red), 3+3=6 (Blue), 6-5=1 (Orange), 2+2=4 (Green).\n" +
    "Lower Right Wing: 2+1=3 (Red), 5+1=6 (Blue), 3-2=1 (Orange), 5-1=4 (Green).\n" +
    "Body: 2+3=5 (Purple)."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson24_Digit_and_Number_6_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, "Lessons 21-30");
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

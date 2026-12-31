/**
 * Builds Kindergarten Lesson 46: Repetition. (Regular + Advanced)
 * Source: Kindergarten_Lesson 46_Repetition.pptx (#1-#6)
 *   Classwork (Pages 1-3): #1-#4
 *   Homework  (Pages 4-5): Divider + HW #1-#2 (original #5-#6)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A46 = path.join(ASSETS, "l46");
const A43 = path.join(ASSETS, "l43");
const A41 = path.join(ASSETS, "l41");
const A37 = path.join(ASSETS, "l37");
const A15 = path.join(ASSETS, "l15");

const LESSON_NUM = 46;
const LESSON_TITLE = "Repetition";
const LESSON_FOLDER = "Lessons 41-50";

function drawPartBar(slide, pres, L, x, y, w, topTxt, leftTxt, rightTxt) {
  kit.addImageFit(slide, path.join(A43, "part_bar_arc.png"), x, y - 0.30, w, 0.34);
  slide.addShape(pres.ShapeType.line, { x, y: y + 0.04, w, h: 0, line: { color: "1E293B", width: 1.5 } });
  slide.addShape(pres.ShapeType.line, { x, y: y - 0.02, w: 0, h: 0.12, line: { color: "1E293B", width: 1.5 } });
  slide.addShape(pres.ShapeType.line, { x: x + w * 0.45, y: y - 0.02, w: 0, h: 0.12, line: { color: "1E293B", width: 1.5 } });
  slide.addShape(pres.ShapeType.line, { x: x + w, y: y - 0.02, w: 0, h: 0.12, line: { color: "1E293B", width: 1.5 } });
  if (topTxt) {
    slide.addText(topTxt, { x, y: y - 0.56, w, h: 0.24, fontFace: kit.HEAD_FONT, fontSize: 11, bold: true, color: L.heading, align: "center", margin: 0, isTextBox: true });
  }
  if (leftTxt) {
    slide.addText(leftTxt, { x, y: y + 0.14, w: w * 0.45, h: 0.24, fontFace: kit.HEAD_FONT, fontSize: 11, bold: true, color: L.heading, align: "center", margin: 0, isTextBox: true });
  }
  if (rightTxt) {
    slide.addText(rightTxt, { x: x + w * 0.45, y: y + 0.14, w: w * 0.55, h: 0.24, fontFace: kit.HEAD_FONT, fontSize: 11, bold: true, color: L.heading, align: "center", margin: 0, isTextBox: true });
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
  // PAGE 1 (RECTO - CW): Opener + #1 Diagrams & Equations + #2 Stars + NL
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Finish drawing the diagrams and fill in the empty squares:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.38, cardW, 3.68);

  const bw1 = 1.96, bg1 = 0.16, bx0 = tx + (cardW - (3 * bw1 + 2 * bg1)) / 2;
  const x1_2 = bx0 + bw1 + bg1, x1_3 = bx0 + 2 * (bw1 + bg1);

  // Box 1: 1 red car + 1 green car + 3 sailboats -> 2 + 3 = [ ]
  kit.addCard(p1, pres, L, bx0, 2.54, bw1, 1.72, { border: "38BDF8", fill: "EFF6FF", radius: 0.12 });
  kit.addImageFit(p1, path.join(A46, "car_red.png"),    bx0 + 0.14, 2.66, 0.78, 0.56);
  kit.addImageFit(p1, path.join(A15, "p9_car_green.png"),  bx0 + 1.02, 2.64, 0.80, 0.58);
  kit.addImageFit(p1, path.join(A37, "ship_sail.png"),  bx0 + 0.08, 3.38, 0.56, 0.74);
  kit.addImageFit(p1, path.join(A37, "ship_sail.png"),  bx0 + 0.70, 3.38, 0.56, 0.74);
  kit.addImageFit(p1, path.join(A37, "ship_sail.png"),  bx0 + 1.32, 3.38, 0.56, 0.74);
  drawPartBar(p1, pres, L, bx0 + 0.18, 4.90, bw1 - 0.36, "?", "", "");
  p1.addText("2 + 3 =", { x: bx0 + 0.18, y: 5.44, w: 0.98, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p1, pres, L, bx0 + 1.24, 5.44, 0.40, "");

  // Box 2: 3 whole red apples + 4 bitten apples -> 7 - 4 = [ ]
  kit.addCard(p1, pres, L, x1_2, 2.54, bw1, 1.72, { border: "38BDF8", fill: "EFF6FF", radius: 0.12 });
  kit.addImageFit(p1, path.join(A46, "apple_whole.png"),  x1_2 + 0.10, 2.66, 0.44, 0.56);
  kit.addImageFit(p1, path.join(A46, "apple_whole.png"),  x1_2 + 0.62, 2.86, 0.44, 0.56);
  kit.addImageFit(p1, path.join(A46, "apple_whole.png"),  x1_2 + 0.14, 3.48, 0.44, 0.56);
  kit.addImageFit(p1, path.join(A46, "apple_bitten.png"), x1_2 + 1.06, 2.64, 0.42, 0.54);
  kit.addImageFit(p1, path.join(A46, "apple_bitten.png"), x1_2 + 1.48, 2.74, 0.42, 0.54);
  kit.addImageFit(p1, path.join(A46, "apple_bitten.png"), x1_2 + 0.88, 3.52, 0.42, 0.54);
  kit.addImageFit(p1, path.join(A46, "apple_bitten.png"), x1_2 + 1.42, 3.50, 0.42, 0.54);
  drawPartBar(p1, pres, L, x1_2 + 0.18, 4.90, bw1 - 0.36, "", "", "?");
  p1.addText("7 − 4 =", { x: x1_2 + 0.18, y: 5.44, w: 0.98, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p1, pres, L, x1_2 + 1.24, 5.44, 0.40, "");

  // Box 3: 1 blue jug + 6 varied cups -> 6 + 1 = [ ]
  kit.addCard(p1, pres, L, x1_3, 2.54, bw1, 1.72, { border: "38BDF8", fill: "EFF6FF", radius: 0.12 });
  kit.addImageFit(p1, path.join(A46, "jug_blue.png"),        x1_3 + 0.08, 2.74, 0.62, 1.06);
  kit.addImageFit(p1, path.join(A46, "cup_blue_saucer.png"), x1_3 + 0.72, 2.66, 0.52, 0.48);
  kit.addImageFit(p1, path.join(A46, "mug_pink.png"),        x1_3 + 1.34, 2.64, 0.48, 0.48);
  kit.addImageFit(p1, path.join(A46, "mug_pink.png"),        x1_3 + 0.78, 3.16, 0.46, 0.46);
  kit.addImageFit(p1, path.join(A46, "cup_blue_saucer.png"), x1_3 + 1.32, 3.18, 0.52, 0.46);
  kit.addImageFit(p1, path.join(A46, "cup_blue_saucer.png"), x1_3 + 0.70, 3.66, 0.52, 0.46);
  kit.addImageFit(p1, path.join(A46, "mug_pink.png"),        x1_3 + 1.34, 3.66, 0.48, 0.46);
  drawPartBar(p1, pres, L, x1_3 + 0.18, 4.90, bw1 - 0.36, "?", "", "");
  p1.addText("6 + 1 =", { x: x1_3 + 0.18, y: 5.44, w: 0.98, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p1, pres, L, x1_3 + 1.24, 5.44, 0.40, "");

  kit.addHLine(p1, pres, L, g1.cx, 6.28, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.46, g1.cw, 2,
    "Replace the stars with + or - symbols. Check your answers using the number line:"
  );
  kit.addCard(p1, pres, L, tx, 7.00, cardW, 2.74);

  const drawStarUnits = (ex, ey, terms, unit, res) => {
    p1.addText(`${terms[0]} ${unit}`, { x: ex, y: ey, w: 0.68, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    p1.addShape(pres.ShapeType.star5, { x: ex + 0.72, y: ey + 0.06, w: 0.26, h: 0.26, fill: { color: "FACC15" }, line: { color: "1E293B", width: 1.0 } });
    p1.addText(`${terms[1]} ${unit}`, { x: ex + 1.00, y: ey, w: 0.64, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    p1.addShape(pres.ShapeType.star5, { x: ex + 1.66, y: ey + 0.06, w: 0.26, h: 0.26, fill: { color: "FACC15" }, line: { color: "1E293B", width: 1.0 } });
    p1.addText(`${terms[2]} ${unit} = ${res} ${unit}`, { x: ex + 1.94, y: ey, w: 1.30, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "left", valign: "middle", margin: 0, isTextBox: true });
  };
  drawStarUnits(tx + 0.10, 7.36, [5, 4, 6], "kg", 7);
  drawStarUnits(tx + 3.36, 7.36, [10, 6, 5], "cm", 9);
  kit.addImageFit(p1, path.join(A41, "p4_nl_0_10.png"), tx + 0.66, 8.28, 5.28, 1.24);

  p1.addNotes(
    "Page 1 - Classwork (#1-#2):\n" +
    "- #1: 2+3=5 (parts 2, 3 -> whole 5); 7-4=3 (whole 7, parts 4, 3); 6+1=7 (parts 6, 1 -> whole 7).\n" +
    "- #2: 5 kg - 4 kg + 6 kg = 7 kg; 10 cm - 6 cm + 5 cm = 9 cm."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 Which Objects Are More / Fewer & By How Many?
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 3,
    "Which objects are more and which are fewer? Fill in the numbers and comparison signs:"
  );
  kit.addCard(p2, pres, L, tx, 1.54, cardW, 7.60);

  // Group 1: 4 keys (1 blue, 3 brass) vs 5 locks (3 brass, 2 blue)
  const drawPairPanel = (px, leftFn, rightFn, lVal, signVal, rVal) => {
    kit.addCard(p2, pres, L, px, 1.84, 0.96, 5.80, { border: "38BDF8", fill: "EFF6FF", radius: 0.14 });
    kit.addCard(p2, pres, L, px + 1.06, 1.84, 0.96, 5.80, { border: "38BDF8", fill: "EFF6FF", radius: 0.14 });
    leftFn(px);
    rightFn(px + 1.06);
    kit.addSignBox(p2, pres, L, px + 0.24, 7.98, 0.44, lVal);
    kit.addSignBox(p2, pres, L, px + 0.78, 7.98, 0.44, signVal);
    kit.addSignBox(p2, pres, L, px + 1.32, 7.98, 0.44, rVal);
  };

  drawPairPanel(tx + 0.20,
    (lx) => {
      kit.addImageFit(p2, path.join(A46, "key_blue.png"),  lx + 0.10, 2.08, 0.76, 0.86);
      kit.addImageFit(p2, path.join(A46, "key_brass.png"), lx + 0.10, 3.44, 0.76, 0.86);
      kit.addImageFit(p2, path.join(A46, "key_brass.png"), lx + 0.10, 4.80, 0.76, 0.86);
      kit.addImageFit(p2, path.join(A46, "key_brass.png"), lx + 0.10, 6.16, 0.76, 0.86);
    },
    (rx) => {
      kit.addImageFit(p2, path.join(A46, "lock_brass.png"), rx + 0.12, 2.02, 0.68, 0.84);
      kit.addImageFit(p2, path.join(A46, "lock_brass.png"), rx + 0.22, 3.06, 0.68, 0.84);
      kit.addImageFit(p2, path.join(A46, "lock_blue.png"),  rx + 0.12, 4.10, 0.68, 0.84);
      kit.addImageFit(p2, path.join(A46, "lock_brass.png"), rx + 0.22, 5.18, 0.68, 0.84);
      kit.addImageFit(p2, path.join(A46, "lock_blue.png"),  rx + 0.12, 6.26, 0.68, 0.84);
    },
    "4", "<", ""
  );

  // Group 2: 4 orange ping-pong balls vs 2 paddles (red & black)
  drawPairPanel(tx + 2.30,
    (lx) => {
      kit.addImageFit(p2, path.join(A46, "ball_orange.png"), lx + 0.14, 2.24, 0.64, 0.64);
      kit.addImageFit(p2, path.join(A46, "ball_orange.png"), lx + 0.20, 3.54, 0.64, 0.64);
      kit.addImageFit(p2, path.join(A46, "ball_orange.png"), lx + 0.12, 4.86, 0.64, 0.64);
      kit.addImageFit(p2, path.join(A46, "ball_orange.png"), lx + 0.20, 6.18, 0.64, 0.64);
    },
    (rx) => {
      kit.addImageFit(p2, path.join(A46, "paddle_red.png"),   rx + 0.08, 2.94, 0.80, 1.06);
      kit.addImageFit(p2, path.join(A46, "paddle_black.png"), rx + 0.08, 4.94, 0.80, 1.06);
    },
    "", "", ""
  );

  // Group 3: 3 black chess pieces vs 6 checkers (3 white, 3 black, staggered like L46 Slide 3!)
  drawPairPanel(tx + 4.40,
    (lx) => {
      kit.addImageFit(p2, path.join(A46, "chess_rook.png"),   lx + 0.16, 2.18, 0.64, 1.32);
      kit.addImageFit(p2, path.join(A46, "chess_king.png"),   lx + 0.16, 3.92, 0.64, 1.48);
      kit.addImageFit(p2, path.join(A46, "chess_knight.png"), lx + 0.16, 5.76, 0.64, 1.36);
    },
    (rx) => {
      kit.addImageFit(p2, path.join(A46, "checker_white.png"), rx + 0.08, 1.98, 0.56, 0.46);
      kit.addImageFit(p2, path.join(A46, "checker_black.png"), rx + 0.30, 2.86, 0.56, 0.46);
      kit.addImageFit(p2, path.join(A46, "checker_white.png"), rx + 0.08, 3.74, 0.56, 0.46);
      kit.addImageFit(p2, path.join(A46, "checker_white.png"), rx + 0.30, 4.62, 0.56, 0.46);
      kit.addImageFit(p2, path.join(A46, "checker_black.png"), rx + 0.08, 5.50, 0.56, 0.46);
      kit.addImageFit(p2, path.join(A46, "checker_black.png"), rx + 0.30, 6.38, 0.56, 0.46);
    },
    "", "", ""
  );

  p2.addNotes(
    "Page 2 - Classwork #3:\n" +
    "- Keys & Locks: 4 < 5 (1 more lock than key).\n" +
    "- Ping-Pong Balls & Paddles: 4 > 2 (2 more balls than paddles).\n" +
    "- Chess Pieces & Checkers: 3 < 6 (3 more checkers than chess pieces)."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #4 Draw Missing Shapes & Equations
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.08, g3.cw, 4,
    "Draw the missing shapes and fill in the empty squares:"
  );
  kit.addCard(p3, pres, L, tx, 1.64, cardW, 7.20);

  const drawBoxRow4 = (ry, op1, drawA, drawB, drawC, eqTokens) => {
    const bw = 1.30, bh = 0.72;
    const xA = tx + 0.16, xB = xA + 1.54, xC = xB + 1.54;
    kit.addCard(p3, pres, L, xA, ry, bw, bh, { border: "38BDF8", fill: "FFFFFF", radius: 0.10 });
    p3.addText(op1, { x: xA + bw, y: ry, w: 0.24, h: bh, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addCard(p3, pres, L, xB, ry, bw, bh, { border: "38BDF8", fill: "FFFFFF", radius: 0.10 });
    p3.addText("=", { x: xB + bw, y: ry, w: 0.24, h: bh, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addCard(p3, pres, L, xC, ry, bw, bh, { border: "38BDF8", fill: "FFFFFF", radius: 0.10 });
    if (drawA) drawA(xA, ry);
    if (drawB) drawB(xB, ry);
    if (drawC) drawC(xC, ry);

    // Right equation
    const ex = tx + 4.84, sz = 0.38, ey = ry + 0.16;
    const [t1, o, t2, t3] = eqTokens;
    const put = (v, px) => {
      if (v === "") kit.addSignBox(p3, pres, L, px, ey, sz, "");
      else p3.addText(v, { x: px, y: ey, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    };
    put(t1, ex);
    p3.addText(o, { x: ex + 0.38, y: ey, w: 0.20, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    put(t2, ex + 0.58);
    p3.addText("=", { x: ex + 0.96, y: ey, w: 0.20, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    put(t3, ex + 1.18);
  };

  // Row 1: 4 green circles + 4 red triangles = [ ] -> 4 + [] = []
  drawBoxRow4(2.14, "+",
    (x, y) => { for (let i = 0; i < 4; i++) kit.drawGeo(p3, pres, "circle", x + 0.08 + i * 0.29, y + 0.22, 0.26, 0.26, "16A34A"); },
    (x, y) => { for (let i = 0; i < 4; i++) kit.drawGeo(p3, pres, "triangle", x + 0.08 + i * 0.29, y + 0.22, 0.26, 0.26, "EF4444"); },
    null, ["4", "+", "", ""]
  );

  // Row 2: [ ] + 3 blue flags = 2 flowers + 3 blue flags -> [] + [] = 5
  const drawFlag = (x, y) => {
    p3.addShape(pres.ShapeType.line, { x, y: y + 0.04, w: 0, h: 0.34, line: { color: "1E293B", width: 1.4 } });
    p3.addShape(pres.ShapeType.rect, { x, y: y + 0.04, w: 0.18, h: 0.14, fill: { color: "2563EB" }, line: { color: "1E293B", width: 1.0 } });
  };
  const drawFlowerTiny = (x, y, col) => {
    kit.drawGeo(p3, pres, "circle", x, y + 0.06, 0.20, 0.20, col);
    kit.drawGeo(p3, pres, "circle", x + 0.06, y + 0.12, 0.08, 0.08, "FACC15");
  };
  drawBoxRow4(3.74, "+",
    null,
    (x, y) => { for (let i = 0; i < 3; i++) drawFlag(x + 0.22 + i * 0.36, y + 0.16); },
    (x, y) => {
      drawFlowerTiny(x + 0.08, y + 0.20, "EC4899");
      drawFlowerTiny(x + 0.32, y + 0.20, "EC4899");
      for (let i = 0; i < 3; i++) drawFlag(x + 0.62 + i * 0.22, y + 0.16);
    },
    ["", "+", "", "5"]
  );

  // Row 3: 3 blue sq + 4 yellow circles - 3 blue sq + 1 yellow circle = [ ] (7 - 4 = 3)
  drawBoxRow4(5.48, "−",
    (x, y) => {
      for (let i = 0; i < 3; i++) kit.drawGeo(p3, pres, "square", x + 0.05 + i * 0.17, y + 0.27, 0.15, 0.15, "2563EB");
      for (let i = 0; i < 4; i++) kit.drawGeo(p3, pres, "circle", x + 0.57 + i * 0.17, y + 0.27, 0.15, 0.15, "FACC15");
    },
    (x, y) => {
      for (let i = 0; i < 3; i++) kit.drawGeo(p3, pres, "square", x + 0.12 + i * 0.26, y + 0.24, 0.22, 0.22, "2563EB");
      kit.drawGeo(p3, pres, "circle", x + 0.94, y + 0.24, 0.22, 0.22, "FACC15");
    },
    null, ["", "−", "", ""]
  );

  // Row 4: [ ] - 4 purple pentagons = 3 blue ovals -> [] - [] = [] (7 - 4 = 3)
  drawBoxRow4(7.24, "−",
    null,
    (x, y) => { for (let i = 0; i < 4; i++) kit.drawGeo(p3, pres, "pentagon", x + 0.09 + i * 0.28, y + 0.24, 0.24, 0.24, "7E22CE"); },
    (x, y) => { for (let i = 0; i < 3; i++) kit.drawGeo(p3, pres, "oval", x + 0.12 + i * 0.36, y + 0.24, 0.30, 0.22, "0284C7"); },
    ["", "−", "", ""]
  );

  p3.addNotes(
    "Page 3 - Classwork #4:\n" +
    "- Row 1: draw 4 green circles + 4 red triangles -> 4 + 4 = 8.\n" +
    "- Row 2: draw 2 pink flowers -> 2 + 3 = 5.\n" +
    "- Row 3: draw 3 yellow circles -> 7 - 4 = 3.\n" +
    "- Row 4: draw 4 purple pentagons + 3 blue ovals -> 7 - 4 = 3."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #5) + or - Impossible + HW #2 (orig #6) Pencil Pattern
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1,
    "Replace the stars with + or - symbols if possible. Cross out any impossible equations:",
    { isChallenge: isAdv }
  );
  kit.addCard(p5, pres, L, tx, 1.54, cardW, 3.60);

  const starGrid = [
    ["10", "0", "0"],  ["6", "3", "9"],  ["4", "3", "0"],
    ["7",  "2", "9"],  ["9", "1", "9"],  ["7", "0", "0"],
    ["3",  "5", "8"],  ["8", "8", "0"],  ["0", "8", "8"],
  ];
  starGrid.forEach(([a, b, c], idx) => {
    const col = idx % 3, row = Math.floor(idx / 3);
    const sx = tx + 0.36 + col * 2.12, sy = 1.88 + row * 1.00;
    p5.addText(a, { x: sx, y: sy, w: 0.42, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    p5.addShape(pres.ShapeType.star5, { x: sx + 0.48, y: sy + 0.05, w: 0.28, h: 0.28, fill: { color: "FACC15" }, line: { color: "1E293B", width: 1.0 } });
    p5.addText(`${b}  =  ${c}`, { x: sx + 0.80, y: sy, w: 0.96, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "left", valign: "middle", margin: 0, isTextBox: true });
  });

  kit.addHLine(p5, pres, L, g5.cx, 5.40, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 5.60, g5.cw, 2, "Continue the pattern:");
  kit.addCard(p5, pres, L, tx, 6.08, cardW, 2.34);
  kit.addImageFit(p5, path.join(A46, "p6_pattern_grid.png"), tx + 0.14, 6.30, cardW - 0.28, 1.90);

  p5.addNotes(
    "Page 5 - Homework (#1-#2):\n" +
    "- HW #1 (orig #5): Valid solutions: 7+2=9, 3+5=8, 6+3=9, 8-8=0, 0+8=8. Cross out impossible equations: 10*0=0, 9*1=9, 4*3=0, 7*0=0.\n" +
    "- HW #2 (orig #6): Repeat alternating red and green pencils across the grid."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson46_Repetition_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

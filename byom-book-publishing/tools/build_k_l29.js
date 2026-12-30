/**
 * Builds Kindergarten Lesson 29: Heavier and Lighter - Measurement and Comparison of Weight. (Regular + Advanced)
 * Source: Kindergarten_Lesson 29_Heavier and lighter_measurement and comparision of weight.pptx (#1-#9)
 *   Classwork (Pages 1-4): #1-#6
 *   Homework  (Pages 5-7): Divider + HW #1-#3 (original #7-#9)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A29 = path.join(ASSETS, "l29");
const A25 = path.join(ASSETS, "l25");
const A23 = path.join(ASSETS, "l23");
const A22 = path.join(ASSETS, "l22");
const A16 = path.join(ASSETS, "l16");
const A15 = path.join(ASSETS, "l15");
const A14 = path.join(ASSETS, "l14");
const A13 = path.join(ASSETS, "l13");
const A12 = path.join(ASSETS, "l12");
const A10 = path.join(ASSETS, "l10");
const A7  = path.join(ASSETS, "l7");
const A5  = path.join(ASSETS, "l5");
const A4  = path.join(ASSETS, "l4");

const LESSON_NUM = 29;
const LESSON_TITLE = "Heavier and Lighter: Measurement and Comparison of Weight";

function drawDomino(slide, pres, x, y, w, h, leftN, rightN) {
  const hw = w / 2;
  slide.addShape(pres.ShapeType.rect, { x, y, w: hw, h, fill: { color: "FDBA74" }, line: { color: "1E293B", width: 1.2 } });
  slide.addShape(pres.ShapeType.rect, { x: x + hw, y, w: hw, h, fill: { color: "FDBA74" }, line: { color: "1E293B", width: 1.2 } });
  const pipPos = {
    1: [[0.5, 0.5]],
    2: [[0.26, 0.74], [0.74, 0.26]],
    3: [[0.24, 0.76], [0.5, 0.5], [0.76, 0.24]],
    4: [[0.26, 0.26], [0.74, 0.26], [0.26, 0.74], [0.74, 0.74]],
    5: [[0.24, 0.24], [0.76, 0.24], [0.5, 0.5], [0.24, 0.76], [0.76, 0.76]],
    6: [[0.25, 0.22], [0.75, 0.22], [0.25, 0.50], [0.75, 0.50], [0.25, 0.78], [0.75, 0.78]],
  };
  const r = Math.min(hw, h) * 0.17;
  for (const [ox, n] of [[x, leftN], [x + hw, rightN]]) {
    for (const [fx, fy] of pipPos[n]) {
      slide.addShape(pres.ShapeType.ellipse, { x: ox + fx * hw - r / 2, y: y + fy * h - r / 2, w: r, h: r, fill: { color: "111827" }, line: { type: "none" } });
    }
  }
}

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

function drawTape3(slide, pres, L, x, y, w, f1, f2, l1, l2, l3) {
  slide.addShape(pres.ShapeType.line, { x, y, w, h: 0, line: { color: "1E293B", width: 1.5 } });
  const x1 = x + w * f1, x2 = x + w * f2;
  for (const vx of [x, x1, x2, x + w]) {
    slide.addShape(pres.ShapeType.line, { x: vx, y: y - 0.08, w: 0, h: 0.16, line: { color: "1E293B", width: 1.4 } });
  }
  slide.addShape(pres.ShapeType.arc, { x, y: y - 0.20, w, h: 0.40, angleRange: [180, 360], line: { color: "475569", width: 1.1 } });
  slide.addText("?", { x, y: y - 0.46, w, h: 0.24, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  slide.addText(l1, { x, y: y + 0.06, w: w * f1, h: 0.24, fontFace: kit.HEAD_FONT, fontSize: 12.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  slide.addText(l2, { x: x1, y: y + 0.06, w: w * (f2 - f1), h: 0.24, fontFace: kit.HEAD_FONT, fontSize: 12.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  slide.addText(l3, { x: x2, y: y + 0.06, w: w * (1 - f2), h: 0.24, fontFace: kit.HEAD_FONT, fontSize: 12.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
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

  // Give generous breathing room below 2-line Lesson 29 opener title!
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 2.18, g1.cw, 1, "Who is heavier, and who is lighter?");
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.62, cardW, 3.52);
  kit.addImageFit(p1, path.join(A29, "p1_seesaws.png"), tx + 0.16, 2.76, cardW - 0.32, 3.24);

  kit.addHLine(p1, pres, L, g1.cx, 6.38, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.56, g1.cw, 2, "Which one is extra? Explain your answer:");
  kit.addCard(p1, pres, L, tx, 7.02, cardW, 2.70);

  const flying5 = [
    path.join(A29, "owl.png"),
    path.join(A22, "bee_1.png"),
    path.join(A23, "hummingbird.png"),
    path.join(A23, "bird_blue.png"),
    path.join(A23, "bird_swallow.png"),
  ];
  flying5.forEach((fp, i) => {
    kit.addImageFit(p1, fp, tx + 0.14 + i * 1.28, 7.42, 1.18, 1.90);
  });

  p1.addNotes(
    "Lesson 29 Objectives: Introduce weight comparison (heavier, lighter, equal mass) with seesaws and balance scales, spot errors in shape equations, match 7-domino fact families, classify shapes by attribute, and solve 3-addend tape diagrams.\n\n" +
    "#1 Discussion: Left seesaw: the rabbit is heavier than one hedgehog (rabbit goes down, hedgehog goes up). Right seesaw: two hedgehogs balance one rabbit (equal weight!).\n" +
    "#2 Answer key: The honeybee is extra (it is an insect with 6 legs, while the other four are birds)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 Compare Cubes by Mass (Mechanically Exact Balance Scales!)
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 3, "Compare the cubes by mass using <, =, or > signs:");
  kit.addCard(p2, pres, L, tx, 1.44, cardW, 8.20);

  const scales3 = [
    {
      x: tx + 0.22, y: 1.74, scaleImg: "scale_left_down.png", dyL: 0.103, dyR: -0.102,
      iconL: path.join(A13, "p8_pine.png"), iconR: path.join(A14, "p11_apple_green.png"),
      topSign: ">",
    },
    {
      x: tx + 3.40, y: 1.74, scaleImg: "scale_level.png", dyL: 0.0, dyR: 0.0,
      iconL: path.join(A13, "p8_pine.png"), iconR: path.join(A16, "p4_house_small.png"),
      topSign: "=",
    },
    {
      x: tx + 0.22, y: 5.72, scaleImg: "scale_right_down.png", dyL: -0.102, dyR: 0.103,
      iconL: path.join(A12, "p4_flower_pink.png"), iconR: path.join(A16, "p7_mush_red_1.png"),
      topSign: "<",
    },
    {
      x: tx + 3.40, y: 5.72, scaleImg: "scale_left_down.png", dyL: 0.103, dyR: -0.102,
      iconL: path.join(A12, "p4_flower_pink.png"), iconR: path.join(A7, "p9_icon_flag.png"),
      topSign: ">",
    },
  ];
  for (const sc of scales3) {
    kit.addCard(p2, pres, L, sc.x, sc.y, 2.98, 3.64, { border: "3B82F6", radius: 0.16 });
    // Balance scale base (upgraded shaded vintage scale)
    kit.addImageFit(p2, path.join(A29, sc.scaleImg), sc.x + 0.18, sc.y + 0.86, 2.62, 1.00);
    // Left cube sitting dead-flush on brushed silver left pan
    const lcx = sc.x + 0.46, lcy = sc.y + 0.58 + sc.dyL;
    p2.addShape(pres.ShapeType.roundRect, { x: lcx, y: lcy, w: 0.64, h: 0.64, rectRadius: 0.06, fill: { color: "F8FAFC" }, line: { color: "334155", width: 1.4 } });
    kit.addImageFit(p2, sc.iconL, lcx + 0.07, lcy + 0.07, 0.50, 0.50);
    // Right cube sitting dead-flush on brushed silver right pan
    const rcx = sc.x + 1.88, rcy = sc.y + 0.58 + sc.dyR;
    p2.addShape(pres.ShapeType.roundRect, { x: rcx, y: rcy, w: 0.64, h: 0.64, rectRadius: 0.06, fill: { color: "F8FAFC" }, line: { color: "334155", width: 1.4 } });
    kit.addImageFit(p2, sc.iconR, rcx + 0.07, rcy + 0.07, 0.50, 0.50);

    // Two comparison rows below scale (Row 1 filled, Row 2 reversed blank!)
    const row1Y = sc.y + 2.12, row2Y = sc.y + 2.82;
    for (const [ry, iL, iR, sgn] of [[row1Y, sc.iconL, sc.iconR, sc.topSign], [row2Y, sc.iconR, sc.iconL, ""]]) {
      kit.addCard(p2, pres, L, sc.x + 0.52, ry, 0.50, 0.50, { border: "3B82F6", radius: 0.04 });
      kit.addImageFit(p2, iL, sc.x + 0.58, ry + 0.06, 0.38, 0.38);
      kit.addSignBox(p2, pres, L, sc.x + 1.24, ry + 0.03, 0.44, sgn);
      kit.addCard(p2, pres, L, sc.x + 1.90, ry, 0.50, 0.50, { border: "3B82F6", radius: 0.04 });
      kit.addImageFit(p2, iR, sc.x + 1.96, ry + 0.06, 0.38, 0.38);
    }
  }

  p2.addNotes(
    "#3 Answer key (fixed all 4 scale tilts to mechanically match the true inequality/equality):\n" +
    "Top-left: Pine > Apple -> Apple < Pine.\n" +
    "Top-right: Pine = House (level pans!) -> House = Pine.\n" +
    "Bottom-left: Flower < Mushroom -> Mushroom > Flower.\n" +
    "Bottom-right: Flower > Flag -> Flag < Flower."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #4, #5
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 4, "Find the mistakes in the shape equations and fix them:", { isChallenge: isAdv });
  kit.addCard(p3, pres, L, tx, 1.44, cardW, 4.30);

  const drawShapeBox = (slide, x, y, w, h, shapes) => {
    kit.addCard(slide, pres, L, x, y, w, h, { border: "3B82F6", radius: 0.12 });
    const sz = 0.34, sp = 0.07;
    const totalW = shapes.length * sz + (shapes.length - 1) * sp;
    let sx = x + (w - totalW) / 2;
    const sy = y + (h - sz) / 2;
    for (const [k, c] of shapes) {
      kit.drawGeo(slide, pres, k, sx, sy, sz, sz, c);
      sx += sz + sp;
    }
  };
  const errRows = [
    {
      y: 1.84, op: "+",
      L: [["triangle","2563EB"],["triangle","2563EB"]], lw: 1.24,
      M: [["circle","EF4444"],["triangle","2563EB"]], mw: 1.24,
      R: [["triangle","2563EB"],["triangle","2563EB"],["triangle","2563EB"],["triangle","2563EB"],["circle","EF4444"]], rw: 2.34,
    },
    {
      y: 3.16, op: "−",
      L: [["square","16A34A"],["square","16A34A"],["circle","FDE047"],["circle","FDE047"]], lw: 1.98,
      M: [["circle","FDE047"],["circle","FDE047"]], mw: 1.20,
      R: [["square","16A34A"],["circle","FDE047"]], rw: 1.24,
    },
    {
      y: 4.48, op: "−",
      L: [["circle","EF4444"],["circle","EF4444"],["circle","EF4444"],["square","16A34A"],["triangle","2563EB"]], lw: 2.34,
      M: [["circle","EF4444"],["square","16A34A"]], mw: 1.18,
      R: [["circle","EF4444"],["circle","EF4444"],["square","16A34A"]], rw: 1.56,
    },
  ];
  for (const er of errRows) {
    const lx = tx + 0.24;
    const opX = lx + er.lw + 0.04;
    const mx = opX + 0.34;
    const eqX = mx + er.mw + 0.04;
    const rx = eqX + 0.34;
    drawShapeBox(p3, lx, er.y, er.lw, 0.78, er.L);
    p3.addText(er.op, { x: opX, y: er.y, w: 0.30, h: 0.78, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    drawShapeBox(p3, mx, er.y, er.mw, 0.78, er.M);
    p3.addText("=", { x: eqX, y: er.y, w: 0.30, h: 0.78, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    drawShapeBox(p3, rx, er.y, er.rw, 0.78, er.R);
  }

  kit.addHLine(p3, pres, L, g3.cx, 6.04, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 6.22, g3.cw, 5, "Continue the pattern:");
  kit.addCard(p3, pres, L, tx, 6.68, cardW, 2.50);
  kit.addImageFit(p3, path.join(A29, "p5_pattern_grid.png"), tx + 0.14, 7.14, cardW - 0.28, 1.56);

  p3.addNotes(
    "#4 Answer key (intentional errors for students to fix):\n" +
    "Row 1: 2 blue triangles + (1 red circle + 1 blue triangle) should equal 3 blue triangles + 1 red circle (cross out 1 extra blue triangle on the right).\n" +
    "Row 2: (2 green squares + 2 yellow circles) - 2 yellow circles should leave 2 green squares (replace the yellow circle on the right with a green square).\n" +
    "Row 3: (3 red circles + 1 green square + 1 blue triangle) - (1 red circle + 1 green square) should leave 2 red circles + 1 blue triangle (replace the green square on the right with a blue triangle).\n" +
    "#5 Pattern: Trace and continue alternating blue sailboat and green potted flower with red blossom."
  );

  // =========================================================
  // PAGE 4 (VERSO - CW): #6 Draw Lines & Fill Fact Families for 7
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "classwork");

  tx = kit.addPrompt(p4, pres, L, g4.cx, 0.98, g4.cw, 6, "Draw lines to match each picture with its domino, then fill in the empty squares:");
  kit.addCard(p4, pres, L, tx, 1.56, cardW, 8.06);

  const b6w = 1.98, b6h = 1.96, b6g = 0.16;
  const b6x0 = tx + (cardW - (3 * b6w + 2 * b6g)) / 2;
  const b6y = 1.82;

  // Box 1: FIXED 2 onions + 5 yellow peppers (= 7, matching 2+5 domino!)
  kit.addCard(p4, pres, L, b6x0, b6y, b6w, b6h, { border: "3B82F6", radius: 0.14 });
  kit.addImageFit(p4, path.join(A12, "p5_onion1.png"), b6x0 + 0.08, b6y + 0.14, 0.56, 0.72);
  kit.addImageFit(p4, path.join(A12, "p5_onion2.png"), b6x0 + 0.08, b6y + 1.04, 0.56, 0.72);
  const pPep = path.join(A4, "p11_r3c4_pepper.png");
  kit.addImageFit(p4, pPep, b6x0 + 0.68, b6y + 0.12, 0.44, 0.62);
  kit.addImageFit(p4, pPep, b6x0 + 1.12, b6y + 0.12, 0.44, 0.62);
  kit.addImageFit(p4, pPep, b6x0 + 1.50, b6y + 0.64, 0.44, 0.62);
  kit.addImageFit(p4, pPep, b6x0 + 0.74, b6y + 1.12, 0.44, 0.62);
  kit.addImageFit(p4, pPep, b6x0 + 1.24, b6y + 1.22, 0.44, 0.62);

  // Box 2: 6 bowling pins + 1 black bowling ball (= 7, matching 1+6 domino!)
  const x6_2 = b6x0 + b6w + b6g;
  kit.addCard(p4, pres, L, x6_2, b6y, b6w, b6h, { border: "3B82F6", radius: 0.14 });
  const pPin = path.join(A29, "bowling_pin.png");
  for (let i = 0; i < 3; i++) {
    kit.addImageFit(p4, pPin, x6_2 + 0.10 + i * 0.36, b6y + 0.16, 0.34, 0.80);
    kit.addImageFit(p4, pPin, x6_2 + 0.22 + i * 0.36, b6y + 0.96, 0.34, 0.80);
  }
  kit.addImageFit(p4, path.join(A29, "bowling_ball.png"), x6_2 + 1.26, b6y + 0.94, 0.62, 0.66);

  // Box 3: 3 pineapples + 4 varied pears (= 7, matching 3+4 domino!)
  const x6_3 = b6x0 + 2 * (b6w + b6g);
  kit.addCard(p4, pres, L, x6_3, b6y, b6w, b6h, { border: "3B82F6", radius: 0.14 });
  const pPine = path.join(A14, "p11_pineapple.png"), pPear1 = path.join(A10, "p6_1_pear.png"), pPear2 = path.join(A25, "pear_2.png");
  kit.addImageFit(p4, pPine,  x6_3 + 0.12, b6y + 0.10, 0.48, 0.82);
  kit.addImageFit(p4, pPine,  x6_3 + 0.08, b6y + 1.00, 0.48, 0.82);
  kit.addImageFit(p4, pPine,  x6_3 + 0.56, b6y + 0.88, 0.48, 0.82);
  kit.addImageFit(p4, pPear1, x6_3 + 1.04, b6y + 0.14, 0.44, 0.68);
  kit.addImageFit(p4, pPear2, x6_3 + 1.48, b6y + 0.16, 0.44, 0.68);
  kit.addImageFit(p4, pPear2, x6_3 + 1.06, b6y + 1.06, 0.44, 0.68);
  kit.addImageFit(p4, pPear1, x6_3 + 1.48, b6y + 1.08, 0.44, 0.68);

  // 3 Dominoes & Fact Families below (shuffled intentionally so students draw matching lines!)
  const domCols = [
    { x: b6x0, d: [1, 6], eqs: [["1","+","6",""], ["6","+","",""], ["7","−","1",""], ["","−","",""]] },
    { x: x6_2, d: [3, 4], eqs: [["3","+","4",""], ["","+","",""],  ["7","−","3",""], ["","−","",""]] }, // Fixed 4th row to subtraction!
    { x: x6_3, d: [5, 2], eqs: [["2","+","5",""], ["","+","",""],  ["7","−","2",""], ["","−","",""]] },
  ];
  for (const dc of domCols) {
    drawDomino(p4, pres, dc.x + 0.30, 4.78, 1.38, 0.68, dc.d[0], dc.d[1]);
    dc.eqs.forEach((eq, j) => {
      drawFactRow(p4, pres, L, dc.x + 0.22, 5.96 + j * 0.82, eq[0], eq[1], eq[2], eq[3]);
    });
  }

  p4.addNotes(
    "#6 Answer key:\n" +
    "Box 1 (2 onions + 5 peppers - fixed from 4 peppers in source) -> Domino 5|2 (2+5=7, 5+2=7, 7-2=5, 7-5=2).\n" +
    "Box 2 (6 pins + 1 ball) -> Domino 1|6 (1+6=7, 6+1=7, 7-1=6, 7-6=1).\n" +
    "Box 3 (3 pineapples + 4 pears) -> Domino 3|4 (3+4=7, 4+3=7, 7-3=4, 7-4=3; fixed middle 4th row sign to '-')."
  );

  // =========================================================
  // PAGE 5 (RECTO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 5);

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #1 (orig #7) Grouped Shapes
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 1, "On what basis are the shapes grouped in each picture? Fill in the empty squares:", { isChallenge: isAdv });
  kit.addCard(p6, pres, L, tx, 1.56, cardW, 7.60);

  kit.addImageFit(p6, path.join(A29, "p7_grouped_shapes.png"), tx + 0.16, 1.94, cardW - 0.32, 2.04);

  const gCols = [
    { lbl: "By Size",  eqs: [["6","+","1",""], ["1","+","",""], ["7","−","6",""], ["","−","",""]] },
    { lbl: "By Color", eqs: [["5","+","2",""], ["","+","",""],  ["7","−","5",""], ["","−","",""]] },
    { lbl: "By Shape", eqs: [["4","+","3",""], ["","+","",""],  ["7","−","4",""], ["","−","",""]] },
  ];
  gCols.forEach((gc, i) => {
    const cx = tx + 0.32 + i * 2.12;
    gc.eqs.forEach((eq, j) => {
      drawFactRow(p6, pres, L, cx, 4.72 + j * 0.96, eq[0], eq[1], eq[2], eq[3]);
    });
  });

  p6.addNotes(
    "Homework #1 (orig #7) Answer key:\n" +
    "Left (grouped by SIZE: 1 large vs 6 small): 6+1=7, 1+6=7, 7-6=1, 7-1=6.\n" +
    "Middle (grouped by COLOR: 2 red vs 5 blue): 5+2=7, 2+5=7, 7-5=2, 7-2=5.\n" +
    "Right (grouped by SHAPE: 4 triangles vs 3 circles): 4+3=7, 3+4=7, 7-4=3, 7-3=4."
  );

  // =========================================================
  // PAGE 7 (RECTO - HW): HW #2 (orig #8), HW #3 (orig #9)
  // =========================================================
  const p7 = pres.addSlide({ masterName });
  const g7 = kit.addPageChrome(p7, pres, L, LESSON_NUM, LESSON_TITLE, 7, "homework");

  tx = kit.addPrompt(p7, pres, L, g7.cx, 0.98, g7.cw, 2, "Finish drawing the charts and fill in the empty squares:");
  kit.addCard(p7, pres, L, tx, 1.44, cardW, 4.30);

  const d8w = 1.98, d8h = 1.90, d8g = 0.16;
  const d8x0 = tx + (cardW - (3 * d8w + 2 * d8g)) / 2;
  const d8y = 1.66;

  // Box 1: 1 wide jug + 2 clay pots + 3 tall amphoras (1 + 2 + 3 = 6)
  kit.addCard(p7, pres, L, d8x0, d8y, d8w, d8h, { border: "3B82F6", radius: 0.14 });
  const pAmp = path.join(A29, "jug_amphora.png"), pPot = path.join(A29, "pot_clay.png");
  kit.addImageFit(p7, pAmp, d8x0 + 0.08, d8y + 0.14, 0.42, 0.68);
  kit.addImageFit(p7, pAmp, d8x0 + 0.56, d8y + 0.18, 0.42, 0.68);
  kit.addImageFit(p7, pAmp, d8x0 + 1.04, d8y + 0.12, 0.42, 0.68);
  kit.addImageFit(p7, pPot, d8x0 + 0.12, d8y + 1.08, 0.52, 0.62);
  kit.addImageFit(p7, pPot, d8x0 + 0.70, d8y + 1.10, 0.52, 0.62);
  kit.addImageFit(p7, path.join(A29, "jug_wide.png"), d8x0 + 1.24, d8y + 0.88, 0.68, 0.90);
  drawTape3(p7, pres, L, d8x0 + 0.10, 4.24, 1.78, 0.18, 0.50, "1", "2", "3");
  p7.addText("1 + 2 + 3 =", { x: d8x0 + 0.04, y: 4.96, w: 1.32, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p7, pres, L, d8x0 + 1.40, 4.96, 0.40, "");

  // Box 2: FIXED 1 red apple + 2 strawberries + 4 cherries (1 + 2 + 4 = 7!)
  const x8_2 = d8x0 + d8w + d8g;
  kit.addCard(p7, pres, L, x8_2, d8y, d8w, d8h, { border: "3B82F6", radius: 0.14 });
  kit.addImageFit(p7, path.join(A10, "p6_2_cherries.png"),   x8_2 + 0.10, d8y + 0.12, 0.58, 0.66);
  kit.addImageFit(p7, path.join(A10, "p6_2_cherries.png"),   x8_2 + 0.64, d8y + 0.14, 0.58, 0.66);
  kit.addImageFit(p7, path.join(A5,  "p3_red_apple.png"),    x8_2 + 1.24, d8y + 0.36, 0.64, 0.72);
  kit.addImageFit(p7, path.join(A10, "p6_1_strawberry.png"), x8_2 + 0.18, d8y + 1.06, 0.52, 0.66);
  kit.addImageFit(p7, path.join(A10, "p6_1_strawberry.png"), x8_2 + 0.84, d8y + 1.06, 0.52, 0.66);
  drawTape3(p7, pres, L, x8_2 + 0.10, 4.24, 1.78, 0.16, 0.44, "1", "2", "4");
  const draw3AddBlank = (bx) => {
    const sz = 0.32, py = 5.00;
    kit.addSignBox(p7, pres, L, bx + 0.04, py, sz, "");
    p7.addText("+", { x: bx + 0.36, y: py, w: 0.18, h: sz, fontFace: kit.HEAD_FONT, fontSize: 12.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p7, pres, L, bx + 0.54, py, sz, "");
    p7.addText("+", { x: bx + 0.86, y: py, w: 0.18, h: sz, fontFace: kit.HEAD_FONT, fontSize: 12.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p7, pres, L, bx + 1.04, py, sz, "");
    p7.addText("=", { x: bx + 1.36, y: py, w: 0.20, h: sz, fontFace: kit.HEAD_FONT, fontSize: 12.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p7, pres, L, bx + 1.58, py, sz, "");
  };
  draw3AddBlank(x8_2);

  // Box 3: 1 yellow pepper + 3 varied tomatoes + 3 varied cucumbers (1 + 3 + 3 = 7)
  const x8_3 = d8x0 + 2 * (d8w + d8g);
  kit.addCard(p7, pres, L, x8_3, d8y, d8w, d8h, { border: "3B82F6", radius: 0.14 });
  const pTom1 = path.join(A15, "p11_tomato.png"), pTom2 = path.join(A22, "tomato_2.png");
  const pCuc1 = path.join(A4, "p11_r1c4_cucumber.png"), pCuc2 = path.join(A22, "cucumber_2.png");
  kit.addImageFit(p7, pTom1, x8_3 + 0.08, d8y + 0.12, 0.46, 0.48);
  kit.addImageFit(p7, path.join(A4, "p11_r3c4_pepper.png"), x8_3 + 0.58, d8y + 0.16, 0.48, 0.64);
  kit.addImageFit(p7, pCuc1, x8_3 + 1.12, d8y + 0.10, 0.76, 0.46);
  kit.addImageFit(p7, pCuc2, x8_3 + 1.12, d8y + 0.62, 0.76, 0.46);
  kit.addImageFit(p7, pTom2, x8_3 + 0.10, d8y + 1.10, 0.46, 0.48);
  kit.addImageFit(p7, pCuc1, x8_3 + 0.62, d8y + 1.24, 0.72, 0.46);
  kit.addImageFit(p7, pTom1, x8_3 + 1.40, d8y + 1.22, 0.46, 0.48);
  drawTape3(p7, pres, L, x8_3 + 0.10, 4.24, 1.78, 0.16, 0.58, "1", "3", "3");
  draw3AddBlank(x8_3);

  kit.addHLine(p7, pres, L, g7.cx, 6.04, g7.cw);

  tx = kit.addPrompt(p7, pres, L, g7.cx, 6.22, g7.cw, 3, "Continue the pattern:");
  kit.addCard(p7, pres, L, tx, 6.68, cardW, 2.50);
  kit.addImageFit(p7, path.join(A29, "p9_pattern_grid.png"), tx + 0.14, 7.14, cardW - 0.28, 1.56);

  p7.addNotes(
    "Homework #2 (orig #8) Answer key: Box 1: 1+2+3=6 (1 jug + 2 pots + 3 amphoras); Box 2: 1+2+4=7 (1 red apple + 2 strawberries + 4 cherries, fixed from 2 apples in source so count equals 7); Box 3: 1+3+3=7 (1 yellow pepper + 3 tomatoes + 3 cucumbers).\n" +
    "Homework #3 (orig #9): Alternate yellow star and blue star atop green fir trees across the grid."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson29_Heavier_and_Lighter_Weight_Comparison_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, "Lessons 21-30");
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

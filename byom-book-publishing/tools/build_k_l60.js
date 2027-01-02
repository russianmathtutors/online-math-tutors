/**
 * Builds Kindergarten Lesson 60: Addition and subtraction. (Regular + Advanced)
 * Source: Kindergarten_Lesson 60_Addition and subtraction.pptx (#1-#7)
 *   Classwork (Pages 1-3): #1-#5
 *   Homework  (Pages 4-5): Divider + HW #1-#2 (orig #6-#7)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A60 = path.join(ASSETS, "l60");
const A55 = path.join(ASSETS, "l55");
const A51 = path.join(ASSETS, "l51");
const A50 = path.join(ASSETS, "l50");
const A30 = path.join(ASSETS, "l30");

const LESSON_NUM = 60;
const LESSON_TITLE = "Addition and subtraction";
const LESSON_FOLDER = "Lessons 51-60";

const BAG_TIE = path.join(ASSETS, "brand", "bag_tie.png");
function drawBag(slide, pres, x, y, w, h, border = "3B82F6") {
  slide.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.12, fill: { color: "FFFFFF" }, line: { color: border, width: 1.2 } });
  kit.addImageFit(slide, BAG_TIE, x + w / 2 - 0.14, y - 0.10, 0.28, 0.14);
}

function drawEqBags(slide, pres, L, x, y, bw, bh, op, fnL, fnM, fnR) {
  drawBag(slide, pres, x, y, bw, bh);
  slide.addText(op, { x: x + bw, y, w: 0.30, h: bh, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawBag(slide, pres, x + bw + 0.30, y, bw, bh);
  slide.addText("=", { x: x + bw * 2 + 0.30, y, w: 0.30, h: bh, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawBag(slide, pres, x + bw * 2 + 0.60, y, bw, bh);
  if (fnL) fnL(x, y);
  if (fnM) fnM(x + bw + 0.30, y);
  if (fnR) fnR(x + bw * 2 + 0.60, y);
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1 (Part-Whole Oval + 4 Bags) + #2 (Owl Sign Equations)
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Study the whole split into two parts and fill in the four related addition and subtraction bags:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.48, cardW, 3.30);

  kit.addImageFit(p1, path.join(A51, "boy_pointing.png"), tx + 0.14, 2.74, 1.24, 2.25);

  // Split oval [1G■ | 2Y○, 1G○] above 4 empty equation bags
  p1.addShape(pres.ShapeType.ellipse, { x: tx + 1.88, y: 2.66, w: 3.10, h: 0.78, fill: { color: "EFF6FF" }, line: { color: "3B82F6", width: 1.4 } });
  p1.addShape(pres.ShapeType.line, { x: tx + 3.24, y: 2.68, w: 0, h: 0.74, line: { color: "3B82F6", width: 1.2 } });
  kit.drawGeo(p1, pres, "square", tx + 2.42, 2.90, 0.30, 0.30, "22C55E");
  kit.drawGeo(p1, pres, "circle", tx + 3.48, 2.90, 0.28, 0.28, "FACC15");
  kit.drawGeo(p1, pres, "circle", tx + 3.92, 2.90, 0.28, 0.28, "FACC15");
  kit.drawGeo(p1, pres, "circle", tx + 4.36, 2.90, 0.28, 0.28, "22C55E");

  // Two columns x two rows of equation bags with clean center gutter: Top-Left prefilled [G■] + [2Y○, G○] = [] matching L60 Slide 2!
  drawEqBags(p1, pres, L, tx + 1.42, 3.74, 0.56, 0.70, "+",
    (bx, by) => { kit.drawGeo(p1, pres, "square", bx + 0.16, by + 0.23, 0.24, 0.24, "22C55E"); },
    (bx, by) => {
      kit.drawGeo(p1, pres, "circle", bx + 0.06, by + 0.14, 0.16, 0.16, "22C55E");
      kit.drawGeo(p1, pres, "circle", bx + 0.30, by + 0.14, 0.16, 0.16, "FACC15");
      kit.drawGeo(p1, pres, "circle", bx + 0.18, by + 0.38, 0.16, 0.16, "FACC15");
    },
    null
  );
  drawEqBags(p1, pres, L, tx + 4.10, 3.74, 0.56, 0.70, "+", null, null, null);
  drawEqBags(p1, pres, L, tx + 1.42, 4.78, 0.56, 0.70, "-", null, null, null);
  drawEqBags(p1, pres, L, tx + 4.10, 4.78, 0.56, 0.70, "-", null, null, null);

  kit.addHLine(p1, pres, L, g1.cx, 6.02, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.22, g1.cw, 2,
    "Write '+' or '-' inside the box and fill in the empty bag:"
  );
  kit.addCard(p1, pres, L, tx, 6.76, cardW, 3.14);
  kit.addImageFit(p1, path.join(A55, "owl.png"), tx + 5.10, 6.96, 1.32, 1.65);

  // Row A: [2G○] [ ] [3 O△] = []
  drawBag(p1, pres, tx + 0.24, 7.12, 1.18, 0.88);
  kit.drawGeo(p1, pres, "circle", tx + 0.42, 7.42, 0.28, 0.28, "22C55E");
  kit.drawGeo(p1, pres, "circle", tx + 0.88, 7.42, 0.28, 0.28, "22C55E");
  kit.addSignBox(p1, pres, L, tx + 1.54, 7.36, 0.40, "");
  drawBag(p1, pres, tx + 2.06, 7.12, 1.18, 0.88);
  kit.drawGeo(p1, pres, "triangle", tx + 2.22, 7.22, 0.24, 0.24, "F97316");
  kit.drawGeo(p1, pres, "triangle", tx + 2.66, 7.22, 0.24, 0.24, "F97316");
  kit.drawGeo(p1, pres, "triangle", tx + 2.44, 7.58, 0.24, 0.24, "F97316");
  p1.addText("=", { x: tx + 3.28, y: 7.12, w: 0.34, h: 0.88, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawBag(p1, pres, tx + 3.66, 7.12, 1.32, 0.88);

  // Row B: [4 O_rects, 3 O○] [ ] [3 O○] = [4 O_rects]
  drawBag(p1, pres, tx + 0.24, 8.58, 1.36, 0.96);
  for (let i = 0; i < 4; i++) kit.drawGeo(p1, pres, "rect", tx + 0.36 + i * 0.28, 8.70, 0.20, 0.14, "F97316");
  for (let i = 0; i < 3; i++) kit.drawGeo(p1, pres, "circle", tx + 0.44 + i * 0.34, 9.04, 0.22, 0.22, "F97316");
  kit.addSignBox(p1, pres, L, tx + 1.72, 8.86, 0.40, "");
  drawBag(p1, pres, tx + 2.24, 8.58, 1.18, 0.96);
  for (let i = 0; i < 3; i++) kit.drawGeo(p1, pres, "circle", tx + 2.38 + i * 0.32, 8.94, 0.22, 0.22, "F97316");
  p1.addText("=", { x: tx + 3.46, y: 8.58, w: 0.34, h: 0.96, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawBag(p1, pres, tx + 3.84, 8.58, 1.36, 0.96);
  for (let i = 0; i < 4; i++) kit.drawGeo(p1, pres, "rect", tx + 3.96 + i * 0.28, 8.94, 0.20, 0.14, "F97316");

  p1.addNotes(
    "Page 1 - Classwork #1 & #2 Answer Key:\n" +
    "- #1: Part A (1G■) + Part B (2Y○, 1G○) = Whole; Part B + Part A = Whole; Whole - Part A = Part B; Whole - Part B = Part A.\n" +
    "- #2: Top: '+' (2 green circles + 3 orange triangles = all 5 shapes). Bottom: '-' (subtracting 3 orange circles leaves 4 orange rectangles)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 (Girl on Books Fact Family) + #4 (4 Autumn Scenes 2+4=6)
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.02, g2.cw, 3,
    "Fill in the missing shapes in each bag and circle the equations that describe the pictures:"
  );
  kit.addCard(p2, pres, L, tx, 1.66, cardW, 2.74);
  kit.addImageFit(p2, path.join(A60, "girl_on_books.png"), tx + 0.16, 1.84, 1.44, 2.38);

  // [G■, Y■] + [] = [G■, Y■, Y△]  |  [] - [Y△] = [G■, Y■]
  drawEqBags(p2, pres, L, tx + 1.82, 1.94, 1.04, 0.78, "+",
    (bx, by) => { kit.drawGeo(p2, pres, "square", bx + 0.20, by + 0.26, 0.26, 0.26, "22C55E"); kit.drawGeo(p2, pres, "square", bx + 0.56, by + 0.26, 0.26, 0.26, "FACC15"); },
    null,
    (bx, by) => { kit.drawGeo(p2, pres, "square", bx + 0.12, by + 0.26, 0.24, 0.24, "22C55E"); kit.drawGeo(p2, pres, "square", bx + 0.42, by + 0.26, 0.24, 0.24, "FACC15"); kit.drawGeo(p2, pres, "triangle", bx + 0.72, by + 0.26, 0.24, 0.24, "FACC15"); }
  );
  drawEqBags(p2, pres, L, tx + 1.82, 2.94, 1.04, 0.78, "-",
    null,
    (bx, by) => kit.drawGeo(p2, pres, "triangle", bx + 0.40, by + 0.26, 0.24, 0.24, "FACC15"),
    (bx, by) => { kit.drawGeo(p2, pres, "square", bx + 0.20, by + 0.26, 0.26, 0.26, "22C55E"); kit.drawGeo(p2, pres, "square", bx + 0.56, by + 0.26, 0.26, 0.26, "FACC15"); }
  );
  ["3 - 1 = 2", "1 + 2 = 3", "2 + 1 = 3"].forEach((eq, i) => {
    const ex = tx + 1.84 + i * 1.48;
    kit.addCard(p2, pres, L, ex, 3.84, 1.32, 0.42, { border: "60A5FA", fill: "EFF6FF" });
    p2.addText(eq, { x: ex, y: 3.84, w: 1.32, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  });

  kit.addHLine(p2, pres, L, g2.cx, 4.62, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.82, g2.cw, 4,
    "Create the problems using the pictures. Solve them and connect with the matching equalities:",
    { isChallenge: isAdv }
  );
  kit.addCard(p2, pres, L, tx, 5.44, cardW, 4.46);

  // Four clearly framed autumn story panels matching ORIG L60 Slide 4 (6-4=2, 2+4=6, 4+2=6, 6-2=4)
  const panels60 = [
    ["scene_leaves_2_4.png",    tx + 0.22, 5.58],
    ["scene_mushrooms_2_4.png", tx + 3.40, 5.58],
    ["scene_hedgehogs_4_2.png", tx + 0.22, 7.34],
    ["scene_trees_4_2.png",     tx + 3.40, 7.34],
  ];
  panels60.forEach(([fn, px, py]) => {
    kit.addCard(p2, pres, L, px, py, 2.98, 1.62, { border: "CBD5E1", fill: "FFFFFF" });
    kit.addImageFit(p2, path.join(A60, fn), px + 0.10, py + 0.06, 2.78, 1.50);
  });

  ["2 + 4 = 6", "4 + 2 = 6", "6 - 2 = 4", "6 - 4 = 2"].forEach((eq, i) => {
    const ex = tx + 0.32 + i * 1.56;
    kit.addCard(p2, pres, L, ex, 9.20, 1.36, 0.50, { border: "60A5FA", fill: "EFF6FF" });
    p2.addText(eq, { x: ex, y: 9.20, w: 1.36, h: 0.50, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  });

  p2.addNotes(
    "Page 2 - Classwork #3 & #4 Answer Key:\n" +
    "- #3: Missing bag in row 1 is [1 yellow triangle]; row 2 starts with whole [G■, Y■, Y△]. Top matches 2 + 1 = 3; bottom matches 3 - 1 = 2.\n" +
    "- #4: Falling leaves = 6 - 4 = 2 (6 leaves, 4 fell, 2 left on branch); Mushrooms = 2 + 4 = 6 (2 orange + 4 brown); Hedgehogs = 4 + 2 = 6 (4 on left + 2 on right); Pine trees = 6 - 2 = 4 (6 trees, 2 cut down, 4 standing)."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5 (4 Produce Number Sequences)
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.02, g3.cw, 5,
    "Find the pattern rule for each sequence and connect the empty circles to the matching numbers:",
    { isChallenge: isAdv }
  );
  kit.addCard(p3, pres, L, tx, 1.66, cardW, 7.60);

  const drawSeq = (sx, sy, imgFile, imgTop, vals) => {
    const imgY = imgTop ? sy : sy + 0.68;
    const rowY = imgTop ? sy + 1.05 : sy;
    kit.addImageFit(p3, path.join(A60, imgFile), sx + 0.72, imgY, 1.56, 0.92);
    vals.forEach((v, i) => {
      const cx = sx + i * 0.37;
      p3.addShape(pres.ShapeType.ellipse, { x: cx, y: rowY, w: 0.34, h: 0.34, fill: { color: v ? "EFF6FF" : "FFFFFF" }, line: { color: "3B82F6", width: 1.0, dashType: v ? "solid" : "dash" } });
      if (v) p3.addText(v, { x: cx, y: rowY - 0.01, w: 0.34, h: 0.34, fontFace: kit.HEAD_FONT, fontSize: 11, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    });
  };
  drawSeq(tx + 0.22, 1.98, "carrot.png",   true,  ["9","8","7","6","5","4","",""]);
  drawSeq(tx + 3.44, 1.98, "cabbage.png",  true,  ["9","1","8","1","7","1","",""]);

  // Center 0..10 reference circles
  for (let n = 0; n <= 10; n++) {
    const cx = tx + 0.34 + n * 0.54;
    p3.addShape(pres.ShapeType.ellipse, { x: cx, y: 5.14, w: 0.46, h: 0.46, fill: { color: "F8FAFC" }, line: { color: "1E293B", width: 1.1 } });
    p3.addText(String(n), { x: cx, y: 5.13, w: 0.46, h: 0.46, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  }

  drawSeq(tx + 0.22, 7.20, "bananas.png",  false, ["10","1","9","2","8","3","",""]);
  drawSeq(tx + 3.44, 7.20, "cherries.png", false, ["3","4","5","6","7","8","",""]);

  p3.addNotes(
    "Page 3 - Classwork #5 Answer Key:\n" +
    "- Carrots (-1): 9, 8, 7, 6, 5, 4 -> 3, 2.\n" +
    "- Cabbage (decreasing with 1 separator): 9, 1, 8, 1, 7, 1 -> 6, 1.\n" +
    "- Bananas (two interleaved sequences -1 and +1): 10, 1, 9, 2, 8, 3 -> 7, 4.\n" +
    "- Cherries (+1): 3, 4, 5, 6, 7, 8 -> 9, 10."
  );

  // =========================================================
  // PAGE 4 (HOMEWORK DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (+ - = Row) + HW #2 (3 Plums & 2 Apples 4 Equalities)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.02, g5.cw, 1,
    "Continue the symbol row following the repeating pattern:"
  );
  kit.addCard(p5, pres, L, tx, 1.54, cardW, 1.38);

  const sym12 = ["+", "-", "=", "+", "-", "=", "", "", "", "", "", ""];
  sym12.forEach((s, i) => {
    kit.addSignBox(p5, pres, L, tx + 0.24 + i * 0.51, 2.02, 0.44, s);
  });

  kit.addHLine(p5, pres, L, g5.cx, 3.16, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 3.36, g5.cw, 2,
    "Create all four possible equalities (two additions and two subtractions) for the fruits below:",
    { isChallenge: isAdv }
  );
  kit.addCard(p5, pres, L, tx, 3.96, cardW, 5.86);

  // 3 plums + 2 red apples displayed cleanly across top
  const plum = path.join(A50, "plum.png");
  const rApple = path.join(A30, "apple_red.png");
  [
    [plum,   tx + 0.88, 4.30],
    [rApple, tx + 1.94, 4.24],
    [plum,   tx + 3.04, 4.30],
    [plum,   tx + 4.10, 4.30],
    [rApple, tx + 5.14, 4.24],
  ].forEach(([fp, fx, fy]) => {
    kit.addImageFit(p5, fp, fx, fy, 0.72, 0.78);
  });

  // Left: 2 subtraction equations ([ ] - [ ] = [ ]); Right: 2 addition equations ([ ] + [ ] = [ ])
  [5.96, 7.66].forEach((ry) => {
    drawEqBags(p5, pres, L, tx + 0.20, ry, 0.80, 0.94, "-", null, null, null);
    drawEqBags(p5, pres, L, tx + 3.44, ry, 0.80, 0.94, "+", null, null, null);
  });

  p5.addNotes(
    "Page 5 - Homework #1 & #2 Answer Key:\n" +
    "- #1: Repeat (+, -, =) twice more: +, -, =, +, -, =.\n" +
    "- #2: Fruits = 3 purple plums + 2 red apples (5 total). Equalities: 3 + 2 = 5, 2 + 3 = 5, 5 - 3 = 2, 5 - 2 = 3 (draw matching plums and apples inside the bags)."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson${LESSON_NUM}_Addition_and_Subtraction_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  await kit.saveClean(pres, kit.outPathFor(levelKey, fn, LESSON_FOLDER));
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
  console.log(`Built L${LESSON_NUM} Regular + Advanced.`);
})();

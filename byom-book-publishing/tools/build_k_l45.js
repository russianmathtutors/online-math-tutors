/**
 * Builds Kindergarten Lesson 45: Repetition. (Regular + Advanced)
 * Source: Kindergarten_Lesson 45_Repetition.pptx (#1-#10)
 *   Classwork (Pages 1-3): #1-#7
 *   Homework  (Pages 4-6): Divider + HW #1-#3 (original #8-#10)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A45 = path.join(ASSETS, "l45");
const A41 = path.join(ASSETS, "l41");

const LESSON_NUM = 45;
const LESSON_TITLE = "Repetition";
const LESSON_FOLDER = "Lessons 41-50";

function drawHouseFloors(slide, pres, L, x, y, roofCol, total, leftNums) {
  const w = 1.24, rh = 0.44, fh = 0.34;
  slide.addShape(pres.ShapeType.triangle, { x, y, w, h: rh, fill: { color: roofCol }, line: { color: "1E293B", width: 1.2 } });
  slide.addText(String(total), {
    x: x + w * 0.25, y: y + 0.14, w: w * 0.50, h: 0.28,
    fontFace: kit.HEAD_FONT, fontSize: 12.5, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0, isTextBox: true,
  });
  const hw = w / 2;
  leftNums.forEach((n, i) => {
    const ry = y + rh + i * fh;
    slide.addShape(pres.ShapeType.rect, { x, y: ry, w: hw, h: fh, fill: { color: "F8FAFC" }, line: { color: "1E293B", width: 1.1 } });
    slide.addText(String(n), { x, y: ry, w: hw, h: fh, fontFace: kit.HEAD_FONT, fontSize: 12.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    slide.addShape(pres.ShapeType.rect, { x: x + hw, y: ry, w: hw, h: fh, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.1 } });
  });
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1 Number Houses (2..9)
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Write the missing numbers in empty cells so that the given number of people live on each floor:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.46, cardW, 7.20);

  // Top row: Houses 2, 3, 4, 5
  drawHouseFloors(p1, pres, L, tx + 0.34, 2.74, "EF4444", 2, [1]);
  drawHouseFloors(p1, pres, L, tx + 1.90, 2.74, "F59E0B", 3, [1, 2]);
  drawHouseFloors(p1, pres, L, tx + 3.46, 2.74, "0284C7", 4, [1, 2, 3]);
  drawHouseFloors(p1, pres, L, tx + 5.02, 2.74, "06B6D4", 5, [1, 2, 3, 4]);

  // Bottom row: Houses 6, 7, 8, 9
  drawHouseFloors(p1, pres, L, tx + 0.34, 5.20, "EAB308", 6, [1, 2, 3, 4, 5]);
  drawHouseFloors(p1, pres, L, tx + 1.90, 5.20, "9333EA", 7, [1, 2, 3, 4, 5, 6]);
  drawHouseFloors(p1, pres, L, tx + 3.46, 5.20, "7E22CE", 8, [1, 2, 3, 4, 5, 6, 7]);
  drawHouseFloors(p1, pres, L, tx + 5.02, 5.20, "EA580C", 9, [1, 2, 3, 4, 5, 6, 7, 8]);

  p1.addNotes(
    "Page 1 - Classwork #1:\n" +
    "- Each floor's left and right cells must sum to the roof number (e.g. House 9: 1+8, 2+7, 3+6, 4+5, 5+4, 6+3, 7+2, 8+1)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #2 Find & Fix Mistakes + #3 Number Lines + #4 Pattern
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 2,
    "Find and fix the mistakes:"
  );
  kit.addCard(p2, pres, L, tx, 1.44, cardW, 2.24);

  // Keep ALL 9 verbatim student-challenge expressions!
  const cols2 = [
    ["7 > 2", "0 < 5", "6 > 9"],
    ["4 + 5 = 9", "10 − 8 = 1", "3 + 6 = 10"],
    ["7 − 1 + 4 = 9", "5 + 5 − 3 = 7", "9 − 7 + 2 = 4"],
  ];
  cols2.forEach((colArr, cIdx) => {
    colArr.forEach((txt, rIdx) => {
      p2.addText(txt, {
        x: tx + 0.34 + cIdx * 2.08, y: 1.62 + rIdx * 0.64, w: 1.90, h: 0.44,
        fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "left", valign: "middle", margin: 0, isTextBox: true,
      });
    });
  });

  kit.addHLine(p2, pres, L, g2.cx, 3.88, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.04, g2.cw, 3,
    "Draw hops on the number lines and find the answer:"
  );
  kit.addCard(p2, pres, L, tx, 4.52, cardW, 2.66);

  kit.addImageFit(p2, path.join(A41, "p4_nl_0_10.png"), tx + 0.24, 4.74, 4.18, 0.96);
  p2.addText("6 + 4 − 7 =", { x: tx + 4.48, y: 4.90, w: 1.38, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p2, pres, L, tx + 5.94, 4.90, 0.42, "");

  kit.addImageFit(p2, path.join(A41, "p4_nl_0_10.png"), tx + 0.24, 5.94, 4.18, 0.96);
  p2.addText("10 − 4 − 5 + 2 =", { x: tx + 4.30, y: 6.10, w: 1.56, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p2, pres, L, tx + 5.94, 6.10, 0.42, "");

  kit.addHLine(p2, pres, L, g2.cx, 7.36, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 7.52, g2.cw, 4, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 7.98, cardW, 2.06);
  kit.addImageFit(p2, path.join(A45, "p4_pattern_grid.png"), tx + 0.14, 8.12, cardW - 0.28, 1.76);

  p2.addNotes(
    "Page 2 - Classwork (#2-#4):\n" +
    "- #2 Intentional mistakes for students to fix: 6 > 9 (should be 6 < 9), 10 - 8 = 1 (should be 2), 3 + 6 = 10 (should be 9), 7 - 1 + 4 = 9 (should be 10).\n" +
    "- #3: 6 + 4 - 7 = 3; 10 - 4 - 5 + 2 = 3.\n" +
    "- #4: Repeat 3-house sequence (red/yellow, green/brown, purple/navy)."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5 Insects Fact Family + #6 Measure Triangle + #7 Break 5
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 5,
    "Group the insects and complete the fact family. Identify the whole and the parts:"
  );
  kit.addCard(p3, pres, L, tx, 1.52, cardW, 2.86);

  // Left card with 3 varied red ants + 7 varied bees (no clones!)
  kit.addCard(p3, pres, L, tx + 0.20, 1.68, 3.84, 2.52, { border: "38BDF8", fill: "EFF6FF", radius: 0.12 });
  kit.addImageFit(p3, path.join(A45, "ant_1.png"), tx + 0.34, 1.82, 0.72, 0.68);
  kit.addImageFit(p3, path.join(A45, "ant_2.png"), tx + 0.88, 2.56, 0.64, 0.72);
  kit.addImageFit(p3, path.join(A45, "ant_1.png"), tx + 0.38, 3.38, 0.72, 0.68);

  const beePos = [
    [1.64, 1.82, "bee_1.png"], [2.46, 1.84, "bee_2.png"], [3.18, 1.94, "bee_1.png"],
    [1.92, 2.56, "bee_2.png"], [2.98, 2.74, "bee_1.png"],
    [1.68, 3.36, "bee_1.png"], [2.72, 3.42, "bee_2.png"],
  ];
  for (const [bx, by, bf] of beePos) {
    kit.addImageFit(p3, path.join(A45, bf), tx + bx, by, 0.68, 0.64);
  }

  const f5 = [["3","+","7",""], ["","+","",""], ["10","−","3",""], ["","−","",""]];
  f5.forEach(([a, op, b, c], i) => {
    const ry = 1.72 + i * 0.62, ex = tx + 4.38, sz = 0.40;
    const put = (v, px) => {
      if (v === "") kit.addSignBox(p3, pres, L, px, ry, sz, "");
      else p3.addText(v, { x: px, y: ry, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    };
    put(a, ex);
    p3.addText(op, { x: ex + 0.40, y: ry, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    put(b, ex + 0.62);
    p3.addText("=", { x: ex + 1.02, y: ry, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    put(c, ex + 1.26);
  });

  kit.addHLine(p3, pres, L, g3.cx, 4.56, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 4.72, g3.cw, 6, "Measure the sides of the triangle with a ruler:");
  kit.addCard(p3, pres, L, tx, 5.18, cardW, 2.18);
  // Exact 3-4-5 cm right triangle in inches! Base = 5 cm = 1.9685 in, Height = 4 cm = 1.5748 in?
  // Wait: a real 3-4-5 cm triangle (3 cm vertical, 4 cm base, 5 cm hypotenuse) is EXACT integers (3, 4, 5 cm) on US Letter paper!
  // Let's use 4 cm x 3 cm x 5 cm? Or 6 cm horizontal bottom, 4.5 cm? Let's use 5.0 cm horizontal (1.9685 in)? Wait 3-4-5 cm:
  // If we use 4.0 cm = 1.575 in base, 3.0 cm = 1.181 in leg -> right triangle? Wait L45 Slide 4 shows an acute triangle (e.g. Base = 6 cm, Left = 5 cm, Right = 4 cm? Wait if base=6, a=5, b=5 -> isosceles; or 5, 6, 4! With 6 cm base = 2.3622 in, height h for sides 5 & 4: x_top = (36+25-16)/(2*6) = 3.75 cm, h = sqrt(25 - 3.75^2) = 3.307 cm -> exact printed triangle sides = 6.0 cm, 5.0 cm, 4.0 cm!! Kids measuring with a printed cm ruler get exact 4 cm, 5 cm, 6 cm!).
  // Use PPTX freeform / lines for exact physical dimensions:
  const triBx = tx + 2.12, triBy = 6.84;
  const cm = 1 / 2.54;
  const A = { x: triBx, y: triBy };
  const B = { x: triBx + 6.0 * cm, y: triBy };
  const C = { x: triBx + 3.75 * cm, y: triBy - 3.307 * cm };
  p3.addShape(pres.ShapeType.line, { x: A.x, y: A.y, w: B.x - A.x, h: 0, line: { color: "1E293B", width: 1.8 } });
  p3.addShape(pres.ShapeType.line, { x: A.x, y: C.y, w: C.x - A.x, h: A.y - C.y, flipV: true, line: { color: "1E293B", width: 1.8 } });
  p3.addShape(pres.ShapeType.line, { x: C.x, y: C.y, w: B.x - C.x, h: B.y - C.y, line: { color: "1E293B", width: 1.8 } });
  // Boxes for cm labels clearly beside each side (never touching triangle strokes!)
  kit.addSignBox(p3, pres, L, triBx - 0.14, 5.84, 0.36, "");
  p3.addText("cm", { x: triBx + 0.24, y: 5.84, w: 0.40, h: 0.36, fontFace: kit.BODY_FONT, fontSize: 11, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p3, pres, L, triBx + 2.08, 5.92, 0.36, "");
  p3.addText("cm", { x: triBx + 2.46, y: 5.92, w: 0.40, h: 0.36, fontFace: kit.BODY_FONT, fontSize: 11, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p3, pres, L, triBx + 0.88, 6.92, 0.36, "");
  p3.addText("cm", { x: triBx + 1.26, y: 6.92, w: 0.40, h: 0.36, fontFace: kit.BODY_FONT, fontSize: 11, bold: true, color: L.heading, valign: "middle", margin: 0, isTextBox: true });

  kit.addHLine(p3, pres, L, g3.cx, 7.52, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 7.68, g3.cw, 7,
    "Break down the number 5 into its parts. Write all four equations and draw the diagram:"
  );
  kit.addCard(p3, pres, L, tx, 8.22, cardW, 1.86);
  // Left equations, right open area for drawing the part-whole diagram
  const drawRow7 = (ex, ey, a, op, b, c) => {
    const sz = 0.38;
    const put = (v, px) => {
      if (v === "") kit.addSignBox(p3, pres, L, px, ey, sz, "");
      else p3.addText(v, { x: px, y: ey, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    };
    put(a, ex);
    p3.addText(op, { x: ex + 0.38, y: ey, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    put(b, ex + 0.60);
    p3.addText("=", { x: ex + 0.98, y: ey, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    put(c, ex + 1.22);
  };
  drawRow7(tx + 0.26, 8.52, "3", "+", "2", "5");
  drawRow7(tx + 0.26, 9.24, "",  "+", "",  "");
  drawRow7(tx + 2.18, 8.52, "5", "−", "3", "");
  drawRow7(tx + 2.18, 9.24, "",  "−", "",  "");
  kit.addCard(p3, pres, L, tx + 4.18, 8.42, 2.20, 1.44, { dash: true, border: L.inputBorder, radius: 0.08 });

  p3.addNotes(
    "Page 3 - Classwork (#5-#7):\n" +
    "- #5: 3 ants + 7 bees = 10 -> 3+7=10, 7+3=10, 10-3=7, 10-7=3.\n" +
    "- #6: Triangle sides are built to exact physical centimeters: bottom = 6 cm, left = 5 cm, right = 4 cm.\n" +
    "- #7: 3+2=5, 2+3=5, 5-3=2, 5-2=3 (plus 1+4 / 4+1 alternative)."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #8) Hidden Numbers + HW #2 (orig #9) Pattern
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1, "What numbers are hidden in the picture?", { isChallenge: isAdv });
  kit.addCard(p5, pres, L, tx, 1.48, cardW, 3.04);
  kit.addImageFit(p5, path.join(A45, "p8_hidden_numbers.png"), tx + 0.14, 1.62, cardW - 0.28, 2.76);

  kit.addHLine(p5, pres, L, g5.cx, 4.78, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 4.98, g5.cw, 2, "Continue the pattern:");
  kit.addCard(p5, pres, L, tx, 5.46, cardW, 2.34);
  kit.addImageFit(p5, path.join(A45, "p9_pattern_grid.png"), tx + 0.14, 5.66, cardW - 0.28, 1.94);

  p5.addNotes(
    "Page 5 - Homework (#1-#2):\n" +
    "- HW #1 (orig #8): Chick (4, 9, 0, 3), cat (2, 8, 3), dog (00, 6, 9, 33, 33), swan (2, 6), and number grass (111 and 3/w curls).\n" +
    "- HW #2 (orig #9): Repeating houses with square peach faces (green, red, purple roofs, then uncolored solid and dashed houses)."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #3 (orig #10) Color Tangram Pictures by Shape Key
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 3, "Color the pictures using the shape key:");
  kit.addCard(p6, pres, L, tx, 1.48, cardW, 7.60);

  // Color key at top of card
  kit.drawGeo(p6, pres, "circle",   tx + 1.18, 1.72, 0.56, 0.56, "16A34A");
  kit.drawGeo(p6, pres, "square",   tx + 2.36, 1.72, 0.56, 0.56, "0284C7");
  kit.drawGeo(p6, pres, "rect",     tx + 3.54, 1.82, 0.84, 0.38, "FACC15");
  kit.drawGeo(p6, pres, "triangle", tx + 4.94, 1.72, 0.60, 0.56, "EF4444");

  // Crisp vector-exact geometric line-art matching original L45 Slide 6
  kit.addImageFit(p6, path.join(A45, "p10_tangrams.png"), tx + 0.14, 2.52, cardW - 0.28, 6.32);

  p6.addNotes(
    "Page 6 - Homework #3 (orig #10):\n" +
    "- Color all circles green, squares blue, rectangles yellow, and triangles red."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson45_Repetition_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

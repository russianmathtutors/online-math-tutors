/**
 * Builds Kindergarten Lesson 56: Addition. (Regular + Advanced)
 * Source: Kindergarten_Lesson 56_Addition.pptx (#1-#7)
 *   Classwork (Pages 1-3): #1-#5
 *   Homework  (Pages 4-5): Divider + HW #1-#2 (orig #6-#7)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A56 = path.join(ASSETS, "l56");
const A55 = path.join(ASSETS, "l55");
const A42 = path.join(ASSETS, "l42");
const A30 = path.join(ASSETS, "l30");
const A33 = path.join(ASSETS, "l33");
const A32 = path.join(ASSETS, "l32");

const LESSON_NUM = 56;
const LESSON_TITLE = "Addition";
const LESSON_FOLDER = "Lessons 51-60";

const BAG_TIE = path.join(ASSETS, "brand", "bag_tie.png");
function drawBag(slide, pres, x, y, w, h, border = "3B82F6") {
  slide.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.12, fill: { color: "FFFFFF" }, line: { color: border, width: 1.2 } });
  kit.addImageFit(slide, BAG_TIE, x + w / 2 - 0.14, y - 0.10, 0.28, 0.14);
}

function drawBagEq(slide, pres, L, x, y, bw, bh, s1, s2, s3) {
  drawBag(slide, pres, x, y, bw, bh);
  slide.addText("+", { x: x + bw, y, w: 0.34, h: bh, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawBag(slide, pres, x + bw + 0.34, y, bw, bh);
  slide.addText("=", { x: x + bw * 2 + 0.34, y, w: 0.34, h: bh, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawBag(slide, pres, x + bw * 2 + 0.68, y, bw + 0.12, bh);

  const fillShapes = (bx, list) => {
    list.forEach(([k, col, w = 0.26, h = 0.26], idx) => {
      const gap = (bx === x + bw * 2 + 0.68 ? bw + 0.12 : bw) / (list.length + 1);
      kit.drawGeo(slide, pres, k, bx + gap * (idx + 1) - w / 2, y + bh / 2 - h / 2, w, h, col);
    });
  };
  if (s1) fillShapes(x, s1);
  if (s2) fillShapes(x + bw + 0.34, s2);
  if (s3) fillShapes(x + bw * 2 + 0.68, s3);
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1 + #2
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Study how addition combines parts into a whole bag:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.40, cardW, 3.00);

  kit.addImageFit(p1, path.join(A56, "kids_on_pencil.png"), tx + 0.16, 2.54, 2.40, 2.00);
  drawBagEq(p1, pres, L, tx + 2.66, 3.16, 0.94, 0.86,
    [["circle", "FACC15", 0.30, 0.30]],
    [["triangle", "22C55E", 0.30, 0.30]],
    [["circle", "FACC15", 0.28, 0.28], ["triangle", "22C55E", 0.28, 0.28]]
  );
  kit.addCard(p1, pres, L, tx + 0.42, 4.74, 5.76, 0.46, { border: "60A5FA", fill: "EFF6FF" });
  p1.addText("Addition (+): putting two parts together into one whole!", {
    x: tx + 0.48, y: 4.74, w: 5.64, h: 0.46, fontFace: kit.BODY_FONT, fontSize: 10.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true,
  });

  kit.addHLine(p1, pres, L, g1.cx, 5.64, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 5.86, g1.cw, 2,
    "Draw all shapes from both parts inside the empty whole bag:"
  );
  kit.addCard(p1, pres, L, tx, 6.40, cardW, 3.44);
  kit.addImageFit(p1, path.join(A55, "penguin.png"), tx + 0.20, 6.84, 1.45, 2.40);

  drawBagEq(p1, pres, L, tx + 1.88, 7.56, 1.24, 1.08,
    [["circle","FACC15",0.22,0.22],["circle","FACC15",0.22,0.22],["circle","FACC15",0.22,0.22]],
    [["oval","FACC15",0.44,0.26]],
    []
  );

  p1.addNotes(
    "Page 1 - Classwork #1 & #2 Answer Key:\n" +
    "- #1: 1 yellow circle + 1 green triangle = bag containing 1 yellow circle and 1 green triangle.\n" +
    "- #2: Draw 3 yellow circles and 1 yellow oval inside the right empty bag."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 (2 Elephants & Fruits) + #4 (Dragonfly & Rabbit)
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.02, g2.cw, 3,
    "What should be brought to the elephants for lunch? Draw the missing fruits and shapes inside the last bag:"
  );
  kit.addCard(p2, pres, L, tx, 1.66, cardW, 3.54);

  // Left: watermelon + red apple + elephant_right; Right: elephant_left + yellow_melon + green apple
  kit.addImageFit(p2, path.join(A42, "watermelon.png"),    tx + 0.14, 1.98, 0.78, 0.86);
  kit.addImageFit(p2, path.join(A30, "apple_red.png"),     tx + 0.86, 2.18, 0.48, 0.56);
  kit.addImageFit(p2, path.join(A56, "elephant_right.png"),tx + 1.44, 1.80, 1.56, 1.38);
  kit.addImageFit(p2, path.join(A56, "elephant_left.png"), tx + 3.56, 1.80, 1.56, 1.38);
  kit.addImageFit(p2, path.join(A56, "yellow_melon.png"),  tx + 5.18, 1.96, 0.76, 0.86);
  kit.addImageFit(p2, path.join(A33, "apple_green.png"),   tx + 5.96, 2.18, 0.48, 0.56);

  drawBagEq(p2, pres, L, tx + 1.12, 3.82, 1.24, 1.02,
    [["circle","22C55E",0.36,0.36],["circle","FACC15",0.22,0.22]],
    [["oval","FACC15",0.42,0.26],["circle","EF4444",0.24,0.24]],
    []
  );

  kit.addHLine(p2, pres, L, g2.cx, 5.42, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 5.62, g2.cw, 4,
    "Perform addition with objects and draw the whole inside each empty bag:"
  );
  kit.addCard(p2, pres, L, tx, 6.16, cardW, 3.74);

  kit.addImageFit(p2, path.join(A56, "dragonfly.png"), tx + 0.16, 6.32, 1.18, 1.24);
  drawBagEq(p2, pres, L, tx + 1.56, 6.46, 1.36, 1.04,
    [["circle","92400E",0.34,0.34]],
    [["oval","FACC15",0.30,0.18],["oval","FACC15",0.30,0.18],["oval","FACC15",0.30,0.18]],
    []
  );

  kit.addImageFit(p2, path.join(A32, "rabbit.png"), tx + 0.18, 8.12, 1.15, 1.48);
  drawBagEq(p2, pres, L, tx + 1.56, 8.32, 1.36, 1.04,
    [["circle","22C55E",0.24,0.24],["circle","22C55E",0.24,0.24],["circle","22C55E",0.24,0.24]],
    [["circle","EF4444",0.26,0.26],["circle","EF4444",0.26,0.26]],
    []
  );

  p2.addNotes(
    "Page 2 - Classwork #3 & #4 Answer Key:\n" +
    "- #3: Watermelon + red apple (green circle + small yellow circle) + melon + green apple (yellow oval + red circle) -> Whole bag gets all 4 shapes: 1 large green circle, 1 small yellow circle, 1 yellow oval, 1 red circle.\n" +
    "- #4: Top row: 1 brown circle + 3 yellow ovals. Bottom row: 3 green circles + 2 red circles."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5 (5 Right-Side Shelves + 2 Bag Sums)
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.02, g3.cw, 5,
    "Parents bought toys for Elizabeth from the 1st shelf from the top and the 2nd from the bottom; for Wendy, from the 2nd from the top and the bottom shelf. Find what toys were bought for Elizabeth and Wendy:",
    { isChallenge: isAdv, fontSize: 10.6, h: 0.62 }
  );
  kit.addCard(p3, pres, L, tx, 1.76, cardW, 7.50);

  // Left side: Elizabeth (top) and Wendy (bottom) labels + empty bag sums
  p3.addText("Elizabeth:", { x: tx + 0.24, y: 2.58, w: 1.60, h: 0.30, fontFace: kit.HEAD_FONT, fontSize: 11, bold: true, color: L.heading, margin: 0, isTextBox: true });
  p3.addText("Wendy:",     { x: tx + 0.24, y: 5.98, w: 1.60, h: 0.30, fontFace: kit.HEAD_FONT, fontSize: 11, bold: true, color: L.heading, margin: 0, isTextBox: true });
  [3.00, 6.40].forEach((py) => {
    drawBagEq(p3, pres, L, tx + 0.24, py, 1.12, 1.04, [], [], []);
  });

  // Right side: 5 shelves cleanly stacked ([Y○,R△,R■], [lgG△,smG△], [lgR■,smY○,B△], [R○], [3B■])
  const shelves = [
    [["circle","FACC15",0.34,0.34], ["triangle","EF4444",0.36,0.36], ["square","EF4444",0.34,0.34]],
    [["triangle","22C55E",0.50,0.48], ["triangle","22C55E",0.28,0.28]],
    [["square","EF4444",0.48,0.48], ["circle","FACC15",0.26,0.26], ["triangle","3B82F6",0.34,0.34]],
    [["circle","EF4444",0.38,0.38]],
    [["square","3B82F6",0.32,0.32], ["square","3B82F6",0.32,0.32], ["square","3B82F6",0.32,0.32]],
  ];
  shelves.forEach((items, idx) => {
    const sy = 2.16 + idx * 1.38;
    const sx = tx + 4.46;
    items.forEach(([k, col, w, h], j) => {
      kit.drawGeo(p3, pres, k, sx + 0.14 + j * 0.60, sy + 0.64 - h, w, h, col);
    });
    p3.addShape(pres.ShapeType.rect, { x: sx, y: sy + 0.66, w: 1.94, h: 0.12, fill: { color: "D97706" }, line: { color: "78350F", width: 1.0 } });
  });

  p3.addNotes(
    "Page 3 - Classwork #5 Answer Key:\n" +
    "- Elizabeth (1st shelf from top + 2nd from bottom): [yellow circle, red triangle, red square] + [red circle] = [yellow circle, red triangle, red square, red circle].\n" +
    "- Wendy (2nd shelf from top + bottom shelf): [large green triangle, small green triangle] + [3 blue squares] = [large green triangle, small green triangle, 3 blue squares]."
  );

  // =========================================================
  // PAGE 4 (HOMEWORK DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (Hippo, Giraffe & Balloon Kids) + HW #2 (Tennis Boy 14 Shapes)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.02, g5.cw, 1,
    "The girl gave Hippo the balloons she had in her right hand. The boy gave Hippo the balloons in his left hand. The girl gave Giraffe the balloons in her left hand, and the boy gave Giraffe his right hand. Draw which balloons were given to whom:",
    { fontSize: 10.4, h: 0.66 }
  );
  kit.addCard(p5, pres, L, tx, 1.78, cardW, 3.82);

  // Left: Hippo + 3 empty bags; Below: Giraffe + 3 empty bags; Right: Girl & Boy holding balloons!
  kit.addImageFit(p5, path.join(A56, "hippo.png"),   tx + 0.12, 2.26, 0.70, 0.70);
  drawBagEq(p5, pres, L, tx + 0.88, 2.18, 0.60, 0.70, null, null, null);

  kit.addImageFit(p5, path.join(A56, "giraffe.png"), tx + 0.14, 3.74, 0.66, 0.96);
  drawBagEq(p5, pres, L, tx + 0.88, 3.86, 0.60, 0.70, null, null, null);

  kit.addImageFit(p5, path.join(A56, "girl_balloons.png"), tx + 3.74, 2.02, 1.32, 1.98);
  kit.addImageFit(p5, path.join(A56, "boy_balloons.png"),  tx + 5.12, 2.86, 1.32, 1.98);

  kit.addHLine(p5, pres, L, g5.cx, 5.78, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 5.94, g5.cw, 2,
    "Fill each outline shape with the matching symbol from the key:"
  );
  kit.addCard(p5, pres, L, tx, 6.46, cardW, 3.44);

  // Exact 14 outline shapes (2 rows of 7): □, ○, △, △, ○, □, △ / △, □, ○, □, □, △, ○
  const r1 = ["square","circle","triangle","triangle","circle","square","triangle"];
  const r2 = ["triangle","square","circle","square","square","triangle","circle"];
  r1.forEach((k, i) => kit.drawGeo(p5, pres, k, tx + 0.24 + i * 0.62, 6.94, 0.46, 0.46, "FFFFFF", "1E293B", 1.3));
  r2.forEach((k, i) => kit.drawGeo(p5, pres, k, tx + 0.24 + i * 0.62, 7.98, 0.46, 0.46, "FFFFFF", "1E293B", 1.3));

  kit.addImageFit(p5, path.join(A56, "boy_tennis.png"), tx + 4.76, 6.56, 1.66, 1.98);
  // Yellow key card: [triangle w/ X], [circle w/ +], [square w/ =]
  kit.addCard(p5, pres, L, tx + 4.66, 8.70, 1.82, 0.96, { border: "F59E0B", fill: "FEF08A", radius: 0.08 });
  const keySpecs = [
    ["triangle", "X", tx + 4.76],
    ["circle",   "+", tx + 5.34],
    ["square",   "=", tx + 5.92],
  ];
  keySpecs.forEach(([k, sym, kx]) => {
    kit.drawGeo(p5, pres, k, kx, 8.94, 0.46, 0.46, "FFFFFF", "1D4ED8", 1.2);
    p5.addText(sym, { x: kx, y: k === "triangle" ? 9.04 : 8.94, w: 0.46, h: k === "triangle" ? 0.36 : 0.46, fontFace: kit.HEAD_FONT, fontSize: 13, bold: true, color: "1D4ED8", align: "center", valign: "middle", margin: 0, isTextBox: true });
  });

  p5.addNotes(
    "Page 5 - Homework #1 & #2 Answer Key:\n" +
    "- #1: Remember viewer-left = character's RIGHT hand; viewer-right = character's LEFT hand! Girl's right hand = Yellow + Blue (to Hippo), Girl's left hand = Red (to Giraffe). Boy's left hand = 2 Green (to Hippo), Boy's right hand = Blue (to Giraffe). Hippo bags: [Yellow, Blue] + [2 Green] = [Yellow, Blue, 2 Green]. Giraffe bags: [Red] + [Blue] = [Red, Blue].\n" +
    "- #2: Write '=' inside all squares, '+' inside all circles, and 'X' inside all triangles."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson${LESSON_NUM}_Addition_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  await kit.saveClean(pres, kit.outPathFor(levelKey, fn, LESSON_FOLDER));
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
  console.log(`Built L${LESSON_NUM} Regular + Advanced.`);
})();

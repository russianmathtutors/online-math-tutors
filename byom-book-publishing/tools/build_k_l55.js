/**
 * Builds Kindergarten Lesson 55: Comparison of groups of objects, ≠ symbol. (Regular + Advanced)
 * Source: Kindergarten_Lesson 55_Comparison of groups of objects, = symbol.pptx (#1-#6)
 *   Classwork (Pages 1-3): #1-#4
 *   Homework  (Pages 4-5): Divider + HW #1-#2 (orig #5-#6)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A55 = path.join(ASSETS, "l55");
const A44 = path.join(ASSETS, "l44");
const A30 = path.join(ASSETS, "l30");
const A33 = path.join(ASSETS, "l33");
const A14 = path.join(ASSETS, "l14");
const A4  = path.join(ASSETS, "l4");
const A25 = path.join(ASSETS, "l25");
const A11 = path.join(ASSETS, "l11");
const A24 = path.join(ASSETS, "l24");
const A60 = path.join(ASSETS, "l60");
const BAG_TIE = path.join(ASSETS, "brand", "bag_tie.png");

const LESSON_NUM = 55;
const LESSON_TITLE = "Comparison of groups of objects, ≠ symbol";
const LESSON_FOLDER = "Lessons 51-60";

const BAG_TIES = {
  "C2410C": path.join(A55, "bag_tie_orange.png"),
  "16A34A": path.join(A55, "bag_tie_green.png"),
};
function drawBag(slide, pres, x, y, w, h, border = "3B82F6") {
  slide.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.12, fill: { color: "FFFFFF" }, line: { color: border, width: 1.2 } });
  kit.addImageFit(slide, BAG_TIES[border] || BAG_TIE, x + w / 2 - 0.14, y - 0.10, 0.28, 0.14);
}

function drawSymStrip(slide, pres, x, y, sz, paths) {
  paths.forEach((fp, i) => {
    slide.addShape(pres.ShapeType.rect, { x: x + i * sz, y, w: sz, h: sz, fill: { color: "EFF6FF" }, line: { color: "38BDF8", width: 1.0 } });
    kit.addImageFit(slide, fp, x + i * sz + 0.03, y + 0.03, sz - 0.06, sz - 0.06);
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
  // PAGE 1 (RECTO - CW): Opener + #1 (≠ Intro) + #2 (2 Horses Equal Fruit Portions)
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Study the picture. Learn the '≠' (not equal) symbol:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.40, cardW, 2.74);

  kit.addImageFit(p1, path.join(A55, "doctor.png"), tx + 0.14, 2.52, 1.15, 2.48);
  kit.addImageFit(p1, path.join(A55, "owl.png"),    tx + 5.26, 2.54, 1.18, 1.50);

  // Top pair (=): circle & yellow tri vs circle & hollow tri (wait: Slide 2 top shows '='? Let's show clean pair = vs ≠!)
  const lx = tx + 1.52, rx = tx + 3.44, bw = 1.48, bh = 0.88;
  drawBag(p1, pres, lx, 2.72, bw, bh);
  drawBag(p1, pres, rx, 2.72, bw, bh);
  p1.addText("=", { x: lx + bw, y: 2.72, w: rx - (lx + bw), h: bh, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.drawGeo(p1, pres, "circle",   lx + 0.24, 2.98, 0.34, 0.34, "FFFFFF");
  kit.drawGeo(p1, pres, "triangle", lx + 0.84, 2.98, 0.34, 0.34, "FACC15");
  kit.drawGeo(p1, pres, "circle",   rx + 0.24, 2.98, 0.34, 0.34, "FFFFFF");
  kit.drawGeo(p1, pres, "triangle", rx + 0.84, 2.98, 0.34, 0.34, "FACC15");

  drawBag(p1, pres, lx, 3.96, bw, bh);
  drawBag(p1, pres, rx, 3.96, bw, bh);
  p1.addText("≠", { x: lx + bw, y: 3.96, w: rx - (lx + bw), h: bh, fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: "DC2626", align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.drawGeo(p1, pres, "circle",   lx + 0.24, 4.22, 0.34, 0.34, "FFFFFF");
  kit.drawGeo(p1, pres, "triangle", lx + 0.84, 4.22, 0.34, 0.34, "FACC15");
  kit.drawGeo(p1, pres, "circle",   rx + 0.24, 4.22, 0.34, 0.34, "FFFFFF");
  kit.drawGeo(p1, pres, "triangle", rx + 0.84, 4.22, 0.34, 0.34, "FFFFFF");

  kit.addHLine(p1, pres, L, g1.cx, 5.36, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 5.54, g1.cw, 2,
    "Feed the horses dinner so that both get equal portions:"
  );
  kit.addCard(p1, pres, L, tx, 6.06, cardW, 3.88);

  // 2 facing outward horses looking down at their OWN plates! (horse_left looks LEFT at left plate; horse_right looks RIGHT at right plate)
  kit.addImageFit(p1, path.join(A55, "horse_left.png"),  tx + 1.00, 6.26, 2.00, 1.56);
  kit.addImageFit(p1, path.join(A55, "horse_right.png"), tx + 3.56, 6.26, 2.00, 1.56);
  // Plates
  p1.addShape(pres.ShapeType.ellipse, { x: tx + 0.56, y: 7.72, w: 0.92, h: 0.34, fill: { color: "F8FAFC" }, line: { color: "94A3B8", width: 1.2 } });
  p1.addShape(pres.ShapeType.ellipse, { x: tx + 5.12, y: 7.72, w: 0.92, h: 0.34, fill: { color: "F8FAFC" }, line: { color: "94A3B8", width: 1.2 } });

  const fruits = [
    [A30, "apple_red.png"], [A60, "bananas.png"], [A25, "pear_2.png"], [A14, "p11_pineapple.png"],
    [A60, "bananas.png"], [A33, "apple_green.png"], [A25, "pear_2.png"], [A30, "apple_red.png"],
  ];
  fruits.forEach(([dir, fn], i) => {
    kit.addImageFit(p1, path.join(dir, fn), tx + 0.24 + i * 0.78, 8.58, 0.70, 0.86);
  });

  p1.addNotes(
    "Page 1 - Classwork #1 & #2 Answer Key:\n" +
    "- #1: Groups that differ in shape, color, size, or count are NOT equal (≠).\n" +
    "- #2: Matched identical pairs go 1 to each horse: 2 red apples (1+1), 2 bananas (1+1), 2 pears (1+1). Pineapple & green apple have no twin match, so either split them in half or set both aside so the two dinner plates stay equal."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 (Place = or ≠) + #4 (4 Empty Bags + 8 Symbol Strips)
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.02, g2.cw, 3,
    "Compare using the signs = and ≠ and put the signs in the boxes:"
  );
  kit.addCard(p2, pres, L, tx, 1.54, cardW, 3.24);
  kit.addImageFit(p2, path.join(A55, "owl.png"), tx + 5.26, 1.72, 1.14, 1.38);

  const drawBowtie = (bx, by, col, horiz) => {
    if (!horiz) {
      p2.addShape(pres.ShapeType.triangle, { x: bx, y: by, w: 0.24, h: 0.17, rotate: 180, fill: { color: col }, line: { color: "1E293B", width: 0.8 } });
      p2.addShape(pres.ShapeType.triangle, { x: bx, y: by + 0.16, w: 0.24, h: 0.17, fill: { color: col }, line: { color: "1E293B", width: 0.8 } });
    } else {
      p2.addShape(pres.ShapeType.triangle, { x: bx, y: by + 0.04, w: 0.17, h: 0.24, rotate: 90, fill: { color: col }, line: { color: "1E293B", width: 0.8 } });
      p2.addShape(pres.ShapeType.triangle, { x: bx + 0.16, y: by + 0.04, w: 0.17, h: 0.24, rotate: 270, fill: { color: col }, line: { color: "1E293B", width: 0.8 } });
    }
  };
  const drawItem = (bx, by, item) => {
    const [k, c, extra] = item;
    if (k === "hourglass") drawBowtie(bx, by, c, false);
    else if (k === "hbowtie") drawBowtie(bx, by, c, true);
    else if (k === "moon") p2.addShape(pres.ShapeType.moon, { x: bx, y: by, w: 0.24, h: 0.30, fill: { color: c }, line: { color: "1E293B", width: 0.8 } });
    else if (k === "rtri") p2.addShape(pres.ShapeType.rtTriangle, { x: bx, y: by, w: 0.28, h: 0.28, fill: { color: c }, line: { color: "1E293B", width: 0.8 } });
    else if (k === "oval") kit.drawGeo(p2, pres, "oval", bx - 0.04, by + 0.05, 0.36, 0.20, c);
    else if (k === "rect") kit.drawGeo(p2, pres, "rect", bx - 0.02, by + 0.05, 0.34, 0.20, c);
    else {
      const sz = extra === "sm" ? 0.18 : 0.28;
      const off = extra === "sm" ? 0.05 : 0;
      kit.drawGeo(p2, pres, k, bx + off, by + off, sz, sz, c);
    }
  };
  const pairs3 = [
    [1.76, tx + 0.20, "C2410C", [["circle","F97316"],["circle","3B82F6"],["hourglass","3B82F6"],["square","FACC15"]], [["circle","3B82F6"],["square","FACC15"],["circle","F97316"],["hourglass","3B82F6"]]],
    [2.76, tx + 0.88, "2563EB", [["diamond","22C55E"],["circle","EF4444","sm"],["oval","FACC15"],["square","FFFFFF"]], [["circle","EF4444"],["diamond","22C55E"],["oval","FACC15"],["square","FFFFFF"]]],
    [3.76, tx + 0.20, "16A34A", [["moon","FACC15"],["rtri","3B82F6"],["hbowtie","22C55E"],["rect","FACC15"]], [["hbowtie","22C55E"],["rect","FACC15"],["moon","3B82F6"],["rtri","3B82F6"]]],
  ];
  pairs3.forEach(([py, xBase, bCol, sL, sR]) => {
    const xL = xBase, xR = xBase + 2.34, bw = 1.76, bh = 0.78;
    drawBag(p2, pres, xL, py, bw, bh, bCol);
    kit.addSignBox(p2, pres, L, xL + bw + 0.10, py + 0.18, 0.38, "");
    drawBag(p2, pres, xR, py, bw, bh, bCol);
    sL.forEach((it, i) => drawItem(xL + 0.12 + i * 0.40, py + 0.24, it));
    sR.forEach((it, i) => drawItem(xR + 0.12 + i * 0.40, py + 0.24, it));
  });

  kit.addHLine(p2, pres, L, g2.cx, 5.00, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 5.18, g2.cw, 4,
    "Draw only two shapes in each cell, using only red and blue colors. Use the symbols below the cells to determine the shape. Compare with = and ≠:",
    { isChallenge: isAdv, fontSize: 10.6, h: 0.56 }
  );
  kit.addCard(p2, pres, L, tx, 5.84, cardW, 4.06);

  // Pair 1 (left half): L [smallY, RED, sq] + [largeY, notB, cir]  |  R [not-smallY, RED, cir] + [not-largeY, notR, sq]
  // Pair 2 (right half): L [not-smallY, RED, cir] + [not-smallY, notR, tri]  |  R [largeY, BLUE, tri] + [smallY, notB, cir]
  const sL1 = [path.join(A44,"sym_small_y.png"),     path.join(A44,"sym_col_red.png"),     path.join(A44,"sym_shape_square.png")];
  const sL2 = [path.join(A44,"sym_large_y.png"),     path.join(A55,"sym_col_blue_not.png"),path.join(A44,"sym_shape_circle.png")];
  const sR1 = [path.join(A55,"sym_small_y_not.png"), path.join(A44,"sym_col_red.png"),     path.join(A44,"sym_shape_circle.png")];
  const sR2 = [path.join(A55,"sym_large_y_not.png"), path.join(A55,"sym_col_red_not.png"), path.join(A44,"sym_shape_square.png")];

  const tL1 = [path.join(A55,"sym_small_y_not.png"), path.join(A44,"sym_col_red.png"),     path.join(A44,"sym_shape_circle.png")];
  const tL2 = [path.join(A55,"sym_small_y_not.png"), path.join(A55,"sym_col_red_not.png"), path.join(A44,"sym_shape_triangle.png")];
  const tR1 = [path.join(A44,"sym_large_y.png"),     path.join(A44,"sym_col_blue.png"),    path.join(A44,"sym_shape_triangle.png")];
  const tR2 = [path.join(A44,"sym_small_y.png"),     path.join(A55,"sym_col_blue_not.png"),path.join(A44,"sym_shape_circle.png")];

  // Put bags ON TOP (y=6.12), symbol strips BELOW each bag (y=7.92 & y=8.52), cleanly matching original L55 Slide 4!
  const drawBagPairBlock = (bx, stripsL, stripsR) => {
    drawBag(p2, pres, bx, 6.14, 1.24, 1.44);
    kit.addSignBox(p2, pres, L, bx + 1.32, 6.66, 0.40, "");
    drawBag(p2, pres, bx + 1.80, 6.14, 1.24, 1.44);
    drawSymStrip(p2, pres, bx + 0.04, 7.90, 0.39, stripsL[0]);
    drawSymStrip(p2, pres, bx + 0.04, 8.62, 0.39, stripsL[1]);
    drawSymStrip(p2, pres, bx + 1.84, 7.90, 0.39, stripsR[0]);
    drawSymStrip(p2, pres, bx + 1.84, 8.62, 0.39, stripsR[1]);
  };
  drawBagPairBlock(tx + 0.14, [sL1, sL2], [sR1, sR2]);
  p2.addShape(pres.ShapeType.line, { x: tx + 3.30, y: 6.04, w: 0, h: 3.56, line: { color: "93C5FD", width: 1.2 } });
  drawBagPairBlock(tx + 3.42, [tL1, tL2], [tR1, tR2]);

  p2.addNotes(
    "Page 2 - Classwork #3 & #4 Answer Key:\n" +
    "- #3: Row 1: '=' (same 4 shapes); Row 2: '≠' (small red circle vs large red circle); Row 3: '≠' (yellow crescent vs blue crescent).\n" +
    "- #4: Left block: Left bag = small red square + large red (not blue) circle; Right bag = large red circle + small blue (not red) square -> '≠' (different size square & color). Right block: Left bag = large red circle + large blue triangle; Right bag = large blue triangle + small red circle -> '≠' (circle size differs)."
  );

  // =========================================================
  // PAGE 3 (HOMEWORK DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 3);

  // =========================================================
  // PAGE 4 (VERSO - HW): HW #1 (Penguin & Bird Balloons) + HW #2 (1..10 Sequence)
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "homework");

  tx = kit.addPrompt(p4, pres, L, g4.cx, 1.02, g4.cw, 1,
    "Match each group of balloons to the number 9, 6, or 10 (color 9 balloons blue, 6 red, 10 yellow):"
  );
  kit.addCard(p4, pres, L, tx, 1.66, cardW, 4.00);

  kit.addImageFit(p4, path.join(A55, "penguin.png"),   tx + 0.16, 2.66, 1.24, 2.30);
  kit.addImageFit(p4, path.join(A55, "pink_bird.png"), tx + 5.18, 1.80, 1.24, 1.40);

  // Exact Key Findings: 9(x4), 6(x3), 10(x5) balloon ovals!
  const balloons = [
    ["9", 1.56, 2.02], ["6", 2.48, 1.88], ["10", 3.42, 2.06], ["9", 4.34, 1.88],
    ["10", 1.68, 3.04], ["9", 2.60, 2.94], ["6", 3.52, 3.04], ["10", 4.46, 2.94],
    ["6", 1.72, 4.10], ["10", 2.74, 4.06], ["9", 3.74, 4.10], ["10", 4.74, 4.02],
  ];
  balloons.forEach(([num, bx, by]) => {
    p4.addShape(pres.ShapeType.ellipse, { x: tx + bx, y: by, w: 0.62, h: 0.78, fill: { color: "FFFFFF" }, line: { color: "3B82F6", width: 1.2 } });
    p4.addText(num, { x: tx + bx, y: by, w: 0.62, h: 0.78, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  });

  kit.addHLine(p4, pres, L, g4.cx, 5.88, g4.cw);

  tx = kit.addPrompt(p4, pres, L, g4.cx, 6.08, g4.cw, 2,
    "Fill in the empty squares with the numbers which come before and after the number in the middle. Draw the arrows to show the sequence:"
  );
  kit.addCard(p4, pres, L, tx, 6.72, cardW, 3.20);

  // Clean original layout: 3 triplets on top (2, 5, 8), 1..10 strip in middle, 2 triplets bottom (3, 9) + butterfly top-left + boy reading bottom-right!
  kit.addImageFit(p4, path.join(A11, "p2_butterfly_pink.png"), tx + 0.14, 6.84, 1.02, 0.94);
  [
    ["2", tx + 1.44, 6.90],
    ["5", tx + 3.16, 6.90],
    ["8", tx + 4.88, 6.90],
  ].forEach(([m, px, py]) => {
    kit.addSignBox(p4, pres, L, px,        py, 0.36, "");
    kit.addSignBox(p4, pres, L, px + 0.38, py, 0.36, m);
    kit.addSignBox(p4, pres, L, px + 0.76, py, 0.36, "");
  });
  for (let n = 1; n <= 10; n++) {
    kit.addSignBox(p4, pres, L, tx + 0.56 + (n - 1) * 0.54, 7.82, 0.44, String(n));
  }
  [
    ["3", tx + 1.56, 8.76],
    ["9", tx + 3.32, 8.76],
  ].forEach(([m, px, py]) => {
    kit.addSignBox(p4, pres, L, px,        py, 0.36, "");
    kit.addSignBox(p4, pres, L, px + 0.38, py, 0.36, m);
    kit.addSignBox(p4, pres, L, px + 0.76, py, 0.36, "");
  });
  kit.addImageFit(p4, path.join(A55, "boy_reading.png"), tx + 5.06, 8.32, 1.38, 1.48);

  p4.addNotes(
    "Page 4 - Homework #1 & #2 Answer Key:\n" +
    "- #1: 9 appears 4 times (blue), 6 appears 3 times (red), 10 appears 5 times (yellow).\n" +
    "- #2: Neighbors of 2 -> 1, 2, 3; 5 -> 4, 5, 6; 8 -> 7, 8, 9; 3 -> 2, 3, 4; 9 -> 8, 9, 10."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson${LESSON_NUM}_Comparison_of_Groups_Not_Equal_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  await kit.saveClean(pres, kit.outPathFor(levelKey, fn, LESSON_FOLDER));
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
  console.log(`Built L${LESSON_NUM} Regular + Advanced.`);
})();

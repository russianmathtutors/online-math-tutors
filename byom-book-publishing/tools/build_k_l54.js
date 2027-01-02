/**
 * Builds Kindergarten Lesson 54: Comparison of groups of objects, = symbol. (Regular + Advanced)
 * Source: Kindergarten_Lesson 54_Comparison of groups of objects, = symbol.pptx (#1-#6)
 *   Classwork (Pages 1-3): #1-#4
 *   Homework  (Pages 4-5): Divider + HW #1-#2 (orig #5-#6)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A54 = path.join(ASSETS, "l54");
const A51 = path.join(ASSETS, "l51");
const A53 = path.join(ASSETS, "l53");

const LESSON_NUM = 54;
const LESSON_TITLE = "Comparison of groups of objects, = symbol";
const LESSON_FOLDER = "Lessons 51-60";

const BAG_TIE = path.join(ASSETS, "brand", "bag_tie.png");
function drawBag(slide, pres, x, y, w, h, border = "3B82F6") {
  slide.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.14, fill: { color: "FFFFFF" }, line: { color: border, width: 1.3 } });
  kit.addImageFit(slide, BAG_TIE, x + w / 2 - 0.14, y - 0.11, 0.28, 0.14);
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1 (Equals Concept) + #2 (Make Equal Groups)
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Study the equal groups paired by one-to-one matching. Learn the '=' symbol:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.42, cardW, 3.12);

  kit.addImageFit(p1, path.join(A51, "boy_pointing.png"), tx + 0.12, 3.55, 0.96, 1.75);
  kit.addImageFit(p1, path.join(A53, "girl_waving.png"),  tx + 0.86, 3.55, 0.96, 1.75);
  kit.addImageFit(p1, path.join(A54, "sun.png"),          tx + 5.56, 2.54, 0.88, 0.88);

  // 3 '=' bag pairs right-center
  const pairSpecs = [
    [2.60, ["circle", "FACC15"], ["triangle", "22C55E"]],
    [3.56, ["square", "3B82F6"], ["circle",   "EF4444"]],
    [4.52, ["triangle","9333EA"],["square",   "F97316"]],
  ];
  pairSpecs.forEach(([py, s1, s2]) => {
    const lx = tx + 2.04, rx = tx + 3.92, bw = 1.48, bh = 0.72;
    drawBag(p1, pres, lx, py, bw, bh);
    drawBag(p1, pres, rx, py, bw, bh);
    p1.addText("=", { x: lx + bw, y: py, w: rx - (lx + bw), h: bh, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.drawGeo(p1, pres, s1[0], lx + 0.24, py + 0.19, 0.34, 0.34, s1[1]);
    kit.drawGeo(p1, pres, s2[0], lx + 0.86, py + 0.19, 0.34, 0.34, s2[1]);
    kit.drawGeo(p1, pres, s1[0], rx + 0.86, py + 0.19, 0.34, 0.34, s1[1]);
    kit.drawGeo(p1, pres, s2[0], rx + 0.24, py + 0.19, 0.34, 0.34, s2[1]);
  });

  kit.addHLine(p1, pres, L, g1.cx, 5.76, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 5.96, g1.cw, 2,
    "Draw the exact same objects inside each pair of bags to make equal groups:"
  );
  kit.addCard(p1, pres, L, tx, 6.50, cardW, 3.44);
  kit.addImageFit(p1, path.join(A54, "boy_megaphone.png"), tx + 0.22, 6.96, 1.40, 2.50);

  [6.84, 8.32].forEach((py) => {
    const lx = tx + 1.88, rx = tx + 4.30, bw = 1.98, bh = 1.12;
    drawBag(p1, pres, lx, py, bw, bh);
    drawBag(p1, pres, rx, py, bw, bh);
    p1.addText("=", { x: lx + bw, y: py, w: rx - (lx + bw), h: bh, fontFace: kit.HEAD_FONT, fontSize: 22, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  });

  p1.addNotes(
    "Page 1 - Classwork #1 & #2 Answer Key:\n" +
    "- #1: Groups are equal (=) when every object in the left bag matches one identical object in the right bag (order doesn't matter).\n" +
    "- #2: Student creative task: draw matching shapes/objects inside both bags in each pair."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 (Find Equalities/Mistakes) + #4 (3x4 Equal Table)
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.02, g2.cw, 3,
    "Check each pair of bags. Fix any mistakes by crossing out extra shapes or adding missing ones so every statement is true:"
  );
  kit.addCard(p2, pres, L, tx, 1.66, cardW, 3.88);

  // 4 pairs (2x2 grid) matching Key Findings:
  // P1: [R,Y,G sq] = [G,R,Y sq] (= true!)
  // P2: [2B tri, G cir, Y sq] = [R tri, Y sq, G cir, B tri] (error: Red tri vs Blue tri!)
  // P3: [2Y cir, 2Y sq] = [Y sq, 3Y cir] (error: extra Y cir vs missing Y sq!)
  // P4: [6G sq] = [6G sq] (= true!)
  const drawMiniBagShapes = (bx, by, bw, bh, shapes) => {
    drawBag(p2, pres, bx, by, bw, bh);
    const cols = shapes.length <= 3 ? shapes.length : (shapes.length <= 4 ? 2 : 3);
    shapes.forEach(([k, col], idx) => {
      const r = Math.floor(idx / cols), c = idx % cols;
      const sx = bx + 0.16 + c * 0.34, sy = by + (shapes.length <= 3 ? 0.36 : 0.18 + r * 0.36);
      kit.drawGeo(p2, pres, k, sx, sy, 0.24, 0.24, col);
    });
  };
  const bagPairs3 = [
    [tx + 0.24, 1.98, [["square","EF4444"],["square","FACC15"],["square","22C55E"]], [["square","22C55E"],["square","EF4444"],["square","FACC15"]]],
    [tx + 3.44, 1.98, [["triangle","3B82F6"],["triangle","3B82F6"],["circle","22C55E"],["square","FACC15"]], [["triangle","EF4444"],["square","FACC15"],["circle","22C55E"],["triangle","3B82F6"]]],
    [tx + 0.24, 3.76, [["circle","FACC15"],["circle","FACC15"],["square","FACC15"],["square","FACC15"]], [["square","FACC15"],["circle","FACC15"],["circle","FACC15"],["circle","FACC15"]]],
    [tx + 3.44, 3.76, Array(6).fill(["square","22C55E"]), Array(6).fill(["square","22C55E"])],
  ];
  bagPairs3.forEach(([px, py, sL, sR]) => {
    drawMiniBagShapes(px, py, 1.24, 1.00, sL);
    p2.addText("=", { x: px + 1.24, y: py, w: 0.44, h: 1.00, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    drawMiniBagShapes(px + 1.68, py, 1.24, 1.00, sR);
  });

  kit.addHLine(p2, pres, L, g2.cx, 5.74, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 5.94, g2.cw, 4,
    "Fill in the empty squares:"
  );
  kit.addCard(p2, pres, L, tx, 6.46, cardW, 3.48);

  kit.addImageFit(p2, path.join(A51, "boy_pointing.png"), tx + 0.14, 7.04, 1.15, 2.30);
  const tx4 = tx + 1.44, ty4 = 6.72, cw4 = 1.22, ch4 = 0.96;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    p2.addShape(pres.ShapeType.rect, { x: tx4 + c * cw4, y: ty4 + r * ch4, w: cw4, h: ch4, fill: { color: "FFFFFF" }, line: { color: "1E40AF", width: 1.2 } });
  }
  // Exact Original Slide 4 3x4 single-shape table:
  // R0: Red △, Red ○, [], Red ▬
  // R1: [], Red ○, Red ■, []
  // R2: Yellow △, [], Yellow ■, []
  const t4Cells = [
    [0, 0, "triangle", "EF4444", 0.50, 0.48],
    [0, 1, "circle",   "EF4444", 0.48, 0.48],
    [0, 3, "rect",     "EF4444", 0.56, 0.36],
    [1, 1, "circle",   "EF4444", 0.48, 0.48],
    [1, 2, "square",   "EF4444", 0.46, 0.46],
    [2, 0, "triangle", "FACC15", 0.50, 0.48],
    [2, 2, "square",   "FACC15", 0.46, 0.46],
  ];
  t4Cells.forEach(([r, c, k, col, w, h]) => {
    kit.drawGeo(p2, pres, k, tx4 + c * cw4 + (cw4 - w) / 2, ty4 + r * ch4 + (ch4 - h) / 2, w, h, col);
  });

  p2.addNotes(
    "Page 2 - Classwork #3 & #4 Answer Key:\n" +
    "- #3: Top-left (=) & Bottom-right (=) are true! Top-right error: left has 2 blue triangles while right has 1 red + 1 blue triangle (replace red triangle with blue). Bottom-left error: left has 2 yellow circles + 2 yellow squares while right has 1 yellow square + 3 yellow circles.\n" +
    "- #4: Column shapes: Col 1 = Triangle, Col 2 = Circle, Col 3 = Square, Col 4 = Rectangle. Row 1 & Row 2 are Red; Row 3 is Yellow (draw R1C3 Red square, R2C1 Red triangle, R2C4 Red rectangle, R3C2 Yellow circle, R3C4 Yellow rectangle)."
  );

  // =========================================================
  // PAGE 3 (HOMEWORK DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 3);

  // =========================================================
  // PAGE 4 (VERSO - HW): HW #1 (Grandma Farmyard) + HW #2 (Shape Rows & Order)
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "homework");

  tx = kit.addPrompt(p4, pres, L, g4.cx, 1.02, g4.cw, 1,
    "Who lives in Grandma's yard? Count how many white & yellow fence boards, birds, and chicks there are:"
  );
  kit.addCard(p4, pres, L, tx, 1.66, cardW, 3.60);

  // Grandma + 10-board fence + peacock, crow, rooster, hen + 3 yellow chicks + 1 black chick + 2 white geese
  kit.addImageFit(p4, path.join(A54, "grandma.png"),  tx + 0.16, 1.80, 1.15, 2.25);
  kit.addImageFit(p4, path.join(A54, "fence_10.png"), tx + 1.46, 1.78, 4.94, 0.96);
  kit.addImageFit(p4, path.join(A54, "peacock.png"),  tx + 1.44, 2.78, 1.05, 1.08);
  kit.addImageFit(p4, path.join(A54, "crow.png"),     tx + 2.60, 2.90, 0.85, 0.90);
  kit.addImageFit(p4, path.join(A54, "rooster.png"),  tx + 3.55, 2.84, 0.96, 1.02);
  kit.addImageFit(p4, path.join(A54, "hen.png"),      tx + 4.58, 2.92, 0.92, 0.96);
  kit.addImageFit(p4, path.join(A54, "goose.png"),    tx + 5.58, 2.80, 0.84, 1.06);

  // Bottom farm row: second goose + 3 yellow chicks + 1 black chick + count boxes
  kit.addImageFit(p4, path.join(A54, "goose.png"),        tx + 0.36, 4.02, 0.84, 1.04);
  kit.addImageFit(p4, path.join(A54, "chick_yellow.png"), tx + 1.48, 4.30, 0.68, 0.72);
  kit.addImageFit(p4, path.join(A54, "chick_yellow.png"), tx + 2.22, 4.30, 0.68, 0.72);
  kit.addImageFit(p4, path.join(A54, "chick_yellow.png"), tx + 2.96, 4.30, 0.68, 0.72);
  kit.addImageFit(p4, path.join(A54, "chick_black.png"),  tx + 3.74, 4.30, 0.68, 0.72);

  p4.addText("White:", { x: tx + 4.42, y: 4.18, w: 0.56, h: 0.34, fontFace: kit.BODY_FONT, fontSize: 9.2, bold: true, color: L.muted, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, tx + 5.02, 4.16, 0.36, "");
  p4.addText("Yel:", { x: tx + 5.42, y: 4.18, w: 0.42, h: 0.34, fontFace: kit.BODY_FONT, fontSize: 9.2, bold: true, color: L.muted, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, tx + 5.88, 4.16, 0.36, "");
  p4.addText("Birds total:", { x: tx + 4.42, y: 4.64, w: 1.12, h: 0.38, fontFace: kit.BODY_FONT, fontSize: 9.5, bold: true, color: L.muted, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, tx + 5.62, 4.62, 0.42, "");

  kit.addHLine(p4, pres, L, g4.cx, 5.48, g4.cw);

  tx = kit.addPrompt(p4, pres, L, g4.cx, 5.68, g4.cw, 2,
    "Compare the two rows of shapes. In the number row below, circle the 4th number from the left and cross out the 3rd from the right:",
    { isChallenge: isAdv }
  );
  kit.addCard(p4, pres, L, tx, 6.40, cardW, 3.52);

  // Exact Key Findings Row 1 (14): O,□,△,△,O,□,□,□,△,O,□,△,□,O
  const r1Shapes = ["circle","square","triangle","triangle","circle","square","square","square","triangle","circle","square","triangle","square","circle"];
  r1Shapes.forEach((k, i) => {
    kit.drawGeo(p4, pres, k, tx + 0.32 + i * 0.43, 6.76, 0.32, 0.32, "E0F2FE", "1E293B");
  });
  // Row 2 (6): □,□,O,△,□,□
  const r2Shapes = ["square","square","circle","triangle","square","square"];
  r2Shapes.forEach((k, i) => {
    kit.drawGeo(p4, pres, k, tx + 1.98 + i * 0.46, 7.62, 0.34, 0.34, "FEF9C3", "1E293B");
  });
  // Bottom row: 2, 5, 7, 10, 3, 1, 8, 5, 8, 4 (4th from left = 10; 3rd from right = 5)
  ["2","5","7","10","3","1","8","5","8","4"].forEach((v, i) => {
    kit.addSignBox(p4, pres, L, tx + 0.44 + i * 0.58, 8.84, 0.44, v);
  });

  p4.addNotes(
    "Page 4 - Homework #1 & #2 Answer Key:\n" +
    "- #1: Fence has 10 boards (5 white + 5 yellow). Birds: 1 peacock, 1 crow, 1 rooster, 1 hen, 2 white geese, 4 chicks (3 yellow + 1 black) = 10 birds total!\n" +
    "- #2: Row 1 has 14 shapes (4 circles, 6 squares, 4 triangles); Row 2 has 6 shapes (4 squares, 1 circle, 1 triangle). Number row: 4th from left = 10; 3rd from right = 5."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson${LESSON_NUM}_Comparison_of_Groups_Equals_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  await kit.saveClean(pres, kit.outPathFor(levelKey, fn, LESSON_FOLDER));
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
  console.log(`Built L${LESSON_NUM} Regular + Advanced.`);
})();

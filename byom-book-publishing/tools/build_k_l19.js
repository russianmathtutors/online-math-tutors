/**
 * Builds Kindergarten Lesson 19: Math Games. (Regular + Advanced)
 * Source: Kindergarten_Lesson 19_Math games.pptx (#1-#6)
 *   Classwork (Pages 1-2): #1-#4
 *   Homework  (Pages 3-4): Divider + HW #1-#2 (original #5-#6)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A19 = path.join(ASSETS, "l19");
const A4  = path.join(ASSETS, "l4");
const LESSON_NUM = 19;
const LESSON_TITLE = "Math Games";

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 19: Math Games`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 19`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 Finish drawing the pictures, fill in the empty squares, and compare...
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.86, g1.cw, 1,
    "Finish drawing the pictures, fill in the empty squares, and compare the number of objects in each box by making up pairs:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  const pW1 = 2.06, pGap1 = 0.21, boxW1 = 0.96, boxH1 = 2.74;
  const rowY1 = 2.48;

  const drawPair1 = (col, nL, sym, nR, drawItems) => {
    const px = tx + col * (pW1 + pGap1);
    kit.addCard(p1, pres, L, px, rowY1, boxW1, boxH1, { border: "94A3B8", radius: 0.14 });
    kit.addCard(p1, pres, L, px + boxW1 + 0.14, rowY1, boxW1, boxH1, { border: "94A3B8", radius: 0.14 });
    if (drawItems) drawItems(px, px + boxW1 + 0.14);
    const midL = px + boxW1 / 2;
    const midR = px + boxW1 + 0.14 + boxW1 / 2;
    const midC = px + pW1 / 2;
    p1.addShape(pres.ShapeType.line, { x: midL, y: rowY1 + boxH1, w: 0, h: 0.14, line: { color: "64748B", width: 0.9 } });
    p1.addShape(pres.ShapeType.line, { x: midR, y: rowY1 + boxH1, w: 0, h: 0.14, line: { color: "64748B", width: 0.9 } });
    kit.addSignBox(p1, pres, L, midL - 0.21, rowY1 + boxH1 + 0.14, 0.42, nL);
    kit.addSignBox(p1, pres, L, midC - 0.21, rowY1 + boxH1 + 0.14, 0.42, sym);
    kit.addSignBox(p1, pres, L, midR - 0.21, rowY1 + boxH1 + 0.14, 0.42, nR);
  };

  const pCar = path.join(A4, "p9_car.png");
  const pTrk = path.join(A19, "p1_truck.png");
  drawPair1(0, "", "", "", (lx, rx) => {
    for (let i = 0; i < 3; i++) {
      const iy = rowY1 + 0.16 + i * 0.84;
      kit.addImageFit(p1, pCar, lx + 0.08, iy, boxW1 - 0.16, 0.72);
      kit.addImageFit(p1, pTrk, rx + 0.06, iy, boxW1 - 0.12, 0.74);
    }
  });
  drawPair1(1, "4", "", "5", null);
  drawPair1(2, "", "<", "", null);

  kit.addHLine(p1, pres, L, g1.cx, 5.98, g1.cw);

  // #2 Write a little story of what happened in the picture. Number the pictures in the correct order.
  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.14, g1.cw, 2,
    "Tell a little story of what happened in the picture. Number the pictures in the correct order."
  );
  kit.addCard(p1, pres, L, tx, 6.66, cardW, 3.50);
  const panW = 1.18, panH = 2.26, panGap = 0.11;
  const panX0 = tx + (cardW - (5 * panW + 4 * panGap)) / 2;
  for (let i = 1; i <= 5; i++) {
    const px = panX0 + (i - 1) * (panW + panGap);
    kit.addImageFit(p1, path.join(A19, `p2_panel_${i}.png`), px, 6.78, panW, panH);
    // Large, child-friendly 0.46" writing circle at bottom-right of each panel (covers tiny baked circle!)
    p1.addShape(pres.ShapeType.ellipse, {
      x: px + panW - 0.47, y: 6.78 + panH - 0.47, w: 0.46, h: 0.46,
      fill: { color: "FFFFFF" }, line: { color: "3B82F6", width: 1.4 },
    });
  }
  // 2 clean ruled writing lines below the 5 panels for story title/sentences!
  for (let r = 0; r < 2; r++) {
    const ly = 9.40 + r * 0.46;
    p1.addShape(pres.ShapeType.line, {
      x: tx + 0.24, y: ly, w: cardW - 0.48, h: 0,
      line: { color: "CBD5E1", width: 0.9, dashType: "dash" },
    });
  }

  p1.addNotes(
    "Lesson 19 Objectives: Practice comparing sets using pairs (<, >, =), sequence a 5-step story chronologically, continue a detailed train pattern on a grid, solve addition/subtraction on a number line (Parachutists), solve a logic path maze, and follow a color-substitution key.\n\n" +
    "#1 Answer key: Pair 1: 3 = 3 (cars vs trucks); Pair 2: draw 4 objects and 5 objects, write 4 < 5; Pair 3: draw any two groups where left < right (e.g. 2 < 3 or 1 < 4) and write the matching numbers.\n" +
    "#2 Answer key (left to right panel numbers): 3 (rain + open umbrella), 1 (sunny + dry grass), 4 (rain stopping + puddle), 2 (cloud approaching sun), 5 (sunny again + puddle left behind)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // #3 Continue the pattern:
  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.96, g2.cw, 3, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 1.40, cardW, 1.72);
  kit.addImageFit(p2, path.join(A19, "p3_train_grid.png"), tx + 0.16, 1.62, cardW - 0.32, 1.28);

  kit.addHLine(p2, pres, L, g2.cx, 3.30, g2.cw);

  // #4 Parachutists:
  tx = kit.addPrompt(p2, pres, L, g2.cx, 3.46, g2.cw, 4,
    "Parachutists: Solve each problem and draw a line to land on the right number.",
    { isChallenge: isAdv }
  );
  kit.addCard(p2, pres, L, tx, 3.98, cardW, 6.18);

  const pPara = path.join(A19, "p4_parachute.png");
  const chutes = [
    { expr: "5 − 3", x: tx + 0.22, y: 4.30, fill: "EBF5FF", brd: "93C5FD" },
    { expr: "5 − 4", x: tx + 1.24, y: 5.96, fill: "FEF9C3", brd: "FDE047" },
    { expr: "1 + 2", x: tx + 2.28, y: 4.14, fill: "ECFDF5", brd: "86EFAC" },
    { expr: "3 + 2", x: tx + 3.32, y: 5.96, fill: "FFEDD5", brd: "FDBA74" },
    { expr: "2 + 2", x: tx + 4.34, y: 4.28, fill: "FCE7F3", brd: "F9A8D4" },
    { expr: "4 + 1", x: tx + 5.34, y: 5.96, fill: "EBF5FF", brd: "93C5FD" },
  ];
  const chW = 1.04, chH = 1.26, tagW = 0.96, tagH = 0.42;
  chutes.forEach((c) => {
    kit.addImageFit(p2, pPara, c.x, c.y, chW, chH);
    const tagX = c.x + (chW - tagW) / 2;
    const tagY = c.y + chH + 0.04;
    p2.addShape(pres.ShapeType.roundRect, {
      x: tagX, y: tagY, w: tagW, h: tagH, rectRadius: 0.06,
      fill: { color: c.fill }, line: { color: c.brd, width: 1.1 },
    });
    p2.addText(c.expr, {
      x: tagX, y: tagY, w: tagW, h: tagH,
      fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  });

  // Number line 0..7 along bottom of card
  const nlX0 = tx + 1.16, nlStep = 0.56, nlY = 9.48;
  p2.addShape(pres.ShapeType.line, {
    x: nlX0, y: nlY, w: 7 * nlStep + 0.48, h: 0,
    line: { color: "1E293B", width: 1.5 },
  });
  for (let n = 0; n <= 7; n++) {
    const nx = nlX0 + n * nlStep;
    p2.addShape(pres.ShapeType.line, {
      x: nx, y: nlY - 0.08, w: 0, h: 0.16,
      line: { color: "1E293B", width: 1.3 },
    });
    p2.addText(String(n), {
      x: nx - 0.18, y: nlY + 0.12, w: 0.36, h: 0.28,
      fontFace: kit.HEAD_FONT, fontSize: 12.5, bold: true, color: L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  }
  // Smooth graceful curved landing line from `5 - 3` tag bottom to tick `2`!
  const exStartX = chutes[0].x + chW / 2 - 0.08;
  const exStartY = chutes[0].y + chH + 0.04 + tagH - 0.04;
  const tick2X = nlX0 + 2 * nlStep + 0.08;
  p2.addImage({
    path: path.join(A19, "p4_soft_curve.png"),
    x: exStartX, y: exStartY, w: tick2X - exStartX, h: nlY - 0.04 - exStartY,
  });

  p2.addNotes(
    "#3 Train pattern: Trace the solid and dashed trains, then draw and color the next train on the right.\n" +
    "#4 Parachutists Answer key: 5 - 3 = 2 (example); 5 - 4 = 1; 1 + 2 = 3; 3 + 2 = 5; 2 + 2 = 4; 4 + 1 = 5 (note: two parachutists land on 5!)."
  );

  // =========================================================
  // PAGE 3 (RECTO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 3);

  // =========================================================
  // PAGE 4 (VERSO - HW): HW #1-#2 (original #5-#6)
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "homework");

  // HW #1 (orig #5): Maze game. Help the geometric shapes to get home.
  tx = kit.addPrompt(p4, pres, L, g4.cx, 0.96, g4.cw, 1,
    "Maze game. Help the geometric shapes to get home.",
    { isChallenge: isAdv }
  );
  kit.addCard(p4, pres, L, tx, 1.40, cardW, 4.18);
  kit.addImageFit(p4, path.join(A19, "p5_shapes_maze.png"), tx + 0.14, 1.48, cardW - 0.28, 4.02);

  kit.addHLine(p4, pres, L, g4.cx, 5.74, g4.cw);

  // HW #2 (orig #6): Color the pictures correctly:
  tx = kit.addPrompt(p4, pres, L, g4.cx, 5.90, g4.cw, 2, "Color the pictures correctly:");
  kit.addCard(p4, pres, L, tx, 6.32, cardW, 3.84);
  kit.addImageFit(p4, path.join(A19, "p6_flowers.png"), tx + 0.22, 6.42, cardW - 0.44, 1.72);
  p4.addShape(pres.ShapeType.line, {
    x: tx + 0.30, y: 8.22, w: cardW - 0.60, h: 0,
    line: { color: L.hairline, width: 0.9 },
  });
  kit.addImageFit(p4, path.join(A19, "p6_trains.png"), tx + 0.22, 8.32, cardW - 0.44, 1.74);

  p4.addNotes(
    "Homework #1 (orig #5) Shapes Maze: Every shape must avoid paths blocked by its own crossed-out symbol (e.g., circle cannot pass a crossed-out circle) and reach its matching house on the right.\n" +
    "Homework #2 (orig #6) Color-Substitution Key:\n" +
    "Top (Flower): Green -> Green, Yellow -> Green, Red -> Blue, Blue -> Yellow.\n" +
    "Bottom (Train): Green -> Yellow, Red -> Green, Yellow -> Blue, Blue -> Red."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson19_Math_Games_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, "Lessons 11-20");
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

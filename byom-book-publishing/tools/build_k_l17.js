/**
 * Builds Kindergarten Lesson 17: More and Less, < and > Symbols. (Regular + Advanced)
 * Source: Kindergarten_Lesson 17_More and less, < and > symbols.pptx (#1-#7 including #3.1/#3.2)
 *   Classwork (Pages 1-2): #1-#3 (#3 combines all 6 comparison pairs from #3.1 & #3.2)
 *   Homework  (Pages 3-4): Divider + HW #1-#4 (original #4-#7)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A17 = path.join(ASSETS, "l17");
const A11 = path.join(ASSETS, "l11");
const A10 = path.join(ASSETS, "l10");
const LESSON_NUM = 17;
const LESSON_TITLE = "More and Less, < and > Symbols";

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 17: More and Less`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 17`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 Which aquarium has more fish and which has less? Write the < and > symbols:
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Which aquarium has more fish and which has less? Write the < and > symbols:"
  );
  kit.addCard(p1, pres, L, tx, 2.34, g1.rightEdge - tx, 4.18);
  // Top row: 5 fish [ ] 1 fish
  kit.addImageFit(p1, path.join(A17, "p1_bowl_5.png"), tx + 0.34, 2.48, 2.16, 1.84);
  kit.addSignBox(p1, pres, L, tx + 3.04, 3.16, 0.52, "");
  kit.addImageFit(p1, path.join(A17, "p1_bowl_1.png"), tx + 4.08, 2.48, 2.16, 1.84);
  // Bottom row: 2 orange fish [ ] 5 blue fish (matches L17_hi/Slide2.PNG!)
  kit.addImageFit(p1, path.join(A17, "p1_bowl_2.png"),      tx + 0.34, 4.52, 2.16, 1.84);
  kit.addSignBox(p1, pres, L, tx + 3.04, 5.20, 0.52, "");
  kit.addImageFit(p1, path.join(A17, "p1_bowl_5_blue.png"), tx + 4.08, 4.52, 2.16, 1.84);

  kit.addHLine(p1, pres, L, g1.cx, 6.72, g1.cw);

  // #2 Are there equal numbers of balls? (8 smaller glossy yellow balls vs 6 bigger glossy green balls = same total height!)
  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.88, g1.cw, 2,
    "Are there equal numbers of balls?",
    { isChallenge: isAdv }
  );
  kit.addCard(p1, pres, L, tx, 7.34, g1.rightEdge - tx, 2.78);
  kit.addImageFit(p1, path.join(A17, "p2_abacus_rods.png"), tx + 0.24, 7.44, g1.rightEdge - tx - 0.48, 2.58);

  p1.addNotes(
    "Lesson 17 Objectives: Compare quantities using '<' (less than) and '>' (greater than) symbols, understand conservation of number (smaller items can fit more in the same height!), and solve shape grouping & counting puzzles.\n\n" +
    "#1 Answer key: Top row: 5 > 1 (left aquarium has more fish). Bottom row: 2 < 5 (right aquarium has more fish).\n" +
    "#2 Answer key: NO! Even though both stacks are the exact same height, the left rod has 8 smaller yellow balls and the right rod has 6 larger green balls (8 > 6)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 (All 6 comparison pairs from #3.1 & #3.2!)
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.96, g2.cw, 3,
    "Compare using the <, >, and = symbols:"
  );

  const pW3 = 2.06, pGap3 = 0.21, boxW3 = 0.96, boxH3 = 3.24;
  const drawComparePair = (col, rowY, leftSpec, rightSpec, nL, sym, nR, pairLines = false) => {
    const px = tx + col * (pW3 + pGap3);
    kit.addCard(p2, pres, L, px, rowY, boxW3, boxH3, { border: "94A3B8", radius: 0.14 });
    kit.addCard(p2, pres, L, px + boxW3 + 0.14, rowY, boxW3, boxH3, { border: "94A3B8", radius: 0.14 });

    const renderSpec = (bx, spec) => {
      if (spec.geo) {
        const n = spec.count;
        const sh = (boxH3 - 0.30) / n;
        for (let i = 0; i < n; i++) {
          const gy = rowY + 0.15 + i * sh + (sh - spec.h) / 2;
          kit.drawGeo(p2, pres, spec.geo, bx + (boxW3 - spec.w) / 2, gy, spec.w, spec.h, spec.fill);
        }
      } else {
        const imgs = spec.imgs;
        const n = imgs.length;
        const sh = (boxH3 - 0.18) / n;
        imgs.forEach((fp, i) => {
          kit.addImageFit(p2, fp, bx + 0.08, rowY + 0.09 + i * sh, boxW3 - 0.16, sh - 0.04);
        });
      }
    };
    renderSpec(px, leftSpec);
    renderSpec(px + boxW3 + 0.14, rightSpec);

    if (pairLines) {
      p2.addShape(pres.ShapeType.line, { x: px + boxW3 - 0.16, y: rowY + 0.72, w: 0.46, h: 0.0, line: { color: "92400E", width: 1.1 } });
      p2.addShape(pres.ShapeType.line, { x: px + boxW3 - 0.16, y: rowY + 1.66, w: 0.46, h: 0.68, flipV: true, line: { color: "92400E", width: 1.1 } });
    }
    const midL = px + boxW3 / 2;
    const midR = px + boxW3 + 0.14 + boxW3 / 2;
    const midC = px + pW3 / 2;
    p2.addShape(pres.ShapeType.line, { x: midL, y: rowY + boxH3, w: 0, h: 0.14, line: { color: "64748B", width: 0.9 } });
    p2.addShape(pres.ShapeType.line, { x: midR, y: rowY + boxH3, w: 0, h: 0.14, line: { color: "64748B", width: 0.9 } });
    kit.addSignBox(p2, pres, L, midL - 0.21, rowY + boxH3 + 0.14, 0.42, nL);
    kit.addSignBox(p2, pres, L, midC - 0.21, rowY + boxH3 + 0.14, 0.42, sym);
    kit.addSignBox(p2, pres, L, midR - 0.21, rowY + boxH3 + 0.14, 0.42, nR);
  };

  const pBird = path.join(A17, "p3_bird.png");
  const pAnts = [path.join(A17, "p3_ant_1.png"), path.join(A17, "p3_ant_2.png"), path.join(A17, "p3_ant_3.png")];
  const pCar  = path.join(A11, "p7_carrot.png");
  const pBun1 = path.join(ASSETS, "l18", "p6_bunny_1.png");
  const pBun2 = path.join(ASSETS, "l18", "p6_bunny_2.png");
  const pMush = path.join(ASSETS, "l16", "p7_mush_brown_1.png");
  const pHdg  = path.join(A10, "p6_1_hedgehog.png");
  const pBsk  = path.join(A17, "p3_basketball.png");
  const pRedB = path.join(ASSETS, "l7", "p1_ball_red.png");
  const pMice = [
    path.join(A17, "p3_mouse_1.png"),
    path.join(A17, "p3_mouse_2.png"),
    path.join(A17, "p3_mouse_3.png"),
    path.join(A17, "p3_mouse_4.png"),
    path.join(A17, "p3_mouse.png"),
  ];
  const pCats = [
    path.join(A17, "p3_cat_1.png"),
    path.join(A17, "p3_cat_2.png"),
    path.join(A17, "p3_cat_3.png"),
    path.join(A17, "p3_cat_4.png"),
  ];

  // Row 1 (#3.1): 2 birds < 3 distinct watercolor ants | 3 carrots > 2 distinct bunnies | 4 mushrooms > 3 hedgehogs
  drawComparePair(0, 1.48, { imgs: [pBird, pBird] }, { imgs: pAnts }, "2", "<", "3", true);
  drawComparePair(1, 1.48, { imgs: [pCar, pCar, pCar] }, { imgs: [pBun1, pBun2] }, "3", "", "", false);
  drawComparePair(2, 1.48, { imgs: [pMush, pMush, pMush, pMush] }, { imgs: [pHdg, pHdg, pHdg] }, "", "", "", false);

  kit.addHLine(p2, pres, L, g2.cx, 5.58, g2.cw);

  // Row 2 (#3.2): 3 basketballs < 4 red balls | 3 blue rects = 3 green hexes | 5 distinct mice > 4 distinct cats
  drawComparePair(0, 5.86, { imgs: [pBsk, pBsk, pBsk] }, { imgs: [pRedB, pRedB, pRedB, pRedB] }, "", "", "", false);
  drawComparePair(1, 5.86, { geo: "rect", count: 3, w: 0.68, h: 0.36, fill: "0070C0" }, { geo: "hexagon", count: 3, w: 0.60, h: 0.56, fill: "4D7C35" }, "", "", "", false);
  drawComparePair(2, 5.86, { imgs: pMice }, { imgs: pCats }, "", "", "", false);

  p2.addNotes(
    "#3 Answer key:\n" +
    "Top row: 2 < 3 (birds vs ants, example); 3 > 2 (carrots vs bunnies); 4 > 3 (mushrooms vs hedgehogs).\n" +
    "Bottom row: 3 < 4 (basketballs vs red balls); 3 = 3 (blue rectangles vs green hexagons - trick check!); 5 > 4 (mice vs cats)."
  );

  // =========================================================
  // PAGE 3 (RECTO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 3);

  // =========================================================
  // PAGE 4 (VERSO - HW): HW #1-#4 (original #4-#7)
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "homework");

  // Top split: HW #1 (orig #4) left | HW #2 (orig #5) right
  const halfW = 3.38;
  // HW #1 (orig #4): Group the following shapes and solve the problems:
  let txL = kit.addPrompt(p4, pres, L, g4.cx, 0.96, halfW, 1,
    "Group the following shapes and solve the problems:",
    { h: 0.44, fontSize: 10.8 }
  );
  kit.addCard(p4, pres, L, g4.cx, 1.48, halfW, 3.16);
  // Exact 5 shapes from L17_hi/Slide5.PNG:
  kit.drawGeo(p4, pres, "triangle", g4.cx + 0.16, 1.62, 0.96, 0.96, "0070C0");
  kit.drawGeo(p4, pres, "circle",   g4.cx + 1.46, 1.62, 0.92, 0.92, "C00000");
  kit.drawGeo(p4, pres, "triangle", g4.cx + 0.36, 2.74, 0.56, 0.50, "0070C0");
  kit.drawGeo(p4, pres, "circle",   g4.cx + 1.42, 2.72, 0.50, 0.50, "0070C0");
  kit.drawGeo(p4, pres, "circle",   g4.cx + 2.54, 2.60, 0.50, 0.50, "C00000");

  // 4 equations in 2x2 grid at bottom of card
  const eqs4 = [
    ["3 + 2 =", g4.cx + 0.14, 3.48], ["5 − 3 =", g4.cx + 1.78, 3.48],
    ["2 + 3 =", g4.cx + 0.14, 4.04], ["5 − 2 =", g4.cx + 1.78, 4.04],
  ];
  for (const [txt, ex, ey] of eqs4) {
    p4.addText(txt, { x: ex, y: ey, w: 0.96, h: 0.40, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p4, pres, L, ex + 1.02, ey, 0.40, "");
  }

  // HW #2 (orig #5): Cross out as many circles as the postman has to carry letters.
  const rxR = g4.cx + halfW + 0.34;
  kit.addPrompt(p4, pres, L, rxR, 0.96, halfW, 2,
    "Cross out as many circles as the postman has to carry letters.",
    { h: 0.44, fontSize: 10.8, isChallenge: isAdv }
  );
  kit.addCard(p4, pres, L, rxR, 1.48, halfW, 3.16);
  kit.addImageFit(p4, path.join(A17, "p5_envelopes_6.png"), rxR + 0.16, 1.56, halfW - 0.32, 2.34);
  // Exact 13-shape strip below envelopes: O, O, sq, tri, O, sq, O, O, O, tri, tri, sq, O
  const stripX = rxR + 0.14, stripY = 4.06, stripW = halfW - 0.28, stripH = 0.44;
  p4.addShape(pres.ShapeType.rect, { x: stripX, y: stripY, w: stripW, h: stripH, fill: { color: "FFFFFF" }, line: { color: "92400E", width: 0.9 } });
  const seq5 = ["circle", "circle", "square", "triangle", "circle", "square", "circle", "circle", "circle", "triangle", "triangle", "square", "circle"];
  const step5 = (stripW - 0.12) / seq5.length;
  seq5.forEach((k, i) => {
    const sSz = Math.min(step5 - 0.03, 0.24);
    kit.drawGeo(p4, pres, k, stripX + 0.06 + i * step5 + (step5 - sSz) / 2, stripY + (stripH - sSz) / 2, sSz, sSz, "FFFFFF", "1E293B", 1.0);
  });

  kit.addHLine(p4, pres, L, g4.cx, 4.82, g4.cw);

  // HW #3 (orig #6): Which kite required more parts to make? Color the smaller kite like the bigger one:
  tx = kit.addPrompt(p4, pres, L, g4.cx, 4.98, g4.cw, 3,
    "Which kite required more parts to make? Color the smaller kite like the bigger one:"
  );
  kit.addCard(p4, pres, L, tx, 5.42, g4.rightEdge - tx, 2.32);
  kit.addImageFit(p4, path.join(A17, "p6_kites.png"), tx + 0.14, 5.50, g4.rightEdge - tx - 0.28, 2.16);

  kit.addHLine(p4, pres, L, g4.cx, 7.92, g4.cw);

  // HW #4 (orig #7): Continue the pattern: (Exact 3 x 20 red stepped pyramid + green squares from L17_hi/Slide6.PNG)
  tx = kit.addPrompt(p4, pres, L, g4.cx, 8.08, g4.cw, 4, "Continue the pattern:");
  kit.addCard(p4, pres, L, tx, 8.52, g4.rightEdge - tx, 1.62);
  const gx7 = tx + 0.14, cols7 = 20, cw7 = 6.32 / cols7, ch7 = cw7, gy7 = 8.52 + (1.62 - 3 * ch7) / 2;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < cols7; c++) {
      p4.addShape(pres.ShapeType.rect, {
        x: gx7 + c * cw7, y: gy7 + r * ch7, w: cw7, h: ch7,
        fill: { color: "FFFFFF" }, line: { color: "1F2937", width: 0.72 },
      });
    }
  }
  const drawStepUnit = (c0, dashed = false) => {
    const dash = dashed ? "dash" : "solid";
    // Green squares: bottom center (c0+3, row 2) and top right-gap (c0+6, row 0)
    p4.addShape(pres.ShapeType.rect, { x: gx7 + (c0 + 3) * cw7, y: gy7 + 2 * ch7, w: cw7, h: ch7, fill: { color: dashed ? "FFFFFF" : "4D7C35" }, line: { color: "1F2937", width: 1.15, dashType: dash } });
    p4.addShape(pres.ShapeType.rect, { x: gx7 + (c0 + 6) * cw7, y: gy7,           w: cw7, h: ch7, fill: { color: dashed ? "FFFFFF" : "4D7C35" }, line: { color: "1F2937", width: 1.15, dashType: dash } });
    // Red stepped pyramid path: (0,3)-(1,3)-(1,2)-(2,2)-(2,1)-(3,1)-(3,0)-(4,0)-(4,1)-(5,1)-(5,2)-(6,2)-(6,3)-(7,3)
    const pts = [[0,3],[1,3],[1,2],[2,2],[2,1],[3,1],[3,0],[4,0],[4,1],[5,1],[5,2],[6,2],[6,3],[7,3]];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
      p4.addShape(pres.ShapeType.line, {
        x: gx7 + (c0 + Math.min(x1, x2)) * cw7, y: gy7 + Math.min(y1, y2) * ch7,
        w: Math.abs(x2 - x1) * cw7, h: Math.abs(y2 - y1) * ch7,
        line: { color: "C00000", width: 1.9, dashType: dash },
      });
    }
  };
  drawStepUnit(0, false);
  drawStepUnit(6, true);

  p4.addNotes(
    "HW #1 (orig #4) Answer key: Group by COLOR (3 blue + 2 red), SHAPE (3 circles + 2 triangles), or SIZE (2 big + 3 small). Equations: 3 + 2 = 5, 2 + 3 = 5, 5 - 3 = 2, 5 - 2 = 3.\n" +
    "HW #2 (orig #5) Answer key: There are 6 overlapping envelopes! Cross out 6 of the 7 circles in the strip below (leaving 1 circle uncrossed).\n" +
    "HW #3 (orig #6) Answer key: NEITHER - both kites have the EXACT same number of parts (7 squares + 1 head + 1 tail = 9 parts each!). Color the smaller kite from head to tail matching the top kite's order from head to tail: Green (given), Red, Blue, Yellow, Green, Red, Blue.\n" +
    "HW #4 (orig #7) Answer key: Continue the repeating 6-column red staircase pyramid with green square at the center base and green square in the top valley between pyramids."
  );

  const outFile = kit.outPathFor(
    levelKey,
    `RMT_BYOM_Kindergarten_Lesson17_More_and_Less_${kit.LEVELS[levelKey].levelTitle}.pptx`,
    "Lessons 11-20"
  );
  await kit.saveClean(pres, outFile);
  console.log("Saved:", outFile);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

/**
 * Builds Kindergarten Lesson 16: As Many As, ≠ and = Symbols. (Regular + Advanced)
 * Source: Kindergarten_Lesson 16_As many as, ≠ and = symbols.pptx (8 problems, #1-#8)
 *   Classwork (Pages 1-2): #1-#5
 *   Homework  (Pages 3-4): Divider + HW #1-#3 (original #6-#8)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A16 = path.join(ASSETS, "l16");
const A15 = path.join(ASSETS, "l15");
const A12 = path.join(ASSETS, "l12");
const A11 = path.join(ASSETS, "l11");
const A10 = path.join(ASSETS, "l10");
const LESSON_NUM = 16;
const LESSON_TITLE = "As Many As, ≠ and = Symbols";

function addEqRow(slide, pres, L, x, y, a, op, b, sz = 0.38) {
  const drawSlot = (sx, val) => {
    if (val) {
      slide.addText(val, { x: sx, y, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    } else {
      kit.addSignBox(slide, pres, L, sx, y, sz, "");
    }
  };
  drawSlot(x, a);
  slide.addText(op, { x: x + sz, y, w: 0.22, h: sz, fontFace: kit.BODY_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawSlot(x + sz + 0.22, b);
  slide.addText("=", { x: x + 2 * sz + 0.22, y, w: 0.22, h: sz, fontFace: kit.BODY_FONT, fontSize: 13.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(slide, pres, L, x + 2 * sz + 0.44, y, sz, "");
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 16: As Many As, ≠ and =`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 16`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 Sandbox 1-to-1 matching (5 children, 5 shovels, 6 buckets)
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "How can you tell if there are more children or shovels without counting? More children or buckets? Draw as many balloons as there are children.",
    { h: 0.64, fontSize: 11.0 }
  );
  kit.addCard(p1, pres, L, tx, 2.58, g1.rightEdge - tx, 3.68);
  kit.addImageFit(p1, path.join(A16, "p1_sandbox.png"), tx + 0.14, 2.66, g1.rightEdge - tx - 0.28, 3.52);

  // Generous dashed drawing zone for drawing balloons!
  kit.addCard(p1, pres, L, tx, 6.40, g1.rightEdge - tx, 1.06, { border: "94A3B8", dash: true, fill: L.zoneBg });
  p1.addText("Draw the balloons here:", {
    x: tx + 0.16, y: 6.46, w: 3.0, h: 0.26,
    fontFace: kit.BODY_FONT, fontSize: 9.5, italic: true, color: L.muted, margin: 0, isTextBox: true,
  });

  kit.addHLine(p1, pres, L, g1.cx, 7.64, g1.cw);

  // #2 Solve the problems: (multi-hop number lines 2+1+1+1 and 4-1-1)
  tx = kit.addPrompt(p1, pres, L, g1.cx, 7.80, g1.cw, 2, "Solve the problems:");
  kit.addCard(p1, pres, L, tx, 8.24, g1.rightEdge - tx, 1.94);
  kit.addImageFit(p1, path.join(A16, "p2_numline_plus.png"),  tx + 0.12, 8.34, 3.08, 1.02);
  kit.addImageFit(p1, path.join(A16, "p2_numline_minus.png"), tx + 3.40, 8.34, 3.08, 1.02);
  p1.addText("2 + 1 + 1 + 1 =", { x: tx + 0.16, y: 9.54, w: 1.84, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 14.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p1, pres, L, tx + 2.08, 9.54, 0.44, "");
  p1.addText("4 − 1 − 1 =",     { x: tx + 3.60, y: 9.54, w: 1.56, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 14.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p1, pres, L, tx + 5.24, 9.54, 0.44, "");

  p1.addNotes(
    "Lesson 16 Objectives: Compare two groups by making 1-to-1 pairs without counting, introduce '=' (equal) and '≠' (not equal) symbols, and practice multi-step +1 / -1 hops on the number line.\n\n" +
    "#1 Answer key: Every child has 1 shovel and there are no loose shovels, so children = shovels (6 = 6). Every child has a bucket plus 1 extra unclaimed bucket sits alone, so there are MORE buckets than children (7 > 6). Draw 6 balloons in the box.\n" +
    "#2 Answer key: 2 + 1 + 1 + 1 = 5; 4 - 1 - 1 = 2."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4, #5
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // #3 Make pairs and compare the number of objects in the boxes using = and ≠ signs.
  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.96, g2.cw, 3,
    "Make pairs and compare the number of objects in the boxes using = and ≠ signs.",
    { fontSize: 10.6 }
  );
  const pW3 = 2.06, pGap3 = 0.21, boxW3 = 0.96, boxH3 = 2.16, y3 = 1.44;
  const drawPairShell = (idx, nL, sym, nR, drawContent) => {
    const px = tx + idx * (pW3 + pGap3);
    kit.addCard(p2, pres, L, px, y3, boxW3, boxH3, { border: "94A3B8", radius: 0.14 });
    kit.addCard(p2, pres, L, px + boxW3 + 0.14, y3, boxW3, boxH3, { border: "94A3B8", radius: 0.14 });
    drawContent(px, px + boxW3 + 0.14);
    const midL = px + boxW3 / 2;
    const midR = px + boxW3 + 0.14 + boxW3 / 2;
    const midC = px + pW3 / 2;
    p2.addShape(pres.ShapeType.line, { x: midL, y: y3 + boxH3, w: 0, h: 0.14, line: { color: "64748B", width: 0.9 } });
    p2.addShape(pres.ShapeType.line, { x: midR, y: y3 + boxH3, w: 0, h: 0.14, line: { color: "64748B", width: 0.9 } });
    kit.addSignBox(p2, pres, L, midL - 0.21, y3 + boxH3 + 0.14, 0.42, nL);
    kit.addSignBox(p2, pres, L, midC - 0.21, y3 + boxH3 + 0.14, 0.42, sym);
    kit.addSignBox(p2, pres, L, midR - 0.21, y3 + boxH3 + 0.14, 0.42, nR);
  };

  const pHatRed  = path.join(A16, "p3_hat.png");
  const pHatPink = path.join(A16, "p3_hat_pink.png");
  const pScfStr  = path.join(A16, "p3_scarf.png");
  const pScfRed  = path.join(A16, "p3_scarf_red.png");
  const pCuc     = path.join(ASSETS, "l4", "p11_r1c4_cucumber.png");
  const pTom     = path.join(A15, "p11_tomato.png");
  const pCar     = path.join(A11, "p7_carrot.png");
  const pCarFlip = path.join(A11, "p7_carrot_flip.png");
  const pMug     = path.join(ASSETS, "l4", "p11_r1c2_mug.png");
  const pSpn     = path.join(A16, "p3_spoon.png");

  // Pair 1: 4 alternating hats (pink, red, pink, red) = 4 alternating scarves (red, striped, red, striped) with organic WAVY lines!
  drawPairShell(0, "4", "=", "4", (lx, rx) => {
    [pHatPink, pHatRed, pHatPink, pHatRed].forEach((fp, i) =>
      kit.addImageFit(p2, fp, lx + 0.10, y3 + 0.08 + i * 0.50, 0.74, 0.44)
    );
    [pScfRed, pScfStr, pScfRed, pScfStr].forEach((fp, i) =>
      kit.addImageFit(p2, fp, rx + 0.10, y3 + 0.08 + i * 0.50, 0.74, 0.44)
    );
    p2.addImage({ path: path.join(A16, "p3_wavy_pairs.png"), x: lx + 0.62, y: y3 + 0.10, w: 0.76, h: 1.94 });
  });

  // Pair 2: 2 cucumbers + 3 tomatoes (5) vs 5 staggered carrots (5 = 5, organic scattered positions matching L16_hi/Slide3!)
  drawPairShell(1, "5", "", "", (lx, rx) => {
    kit.addImageFit(p2, pCuc, lx + 0.08, y3 + 0.08, 0.72, 0.44);
    kit.addImageFit(p2, pCuc, lx + 0.20, y3 + 0.48, 0.72, 0.44);
    kit.addImageFit(p2, pTom, lx + 0.08, y3 + 0.94, 0.46, 0.46);
    kit.addImageFit(p2, pTom, lx + 0.46, y3 + 1.24, 0.46, 0.46);
    kit.addImageFit(p2, pTom, lx + 0.10, y3 + 1.62, 0.46, 0.46);
    // 5 carrots scattered naturally (matching L16_hi/Slide3!)
    kit.addImageFit(p2, pCar,     rx + 0.06, y3 + 0.06, 0.44, 0.58);
    kit.addImageFit(p2, pCarFlip, rx + 0.50, y3 + 0.16, 0.42, 0.58);
    kit.addImageFit(p2, pCar,     rx + 0.28, y3 + 0.74, 0.44, 0.58);
    kit.addImageFit(p2, pCarFlip, rx + 0.06, y3 + 1.32, 0.42, 0.58);
    kit.addImageFit(p2, pCar,     rx + 0.46, y3 + 1.48, 0.46, 0.58);
  });

  // Pair 3: 3 mugs (upright) vs 5 staggered spoons (organic scattered positions matching L16_hi/Slide3!)
  drawPairShell(2, "", "", "", (lx, rx) => {
    [0.14, 0.82, 1.50].forEach((dy) => kit.addImageFit(p2, pMug, lx + 0.12, y3 + dy, 0.72, 0.58));
    [[0.06, 0.08], [0.50, 0.20], [0.16, 0.78], [0.50, 1.12], [0.12, 1.58]].forEach(([dx, dy]) =>
      kit.addImageFit(p2, pSpn, rx + dx, y3 + dy, 0.42, 0.52)
    );
  });

  kit.addHLine(p2, pres, L, g2.cx, 4.34, g2.cw);

  // #4 Draw lines and write down the answers:
  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.50, g2.cw, 4,
    "Draw lines and write down the answers:",
    { isChallenge: isAdv }
  );
  kit.addCard(p2, pres, L, tx, 4.94, g2.rightEdge - tx, 3.06);
  const bx4W = 2.04, bx4H = 1.28;
  // Top-left box: 1 big house + 3 small cottages (1 + 3)
  kit.addCard(p2, pres, L, tx + 0.16, 5.10, bx4W, bx4H, { border: "94A3B8", radius: 0.14 });
  kit.addImageFit(p2, path.join(A16, "p4_house_big.png"),   tx + 0.24, 5.26, 0.88, 0.96);
  kit.addImageFit(p2, path.join(A16, "p4_house_small.png"), tx + 1.18, 5.14, 0.46, 0.42);
  kit.addImageFit(p2, path.join(A16, "p4_house_small.png"), tx + 1.62, 5.50, 0.46, 0.42);
  kit.addImageFit(p2, path.join(A16, "p4_house_small.png"), tx + 1.22, 5.88, 0.46, 0.42);

  // Bottom-left box: 4 yellow flowers + 1 pink flower (4 + 1)
  kit.addCard(p2, pres, L, tx + 0.16, 6.54, bx4W, bx4H, { border: "94A3B8", radius: 0.14 });
  kit.addImageFit(p2, path.join(A11, "p7_flower_yellow.png"), tx + 0.26, 6.60, 0.50, 0.56);
  kit.addImageFit(p2, path.join(A11, "p7_flower_yellow.png"), tx + 0.26, 7.20, 0.50, 0.56);
  kit.addImageFit(p2, path.join(A12, "p4_flower_pink.png"),   tx + 0.88, 6.84, 0.58, 0.66);
  kit.addImageFit(p2, path.join(A11, "p7_flower_yellow.png"), tx + 1.56, 6.60, 0.50, 0.56);
  kit.addImageFit(p2, path.join(A11, "p7_flower_yellow.png"), tx + 1.56, 7.20, 0.50, 0.56);

  // Center equations: 2+2=[ ], 4+1=[ ], 3+2=[5], 1+3=[ ]
  const eqMidX = tx + 2.46;
  const eqs4 = [["2 + 2 =", ""], ["4 + 1 =", ""], ["3 + 2 =", "5"], ["1 + 3 =", ""]];
  eqs4.forEach(([txt, val], idx) => {
    const ry = 5.20 + idx * 0.68;
    p2.addText(txt, { x: eqMidX, y: ry, w: 1.06, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p2, pres, L, eqMidX + 1.12, ry, 0.44, val);
  });

  // Top-right box: 2 red balls + 2 blue balls (2 + 2)
  const rx4 = tx + 4.40;
  kit.addCard(p2, pres, L, rx4, 5.10, bx4W, bx4H, { border: "94A3B8", radius: 0.14 });
  kit.addImageFit(p2, path.join(ASSETS, "l7", "p1_ball_red.png"),  rx4 + 0.24, 5.18, 0.64, 0.54);
  kit.addImageFit(p2, path.join(ASSETS, "l7", "p1_ball_blue.png"), rx4 + 1.16, 5.18, 0.64, 0.54);
  kit.addImageFit(p2, path.join(ASSETS, "l7", "p1_ball_blue.png"), rx4 + 0.26, 5.78, 0.64, 0.54);
  kit.addImageFit(p2, path.join(ASSETS, "l7", "p1_ball_red.png"),  rx4 + 1.14, 5.78, 0.64, 0.54);

  // Bottom-right box: 3 maple leaves + 2 pine sprigs (3 + 2 = 5, with example line!)
  kit.addCard(p2, pres, L, rx4, 6.54, bx4W, bx4H, { border: "94A3B8", radius: 0.14 });
  for (let i = 0; i < 3; i++) {
    kit.addImageFit(p2, path.join(A16, "p4_maple_leaf.png"), rx4 + 0.12 + i * 0.60, 6.62, 0.56, 0.52);
  }
  kit.addImageFit(p2, path.join(A16, "p4_pine_sprig.png"), rx4 + 0.34, 7.20, 0.64, 0.56);
  kit.addImageFit(p2, path.join(A16, "p4_pine_sprig.png"), rx4 + 1.06, 7.20, 0.64, 0.56);
  // Example connecting line from 3+2=[5] to bottom-right box
  p2.addShape(pres.ShapeType.line, { x: eqMidX + 1.56, y: 6.78, w: rx4 - (eqMidX + 1.56), h: 0.36, line: { color: "92400E", width: 1.3 } });

  kit.addHLine(p2, pres, L, g2.cx, 8.16, g2.cw);

  // #5 Continue the pattern: (Exact 2 x 20 house & tree grid from L16_hi/Slide4.PNG)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 8.32, g2.cw, 5, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 8.76, g2.rightEdge - tx, 1.38);
  const gx5 = tx + 0.14, cols5 = 20, cw5 = 6.32 / cols5, ch5 = cw5, gy5 = 8.76 + (1.38 - 2 * ch5) / 2;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < cols5; c++) {
      p2.addShape(pres.ShapeType.rect, {
        x: gx5 + c * cw5, y: gy5 + r * ch5, w: cw5, h: ch5,
        fill: { color: "FFFFFF" }, line: { color: "1F2937", width: 0.72 },
      });
    }
  }
  const drawMiniHouse = (col, style) => {
    const x = gx5 + col * cw5;
    const dash = style === "dash" ? "dash" : "solid";
    p2.addShape(pres.ShapeType.triangle, { x, y: gy5, w: cw5, h: ch5, fill: { color: style === "col" ? "92400E" : "FFFFFF" }, line: { color: "1F2937", width: 1.05, dashType: dash } });
    p2.addShape(pres.ShapeType.rect,     { x, y: gy5 + ch5, w: cw5, h: ch5, fill: { color: style === "col" ? "0070C0" : "FFFFFF" }, line: { color: "1F2937", width: 1.05, dashType: dash } });
    p2.addShape(pres.ShapeType.rect,     { x: x + cw5 * 0.28, y: gy5 + ch5 + ch5 * 0.26, w: cw5 * 0.44, h: ch5 * 0.46, fill: { color: style === "col" ? "FFC000" : "FFFFFF" }, line: { color: "1F2937", width: 0.9, dashType: dash } });
  };
  const drawMiniTree = (col, style) => {
    const cx = gx5 + col * cw5 + cw5 / 2;
    const dash = style === "dash" ? "dash" : "solid";
    p2.addShape(pres.ShapeType.line, { x: cx, y: gy5 + ch5, w: 0, h: ch5, line: { color: "1F2937", width: 1.5, dashType: dash } });
    p2.addShape(pres.ShapeType.cloud, { x: gx5 + col * cw5 + 0.02, y: gy5 + 0.02, w: cw5 - 0.04, h: ch5 + 0.04, fill: { color: style === "col" ? "2E9E56" : "FFFFFF" }, line: { color: "1F2937", width: 1.05, dashType: dash } });
  };
  drawMiniHouse(1, "col");  drawMiniTree(2, "col");
  drawMiniHouse(3, "out");  drawMiniTree(4, "out");
  drawMiniHouse(5, "dash"); drawMiniTree(6, "dash");

  p2.addNotes(
    "#3 Answer key: Pair 1: 4 = 4 (example); Pair 2: 5 = 5 (5 vegetables vs 5 carrots); Pair 3: 3 ≠ 5 (3 mugs vs 5 spoons).\n" +
    "#4 Answer key: 2 + 2 = 4 -> balls; 4 + 1 = 5 -> flowers; 3 + 2 = 5 -> leaves & pine sprigs (example); 1 + 3 = 4 -> houses.\n" +
    "#5 Answer key: Alternate brown-roof blue house (with yellow window) and green tree in every pair of adjacent columns."
  );

  // =========================================================
  // PAGE 3 (RECTO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 3);

  // =========================================================
  // PAGE 4 (VERSO - HW): HW #1-#3 (original #6-#8)
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "homework");

  // HW #1 (orig #6): Color by legend (2=green, 3=red, 4=blue, 5=yellow)
  tx = kit.addPrompt(p4, pres, L, g4.cx, 0.96, g4.cw, 1,
    "Solve and color each part according to the legend:",
    { isChallenge: isAdv }
  );
  kit.addCard(p4, pres, L, tx, 1.40, g4.rightEdge - tx, 3.36);
  kit.addImageFit(p4, path.join(A16, "p6_color_by_sum.png"), tx + 0.08, 1.44, 5.14, 3.28);
  // Crisp Legend column on right
  const legX = tx + 5.26;
  p4.addText("LEGEND", { x: legX, y: 1.56, w: 1.24, h: 0.28, fontFace: kit.HEAD_FONT, fontSize: 10.5, bold: true, color: "B91C1C", align: "center", valign: "middle", margin: 0, isTextBox: true });
  [["2", "00A852"], ["3", "E01E1E"], ["4", "0070C0"], ["5", "FCE214"]].forEach(([num, col], idx) => {
    const ly = 1.98 + idx * 0.66;
    kit.addSignBox(p4, pres, L, legX + 0.02, ly, 0.42, num);
    p4.addText("→", { x: legX + 0.44, y: ly, w: 0.30, h: 0.42, fontFace: kit.BODY_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    p4.addShape(pres.ShapeType.rect, { x: legX + 0.76, y: ly + 0.02, w: 0.44, h: 0.38, fill: { color: col }, line: { color: "1E293B", width: 1.0 } });
  });

  kit.addHLine(p4, pres, L, g4.cx, 4.94, g4.cw);

  // HW #2 (orig #7): Find the parts and wholes (mushrooms 1+3 & pear+apples 1+4)
  tx = kit.addPrompt(p4, pres, L, g4.cx, 5.10, g4.cw, 2,
    "Find the parts and wholes. Write down the answers:"
  );
  kit.addCard(p4, pres, L, tx, 5.54, g4.rightEdge - tx, 2.28);
  // Left pair: 1 brown + 3 red spotted mushrooms
  kit.addCard(p4, pres, L, tx + 0.14, 5.72, 1.56, 1.88, { border: "94A3B8", radius: 0.14 });
  kit.addImageFit(p4, path.join(A16, "p7_mush_brown_1.png"), tx + 0.18, 6.44, 0.64, 0.86);
  kit.addImageFit(p4, path.join(A16, "p7_mush_red_1.png"),   tx + 0.44, 5.82, 0.56, 0.62);
  kit.addImageFit(p4, path.join(A16, "p7_mush_red_1.png"),   tx + 1.04, 5.82, 0.56, 0.62);
  kit.addImageFit(p4, path.join(A16, "p7_mush_red_1.png"),   tx + 0.90, 6.66, 0.56, 0.64);
  addEqRow(p4, pres, L, tx + 1.78, 5.74, "1", "+", "3", 0.36);
  addEqRow(p4, pres, L, tx + 1.78, 6.20, "3", "+", "",  0.36);
  addEqRow(p4, pres, L, tx + 1.78, 6.66, "4", "−", "1", 0.36);
  addEqRow(p4, pres, L, tx + 1.78, 7.12, "4", "−", "",  0.36);

  // Right pair: 1 pear + 4 red apples
  const rx7 = tx + 3.44;
  kit.addCard(p4, pres, L, rx7, 5.72, 1.56, 1.88, { border: "94A3B8", radius: 0.14 });
  kit.addImageFit(p4, path.join(A10, "p6_1_pear.png"),              rx7 + 0.08, 6.20, 0.50, 0.84);
  kit.addImageFit(p4, path.join(ASSETS, "l5", "p3_red_apple.png"),  rx7 + 0.58, 5.84, 0.46, 0.56);
  kit.addImageFit(p4, path.join(ASSETS, "l5", "p3_red_apple.png"),  rx7 + 1.04, 5.84, 0.46, 0.56);
  kit.addImageFit(p4, path.join(ASSETS, "l5", "p3_red_apple.png"),  rx7 + 0.58, 6.72, 0.46, 0.56);
  kit.addImageFit(p4, path.join(ASSETS, "l5", "p3_red_apple.png"),  rx7 + 1.04, 6.72, 0.46, 0.56);
  addEqRow(p4, pres, L, rx7 + 1.62, 5.74, "1", "+", "4", 0.36);
  addEqRow(p4, pres, L, rx7 + 1.62, 6.20, "",  "+", "",  0.36);
  addEqRow(p4, pres, L, rx7 + 1.62, 6.66, "5", "−", "1", 0.36);
  addEqRow(p4, pres, L, rx7 + 1.62, 7.12, "",  "−", "",  0.36);

  kit.addHLine(p4, pres, L, g4.cx, 7.98, g4.cw);

  // HW #3 (orig #8): Continue the pattern: (3 x 20 cars grid from L16_hi/Slide6.PNG)
  tx = kit.addPrompt(p4, pres, L, g4.cx, 8.14, g4.cw, 3, "Continue the pattern:");
  kit.addCard(p4, pres, L, tx, 8.58, g4.rightEdge - tx, 1.54);
  const gx8 = tx + 0.14, cols8 = 20, cw8 = 6.32 / cols8, ch8 = cw8, gy8 = 8.58 + (1.54 - 3 * ch8) / 2;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < cols8; c++) {
      p4.addShape(pres.ShapeType.rect, {
        x: gx8 + c * cw8, y: gy8 + r * ch8, w: cw8, h: ch8,
        fill: { color: "FFFFFF" }, line: { color: "1F2937", width: 0.72 },
      });
    }
  }
  const drawGridCar = (c0, bodyCol, partial = false) => {
    const bx = gx8 + c0 * cw8;
    // Lower body (3 cols, row 2)
    p4.addShape(pres.ShapeType.rect, { x: bx, y: gy8 + 2 * ch8, w: cw8, h: ch8, fill: { color: bodyCol }, line: { color: "1F2937", width: 1.1 } });
    p4.addShape(pres.ShapeType.rect, { x: bx + cw8, y: gy8 + 2 * ch8, w: cw8, h: ch8, fill: { color: partial ? "FFFFFF" : bodyCol }, line: { color: "1F2937", width: 1.1 } });
    p4.addShape(pres.ShapeType.rect, { x: bx + 2 * cw8, y: gy8 + 2 * ch8, w: cw8, h: ch8, fill: { color: partial ? "FFFFFF" : bodyCol }, line: { color: "1F2937", width: 1.1 } });
    // Cab (middle col, row 1) + light blue window
    p4.addShape(pres.ShapeType.rect, { x: bx + cw8, y: gy8 + ch8, w: cw8, h: ch8, fill: { color: partial ? "FFFFFF" : bodyCol }, line: { color: "1F2937", width: 1.1 } });
    p4.addShape(pres.ShapeType.rect, { x: bx + cw8 + 0.05, y: gy8 + ch8 + 0.07, w: cw8 - 0.10, h: ch8 - 0.14, fill: { color: "CBD5E1" }, line: { color: "1F2937", width: 0.85 } });
    // Two wheels
    const wSz = 0.17;
    p4.addShape(pres.ShapeType.ellipse, { x: bx + (cw8 - wSz) / 2, y: gy8 + 3 * ch8 - wSz - 0.02, w: wSz, h: wSz, fill: { color: "475569" }, line: { color: "1F2937", width: 0.9 } });
    p4.addShape(pres.ShapeType.ellipse, { x: bx + 2 * cw8 + (cw8 - wSz) / 2, y: gy8 + 3 * ch8 - wSz - 0.02, w: wSz, h: wSz, fill: { color: partial ? "FFFFFF" : "475569" }, line: { color: "1F2937", width: 0.9 } });
  };
  drawGridCar(1, "C00000", false);
  drawGridCar(5, "FFC000", false);
  drawGridCar(9, "C00000", true);

  p4.addNotes(
    "HW #1 (orig #6) Answer key: 2=Green (left flower center 5-3, foreground grass 4-2, petals marked 2); 3=Red (alien head 3, belly 5-2, shorts 4-1, right hill 2-1+1+1, petals marked 3); 4=Blue (all 3 clouds: 3+1, 1+2+1, 2+2, petals marked 4); 5=Yellow (sun 2+3, left hill 1+2+2, right flower center 1+4, petals marked 5).\n" +
    "HW #2 (orig #7) Answer key: Mushrooms: 1+3=4, 3+1=4, 4-1=3, 4-3=1. Pear & Apples: 1+4=5, 4+1=5, 5-1=4, 5-4=1.\n" +
    "HW #3 (orig #8) Answer key: Alternate red car and yellow car (each 3 columns wide, leaving 1 blank column between cars)."
  );

  const outFile = kit.outPathFor(
    levelKey,
    `RMT_BYOM_Kindergarten_Lesson16_As_Many_As_Equal_and_Not_Equal_${kit.LEVELS[levelKey].levelTitle}.pptx`,
    "Lessons 11-20"
  );
  await kit.saveClean(pres, outFile);
  console.log("Saved:", outFile);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

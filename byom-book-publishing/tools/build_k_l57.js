/**
 * Builds Kindergarten Lesson 57: Addition. (Regular + Advanced)
 * Source: Kindergarten_Lesson 57_Addition.pptx (#1-#8)
 *   Classwork (Pages 1-3): #1-#5
 *   Homework  (Pages 4-6): Divider + HW #1-#3 (orig #6-#8)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A57 = path.join(ASSETS, "l57");
const A30 = path.join(ASSETS, "l30");
const A32 = path.join(ASSETS, "l32");
const A10 = path.join(ASSETS, "l10");
const A11 = path.join(ASSETS, "l11");

const LESSON_NUM = 57;
const LESSON_TITLE = "Addition";
const LESSON_FOLDER = "Lessons 51-60";

const BAG_TIE = path.join(ASSETS, "brand", "bag_tie.png");
function drawBag(slide, pres, x, y, w, h, border = "3B82F6") {
  slide.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.12, fill: { color: "FFFFFF" }, line: { color: border, width: 1.2 } });
  kit.addImageFit(slide, BAG_TIE, x + w / 2 - 0.14, y - 0.10, 0.28, 0.14);
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1 (Commutative Swap Rule) + #2 (2x7 Copy Grid)
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Study the commutative property of addition: changing the order of parts does NOT change the whole:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.48, cardW, 3.04);

  // Equation 1: [cherries] + [apple] = [cherries, apple]
  // Equation 2: [apple] + [cherries] = [apple, cherries]  (swapped parts in whole + crossing match lines + RULE banner!)
  const cherries = path.join(A10, "p6_2_cherries.png");
  const apple = path.join(A30, "apple_red.png");
  const drawFruitRow = (ry, leftImg, midImg, wholeL, wholeR) => {
    drawBag(p1, pres, tx + 0.56, ry, 1.20, 0.84);
    kit.addImageFit(p1, leftImg, tx + 0.78, ry + 0.12, 0.76, 0.60);
    p1.addText("+", { x: tx + 1.80, y: ry, w: 0.40, h: 0.84, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    drawBag(p1, pres, tx + 2.24, ry, 1.20, 0.84);
    kit.addImageFit(p1, midImg, tx + 2.46, ry + 0.12, 0.76, 0.60);
    p1.addText("=", { x: tx + 3.48, y: ry, w: 0.40, h: 0.84, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    drawBag(p1, pres, tx + 3.92, ry, 1.80, 0.84);
    kit.addImageFit(p1, wholeL, tx + 4.10, ry + 0.12, 0.66, 0.60);
    kit.addImageFit(p1, wholeR, tx + 4.90, ry + 0.12, 0.66, 0.60);
  };
  drawFruitRow(2.68, cherries, apple, cherries, apple);
  drawFruitRow(3.84, apple, cherries, apple, cherries);
  // Subtle crossing lines matching cherries <-> cherries and apple <-> apple between the two whole bags
  p1.addShape(pres.ShapeType.line, { x: tx + 4.44, y: 3.46, w: 0.76, h: 0.46, line: { color: "2563EB", width: 1.4, dashType: "dash" } });
  p1.addShape(pres.ShapeType.line, { x: tx + 4.44, y: 3.46, w: 0.76, h: 0.46, flipV: true, line: { color: "DC2626", width: 1.4, dashType: "dash" } });

  // RULE banner matching original L57 Slide 2
  kit.addCard(p1, pres, L, tx + 0.48, 4.86, 5.64, 0.48, { border: "60A5FA", fill: "EFF6FF" });
  p1.addText([
    { text: "RULE: ", options: { bold: true, color: "DC2626" } },
    { text: "If the parts are swapped, the whole won't change.", options: { bold: true, color: L.heading } },
  ], { x: tx + 0.56, y: 4.86, w: 5.48, h: 0.48, fontFace: kit.BODY_FONT, fontSize: 10.5, align: "center", valign: "middle", margin: 0, isTextBox: true });

  kit.addHLine(p1, pres, L, g1.cx, 5.68, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 5.84, g1.cw, 2,
    "Copy all symbols into the exact same cells of the blank grid below:"
  );
  kit.addCard(p1, pres, L, tx, 6.36, cardW, 3.56);

  kit.addImageFit(p1, path.join(A57, "pattern_2x7.png"), tx + 0.65, 6.52, 5.30, 1.50);
  // Empty 2x7 grid matching size directly below
  const cw2 = 5.20 / 7, ch2 = 5.20 / 7;
  for (let r = 0; r < 2; r++) for (let c = 0; c < 7; c++) {
    p1.addShape(pres.ShapeType.rect, { x: tx + 0.70 + c * cw2, y: 8.24 + r * ch2, w: cw2, h: ch2, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.1 } });
  }

  p1.addNotes(
    "Page 1 - Classwork #1 & #2 Answer Key:\n" +
    "- #1: a + b = b + a (Cherries + Apple equals Apple + Cherries).\n" +
    "- #2: Top row copies (/, empty, |||, empty, empty, \\, empty); Bottom row copies (empty, ≡, empty, 1 dot, 5 dots, empty, 4 dots)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 (Mushroom Basket) + #4 (Woman Thinking Swap)
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.02, g2.cw, 3,
    "Solve the top problem by drawing the whole. Then switch the parts and draw on the bottom:"
  );
  kit.addCard(p2, pres, L, tx, 1.56, cardW, 3.24);
  kit.addImageFit(p2, path.join(A11, "p2_butterfly_pink.png"), tx + 5.36, 1.64, 1.00, 0.90);

  const mb_single = path.join(A32, "mush_brown.png");
  const mb_basket = path.join(A57, "basket_mushrooms.png");
  const ms = path.join(A57, "mush_spotted.png");
  // Top: [brown mushroom] + [spotted mushroom] = [ ]
  drawBag(p2, pres, tx + 0.34, 1.78, 1.18, 0.94);
  kit.addImageFit(p2, mb_single, tx + 0.56, 1.90, 0.74, 0.70);
  p2.addText("+", { x: tx + 1.56, y: 1.78, w: 0.36, h: 0.94, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawBag(p2, pres, tx + 1.96, 1.78, 1.18, 0.94);
  kit.addImageFit(p2, ms, tx + 2.18, 1.90, 0.74, 0.70);
  p2.addText("=", { x: tx + 3.18, y: 1.78, w: 0.36, h: 0.94, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawBag(p2, pres, tx + 3.58, 1.78, 1.56, 0.94);

  // Bottom: Basket illustration on left + EMPTY swapped bag row [ ] + [ ] = [ ] on right!
  kit.addImageFit(p2, mb_basket, tx + 0.22, 3.16, 1.24, 1.24);
  drawBag(p2, pres, tx + 1.84, 3.42, 1.18, 0.94);
  p2.addText("+", { x: tx + 3.06, y: 3.42, w: 0.36, h: 0.94, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawBag(p2, pres, tx + 3.46, 3.42, 1.18, 0.94);
  p2.addText("=", { x: tx + 4.68, y: 3.42, w: 0.36, h: 0.94, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawBag(p2, pres, tx + 5.08, 3.42, 1.38, 0.94);

  kit.addHLine(p2, pres, L, g2.cx, 5.00, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 5.20, g2.cw, 4,
    "Will the whole change if the parts are rearranged? Explain why:"
  );
  kit.addCard(p2, pres, L, tx, 5.74, cardW, 4.14);
  kit.addImageFit(p2, path.join(A57, "woman_thinking.png"), tx + 0.16, 6.28, 1.48, 3.10);

  // Top row: HOLLOW outline [□, ○] + [△, △] = [ ]; Bottom row: EMPTY [ ] + [ ] = [ ]!
  const drawRow4 = (ry, prefilled) => {
    const x0 = tx + 1.78, bw = 1.16, bh = 1.00;
    drawBag(p2, pres, x0, ry, bw, bh);
    p2.addText("+", { x: x0 + bw, y: ry, w: 0.34, h: bh, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    drawBag(p2, pres, x0 + bw + 0.34, ry, bw, bh);
    p2.addText("=", { x: x0 + bw * 2 + 0.34, y: ry, w: 0.34, h: bh, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    drawBag(p2, pres, x0 + bw * 2 + 0.68, ry, 1.56, bh);
    if (prefilled) {
      kit.drawGeo(p2, pres, "square",   x0 + 0.18, ry + 0.34, 0.32, 0.32, "FFFFFF", "1E40AF");
      kit.drawGeo(p2, pres, "circle",   x0 + 0.66, ry + 0.34, 0.32, 0.32, "FFFFFF", "1E40AF");
      kit.drawGeo(p2, pres, "triangle", x0 + bw + 0.52, ry + 0.34, 0.32, 0.32, "FFFFFF", "1E40AF");
      kit.drawGeo(p2, pres, "triangle", x0 + bw + 1.00, ry + 0.34, 0.32, 0.32, "FFFFFF", "1E40AF");
    }
  };
  drawRow4(6.28, true);
  drawRow4(8.02, false);

  p2.addNotes(
    "Page 2 - Classwork #3 & #4 Answer Key:\n" +
    "- #3: Top: [brown mushroom] + [red spotted mushroom] = [both mushrooms]. Bottom: [red spotted mushroom] + [brown mushroom] = [both mushrooms].\n" +
    "- #4: No, the whole will not change (a + b = b + a). Bottom row: [2 triangles] + [square, circle] = [square, circle, 2 triangles]."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5 (3 Fix-Mistake Swaps)
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.02, g3.cw, 5,
    "Help to find and fix mistakes. Swap the parts at the bottom of each problem. What do you notice?",
    { isChallenge: isAdv }
  );
  kit.addCard(p3, pres, L, tx, 1.66, cardW, 7.80);

  // 3 Fix-mistake pairs matching exact L57 Slide 5 + empty swapped-parts row under each!
  const drawFixPair = (ry, sL, sR, sW) => {
    const bw = 1.46, bh = 0.86;
    const x1 = tx + 0.36, x2 = x1 + bw + 0.38, x3 = x2 + bw + 0.38;
    const drawRow = (yy, fillIt) => {
      drawBag(p3, pres, x1, yy, bw, bh);
      p3.addText("+", { x: x1 + bw, y: yy, w: 0.38, h: bh, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
      drawBag(p3, pres, x2, yy, bw, bh);
      p3.addText("=", { x: x2 + bw, y: yy, w: 0.38, h: bh, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
      drawBag(p3, pres, x3, yy, 2.20, bh);
      if (fillIt) {
        const putList = (bx, list) => {
          list.forEach(([k, col, stroke = "1E40AF"], i) => {
            kit.drawGeo(p3, pres, k, bx + 0.14 + i * 0.38, yy + 0.28, 0.30, 0.30, col, stroke);
          });
        };
        putList(x1, sL);
        putList(x2, sR);
        putList(x3, sW);
      }
    };
    drawRow(ry, true);
    drawRow(ry + 1.08, false);
  };
  // Exact L57 Slide 5 cases:
  // 1) [△] + [□, ○, □] = [△, □, ○]  (missing 2nd hollow square in whole!)
  drawFixPair(1.94,
    [["triangle","FFFFFF"]],
    [["square","FFFFFF"],["circle","FFFFFF"],["square","FFFFFF"]],
    [["triangle","FFFFFF"],["square","FFFFFF"],["circle","FFFFFF"]]
  );
  kit.addHLine(p3, pres, L, tx + 0.24, 4.18, cardW - 0.48);
  // 2) [B○, R◆] + [white○, B■, Y△] = [B○, R◆, white○, white□, Y△] (white square instead of blue square!)
  drawFixPair(4.42,
    [["circle","3B82F6"],["diamond","EF4444"]],
    [["circle","FFFFFF"],["square","3B82F6"],["triangle","FACC15"]],
    [["circle","3B82F6"],["diamond","EF4444"],["circle","FFFFFF"],["square","FFFFFF"],["triangle","FACC15"]]
  );
  kit.addHLine(p3, pres, L, tx + 0.24, 6.66, cardW - 0.48);
  // 3) [R▲, B▲] + [Y○, Y○] = [R▲, B▲, Y○, Y○, B○] (extra blue circle in whole!)
  drawFixPair(6.90,
    [["triangle","EF4444"],["triangle","3B82F6"]],
    [["circle","FACC15"],["circle","FACC15"]],
    [["triangle","EF4444"],["triangle","3B82F6"],["circle","FACC15"],["circle","FACC15"],["circle","3B82F6"]]
  );

  p3.addNotes(
    "Page 3 - Classwork #5 Answer Key:\n" +
    "- Problem 1 mistake: missing 1 white square in the whole bag (draw 2nd square). Below: [□, ○, □] + [△] = [□, ○, □, △].\n" +
    "- Problem 2 mistake: the square in the whole bag is white instead of blue (paint it blue). Below: swap the two part bags.\n" +
    "- Problem 3 mistake: extra blue circle in the whole bag (cross out blue circle). Below: [2 yellow circles] + [red & blue triangles] = same whole."
  );

  // =========================================================
  // PAGE 4 (HOMEWORK DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (0..10 Cards) + HW #2 (Jungle Stories 2+1=3, 1+1=2)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.02, g5.cw, 1,
    "Put the missing number cards in the right places from 0 to 10:"
  );
  kit.addCard(p5, pres, L, tx, 1.54, cardW, 2.30);

  // Corrected 11-slot 0..10 sequence: [], [1], [], [3], [4], [], [], [], [8], [], [10]
  const row11 = ["", "1", "", "3", "4", "", "", "", "8", "", "10"];
  row11.forEach((v, i) => {
    kit.addSignBox(p5, pres, L, tx + 0.24 + i * 0.56, 1.84, 0.48, v);
  });
  ["2", "0", "6", "5", "9", "7"].forEach((v, i) => {
    kit.addSignBox(p5, pres, L, tx + 1.48 + i * 0.62, 2.86, 0.48, v);
  });

  kit.addHLine(p5, pres, L, g5.cx, 4.06, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 4.26, g5.cw, 2,
    "Make up addition stories using the pictures (check the two example equations):"
  );
  kit.addCard(p5, pres, L, tx, 4.78, cardW, 5.14);

  // Left: 2 + 1 = 3 banner + sick_friends + monkey_coconuts
  kit.addCard(p5, pres, L, tx + 0.72, 4.98, 1.66, 0.44, { border: "60A5FA", fill: "EFF6FF" });
  p5.addText("2 + 1 = 3", { x: tx + 0.72, y: 4.98, w: 1.66, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addImageFit(p5, path.join(A57, "scene_sick_friends.png"),    tx + 0.22, 5.62, 2.82, 1.90);
  kit.addImageFit(p5, path.join(A57, "scene_monkey_coconuts.png"), tx + 0.22, 7.70, 2.82, 2.00);

  // Right: 1 + 1 = 2 banner + scene_hippos + scene_giraffes
  kit.addCard(p5, pres, L, tx + 3.58, 4.98, 1.66, 0.44, { border: "60A5FA", fill: "EFF6FF" });
  p5.addText("1 + 1 = 2", { x: tx + 3.58, y: 4.98, w: 1.66, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addImageFit(p5, path.join(A57, "scene_hippos.png"),   tx + 3.38, 5.62, 2.94, 1.90);
  kit.addImageFit(p5, path.join(A57, "scene_giraffes.png"), tx + 3.38, 7.70, 2.94, 2.00);

  p5.addNotes(
    "Page 5 - Homework #1 & #2 Answer Key:\n" +
    "- #1: Fill blanks in order: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10.\n" +
    "- #2: Left: 2 coconuts in the basket + 1 coconut in monkey's hand = 3 coconuts (plus 1 elephant + 1 lion = 2 sick friends!). Right: 1 giraffe + 1 giraffe = 2 giraffes (plus 1 mother hippo + 2 babies = 3 hippos!)."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #3 (3x4 Blue-Header Shape Matrix + Popup Book Kids)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 1.02, g6.cw, 3,
    "Mark the symbol properties of the shapes in the blue squares. Fill in the empty squares with suitable shapes:",
    { isChallenge: isAdv }
  );
  kit.addCard(p6, pres, L, tx, 1.66, cardW, 7.60);

  // Exact 4x5 matrix with blue top header row & blue left header col (R0C0 empty corner)!
  const mw = 1.18, mh = 1.02, mx0 = tx + 0.34, my0 = 1.94;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
    if (r === 0 && c === 0) continue;
    const isHdr = (r === 0 || c === 0);
    p6.addShape(pres.ShapeType.rect, { x: mx0 + c * mw, y: my0 + r * mh, w: mw, h: mh, fill: { color: isHdr ? "93C5FD" : "FFFFFF" }, line: { color: "2563EB", width: 1.2 } });
  }
  const drawCell = (r, c, kind, col, w, h) => {
    kit.drawGeo(p6, pres, kind, mx0 + (c + 1) * mw + (mw - w) / 2, my0 + (r + 1) * mh + (mh - h) / 2, w, h, col);
  };
  drawCell(0, 0, "triangle", "22C55E", 0.62, 0.62);
  drawCell(0, 2, "circle",   "22C55E", 0.36, 0.36);
  drawCell(0, 3, "square",   "22C55E", 0.58, 0.58);

  drawCell(1, 1, "rect",     "F97316", 0.58, 0.28);
  drawCell(1, 2, "circle",   "F97316", 0.62, 0.62);

  drawCell(2, 0, "triangle", "FACC15", 0.36, 0.36);
  drawCell(2, 1, "rect",     "FACC15", 0.72, 0.36);
  drawCell(2, 3, "square",   "FACC15", 0.36, 0.36);

  kit.addImageFit(p6, path.join(A57, "kids_popup_book.png"), tx + 1.56, 6.26, 3.48, 2.70);

  p6.addNotes(
    "Page 6 - Homework #3 Answer Key:\n" +
    "- Blue headers: top row marks Column shape properties (Triangle, Rectangle, Circle, Square); left column marks Row colors (Green, Orange, Yellow). Empty cells: R1C2 Green rectangle, R2C1 Orange triangle, R2C4 Orange square, R3C3 Yellow circle."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson${LESSON_NUM}_Addition_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  await kit.saveClean(pres, kit.outPathFor(levelKey, fn, LESSON_FOLDER));
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
  console.log(`Built L${LESSON_NUM} Regular + Advanced.`);
})();

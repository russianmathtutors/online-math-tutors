/**
 * Builds Kindergarten Lesson 6: Right and Left (Regular + Advanced)
 * Source: Kindergarten_Lesson 6_Right and Left.pptx (9 problems, #1-#9)
 *   Classwork (Pages 1-3): #1-#6
 *   Homework  (Pages 4-5): Divider + HW #1-#3 (original #7-#9)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets", "l6");
const LESSON_NUM = 6;
const LESSON_TITLE = "Right and Left";

// Draw one Pinocchio-style addition bag row for #5 & #8
function drawBagRow(slide, pres, L, x, y, boxSpecs, op1, op2) {
  const widths = [1.88, 1.88, 1.88];
  const ops = [op1, op2];
  let cx = x;
  for (let i = 0; i < 3; i++) {
    const bw = widths[i];
    kit.addCard(slide, pres, L, cx, y, bw, 0.72, { border: "94A3B8" });
    const shapes = boxSpecs[i] || [];
    shapes.forEach((sh) => {
      kit.drawGeo(slide, pres, sh.k, cx + sh.x, y + (0.72 - (sh.h || 0.34)) / 2, sh.w || 0.34, sh.h || 0.34, sh.f);
    });
    cx += bw;
    if (i < 2) {
      slide.addText(ops[i], {
        x: cx, y, w: 0.34, h: 0.72,
        fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading,
        align: "center", valign: "middle", margin: 0, isTextBox: true,
      });
      cx += 0.34;
    }
  }
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 6: Right and Left`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 6`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 Rabbit balloons (back vs front view)
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.92, g1.cw, 1,
    "In which paw does the rabbit have a green balloon, and in which paw does he have a yellow balloon? The rabbit turned to us. How should we paint the balloons now?",
    { h: 0.62, fontSize: 11.2, lineSpacing: 15 }
  );
  kit.addCard(p1, pres, L, tx, 2.66, g1.rightEdge - tx, 2.66);
  // p1_rabbits.png: 611 x 230 -> w = 6.08, h = 2.29
  p1.addImage({ path: path.join(ASSETS, "p1_rabbits.png"), x: tx + 0.26, y: 2.84, w: 6.08, h: 2.29 });

  kit.addHLine(p1, pres, L, g1.cx, 5.58, g1.cw);

  // #2 Paint circles on left yellow and squares on right green (100% crisp vector!)
  tx = kit.addPrompt(p1, pres, L, g1.cx, 5.80, g1.cw, 2,
    "Paint the circles on the left side of the line in yellow and the squares on the right side of the line in green color.",
    { h: 0.44 }
  );
  kit.addCard(p1, pres, L, tx, 6.36, g1.rightEdge - tx, 3.60);
  // Vertical red divider line
  p1.addShape(pres.ShapeType.line, { x: tx + 3.30, y: 6.56, w: 0, h: 3.20, line: { color: "B91C1C", width: 1.6 } });
  // Left side shapes
  kit.drawGeo(p1, pres, "hexagon",  tx + 0.24, 6.72, 0.72, 0.64, "FFFFFF");
  kit.drawGeo(p1, pres, "circle",   tx + 1.06, 6.62, 0.64, 0.64, "FFFFFF");
  kit.drawGeo(p1, pres, "triangle", tx + 1.76, 6.68, 0.76, 0.68, "FFFFFF");
  kit.drawGeo(p1, pres, "oval",     tx + 2.40, 6.62, 0.78, 0.38, "FFFFFF");
  kit.drawGeo(p1, pres, "triangle", tx + 0.20, 7.62, 0.90, 0.86, "FFFFFF");
  kit.drawGeo(p1, pres, "circle",   tx + 0.84, 7.36, 0.62, 0.62, "FFFFFF");
  p1.addShape(pres.ShapeType.rect, { x: tx + 1.48, y: 7.72, w: 1.18, h: 0.56, rotate: 30, fill: { color: "FFFFFF" }, line: { color: "1F2937", width: 1.15 } });
  kit.drawGeo(p1, pres, "square",   tx + 2.52, 7.42, 0.58, 0.58, "FFFFFF");
  kit.drawGeo(p1, pres, "square",   tx + 1.12, 8.76, 0.62, 0.62, "FFFFFF");
  kit.drawGeo(p1, pres, "circle",   tx + 2.38, 8.66, 0.68, 0.68, "FFFFFF");
  // Right side shapes
  p1.addShape(pres.ShapeType.rect, { x: tx + 3.60, y: 6.66, w: 0.58, h: 0.58, rotate: 30, fill: { color: "FFFFFF" }, line: { color: "1F2937", width: 1.15 } });
  kit.drawGeo(p1, pres, "circle",   tx + 4.46, 6.60, 0.62, 0.62, "FFFFFF");
  kit.drawGeo(p1, pres, "triangle", tx + 5.26, 6.60, 0.82, 0.74, "FFFFFF");
  kit.drawGeo(p1, pres, "hexagon",  tx + 3.52, 7.56, 0.68, 0.62, "FFFFFF");
  kit.drawGeo(p1, pres, "hexagon",  tx + 4.24, 7.38, 0.66, 0.60, "FFFFFF");
  kit.drawGeo(p1, pres, "circle",   tx + 5.04, 7.58, 0.62, 0.62, "FFFFFF");
  kit.drawGeo(p1, pres, "circle",   tx + 5.76, 7.46, 0.62, 0.62, "FFFFFF");
  kit.drawGeo(p1, pres, "triangle", tx + 3.60, 8.46, 0.86, 0.88, "FFFFFF");
  kit.drawGeo(p1, pres, "square",   tx + 4.42, 8.34, 0.58, 0.58, "FFFFFF");
  kit.drawGeo(p1, pres, "oval",     tx + 4.92, 8.98, 0.84, 0.44, "FFFFFF");
  kit.drawGeo(p1, pres, "square",   tx + 5.80, 8.36, 0.58, 0.58, "FFFFFF");

  p1.addNotes(
    "Lesson 6 Objective (Right and Left): Practice identifying right and left from both our own perspective and another character's perspective (when facing us vs facing away).\n\n" +
    "#1 Answer key: When facing away, the rabbit holds the yellow balloon in its LEFT paw and green balloon in its RIGHT paw. When it turns around to face us, the balloons swap sides on the page: paint the RIGHT-side balloon on the page (= rabbit's left paw) YELLOW, and the LEFT-side balloon on the page (= rabbit's right paw) GREEN!\n" +
    "#2 Answer key: Color the 3 circles on the LEFT side of the red line YELLOW. Color the 3 squares on the RIGHT side of the red line GREEN (note the tilted square in the top-right counts as a square!)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 Boat Pattern + #4 Who is left/right?
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // #3 Continue the pattern and color the shapes. (3 x 16 grid with exact boats!)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.00, g2.cw, 3, "Continue the pattern and color the shapes.");
  kit.addCard(p2, pres, L, tx, 1.44, g2.rightEdge - tx, 2.08);
  const gx3 = tx + 0.20;
  const gy3 = 1.84;
  const cw3 = 6.20 / 16;
  const ch3 = 0.42;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 16; c++) {
      p2.addShape(pres.ShapeType.rect, {
        x: gx3 + c * cw3, y: gy3 + r * ch3, w: cw3, h: ch3,
        fill: { color: "FFFFFF" }, line: { color: "334155", width: 0.75 },
      });
    }
  }
  const drawBoat = (startCol, colorMode) => {
    // colorMode: "full", "half", "outline"
    const x0 = gx3 + startCol * cw3;
    const navy = "1E3A8A";
    const blue = "0284C7";
    const red = "B91C1C";
    // Sail triangles (left col 1-2, right col 2-3)
    p2.addShape(pres.ShapeType.rtTriangle, {
      x: x0 + cw3, y: gy3, w: cw3, h: ch3, flipH: true,
      fill: (colorMode === "full" || colorMode === "half") ? { color: blue } : { type: "none" },
      line: { color: navy, width: 1.3 },
    });
    p2.addShape(pres.ShapeType.rtTriangle, {
      x: x0 + 2 * cw3, y: gy3, w: cw3, h: ch3,
      fill: colorMode === "full" ? { color: blue } : { type: "none" },
      line: { color: navy, width: 1.3 },
    });
    // Hull left triangle + left rect + right rect + right triangle
    p2.addShape(pres.ShapeType.rtTriangle, {
      x: x0, y: gy3 + ch3, w: cw3, h: ch3, flipV: true, flipH: true,
      fill: (colorMode === "full" || colorMode === "half") ? { color: red } : { type: "none" },
      line: { color: navy, width: 1.3 },
    });
    p2.addShape(pres.ShapeType.rect, {
      x: x0 + cw3, y: gy3 + ch3, w: cw3, h: ch3,
      fill: (colorMode === "full" || colorMode === "half") ? { color: red } : { type: "none" },
      line: { color: navy, width: 1.3 },
    });
    p2.addShape(pres.ShapeType.rect, {
      x: x0 + 2 * cw3, y: gy3 + ch3, w: cw3, h: ch3,
      fill: colorMode === "full" ? { color: red } : { type: "none" },
      line: { color: navy, width: 1.3 },
    });
    p2.addShape(pres.ShapeType.rtTriangle, {
      x: x0 + 3 * cw3, y: gy3 + ch3, w: cw3, h: ch3, flipV: true,
      fill: colorMode === "full" ? { color: red } : { type: "none" },
      line: { color: navy, width: 1.3 },
    });
    // Small yellow porthole dot centered on (startCol+2, row 1)
    const dr = 0.085;
    p2.addShape(pres.ShapeType.ellipse, {
      x: x0 + 2 * cw3 - dr, y: gy3 + ch3 - dr, w: dr * 2, h: dr * 2,
      fill: (colorMode === "full" || colorMode === "half") ? { color: "FACC15" } : { color: "FFFFFF" },
      line: { color: navy, width: 1.1 },
    });
  };
  drawBoat(0, "full");
  drawBoat(4, "half");
  drawBoat(8, "outline");

  kit.addHLine(p2, pres, L, g2.cx, 3.80, g2.cw);

  // #4 Who is on the left/right side of Pinocchio and Crocodile Gena?
  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.02, g2.cw, 4,
    "Who is on the left side of Pinocchio, and who is on his right? Who is standing on the Crocodile Gena's right side and his left?",
    { h: 0.44 }
  );
  kit.addCard(p2, pres, L, tx, 4.58, g2.rightEdge - tx, 2.60);
  p2.addImage({ path: path.join(ASSETS, "p4_group1.png"), x: tx + 0.16, y: 4.86, w: 3.12, h: 1.35 });
  p2.addShape(pres.ShapeType.line, { x: tx + 3.42, y: 4.80, w: 0, h: 2.16, line: { color: L.hairline, width: 0.9, dashType: "dash" } });
  p2.addImage({ path: path.join(ASSETS, "p4_group2.png"), x: tx + 3.56, y: 5.06, w: 2.90, h: 0.98 });
  p2.addText("Pinocchio's left: ______________   right: ______________        Gena's right: ______________   left: ______________", {
    x: tx + 0.14, y: 6.50, w: 6.32, h: 0.48,
    fontFace: kit.BODY_FONT, fontSize: 9.2, color: L.muted, align: "center", valign: "middle", margin: 0, isTextBox: true,
  });

  kit.addHLine(p2, pres, L, g2.cx, 7.42, g2.cw);

  // #6 Bear back vs front view (Wait: keep exact order #5 on Page 3 CW? Yes! Put #6 after #5!)
  // Let's keep #5 on Page 3 top and #6 right below it on Page 3 for 100% strict numerical order 1,2,3,4,5,6!
  p2.addNotes(
    "#3 Answer key: Repeat the 4-column boat pattern across columns 12-15, coloring all sails blue, hulls red, and portholes yellow.\n" +
    "#4 Answer key (note BOTH characters face us, so their own left/right is opposite our page left/right!):\n" +
    "  Pinocchio: left side = Clown (our right), right side = Girl (our left).\n" +
    "  Crocodile Gena: right side = Cheburashka / brown creature (our left), left side = White Puppy (our right)."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5 Find mistakes & swap + #6 Bear flowers
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  // #5 Help Pinocchio find mistakes and fix them. Swap the bags in the second line.
  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.00, g3.cw, 5,
    "Help Pinocchio find mistakes and fix them. Swap the bags in the second line. What do you notice? Please explain.",
    { h: 0.42, isChallenge: isAdv }
  );
  kit.addCard(p3, pres, L, tx, 1.52, g3.rightEdge - tx, 5.26);
  const bx5 = tx + 0.14;
  // Pair 1
  drawBagRow(p3, pres, L, bx5, 1.66, [
    [{ k: "triangle", x: 0.16, f: "FFFFFF" }, { k: "triangle", x: 0.76, f: "2563EB" }, { k: "square", x: 1.36, f: "FFFFFF" }],
    [{ k: "triangle", x: 0.34, f: "15803D" }, { k: "circle", x: 1.18, f: "FACC15" }],
    [{ k: "triangle", x: 0.12, f: "FFFFFF" }, { k: "triangle", x: 0.56, f: "2563EB" }, { k: "square", x: 1.00, f: "FFFFFF" }, { k: "circle", x: 1.44, f: "FACC15" }],
  ], "+", "=");
  drawBagRow(p3, pres, L, bx5, 2.48, [
    [{ k: "triangle", x: 0.34, f: "15803D" }, { k: "circle", x: 1.18, f: "FACC15" }],
    [], [],
  ], "+", "=");
  // Pair 2
  drawBagRow(p3, pres, L, bx5, 3.38, [
    [{ k: "circle", x: 0.34, f: "2563EB" }, { k: "star", x: 1.18, f: "B91C1C" }],
    [{ k: "circle", x: 0.16, f: "FFFFFF" }, { k: "square", x: 0.76, f: "2563EB" }, { k: "triangle", x: 1.36, f: "FACC15" }],
    [{ k: "circle", x: 0.08, f: "FFFFFF", w: 0.30, h: 0.30 }, { k: "circle", x: 0.44, f: "2563EB", w: 0.30, h: 0.30 }, { k: "star", x: 0.80, f: "B91C1C", w: 0.30, h: 0.30 }, { k: "triangle", x: 1.16, f: "FACC15", w: 0.30, h: 0.30 }, { k: "square", x: 1.52, f: "FFFFFF", w: 0.30, h: 0.30 }],
  ], "+", "=");
  drawBagRow(p3, pres, L, bx5, 4.20, [[], [], []], "+", "=");
  // Pair 3
  drawBagRow(p3, pres, L, bx5, 5.10, [
    [{ k: "triangle", x: 0.34, f: "B91C1C" }, { k: "triangle", x: 1.18, f: "2563EB" }],
    [{ k: "circle", x: 0.34, f: "FACC15" }, { k: "circle", x: 1.18, f: "FACC15" }],
    [{ k: "triangle", x: 0.08, f: "2563EB", w: 0.30, h: 0.30 }, { k: "triangle", x: 0.44, f: "B91C1C", w: 0.30, h: 0.30 }, { k: "circle", x: 0.80, f: "FACC15", w: 0.30, h: 0.30 }, { k: "circle", x: 1.16, f: "FACC15", w: 0.30, h: 0.30 }, { k: "circle", x: 1.52, f: "2563EB", w: 0.30, h: 0.30 }],
  ], "+", "=");
  drawBagRow(p3, pres, L, bx5, 5.92, [[], [], []], "+", "=");

  kit.addHLine(p3, pres, L, g3.cx, 6.98, g3.cw);

  // #6 Bear back vs front view flowers
  tx = kit.addPrompt(p3, pres, L, g3.cx, 7.18, g3.cw, 6, "Draw a red flower in the bear's right hand and a blue flower in the bear's left hand.");
  kit.addCard(p3, pres, L, tx, 7.62, g3.rightEdge - tx, 2.34);
  // p6_bears.png: 698 x 197 -> w = 6.24, h = 1.76
  p3.addImage({ path: path.join(ASSETS, "p6_bears.png"), x: tx + 0.18, y: 7.91, w: 6.24, h: 1.76 });

  p3.addNotes(
    "#5 Answer key (EXACT mistakes to catch):\n" +
    "  Pair 1: Missing the GREEN triangle in the result box! Fixed swapped line: [green tri, yellow circ] + [white tri, blue tri, white sq] = all 5 shapes.\n" +
    "  Pair 2: The square in the result box was left WHITE instead of BLUE! Fixed swapped line: [white circ, blue sq, yellow tri] + [blue circ, red star] = all 5 shapes.\n" +
    "  Pair 3: Extra BLUE circle in the result box! Fixed swapped line: [2 yellow circ] + [red tri, blue tri] = [red tri, blue tri, 2 yellow circ].\n" +
    "#6 Answer key:\n" +
    "  Left bear (back to us): RIGHT hand is on our RIGHT -> red flower; LEFT hand is on our LEFT -> blue flower.\n" +
    "  Right bear (facing us): RIGHT hand is on our LEFT -> red flower; LEFT hand is on our RIGHT -> blue flower."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER, 45° Hatching)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW, 45° Hatching): HW #1 (#7), HW #2 (#8), HW #3 (#9)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  // HW #1 (Orig #7): What pattern should the last one be?
  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.00, g5.cw, 1, "What pattern should the last one be?", { isChallenge: isAdv });
  const drawEBox = (bx, by, bw, bh, cfg) => {
    kit.addCard(p5, pres, L, bx, by, bw, bh, { border: "38BDF8" });
    const sy = [by + 0.30, by + 0.88, by + 1.46];
    const sz = 0.24;
    const stemX = bx + (cfg.stem === "L" ? 0.36 : cfg.stem === "M" ? 0.74 : 0.86);
    p5.addShape(pres.ShapeType.line, { x: stemX, y: sy[0] + sz / 2, w: 0, h: sy[2] - sy[0], line: { color: "1E293B", width: 1.5 } });
    cfg.items.forEach((it, idx) => {
      const side = it.side;
      const ex = side === "R" ? stemX + 0.30 : stemX - 0.30;
      const x1 = Math.min(stemX, ex);
      p5.addShape(pres.ShapeType.line, { x: x1, y: sy[idx] + sz / 2, w: Math.abs(ex - stemX), h: 0, line: { color: "1E293B", width: 1.4 } });
      const drawX = side === "R" ? ex : ex - sz;
      kit.drawGeo(p5, pres, it.k, drawX, sy[idx], sz, sz, "FFFFFF");
    });
  };
  drawEBox(tx, 1.44, 1.48, 2.00, { stem: "L", items: [{ k: "square", side: "R" }, { k: "square", side: "R" }, { k: "square", side: "R" }] });
  drawEBox(tx + 1.70, 1.44, 1.48, 2.00, { stem: "M", items: [{ k: "square", side: "R" }, { k: "square", side: "R" }, { k: "circle", side: "L" }] });
  drawEBox(tx + 3.40, 1.44, 1.48, 2.00, { stem: "R", items: [{ k: "square", side: "R" }, { k: "circle", side: "L" }, { k: "circle", side: "L" }] });
  kit.addCard(p5, pres, L, tx + 5.10, 1.44, 1.48, 2.00, { border: L.inputBorder, dash: true });
  p5.addText("?", { x: tx + 5.10, y: 1.44, w: 1.48, h: 2.00, fontFace: kit.HEAD_FONT, fontSize: 28, bold: true, color: L.muted, align: "center", valign: "middle", margin: 0, isTextBox: true });

  kit.addHLine(p5, pres, L, g5.cx, 3.68, g5.cw);

  // HW #2 (Orig #8): Find the parts and the whole. Draw the missing shapes.
  tx = kit.addPrompt(p5, pres, L, g5.cx, 3.90, g5.cw, 2, "Find the parts and the whole. Draw the missing shapes.");
  kit.addCard(p5, pres, L, tx, 4.34, g5.rightEdge - tx, 3.48);
  const bx8 = tx + 0.14;
  drawBagRow(p5, pres, L, bx8, 4.50, [
    [],
    [{ k: "triangle", x: 0.18, f: "15803D" }, { k: "square", x: 0.76, f: "B91C1C" }, { k: "circle", x: 1.34, f: "FACC15" }],
    [{ k: "triangle", x: 0.10, f: "15803D" }, { k: "square", x: 0.54, f: "B91C1C" }, { k: "circle", x: 0.98, f: "FACC15" }, { k: "circle", x: 1.42, f: "FACC15" }],
  ], "+", "=");
  drawBagRow(p5, pres, L, bx8, 5.30, [
    [{ k: "square", x: 0.08, f: "0284C7", w: 0.28, h: 0.28 }, { k: "square", x: 0.42, f: "0284C7", w: 0.28, h: 0.28 }, { k: "triangle", x: 0.78, f: "FACC15", w: 0.30, h: 0.28 }, { k: "circle", x: 1.14, f: "B91C1C", w: 0.28, h: 0.28 }, { k: "circle", x: 1.48, f: "B91C1C", w: 0.28, h: 0.28 }],
    [{ k: "square", x: 0.18, f: "0284C7" }, { k: "square", x: 0.76, f: "0284C7" }, { k: "circle", x: 1.34, f: "B91C1C" }],
    [],
  ], "=", "+");
  drawBagRow(p5, pres, L, bx8, 6.10, [
    [{ k: "square", x: 0.18, f: "15803D" }, { k: "triangle", x: 0.76, f: "B91C1C" }, { k: "circle", x: 1.34, f: "FACC15" }],
    [{ k: "triangle", x: 0.76, f: "0284C7" }],
    [],
  ], "+", "=");
  drawBagRow(p5, pres, L, bx8, 6.90, [
    [],
    [{ k: "square", x: 0.18, f: "15803D" }, { k: "triangle", x: 0.76, f: "B91C1C" }, { k: "circle", x: 1.34, f: "FACC15" }],
    [{ k: "square", x: 0.10, f: "15803D" }, { k: "triangle", x: 0.54, f: "B91C1C" }, { k: "triangle", x: 0.98, f: "0284C7" }, { k: "circle", x: 1.42, f: "FACC15" }],
  ], "+", "=");

  kit.addHLine(p5, pres, L, g5.cx, 8.02, g5.cw);

  // HW #3 (Orig #9): Which one does not belong? (4 leaves -> pine branch!)
  tx = kit.addPrompt(p5, pres, L, g5.cx, 8.22, g5.cw, 3, "Which one does not belong?");
  kit.addCard(p5, pres, L, tx, 8.64, g5.rightEdge - tx, 1.44);
  // p9_leaves.png: 290 x 331 -> let's display cleanly at h = 1.24, w = 1.09? Better side-by-side or split? Let's just center nicely!
  p5.addImage({ path: path.join(ASSETS, "p9_leaves.png"), x: tx + 2.75, y: 8.70, w: 1.14, h: 1.30 });

  p5.addNotes(
    "Original #7 (HW #1) Answer key: One square flips to a circle on the LEFT side at each step (bottom -> middle -> top). So the 4th box has the vertical stem on the RIGHT with 3 CIRCLES attached to the LEFT.\n" +
    "Original #8 (HW #2) Answer key:\n" +
    "  Row 1: [yellow circle]\n" +
    "  Row 2: [yellow triangle, red circle]\n" +
    "  Row 3: [green square, red triangle, yellow circle, blue triangle]\n" +
    "  Row 4: [blue triangle]\n" +
    "Original #9 (HW #3) Answer key: Pine needle branch (top-right) does not belong - the other three are broad flat leaves."
  );

  const filename = `RMT_BYOM_Kindergarten_Lesson6_Right_and_Left_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, filename);
  await kit.saveClean(pres, outPath);
  console.log(`Built K-L6 ${levelKey}:`, outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

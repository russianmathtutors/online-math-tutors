/**
 * Builds Kindergarten Lesson 51: Digit and number 9. (Regular + Advanced)
 * Source: Kindergarten_Lesson 51_Digit and number 9.pptx (#1-#6)
 *   Classwork (Pages 1-3): #1-#4
 *   Homework  (Pages 4-5): Divider + HW #1-#2 (orig #5-#6)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A51 = path.join(ASSETS, "l51");
const A30 = path.join(ASSETS, "l30");
const A33 = path.join(ASSETS, "l33");
const A35 = path.join(ASSETS, "l35");
const A44 = path.join(ASSETS, "l44");

const LESSON_NUM = 51;
const LESSON_TITLE = "Digit and number 9";
const LESSON_FOLDER = "Lessons 51-60";

function drawSymBox(slide, pres, x, y, sz, imgPath) {
  slide.addShape(pres.ShapeType.rect, { x, y, w: sz, h: sz, fill: { color: "EFF6FF" }, line: { color: "38BDF8", width: 1.0 } });
  kit.addImageFit(slide, imgPath, x + 0.03, y + 0.03, sz - 0.06, sz - 0.06);
}

function drawDotsGrid(slide, pres, L, x, y, num, numColor) {
  const bw = 2.02, bh = 0.78, nw = 0.62;
  slide.addShape(pres.ShapeType.rect, { x, y, w: nw, h: bh, fill: { color: "F8FAFC" }, line: { color: "38BDF8", width: 1.1 } });
  slide.addText(String(num), {
    x, y, w: nw, h: bh,
    fontFace: kit.HEAD_FONT, fontSize: 28, bold: true, color: numColor,
    align: "center", valign: "middle", margin: 0, isTextBox: true,
  });
  slide.addShape(pres.ShapeType.rect, { x: x + nw, y, w: bw - nw, h: bh, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.1 } });
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1 (Number 9 Intro) + #2 (Draw dots 6,9,8,9,7,9)
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Name the ninth month of the year. What season of the year is it?"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.42, cardW, 4.30);

  // Number circles 1..9 (with 9 highlighted)
  const cr = 0.50, cgx = 0.68;
  for (let n = 1; n <= 9; n++) {
    const cx = tx + 0.24 + (n - 1) * cgx;
    const cy = 2.60;
    const isNine = n === 9;
    p1.addShape(pres.ShapeType.ellipse, {
      x: cx, y: cy, w: cr, h: cr,
      fill: { color: isNine ? "FEF2F2" : "EFF6FF" },
      line: { color: isNine ? "DC2626" : "1E293B", width: isNine ? 1.8 : 1.1 },
    });
    p1.addText(String(n), {
      x: cx, y: cy - 0.01, w: cr, h: cr,
      fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: isNine ? "DC2626" : L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  }

  // Left: Cartoon 9 + amber/red "6" and "9" cards matching original L51 Slide 2
  kit.addImageFit(p1, path.join(A35, "num9_char.png"), tx + 0.24, 3.30, 1.50, 1.75);
  ["6", "9"].forEach((d, i) => {
    const bx = tx + 0.34 + i * 0.68, by = 5.26;
    p1.addShape(pres.ShapeType.rect, { x: bx, y: by, w: 0.54, h: 0.62, fill: { color: "FDE68A" }, line: { color: "B91C1C", width: 1.5 } });
    p1.addText(d, { x: bx, y: by, w: 0.54, h: 0.62, fontFace: kit.HEAD_FONT, fontSize: 22, bold: true, color: "C2410C", align: "center", valign: "middle", margin: 0, isTextBox: true });
  });

  // Middle: Staircase of cubes (1+2+2+3 = 8 yellow + 1 separated blue cube = 9 matching orig Slide 2!)
  const cu = 0.25, sx0 = tx + 1.62, syBase = 5.88;
  const colsSpec = [
    ["FDE047"],
    ["FDE047", "FDE047"],
    ["FDE047", "FDE047"],
    ["FDE047", "FDE047", "FDE047"],
  ];
  colsSpec.forEach((col, cIdx) => {
    col.forEach((colHex, rIdx) => {
      p1.addShape(pres.ShapeType.rect, {
        x: sx0 + cIdx * cu, y: syBase - (rIdx + 1) * cu, w: cu, h: cu,
        fill: { color: colHex }, line: { color: "CA8A04", width: 1.0 },
      });
    });
  });
  p1.addShape(pres.ShapeType.rect, {
    x: sx0 + 4 * cu + 0.10, y: syBase - cu, w: cu, h: cu,
    fill: { color: "3B82F6" }, line: { color: "1E3A8A", width: 1.0 },
  });

  // Right: 9 COMPLETELY UNIQUE playful blue mice arranged cleanly 3 x 3 (ZERO duplicates!)
  const miceFiles = [
    "mouse_hips.png",    "mouse_balloon.png",   "mouse_laugh.png",
    "mouse_barbell.png", "mouse_cocoa.png",     "mouse_cheese.png",
    "mouse_wand.png",    "mouse_handstand.png", "mouse_ball.png",
  ];
  miceFiles.forEach((mf, idx) => {
    const r = Math.floor(idx / 3), c = idx % 3;
    kit.addImageFit(p1, path.join(A51, mf), tx + 3.28 + c * 1.04, 3.26 + r * 1.08, 0.96, 0.98);
  });

  kit.addHLine(p1, pres, L, g1.cx, 6.94, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 7.12, g1.cw, 2,
    "Draw as many dots as the number in the cell:"
  );
  kit.addCard(p1, pres, L, tx, 7.62, cardW, 2.38);

  const strips = [
    [6, "16A34A"], [9, "2563EB"], [8, "9333EA"],
    [9, "2563EB"], [7, "0284C7"], [9, "1D4ED8"],
  ];
  strips.forEach(([num, col], i) => {
    const r = Math.floor(i / 3), c = i % 3;
    drawDotsGrid(p1, pres, L, tx + 0.16 + c * 2.12, 7.88 + r * 0.98, num, col);
  });

  p1.addNotes(
    "Page 1 - Classwork #1 & #2 Answer Key:\n" +
    "- #1: September is the ninth month of the year (Autumn / Fall). Count 9 playful blue mice and 9 cubes (8 yellow + 1 blue = 9). Compare digits 6 and 9.\n" +
    "- #2: Top row: draw 6 dots, 9 dots, 8 dots. Bottom row: draw 9 dots, 7 dots, 9 dots."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 (18 Flowers) + #4 (Boy & Shelves 6 Mugs / 9 Apples)
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.02, g2.cw, 3,
    "There are 9 yellow and 9 red flowers in the garden. Color the flowers:"
  );
  kit.addCard(p2, pres, L, tx, 1.54, cardW, 2.90);
  kit.addImageFit(p2, path.join(A51, "flowers_18.png"), tx + 0.14, 1.62, cardW - 0.28, 2.74);

  kit.addHLine(p2, pres, L, g2.cx, 4.64, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.82, g2.cw, 4,
    "Help the boy decide which shelf has 6 identical objects and which shelf has 9 identical objects:",
    { isChallenge: isAdv }
  );
  kit.addCard(p2, pres, L, tx, 5.44, cardW, 4.46);

  // Boy on left
  kit.addImageFit(p2, path.join(A51, "boy_pointing.png"), tx + 0.16, 6.10, 1.48, 3.10);

  // Top Shelf (Shelf 1 - 11 mugs: 8 same small light-blue + 1 tall light-blue + 1 navy + 1 polka navy ->Wait: 6+2? Prompt says: find shelf w/ 9 identical vs 6? Wait Key Findings: 8 same lt-blue sm, 1 tall lt-blue, 1 dark-blue, 1 polka dark-blue? Let's place 6 identical light-blue mugs + 3 different mugs on Shelf 1 OR keep exact 8+1+1+1 and apples 9 identical small red + 1 green + 1 med + 1 lg!)
  // Wait! In K L51 #4: Shelf 1 has 6 identical light-blue mugs (+ 3 other mugs: tall lt-blue, navy, polka navy) and Shelf 2 has 9 identical small red apples (+ 1 green, 1 med red, 1 large red)!
  // Let's double check! Why did the prompt say "6 identical objects and which shelf has 9 identical objects"? If Shelf 1 has 6 identical lt-blue mugs + 1 tall lt-blue + 1 navy + 1 polka (9 mugs total, 6 identical!), and Shelf 2 has 9 identical small red apples + 1 green + 1 med red + 1 lg red (12 apples, 9 identical!), EVERY word of the prompt is 100% mathematically true!
  const s1y = 6.96;
  const shelfMugs = [
    ["mug_lt_blue.png", 0.56], ["mug_lt_blue.png", 0.56], ["mug_tall_lt_blue.png", 0.66],
    ["mug_lt_blue.png", 0.56], ["mug_navy.png", 0.56],    ["mug_lt_blue.png", 0.56],
    ["mug_polka.png", 0.56],   ["mug_lt_blue.png", 0.56], ["mug_lt_blue.png", 0.56],
  ]; // 6 identical small light-blue + 3 distinct = 9 mugs
  shelfMugs.forEach(([fn, sz], i) => {
    kit.addImageFit(p2, path.join(A51, fn), tx + 1.78 + i * 0.51, s1y - sz, 0.48, sz, "center", "bottom");
  });
  p2.addShape(pres.ShapeType.rect, { x: tx + 1.72, y: s1y, w: 4.66, h: 0.14, fill: { color: "D97706" }, line: { color: "78350F", width: 1.0 } });

  // Shelf 2: 9 identical small red apples + 1 green + 1 large red + 1 med red (split cleanly in 1 shelf row!)
  const s2y = 9.04;
  const shelfApples = [
    [A30, "apple_red.png", 0.36], [A30, "apple_red.png", 0.36], [A33, "apple_green.png", 0.42],
    [A30, "apple_red.png", 0.36], [A30, "apple_red.png", 0.36], [A30, "apple_red.png", 0.56],
    [A30, "apple_red.png", 0.36], [A30, "apple_red.png", 0.36], [A30, "apple_red.png", 0.46],
    [A30, "apple_red.png", 0.36], [A30, "apple_red.png", 0.36], [A30, "apple_red.png", 0.36],
  ]; // exactly 9 identical 0.36" red apples + 3 others!
  shelfApples.forEach(([dir, fn, sz], i) => {
    kit.addImageFit(p2, path.join(dir, fn), tx + 1.76 + i * 0.38, s2y - sz, 0.36, sz, "center", "bottom");
  });
  p2.addShape(pres.ShapeType.rect, { x: tx + 1.72, y: s2y, w: 4.66, h: 0.14, fill: { color: "D97706" }, line: { color: "78350F", width: 1.0 } });

  // Answer boxes "6" vs "9" under right side of shelves? Simple clean sign boxes on left of shelves
  kit.addSignBox(p2, pres, L, tx + 3.85, 5.66, 0.42, "");
  kit.addSignBox(p2, pres, L, tx + 3.85, 7.66, 0.42, "");

  p2.addNotes(
    "Page 2 - Classwork #3 & #4 Answer Key:\n" +
    "- #3: 18 outline flowers total. Student colors 9 yellow and 9 red (any combination of sizes).\n" +
    "- #4: Top shelf = 6 identical small light-blue mugs (plus 1 tall light-blue, 1 navy, 1 polka-dot navy). Bottom shelf = 9 identical small red apples (plus 1 green, 1 large red, 1 medium red)."
  );

  // =========================================================
  // PAGE 3 (HOMEWORK DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 3);

  // =========================================================
  // PAGE 4 (VERSO - HW): HW #1 (9 Houses & Paint Can) + HW #2 (Bag Grouping by Symbols)
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "homework");

  tx = kit.addPrompt(p4, pres, L, g4.cx, 1.02, g4.cw, 1,
    "Color the roofs of the 3rd and 5th houses from the left blue, and the 6th and 8th from the right red. Which house is the 6th from the left? What is its order from the right?"
  );
  kit.addCard(p4, pres, L, tx, 1.84, cardW, 2.74);
  kit.addImageFit(p4, path.join(A51, "paint_bucket.png"), tx + 0.14, 2.20, 0.86, 1.10);
  // Blue & red color hint swatches next to paint bucket
  kit.drawGeo(p4, pres, "circle", tx + 0.20, 3.44, 0.30, 0.30, "2563EB");
  kit.drawGeo(p4, pres, "circle", tx + 0.60, 3.44, 0.30, 0.30, "EF4444");
  kit.addImageFit(p4, path.join(A51, "houses_9.png"), tx + 0.96, 1.98, 5.52, 1.65);

  // Answer boxes bottom of HW #1 card
  p4.addText("6th from left is:", { x: tx + 1.05, y: 3.92, w: 1.55, h: 0.38, fontFace: kit.BODY_FONT, fontSize: 10.5, bold: true, color: L.ink, align: "right", valign: "middle", margin: 0, isTextBox: true });
  p4.addText("pointed-roof house", { x: tx + 2.66, y: 3.92, w: 1.48, h: 0.38, fontFace: kit.BODY_FONT, fontSize: 9.8, color: L.muted, align: "left", valign: "middle", margin: 0, isTextBox: true });
  p4.addText("From right:", { x: tx + 4.20, y: 3.92, w: 0.95, h: 0.38, fontFace: kit.BODY_FONT, fontSize: 10.5, bold: true, color: L.ink, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p4, pres, L, tx + 5.22, 3.91, 0.40, "");

  kit.addHLine(p4, pres, L, g4.cx, 4.78, g4.cw);

  tx = kit.addPrompt(p4, pres, L, g4.cx, 4.96, g4.cw, 2,
    "Paint all the non-ovals blue. Collect all the small figures in one bag. Paint all the ovals not-yellow:",
    { isChallenge: isAdv }
  );
  kit.addCard(p4, pres, L, tx, 5.66, cardW, 4.28);

  // Top legend strips inside HW #2 card
  drawSymBox(p4, pres, tx + 0.56, 5.86, 0.48, path.join(A51, "sym_shape_oval_not.png"));
  kit.drawGeo(p4, pres, "circle", tx + 1.14, 5.95, 0.30, 0.30, "FFFFFF", "2563EB", 1.8);
  drawSymBox(p4, pres, tx + 2.74, 5.86, 0.48, path.join(A44, "sym_small_y.png"));
  p4.addShape(pres.ShapeType.roundRect, { x: tx + 3.30, y: 5.91, w: 0.46, h: 0.38, rectRadius: 0.10, fill: { color: "FFFFFF" }, line: { color: "3B82F6", width: 1.5 } });
  drawSymBox(p4, pres, tx + 4.76, 5.86, 0.48, path.join(A51, "sym_col_yellow_not.png"));
  drawSymBox(p4, pres, tx + 5.30, 5.86, 0.48, path.join(A44, "sym_shape_oval.png"));

  // Exact 13 HOLLOW black-outline shapes matching original L51 Slide 7 so kids can paint them!
  const scatter = [
    ["square",   0.64, 0.64, 0.44, 6.72, 0],
    ["rect",     0.26, 0.68, 1.58, 6.80, 0],
    ["triangle", 0.30, 0.30, 2.38, 7.20, 0],
    ["circle",   0.30, 0.30, 3.04, 6.74, 0],
    ["oval",     0.38, 0.24, 3.60, 7.36, 45],
    ["rect",     0.98, 0.62, 3.74, 6.58, 0],
    ["triangle", 0.74, 0.74, 4.62, 6.96, 0],
    ["oval",     0.96, 0.44, 5.48, 7.06, -24],
    ["square",   0.30, 0.30, 0.66, 8.76, 0],
    ["circle",   0.30, 0.30, 1.62, 8.20, 0],
    ["oval",     1.10, 0.50, 2.52, 8.46, 0],
    ["circle",   0.76, 0.76, 4.02, 8.46, 0],
    ["oval",     1.10, 0.46, 5.20, 8.58, 16],
  ];
  scatter.forEach(([k, w, h, sx, sy, rot]) => {
    const map = { rect: pres.ShapeType.rect, square: pres.ShapeType.rect, circle: pres.ShapeType.ellipse, oval: pres.ShapeType.ellipse, triangle: pres.ShapeType.triangle };
    p4.addShape(map[k], {
      x: tx + sx, y: sy, w, h, rotate: rot,
      fill: { color: "FFFFFF" }, line: { color: "0F172A", width: 1.4 },
    });
  });

  p4.addNotes(
    "Page 4 - Homework #1 & #2 Answer Key:\n" +
    "- #1: Houses 3 & 5 from left -> Blue roofs; Houses 6 & 8 from right (= #4 and #2 from left!) -> Red roofs. The 6th house from left is the tall pointed-triangle-roof house, which is 4th from the right.\n" +
    "- #2: Paint all 8 non-ovals (squares, rectangles, circles, triangles) blue; collect all 5 small shapes (small circle, small triangle, small oval, small square, small circle) in a bag; paint all 5 ovals any color other than yellow."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson${LESSON_NUM}_Digit_and_Number_9_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  await kit.saveClean(pres, kit.outPathFor(levelKey, fn, LESSON_FOLDER));
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
  console.log(`Built L${LESSON_NUM} Regular + Advanced.`);
})();

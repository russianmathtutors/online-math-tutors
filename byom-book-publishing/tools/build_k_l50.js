/**
 * Builds Kindergarten Lesson 50: Tables. (Regular + Advanced)
 * Source: Kindergarten_Lesson 50_Tables.pptx (#1-#8)
 *   Classwork (Pages 1-3): #1-#5
 *   Homework  (Pages 4-5): Divider + HW #1-#3 (original #6-#8)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A50 = path.join(ASSETS, "l50");
const A46 = path.join(ASSETS, "l46");
const A33 = path.join(ASSETS, "l33");
const A4  = path.join(ASSETS, "l4");

const LESSON_NUM = 50;
const LESSON_TITLE = "Tables";
const LESSON_FOLDER = "Lessons 41-50";

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1 Common Property Table + #3 Spatial Drawing
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Find the common property of objects in each row and column, and draw the needed symbols. Circle how many shapes there are in total:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.48, cardW, 3.30);

  // 3x5 table (top & left header cells tinted blue)
  const cw = 0.86, ch = 0.86, tx1 = tx + 0.24, ty1 = 2.74;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 5; c++) {
      if (r === 0 && c === 0) continue;
      const isHdr = (r === 0 || c === 0);
      p1.addShape(pres.ShapeType.rect, {
        x: tx1 + c * cw, y: ty1 + r * ch, w: cw, h: ch,
        fill: { color: isHdr ? "DBEAFE" : "FFFFFF" },
        line: { color: "38BDF8", width: 1.1 },
      });
    }
  }
  const kinds = ["circle", "square", "triangle", "oval"];
  [ ["EF4444", 1], ["7E22CE", 2] ].forEach(([col, r]) => {
    kinds.forEach((k, i) => {
      const w = k === "oval" ? 0.56 : 0.48, h = k === "oval" ? 0.36 : 0.48;
      kit.drawGeo(p1, pres, k, tx1 + (i + 1) * cw + (cw - w) / 2, ty1 + r * ch + (ch - h) / 2, w, h, col);
    });
  });

  // Scattered choice boxes 1..8 on right side of card
  const nBoxes = [
    ["6", tx + 4.86, 2.76], ["5", tx + 5.96, 2.76],
    ["1", tx + 5.42, 3.24], ["7", tx + 5.26, 3.92],
    ["2", tx + 6.02, 3.92], ["3", tx + 4.82, 4.46],
    ["8", tx + 5.38, 4.94], ["4", tx + 6.02, 4.82],
  ];
  for (const [val, bx, by] of nBoxes) {
    kit.addSignBox(p1, pres, L, bx, by, 0.38, val);
  }

  kit.addHLine(p1, pres, L, g1.cx, 6.04, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.24, g1.cw, 2,
    "Place the extra objects where they belong in the table. Identify the properties of the rows and columns:"
  );
  kit.addCard(p1, pres, L, tx, 6.78, cardW, 3.24);

  // 3x4 clothing table left (4.60 wide) + 6 extra items right
  const t2w = 1.08, t2h = 0.96, xT2 = tx + 0.16, yT2 = 6.96;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    p1.addShape(pres.ShapeType.rect, { x: xT2 + c * t2w, y: yT2 + r * t2h, w: t2w, h: t2h, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.1 } });
  }
  const tblItems = [
    [0, 0, "dress_red.png"],    [0, 2, "skirt_blue.png"],    [0, 3, "dress_green.png"],
    [1, 1, "hat_yellow_top.png"], [1, 2, "hat_blue_cap.png"], [1, 3, "hat_green_fedora.png"],
    [2, 0, "shoes_red.png"],    [2, 1, "boots_yellow.png"],  [2, 3, "sneaker_green.png"],
  ];
  for (const [r, c, fnm] of tblItems) {
    kit.addImageFit(p1, path.join(A50, fnm), xT2 + c * t2w + 0.10, yT2 + r * t2h + 0.08, t2w - 0.20, t2h - 0.16);
  }
  // Right 6 items (2x3)
  const extraItems = [
    ["hat_red_beanie.png", 0, 0], ["pants_yellow.png",   0, 1],
    ["heels_blue.png",     1, 0], ["ball_cricket.png",   1, 1],
    ["jug_blue.png",       2, 0], ["umbrella_blue.png",  2, 1],
  ];
  extraItems.forEach(([fnm, r, c]) => {
    const dir = fnm === "jug_blue.png" ? A46 : A50;
    kit.addImageFit(p1, path.join(dir, fnm), tx + 4.72 + c * 0.90, 7.04 + r * 0.96, 0.80, 0.82);
  });

  p1.addNotes(
    "Page 1 - Classwork (#1-#2):\n" +
    "- #1: Column headers = Circle, Square, Triangle, Oval; Row headers = Red splat, Purple splat. Total shapes = 8.\n" +
    "- #2: Row 1 Col 2 = yellow pants (Clothes row); Row 2 Col 1 = red knit hat (Hats row); Row 3 Col 3 = blue heels (Footwear row). Columns = Red, Yellow, Blue, Green. Ball, pitcher, and umbrella are distractors."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 Spatial Draw + #4 Pip Dice Pattern + #5 Georgia's Plates
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 3,
    "Draw a square inside the circle and a triangle inside the square. Draw a circle and a square to the right of the oval so the circle is between the square and the oval:"
  );
  kit.addCard(p2, pres, L, tx, 1.72, cardW, 2.12);
  kit.drawGeo(p2, pres, "circle", tx + 0.62, 2.08, 1.38, 1.38, "FFFFFF");
  kit.drawGeo(p2, pres, "oval",   tx + 2.48, 2.16, 1.96, 1.18, "FFFFFF");

  kit.addHLine(p2, pres, L, g2.cx, 4.02, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.18, g2.cw, 4, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 4.64, cardW, 1.96);
  kit.addImageFit(p2, path.join(A50, "p4_pattern_grid.png"), tx + 0.14, 4.78, cardW - 0.28, 1.68);

  kit.addHLine(p2, pres, L, g2.cx, 6.80, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 6.96, g2.cw, 5,
    "What is in the second row of the first column? Draw it on the plate to Georgia's right. On the left plate, draw the bell pepper and name its row and column:"
  );
  kit.addCard(p2, pres, L, tx, 7.64, cardW, 2.52);

  // Left 3x2 produce table + right Georgia at table
  const px0 = tx + 0.18, py0 = 7.78, pcw = 1.12, pch = 0.74;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
    p2.addShape(pres.ShapeType.rect, { x: px0 + c * pcw, y: py0 + r * pch, w: pcw, h: pch, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.1 } });
  }
  kit.addImageFit(p2, path.join(A50, "plum.png"),                px0 + 0.14,       py0 + 0.06,       0.84, 0.62);
  kit.addImageFit(p2, path.join(A50, "eggplant.png"),            px0 + pcw + 0.14, py0 + 0.06,       0.84, 0.62);
  kit.addImageFit(p2, path.join(A33, "apple_green.png"),         px0 + 0.14,       py0 + pch + 0.06, 0.84, 0.62);
  kit.addImageFit(p2, path.join(A4,  "p11_r1c4_cucumber.png"),   px0 + pcw + 0.08, py0 + pch + 0.12, 0.96, 0.50);
  kit.addImageFit(p2, path.join(A4,  "p11_r3c3_bananas.png"),  px0 + 0.10,       py0 + 2*pch+0.06, 0.92, 0.62);
  kit.addImageFit(p2, path.join(A50, "pepper_yellow.png"),       px0 + pcw + 0.14, py0 + 2*pch+0.06, 0.84, 0.62);

  kit.addImageFit(p2, path.join(A50, "p5_georgia_table.png"), tx + 2.64, 7.72, 3.80, 2.34);

  p2.addNotes(
    "Page 2 - Classwork (#3-#5):\n" +
    "- #3: Left circle contains square containing triangle; right of oval has Circle then Square.\n" +
    "- #4: Pairwise sums of 6 or pattern alternating (+1/-1): (1, 5), (2, 4), next (3, 3).\n" +
    "- #5: Row 2, Column 1 has the green apple (goes on plate to Georgia's right, i.e., viewer's left plate). The yellow bell pepper is in Row 3, Column 2."
  );

  // =========================================================
  // PAGE 3 (RECTO - HW DIVIDER -> wait: let's keep standard Page 3 empty or put HW Divider on Page 3? Let's check!)
  // =========================================================
  // Notice: Page 1 (#1-#2) + Page 2 (#3-#5) = 2 pages CW, so Page 3 = HW Divider, Page 4 = HW #1-#3 (orig #6-#8)!
  // Let's keep Page 3 = HW Divider and Page 4 (verso) = HW #1-#3 so there are zero near-empty pages!
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 3);

  // =========================================================
  // PAGE 4 (VERSO - HW): HW #1 (orig #6), HW #2 (orig #7), HW #3 (orig #8)
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "homework");

  tx = kit.addPrompt(p4, pres, L, g4.cx, 0.98, g4.cw, 1,
    "Draw the missing coin towers in order from 1 to 10:",
    { isChallenge: isAdv }
  );
  kit.addCard(p4, pres, L, tx, 1.48, cardW, 2.86);

  // Baseline + hummingbird perched over tower 1 + towers at columns 1, 3, 4, 7, 10!
  const baseY = 4.10, tx0 = tx + 0.24, colStep = 0.62;
  p4.addShape(pres.ShapeType.line, { x: tx0, y: baseY, w: cardW - 0.48, h: 0, line: { color: "1E293B", width: 2.0 } });
  const coinStacks = [1, 3, 4, 7, 10];
  for (const n of coinStacks) {
    const sx = tx0 + (n - 1) * colStep, tw = 0.44, th = n * 0.21 + 0.08;
    p4.addShape(pres.ShapeType.rect, { x: sx, y: baseY - th, w: tw, h: th, fill: { color: "CBD5E1" }, line: { color: "1E293B", width: 1.2 } });
    for (let k = 0; k < n; k++) {
      p4.addShape(pres.ShapeType.ellipse, { x: sx + 0.06, y: baseY - 0.20 - k * 0.21, w: 0.32, h: 0.16, fill: { color: "92400E" }, line: { type: "none" } });
    }
  }
  kit.addImageFit(p4, path.join(A50, "hummingbird.png"), tx0 - 0.06, baseY - 1.10, 0.94, 0.80);

  kit.addHLine(p4, pres, L, g4.cx, 4.54, g4.cw);

  tx = kit.addPrompt(p4, pres, L, g4.cx, 4.70, g4.cw, 2, "Complete the pattern on the balls:");
  kit.addCard(p4, pres, L, tx, 5.16, cardW, 1.84);
  kit.addImageFit(p4, path.join(A50, "p7_lantern_balls.png"), tx + 0.16, 5.38, cardW - 0.32, 1.40);

  kit.addHLine(p4, pres, L, g4.cx, 7.22, g4.cw);

  tx = kit.addPrompt(p4, pres, L, g4.cx, 7.38, g4.cw, 3, "Continue the pattern:");
  kit.addCard(p4, pres, L, tx, 7.86, cardW, 2.12);
  kit.addImageFit(p4, path.join(A50, "p8_pattern_grid.png"), tx + 0.14, 8.04, cardW - 0.28, 1.76);

  p4.addNotes(
    "Page 4 - Homework (#1-#3):\n" +
    "- HW #1 (orig #6): Draw missing stacks with 2, 5, 6, 8, and 9 brown ovals.\n" +
    "- HW #2 (orig #7): Alternate vertical curved lines and horizontal curved lines across the 8 circles.\n" +
    "- HW #3 (orig #8): Growing star points: 4-point yellow star, 5-point yellow star, 6-point yellow star."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson50_Tables_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

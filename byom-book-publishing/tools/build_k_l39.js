/**
 * Builds Kindergarten Lesson 39: Digit and Number 0. (Regular + Advanced)
 * Source: Kindergarten_Lesson 39_Digit and number 0.pptx (#1-#8)
 *   Classwork (Pages 1-3): #1-#5
 *   Homework  (Pages 4-6): Divider + HW #1-#3 (original #6, #4b->#7, #8)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A39 = path.join(ASSETS, "l39");

const LESSON_NUM = 39;
const LESSON_TITLE = "Digit and Number 0";
const LESSON_FOLDER = "Lessons 31-40";

function drawShapePill(slide, pres, x, y, w, h, shapes, dashed = false) {
  slide.addShape(pres.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.14,
    fill: { color: "FFFFFF" },
    line: { color: "38BDF8", width: 1.5, dashType: dashed ? "dash" : "solid" },
  });
  if (!shapes || shapes.length === 0) return;
  const n = shapes.length;
  const sz = Math.min(0.40, (w - 0.16) / n - 0.05);
  const gap = (w - n * sz) / (n + 1);
  shapes.forEach(([kind, col], i) => {
    kit.drawGeo(slide, pres, kind, x + gap + i * (sz + gap), y + (h - sz) / 2, sz, sz, col, "1E293B", 1.3);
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
  // PAGE 1 (RECTO - CW): Opener + #1, #2
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1, "What does the digit zero look like?");
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.36, cardW, 2.32);

  kit.addImageFit(p1, path.join(A39, "p1_nl_1m1.png"), tx + 0.24, 2.52, 4.46, 1.44);
  p1.addText("1 - 1 = 0", { x: tx + 0.24, y: 4.02, w: 4.46, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 19, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addImageFit(p1, path.join(A39, "num0_char.png"), tx + 4.94, 2.50, 1.42, 2.02);

  kit.addHLine(p1, pres, L, g1.cx, 4.96, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 5.18, g1.cw, 2,
    "Tell what you see in the pictures. How many carrots does the bunny have left?"
  );
  kit.addCard(p1, pres, L, tx, 5.76, cardW, 4.10);
  kit.addImageFit(p1, path.join(A39, "p2_bunny_story.png"), tx + 0.14, 5.92, cardW - 0.28, 3.16);

  p1.addText("Carrots left at the end:", { x: tx + 1.46, y: 9.24, w: 2.40, h: 0.46, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p1, pres, L, tx + 3.96, 9.24, 0.46, "");

  p1.addNotes(
    "Page 1 - Classwork (#1-#2):\n" +
    "- #1: Zero looks like a round ring, oval, hoop, or donut! On the number line, 1 - 1 = 0.\n" +
    "- #2: The bunny starts juggling 5 carrots and eats them one by one until 0 carrots are left (only 5 leafy tops on the ground)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.12, g2.cw, 3,
    "How many legs does the piglet have? How many flippers does the turkey have? How many combs does the goose have? How many legs does the fish have?"
  );
  kit.addCard(p2, pres, L, tx, 1.94, cardW, 3.74);

  // 4 hilarious mixed-up fairy-tale animals across card + answer boxes below!
  const animals = [
    { fn: "silly_goose.png",  lbl: "Goose combs:" },
    { fn: "silly_piglet.png", lbl: "Piglet legs:" },
    { fn: "silly_fish.png",   lbl: "Fish legs:" },
    { fn: "silly_turkey.png", lbl: "Turkey flippers:" },
  ];
  animals.forEach((an, i) => {
    const ax = tx + 0.14 + i * 1.60;
    kit.addImageFit(p2, path.join(A39, an.fn), ax, 2.16, 1.50, 2.04, "center", "bottom");
    p2.addText(an.lbl, { x: ax, y: 4.38, w: 1.50, h: 0.34, fontFace: kit.HEAD_FONT, fontSize: 11.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p2, pres, L, ax + 0.52, 4.82, 0.46, "");
  });

  kit.addHLine(p2, pres, L, g2.cx, 5.96, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 6.22, g2.cw, 4, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 6.72, cardW, 2.66);
  kit.addImageFit(p2, path.join(A39, "p4_pattern_grid.png"), tx + 0.14, 6.96, cardW - 0.28, 2.18);

  p2.addNotes(
    "Page 2 - Classwork (#3-#4):\n" +
    "- #3 (Trick zero riddle!): In real life, a piglet has 4 legs, a turkey has 0 flippers, a goose has 0 combs, and a fish has 0 legs (even though the funny picture mixes them up!).\n" +
    "- #4: Top row repeats 3 blue diagonals + red dot; bottom row cycles (Blue circle, Red circle, Yellow triangle) shifting left by 1 each group."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.18, g3.cw, 5,
    "Draw missing shapes and fill in the empty squares. What do you notice?"
  );
  kit.addCard(p3, pres, L, tx, 1.74, cardW, 6.10);

  const T1 = [["triangle", "16A34A"]];
  const S2 = [["square", "7E22CE"], ["square", "7E22CE"]];
  const C3 = [["circle", "0EA5E9"], ["circle", "0EA5E9"], ["circle", "0EA5E9"]];
  const T4 = [["triangle", "16A34A"], ["triangle", "16A34A"], ["triangle", "16A34A"], ["triangle", "16A34A"]];

  const rows5 = [
    { y: 2.18, s1: T1, w1: 1.12, op: "+", s2: [], w2: 1.12, w3: 1.66, eq: "1 + 0 =" },
    { y: 3.52, s1: [], w1: 1.12, op: "+", s2: S2, w2: 1.12, w3: 1.66, eq: "0 + 2 =" },
    { y: 5.08, s1: C3, w1: 1.66, op: "-", s2: [], w2: 1.12, w3: 1.12, eq: "3 - 0 =" },
    { y: 6.42, s1: T4, w1: 1.62, op: "-", s2: T4, w2: 1.62, w3: 0.72, eq: "4 - 4 =" },
  ];
  rows5.forEach((r) => {
    const x1 = tx + 0.16;
    drawShapePill(p3, pres, x1, r.y, r.w1, 0.74, r.s1);
    p3.addText(r.op, { x: x1 + r.w1, y: r.y, w: 0.28, h: 0.74, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    const x2 = x1 + r.w1 + 0.28;
    drawShapePill(p3, pres, x2, r.y, r.w2, 0.74, r.s2);
    p3.addText("=", { x: x2 + r.w2, y: r.y, w: 0.28, h: 0.74, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    const x3 = x2 + r.w2 + 0.28;
    drawShapePill(p3, pres, x3, r.y, r.w3, 0.74, [], true);

    p3.addText(r.eq, { x: tx + 4.86, y: r.y + 0.15, w: 1.02, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p3, pres, L, tx + 5.96, r.y + 0.15, 0.44, "");
  });

  p3.addNotes(
    "Page 3 - Classwork #5:\n" +
    "- Adding or subtracting 0 does not change a number (1+0=1, 0+2=2, 3-0=3). Subtracting a number from itself leaves 0 (4-4=0, empty box)."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #6 Ship), HW #2 (orig #4b Pattern)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.14, g5.cw, 1,
    "From the set on the right, select the shapes from which the ship is built and color them."
  );
  kit.addCard(p5, pres, L, tx, 1.74, cardW, 3.30);
  kit.addImageFit(p5, path.join(A39, "p6_ship_and_parts.png"), tx + 0.16, 2.02, cardW - 0.32, 2.74);

  kit.addHLine(p5, pres, L, g5.cx, 5.38, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 5.66, g5.cw, 2, "Continue the pattern:");
  kit.addCard(p5, pres, L, tx, 6.16, cardW, 2.74);
  kit.addImageFit(p5, path.join(A39, "p7_pattern_grid.png"), tx + 0.14, 6.44, cardW - 0.28, 2.18);

  p5.addNotes(
    "Page 5 - Homework #1-#2 (original #6 & #4b):\n" +
    "- HW #1: Color the 5 matching ship pieces on the right: 1 large yellow hull rectangle, 2 matching red right triangles, 1 green cabin square, and 1 blue smokestack rectangle.\n" +
    "- HW #2: Alternate (Green triangle, Red circle, Yellow circle) with its reverse (Yellow circle, Red circle, Green triangle)."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #3 (orig #8)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 1.16, g6.cw, 3, "Draw shapes and fill in the empty squares:");
  kit.addCard(p6, pres, L, tx, 1.72, cardW, 6.80);

  // 4 top boxes (circles making 9) + 4 bottom boxes (triangles subtracting from 9)
  const bw = 1.46, bh = 1.46, gap = 0.16, bx0 = tx + 0.14;
  const topSpec = [
    { filled: [4], show: [0,1,2,3,4,5,6,7,8], eq: ["8", "+", "1", ""] },
    { filled: [3, 5], show: [0,1,2,3,4,5,6,7,8], eq: ["7", "+", "2", ""] },
    { filled: [], show: [0,1,2,6,7,8], eq: ["6", "+", "", ""] },
    { filled: [], show: [1,3,4,5,7], eq: ["5", "+", "", ""] },
  ];
  topSpec.forEach((sp, i) => {
    const bx = bx0 + i * (bw + gap);
    const by = 2.08;
    p6.addShape(pres.ShapeType.roundRect, { x: bx, y: by, w: bw, h: bh, rectRadius: 0.18, fill: { color: "FFFFFF" }, line: { color: "DC2626", width: 1.5 } });
    sp.show.forEach((idx) => {
      const c = idx % 3, r = Math.floor(idx / 3);
      const isRed = sp.filled.includes(idx);
      kit.drawGeo(p6, pres, "circle", bx + 0.14 + c * 0.42, by + 0.14 + r * 0.42, 0.34, 0.34, isRed ? "EF2424" : "FFFFFF", "0EA5E9", 1.4);
    });
    // Equation below with larger 0.39" writing boxes!
    const ey = 3.74, sz = 0.39;
    const put = (v, px) => {
      if (v === "") kit.addSignBox(p6, pres, L, px, ey, sz, "");
      else p6.addText(v, { x: px, y: ey, w: 0.28, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    };
    const isB1Empty = sp.eq[2] === "";
    if (!isB1Empty) {
      p6.addText(`${sp.eq[0]} + ${sp.eq[2]} =`, { x: bx + 0.02, y: ey, w: 0.96, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
      put("", bx + 1.02);
    } else {
      p6.addText(`${sp.eq[0]} +`, { x: bx - 0.04, y: ey, w: 0.42, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
      put("", bx + 0.40);
      p6.addText("=", { x: bx + 0.80, y: ey, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
      put("", bx + 1.04);
    }
  });

  const botSpec = [
    { slash: [0],    eq: ["9", "-", "1", ""] },
    { slash: [0, 3], eq: ["9", "-", "",  ""] },
    { slash: [],     eq: ["9", "-", "3", ""] },
    { slash: [],     eq: ["9", "-", "4", ""] },
  ];
  botSpec.forEach((sp, i) => {
    const bx = bx0 + i * (bw + gap);
    const by = 5.14;
    p6.addShape(pres.ShapeType.roundRect, { x: bx, y: by, w: bw, h: bh, rectRadius: 0.18, fill: { color: "FFFFFF" }, line: { color: "DC2626", width: 1.5 } });
    for (let idx = 0; idx < 9; idx++) {
      const c = idx % 3, r = Math.floor(idx / 3);
      const tx0 = bx + 0.14 + c * 0.42, ty0 = by + 0.14 + r * 0.42;
      kit.drawGeo(p6, pres, "triangle", tx0, ty0, 0.34, 0.34, "FFFFFF", "16A34A", 1.4);
      if (sp.slash.includes(idx)) {
        p6.addShape(pres.ShapeType.line, { x: tx0, y: ty0 + 0.04, w: 0.34, h: 0.26, flipV: true, line: { color: "EF2424", width: 2.2 } });
      }
    }
    const ey = 6.80, sz = 0.39;
    const put = (v, px) => {
      if (v === "") kit.addSignBox(p6, pres, L, px, ey, sz, "");
      else p6.addText(v, { x: px, y: ey, w: 0.28, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    };
    if (sp.eq[2] !== "") {
      p6.addText(`${sp.eq[0]} - ${sp.eq[2]} =`, { x: bx + 0.02, y: ey, w: 0.96, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
      put("", bx + 1.02);
    } else {
      p6.addText(`${sp.eq[0]} -`, { x: bx - 0.04, y: ey, w: 0.42, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
      put("", bx + 0.40);
      p6.addText("=", { x: bx + 0.80, y: ey, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
      put("", bx + 1.04);
    }
  });

  p6.addNotes(
    "Page 6 - Homework #3 (original #8):\n" +
    "- Top row: 8 + 1 = 9, 7 + 2 = 9, 6 + 3 = 9 (draw 3 circles), 5 + 4 = 9 (draw 4 circles).\n" +
    "- Bottom row: 9 - 1 = 8, 9 - 2 = 7, 9 - 3 = 6 (cross out 3), 9 - 4 = 5 (cross out 4)."
  );

  const suffix = isAdv ? "Advanced" : "Regular";
  const outPath = kit.outPathFor(levelKey, `RMT_BYOM_Kindergarten_Lesson39_Digit_and_Number_0_${suffix}.pptx`, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

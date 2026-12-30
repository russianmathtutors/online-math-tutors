/**
 * Builds Kindergarten Lesson 23: Digit and Number 6. (Regular + Advanced)
 * Source: Kindergarten_Lesson 23_Digit and number 6.pptx (#1-#8)
 *   Classwork (Pages 1-3): #1-#4
 *   Homework  (Pages 4-6): Divider + HW #1-#4 (original #5-#8)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A23 = path.join(ASSETS, "l23");
const A20 = path.join(ASSETS, "l20");
const A18 = path.join(ASSETS, "l18");
const A12 = path.join(ASSETS, "l12");
const A11 = path.join(ASSETS, "l11");
const A4  = path.join(ASSETS, "l4");

const LESSON_NUM = 23;
const LESSON_TITLE = "Digit and Number 6";

function drawDomino(slide, pres, x, y, w, h, leftN, rightN) {
  const hw = w / 2;
  slide.addShape(pres.ShapeType.rect, { x, y, w: hw, h, fill: { color: "FDBA74" }, line: { color: "1E293B", width: 1.2 } });
  slide.addShape(pres.ShapeType.rect, { x: x + hw, y, w: hw, h, fill: { color: "FDBA74" }, line: { color: "1E293B", width: 1.2 } });
  const pipPos = {
    0: [],
    1: [[0.5, 0.5]],
    2: [[0.26, 0.74], [0.74, 0.26]],
    3: [[0.24, 0.76], [0.5, 0.5], [0.76, 0.24]],
    4: [[0.26, 0.26], [0.74, 0.26], [0.26, 0.74], [0.74, 0.74]],
    5: [[0.24, 0.24], [0.76, 0.24], [0.5, 0.5], [0.24, 0.76], [0.76, 0.76]],
    6: [[0.25, 0.22], [0.75, 0.22], [0.25, 0.50], [0.75, 0.50], [0.25, 0.78], [0.75, 0.78]],
  };
  const r = Math.min(hw, h) * 0.17;
  for (const [ox, n] of [[x, leftN], [x + hw, rightN]]) {
    for (const [fx, fy] of pipPos[n]) {
      slide.addShape(pres.ShapeType.ellipse, {
        x: ox + fx * hw - r / 2, y: y + fy * h - r / 2, w: r, h: r,
        fill: { color: "111827" }, line: { type: "none" },
      });
    }
  }
}

function drawFactRow(slide, pres, L, x, y, a, op, b, c) {
  const sz = 0.38;
  const putToken = (val, px) => {
    if (val === "") kit.addSignBox(slide, pres, L, px, y, sz, "");
    else slide.addText(val, { x: px, y, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  };
  putToken(a, x);
  slide.addText(op, { x: x + 0.38, y, w: 0.24, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  putToken(b, x + 0.62);
  slide.addText("=", { x: x + 1.00, y, w: 0.24, h: sz, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  putToken(c, x + 1.26);
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Which is the sixth day of the week? Which is the sixth month of the year? What do you like about that month?"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.48, cardW, 7.26);

  // Top section: 4 dominoes making 6 + 6-pip die
  drawDomino(p1, pres, tx + 0.34, 2.80, 1.48, 0.72, 6, 0);
  drawDomino(p1, pres, tx + 2.18, 2.80, 1.48, 0.72, 4, 2);
  drawDomino(p1, pres, tx + 0.34, 3.84, 1.48, 0.72, 5, 1);
  drawDomino(p1, pres, tx + 2.18, 3.84, 1.48, 0.72, 3, 3);

  // 3D isometric shaded wooden 6-dot die on right
  kit.addImageFit(p1, path.join(A23, "p1_die_6.png"), tx + 4.30, 2.86, 1.66, 1.54);

  kit.addHLine(p1, pres, L, tx + 0.20, 4.92, cardW - 0.40);

  // Middle section: cohesive watercolor scene of 6 songbirds on 3 wires (left) + number circles 1..6 (right)
  kit.addImageFit(p1, path.join(A23, "p1_birds_6.png"), tx + 0.24, 5.08, 3.16, 2.34);

  // Number circles 1..6 (2 rows of 3, "6" highlighted in red)
  for (let i = 0; i < 6; i++) {
    const col = i % 3, row = Math.floor(i / 3);
    const cx = tx + 3.68 + col * 0.92, cy = 5.34 + row * 1.00;
    p1.addShape(pres.ShapeType.ellipse, {
      x: cx, y: cy, w: 0.76, h: 0.76,
      fill: { color: i === 5 ? "FEF2F2" : "EFF6FF" },
      line: { color: i === 5 ? "DC2626" : "1E293B", width: 1.3 },
    });
    p1.addText(String(i + 1), {
      x: cx, y: cy, w: 0.76, h: 0.76,
      fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: i === 5 ? "DC2626" : L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  }

  kit.addHLine(p1, pres, L, tx + 0.20, 7.64, cardW - 0.40);

  // Bottom section: Number line 5 + 1 = 6
  kit.addImageFit(p1, path.join(A23, "p1_nl_6.png"), tx + 0.34, 7.82, cardW - 0.68, 1.24);
  p1.addText("5 + 1 = 6", {
    x: tx + 1.50, y: 9.10, w: 3.60, h: 0.46,
    fontFace: kit.HEAD_FONT, fontSize: 20, bold: true, color: L.heading,
    align: "center", valign: "middle", margin: 0, isTextBox: true,
  });

  p1.addNotes(
    "Lesson 23 Objectives: Introduce digit and number 6 (5+1=6), count embedded triangles, practice fact families of 6, identify odd-one-out, continue patterns, and match number lines and dominoes.\n\n" +
    "#1 Discussion: Saturday (or Friday depending on week start) is the 6th day of the week; June is the 6th month of the year. Point out how all four dominoes, the die, the 6 birds, and 5+1 on the number line represent 6."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #2, #3
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 2, "Color the digit 6 and finish coloring the curly 6 hair:");
  kit.addCard(p2, pres, L, tx, 1.44, cardW, 3.84);
  kit.addImageFit(p2, path.join(A23, "p2_digit6_trace.png"), tx + 0.22, 1.88, 1.62, 2.86);
  kit.addImageFit(p2, path.join(A23, "p2_curly6_kids.png"),  tx + 1.96, 1.64, 4.46, 3.44);

  kit.addHLine(p2, pres, L, g2.cx, 5.56, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 5.74, g2.cw, 3,
    "How many triangles are there in each picture? Write the number in the circle:",
    { isChallenge: isAdv }
  );
  kit.addCard(p2, pres, L, tx, 6.22, cardW, 3.24);
  kit.addImageFit(p2, path.join(A23, "p3_triangles.png"), tx + 0.16, 6.84, cardW - 0.32, 2.04);

  p2.addNotes(
    "#2 Activity: Trace the large digit 6 following the red arrow, then color all the hollow digit 6 curls in the children's hair.\n" +
    "#3 Answer key: Left = 3 triangles (2 small + 1 large, example); Middle = 5 triangles (3 small + 1 medium + 1 large); Right = 6 triangles (3 single + 2 adjacent pairs + 1 large whole)."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #4
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 4, "Solve the problem and complete each fact family:");
  kit.addCard(p3, pres, L, tx, 1.44, cardW, 8.30);

  const fRows = [
    {
      y: 1.72,
      drawPic: (bx, by) => {
        kit.addImageFit(p3, path.join(A23, "hummingbird.png"), bx + 0.12, by + 0.16, 1.18, 0.96);
        kit.addImageFit(p3, path.join(A23, "ladybug_1.png"),   bx + 1.40, by + 0.18, 0.56, 0.54);
        kit.addImageFit(p3, path.join(A23, "ladybug_2.png"),   bx + 2.04, by + 0.44, 0.56, 0.54);
        kit.addImageFit(p3, path.join(A23, "ladybug_3.png"),   bx + 0.30, by + 1.36, 0.56, 0.54);
        kit.addImageFit(p3, path.join(A23, "ladybug_4.png"),   bx + 1.14, by + 1.18, 0.56, 0.54);
        kit.addImageFit(p3, path.join(A23, "ladybug_5.png"),   bx + 1.94, by + 1.38, 0.56, 0.54);
      },
      eqs: [["1", "+", "5", ""], ["5", "+", "1", ""], ["6", "−", "1", ""], ["6", "−", "5", ""]],
    },
    {
      y: 4.38,
      drawPic: (bx, by) => {
        // 3 distinct bunnies + 3 carrots
        kit.addImageFit(p3, path.join(A18, "p6_bunny_1.png"), bx + 0.12, by + 0.98, 0.72, 1.00);
        kit.addImageFit(p3, path.join(A18, "p6_bunny_2.png"), bx + 1.16, by + 0.14, 0.72, 1.00);
        kit.addImageFit(p3, path.join(A18, "p6_bunny_3.png"), bx + 1.96, by + 1.00, 0.70, 0.98);
        kit.addImageFit(p3, path.join(A11, "p7_carrot.png"),      bx + 0.26, by + 0.16, 0.64, 0.68);
        kit.addImageFit(p3, path.join(A11, "p7_carrot_flip.png"), bx + 1.98, by + 0.18, 0.64, 0.68);
        kit.addImageFit(p3, path.join(A11, "p7_carrot.png"),      bx + 1.04, by + 1.36, 0.68, 0.64);
      },
      eqs: [["3", "+", "3", ""], ["", "+", "", ""], ["6", "−", "3", ""], ["", "−", "", ""]],
    },
    {
      y: 7.04,
      drawPic: (bx, by) => {
        // FIXED: 2 distinct foxes + 4 distinct hens/chickens (matches 2 + 4 = 6!)
        kit.addImageFit(p3, path.join(A23, "fox_1.png"),   bx + 0.08, by + 0.42, 0.94, 1.38);
        kit.addImageFit(p3, path.join(A23, "fox_2.png"),   bx + 1.76, by + 0.24, 0.92, 1.32);
        kit.addImageFit(p3, path.join(A23, "hen_1.png"),   bx + 0.96, by + 0.12, 0.62, 0.68);
        kit.addImageFit(p3, path.join(A23, "hen_2.png"),   bx + 1.18, by + 0.80, 0.62, 0.68);
        kit.addImageFit(p3, path.join(A23, "hen_3.png"),   bx + 0.82, by + 1.40, 0.62, 0.66);
        kit.addImageFit(p3, path.join(A23, "chick_1.png"), bx + 1.66, by + 1.46, 0.56, 0.58);
      },
      eqs: [["2", "+", "4", ""], ["", "+", "", ""], ["6", "−", "2", ""], ["", "−", "", ""]],
    },
  ];
  fRows.forEach((row) => {
    const bx = tx + 0.24, bw = 2.76, bh = 2.16;
    kit.addCard(p3, pres, L, bx, row.y, bw, bh, { border: "3B82F6", radius: 0.16 });
    row.drawPic(bx, row.y);
    row.eqs.forEach((eq, i) => {
      drawFactRow(p3, pres, L, tx + 3.55, row.y + 0.08 + i * 0.52, eq[0], eq[1], eq[2], eq[3]);
    });
  });

  p3.addNotes(
    "#4 Answer key:\n" +
    "Box 1 (1 bird + 5 ladybugs): 1+5=6, 5+1=6, 6-1=5, 6-5=1.\n" +
    "Box 2 (3 bunnies + 3 carrots): 3+3=6, 3+3=6, 6-3=3, 6-3=3.\n" +
    "Box 3 (2 foxes + 4 chickens): 2+4=6, 4+2=6, 6-2=4, 6-4=2. (Fixed Box 3 from 3 chickens to 4 chickens so illustration matches 2 + 4 = 6.)"
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #5), HW #2 (orig #6)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1, "Circle the extra object in red:");
  kit.addCard(p5, pres, L, tx, 1.44, cardW, 3.24);
  const items5 = [
    path.join(A11, "p7_cat.png"),
    path.join(A4,  "p9_car.png"),
    path.join(A23, "tricycle.png"),
  ];
  items5.forEach((ip, i) => {
    const bx = tx + 0.24 + i * 2.12;
    kit.addCard(p5, pres, L, bx, 1.78, 1.92, 2.52, { border: "3B82F6", radius: 0.16 });
    kit.addImageFit(p5, ip, bx + 0.16, 1.94, 1.60, 2.20);
  });

  kit.addHLine(p5, pres, L, g5.cx, 5.02, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 5.20, g5.cw, 2, "Continue the pattern:");
  kit.addCard(p5, pres, L, tx, 5.66, cardW, 2.50);
  kit.addImageFit(p5, path.join(A23, "p6_pattern_grid.png"), tx + 0.14, 6.12, cardW - 0.28, 1.56);

  p5.addNotes(
    "Homework #1 (orig #5) Answer key: The cat is extra (living animal, whereas the car and tricycle are wheeled vehicles). Alternate valid answer: tricycle (3 wheels, vs cat 4 legs / car 4 wheels).\n" +
    "Homework #2 (orig #6): Repeat green triangle, yellow square, red circle across top row, and continue the blue peak-and-step line along the bottom row."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #3 (orig #7), HW #4 (orig #8)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 3, "Solve the problems and draw lines to match each number line:", { isChallenge: isAdv });
  kit.addCard(p6, pres, L, tx, 1.44, cardW, 4.90);

  // Unmistakable matching layout (2 number lines on TOP, 4 centered equations in MIDDLE, 2 number lines on BOTTOM!)
  kit.addImageFit(p6, path.join(A23, "p7_nl_1.png"), tx + 0.12, 1.54, 3.12, 0.96);
  kit.addImageFit(p6, path.join(A23, "p7_nl_2.png"), tx + 3.36, 1.54, 3.12, 0.96);

  // 4 centered equations in original vertical stack with generous open white space to draw matching lines
  const eqs7 = ["3 + 2 + 1 =", "4 − 2 − 1 =", "5 + 1 =", "6 − 2 ="];
  eqs7.forEach((txt, i) => {
    const ey = 2.82 + i * 0.52;
    p6.addText(txt, {
      x: tx + 1.90, y: ey, w: 1.72, h: 0.40,
      fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading,
      align: "right", valign: "middle", margin: 0, isTextBox: true,
    });
    kit.addSignBox(p6, pres, L, tx + 3.72, ey, 0.40, "");
  });

  kit.addImageFit(p6, path.join(A23, "p7_nl_3.png"), tx + 0.12, 5.18, 3.12, 0.96);
  kit.addImageFit(p6, path.join(A23, "p7_nl_4.png"), tx + 3.36, 5.18, 3.12, 0.96);

  kit.addHLine(p6, pres, L, g6.cx, 6.56, g6.cw);

  tx = kit.addPrompt(p6, pres, L, g6.cx, 6.74, g6.cw, 4, "Count the dots and draw lines to the matching numbers:");
  kit.addCard(p6, pres, L, tx, 7.20, cardW, 2.74);

  const doms = [[4, 2], [3, 2], [2, 1], [2, 2]];
  const nums8 = ["4", "6", "5", "3"];
  for (let i = 0; i < 4; i++) {
    const dx = tx + 0.26 + i * 1.60;
    drawDomino(p6, pres, dx, 7.46, 1.32, 0.64, doms[i][0], doms[i][1]);
    kit.addSignBox(p6, pres, L, dx + 0.44, 9.16, 0.46, nums8[i]);
  }
  // Red curved example line from 3rd domino (2+1=3) to [3] box on far right!
  kit.addImageFit(p6, path.join(A23, "p8_curve.png"), tx + 4.10, 8.12, 1.62, 1.04);

  p6.addNotes(
    "Homework #3 (orig #7) Answer key: NL1 (3+2+1=6) -> 3+2+1=6 (fixed top-left number line from 2+1+2 in source so it matches 3+2+1=6); NL2 (4-2-1=1) -> 4-2-1=1; NL3 (5+1=6) -> 5+1=6; NL4 (6-2=4) -> 6-2=4.\n" +
    "Homework #4 (orig #8) Answer key: Domino 4|2 -> 6; Domino 3|2 -> 5; Domino 2|1 -> 3 (example); Domino 2|2 -> 4."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson23_Digit_and_Number_6_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, "Lessons 21-30");
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

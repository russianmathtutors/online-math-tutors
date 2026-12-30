/**
 * Builds Kindergarten Lesson 22: Digits and Numbers 1, 2, 3, 4, 5. (Regular + Advanced)
 * Source: Kindergarten_Lesson 22_Digits and numbers 1, 2, 3, 4, 5.pptx (#1-#8)
 *   Classwork (Pages 1-3): #1-#4
 *   Homework  (Pages 4-6): Divider + HW #1-#4 (original #5-#8)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A28 = path.join(ASSETS, "l28");
const A27 = path.join(ASSETS, "l27");
const A22 = path.join(ASSETS, "l22");
const A21 = path.join(ASSETS, "l21");
const A20 = path.join(ASSETS, "l20");
const A17 = path.join(ASSETS, "l17");
const A16 = path.join(ASSETS, "l16");
const A15 = path.join(ASSETS, "l15");
const A13 = path.join(ASSETS, "l13");
const A12 = path.join(ASSETS, "l12");
const A11 = path.join(ASSETS, "l11");
const A10 = path.join(ASSETS, "l10");
const A8  = path.join(ASSETS, "l8");
const A4  = path.join(ASSETS, "l4");

const LESSON_NUM = 22;
const LESSON_TITLE = "Digits and Numbers 1, 2, 3, 4, 5";

function drawFactRow(slide, pres, L, x, y, a, op, b, c) {
  const sz = 0.38;
  const putToken = (val, px) => {
    if (val === "") {
      kit.addSignBox(slide, pres, L, px, y, sz, "");
    } else {
      slide.addText(val, {
        x: px, y, w: sz, h: sz,
        fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading,
        align: "center", valign: "middle", margin: 0, isTextBox: true,
      });
    }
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
    "Fill in the empty squares and compare the number of objects in each box using <, =, or > symbols by making pairs:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.48, cardW, 7.20);

  // 3 wide comparison pairs stacked cleanly OR side-by-side tall capsules matching original!
  // Side-by-side tall capsules fit 6.60" beautifully: each pair = 2.02" wide (two 0.96" capsules + 0.10" gap), 0.16" between pairs!
  const pairW = 2.04, capW = 0.96, capH = 5.46, pairGap = 0.15;
  const pStartX = tx + (cardW - (3 * pairW + 2 * pairGap)) / 2;
  const capY = 2.86;
  const boxY = capY + capH + 0.34;

  const drawPairFrames = (px, vals = ["", "", ""]) => {
    kit.addCard(p1, pres, L, px, capY, capW, capH, { border: "3B82F6", radius: 0.16 });
    kit.addCard(p1, pres, L, px + capW + 0.12, capY, capW, capH, { border: "3B82F6", radius: 0.16 });
    // Stems down to count boxes
    p1.addShape(pres.ShapeType.line, { x: px + capW / 2, y: capY + capH, w: 0, h: 0.34, line: { color: "3B82F6", width: 1.2 } });
    p1.addShape(pres.ShapeType.line, { x: px + capW + 0.12 + capW / 2, y: capY + capH, w: 0, h: 0.34, line: { color: "3B82F6", width: 1.2 } });
    kit.addSignBox(p1, pres, L, px + capW / 2 - 0.24, boxY, 0.48, vals[0]);
    kit.addSignBox(p1, pres, L, px + pairW / 2 - 0.24, boxY, 0.48, vals[1]);
    kit.addSignBox(p1, pres, L, px + capW + 0.12 + capW / 2 - 0.24, boxY, 0.48, vals[2]);
  };

  // Pair 1: 3 distinct bees vs 4 distinct ants (example: 3 < 4 with pairing lines + red oval around 3 paired ants!)
  const px1 = pStartX;
  drawPairFrames(px1, ["3", "<", "4"]);
  kit.addImageFit(p1, path.join(A22, "bee_1.png"), px1 + 0.10, capY + 0.42, 0.76, 0.78);
  kit.addImageFit(p1, path.join(A22, "bee_2.png"), px1 + 0.10, capY + 2.15, 0.76, 0.78);
  kit.addImageFit(p1, path.join(A22, "bee_3.png"), px1 + 0.10, capY + 3.85, 0.76, 0.78);
  const rx1 = px1 + capW + 0.12;
  kit.addImageFit(p1, path.join(A17, "p3_ant_1.png"), rx1 + 0.10, capY + 0.36, 0.76, 0.78);
  kit.addImageFit(p1, path.join(A17, "p3_ant_2.png"), rx1 + 0.10, capY + 1.56, 0.76, 0.78);
  kit.addImageFit(p1, path.join(A17, "p3_ant_3.png"), rx1 + 0.10, capY + 2.76, 0.76, 0.78);
  kit.addImageFit(p1, path.join(A17, "p3_ant_1.png"), rx1 + 0.10, capY + 4.18, 0.76, 0.78);
  // Smooth curved organic pairing lines + red grouping oval around the 3 paired ants
  kit.addImageFit(p1, path.join(A22, "p1_pairing_curves.png"), px1 + 0.66, capY + 0.72, 0.66, 3.54);
  p1.addShape(pres.ShapeType.roundRect, {
    x: rx1 + 0.06, y: capY + 0.24, w: capW - 0.12, h: 3.42, rectRadius: 0.28,
    fill: { type: "none" }, line: { color: "DC2626", width: 1.4 },
  });

  // Pair 2: 2 distinct facing ducks vs 2 distinct blue/teal fish (2 = 2)
  const px2 = pStartX + pairW + pairGap;
  drawPairFrames(px2);
  kit.addImageFit(p1, path.join(A20, "p1_duck.png"),      px2 + 0.08, capY + 0.86, 0.80, 0.90);
  kit.addImageFit(p1, path.join(A20, "p1_duck_flip.png"), px2 + 0.08, capY + 3.30, 0.80, 0.90);
  const rx2 = px2 + capW + 0.12;
  kit.addImageFit(p1, path.join(A11, "p2_fish_blue.png"), rx2 + 0.08, capY + 1.05, 0.80, 0.82);
  kit.addImageFit(p1, path.join(A11, "p2_fish_teal.png"), rx2 + 0.08, capY + 3.15, 0.80, 0.82);

  // Pair 3: 5 varied cucumbers vs 3 varied red tomatoes (5 > 3 - fixed blank middle box!)
  const px3 = pStartX + 2 * (pairW + pairGap);
  drawPairFrames(px3);
  const cucs = [path.join(A4, "p11_r1c4_cucumber.png"), path.join(A22, "cucumber_2.png")];
  for (let i = 0; i < 5; i++) {
    kit.addImageFit(p1, cucs[i % 2], px3 + (i % 2 === 0 ? 0.08 : 0.16), capY + 0.28 + i * 0.98, 0.76, 0.72);
  }
  const rx3 = px3 + capW + 0.12;
  const toms = [path.join(A15, "p11_tomato.png"), path.join(A22, "tomato_2.png")];
  for (let i = 0; i < 3; i++) {
    kit.addImageFit(p1, toms[i % 2], rx3 + (i === 1 ? 0.18 : 0.08), capY + 0.65 + i * 1.56, 0.72, 0.76);
  }

  p1.addNotes(
    "Lesson 22 Objectives: Compare sets 1-5 by pairing, build addition/subtraction fact families, match equations to visual models, identify the odd one out, choose + or - signs, continue shape and color patterns, and use number lines.\n\n" +
    "#1 Answer key: 3 bees < 4 ants (example); 2 ducks = 2 fish; 5 cucumbers > 3 tomatoes. (Removed erroneous gray '<' in the 3rd comparison box from source slide.)"
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #2
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 2, "Solve the problem and complete each fact family:");
  kit.addCard(p2, pres, L, tx, 1.44, cardW, 8.30);

  // 3 clean horizontal rows (picture box left + 4 fact-family equations right, spacious and kid-friendly!)
  const fRows = [
    {
      y: 1.72,
      drawPic: (bx, by, bw, bh) => {
        kit.addImageFit(p2, path.join(A22, "paddle_black.png"),  bx + 0.16, by + 0.74, 1.15, 1.18);
        kit.addImageFit(p2, path.join(A22, "paddle_red.png"),    bx + 1.42, by + 0.22, 1.12, 1.16);
        kit.addImageFit(p2, path.join(A22, "ball_pingpong.png"), bx + 0.42, by + 0.18, 0.44, 0.44);
        kit.addImageFit(p2, path.join(A22, "ball_pingpong.png"), bx + 0.92, by + 0.28, 0.44, 0.44);
        kit.addImageFit(p2, path.join(A22, "ball_pingpong.png"), bx + 1.56, by + 1.46, 0.44, 0.44);
      },
      eqs: [["2", "+", "3", ""], ["3", "+", "2", ""], ["5", "−", "2", ""], ["5", "−", "3", ""]],
    },
    {
      y: 4.38,
      drawPic: (bx, by, bw, bh) => {
        kit.addImageFit(p2, path.join(A16, "p3_hat_pink.png"),  bx + 0.14, by + 0.18, 1.04, 0.90);
        kit.addImageFit(p2, path.join(A16, "p3_hat.png"),       bx + 0.78, by + 1.04, 1.04, 0.92);
        kit.addImageFit(p2, path.join(A22, "hat_fedora.png"),   bx + 1.50, by + 0.22, 1.12, 0.92);
      },
      eqs: [["2", "+", "1", ""], ["1", "+", "", ""], ["3", "−", "2", ""], ["", "−", "", ""]],
    },
    {
      y: 7.04,
      drawPic: (bx, by, bw, bh) => {
        kit.addImageFit(p2, path.join(A21, "pencil_red.png"),    bx + 0.12, by + 0.18, 0.62, 0.88);
        kit.addImageFit(p2, path.join(A22, "pencil_yellow.png"), bx + 0.76, by + 0.14, 0.62, 0.88);
        kit.addImageFit(p2, path.join(A22, "pencil_green.png"),  bx + 0.24, by + 1.12, 0.62, 0.88);
        kit.addImageFit(p2, path.join(A22, "pencil_blue.png"),   bx + 0.90, by + 1.08, 0.62, 0.88);
        kit.addImageFit(p2, path.join(A22, "notebook.png"),      bx + 1.60, by + 0.36, 1.04, 1.38);
      },
      eqs: [["1", "+", "4", ""], ["", "+", "", ""], ["5", "−", "1", ""], ["", "−", "", ""]],
    },
  ];

  fRows.forEach((row) => {
    const bx = tx + 0.24, bw = 2.76, bh = 2.16;
    kit.addCard(p2, pres, L, bx, row.y, bw, bh, { border: "3B82F6", radius: 0.16 });
    row.drawPic(bx, row.y, bw, bh);
    row.eqs.forEach((eq, i) => {
      drawFactRow(p2, pres, L, tx + 3.55, row.y + 0.08 + i * 0.52, eq[0], eq[1], eq[2], eq[3]);
    });
  });

  p2.addNotes(
    "#2 Answer key:\n" +
    "Box 1 (2 paddles + 3 ping-pong balls): 2+3=5, 3+2=5, 5-2=3, 5-3=2.\n" +
    "Box 2 (2 winter beanies + 1 brown fedora hat): 2+1=3, 1+2=3, 3-2=1, 3-1=2.\n" +
    "Box 3 (1 yellow notebook + 4 colored pencils): 1+4=5, 4+1=5, 5-1=4, 5-4=1."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #3, #4
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 3, "Draw lines and write down the answers:");
  kit.addCard(p3, pres, L, tx, 1.44, cardW, 4.32);

  const mbW = 2.04, mbH = 1.72;
  const mlx = tx + 0.18, mrx = tx + cardW - 0.18 - mbW;
  const mty = 1.66, mby = 3.76;

  // Top-left: Fishbowl with 5 fish (3 orange + 2 blue -> 5 - 2 = 3!)
  kit.addCard(p3, pres, L, mlx, mty, mbW, mbH, { border: "3B82F6", radius: 0.14 });
  kit.addImageFit(p3, path.join(A22, "p3_fishbowl_5.png"), mlx + 0.12, mty + 0.08, 1.80, 1.56);
  // Bottom-left: 2 red cricket balls + 1 orange ping-pong ball (2 + 1 = 3 example!)
  kit.addCard(p3, pres, L, mlx, mby, mbW, mbH, { border: "3B82F6", radius: 0.14 });
  kit.addImageFit(p3, path.join(A22, "ball_cricket.png"),  mlx + 0.16, mby + 0.78, 0.72, 0.72);
  kit.addImageFit(p3, path.join(A22, "ball_cricket.png"),  mlx + 0.54, mby + 0.14, 0.72, 0.72);
  kit.addImageFit(p3, path.join(A22, "ball_pingpong.png"), mlx + 1.32, mby + 0.74, 0.52, 0.52);

  // Top-right: 3 lush watercolor trees + 1 cut tree stump (4 - 1 = 3)
  kit.addCard(p3, pres, L, mrx, mty, mbW, mbH, { border: "3B82F6", radius: 0.14 });
  kit.addImageFit(p3, path.join(A13, "p8_birch.png"),   mrx + 0.08, mty + 0.10, 0.62, 0.78);
  kit.addImageFit(p3, path.join(A28, "tree_leafy.png"), mrx + 0.56, mty + 0.68, 0.80, 0.94);
  kit.addImageFit(p3, path.join(A13, "p8_pine.png"),    mrx + 1.34, mty + 0.10, 0.62, 0.78);
  kit.addImageFit(p3, path.join(A8,  "p2_stump.png"),   mrx + 1.34, mty + 1.06, 0.62, 0.54);

  // Bottom-right: 2 distinct butterflies + 3 distinct caterpillars (3 + 2 = 5)
  kit.addCard(p3, pres, L, mrx, mby, mbW, mbH, { border: "3B82F6", radius: 0.14 });
  kit.addImageFit(p3, path.join(A11, "p2_butterfly_orange.png"), mrx + 0.12, mby + 0.16, 0.68, 0.58);
  kit.addImageFit(p3, path.join(A11, "p2_butterfly_pink.png"),   mrx + 0.84, mby + 0.34, 0.72, 0.60);
  kit.addImageFit(p3, path.join(A12, "p4_caterpillar.png"),      mrx + 0.14, mby + 1.04, 0.58, 0.52);
  kit.addImageFit(p3, path.join(A27, "caterpillar_1.png"),       mrx + 0.78, mby + 1.08, 0.58, 0.52);
  kit.addImageFit(p3, path.join(A27, "caterpillar_2.png"),       mrx + 1.40, mby + 0.88, 0.56, 0.50);

  // Center 4 equations
  const eqs3 = [
    { txt: "2 + 1 =", ans: "3" },
    { txt: "4 − 1 =", ans: "" },
    { txt: "3 + 2 =", ans: "" },
    { txt: "5 − 2 =", ans: "" },
  ];
  const eqX = tx + 2.40;
  eqs3.forEach((e, i) => {
    const ey = 1.90 + i * 0.96;
    p3.addText(e.txt, {
      x: eqX, y: ey, w: 1.18, h: 0.42,
      fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading,
      align: "right", valign: "middle", margin: 0, isTextBox: true,
    });
    kit.addSignBox(p3, pres, L, eqX + 1.26, ey, 0.42, e.ans);
  });
  // Smooth red curved example line from bottom-left box (2 red + 1 orange) to 2 + 1 = [3]
  kit.addImageFit(p3, path.join(A22, "p3_curve.png"), mlx + mbW - 0.02, 2.02, 0.52, 2.66);

  kit.addHLine(p3, pres, L, g3.cx, 6.00, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 6.18, g3.cw, 4, "Which one is extra? Explain your answer:", { isChallenge: isAdv });
  kit.addCard(p3, pres, L, tx, 6.64, cardW, 3.16);
  const anims = [
    path.join(A17, "p3_ant_1.png"),
    path.join(A11, "p7_cow.png"),
    path.join(A4,  "p9_puppy.png"),
    path.join(A22, "sheep_1.png"),
    path.join(A17, "p3_bird.png"),
    path.join(A22, "elephant.png"),
  ];
  anims.forEach((ap, idx) => {
    const col = idx % 3, row = Math.floor(idx / 3);
    kit.addImageFit(p3, ap, tx + 0.24 + col * 2.12, 6.82 + row * 1.44, 1.88, 1.26);
  });

  p3.addNotes(
    "#3 Answer key: 2+1=3 -> 2 red balls + 1 orange ball (example); 4-1=3 -> 3 trees + 1 cut stump; 3+2=5 -> 3 caterpillars + 2 butterflies; 5-2=3 -> fishbowl with 5 fish (2 swimming away / different color).\n" +
    "#4 Discussion prompt (multiple valid answers): Ant (only insect / 6 legs), Bird (only animal with wings/feathers), Elephant (only wild zoo animal), or Cow/Sheep/Dog (farm/domestic animals)."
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

  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1,
    "Replace the stars with + or − symbols. Find the parts and the whole. What do you notice?",
    { isChallenge: isAdv }
  );
  kit.addCard(p5, pres, L, tx, 1.56, cardW, 4.46);

  const drawShapeList = (slide, x, y, w, h, shapes) => {
    kit.addCard(slide, pres, L, x, y, w, h, { border: "3B82F6", radius: 0.12 });
    const sz = 0.34, sp = 0.08;
    const totalW = shapes.length * sz + (shapes.length - 1) * sp;
    let sx = x + (w - totalW) / 2;
    const sy = y + (h - sz) / 2;
    for (const [kind, col] of shapes) {
      kit.drawGeo(slide, pres, kind, sx, sy, sz, sz, col);
      sx += sz + sp;
    }
  };
  const S_G2 = [["square","16A34A"], ["square","16A34A"]];
  const S_B1R2 = [["circle","2563EB"], ["circle","EF4444"], ["circle","EF4444"]];
  const S_G2_B1R2 = [...S_G2, ...S_B1R2];
  const S_B1R2_G2 = [...S_B1R2, ...S_G2];

  const starRows = [
    { y: 1.80, L: S_G2,      M: S_B1R2, R: S_G2_B1R2 },
    { y: 2.74, L: S_B1R2,    M: S_G2,   R: S_B1R2_G2 },
    { y: 3.92, L: S_B1R2_G2, M: S_G2,   R: S_B1R2 },
    { y: 4.86, L: S_B1R2_G2, M: S_B1R2, R: S_G2 },
  ];
  starRows.forEach((sr, idx) => {
    const isSub = idx >= 2;
    const lw = isSub ? 2.26 : 1.50;
    const mw = 1.50;
    const rw = isSub ? 1.50 : 2.26;
    const lx = tx + 0.18;
    const starX = lx + lw + 0.10;
    const mx = starX + 0.56;
    const eqX2 = mx + mw + 0.04;
    const rx = eqX2 + 0.34;
    drawShapeList(p5, lx, sr.y, lw, 0.72, sr.L);
    kit.drawGeo(p5, pres, "star", starX, sr.y + 0.12, 0.48, 0.48, "FDE047", "D97706", 1.2);
    drawShapeList(p5, mx, sr.y, mw, 0.72, sr.M);
    p5.addText("=", { x: eqX2, y: sr.y, w: 0.32, h: 0.72, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    drawShapeList(p5, rx, sr.y, rw, 0.72, sr.R);
  });

  kit.addHLine(p5, pres, L, g5.cx, 6.26, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 6.44, g5.cw, 2, "Color and draw shapes without breaking the pattern:");
  kit.addCard(p5, pres, L, tx, 6.90, cardW, 2.86);
  kit.addImageFit(p5, path.join(A22, "p6_shape_chain.png"), tx + 0.16, 7.20, cardW - 0.32, 2.26);

  p5.addNotes(
    "Homework #1 (orig #5) Answer key: Row 1 = + (2+3=5); Row 2 = + (3+2=5); Row 3 = - (5-2=3); Row 4 = - (5-3=2). The parts are 2 green squares and 3 circles (1 blue, 2 red); the whole is all 5 shapes.\n" +
    "Homework #2 (orig #6) Answer key: Repeating 4-shape cycle: Purple circle, Blue square, Green triangle, Yellow hexagon."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #3 (orig #7), HW #4 (orig #8)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 3, "Solve the problem using the number line:");
  kit.addCard(p6, pres, L, tx, 1.44, cardW, 4.02);

  kit.addImageFit(p6, path.join(A22, "p7_nl_plus.png"), tx + 0.30, 1.56, cardW - 0.60, 1.18);
  p6.addText("2 + 1 + 2 =", {
    x: tx + 1.80, y: 2.80, w: 1.90, h: 0.44,
    fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading,
    align: "right", valign: "middle", margin: 0, isTextBox: true,
  });
  kit.addSignBox(p6, pres, L, tx + 3.84, 2.79, 0.46, "");

  kit.addImageFit(p6, path.join(A22, "p7_nl_minus.png"), tx + 0.30, 3.48, cardW - 0.60, 1.18);
  p6.addText("4 − 2 − 1 =", {
    x: tx + 1.80, y: 4.74, w: 1.90, h: 0.44,
    fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading,
    align: "right", valign: "middle", margin: 0, isTextBox: true,
  });
  kit.addSignBox(p6, pres, L, tx + 3.84, 4.73, 0.46, "");

  kit.addHLine(p6, pres, L, g6.cx, 5.70, g6.cw);

  tx = kit.addPrompt(p6, pres, L, g6.cx, 5.88, g6.cw, 4, "Continue the patterns:");
  kit.addCard(p6, pres, L, tx, 6.34, cardW, 3.50);

  // Top sub-pattern: 12 boxes in 4 groups of 3 (Sun, Pine Tree, Pink Flower)
  const seq12 = [
    path.join(A20, "p9_sun.png"), path.join(A13, "p8_pine.png"), null,
    path.join(A20, "p9_sun.png"), null, path.join(A12, "p4_flower_pink.png"),
    path.join(A20, "p9_sun.png"), null, null,
    null, null, null,
  ];
  const sqS = 0.42, sqG = 0.05;
  let sqX = tx + 0.42;
  for (let i = 0; i < 12; i++) {
    if (i > 0 && i % 3 === 0) sqX += 0.11;
    kit.addCard(p6, pres, L, sqX, 6.60, sqS, sqS, { border: "3B82F6", radius: 0.04 });
    if (seq12[i]) kit.addImageFit(p6, seq12[i], sqX + 0.04, 6.64, sqS - 0.08, sqS - 0.08);
    sqX += sqS + sqG;
  }

  // Bottom 24-column circle-wave grid
  kit.addImageFit(p6, path.join(A22, "p8_pattern_grid.png"), tx + 0.14, 7.66, cardW - 0.28, 1.56);

  p6.addNotes(
    "Homework #3 (orig #7) Answer key: 2 + 1 + 2 = 5; 4 - 2 - 1 = 1.\n" +
    "Homework #4 (orig #8) Answer key: Top pattern repeats [Sun, Pine Tree, Pink Flower] four times; bottom grid repeats circles [Green, Yellow, Yellow, Green] and the blue trapezoidal wave with red dots."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson22_Digits_and_Numbers_1_2_3_4_5_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, "Lessons 21-30");
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

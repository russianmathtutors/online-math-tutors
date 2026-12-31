/**
 * Builds Kindergarten Lesson 31: Digit and Number 8. (Regular + Advanced)
 * Source: Kindergarten_Lesson 31_Digit and number 8.pptx (#1-#9)
 *   Classwork (Pages 1-3): #1-#6
 *   Homework  (Pages 4-6): Divider + HW #1-#3 (original #7-#9)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A31 = path.join(ASSETS, "l31");

const LESSON_NUM = 31;
const LESSON_TITLE = "Digit and Number 8";
const LESSON_FOLDER = "Lessons 31-40";

function drawDomino(slide, pres, x, y, w, h, leftN, rightN) {
  const hw = w / 2;
  slide.addShape(pres.ShapeType.rect, { x, y, w: hw, h, fill: { color: "FDBA74" }, line: { color: "1E293B", width: 1.2 } });
  slide.addShape(pres.ShapeType.rect, { x: x + hw, y, w: hw, h, fill: { color: "FDBA74" }, line: { color: "1E293B", width: 1.2 } });
  const pipPos = {
    1: [[0.5, 0.5]],
    2: [[0.26, 0.26], [0.74, 0.74]],
    3: [[0.24, 0.24], [0.5, 0.5], [0.76, 0.76]],
    4: [[0.26, 0.26], [0.74, 0.26], [0.26, 0.74], [0.74, 0.74]],
    5: [[0.24, 0.24], [0.76, 0.24], [0.5, 0.5], [0.24, 0.76], [0.76, 0.76]],
    6: [[0.25, 0.22], [0.75, 0.22], [0.25, 0.50], [0.75, 0.50], [0.25, 0.78], [0.75, 0.78]],
  };
  const r = Math.min(hw, h) * 0.17;
  for (const [ox, n] of [[x, leftN], [x + hw, rightN]]) {
    for (const [fx, fy] of pipPos[n]) {
      slide.addShape(pres.ShapeType.ellipse, { x: ox + fx * hw - r / 2, y: y + fy * h - r / 2, w: r, h: r, fill: { color: "111827" }, line: { type: "none" } });
    }
  }
}

function drawFactRow(slide, pres, L, x, y, a, op, b, c) {
  const sz = 0.36;
  const putToken = (val, px) => {
    if (val === "") kit.addSignBox(slide, pres, L, px, y, sz, "");
    else slide.addText(val, { x: px, y, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  };
  putToken(a, x);
  slide.addText(op, { x: x + 0.36, y, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  putToken(b, x + 0.58);
  slide.addText("=", { x: x + 0.94, y, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  putToken(c, x + 1.18);
}

function drawStarEq(slide, pres, L, x, y, a, b, c) {
  slide.addText(String(a), { x, y, w: 0.36, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  slide.addShape(pres.ShapeType.star5, { x: x + 0.42, y: y + 0.05, w: 0.32, h: 0.32, fill: { color: "FACC15" }, line: { color: "1E293B", width: 1.2 } });
  slide.addText(`${b}  =  ${c}`, { x: x + 0.80, y, w: 1.25, h: 0.42, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "left", valign: "middle", margin: 0, isTextBox: true });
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

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.86, g1.cw, 1,
    "Which is the eighth day of the week? Which is the eighth month of the year? What do you like about that month?"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.44, cardW, 3.68);

  // Number circles 1..8 across top
  for (let i = 0; i < 8; i++) {
    const cx = tx + 0.22 + i * 0.78;
    p1.addShape(pres.ShapeType.ellipse, {
      x: cx, y: 2.60, w: 0.66, h: 0.66,
      fill: { color: i === 7 ? "FEF2F2" : "EFF6FF" },
      line: { color: i === 7 ? "DC2626" : "1E293B", width: 1.3 },
    });
    p1.addText(String(i + 1), {
      x: cx, y: 2.60, w: 0.66, h: 0.66,
      fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: i === 7 ? "DC2626" : L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  }

  // Left: 3 dominoes (5|3, 6|2, 4|4); Right: two compact number lines (7+1=8, 5+3=8)
  drawDomino(p1, pres, tx + 0.26, 3.48, 1.12, 0.56, 5, 3);
  drawDomino(p1, pres, tx + 0.26, 4.24, 1.12, 0.56, 6, 2);
  drawDomino(p1, pres, tx + 0.26, 5.00, 1.12, 0.56, 4, 4);

  kit.addImageFit(p1, path.join(A31, "p1_nl_7p1.png"), tx + 1.66, 3.42, 4.66, 1.12);
  p1.addText("7 + 1 = 8", { x: tx + 1.66, y: 4.46, w: 4.66, h: 0.34, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });

  kit.addImageFit(p1, path.join(A31, "p1_nl_5p3.png"), tx + 1.66, 4.74, 4.66, 1.12);
  p1.addText("5 + 3 = 8", { x: tx + 1.66, y: 5.76, w: 4.66, h: 0.32, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });

  kit.addHLine(p1, pres, L, g1.cx, 6.32, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 6.50, g1.cw, 2, "Find where digit eights are hiding:");
  kit.addCard(p1, pres, L, tx, 6.96, cardW, 3.04);
  kit.addImageFit(p1, path.join(A31, "p2_hidden_eights.png"), tx + 0.16, 7.12, cardW - 0.32, 2.72);

  p1.addNotes(
    "Page 1 - Classwork (#1-#2):\n" +
    "- #1: There is no 8th day of the week (a week has 7 days). The 8th month of the year is August. Number 8 = 7 + 1 = 5 + 3 = 6 + 2 = 4 + 4.\n" +
    "- #2: Digit 8 shapes hide in the round head + round body silhouettes of the bear, Matryoshka doll, bunny, mouse, pear, and mushroom."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.12, g2.cw, 3,
    "Draw the green peas so that each pod contains eight peas. Fill in the empty squares. What numbers can be used to make the number 8?"
  );
  kit.addCard(p2, pres, L, tx, 1.72, cardW, 2.74);

  const pods = [
    { fn: "peapod_7.png", n: 7 },
    { fn: "peapod_6.png", n: 6 },
    { fn: "peapod_5.png", n: 5 },
    { fn: "peapod_4.png", n: 4 },
  ];
  pods.forEach((pod, i) => {
    const bx = tx + 0.14 + i * 1.60;
    kit.addImageFit(p2, path.join(A31, pod.fn), bx, 1.92, 1.54, 1.58);
    p2.addText(`${pod.n} +`, {
      x: bx + 0.12, y: 3.74, w: 0.64, h: 0.44,
      fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true,
    });
    kit.addSignBox(p2, pres, L, bx + 0.82, 3.74, 0.44, "");
  });

  kit.addHLine(p2, pres, L, g2.cx, 4.70, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.92, g2.cw, 4, "Solve the problem:");
  kit.addCard(p2, pres, L, tx, 5.40, cardW, 4.56);

  const necks = [
    {
      fn: "p4_neck_1.png",
      rows: [["7", "+", "1", ""], ["1", "+", "7", ""], ["8", "-", "1", ""], ["8", "-", "7", ""]],
    },
    {
      fn: "p4_neck_2.png",
      rows: [["6", "+", "2", ""], ["2", "+", "", ""], ["8", "-", "6", ""], ["", "-", "", ""]],
    },
    {
      fn: "p4_neck_3.png",
      rows: [["5", "+", "3", ""], ["", "+", "", ""], ["8", "-", "5", ""], ["", "-", "", ""]],
    },
  ];
  necks.forEach((nk, i) => {
    const colX = tx + 0.24 + i * 2.12;
    kit.addImageFit(p2, path.join(A31, nk.fn), colX + 0.08, 5.58, 1.72, 1.72);
    nk.rows.forEach(([a, op, b, c], r) => {
      drawFactRow(p2, pres, L, colX + 0.14, 7.56 + r * 0.54, a, op, b, c);
    });
  });

  p2.addNotes(
    "Page 2 - Classwork (#3-#4):\n" +
    "- #3 (corrected source equation labels to match actual pea counts): 7+1=8 (draw 1 pea), 6+2=8 (draw 2 peas), 5+3=8 (draw 3 peas), 4+4=8 (draw 4 peas).\n" +
    "- #4: Necklace 1 (7 yellow + 1 blue): 7+1=8, 1+7=8, 8-1=7, 8-7=1. Necklace 2 (6 green + 2 yellow): 6+2=8, 2+6=8, 8-6=2, 8-2=6. Necklace 3 (5 yellow + 3 red): 5+3=8, 3+5=8, 8-5=3, 8-3=5."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #5, #6
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 1.12, g3.cw, 5, "Draw the missing shape:");
  kit.addCard(p3, pres, L, tx, 1.62, cardW, 4.30);

  // 3-row blue-framed table inside card (left items col 4.86", right answer col 1.38")
  const tblX = tx + 0.18, tblY = 1.84, leftW = 4.86, ansW = 1.38, rowH = 1.28;
  for (let r = 0; r < 3; r++) {
    const ry = tblY + r * rowH;
    p3.addShape(pres.ShapeType.rect, { x: tblX, y: ry, w: leftW, h: rowH, fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.5 } });
    p3.addShape(pres.ShapeType.rect, { x: tblX + leftW, y: ry, w: ansW, h: rowH, fill: { color: "F8FAFC" }, line: { color: "38BDF8", width: 1.5 } });
  }
  // Row 1: green circle, green circle + red dot, green square, green square + red dot, green triangle
  const r1y = tblY + 0.22;
  kit.drawGeo(p3, pres, "circle", tblX + 0.18, r1y, 0.80, 0.80, "FFFFFF", "16A34A", 1.8);
  kit.drawGeo(p3, pres, "circle", tblX + 1.10, r1y, 0.80, 0.80, "FFFFFF", "16A34A", 1.8);
  kit.drawGeo(p3, pres, "circle", tblX + 1.32, r1y + 0.22, 0.36, 0.36, "EF2424", "EF2424", 0.5);
  kit.drawGeo(p3, pres, "square", tblX + 2.04, r1y + 0.04, 0.74, 0.74, "FFFFFF", "16A34A", 1.8);
  kit.drawGeo(p3, pres, "square", tblX + 2.94, r1y + 0.04, 0.74, 0.74, "FFFFFF", "16A34A", 1.8);
  kit.drawGeo(p3, pres, "circle", tblX + 3.13, r1y + 0.23, 0.36, 0.36, "EF2424", "EF2424", 0.5);
  kit.drawGeo(p3, pres, "triangle", tblX + 3.84, r1y, 0.84, 0.82, "FFFFFF", "16A34A", 1.8);

  // Row 2: blue rect outline, double-framed blue filled rect, green circle outline, green filled circle, red square outline
  const r2y = tblY + rowH + 0.24;
  p3.addShape(pres.ShapeType.rect, { x: tblX + 0.18, y: r2y + 0.14, w: 0.86, h: 0.50, fill: { color: "FFFFFF" }, line: { color: "1D6FB8", width: 1.8 } });
  p3.addShape(pres.ShapeType.rect, { x: tblX + 1.18, y: r2y + 0.14, w: 0.86, h: 0.50, fill: { color: "1D6FB8" }, line: { color: "1E293B", width: 2.0 } });
  p3.addShape(pres.ShapeType.rect, { x: tblX + 1.24, y: r2y + 0.20, w: 0.74, h: 0.38, fill: { color: "1D6FB8" }, line: { color: "FFFFFF", width: 1.0 } });
  kit.drawGeo(p3, pres, "circle", tblX + 2.20, r2y, 0.78, 0.78, "FFFFFF", "16A34A", 1.8);
  kit.drawGeo(p3, pres, "circle", tblX + 3.10, r2y, 0.78, 0.78, "16A34A", "16A34A", 1.0);
  kit.drawGeo(p3, pres, "square", tblX + 4.02, r2y + 0.04, 0.70, 0.70, "FFFFFF", "EF2424", 1.8);

  // Row 3: 3 rotating 2x2 grids (red square TL -> TR -> BR)
  const r3y = tblY + 2 * rowH + 0.22;
  const redPos = [[0, 0], [1, 0], [1, 1]];
  redPos.forEach(([rc, rr], idx) => {
    const gx = tblX + 0.42 + idx * 1.62;
    const cs = 0.42;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        p3.addShape(pres.ShapeType.rect, {
          x: gx + c * cs, y: r3y + r * cs, w: cs, h: cs,
          fill: { color: (c === rc && r === rr) ? "EF2424" : "FFFFFF" },
          line: { color: "1E293B", width: 1.4 },
        });
      }
    }
  });

  kit.addHLine(p3, pres, L, g3.cx, 6.20, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 6.46, g3.cw, 6, "Continue the pattern:");
  kit.addCard(p3, pres, L, tx, 6.96, cardW, 2.40);
  kit.addImageFit(p3, path.join(A31, "p6_pattern_grid.png"), tx + 0.14, 7.16, cardW - 0.28, 2.00);

  p3.addNotes(
    "Page 3 - Classwork (#5-#6):\n" +
    "- #5: Row 1 answer = green triangle with a red dot inside. Row 2 answer = solid filled red square. Row 3 answer = 2x2 grid with the bottom-left square colored red (clockwise rotation).\n" +
    "- #6: Continue tracing and repeating the yellow geometric chick pattern across the 24-column grid."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #7)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.14, g5.cw, 1, "Compare the number of objects in each box using < = > symbols:");
  kit.addCard(p5, pres, L, tx, 1.66, cardW, 8.20);

  // 4 tall rounded boxes side by side
  const bw = 1.46, bh = 5.40, bgap = 0.16, bx0 = tx + 0.14, by0 = 2.06;
  for (let i = 0; i < 4; i++) {
    const bx = bx0 + i * (bw + bgap);
    p5.addShape(pres.ShapeType.roundRect, {
      x: bx, y: by0, w: bw, h: bh, rectRadius: 0.18,
      fill: { color: "FFFFFF" }, line: { color: "38BDF8", width: 1.5 },
    });
  }

  // Box 1: 7 red tomatoes + 1 yellow bell pepper = 8
  const b1x = bx0;
  const tomPos = [
    [0.10, 0.18], [0.74, 0.44], [0.74, 1.50], [0.12, 2.34],
    [0.74, 2.94], [0.14, 3.66], [0.74, 4.30],
  ];
  tomPos.forEach(([dx, dy]) => kit.addImageFit(p5, path.join(A31, "tomato.png"), b1x + dx, by0 + dy, 0.60, 0.60));
  kit.addImageFit(p5, path.join(A31, "pepper_yellow.png"), b1x + 0.12, by0 + 1.06, 0.56, 0.78);

  // Box 2: 3 green pencils + 5 red pencils = 8
  const b2x = bx0 + (bw + bgap);
  const grnP = [[0.08, 0.24], [0.76, 0.28], [0.34, 1.38]];
  const redP = [[0.08, 2.04], [0.74, 2.26], [0.18, 3.16], [0.74, 3.40], [0.34, 4.32]];
  grnP.forEach(([dx, dy]) => kit.addImageFit(p5, path.join(A31, "pencil_green.png"), b2x + dx, by0 + dy, 0.62, 0.84));
  redP.forEach(([dx, dy]) => kit.addImageFit(p5, path.join(A31, "pencil_red.png"), b2x + dx, by0 + dy, 0.62, 0.84));

  // Box 3: 4 yellow flowers + 4 pink flowers = 8
  const b3x = bx0 + 2 * (bw + bgap);
  const yFl = [[0.08, 0.22], [0.76, 0.22], [0.08, 1.48], [0.76, 1.48]];
  const pFl = [[0.42, 2.66], [0.04, 3.92], [0.48, 3.92], [0.92, 3.92]];
  yFl.forEach(([dx, dy]) => kit.addImageFit(p5, path.join(A31, "flower_yellow.png"), b3x + dx, by0 + dy, 0.62, 1.08));
  pFl.forEach(([dx, dy]) => kit.addImageFit(p5, path.join(A31, "flower_pink.png"), b3x + dx, by0 + dy, 0.52, 1.08));

  // Box 4: 4 red balls + 2 blue balls + 2 cubes (1 green, 1 purple) = 8
  const b4x = bx0 + 3 * (bw + bgap);
  kit.addImageFit(p5, path.join(A31, "ball_blue.png"), b4x + 0.12, by0 + 0.24, 0.56, 0.56);
  kit.addImageFit(p5, path.join(A31, "ball_red.png"), b4x + 0.78, by0 + 0.58, 0.56, 0.56);
  kit.addImageFit(p5, path.join(A31, "ball_red.png"), b4x + 0.12, by0 + 1.56, 0.56, 0.56);
  p5.addShape(pres.ShapeType.cube, { x: b4x + 0.78, y: by0 + 1.72, w: 0.54, h: 0.54, fill: { color: "16A34A" }, line: { color: "1E293B", width: 1.2 } });
  p5.addShape(pres.ShapeType.cube, { x: b4x + 0.14, y: by0 + 2.84, w: 0.54, h: 0.54, fill: { color: "9333EA" }, line: { color: "1E293B", width: 1.2 } });
  kit.addImageFit(p5, path.join(A31, "ball_red.png"), b4x + 0.78, by0 + 3.06, 0.56, 0.56);
  kit.addImageFit(p5, path.join(A31, "ball_red.png"), b4x + 0.14, by0 + 4.18, 0.56, 0.56);
  kit.addImageFit(p5, path.join(A31, "ball_blue.png"), b4x + 0.78, by0 + 4.38, 0.56, 0.56);

  // Count boxes under each container + comparison symbol boxes between them (generous 0.50" boxes!)
  const boxY = 7.94;
  for (let i = 0; i < 4; i++) {
    const cx = bx0 + i * (bw + bgap) + bw / 2;
    p5.addShape(pres.ShapeType.line, { x: cx, y: by0 + bh, w: 0, h: 0.44, line: { color: "38BDF8", width: 1.3 } });
    kit.addSignBox(p5, pres, L, cx - 0.28, boxY, 0.56, "");
    if (i < 3) {
      const mx = bx0 + (i + 1) * bw + i * bgap + bgap / 2;
      kit.addSignBox(p5, pres, L, mx - 0.24, boxY + 0.04, 0.48, "");
    }
  }

  p5.addNotes(
    "Page 5 - Homework #1 (original #7):\n" +
    "- Each box contains 8 objects total: Box 1 = 7 tomatoes + 1 pepper = 8; Box 2 = 3 green + 5 red pencils = 8; Box 3 = 4 yellow + 4 pink flowers = 8; Box 4 = 4 red balls + 2 blue balls + 2 cubes = 8.\n" +
    "- Result: 8 = 8 = 8 = 8."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #2 (orig #8), HW #3 (orig #9)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 1.14, g6.cw, 2,
    "Replace stars with + or - symbols. Check if your answers are correct using a number line:"
  );
  kit.addCard(p6, pres, L, tx, 1.70, cardW, 3.86);

  // 2 columns x 3 rows (fixed impossible source typo 6 * 4 = 4 -> 8 * 4 = 4)
  drawStarEq(p6, pres, L, tx + 0.72, 1.94, 6, 2, 8);
  drawStarEq(p6, pres, L, tx + 0.72, 2.58, 8, 4, 4);
  drawStarEq(p6, pres, L, tx + 0.72, 3.22, 5, 3, 8);

  drawStarEq(p6, pres, L, tx + 3.82, 1.94, 7, 1, 8);
  drawStarEq(p6, pres, L, tx + 3.82, 2.58, 8, 5, 3);
  drawStarEq(p6, pres, L, tx + 3.82, 3.22, 6, 3, 3);

  kit.addImageFit(p6, path.join(A31, "p8_nl_0_8.png"), tx + 0.74, 4.02, 5.12, 1.24);

  kit.addHLine(p6, pres, L, g6.cx, 5.84, g6.cw);

  tx = kit.addPrompt(p6, pres, L, g6.cx, 6.10, g6.cw, 3, "Continue the pattern:");
  kit.addCard(p6, pres, L, tx, 6.60, cardW, 2.60);
  kit.addImageFit(p6, path.join(A31, "p9_pattern_grid.png"), tx + 0.14, 6.84, cardW - 0.28, 2.12);

  p6.addNotes(
    "Page 6 - Homework #2-#3 (original #8-#9):\n" +
    "- HW #2 (corrected source typo 6 * 4 = 4 to 8 * 4 = 4): 6 + 2 = 8, 8 - 4 = 4, 5 + 3 = 8, 7 + 1 = 8, 8 - 5 = 3, 6 - 3 = 3.\n" +
    "- HW #3: Alternate 3x3 checker blocks (yellow diagonal on blue, then blue diagonal on yellow) separated by 1 blank column."
  );

  const suffix = isAdv ? "Advanced" : "Regular";
  const outPath = kit.outPathFor(levelKey, `RMT_BYOM_Kindergarten_Lesson31_Digit_and_Number_8_${suffix}.pptx`, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

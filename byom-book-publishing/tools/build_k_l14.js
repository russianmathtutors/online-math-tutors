/**
 * Builds Kindergarten Lesson 14: Angle. Number Line. (Regular + Advanced)
 * Source: Kindergarten_Lesson 14_Angle. Number line.pptx (12 problems, #1-#12)
 *   Classwork (Pages 1-3): #1-#8
 *   Homework  (Pages 4-6): Divider + HW #1-#4 (original #9-#12)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A14 = path.join(ASSETS, "l14");
const A12 = path.join(ASSETS, "l12");
const A11 = path.join(ASSETS, "l11");
const A10 = path.join(ASSETS, "l10");
const LESSON_NUM = 14;
const LESSON_TITLE = "Angle. Number Line";

function addDotPt(slide, pres, L, x, y, lbl, dx = 0.08, dy = -0.18) {
  slide.addShape(pres.ShapeType.ellipse, {
    x: x - 0.055, y: y - 0.055, w: 0.11, h: 0.11,
    fill: { color: "1E293B" }, line: { type: "none" },
  });
  slide.addText(String(lbl), {
    x: x + dx, y: y + dy, w: 0.24, h: 0.24,
    fontFace: kit.HEAD_FONT, fontSize: 11.5, bold: true, color: L.heading,
    margin: 0, isTextBox: true,
  });
}

function addNumberLineBase(slide, pres, L, x0, yLine, dx, highlightN) {
  slide.addShape(pres.ShapeType.line, {
    x: x0, y: yLine, w: 7 * dx + 0.26, h: 0,
    line: { color: "1E293B", width: 1.25 },
  });
  for (let n = 0; n <= 7; n++) {
    const tx = x0 + n * dx;
    slide.addShape(pres.ShapeType.line, {
      x: tx, y: yLine - 0.07, w: 0, h: 0.14,
      line: { color: "1E293B", width: 1.15 },
    });
    slide.addText(String(n), {
      x: tx - 0.14, y: yLine + 0.10, w: 0.28, h: 0.24,
      fontFace: kit.HEAD_FONT, fontSize: 10.5, bold: true, color: L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  }
  const hx = x0 + highlightN * dx;
  slide.addShape(pres.ShapeType.ellipse, {
    x: hx - 0.055, y: yLine - 0.055, w: 0.11, h: 0.11,
    fill: { color: "B91C1C" }, line: { type: "none" },
  });
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 14: Angle and Number Line`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 14`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2, #3
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 Try to find right, acute, and obtuse angles:
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Try to find right, acute, and obtuse angles:"
  );
  kit.addCard(p1, pres, L, tx, 2.34, g1.rightEdge - tx, 1.92);
  kit.addImageFit(p1, path.join(A14, "p1_angles_lineart.png"), tx + 0.16, 2.46, g1.rightEdge - tx - 0.32, 1.68);

  kit.addHLine(p1, pres, L, g1.cx, 4.44, g1.cw);

  // #2 Fill in the empty boxes and complete the pictures to make the tasks correct.
  tx = kit.addPrompt(p1, pres, L, g1.cx, 4.60, g1.cw, 2,
    "Fill in the empty boxes and complete the pictures to make the tasks correct."
  );
  kit.addCard(p1, pres, L, tx, 5.06, g1.rightEdge - tx, 2.24);
  const c2W = (g1.rightEdge - tx - 0.40) / 3;
  const cols2 = [
    { img: path.join(A10, "p6_2_cherries.png"), leftN: "2" },
    { img: path.join(A14, "p2_twig_leaf.png"),  leftN: "1" },
    { img: path.join(A14, "p2_three_flowers.png"), leftN: "3" },
  ];
  cols2.forEach((item, idx) => {
    const cx0 = tx + 0.14 + idx * (c2W + 0.06);
    kit.addImageFit(p1, item.img, cx0 + 0.12, 5.18, c2W - 0.24, 1.32);
    const ey = 6.66;
    const ex0 = cx0 + 0.18;
    p1.addText(`${item.leftN}  +`, { x: ex0, y: ey, w: 0.56, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 15.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p1, pres, L, ex0 + 0.64, ey, 0.44, "");
    p1.addText("=  4", { x: ex0 + 1.14, y: ey, w: 0.54, h: 0.44, fontFace: kit.HEAD_FONT, fontSize: 15.5, bold: true, color: L.heading, align: "left", valign: "middle", margin: 0, isTextBox: true });
  });

  kit.addHLine(p1, pres, L, g1.cx, 7.46, g1.cw);

  // #3 Draw a shape by connecting the points in order. Which shape is not a rectangle?
  tx = kit.addPrompt(p1, pres, L, g1.cx, 7.62, g1.cw, 3,
    "Draw a shape by connecting the points in order. Which shape is not a rectangle?",
    { isChallenge: isAdv }
  );
  kit.addCard(p1, pres, L, tx, 8.08, g1.rightEdge - tx, 2.04);

  // Shape 1 (left): Dashed rectangle 1-2-3-4
  const rx1 = tx + 0.36, ry1 = 8.46, rw1 = 1.46, rh1 = 1.12;
  p1.addShape(pres.ShapeType.rect, {
    x: rx1, y: ry1, w: rw1, h: rh1,
    fill: { type: "none" }, line: { color: "475569", width: 1.0, dashType: "dash" },
  });
  addDotPt(p1, pres, L, rx1, ry1, "1", -0.22, -0.14);
  addDotPt(p1, pres, L, rx1 + rw1, ry1, "2", 0.08, -0.14);
  addDotPt(p1, pres, L, rx1 + rw1, ry1 + rh1, "3", 0.08, -0.06);
  addDotPt(p1, pres, L, rx1, ry1 + rh1, "4", -0.22, -0.06);

  // Dividers
  p1.addShape(pres.ShapeType.line, { x: tx + 2.22, y: 8.26, w: 0, h: 1.66, line: { color: L.hairline, width: 0.9 } });
  p1.addShape(pres.ShapeType.line, { x: tx + 4.44, y: 8.26, w: 0, h: 1.66, line: { color: L.hairline, width: 0.9 } });

  // Shape 2 (middle): Rotated square (a rectangle!) 1(top), 2(right), 3(bottom), 4(left)
  const mx2 = tx + 3.33, my2 = 9.08, rad2 = 0.72;
  addDotPt(p1, pres, L, mx2, my2 - rad2, "1", -0.22, -0.16);
  addDotPt(p1, pres, L, mx2 + rad2, my2, "2", 0.10, -0.14);
  addDotPt(p1, pres, L, mx2, my2 + rad2, "3", 0.10, -0.06);
  addDotPt(p1, pres, L, mx2 - rad2, my2, "4", -0.24, -0.12);

  // Shape 3 (right): Non-rectangle kite/quadrilateral 1(right), 2(upper-mid), 3(left), 4(lower-mid)
  const sx3 = tx + 4.78;
  addDotPt(p1, pres, L, sx3 + 1.44, 9.00, "1", 0.10, -0.12);
  addDotPt(p1, pres, L, sx3 + 0.96, 8.46, "2", 0.08, -0.18);
  addDotPt(p1, pres, L, sx3 + 0.14, 9.08, "3", -0.24, -0.12);
  addDotPt(p1, pres, L, sx3 + 1.18, 9.66, "4", 0.10, -0.08);

  p1.addNotes(
    "Lesson 14 Objectives: Recognize right, acute, and obtuse angles in polygons and everyday objects; introduce the number line and addition/subtraction jumps (+1 / -1); connect part-whole equations to 4.\n\n" +
    "#1 Answer key: House has right angles (walls & window), acute angles (eaves), and an obtuse angle (roof peak). Knife has a sharp acute tip. Fan shows acute pleats, a right angle, and an obtuse spread.\n" +
    "#2 Answer key: 2 + 2 = 4 (draw 2 more cherries); 1 + 3 = 4 (draw 3 more leaves on the twig); 3 + 1 = 4 (draw 1 more flower).\n" +
    "#3 Answer key: Shape 1 is a rectangle; Shape 2 is a rotated square (which IS also a rectangle with 4 right angles); Shape 3 is NOT a rectangle (no right angles)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #4, #5
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // #4 Where is which angle?
  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 4, "Where is which angle?");
  kit.addCard(p2, pres, L, tx, 1.44, g2.rightEdge - tx, 2.24);
  const w4 = (g2.rightEdge - tx - 0.56) / 4;
  kit.addImageFit(p2, path.join(A11, "p7_carrot.png"),    tx + 0.12, 1.62, w4, 1.88);
  kit.addImageFit(p2, path.join(A14, "p4_sled_hill.png"), tx + 0.22 + w4, 1.56, w4 + 0.26, 2.00);
  kit.addImageFit(p2, path.join(A14, "p4_frame.png"),     tx + 0.54 + 2 * w4, 1.66, w4 - 0.08, 1.80);
  kit.addImageFit(p2, path.join(A14, "p4_lamp.png"),      tx + 0.54 + 3 * w4, 1.60, w4 - 0.12, 1.92);

  kit.addHLine(p2, pres, L, g2.cx, 3.92, g2.cw);

  // #5 Fill in the boxes with the shapes and numbers to match the whole with the parts.
  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.10, g2.cw, 5,
    "Fill in the boxes with the shapes and numbers to match the whole with the parts.",
    { h: 0.44, fontSize: 11.2 }
  );
  kit.addCard(p2, pres, L, tx, 4.64, g2.rightEdge - tx, 5.42);

  const bh5 = 0.84;
  const rx5 = tx + 0.14;
  const drawShapeBox = (bx, by, bw, items, dashed = false) => {
    kit.addCard(p2, pres, L, bx, by, bw, bh5, { border: "94A3B8", dash: dashed });
    if (!items || items.length === 0) return;
    const sz = 0.34;
    const gap = 0.07;
    const totW = items.length * sz + (items.length - 1) * gap;
    const sx = bx + (bw - totW) / 2;
    const sy = by + (bh5 - sz) / 2;
    items.forEach((it, i) => {
      kit.drawGeo(p2, pres, it.k, sx + i * (sz + gap), sy, sz, sz, it.c);
    });
  };
  const T_RED = { k: "triangle", c: "C00000" };
  const S_YEL = { k: "square",   c: "FFC000" };
  const rows5 = [
    { y: 4.90, lw: 0.96, mw: 1.44, rw: 1.24, op: "+", L: [T_RED], M: [S_YEL, S_YEL, S_YEL], R: [], n1: "1", n2: "3", n3: "", dL: false, dM: false, dR: true },
    { y: 6.08, lw: 1.24, mw: 1.16, rw: 1.24, op: "+", L: [],      M: [],                    R: [], n1: "3", n2: "",  n3: "", dL: true,  dM: true,  dR: true },
    { y: 7.56, lw: 1.66, mw: 0.94, rw: 1.04, op: "−", L: [S_YEL, S_YEL, S_YEL, T_RED], M: [T_RED], R: [], n1: "4", n2: "1", n3: "", dL: false, dM: false, dR: true },
    { y: 8.74, lw: 1.66, mw: 0.94, rw: 1.04, op: "−", L: [],      M: [],                    R: [], n1: "4", n2: "",  n3: "", dL: true,  dM: true,  dR: true },
  ];
  for (const r of rows5) {
    let cur = rx5;
    drawShapeBox(cur, r.y, r.lw, r.L, r.dL); cur += r.lw;
    p2.addText(r.op, { x: cur, y: r.y, w: 0.24, h: bh5, fontFace: kit.BODY_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true }); cur += 0.24;
    drawShapeBox(cur, r.y, r.mw, r.M, r.dM); cur += r.mw;
    p2.addText("=",  { x: cur, y: r.y, w: 0.24, h: bh5, fontFace: kit.BODY_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true }); cur += 0.24;
    drawShapeBox(cur, r.y, r.rw, r.R, r.dR);

    const nx = tx + 4.50;
    const ny = r.y + (bh5 - 0.46) / 2;
    kit.addSignBox(p2, pres, L, nx, ny, 0.46, r.n1);
    p2.addText(r.op, { x: nx + 0.46, y: ny, w: 0.24, h: 0.46, fontFace: kit.BODY_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p2, pres, L, nx + 0.70, ny, 0.46, r.n2);
    p2.addText("=",  { x: nx + 1.16, y: ny, w: 0.24, h: 0.46, fontFace: kit.BODY_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p2, pres, L, nx + 1.40, ny, 0.46, r.n3);
  }

  p2.addNotes(
    "#4 Answer key: Carrot tip = acute angle; snowy sled hill peak = obtuse angle; picture frame corners = right angles; lamp shade = acute bottom corners and obtuse top corners (base/stand forms right angle).\n" +
    "#5 Answer key: Row 1: 1 + 3 = 4 (draw 1 red triangle + 3 yellow squares); Row 2: 3 + 1 = 4 (3 yellow squares + 1 red triangle = all 4); Row 3: 4 - 1 = 3 (draw 3 yellow squares); Row 4: 4 - 3 = 1 (all 4 minus 3 yellow squares = 1 red triangle)."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #6, #7, #8
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  // #6 Polygons angles dots
  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.96, g3.cw, 6,
    "What do all polygons have in common? Mark the vertices of the acute angles with green dots, the vertices of the right angles with red dots, and the vertices of the obtuse angles with yellow dots.",
    { h: 0.64, fontSize: 10.8, isChallenge: isAdv }
  );
  kit.addCard(p3, pres, L, tx, 1.66, g3.rightEdge - tx, 2.02);
  kit.addImageFit(p3, path.join(A14, "p6_four_quads.png"), tx + 0.14, 1.76, g3.rightEdge - tx - 0.28, 1.82);

  kit.addHLine(p3, pres, L, g3.cx, 3.86, g3.cw);

  // #7 Continue the pattern: (Exact 3 x 20 grid with alternating 2x2 X-bowtie triangles from L14_hi/Slide5.PNG)
  tx = kit.addPrompt(p3, pres, L, g3.cx, 4.02, g3.cw, 7, "Continue the pattern:");
  kit.addCard(p3, pres, L, tx, 4.46, g3.rightEdge - tx, 1.72);
  const gx7 = tx + 0.14;
  const gy7 = 4.78;
  const cols7 = 20;
  const cw7 = 6.32 / cols7; // 0.316"
  const ch7 = cw7; // Exact square cells!
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < cols7; c++) {
      p3.addShape(pres.ShapeType.rect, {
        x: gx7 + c * cw7, y: gy7 + r * ch7, w: cw7, h: ch7,
        fill: { color: "FFFFFF" }, line: { color: "1F2937", width: 0.72 },
      });
    }
  }
  const RED7 = "D94B43";
  const YEL7 = "FCD34D";
  // 3 colored 2x2 blocks (cols 0-1, 2-3, 4-5) + 3 dashed X guide blocks (cols 6-7, 8-9, 10-11)
  for (let b = 0; b < 6; b++) {
    const bx = gx7 + b * 2 * cw7;
    const by = gy7 + ch7;
    const bw = 2 * cw7;
    const bh = 2 * ch7;
    if (b < 3) {
      const tbCol = b % 2 === 0 ? RED7 : YEL7;
      const lrCol = b % 2 === 0 ? YEL7 : RED7;
      // Fill whole 2x2 block with lrCol, then draw top & bottom triangles in tbCol!
      p3.addShape(pres.ShapeType.rect, {
        x: bx, y: by, w: bw, h: bh,
        fill: { color: lrCol }, line: { color: "1F2937", width: 0.8 },
      });
      // Top inverted triangle (apex at center)
      p3.addShape(pres.ShapeType.triangle, {
        x: bx, y: by, w: bw, h: ch7, flipV: true,
        fill: { color: tbCol }, line: { color: "1F2937", width: 1.0 },
      });
      // Bottom upward triangle (apex at center)
      p3.addShape(pres.ShapeType.triangle, {
        x: bx, y: by + ch7, w: bw, h: ch7,
        fill: { color: tbCol }, line: { color: "1F2937", width: 1.0 },
      });
      // Subtle center vertical/horizontal grid hairline
      p3.addShape(pres.ShapeType.line, { x: bx + cw7, y: by, w: 0, h: bh, line: { color: "1F2937", width: 0.55 } });
      p3.addShape(pres.ShapeType.line, { x: bx, y: by + ch7, w: bw, h: 0, line: { color: "1F2937", width: 0.55 } });
    } else {
      // Dashed X diagonals across the 2x2 block
      p3.addShape(pres.ShapeType.line, { x: bx, y: by, w: bw, h: bh, line: { color: "1E293B", width: 1.35, dashType: "dash" } });
      p3.addShape(pres.ShapeType.line, { x: bx, y: by, w: bw, h: bh, flipV: true, line: { color: "1E293B", width: 1.35, dashType: "dash" } });
    }
  }

  kit.addHLine(p3, pres, L, g3.cx, 6.40, g3.cw);

  // #8 Caterpillar on number lines (+1 from 2; -1 from 3) - exact 1-unit caterpillar spanning [2..3]!
  tx = kit.addPrompt(p3, pres, L, g3.cx, 6.56, g3.cw, 8,
    "From which point did the caterpillar start its journey? By how many units and in which direction did it move?",
    { h: 0.46, fontSize: 11.1 }
  );
  kit.addCard(p3, pres, L, tx, 7.12, g3.rightEdge - tx, 3.00);
  const dx8 = 0.36;
  const catW = dx8 * 1.12;
  const catH = catW * (141 / 199);
  // Left number line: start at red dot 2, caterpillar spans strictly [2..3] facing RIGHT -> 2 + 1 = [ ]
  const lx8 = tx + 0.18, ly8 = 8.42;
  p3.addText("+ 1", { x: lx8 + 2.5 * dx8 - 0.36, y: 7.46, w: 0.72, h: 0.30, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: "B91C1C", align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addImageFit(p3, path.join(A14, "p8_caterpillar_right.png"), lx8 + 2.5 * dx8 - catW / 2, ly8 - catH - 0.08, catW, catH);
  addNumberLineBase(p3, pres, L, lx8, ly8, dx8, 2);
  p3.addText("2  +  1  =", { x: lx8 + 0.34, y: 9.26, w: 1.24, h: 0.46, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p3, pres, L, lx8 + 1.66, 9.26, 0.46, "");

  // Right number line: start at red dot 3, caterpillar spans strictly [2..3] facing LEFT -> 3 - 1 = [ ]
  const rx8 = tx + 3.46;
  p3.addText("− 1", { x: rx8 + 2.5 * dx8 - 0.36, y: 7.46, w: 0.72, h: 0.30, fontFace: kit.HEAD_FONT, fontSize: 13.5, bold: true, color: "B91C1C", align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addImageFit(p3, path.join(A12, "p4_caterpillar.png"), rx8 + 2.5 * dx8 - catW / 2, ly8 - catH - 0.08, catW, catH);
  addNumberLineBase(p3, pres, L, rx8, ly8, dx8, 3);
  p3.addText("3  −  1  =", { x: rx8 + 0.34, y: 9.26, w: 1.24, h: 0.46, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p3, pres, L, rx8 + 1.66, 9.26, 0.46, "");

  p3.addNotes(
    "#6 Answer key: All 4 shapes are QUADRILATERALS (4 sides, 4 vertices). Shape 1: 1 acute (green, top-right), 1 right (red, bottom-right), 2 obtuse (yellow, left side). Shape 2 (square) & Shape 3 (tilted rectangle): all 4 vertices RED (right angles). Shape 4 (rhombus): 2 acute (green, left & right) and 2 obtuse (yellow, top & bottom).\n" +
    "#7 Answer key: Continue alternating the 2x2 red/yellow triangle pinwheel tiles (red top/bottom + yellow sides, then yellow top/bottom + red sides).\n" +
    "#8 Answer key: Left: started at 2, moved 1 unit RIGHT (+1), lands on 3 (2 + 1 = 3). Right: started at 3, moved 1 unit LEFT (-1), lands on 2 (3 - 1 = 2)."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1-#3 (original #9-#11)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  // HW #1 (orig #9): Which house does not belong?
  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1, "Which house does not belong?");
  kit.addCard(p5, pres, L, tx, 1.44, g5.rightEdge - tx, 1.98);
  kit.addImageFit(p5, path.join(A14, "p9_four_houses.png"), tx + 0.14, 1.54, g5.rightEdge - tx - 0.28, 1.78);

  kit.addHLine(p5, pres, L, g5.cx, 3.64, g5.cw);

  // HW #2 (orig #10): Solve the problem: (number lines 3+1 and 4-1)
  tx = kit.addPrompt(p5, pres, L, g5.cx, 3.82, g5.cw, 2, "Solve the problem:");
  kit.addCard(p5, pres, L, tx, 4.28, g5.rightEdge - tx, 2.24);
  kit.addImageFit(p5, path.join(A14, "p10_numline_plus.png"),  tx + 0.14, 4.44, 3.06, 1.18);
  kit.addImageFit(p5, path.join(A14, "p10_numline_minus.png"), tx + 3.40, 4.44, 3.06, 1.18);
  p5.addText("3  +  1  =", { x: tx + 0.56, y: 5.84, w: 1.24, h: 0.46, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p5, pres, L, tx + 1.88, 5.84, 0.46, "");
  p5.addText("4  −  1  =", { x: tx + 3.82, y: 5.84, w: 1.24, h: 0.46, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p5, pres, L, tx + 5.14, 5.84, 0.46, "");

  kit.addHLine(p5, pres, L, g5.cx, 6.74, g5.cw);

  // HW #3 (orig #11): What symbols should be written instead of the stars?
  tx = kit.addPrompt(p5, pres, L, g5.cx, 6.92, g5.cw, 3,
    "What symbols should be written instead of the stars? How to find the whole? How to find the part?",
    { h: 0.46, fontSize: 11.1, isChallenge: isAdv }
  );
  kit.addCard(p5, pres, L, tx, 7.46, g5.rightEdge - tx, 2.58);
  const pPine = path.join(A14, "p11_pineapple.png");
  const pAppl = path.join(A14, "p11_apple_green.png");
  const pButt = path.join(A11, "p2_butterfly_pink.png");
  const pLeaf = path.join(A14, "p11_leaf_green.png");

  const drawImgRow = (bx, by, bw, bh, list) => {
    kit.addCard(p5, pres, L, bx, by, bw, bh, { border: "94A3B8" });
    const sw = (bw - 0.14) / list.length;
    list.forEach((fp, i) => kit.addImageFit(p5, fp, bx + 0.07 + i * sw, by + 0.08, sw - 0.03, bh - 0.16));
  };

  // Row 1: [2 pineapples] ★ [3 green apples] = [2 pineapples, 3 green apples]
  const y11a = 7.72, h11 = 0.88;
  drawImgRow(tx + 0.16, y11a, 1.32, h11, [pPine, pPine]);
  kit.drawGeo(p5, pres, "star", tx + 1.62, y11a + 0.22, 0.44, 0.44, "FFC000");
  drawImgRow(tx + 2.20, y11a, 1.66, h11, [pAppl, pAppl, pAppl]);
  p5.addText("=", { x: tx + 3.86, y: y11a, w: 0.30, h: h11, fontFace: kit.BODY_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawImgRow(tx + 4.16, y11a, 2.28, h11, [pPine, pPine, pAppl, pAppl, pAppl]);

  // Row 2: [3 butterflies, 4 leaves] ★ [3 butterflies] = [4 leaves]
  const y11b = 8.88;
  drawImgRow(tx + 0.16, y11b, 2.66, h11, [pButt, pButt, pButt, pLeaf, pLeaf, pLeaf, pLeaf]);
  kit.drawGeo(p5, pres, "star", tx + 2.94, y11b + 0.22, 0.44, 0.44, "FFC000");
  drawImgRow(tx + 3.50, y11b, 1.24, h11, [pButt, pButt, pButt]);
  p5.addText("=", { x: tx + 4.74, y: y11b, w: 0.30, h: h11, fontFace: kit.BODY_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawImgRow(tx + 5.04, y11b, 1.40, h11, [pLeaf, pLeaf, pLeaf, pLeaf]);

  p5.addNotes(
    "HW #1 (orig #9) Answer key: Any house can be justified! House 1 has scalloped shingles; House 2 has 1 wide window instead of 2; House 3 has a pointed triangular roof; House 4 has a chimney with smoke.\n" +
    "HW #2 (orig #10) Answer key: 3 + 1 = 4 (jump 1 right from 3); 4 - 1 = 3 (jump 1 left from 4).\n" +
    "HW #3 (orig #11) Answer key: Top star = '+' (to find the WHOLE, add the parts: 2 + 3 = 5). Bottom star = '-' (to find a PART, subtract the other part from the whole: 7 - 3 = 4)."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #4 (original #12, big roomy street scene!)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 4,
    "Which cars are going to the right? Which cars are going to the left? Circle the pedestrians who are walking to the right with a red pencil and circle the pedestrians who are moving to the left with a blue pencil.",
    { h: 0.68, fontSize: 11.2 }
  );
  kit.addCard(p6, pres, L, tx, 1.78, g6.rightEdge - tx, 4.90);
  kit.addImageFit(p6, path.join(A14, "p12_street_scene.png"), tx + 0.14, 1.92, g6.rightEdge - tx - 0.28, 4.62);

  // Clean count-summary boxes below the street scene so kids can record their counts!
  const sumY = 7.04;
  kit.addCard(p6, pres, L, tx, sumY, g6.rightEdge - tx, 1.94, { fill: L.zoneBg });
  p6.addText("Count and write your answers:", {
    x: tx + 0.22, y: sumY + 0.16, w: 5.0, h: 0.30,
    fontFace: kit.HEAD_FONT, fontSize: 11, bold: true, color: L.heading, margin: 0, isTextBox: true,
  });
  const rowsSum = [
    ["Vehicles going right:", tx + 0.22, sumY + 0.62],
    ["Vehicles going left:",  tx + 3.44, sumY + 0.62],
    ["Pedestrians going right (red):",  tx + 0.22, sumY + 1.24],
    ["Pedestrians going left (blue):",  tx + 3.44, sumY + 1.24],
  ];
  for (const [lbl, lx, ly] of rowsSum) {
    p6.addText(lbl, { x: lx, y: ly, w: 2.30, h: 0.46, fontFace: kit.BODY_FONT, fontSize: 10.5, bold: true, color: L.ink, valign: "middle", margin: 0, isTextBox: true });
    kit.addSignBox(p6, pres, L, lx + 2.38, ly, 0.46, "");
  }

  p6.addNotes(
    "HW #4 (orig #12) Answer key:\n" +
    "- Vehicles going RIGHT (4): yellow van (top-left), blue hatchback (bottom-left), red sports car (bottom-center), green minivan (bottom-right).\n" +
    "- Vehicles going LEFT (2): blue cargo truck (top-center), yellow sedan (top-right).\n" +
    "- Pedestrians walking RIGHT - circle in RED (3 groups / 4 people): boy in red cap, mother holding child's hand, girl on roller skates.\n" +
    "- Pedestrians moving LEFT - circle in BLUE (2): man in brown coat & hat, woman walking brown dog."
  );

  const outFile = kit.outPathFor(
    levelKey,
    `RMT_BYOM_Kindergarten_Lesson14_Angle_and_Number_Line_${kit.LEVELS[levelKey].levelTitle}.pptx`,
    "Lessons 11-20"
  );
  await kit.saveClean(pres, outFile);
  console.log("Saved:", outFile);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

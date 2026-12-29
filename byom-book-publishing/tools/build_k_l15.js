/**
 * Builds Kindergarten Lesson 15: Digit and Number 5. In Front and Behind. (Regular + Advanced)
 * Source: Kindergarten_Lesson 15_Digit and number 5. In front and behind.pptx (12 problems, #1-#12)
 *   Classwork (Pages 1-3): #1-#8
 *   Homework  (Pages 4-6): Divider + HW #1-#4 (original #9-#12)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A15 = path.join(ASSETS, "l15");
const A14 = path.join(ASSETS, "l14");
const A13 = path.join(ASSETS, "l13");
const A12 = path.join(ASSETS, "l12");
const A11 = path.join(ASSETS, "l11");
const A10 = path.join(ASSETS, "l10");
const LESSON_NUM = 15;
const LESSON_TITLE = "Digit and Number 5. In Front and Behind";

function addDomino(slide, pres, x, y, w, h, leftDots, rightDots) {
  slide.addShape(pres.ShapeType.rect, {
    x, y, w, h, fill: { color: "E5F0DC" }, line: { color: "1E293B", width: 0.95 },
  });
  slide.addShape(pres.ShapeType.line, {
    x: x + w / 2, y, w: 0, h, line: { color: "1E293B", width: 0.95 },
  });
  const coords = {
    0: [],
    1: [[0.5, 0.5]],
    2: [[0.26, 0.74], [0.74, 0.26]],
    3: [[0.24, 0.76], [0.50, 0.50], [0.76, 0.24]],
    4: [[0.26, 0.26], [0.74, 0.26], [0.26, 0.74], [0.74, 0.74]],
    5: [[0.24, 0.24], [0.76, 0.24], [0.50, 0.50], [0.24, 0.76], [0.76, 0.76]],
  };
  const dSz = Math.min(w / 2, h) * 0.20;
  const drawHalf = (hx, dots) => {
    for (const [rx, ry] of (coords[dots] || [])) {
      slide.addShape(pres.ShapeType.ellipse, {
        x: hx + rx * (w / 2) - dSz / 2, y: y + ry * h - dSz / 2, w: dSz, h: dSz,
        fill: { color: "1E293B" }, line: { type: "none" },
      });
    }
  };
  drawHalf(x, leftDots);
  drawHalf(x + w / 2, rightDots);
}

function addToken(slide, pres, L, cx, cy, r, num, highlight = false) {
  slide.addShape(pres.ShapeType.ellipse, {
    x: cx - r, y: cy - r, w: r * 2, h: r * 2,
    fill: { color: highlight ? "FDE2C8" : "FCE8D5" },
    line: { color: highlight ? "DC2626" : "D9A074", width: highlight ? 1.4 : 1.0 },
  });
  slide.addText(String(num), {
    x: cx - r, y: cy - r - 0.01, w: r * 2, h: r * 2,
    fontFace: kit.HEAD_FONT, fontSize: 13, bold: true,
    color: highlight ? "B91C1C" : L.heading,
    align: "center", valign: "middle", margin: 0, isTextBox: true,
  });
}

function addDotPt(slide, pres, L, x, y, lbl, dx = 0.08, dy = -0.18) {
  slide.addShape(pres.ShapeType.ellipse, {
    x: x - 0.055, y: y - 0.055, w: 0.11, h: 0.11,
    fill: { color: "B91C1C" }, line: { type: "none" },
  });
  slide.addText(String(lbl), {
    x: x + dx, y: y + dy, w: 0.24, h: 0.24,
    fontFace: kit.HEAD_FONT, fontSize: 11.5, bold: true, color: L.heading,
    margin: 0, isTextBox: true,
  });
}

function addEqRow(slide, pres, L, x, y, a, op, b, sz = 0.42) {
  const fs = sz < 0.40 ? 13.5 : 15;
  const drawSlot = (sx, val) => {
    if (val) {
      slide.addText(val, { x: sx, y, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: fs, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    } else {
      kit.addSignBox(slide, pres, L, sx, y, sz, "");
    }
  };
  drawSlot(x, a);
  slide.addText(op, { x: x + sz, y, w: 0.24, h: sz, fontFace: kit.BODY_FONT, fontSize: fs, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  drawSlot(x + sz + 0.24, b);
  slide.addText("=", { x: x + 2 * sz + 0.24, y, w: 0.24, h: sz, fontFace: kit.BODY_FONT, fontSize: fs, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(slide, pres, L, x + 2 * sz + 0.48, y, sz, "");
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 15: Digit and Number 5`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 15`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2, #3
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 Number 5 intro
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Which is the fifth day of the week? Which is the fifth month of the year? What do you like about that month?",
    { h: 0.44, fontSize: 11.2 }
  );
  kit.addCard(p1, pres, L, tx, 2.38, g1.rightEdge - tx, 1.72, { border: "38BDF8", borderW: 1.0 });
  addDomino(p1, pres, tx + 0.16, 2.49, 1.10, 0.44, 5, 0);
  addDomino(p1, pres, tx + 0.16, 3.01, 1.10, 0.44, 4, 1);
  addDomino(p1, pres, tx + 0.16, 3.53, 1.10, 0.44, 3, 2);
  kit.addImageFit(p1, path.join(A15, "die_5.png"), tx + 1.44, 2.66, 1.04, 1.04);
  addToken(p1, pres, L, tx + 2.84, 3.74, 0.22, 1, false);
  addToken(p1, pres, L, tx + 3.60, 3.48, 0.22, 2, false);
  addToken(p1, pres, L, tx + 4.36, 3.22, 0.22, 3, false);
  addToken(p1, pres, L, tx + 5.12, 2.96, 0.22, 4, false);
  addToken(p1, pres, L, tx + 5.88, 2.70, 0.22, 5, true);

  kit.addHLine(p1, pres, L, g1.cx, 4.26, g1.cw);

  // #2 Cross out the unnecessary numbers: (4 cards with 1..5 strip)
  tx = kit.addPrompt(p1, pres, L, g1.cx, 4.42, g1.cw, 2, "Cross out the unnecessary numbers:");
  const c2W = 1.54, c2H = 2.08, c2Gap = 0.15, c2Y = 4.86, stripH = 0.40;
  for (let i = 0; i < 4; i++) {
    const bx = tx + i * (c2W + c2Gap);
    p1.addShape(pres.ShapeType.rect, {
      x: bx, y: c2Y, w: c2W, h: c2H - stripH,
      fill: { color: "FFFFFF" }, line: { color: "64748B", width: 0.9 },
    });
    const cw = c2W / 5;
    for (let k = 1; k <= 5; k++) {
      const cx0 = bx + (k - 1) * cw;
      const cy0 = c2Y + c2H - stripH;
      p1.addShape(pres.ShapeType.rect, {
        x: cx0, y: cy0, w: cw, h: stripH,
        fill: { color: "FFFFFF" }, line: { color: "64748B", width: 0.85 },
      });
      p1.addText(String(k), {
        x: cx0, y: cy0, w: cw, h: stripH,
        fontFace: kit.HEAD_FONT, fontSize: 11.5, bold: true, color: L.heading,
        align: "center", valign: "middle", margin: 0, isTextBox: true,
      });
      if (i === 0 && k !== 4) {
        p1.addShape(pres.ShapeType.line, { x: cx0 + 0.05, y: cy0 + 0.07, w: cw - 0.10, h: stripH - 0.14, line: { color: "B91C1C", width: 1.4 } });
        p1.addShape(pres.ShapeType.line, { x: cx0 + 0.05, y: cy0 + 0.07, w: cw - 0.10, h: stripH - 0.14, flipV: true, line: { color: "B91C1C", width: 1.4 } });
      }
    }
  }
  // Card 1: 4 green apples
  kit.addImageFit(p1, path.join(ASSETS, "l5", "p3_green_apples4.png"), tx + 0.12, c2Y + 0.10, c2W - 0.24, c2H - stripH - 0.20);
  // Card 2: 5 toys (drum, rocking horse, stacking rings, duck, toy sailboat)
  const b2x = tx + (c2W + c2Gap);
  kit.addImageFit(p1, path.join(A12, "p8_drum.png"),      b2x + 0.08, c2Y + 0.08, 0.62, 0.56);
  kit.addImageFit(p1, path.join(A11, "p7_horse.png"),     b2x + 0.78, c2Y + 0.08, 0.68, 0.56);
  kit.addImageFit(p1, path.join(A15, "p2_rings.png"),     b2x + 0.06, c2Y + 0.72, 0.52, 0.84);
  kit.addImageFit(p1, path.join(A11, "p7_duck.png"),      b2x + 0.56, c2Y + 0.64, 0.44, 0.46);
  kit.addImageFit(p1, path.join(A15, "p2_sailboat.png"),  b2x + 0.82, c2Y + 0.94, 0.66, 0.64);
  // Card 3: 2 vases
  const b3x = tx + 2 * (c2W + c2Gap);
  kit.addImageFit(p1, path.join(A10, "p6_1_vase.png"), b3x + 0.10, c2Y + 0.12, 0.66, 0.96);
  kit.addImageFit(p1, path.join(A10, "p6_1_vase.png"), b3x + 0.72, c2Y + 0.48, 0.72, 1.06);
  // Card 4: 3 ice cream cones
  const b4x = tx + 3 * (c2W + c2Gap);
  kit.addImageFit(p1, path.join(A15, "p2_ice_pink.png"), b4x + 0.06, c2Y + 0.14, 0.48, 0.96);
  kit.addImageFit(p1, path.join(A15, "p2_ice_choc.png"), b4x + 0.52, c2Y + 0.54, 0.48, 1.02);
  kit.addImageFit(p1, path.join(A15, "p2_ice_van.png"),  b4x + 1.00, c2Y + 0.14, 0.48, 0.96);

  kit.addHLine(p1, pres, L, g1.cx, 7.12, g1.cw);

  // #3 Draw a pentagon by connecting the points in order.
  tx = kit.addPrompt(p1, pres, L, g1.cx, 7.28, g1.cw, 3,
    "Draw a pentagon by connecting the points in order."
  );
  kit.addCard(p1, pres, L, tx, 7.72, g1.rightEdge - tx, 2.38);
  p1.addShape(pres.ShapeType.line, { x: tx + 3.30, y: 7.90, w: 0, h: 2.02, line: { color: L.hairline, width: 0.9, dashType: "dash" } });
  // Left regular pentagon dots 1..5
  const lx3 = tx + 1.62, ly3 = 8.94, r3 = 0.88;
  const angs = [-90, -18, 54, 126, 198];
  const offL = [[0.10, -0.18], [0.12, -0.14], [0.12, -0.06], [-0.24, -0.06], [-0.24, -0.14]];
  angs.forEach((a, i) => {
    const px = lx3 + Math.cos(a * Math.PI / 180) * r3;
    const py = ly3 + Math.sin(a * Math.PI / 180) * r3;
    addDotPt(p1, pres, L, px, py, i + 1, offL[i][0], offL[i][1]);
  });
  // Right wide irregular pentagon dots 1..5 (matching L15_hi/Slide3.PNG!)
  const rx3 = tx + 3.74;
  addDotPt(p1, pres, L, rx3 + 0.54, 8.12, "1", -0.24, -0.12);
  addDotPt(p1, pres, L, rx3 + 1.48, 8.16, "2",  0.10, -0.16);
  addDotPt(p1, pres, L, rx3 + 2.28, 8.94, "3",  0.12, -0.10);
  addDotPt(p1, pres, L, rx3 + 1.56, 9.72, "4",  0.10, -0.06);
  addDotPt(p1, pres, L, rx3 + 0.50, 9.74, "5", -0.24, -0.08);

  p1.addNotes(
    "Lesson 15 Objectives: Form an understanding of the number and digit 5, count up to 5, trace and write digit 5, draw pentagons, and practice spatial concepts 'in front of' and 'behind'.\n\n" +
    "#1 Answer key: Friday is the 5th day of the week (or Thursday if starting on Sunday). May is the 5th month of the year.\n" +
    "#2 Answer key: Card 1 (4 green apples) -> leave 4 (example); Card 2 (5 toys) -> cross out 1, 2, 3, 4; Card 3 (2 vases) -> cross out 1, 3, 4, 5; Card 4 (3 ice cream cones) -> cross out 1, 2, 4, 5.\n" +
    "#3 Answer key: Connect 1->2->3->4->5->1 with straight ruler lines to form two pentagons (5 sides, 5 vertices)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #4, #5, #6
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // #4 Color the digit 5 and finish the painting.
  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.96, g2.cw, 4,
    "Color the digit 5 and finish the painting."
  );
  kit.addCard(p2, pres, L, tx, 1.40, g2.rightEdge - tx, 2.38);
  kit.addImageFit(p2, path.join(A15, "p4_piggy_5.png"), tx + 0.14, 1.48, g2.rightEdge - tx - 0.28, 2.22);

  kit.addHLine(p2, pres, L, g2.cx, 3.94, g2.cw);

  // #5 Anton spiderweb escape paths (1 -> 2 -> 3 -> 4 -> 5)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 4.10, g2.cw, 5,
    "Anton got entangled in the web; he can get out only along the paths on which the numbers go in order from 1 to 5. Draw these paths using different colors. How many paths are there?",
    { h: 0.64, fontSize: 10.8, isChallenge: isAdv }
  );
  kit.addCard(p2, pres, L, tx, 4.82, g2.rightEdge - tx, 3.06);
  kit.addImageFit(p2, path.join(A15, "p5_spiderweb.png"), tx + 0.22, 4.88, g2.rightEdge - tx - 0.44, 2.94);

  kit.addHLine(p2, pres, L, g2.cx, 8.02, g2.cw);

  // #6 Continue the pattern: (Exact 3 x 20 grid from L15_hi/Slide4.PNG)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 8.16, g2.cw, 6, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 8.58, g2.rightEdge - tx, 1.56);
  const gx6 = tx + 0.14, cols6 = 20, cw6 = 6.32 / cols6, ch6 = cw6, gy6 = 8.58 + (1.56 - 3 * ch6) / 2;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < cols6; c++) {
      p2.addShape(pres.ShapeType.rect, {
        x: gx6 + c * cw6, y: gy6 + r * ch6, w: cw6, h: ch6,
        fill: { color: "FFFFFF" }, line: { color: "1F2937", width: 0.72 },
      });
    }
  }
  // 4 starter pairs (cols 1-2, 3-4, 5-6, 7-8):
  // Pair 0 (solid): Red up-tri + green circle centered at col 2 line
  // Pair 1 (solid): Blue down-tri + dark-red circle centered at col 4 line
  // Pair 2 (dashed pale): Pink up-tri + pale-green circle centered at col 6 line
  // Pair 3 (dashed pale): Pale-blue down-tri + pale-red circle centered at col 8 line
  const units6 = [
    { c: 1, flip: false, tFill: "D64541", cFill: "46B978", dash: "solid" },
    { c: 3, flip: true,  tFill: "607CA8", cFill: "B34141", dash: "solid" },
    { c: 5, flip: false, tFill: "EA9E9B", cFill: "9CE0B9", dash: "dash" },
    { c: 7, flip: true,  tFill: "B0C1DC", cFill: "D89A9A", dash: "dash" },
  ];
  for (const u of units6) {
    p2.addShape(pres.ShapeType.triangle, {
      x: gx6 + u.c * cw6, y: gy6, w: 2 * cw6, h: ch6, flipV: u.flip,
      fill: { color: u.tFill }, line: { color: "1F2937", width: 1.15, dashType: u.dash },
    });
    const rSz = ch6;
    p2.addShape(pres.ShapeType.ellipse, {
      x: gx6 + (u.c + 1) * cw6 - rSz / 2, y: gy6 + 2 * ch6, w: rSz, h: rSz,
      fill: { color: u.cFill }, line: { color: "1F2937", width: 1.15, dashType: u.dash },
    });
    // Vertical center line inside grid cell
    p2.addShape(pres.ShapeType.line, {
      x: gx6 + (u.c + 1) * cw6, y: gy6, w: 0, h: 3 * ch6,
      line: { color: "1F2937", width: 0.6 },
    });
  }

  p2.addNotes(
    "#4 Answer key: Color the large outline 5 following the red arrows, then trace all faint/dashed 5s inside the gold coins around the piggy bank.\n" +
    "#5 Answer key: Follow strictly 1 -> 2 -> 3 -> 4 -> 5 without skipping any number. Starting from top '1': 1(top) -> 2(top-left) -> 3(far-left) -> 4(bottom-left) -> 5(mid-left) OR 5(bottom). Notice the double arcs between 3-4 and 4-5 allow multiple distinct colored paths (counting distinct node sequences = 2 main sequences; counting distinct arc choices = 6 routes; praise students who find 2+ distinct routes!).\n" +
    "#6 Answer key: Top row alternates 2-cell-wide red upward triangles and blue downward triangles; bottom row alternates green and red circles centered directly below each triangle apex."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #7, #8
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  // #7 Fox & Rooster (In front of / Behind)
  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 7,
    "Who is in front of the fox and behind her? Color the flower in front of the fox in blue and the flower behind the fox in red.",
    { h: 0.46, fontSize: 11.2 }
  );
  kit.addCard(p3, pres, L, tx, 1.54, g3.rightEdge - tx, 4.46);
  kit.addImageFit(p3, path.join(A15, "p7_fox_rooster.png"), tx + 0.16, 1.66, g3.rightEdge - tx - 0.32, 4.22);

  kit.addHLine(p3, pres, L, g3.cx, 6.26, g3.cw);

  // #8 Solve the problem using a number line:
  tx = kit.addPrompt(p3, pres, L, g3.cx, 6.46, g3.cw, 8,
    "Solve the problem using a number line:"
  );
  kit.addCard(p3, pres, L, tx, 6.94, g3.rightEdge - tx, 2.74);
  kit.addImageFit(p3, path.join(A15, "p8_numline_plus.png"),  tx + 0.14, 7.20, 3.06, 1.24);
  kit.addImageFit(p3, path.join(A15, "p8_numline_minus.png"), tx + 3.40, 7.20, 3.06, 1.24);
  p3.addText("4  +  1  =", { x: tx + 0.56, y: 8.86, w: 1.24, h: 0.48, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p3, pres, L, tx + 1.88, 8.86, 0.48, "");
  p3.addText("5  −  1  =", { x: tx + 3.82, y: 8.86, w: 1.24, h: 0.48, fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addSignBox(p3, pres, L, tx + 5.14, 8.86, 0.48, "");

  p3.addNotes(
    "#7 Answer key: In front of the fox (right side, direction she is running) = yellow butterfly & 5-petal flower (color BLUE). Behind the fox (left side) = pink-and-blue bird & daisy flower (color RED). The rooster is being carried by the fox.\n" +
    "#8 Answer key: 4 + 1 = 5 (jump 1 right from 4); 5 - 1 = 4 (jump 1 left from 5)."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1-#2 (original #9-#10)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  // HW #1 (orig #9): Find the parts and wholes. Write down the answers:
  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.96, g5.cw, 1,
    "Find the parts and wholes. Write down the answers:"
  );
  kit.addCard(p5, pres, L, tx, 1.42, g5.rightEdge - tx, 4.72);
  // Top sub-problem: 2 red cars + 3 green cars
  kit.addCard(p5, pres, L, tx + 0.18, 1.62, 3.64, 2.04, { border: "94A3B8", radius: 0.16 });
  kit.addImageFit(p5, path.join(ASSETS, "l4", "p9_car.png"), tx + 0.36, 1.76, 1.38, 0.78);
  kit.addImageFit(p5, path.join(ASSETS, "l4", "p9_car.png"), tx + 0.36, 2.70, 1.38, 0.78);
  kit.addImageFit(p5, path.join(A15, "p9_car_green.png"),    tx + 2.16, 1.68, 1.40, 0.62);
  kit.addImageFit(p5, path.join(A15, "p9_car_green.png"),    tx + 2.16, 2.34, 1.40, 0.62);
  kit.addImageFit(p5, path.join(A15, "p9_car_green.png"),    tx + 2.16, 3.00, 1.40, 0.62);

  const eqX9 = tx + 4.18;
  addEqRow(p5, pres, L, eqX9, 1.66, "2", "+", "3", 0.42);
  addEqRow(p5, pres, L, eqX9, 2.16, "3", "+", "",  0.42);
  addEqRow(p5, pres, L, eqX9, 2.66, "5", "−", "2", 0.42);
  addEqRow(p5, pres, L, eqX9, 3.16, "5", "−", "",  0.42);

  // Bottom sub-problem: 1 tall birch tree + 4 green oak trees
  kit.addCard(p5, pres, L, tx + 0.18, 3.88, 3.64, 2.04, { border: "94A3B8", radius: 0.16 });
  kit.addImageFit(p5, path.join(A13, "p8_birch.png"),    tx + 0.32, 4.00, 1.12, 1.80);
  kit.addImageFit(p5, path.join(A11, "p2_oak_tree.png"), tx + 1.56, 3.98, 0.96, 0.88);
  kit.addImageFit(p5, path.join(A11, "p2_oak_tree.png"), tx + 2.66, 3.98, 0.96, 0.88);
  kit.addImageFit(p5, path.join(A11, "p2_oak_tree.png"), tx + 1.56, 4.94, 0.96, 0.88);
  kit.addImageFit(p5, path.join(A11, "p2_oak_tree.png"), tx + 2.66, 4.94, 0.96, 0.88);

  addEqRow(p5, pres, L, eqX9, 3.94, "1", "+", "4", 0.42);
  addEqRow(p5, pres, L, eqX9, 4.44, "",  "+", "",  0.42);
  addEqRow(p5, pres, L, eqX9, 4.94, "5", "−", "1", 0.42);
  addEqRow(p5, pres, L, eqX9, 5.44, "",  "−", "",  0.42);

  kit.addHLine(p5, pres, L, g5.cx, 6.32, g5.cw);

  // HW #2 (orig #10): Color the balloons correctly:
  tx = kit.addPrompt(p5, pres, L, g5.cx, 6.48, g5.cw, 2, "Color the balloons correctly:");
  kit.addCard(p5, pres, L, tx, 6.92, g5.rightEdge - tx, 3.20);
  kit.addImageFit(p5, path.join(A15, "p10_balloons.png"), tx + 0.30, 7.00, g5.rightEdge - tx - 0.60, 3.04);

  p5.addNotes(
    "HW #1 (orig #9) Answer key: Cars: 2 + 3 = 5, 3 + 2 = 5, 5 - 2 = 3, 5 - 3 = 2. Trees: 1 + 4 = 5, 4 + 1 = 5, 5 - 1 = 4, 5 - 4 = 1.\n" +
    "HW #2 (orig #10) Answer key: Repeating 4-color pattern: Red, Yellow, Red, Blue | Red, Yellow, Red, Blue | continue the 6 white circles: Red, Yellow, Red, Blue, Red, Yellow."
  );

  // =========================================================
  // PAGE 6 (VERSO - HW): HW #3-#4 (original #11-#12)
  // =========================================================
  const p6 = pres.addSlide({ masterName });
  const g6 = kit.addPageChrome(p6, pres, L, LESSON_NUM, LESSON_TITLE, 6, "homework");

  // HW #3 (orig #11): Solve the problem and fill in the empty squares: (3 columns)
  tx = kit.addPrompt(p6, pres, L, g6.cx, 0.98, g6.cw, 3,
    "Solve the problem and fill in the empty squares:"
  );
  const c11W = 2.08, c11Gap = 0.18, c11Y = 1.46, picH = 1.44;
  for (let i = 0; i < 3; i++) {
    kit.addCard(p6, pres, L, tx + i * (c11W + c11Gap), c11Y, c11W, picH, { border: "94A3B8", radius: 0.14 });
  }
  // Col 1: 1 big orange butterfly + 3 smaller pink butterflies
  kit.addImageFit(p6, path.join(A11, "p2_butterfly_orange.png"), tx + 0.08, c11Y + 0.24, 0.86, 0.94);
  kit.addImageFit(p6, path.join(A11, "p2_butterfly_pink.png"),   tx + 0.98, c11Y + 0.10, 0.52, 0.44);
  kit.addImageFit(p6, path.join(A11, "p2_butterfly_pink.png"),   tx + 1.46, c11Y + 0.50, 0.52, 0.44);
  kit.addImageFit(p6, path.join(A11, "p2_butterfly_pink.png"),   tx + 0.98, c11Y + 0.90, 0.52, 0.44);
  addEqRow(p6, pres, L, tx + 0.18, 3.06, "1", "+", "3", 0.38);
  addEqRow(p6, pres, L, tx + 0.18, 3.54, "3", "+", "",  0.38);
  addEqRow(p6, pres, L, tx + 0.18, 4.02, "4", "−", "1", 0.38);
  addEqRow(p6, pres, L, tx + 0.18, 4.50, "",  "−", "",  0.38);

  // Col 2: 2 red tomatoes + 2 green pears
  const col2X = tx + (c11W + c11Gap);
  kit.addImageFit(p6, path.join(A15, "p11_tomato.png"), col2X + 0.16, c11Y + 0.10, 0.62, 0.62);
  kit.addImageFit(p6, path.join(A15, "p11_tomato.png"), col2X + 1.06, c11Y + 0.10, 0.62, 0.62);
  kit.addImageFit(p6, path.join(A10, "p6_1_pear.png"),  col2X + 0.58, c11Y + 0.66, 0.56, 0.68);
  kit.addImageFit(p6, path.join(A10, "p6_1_pear.png"),  col2X + 1.44, c11Y + 0.66, 0.56, 0.68);
  addEqRow(p6, pres, L, col2X + 0.18, 3.06, "2", "+", "2", 0.38);
  addEqRow(p6, pres, L, col2X + 0.18, 3.54, "4", "−", "2", 0.38);

  // Col 3: 2 red balls + 1 airplane
  const col3X = tx + 2 * (c11W + c11Gap);
  kit.addImageFit(p6, path.join(ASSETS, "l7", "p1_ball_red.png"), col3X + 0.12, c11Y + 0.14, 0.58, 0.58);
  kit.addImageFit(p6, path.join(ASSETS, "l7", "p1_ball_red.png"), col3X + 0.52, c11Y + 0.72, 0.58, 0.58);
  kit.addImageFit(p6, path.join(A10, "p7_plane.png"),             col3X + 1.02, c11Y + 0.24, 0.98, 0.90);
  addEqRow(p6, pres, L, col3X + 0.18, 3.06, "2", "+", "1", 0.38);
  addEqRow(p6, pres, L, col3X + 0.18, 3.54, "",  "+", "",  0.38);
  addEqRow(p6, pres, L, col3X + 0.18, 4.02, "3", "−", "2", 0.38);
  addEqRow(p6, pres, L, col3X + 0.18, 4.50, "",  "−", "",  0.38);

  kit.addHLine(p6, pres, L, g6.cx, 5.14, g6.cw);

  // HW #4 (orig #12): Circus queue featuring Anton + ordinal dots/tokens (3, 5, 2, 1, 4)
  tx = kit.addQuestionBadge(p6, pres, L, g6.cx, 5.32, 4, isAdv);
  p6.addText([
    { text: "Mark the people in front of Anton (the blonde boy in the blue shirt) with a " },
    { text: "red X", options: { color: "DC2626", bold: true } },
    { text: ", and the people behind him with a " },
    { text: "blue X", options: { color: "0070C0", bold: true } },
    { text: ". Draw matching lines and dots for each person's place in line." },
  ], {
    x: tx, y: 5.33, w: g6.rightEdge - tx, h: 0.64,
    fontFace: kit.HEAD_FONT, fontSize: 10.9, bold: true, color: L.ink,
    valign: "top", lineSpacing: 15, margin: 0, isTextBox: true,
  });
  kit.addCard(p6, pres, L, tx, 6.06, g6.rightEdge - tx, 4.06);
  kit.addImageFit(p6, path.join(A15, "p12_circus_line.png"), tx + 0.14, 6.16, g6.rightEdge - tx - 0.28, 2.34);

  // Ordinal dot-squares + peach number tokens below the circus line (3, 5, 2, 1, 4)
  const ordNums = [3, 5, 2, 1, 4];
  const oStartX = tx + 0.72;
  const oStep = 1.18;
  const sqY = 8.76, tokY = 9.58;
  ordNums.forEach((num, idx) => {
    const cx0 = oStartX + idx * oStep;
    p6.addShape(pres.ShapeType.rect, {
      x: cx0 - 0.23, y: sqY, w: 0.46, h: 0.46,
      fill: { color: "E5F0DC" }, line: { color: "1E293B", width: 1.0 },
    });
    if (num === 1) {
      // Example 1 red dot inside square for '1'
      p6.addShape(pres.ShapeType.ellipse, {
        x: cx0 - 0.06, y: sqY + 0.17, w: 0.12, h: 0.12,
        fill: { color: "B91C1C" }, line: { type: "none" },
      });
    }
    addToken(p6, pres, L, cx0, tokY, 0.23, num, false);
  });
  // Example connector line from 1st visitor (girl in pink dress) down to box '1'
  p6.addShape(pres.ShapeType.line, {
    x: tx + 2.66, y: 8.44, w: (oStartX + 3 * oStep) - (tx + 2.66), h: 0.32,
    line: { color: "92400E", width: 1.4, dashType: "dash" },
  });

  p6.addNotes(
    "HW #3 (orig #11) Answer key: Col 1 (butterflies): 1+3=4, 3+1=4, 4-1=3, 4-3=1. Col 2 (tomatoes & pears): 2+2=4, 4-2=2. Col 3 (balls & plane): 2+1=3, 1+2=3, 3-2=1, 3-1=2.\n" +
    "HW #4 (orig #12) Answer key: Facing left toward the circus tent, Anton (blonde boy in blue shirt, no hat) is 3rd in line.\n" +
    "- In front of Anton (mark RED X): 1st = girl in pink dress, 2nd = boy in blue cap & orange sweater.\n" +
    "- Behind Anton (mark BLUE X): 4th = woman in yellow dress, 5th = grandfather in straw hat.\n" +
    "- Draw lines matching 1st->1 (example), 2nd->2, 3rd(Anton)->3, 4th->4, 5th->5, and draw the matching number of dots (3, 5, 2, 1, 4) inside each green square."
  );

  const outFile = kit.outPathFor(
    levelKey,
    `RMT_BYOM_Kindergarten_Lesson15_Digit_and_Number_5_In_Front_and_Behind_${kit.LEVELS[levelKey].levelTitle}.pptx`,
    "Lessons 11-20"
  );
  await kit.saveClean(pres, outFile);
  console.log("Saved:", outFile);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

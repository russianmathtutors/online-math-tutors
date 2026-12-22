/**
 * Builds Kindergarten Lesson 10: Point and Line. Straight and Curved Lines. (Regular + Advanced)
 * Source: Kindergarten_Lesson 10_Point and Line_Straight and Curved lines.pptx (8 problems, #1-#8)
 *   Classwork (Pages 1-2): #1-#5
 *   Homework  (Pages 3-5): Divider + HW #1-#3 (original #6-#8)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets", "l10");
const LESSON_NUM = 10;
const LESSON_TITLE = "Point and Line. Straight and Curved Lines.";

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 10: Point and Line`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 10`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 What do these dots and lines remind you of?
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.92, g1.cw, 1, "What do these dots and lines remind you of?");
  kit.addCard(p1, pres, L, tx, 2.38, g1.rightEdge - tx, 4.30);
  const cardW = 1.98;
  const cardH = 1.24;
  const cardGap = 0.19;
  const cardsX = tx + 0.14;
  const cardsY = 2.54;
  [
    "p1_card_dots.png",
    "p1_card_curved.png",
    "p1_card_straight.png",
  ].forEach((fn, idx) => {
    const cx0 = cardsX + idx * (cardW + cardGap);
    kit.addCard(p1, pres, L, cx0, cardsY, cardW, cardH, { border: "38BDF8", borderW: 1.0, radius: 0.10 });
    kit.addImageFit(p1, path.join(ASSETS, fn), cx0 + 0.05, cardsY + 0.05, cardW - 0.10, cardH - 0.10);
  });
  // Large original watercolor kitten & grandma scene (straight taut yarn vs curved loose yarn)
  kit.addImageFit(p1, path.join(ASSETS, "p1_cat_grandma.png"), tx + 0.24, 3.88, g1.rightEdge - tx - 0.48, 2.66);

  kit.addHLine(p1, pres, L, g1.cx, 6.88, g1.cw);

  // #2 Circle straight lines with blue pencil and curved lines with red pencil. Mark points on the lines as shown in the example:
  tx = kit.addPrompt(p1, pres, L, g1.cx, 7.08, g1.cw, 2,
    "Circle straight lines with blue pencil and curved lines with red pencil. Mark points on the lines as shown in the example:",
    { h: 0.46, fontSize: 11.2 }
  );
  kit.addCard(p1, pres, L, tx, 7.64, g1.rightEdge - tx, 2.40);
  kit.addImageFit(p1, path.join(ASSETS, "p2_lines.png"), tx + 0.12, 7.72, g1.rightEdge - tx - 0.24, 2.24);

  p1.addNotes(
    "Lesson 10 Objective (Point and Line, Straight and Curved Lines): Build understanding of points, straight lines, and curved lines; draw straight lines with a ruler; recognize that through 1 point you can draw many straight lines, while through 2 points only 1 straight line and many curved lines.\n\n" +
    "#1 Answer key: Dots remind us of pebbles/raindrops/stars; the curved line reminds us of a winding path, river, or loose yarn; the straight line drawn with a ruler reminds us of a stretched tight yarn thread or straight road.\n" +
    "#2 Answer key: Circle ALL 4 straight lines in BLUE and put a blue dot on each; circle ALL 4 curved lines in RED and put a red dot on each (following the top-left example)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3, #4, #5
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // #3 Draw shapes in empty boxes and finish the equalities:
  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 3, "Draw shapes in empty boxes and finish the equalities:");
  kit.addCard(p2, pres, L, tx, 1.44, g2.rightEdge - tx, 1.98);

  // Row 1: [green semicircle] + [yellow square] = [empty dashed]  |  1 + 1 = [ ]
  const r1y = 1.66;
  const r2y = 2.52;
  const bx0 = tx + 0.22;
  kit.addCard(p2, pres, L, bx0, r1y, 0.88, 0.68, { border: "94A3B8" });
  kit.addImageFit(p2, path.join(ASSETS, "p3_semicircle.png"), bx0 + 0.14, r1y + 0.12, 0.60, 0.44);
  p2.addText("+", { x: bx0 + 0.88, y: r1y, w: 0.34, h: 0.68, fontFace: kit.BODY_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p2, pres, L, bx0 + 1.22, r1y, 0.88, 0.68, { border: "94A3B8" });
  kit.drawGeo(p2, pres, "square", bx0 + 1.47, r1y + 0.15, 0.38, 0.38, "FFCA28");
  p2.addText("=", { x: bx0 + 2.10, y: r1y, w: 0.34, h: 0.68, fontFace: kit.BODY_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p2, pres, L, bx0 + 2.44, r1y, 1.38, 0.68, { border: "94A3B8", dash: true });

  p2.addText("1  +  1  =", { x: tx + 4.30, y: r1y, w: 1.36, h: 0.68, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p2, pres, L, tx + 5.78, r1y + 0.08, 0.54, 0.52, { border: "38BDF8", radius: 0.06, dash: true });

  // Row 2: [yellow circle, green 6-point star] - [green 6-point star] = [empty dashed]  |  2 - 1 = [ ]
  kit.addCard(p2, pres, L, bx0, r2y, 1.46, 0.68, { border: "94A3B8" });
  kit.drawGeo(p2, pres, "circle", bx0 + 0.22, r2y + 0.15, 0.38, 0.38, "FFCA28");
  p2.addShape(pres.ShapeType.star6, { x: bx0 + 0.80, y: r2y + 0.12, w: 0.44, h: 0.44, fill: { color: "4D7C35" }, line: { color: "1F2937", width: 1.1 } });
  p2.addText("−", { x: bx0 + 1.46, y: r2y, w: 0.34, h: 0.68, fontFace: kit.BODY_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p2, pres, L, bx0 + 1.80, r2y, 0.90, 0.68, { border: "94A3B8" });
  p2.addShape(pres.ShapeType.star6, { x: bx0 + 2.03, y: r2y + 0.12, w: 0.44, h: 0.44, fill: { color: "4D7C35" }, line: { color: "1F2937", width: 1.1 } });
  p2.addText("=", { x: bx0 + 2.70, y: r2y, w: 0.34, h: 0.68, fontFace: kit.BODY_FONT, fontSize: 18, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p2, pres, L, bx0 + 3.04, r2y, 0.78, 0.68, { border: "94A3B8", dash: true });

  p2.addText("2  −  1  =", { x: tx + 4.30, y: r2y, w: 1.36, h: 0.68, fontFace: kit.HEAD_FONT, fontSize: 18, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p2, pres, L, tx + 5.78, r2y + 0.08, 0.54, 0.52, { border: "38BDF8", radius: 0.06, dash: true });

  kit.addHLine(p2, pres, L, g2.cx, 3.68, g2.cw);

  // #4 Draw a straight line through each blue point and a curved line through each red point to intersect with the straight line.
  tx = kit.addPrompt(p2, pres, L, g2.cx, 3.88, g2.cw, 4,
    "Draw a straight line through each blue point and a curved line through each red point to intersect with the straight line.",
    { h: 0.46, fontSize: 11.2, isChallenge: isAdv }
  );
  kit.addCard(p2, pres, L, tx, 4.46, g2.rightEdge - tx, 2.38);
  const b4W = 1.98;
  const b4H = 1.94;
  const b4Gap = 0.19;
  const b4X0 = tx + 0.14;
  const b4Y0 = 4.68;
  // Exact relative dot placements matching L10_hi/Slide4.PNG
  const dotSets = [
    { red: [0.54, 1.34], blue: [1.38, 0.64] },
    { blue: [0.50, 0.74], red: [1.46, 1.12] },
    { red: [0.68, 0.52], blue: [1.56, 1.24] },
  ];
  dotSets.forEach((ds, idx) => {
    const bx = b4X0 + idx * (b4W + b4Gap);
    kit.addCard(p2, pres, L, bx, b4Y0, b4W, b4H, { border: "94A3B8", radius: 0.16 });
    p2.addShape(pres.ShapeType.ellipse, { x: bx + ds.blue[0] - 0.07, y: b4Y0 + ds.blue[1] - 0.07, w: 0.14, h: 0.14, fill: { color: "0070C0" }, line: { type: "none" } });
    p2.addShape(pres.ShapeType.ellipse, { x: bx + ds.red[0] - 0.07, y: b4Y0 + ds.red[1] - 0.07, w: 0.14, h: 0.14, fill: { color: "B91C1C" }, line: { type: "none" } });
  });

  kit.addHLine(p2, pres, L, g2.cx, 7.12, g2.cw);

  // #5 Continue the pattern: (Exact 3 x 20 grid from L10_hi/Slide4.PNG)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 7.34, g2.cw, 5, "Continue the pattern:");
  kit.addCard(p2, pres, L, tx, 7.80, g2.rightEdge - tx, 1.92);
  const gx5 = tx + 0.14;
  const gy5 = 8.20;
  const cols5 = 20;
  const rows5 = 3;
  const cw5 = 6.32 / cols5; // 0.316"
  const ch5 = 0.36;

  // Base white grid cells
  for (let r = 0; r < rows5; r++) {
    for (let c = 0; c < cols5; c++) {
      p2.addShape(pres.ShapeType.rect, {
        x: gx5 + c * cw5, y: gy5 + r * ch5, w: cw5, h: ch5,
        fill: { color: "FFFFFF" }, line: { color: "1F2937", width: 0.75 },
      });
    }
  }
  const RED5 = "C00000";
  const GRN5 = "4D7C35";

  // Helper: draw bowtie pair spanning cols [cStart, cStart+1]
  // Row 0: inverted triangle (top = colorTop, apex down at center bottom of row 0)
  // Row 1: upward triangle (bottom = colorBot, apex up at center top of row 1)
  const addHalfBowtie = (col, row, side, fill) => {
    // rtTriangle default right angle is at bottom-left (hypotenuse top-left -> bottom-right)
    // row 0 left  (col 1): hypotenuse top-left -> bottom-right, filled TOP-RIGHT -> flipH + flipV
    // row 0 right (col 2): hypotenuse top-right -> bottom-left, filled TOP-LEFT  -> flipV
    // row 1 left  (col 1): hypotenuse bottom-left -> top-right, filled BOTTOM-RIGHT -> flipH
    // row 1 right (col 2): hypotenuse bottom-right -> top-left, filled BOTTOM-LEFT  -> none
    const flipH = (side === "left");
    const flipV = (row === 0);
    p2.addShape(pres.ShapeType.rtTriangle, {
      x: gx5 + col * cw5,
      y: gy5 + row * ch5,
      w: cw5,
      h: ch5,
      flipH,
      flipV,
      fill: { color: fill },
      line: { color: "1F2937", width: 0.9 },
    });
  };

  // Block 1 (cols 1-2): red top, green bottom
  addHalfBowtie(1, 0, "left", RED5);
  addHalfBowtie(2, 0, "right", RED5);
  addHalfBowtie(1, 1, "left", GRN5);
  addHalfBowtie(2, 1, "right", GRN5);

  // Block 2 (cols 4-5): green top, red bottom
  addHalfBowtie(4, 0, "left", GRN5);
  addHalfBowtie(5, 0, "right", GRN5);
  addHalfBowtie(4, 1, "left", RED5);
  addHalfBowtie(5, 1, "right", RED5);

  // Block 3 starter (cols 7-8): left halves filled (red top, green bottom), right halves outlined white!
  addHalfBowtie(7, 0, "left", RED5);
  addHalfBowtie(8, 0, "right", "FFFFFF");
  addHalfBowtie(7, 1, "left", GRN5);
  addHalfBowtie(8, 1, "right", "FFFFFF");

  p2.addNotes(
    "#3 Answer key:\n  Row 1: [green semicircle, yellow square]; 1 + 1 = 2.\n  Row 2: [yellow circle]; 2 - 1 = 1.\n" +
    "#4 Answer key: In each box, use a ruler to draw ONE straight line through the BLUE dot (avoiding the red dot), then draw ONE curved line through the RED dot that crosses (intersects) the straight line.\n" +
    "#5 Answer key: Complete the starter bowtie at cols 7-8 (red top, green bottom), then alternate every 3 columns leaving 1 blank column between bowties: cols 10-11 (green top, red bottom), cols 13-14 (red top, green bottom), cols 16-17 (green top, red bottom). Row 2 remains blank."
  );

  // =========================================================
  // PAGE 3 (RECTO - HW DIVIDER, 45° Hatching)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 3);

  // =========================================================
  // PAGE 4 (VERSO - HW, 45° Hatching): HW #1 (Orig #6 - Match 1 vs 2)
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "homework");

  tx = kit.addPrompt(p4, pres, L, g4.cx, 1.00, g4.cw, 1, "Draw lines:");
  kit.addCard(p4, pres, L, tx, 1.48, g4.rightEdge - tx, 8.30);

  // Top badges: 1 (yellow) and 2 (green)
  const b1X = tx + 2.10;
  const b2X = tx + 4.10;
  const bY = 1.82;
  const bSz = 0.72;

  // Silky smooth curved starter example arcs behind badges (matches L10_hi/Slide5.PNG: 1 -> strawberry, 2 -> cherries)
  kit.addImageFit(p4, path.join(ASSETS, "p6_starter_curves.png"), tx, 1.48, 6.60, 8.30);

  // Yellow "1" and Green "2" tokens
  p4.addShape(pres.ShapeType.ellipse, { x: b1X, y: bY, w: bSz, h: bSz, fill: { color: "FEF08A" }, line: { color: "D97706", width: 1.4 } });
  p4.addText("1", { x: b1X, y: bY - 0.01, w: bSz, h: bSz, fontFace: kit.HEAD_FONT, fontSize: 22, bold: true, color: "1E3A8A", align: "center", valign: "middle", margin: 0, isTextBox: true });

  p4.addShape(pres.ShapeType.ellipse, { x: b2X, y: bY, w: bSz, h: bSz, fill: { color: "BBF7D0" }, line: { color: "15803D", width: 1.4 } });
  p4.addText("2", { x: b2X, y: bY - 0.01, w: bSz, h: bSz, fontFace: kit.HEAD_FONT, fontSize: 22, bold: true, color: "1E3A8A", align: "center", valign: "middle", margin: 0, isTextBox: true });

  // Place ALL 13 original transparent watercolor sprites matching L10_hi/Slide5.PNG layout!
  // (8 singles = 1; 5 pairs = 2)
  const items6 = [
    // Upper band
    ["p6_1_ball.png",       0.92, 2.66, 0.96, 0.96], // 1: ball (upper-left)
    ["p6_2_cars.png",       4.78, 2.64, 1.58, 0.94], // 2: two cars (upper-right)
    // Mid band (matches original: pear far-left, lollipop left-mid, cherries center-left, strawberry center-right, hedgehog right)
    ["p6_1_pear.png",       0.18, 3.84, 0.80, 1.18], // 1: pear (far-left)
    ["p6_1_lollipop.png",   0.70, 5.26, 0.72, 1.24], // 1: lollipop (left-mid, matches original!)
    ["p6_2_cherries.png",   1.76, 4.46, 1.14, 1.14], // 2: cherries (example connected to "2")
    ["p6_1_strawberry.png", 4.02, 4.24, 0.98, 1.20], // 1: strawberry (example connected to "1", spacious!)
    ["p6_1_hedgehog.png",   5.18, 4.86, 1.16, 1.28], // 1: hedgehog (right-mid, matches original!)
    // Center-lower band
    ["p6_1_vase.png",       2.96, 5.88, 0.88, 1.28], // 1: vase (center)
    // Bottom band (pencils bottom-left, boat bottom-left-mid, bunny bottom-center, mushrooms bottom-right-mid, popsicles bottom-right)
    ["p6_2_pencils.png",    0.20, 7.90, 1.18, 1.18], // 2: two pencils
    ["p6_1_boat.png",       1.48, 8.26, 1.40, 0.84], // 1: boat
    ["p6_1_bunny.png",      3.06, 7.82, 0.88, 1.46], // 1: bunny
    ["p6_2_mushrooms.png",  4.10, 7.42, 1.30, 1.06], // 2: two mushrooms
    ["p6_2_popsicles.png",  5.24, 8.06, 1.16, 1.18], // 2: two popsicles
  ];
  items6.forEach(([fn, dx, y, mw, mh]) => {
    kit.addImageFit(p4, path.join(ASSETS, fn), tx + dx, y, mw, mh);
  });

  p4.addNotes(
    "Original #6 (HW #1) Answer key:\n" +
    "  Connect to 1 (8 single items): ball, pear, strawberry (example), lollipop, hedgehog, vase, boat, bunny.\n" +
    "  Connect to 2 (5 pairs): two cars, two cherries (example), two mushrooms, two pencils, two popsicles."
  );

  // =========================================================
  // PAGE 5 (RECTO - HW, 45° Hatching): HW #2 (#7) + HW #3 (#8)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  // HW #2 (Orig #7): Plane & clouds
  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.04, g5.cw, 2,
    "The plane has to fly around the clouds. It has to pass blue clouds from the right and white clouds from the left. Show the way to the plane by drawing a line:",
    { h: 0.62, fontSize: 11.2, isChallenge: isAdv }
  );
  kit.addCard(p5, pres, L, tx, 1.80, g5.rightEdge - tx, 4.30);

  // Airplane on left facing right (matches L10_hi/Slide6.PNG layout, generous open flight room!)
  kit.addImageFit(p5, path.join(ASSETS, "p7_plane.png"), tx + 0.16, 3.06, 1.68, 1.12);
  // 4 BLUE clouds (upper-mid-left, upper-mid-right, lower-left, far-right-mid)
  kit.addImageFit(p5, path.join(ASSETS, "p7_cloud_blue.png"), tx + 2.40, 2.26, 1.38, 0.86);
  kit.addImageFit(p5, path.join(ASSETS, "p7_cloud_blue.png"), tx + 4.18, 2.12, 1.38, 0.86);
  kit.addImageFit(p5, path.join(ASSETS, "p7_cloud_blue.png"), tx + 1.84, 4.36, 1.24, 0.78);
  kit.addImageFit(p5, path.join(ASSETS, "p7_cloud_blue.png"), tx + 5.26, 3.52, 1.18, 0.74);
  // 2 WHITE outlined clouds (bottom-mid-left, bottom-mid-right)
  kit.addImageFit(p5, path.join(ASSETS, "p7_cloud_white.png"), tx + 3.20, 4.62, 1.26, 0.78);
  kit.addImageFit(p5, path.join(ASSETS, "p7_cloud_white.png"), tx + 4.62, 4.48, 1.32, 0.82);

  kit.addHLine(p5, pres, L, g5.cx, 6.46, g5.cw);

  // HW #3 (Orig #8): Draw points to continue the pattern (1 x 10 yellow strip)
  tx = kit.addPrompt(p5, pres, L, g5.cx, 6.72, g5.cw, 3, "Draw points to continue the pattern:");
  kit.addCard(p5, pres, L, tx, 7.24, g5.rightEdge - tx, 1.48);

  const gx8 = tx + 0.16;
  const gy8 = 7.66;
  const cols8 = 10;
  const cw8 = 6.28 / cols8; // 0.628"
  const ch8 = 0.64;
  for (let c = 0; c < cols8; c++) {
    p5.addShape(pres.ShapeType.rect, {
      x: gx8 + c * cw8, y: gy8, w: cw8, h: ch8,
      fill: { color: "FDE68A" }, line: { color: "1F2937", width: 0.9 },
    });
  }
  const dr8 = 0.055;
  const addDot8 = (cx, cy) => {
    p5.addShape(pres.ShapeType.ellipse, {
      x: cx - dr8, y: cy - dr8, w: dr8 * 2, h: dr8 * 2,
      fill: { color: "1E293B" }, line: { type: "none" },
    });
  };
  // Pattern: [1 center dot], [2 diagonal dots TL & BR], [1 center], [2 diagonal]
  addDot8(gx8 + 0 * cw8 + cw8 * 0.50, gy8 + ch8 * 0.50);
  addDot8(gx8 + 1 * cw8 + cw8 * 0.24, gy8 + ch8 * 0.26);
  addDot8(gx8 + 1 * cw8 + cw8 * 0.76, gy8 + ch8 * 0.74);
  addDot8(gx8 + 2 * cw8 + cw8 * 0.50, gy8 + ch8 * 0.50);
  addDot8(gx8 + 3 * cw8 + cw8 * 0.24, gy8 + ch8 * 0.26);
  addDot8(gx8 + 3 * cw8 + cw8 * 0.76, gy8 + ch8 * 0.74);

  p5.addNotes(
    "Original #7 (HW #2) Answer key: Guide the plane with one continuous curved path from left to right. From the pilot's perspective flying left to right (east): passing a blue cloud from the right means going BELOW (south of) each blue cloud; passing a white cloud from the left means going ABOVE (north of) each white cloud. One valid route: start at the plane's nose, dip below the lower-left blue cloud, curve up between the lower-left blue cloud and first white cloud (passing above both white clouds and below the two upper blue clouds), then dip below the far-right blue cloud and exit right.\n" +
    "Original #8 (HW #3) Answer key: Alternate 1 center dot and 2 diagonal dots (top-left + bottom-right) through cell 10: 1, 2, 1, 2, 1, 2, 1, 2, 1, 2."
  );

  const filename = `RMT_BYOM_Kindergarten_Lesson10_Point_and_Line_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, filename);
  await kit.saveClean(pres, outPath);
  console.log(`Built K-L10 ${levelKey}:`, outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

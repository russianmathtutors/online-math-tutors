/**
 * Builds Kindergarten Lesson 43: Pyramid, Cone, and Cylinder. (Regular + Advanced)
 * Source: Kindergarten_Lesson 43_Pyramid_cone_cylinder.pptx (#1-#7)
 *   Classwork (Pages 1-3): #1-#5
 *   Homework  (Pages 4-5): Divider + HW #1-#2 (original #6-#7)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A43 = path.join(ASSETS, "l43");
const A41 = path.join(ASSETS, "l41");

const LESSON_NUM = 43;
const LESSON_TITLE = "Pyramid, Cone, and Cylinder";
const LESSON_FOLDER = "Lessons 41-50";

function drawPhotoStrip(slide, pres, x, y, items) {
  const w = 1.96, h = 0.62;
  slide.addShape(pres.ShapeType.rect, { x, y, w, h, fill: { color: "EFF6FF" }, line: { color: "38BDF8", width: 1.1 } });
  const cellW = w / 3;
  items.forEach(([kind, col], i) => {
    const cx = x + i * cellW + cellW / 2;
    const cy = y + h / 2;
    kit.drawGeo(slide, pres, kind, cx - 0.16, cy - 0.16, 0.32, 0.32, col);
  });
}

function drawGrid3x3(slide, pres, x, y, sz, cellCols) {
  const cs = sz / 3;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const col = cellCols ? (cellCols[r][c] || "FFFFFF") : "FFFFFF";
      slide.addShape(pres.ShapeType.rect, {
        x: x + c * cs, y: y + r * cs, w: cs, h: cs,
        fill: { color: col }, line: { color: "1E293B", width: 1.1 },
      });
    }
  }
}

function drawPartBar(slide, pres, x, y, w) {
  // Full-width curved part-whole arch + segmented bar below picture box
  kit.addImageFit(slide, path.join(A43, "part_bar_arc.png"), x, y - 0.30, w, 0.34);
  slide.addShape(pres.ShapeType.line, { x, y: y + 0.04, w, h: 0, line: { color: "1E293B", width: 1.5 } });
  slide.addShape(pres.ShapeType.line, { x, y: y - 0.02, w: 0, h: 0.12, line: { color: "1E293B", width: 1.5 } });
  slide.addShape(pres.ShapeType.line, { x: x + w * 0.42, y: y - 0.02, w: 0, h: 0.12, line: { color: "1E293B", width: 1.5 } });
  slide.addShape(pres.ShapeType.line, { x: x + w, y: y - 0.02, w: 0, h: 0.12, line: { color: "1E293B", width: 1.5 } });
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1 Real-World Pyramid/Cone/Cylinder
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // FIXED prompt from original copy-paste error ("sphere, cube, parallelepiped" -> "pyramid, cone, or cylinder")!
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Find objects that resemble a pyramid, cone, or cylinder and draw lines to match:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.46, cardW, 7.20);

  const hdrs = [
    { lbl: "Pyramid",  x: tx + 0.24, img: "solid_pyramid.png" },
    { lbl: "Cone",     x: tx + 2.40, img: "solid_cone.png" },
    { lbl: "Cylinder", x: tx + 4.56, img: "solid_cylinder.png" },
  ];
  for (const h of hdrs) {
    p1.addShape(pres.ShapeType.roundRect, { x: h.x + 0.16, y: 2.74, w: 1.48, h: 0.34, rectRadius: 0.08, fill: { color: "EFF6FF" }, line: { color: "38BDF8", width: 1.1 } });
    p1.addText(h.lbl, { x: h.x + 0.16, y: 2.74, w: 1.48, h: 0.34, fontFace: kit.HEAD_FONT, fontSize: 12.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addCard(p1, pres, L, h.x, 3.12, 1.80, 1.46, { border: "38BDF8", radius: 0.14 });
    kit.addImageFit(p1, path.join(A43, h.img), h.x + 0.16, 3.22, 1.48, 1.26);
  }

  // Example curved red arrow cleanly from Cone bottom center down to Party Hat pom-pom
  kit.addImageFit(p1, path.join(A43, "example_arrow.png"), tx + 0.94, 4.54, 2.42, 0.88);

  // Bottom 6 real-world objects cleanly spaced
  kit.addImageFit(p1, path.join(A43, "party_hat.png"),     tx + 0.24, 5.26, 1.56, 1.70);
  kit.addImageFit(p1, path.join(A43, "tree_log.png"),      tx + 2.38, 5.26, 1.56, 1.70);
  kit.addImageFit(p1, path.join(A43, "pyramids.png"),      tx + 4.42, 5.36, 1.94, 1.56);

  kit.addImageFit(p1, path.join(A43, "ice_cream.png"),     tx + 0.68, 7.36, 1.38, 1.86);
  kit.addImageFit(p1, path.join(A43, "compass.png"),       tx + 2.60, 7.48, 1.46, 1.62);
  kit.addImageFit(p1, path.join(A43, "glass_tumbler.png"), tx + 4.62, 7.36, 1.40, 1.82);

  p1.addNotes(
    "Page 1 - Classwork #1 (prompt fixed from original Lesson 42 copy-paste error):\n" +
    "- Pyramid: Egyptian pyramids.\n" +
    "- Cone: striped party hat, ice cream cone.\n" +
    "- Cylinder: wooden tree log, pocket compass (flat cylinder), glass tumbler."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #2 Photographer + #3 Part-Whole Diagrams & 10 Equations
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // FIXED prompt + winning option strip!
  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 2,
    "A cylinder, cone, and pyramid were photographed from the front. Find the correct photo:"
  );
  kit.addCard(p2, pres, L, tx, 1.54, cardW, 4.42);

  kit.addImageFit(p2, path.join(A43, "photographer_pig.png"), tx + 0.24, 1.72, 1.54, 1.54);
  kit.addImageFit(p2, path.join(A43, "solid_cylinder.png"),   tx + 2.04, 1.76, 1.24, 1.42);
  kit.addImageFit(p2, path.join(A43, "solid_cone.png"),       tx + 3.44, 1.76, 1.32, 1.42);
  kit.addImageFit(p2, path.join(A43, "solid_pyramid.png"),    tx + 4.92, 1.78, 1.46, 1.40);

  const strips = [
    [["circle", "EF4444"], ["triangle", "2563EB"], ["triangle", "FACC15"]],
    [["square", "EF4444"], ["circle",   "2563EB"], ["triangle", "FACC15"]],
    [["square", "FACC15"], ["triangle", "2563EB"], ["square",   "EF4444"]],
    [["square", "EF4444"], ["triangle", "FACC15"], ["triangle", "2563EB"]],
    [["square", "EF4444"], ["triangle", "2563EB"], ["triangle", "FACC15"]],
    [["square", "EF4444"], ["triangle", "2563EB"], ["triangle", "16A34A"]], // FIXED CORRECT FRONT PHOTO (red sq/rect | blue tri | green tri)
    [["square", "EF4444"], ["triangle", "FACC15"], ["triangle", "16A34A"]],
    [["square", "2563EB"], ["circle",   "EF4444"], ["triangle", "FACC15"]],
    [["circle", "EF4444"], ["triangle", "2563EB"], ["square",   "FACC15"]],
  ];
  strips.forEach((st, idx) => {
    const col = idx % 3, row = Math.floor(idx / 3);
    drawPhotoStrip(p2, pres, tx + 0.22 + col * 2.10, 3.42 + row * 0.80, st);
  });

  kit.addHLine(p2, pres, L, g2.cx, 6.14, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 6.32, g2.cw, 3,
    "Label the diagrams according to the pictures and fill in the empty squares:"
  );
  kit.addCard(p2, pres, L, tx, 6.86, cardW, 3.30);

  const bw3 = 1.94, bh3 = 1.60, bg3 = 0.16;
  const bx3 = tx + (cardW - (3 * bw3 + 2 * bg3)) / 2;

  // Box 1: 4 blue circles + 6 red triangles (4 + 6 = 10)
  kit.addCard(p2, pres, L, bx3, 7.04, bw3, bh3, { border: "38BDF8", fill: "EFF6FF", radius: 0.12 });
  for (let c = 0; c < 4; c++) kit.drawGeo(p2, pres, "circle", bx3 + 0.12 + c * 0.44, 7.16, 0.34, 0.34, "1D4ED8");
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) kit.drawGeo(p2, pres, "triangle", bx3 + 0.30 + c * 0.48, 7.62 + r * 0.46, 0.36, 0.36, "DC2626");

  // Box 2: 10 yellow squares, 3 crossed out with red slash (10 - 3 = 7)
  const x3_2 = bx3 + bw3 + bg3;
  kit.addCard(p2, pres, L, x3_2, 7.04, bw3, bh3, { border: "38BDF8", fill: "EFF6FF", radius: 0.12 });
  const sqPts = [
    [0.24, 0.12, true], [0.76, 0.12, false], [1.28, 0.12, false],
    [0.48, 0.48, true], [0.98, 0.48, false], [1.42, 0.48, false],
    [0.24, 0.84, true], [0.76, 0.84, false], [1.28, 0.84, false],
    [0.76, 1.18, false],
  ];
  for (const [dx, dy, slash] of sqPts) {
    kit.drawGeo(p2, pres, "square", x3_2 + dx, 7.04 + dy, 0.28, 0.28, "FDE047");
    if (slash) p2.addShape(pres.ShapeType.line, { x: x3_2 + dx - 0.03, y: 7.04 + dy - 0.03, w: 0.34, h: 0.34, flipV: true, line: { color: "DC2626", width: 2.0 } });
  }

  // Box 3: 10 green triangles, 2 crossed out (10 - 2 = 8)
  const x3_3 = bx3 + 2 * (bw3 + bg3);
  kit.addCard(p2, pres, L, x3_3, 7.04, bw3, bh3, { border: "38BDF8", fill: "EFF6FF", radius: 0.12 });
  const trPts = [
    [0.24, 0.12, true], [0.76, 0.12, false], [1.28, 0.12, false],
    [0.48, 0.48, false], [0.98, 0.48, false], [1.42, 0.48, false],
    [0.24, 0.84, true], [0.76, 0.84, false], [1.28, 0.84, false],
    [0.76, 1.18, false],
  ];
  for (const [dx, dy, slash] of trPts) {
    kit.drawGeo(p2, pres, "triangle", x3_3 + dx, 7.04 + dy, 0.28, 0.28, "16A34A");
    if (slash) p2.addShape(pres.ShapeType.line, { x: x3_3 + dx - 0.03, y: 7.04 + dy - 0.03, w: 0.34, h: 0.34, flipV: true, line: { color: "DC2626", width: 2.0 } });
  }

  const eq3 = ["4 + 6 =", "10 − 3 =", "10 − 2 ="];
  [bx3, x3_2, x3_3].forEach((cx, i) => {
    drawPartBar(p2, pres, cx + 0.16, 9.04, bw3 - 0.32);
    p2.addText(eq3[i], {
      x: cx + 0.12, y: 9.48, w: 1.04, h: 0.40,
      fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true,
    });
    kit.addSignBox(p2, pres, L, cx + 1.22, 9.48, 0.40, "");
  });

  p2.addNotes(
    "Page 2 - Classwork (#2-#3):\n" +
    "- #2 (fixed prompt + fixed Option 6): Correct front photo is row 2 right (Red Square | Blue Triangle | Green Triangle).\n" +
    "- #3: 4+6=10 (whole=10, parts=4,6), 10-3=7 (whole=10, parts=3,7), 10-2=8 (whole=10, parts=2,8)."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #4 Triangle Pattern + #5 Identical 3x3 Grids
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 4, "Continue the pattern:");
  kit.addCard(p3, pres, L, tx, 1.44, cardW, 2.26);
  kit.addImageFit(p3, path.join(A43, "p4_pattern_grid.png"), tx + 0.14, 1.60, cardW - 0.28, 1.94);

  kit.addHLine(p3, pres, L, g3.cx, 3.92, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 4.10, g3.cw, 5,
    "Are there any identical shapes in the picture? How are they the same? How are they different? Draw one shape on the blank grid:"
  );
  kit.addCard(p3, pres, L, tx, 4.66, cardW, 4.90);

  // 5 3x3 colored grids matching L43 Slide 5 verbatim + blank 3x3 grid for drawing
  const G1 = [["FFFFFF","FACC15","FACC15"],["FFFFFF","FFFFFF","EF4444"],["16A34A","16A34A","FFFFFF"]];
  const G2 = [["16A34A","16A34A","EF4444"],["FFFFFF","FFFFFF","FACC15"],["FFFFFF","FFFFFF","FACC15"]];
  const G3 = [["FACC15","FFFFFF","FFFFFF"],["FACC15","FFFFFF","EF4444"],["16A34A","16A34A","FFFFFF"]];
  const G4 = [["FFFFFF","EF4444","FFFFFF"],["FACC15","FFFFFF","16A34A"],["FACC15","FFFFFF","16A34A"]];
  const G5 = [["FACC15","FFFFFF","EF4444"],["FACC15","16A34A","FFFFFF"],["16A34A","FFFFFF","FACC15"]];

  drawGrid3x3(p3, pres, tx + 0.44, 5.02, 1.42, G1);
  drawGrid3x3(p3, pres, tx + 2.58, 5.02, 1.42, G2);
  drawGrid3x3(p3, pres, tx + 4.72, 5.02, 1.42, G3);

  drawGrid3x3(p3, pres, tx + 0.44, 7.20, 1.42, G4);
  drawGrid3x3(p3, pres, tx + 2.58, 7.20, 1.42, G5);
  drawGrid3x3(p3, pres, tx + 4.72, 7.20, 1.42, null); // Blank 3x3 grid for kids to draw on!

  p3.addNotes(
    "Page 3 - Classwork (#4-#5):\n" +
    "- #4: Small red triangle (1x1), medium yellow (2x2), large green (3x3) repeat.\n" +
    "- #5: None of the 5 grids are strictly identical (same 3x3 size and same color palette: 2 yellow, 1 red, 2 green - top-left has top-left yellow pair while top-right has top-right yellow pair; middle-top rotates the block). Use the blank 3x3 grid to copy or invent one."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #6) Whole or Part + NL + HW #2 (orig #7) Gnome Pattern
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1,
    "What is missing in each equality, the whole or a part? Write the missing numbers and check on the number line:",
    { isChallenge: isAdv }
  );
  kit.addCard(p5, pres, L, tx, 1.54, cardW, 3.60);

  // 9 + [] = 10 | 10 - [] = 7 | [] + 5 = 10 | [] - 8 = 2
  const drawMissingRow = (ex, ey, tok1, op, tok2, eqRes) => {
    const sz = 0.42;
    const put = (v, px) => {
      if (v === "") kit.addSignBox(p5, pres, L, px, ey, sz, "");
      else p5.addText(v, { x: px, y: ey, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    };
    put(tok1, ex);
    p5.addText(op, { x: ex + 0.42, y: ey, w: 0.24, h: sz, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    put(tok2, ex + 0.66);
    p5.addText(`=  ${eqRes}`, { x: ex + 1.12, y: ey, w: 0.72, h: sz, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: L.heading, align: "left", valign: "middle", margin: 0, isTextBox: true });
  };
  drawMissingRow(tx + 0.76, 1.84, "9",  "+", "", "10");
  drawMissingRow(tx + 3.84, 1.84, "10", "−", "", "7");
  drawMissingRow(tx + 0.76, 2.66, "",   "+", "5", "10");
  drawMissingRow(tx + 3.84, 2.66, "",   "−", "8", "2");

  kit.addImageFit(p5, path.join(A41, "p4_nl_0_10.png"), tx + 0.66, 3.60, 5.28, 1.24);

  kit.addHLine(p5, pres, L, g5.cx, 5.40, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 5.60, g5.cw, 2, "Continue the pattern:");
  kit.addCard(p5, pres, L, tx, 6.08, cardW, 2.34);
  kit.addImageFit(p5, path.join(A43, "p7_pattern_grid.png"), tx + 0.14, 6.30, cardW - 0.28, 1.90);

  p5.addNotes(
    "Page 5 - Homework (#1-#2):\n" +
    "- HW #1 (orig #6): 9+[1]=10 (part), 10-[3]=7 (part), [5]+5=10 (part), [10]-8=2 (whole).\n" +
    "- HW #2 (orig #7): Trace and alternate red-hat and purple-hat elf faces across the grid."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson43_Pyramid_Cone_and_Cylinder_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

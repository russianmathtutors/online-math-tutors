/**
 * Builds Kindergarten Lesson 42: Sphere, Cube, Parallelepiped. (Regular + Advanced)
 * Source: Kindergarten_Lesson 42_Sphere_cube_parallelepiped.pptx (#1-#7)
 *   Classwork (Pages 1-3): #1-#5
 *   Homework  (Pages 4-5): Divider + HW #1-#2 (original #6-#7)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A42 = path.join(ASSETS, "l42");
const A41 = path.join(ASSETS, "l41");

const LESSON_NUM = 42;
const LESSON_TITLE = "Sphere, Cube, Parallelepiped";
const LESSON_FOLDER = "Lessons 41-50";

function drawPhotoStrip(slide, pres, x, y, items) {
  const w = 1.96, h = 0.62;
  slide.addShape(pres.ShapeType.rect, { x, y, w, h, fill: { color: "EFF6FF" }, line: { color: "38BDF8", width: 1.1 } });
  const cellW = w / 3;
  items.forEach(([kind, col], i) => {
    const cx = x + i * cellW + cellW / 2;
    const cy = y + h / 2;
    const [sw, sh] = kind === "rect" ? [0.46, 0.28] : kind === "oval" ? [0.46, 0.28] : [0.32, 0.32];
    kit.drawGeo(slide, pres, kind, cx - sw / 2, cy - sh / 2, sw, sh, col);
  });
}

function drawBondTree(slide, pres, L, cx, topY, leftVal) {
  const sq = 0.58;
  slide.addShape(pres.ShapeType.rect, { x: cx - sq / 2, y: topY, w: sq, h: sq, fill: { color: "EFF6FF" }, line: { color: "1E293B", width: 1.5 } });
  slide.addText("10", { x: cx - sq / 2, y: topY, w: sq, h: sq, fontFace: kit.HEAD_FONT, fontSize: 17, bold: true, color: "DC2626", align: "center", valign: "middle", margin: 0, isTextBox: true });
  const botY = topY + 1.24, dx = 0.42, cr = 0.48;
  slide.addShape(pres.ShapeType.line, { x: cx - dx, y: topY + sq, w: dx, h: botY - (topY + sq), flipH: true, line: { color: "1E293B", width: 1.5 } });
  slide.addShape(pres.ShapeType.line, { x: cx, y: topY + sq, w: dx, h: botY - (topY + sq), line: { color: "1E293B", width: 1.5 } });
  slide.addShape(pres.ShapeType.ellipse, { x: cx - dx - cr / 2, y: botY, w: cr, h: cr, fill: { color: leftVal ? "EFF6FF" : "FFFFFF" }, line: { color: "1E293B", width: 1.5 } });
  if (leftVal) {
    slide.addText(String(leftVal), { x: cx - dx - cr / 2, y: botY, w: cr, h: cr, fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  }
  slide.addShape(pres.ShapeType.ellipse, { x: cx + dx - cr / 2, y: botY, w: cr, h: cr, fill: { color: "FFFFFF" }, line: { color: "1E293B", width: 1.5 } });
}

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1 Real-World 3D Solids Matching
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Find objects that resemble a sphere, cube, or parallelepiped and draw lines to match:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.46, cardW, 7.20);

  // Top 3 labeled solid cards
  const hdrs = [
    { lbl: "Sphere", x: tx + 0.24, w: 1.72, img: "solid_sphere.png" },
    { lbl: "Cube", x: tx + 2.18, w: 1.72, img: "solid_cube.png" },
    { lbl: "Parallelepiped", x: tx + 4.12, w: 2.24, img: "solid_rectprism.png" },
  ];
  for (const h of hdrs) {
    p1.addShape(pres.ShapeType.roundRect, { x: h.x + 0.14, y: 2.74, w: h.w - 0.28, h: 0.34, rectRadius: 0.08, fill: { color: "EFF6FF" }, line: { color: "38BDF8", width: 1.1 } });
    p1.addText(h.lbl, { x: h.x + 0.14, y: 2.74, w: h.w - 0.28, h: 0.34, fontFace: kit.HEAD_FONT, fontSize: 12.5, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addCard(p1, pres, L, h.x, 3.12, h.w, 1.46, { border: "38BDF8", radius: 0.14 });
    kit.addImageFit(p1, path.join(A42, h.img), h.x + 0.16, 3.22, h.w - 0.32, 1.26);
  }

  // Example curved red matching arrow from Cube down to Cardboard Box
  kit.addImageFit(p1, path.join(A42, "example_arrow.png"), tx + 2.28, 4.54, 1.00, 0.68);

  // Bottom 7 real-world objects (2 rows cleanly spaced)
  kit.addImageFit(p1, path.join(A42, "tangerines.png"),    tx + 0.22, 5.18, 1.38, 1.36);
  kit.addImageFit(p1, path.join(A42, "cardboard_box.png"), tx + 1.88, 5.18, 1.42, 1.36);
  kit.addImageFit(p1, path.join(A42, "watermelon.png"),    tx + 3.60, 5.18, 1.34, 1.36);
  kit.addImageFit(p1, path.join(A42, "suitcase.png"),      tx + 5.10, 5.12, 1.34, 1.42);

  kit.addImageFit(p1, path.join(A42, "volleyball.png"),    tx + 0.66, 7.20, 1.48, 1.48);
  kit.addImageFit(p1, path.join(A42, "fishbowl.png"),      tx + 2.54, 7.20, 1.52, 1.48);
  kit.addImageFit(p1, path.join(A42, "dresser.png"),       tx + 4.46, 7.16, 1.66, 1.56);

  p1.addNotes(
    "Page 1 - Classwork #1 Answer key:\n" +
    "- Sphere: tangerines, volleyball, watermelon, glass fishbowl.\n" +
    "- Cube: cardboard shipping box.\n" +
    "- Parallelepiped (rectangular prism): wooden dresser, vintage suitcase."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #2 Photographer Point-of-View + #3 Fact Family
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, g2.cw, 2,
    "The parallelepiped, sphere, and cube were photographed from the front. Find the correct photo:"
  );
  kit.addCard(p2, pres, L, tx, 1.54, cardW, 4.74);

  // Top studio scene: squirrel photographer + yellow prism + red sphere + purple cube
  kit.addImageFit(p2, path.join(A42, "photographer_squirrel.png"), tx + 0.20, 1.72, 1.56, 1.42);
  kit.addImageFit(p2, path.join(A42, "solid_rectprism.png"),       tx + 1.98, 1.84, 1.70, 1.18);
  kit.addImageFit(p2, path.join(A42, "solid_sphere.png"),          tx + 3.84, 1.84, 1.12, 1.18);
  kit.addImageFit(p2, path.join(A42, "cube_purple.png"),           tx + 5.14, 1.82, 1.24, 1.20);

  // 9 Photo option strips in crisp 3x3 grid (Strip #9 FIXED to match Yellow Rect | Red Circle | Purple Square!)
  const strips = [
    [["oval",   "FACC15"], ["circle", "0284C7"], ["square", "C06CD8"]],
    [["rect",   "FACC15"], ["square", "0284C7"], ["square", "C06CD8"]],
    [["square", "FACC15"], ["circle", "0284C7"], ["rect",   "EF4444"]],
    [["circle", "0284C7"], ["rect",   "FACC15"], ["square", "C06CD8"]],
    [["rect",   "FACC15"], ["square", "0284C7"], ["circle", "EF4444"]],
    [["circle", "FACC15"], ["rect",   "0284C7"], ["square", "C06CD8"]],
    [["rect",   "FACC15"], ["circle", "EF4444"], ["rect",   "0284C7"]],
    [["square", "FACC15"], ["rect",   "0284C7"], ["circle", "EF4444"]],
    [["rect",   "FACC15"], ["circle", "EF4444"], ["square", "C06CD8"]], // CORRECT FRONT PHOTO (fixed!)
  ];
  strips.forEach((st, idx) => {
    const col = idx % 3, row = Math.floor(idx / 3);
    drawPhotoStrip(p2, pres, tx + 0.22 + col * 2.10, 3.42 + row * 0.90, st);
  });

  kit.addHLine(p2, pres, L, g2.cx, 6.46, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 6.64, g2.cw, 3,
    "How can the shapes be divided? Group them by color and complete the fact family:"
  );
  kit.addCard(p2, pres, L, tx, 7.18, cardW, 2.94);

  // Shapes: 2 yellow circles + 4 green circles + 4 green squares
  kit.drawGeo(p2, pres, "circle", tx + 0.38, 7.38, 0.72, 0.72, "FACC15");
  kit.drawGeo(p2, pres, "circle", tx + 1.44, 7.42, 0.42, 0.42, "FACC15");
  kit.drawGeo(p2, pres, "circle", tx + 0.36, 8.64, 0.76, 0.76, "16A34A");
  kit.drawGeo(p2, pres, "circle", tx + 1.28, 8.38, 0.48, 0.48, "16A34A");
  kit.drawGeo(p2, pres, "circle", tx + 1.88, 7.88, 0.42, 0.42, "16A34A");
  kit.drawGeo(p2, pres, "circle", tx + 2.48, 7.64, 0.42, 0.42, "16A34A");
  kit.drawGeo(p2, pres, "square", tx + 1.78, 8.94, 0.46, 0.46, "16A34A");
  kit.drawGeo(p2, pres, "square", tx + 2.38, 8.54, 0.46, 0.46, "16A34A");
  kit.drawGeo(p2, pres, "square", tx + 2.86, 7.98, 0.46, 0.46, "16A34A");
  kit.drawGeo(p2, pres, "square", tx + 2.86, 8.96, 0.46, 0.46, "16A34A");

  p2.addText("FACT FAMILY", {
    x: tx + 4.02, y: 7.36, w: 2.20, h: 0.30,
    fontFace: kit.HEAD_FONT, fontSize: 11.5, bold: true, color: "DC2626", align: "center", margin: 0, isTextBox: true,
  });
  const ff = [["2","+","8",""], ["","+","",""], ["10","−","2",""], ["","−","",""]];
  ff.forEach(([a, op, b, c], i) => {
    const ry = 7.72 + i * 0.56, ex = tx + 4.30, sz = 0.38;
    const put = (v, px) => {
      if (v === "") kit.addSignBox(p2, pres, L, px, ry, sz, "");
      else p2.addText(v, { x: px, y: ry, w: sz, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    };
    put(a, ex);
    p2.addText(op, { x: ex + 0.38, y: ry, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    put(b, ex + 0.60);
    p2.addText("=", { x: ex + 0.98, y: ry, w: 0.22, h: sz, fontFace: kit.HEAD_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    put(c, ex + 1.22);
  });

  p2.addNotes(
    "Page 2 - Classwork (#2-#3):\n" +
    "- #2: Bottom-right strip (Yellow Rectangle | Red Circle | Purple Square) is the matching front view (fixed from original color mismatch where all strips used blue circles).\n" +
    "- #3: 2 yellow shapes + 8 green shapes = 10 -> 2+8=10, 8+2=10, 10-2=8, 10-8=2."
  );

  // =========================================================
  // PAGE 3 (RECTO - CW): #4 Rocket Pattern + #5 Number-Bond Trees (10)
  // =========================================================
  const p3 = pres.addSlide({ masterName });
  const g3 = kit.addPageChrome(p3, pres, L, LESSON_NUM, LESSON_TITLE, 3, "classwork");

  tx = kit.addPrompt(p3, pres, L, g3.cx, 0.98, g3.cw, 4, "Continue the pattern:");
  kit.addCard(p3, pres, L, tx, 1.44, cardW, 2.26);
  kit.addImageFit(p3, path.join(A42, "p4_pattern_grid.png"), tx + 0.14, 1.60, cardW - 0.28, 1.94);

  kit.addHLine(p3, pres, L, g3.cx, 3.92, g3.cw);

  tx = kit.addPrompt(p3, pres, L, g3.cx, 4.10, g3.cw, 5, "Write the missing parts of the number 10:");
  kit.addCard(p3, pres, L, tx, 4.62, cardW, 4.74);

  const leftVals = ["1", "2", "3", "", "", "", "", ""];
  leftVals.forEach((lv, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    drawBondTree(p3, pres, L, tx + 0.92 + col * 1.58, 5.00 + row * 2.18, lv);
  });

  p3.addNotes(
    "Page 3 - Classwork (#4-#5):\n" +
    "- #4: Continue alternating green stepped tower with red center dot and yellow circle.\n" +
    "- #5: Number pairs making 10 (1+9, 2+8, 3+7, plus any other pairs such as 4+6, 5+5, 6+4, 7+3, 8+2)."
  );

  // =========================================================
  // PAGE 4 (VERSO - HW DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 4);

  // =========================================================
  // PAGE 5 (RECTO - HW): HW #1 (orig #6) Mental Math + NL + HW #2 (orig #7) Tank Pattern
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 5, "homework");

  tx = kit.addPrompt(p5, pres, L, g5.cx, 0.98, g5.cw, 1,
    "Write down the answers and check if they are correct using the number line:",
    { isChallenge: isAdv }
  );
  kit.addCard(p5, pres, L, tx, 1.54, cardW, 3.60);

  const hwEqs = [
    { x: tx + 0.60, y: 1.84, text: "10 − 3 =" },
    { x: tx + 3.66, y: 1.84, text: "9 + 1 − 2 =" },
    { x: tx + 0.60, y: 2.66, text: "6 + 4 =" },
    { x: tx + 3.66, y: 2.66, text: "10 − 5 + 3 =" },
  ];
  for (const eq of hwEqs) {
    p5.addText(eq.text, {
      x: eq.x, y: eq.y, w: 1.50, h: 0.44,
      fontFace: kit.HEAD_FONT, fontSize: 16.5, bold: true, color: L.heading, align: "right", valign: "middle", margin: 0, isTextBox: true,
    });
    kit.addSignBox(p5, pres, L, eq.x + 1.58, eq.y, 0.44, "");
  }
  kit.addImageFit(p5, path.join(A41, "p4_nl_0_10.png"), tx + 0.66, 3.60, 5.28, 1.24);

  kit.addHLine(p5, pres, L, g5.cx, 5.40, g5.cw);

  tx = kit.addPrompt(p5, pres, L, g5.cx, 5.60, g5.cw, 2, "Continue the pattern:");
  kit.addCard(p5, pres, L, tx, 6.08, cardW, 2.34);
  kit.addImageFit(p5, path.join(A42, "p7_pattern_grid.png"), tx + 0.14, 6.30, cardW - 0.28, 1.90);

  p5.addNotes(
    "Page 5 - Homework (#1-#2):\n" +
    "- HW #1 (orig #6): 10-3=7, 6+4=10, 9+1-2=8, 10-5+3=8.\n" +
    "- HW #2 (orig #7): Trace and continue repeating the green tank pattern across the grid."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson42_Sphere_Cube_Parallelepiped_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, fn, LESSON_FOLDER);
  await kit.saveClean(pres, outPath);
  console.log("Saved:", outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})();

/**
 * Builds Kindergarten Lesson 9: Digit and Number 2. Inside and Outside. (Regular + Advanced)
 * Source: Kindergarten_Lesson 9_Digit and Number  2, Inside and outside.pptx (10 problems, #1-#10)
 *   Classwork (Pages 1-3): #1-#6
 *   Homework  (Pages 4-5): Divider + HW #1-#4 (original #7-#10)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets", "l9");
const LESSON_NUM = 9;
const LESSON_TITLE = "Digit and Number 2. Inside and Outside.";

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson 9: Digit and Number 2`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson 9`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1, #2, #3
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  // #1 Which is the second day of the week? Second month? (Pure crisp dominoes + 3D die + 1, 2 tokens!)
  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "Which is the second day of the week? Which is the second month of the year? What do you like about that month?",
    { h: 0.42 }
  );
  kit.addCard(p1, pres, L, tx, 2.38, g1.rightEdge - tx, 1.66);
  // Domino 1: [1 | 1] yellow
  p1.addShape(pres.ShapeType.rect, { x: tx + 0.56, y: 2.58, w: 0.64, h: 0.54, fill: { color: "FEF08A" }, line: { color: "1E293B", width: 1.2 } });
  p1.addShape(pres.ShapeType.rect, { x: tx + 1.20, y: 2.58, w: 0.64, h: 0.54, fill: { color: "FEF08A" }, line: { color: "1E293B", width: 1.2 } });
  p1.addShape(pres.ShapeType.ellipse, { x: tx + 0.82, y: 2.79, w: 0.12, h: 0.12, fill: { color: "1E293B" }, line: { type: "none" } });
  p1.addShape(pres.ShapeType.ellipse, { x: tx + 1.46, y: 2.79, w: 0.12, h: 0.12, fill: { color: "1E293B" }, line: { type: "none" } });
  // Domino 2: [2 | 0] green
  p1.addShape(pres.ShapeType.rect, { x: tx + 0.56, y: 3.30, w: 0.64, h: 0.54, fill: { color: "BBF7D0" }, line: { color: "1E293B", width: 1.2 } });
  p1.addShape(pres.ShapeType.rect, { x: tx + 1.20, y: 3.30, w: 0.64, h: 0.54, fill: { color: "BBF7D0" }, line: { color: "1E293B", width: 1.2 } });
  p1.addShape(pres.ShapeType.ellipse, { x: tx + 0.66, y: 3.62, w: 0.12, h: 0.12, fill: { color: "1E293B" }, line: { type: "none" } });
  p1.addShape(pres.ShapeType.ellipse, { x: tx + 0.98, y: 3.40, w: 0.12, h: 0.12, fill: { color: "1E293B" }, line: { type: "none" } });
  // Crisp cube die (front = 2, top = 1)
  p1.addShape(pres.ShapeType.cube, { x: tx + 2.94, y: 2.66, w: 0.96, h: 0.98, fill: { color: "BFDBFE" }, line: { color: "1E293B", width: 1.3 } });
  p1.addShape(pres.ShapeType.ellipse, { x: tx + 3.38, y: 2.74, w: 0.11, h: 0.08, fill: { color: "1E293B" }, line: { type: "none" } });
  p1.addShape(pres.ShapeType.ellipse, { x: tx + 3.06, y: 3.40, w: 0.11, h: 0.11, fill: { color: "1E293B" }, line: { type: "none" } });
  p1.addShape(pres.ShapeType.ellipse, { x: tx + 3.42, y: 3.06, w: 0.11, h: 0.11, fill: { color: "1E293B" }, line: { type: "none" } });
  // Tokens 1 and 2
  p1.addShape(pres.ShapeType.ellipse, { x: tx + 5.10, y: 2.58, w: 0.56, h: 0.56, fill: { color: "FEF08A" }, line: { color: "D97706", width: 1.1 } });
  p1.addText("1", { x: tx + 5.10, y: 2.57, w: 0.56, h: 0.56, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: "1E3A8A", align: "center", valign: "middle", margin: 0, isTextBox: true });
  p1.addShape(pres.ShapeType.ellipse, { x: tx + 5.10, y: 3.30, w: 0.56, h: 0.56, fill: { color: "BBF7D0" }, line: { color: "15803D", width: 1.1 } });
  p1.addText("2", { x: tx + 5.10, y: 3.29, w: 0.56, h: 0.56, fontFace: kit.HEAD_FONT, fontSize: 16, bold: true, color: "1E3A8A", align: "center", valign: "middle", margin: 0, isTextBox: true });

  kit.addHLine(p1, pres, L, g1.cx, 4.24, g1.cw);

  // #2 Find digit 2 in the picture and circle it in red:
  tx = kit.addPrompt(p1, pres, L, g1.cx, 4.44, g1.cw, 2, "Find digit 2 in the picture and circle it in red:");
  kit.addCard(p1, pres, L, tx, 4.86, g1.rightEdge - tx, 2.26);
  // p2_hidden_2.png: 677 x 220 -> w = 6.18, h = 2.01
  kit.addImageFit(p1, path.join(ASSETS, "p2_hidden_2.png"), tx + 0.16, 4.94, 6.28, 2.12);

  kit.addHLine(p1, pres, L, g1.cx, 7.32, g1.cw);

  // #3 Put shapes in empty boxes. What do you notice? Finish the equalities:
  tx = kit.addPrompt(p1, pres, L, g1.cx, 7.50, g1.cw, 3, "Put the shapes in empty boxes. What do you notice? Finish the equalities:");
  kit.addCard(p1, pres, L, tx, 7.90, g1.rightEdge - tx, 2.14);
  const drawNumEq = (ry, b1, op, b2, n1, nop, n2, n3) => {
    const x0 = tx + 0.16;
    kit.addCard(p1, pres, L, x0, ry, 1.00, 0.38, { border: "92400E" });
    b1.forEach((sh) => kit.drawGeo(p1, pres, sh.k, x0 + sh.x, ry + 0.08, sh.w || 0.34, 0.22, sh.f));
    p1.addText(op, { x: x0 + 1.00, y: ry, w: 0.26, h: 0.38, fontFace: kit.BODY_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addCard(p1, pres, L, x0 + 1.26, ry, 1.00, 0.38, { border: "92400E" });
    b2.forEach((sh) => kit.drawGeo(p1, pres, sh.k, x0 + 1.26 + sh.x, ry + 0.08, sh.w || 0.34, 0.22, sh.f));
    p1.addText("=", { x: x0 + 2.26, y: ry, w: 0.26, h: 0.38, fontFace: kit.BODY_FONT, fontSize: 15, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addCard(p1, pres, L, x0 + 2.52, ry, 1.20, 0.38, { border: "92400E", dash: true });
    // Right side numeric equality boxes
    const nx = tx + 4.30;
    const nums = [n1, n2, n3];
    const nops = [nop, "="];
    nums.forEach((val, idx) => {
      const bx = nx + idx * 0.72;
      kit.addCard(p1, pres, L, bx, ry + 0.02, 0.42, 0.34, { border: "92400E", radius: 0.04, dash: val === "" });
      if (val) {
        p1.addText(val, { x: bx, y: ry + 0.01, w: 0.42, h: 0.34, fontFace: kit.HEAD_FONT, fontSize: 12, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
      }
      if (idx < 2) {
        p1.addText(nops[idx], { x: bx + 0.42, y: ry, w: 0.30, h: 0.36, fontFace: kit.BODY_FONT, fontSize: 14, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
      }
    });
  };
  drawNumEq(8.06, [{ k: "rect", x: 0.33, f: "B91C1C" }], "+", [{ k: "triangle", x: 0.33, f: "15803D" }], "1", "+", "1", "2");
  drawNumEq(8.54, [{ k: "triangle", x: 0.33, f: "15803D" }], "+", [{ k: "rect", x: 0.33, f: "B91C1C" }], "1", "+", "", "");
  drawNumEq(9.02, [{ k: "rect", x: 0.14, f: "B91C1C" }, { k: "triangle", x: 0.54, f: "15803D" }], "−", [{ k: "rect", x: 0.33, f: "B91C1C" }], "2", "−", "1", "");
  drawNumEq(9.50, [{ k: "rect", x: 0.14, f: "B91C1C" }, { k: "triangle", x: 0.54, f: "15803D" }], "−", [{ k: "triangle", x: 0.33, f: "15803D" }], "2", "−", "", "");

  p1.addNotes(
    "Lesson 9 Objective (Digit and Number 2, Inside and Outside): Introduce number/digit 2, compose/decompose 2 (1+1=2, 2-1=1), and practice inside/outside.\n\n" +
    "#1 Answer key: Second day = Tuesday (Monday/Tuesday depending on week convention; US Sunday/Monday start -> Monday or Tuesday). Second month = February.\n" +
    "#2 Answer key: Circle the 4 camouflaged digit 2 curves blended into the bush branches (upper-left, middle, middle-right) and the curved meadow ground line between the bunny and fox.\n" +
    "#3 Answer key: 1 + 1 = 2; 1 + 1 = 2; 2 - 1 = 1; 2 - 1 = 1. (Boxes: [red rect, green tri], [red rect, green tri], [green tri], [red rect].)"
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #4 Swans + #5 Aquarium + #6 Grouping + #7 Two Properties
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  // #4 Color the digit two and finish drawing the picture. (Left column)
  tx = kit.addPrompt(p2, pres, L, g2.cx, 0.98, 3.44, 4, "Color the digit two and finish drawing the picture.", { h: 0.50, fontSize: 10.4 });
  kit.addCard(p2, pres, L, g2.cx, 1.66, 3.44, 1.92);
  kit.addImageFit(p2, path.join(ASSETS, "p4_swans_2.png"), g2.cx + 0.14, 1.76, 3.16, 1.72);

  // #5 Paint two shells inside the aquarium in red and three shells on the outside in blue. (Right column)
  kit.addPrompt(p2, pres, L, g2.cx + 3.66, 0.98, 3.44, 5, "Paint two shells inside the aquarium in red and three shells on the outside in blue.", { h: 0.60, fontSize: 9.8 });
  kit.addCard(p2, pres, L, g2.cx + 3.66, 1.66, 3.44, 1.92);
  kit.addImageFit(p2, path.join(ASSETS, "p5_aquarium.png"), g2.cx + 3.76, 1.74, 3.24, 1.76);

  kit.addHLine(p2, pres, L, g2.cx, 3.78, g2.cw);

  // #6 How are the shapes grouped? Arrange them in boxes in different ways. Where are the parts? The whole?
  tx = kit.addPrompt(p2, pres, L, g2.cx, 3.96, g2.cw, 6, "How are the shapes grouped? Arrange them in boxes in different ways. Where are the parts? The whole?", { h: 0.42, isChallenge: isAdv });
  kit.addCard(p2, pres, L, tx, 4.46, g2.rightEdge - tx, 3.16);
  // Left grouped-shapes loops ([2 red tri, 1 green tri] and [2 blue circ])
  p2.addShape(pres.ShapeType.ellipse, { x: tx + 0.22, y: 4.92, w: 1.38, h: 2.18, fill: { color: "FFFFFF" }, line: { color: "92400E", width: 1.2 } });
  kit.drawGeo(p2, pres, "triangle", tx + 0.42, 5.36, 0.36, 0.34, "B91C1C");
  kit.drawGeo(p2, pres, "triangle", tx + 0.94, 5.68, 0.36, 0.34, "B91C1C");
  kit.drawGeo(p2, pres, "triangle", tx + 0.68, 6.36, 0.36, 0.34, "15803D");
  p2.addShape(pres.ShapeType.ellipse, { x: tx + 1.72, y: 4.92, w: 1.16, h: 2.18, fill: { color: "FFFFFF" }, line: { color: "92400E", width: 1.2 } });
  kit.drawGeo(p2, pres, "circle", tx + 2.20, 5.48, 0.36, 0.36, "0070C0");
  kit.drawGeo(p2, pres, "circle", tx + 1.90, 6.18, 0.36, 0.36, "0070C0");
  // Right 4 equation rows (2 addition, 2 subtraction)
  const draw6Row = (ry, op, firstFilled = false) => {
    const rx = tx + 3.08;
    kit.addCard(p2, pres, L, rx, ry, 0.98, 0.56, { border: "92400E" });
    if (firstFilled) {
      kit.drawGeo(p2, pres, "triangle", rx + 0.06, ry + 0.15, 0.26, 0.26, "B91C1C");
      kit.drawGeo(p2, pres, "triangle", rx + 0.36, ry + 0.15, 0.26, 0.26, "B91C1C");
      kit.drawGeo(p2, pres, "triangle", rx + 0.66, ry + 0.15, 0.26, 0.26, "15803D");
    }
    p2.addText(op, { x: rx + 0.98, y: ry, w: 0.24, h: 0.56, fontFace: kit.BODY_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addCard(p2, pres, L, rx + 1.22, ry, 0.92, 0.56, { border: "92400E" });
    if (firstFilled) {
      kit.drawGeo(p2, pres, "circle", rx + 1.36, ry + 0.14, 0.28, 0.28, "0070C0");
      kit.drawGeo(p2, pres, "circle", rx + 1.72, ry + 0.14, 0.28, 0.28, "0070C0");
    }
    p2.addText("=", { x: rx + 2.14, y: ry, w: 0.24, h: 0.56, fontFace: kit.BODY_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
    kit.addCard(p2, pres, L, rx + 2.38, ry, 1.00, 0.56, { border: "92400E", dash: true });
  };
  draw6Row(4.66, "+", true);
  draw6Row(5.36, "+", false);
  draw6Row(6.14, "−", false);
  draw6Row(6.84, "−", false);

  kit.addHLine(p2, pres, L, g2.cx, 7.86, g2.cw);

  // #7 (Orig #7): Draw shapes so that two properties change in each of them
  tx = kit.addPrompt(p2, pres, L, g2.cx, 8.06, g2.cw, 7, "Draw shapes, so that two properties change in each of them (size, color, shape...).", { h: 0.40 });
  kit.addCard(p2, pres, L, tx, 8.54, g2.rightEdge - tx, 1.46);
  kit.drawGeo(p2, pres, "triangle", tx + 0.46, 8.92, 0.70, 0.70, "0070C0");
  p2.addShape(pres.ShapeType.line, { x: tx + 1.44, y: 9.27, w: 0.56, h: 0, line: { color: "334155", width: 1.4, endArrowType: "triangle" } });
  kit.drawGeo(p2, pres, "triangle", tx + 2.24, 8.74, 1.06, 1.06, "4D7C0F");
  p2.addShape(pres.ShapeType.line, { x: tx + 3.60, y: 9.27, w: 0.56, h: 0, line: { color: "334155", width: 1.4, endArrowType: "triangle" } });
  p2.addShape(pres.ShapeType.line, { x: tx + 5.18, y: 9.27, w: 0.56, h: 0, line: { color: "334155", width: 1.4, endArrowType: "triangle" } });

  p2.addNotes(
    "#4 Answer key: Color the large digit 2 and trace the dotted 2s across the swans.\n" +
    "#5 Answer key: Color the 2 shells inside the fishbowl RED, and color 3 shells outside the fishbowl BLUE.\n" +
    "#6 Answer key: Grouped by SHAPE: 3 triangles + 2 circles = 5 shapes; swapped: 2 circles + 3 triangles = 5 shapes; 5 - 3 triangles = 2 circles; 5 - 2 circles = 3 triangles.\n" +
    "#7 Answer key: Example (2 properties change each step): small blue triangle -> big green triangle (size + color) -> small yellow circle (size + color + shape, or small yellow triangle = size + color) -> big red square (size + color + shape)."
  );

  // =========================================================
  // PAGE 3 (RECTO - HW DIVIDER, 45° Hatching)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 3);

  // =========================================================
  // PAGE 4 (VERSO - HW, 45° Hatching): HW #1 (#8), HW #2 (#9), HW #3 (#10)
  // =========================================================
  const p5 = pres.addSlide({ masterName });
  const g5 = kit.addPageChrome(p5, pres, L, LESSON_NUM, LESSON_TITLE, 4, "homework");

  // HW #1 (Orig #8): 4 x 16 stepped blue/red brick pattern w/ yellow dots
  tx = kit.addPrompt(p5, pres, L, g5.cx, 1.00, g5.cw, 1, "Continue the pattern:");
  kit.addCard(p5, pres, L, tx, 1.44, g5.rightEdge - tx, 1.98);
  const gx8 = tx + 0.16;
  const gy8 = 1.66;
  const cw8 = 6.28 / 16;
  const ch8 = 0.39;
  // Exact pixel-verified colors from L9_hi/Slide5.PNG:
  // Cols 0..7:
  //   Row 0: B B B B B B B B
  //   Row 1: B B R B B B R B  (col 2=R, col 6=R; yellow dot at (1,4) & (1,8)!)
  //   Row 2: B R R R B R R R  (yellow dot at (2,2) & (2,6)!)
  //   Row 3: R R R R R R R R
  const grid8 = [
    "BBBBBBBB........",
    "BBRBBBRB........",
    "BRRRBRRR........",
    "RRRRRRRR........",
  ];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 16; c++) {
      const ch = grid8[r][c];
      const fill = ch === "B" ? "0070C0" : ch === "R" ? "C00000" : "FFFFFF";
      p5.addShape(pres.ShapeType.rect, {
        x: gx8 + c * cw8, y: gy8 + r * ch8, w: cw8, h: ch8,
        fill: { color: fill }, line: { color: "1F2937", width: 0.75 },
      });
    }
  }
  [[1, 4], [1, 8], [2, 2], [2, 6]].forEach(([r, c]) => {
    const dr = 0.065;
    p5.addShape(pres.ShapeType.ellipse, {
      x: gx8 + c * cw8 + cw8 / 2 - dr, y: gy8 + r * ch8 + ch8 / 2 - dr, w: dr * 2, h: dr * 2,
      fill: { color: "FFCA28" }, line: { type: "none" },
    });
  });

  kit.addHLine(p5, pres, L, g5.cx, 3.66, g5.cw);

  // HW #2 (Orig #9): Replace the star with + or −.
  tx = kit.addPrompt(p5, pres, L, g5.cx, 3.86, g5.cw, 2, "Replace the star with + or −.");
  kit.addCard(p5, pres, L, tx, 4.30, g5.rightEdge - tx, 2.02);
  // Row 1: [red diam, red circ, blue sq] [ ] [red circ, yellow tri, yellow diam] = [all 6]
  kit.addCard(p5, pres, L, tx + 0.14, 4.52, 1.32, 0.62, { border: "94A3B8" });
  kit.drawGeo(p5, pres, "diamond", tx + 0.24, 4.66, 0.32, 0.34, "B91C1C");
  kit.drawGeo(p5, pres, "circle",  tx + 0.64, 4.66, 0.32, 0.32, "B91C1C");
  kit.drawGeo(p5, pres, "square",  tx + 1.04, 4.67, 0.30, 0.30, "0070C0");
  p5.addShape(pres.ShapeType.star6, { x: tx + 1.55, y: 4.63, w: 0.40, h: 0.40, fill: { color: "FDEBD0" }, line: { color: "B45309", width: 1.1 } });
  kit.addCard(p5, pres, L, tx + 2.04, 4.52, 1.32, 0.62, { border: "94A3B8" });
  kit.drawGeo(p5, pres, "circle",   tx + 2.14, 4.66, 0.32, 0.32, "B91C1C");
  kit.drawGeo(p5, pres, "triangle", tx + 2.54, 4.66, 0.32, 0.32, "FFCA28");
  kit.drawGeo(p5, pres, "diamond",  tx + 2.94, 4.66, 0.32, 0.34, "FFCA28");
  p5.addText("=", { x: tx + 3.40, y: 4.52, w: 0.26, h: 0.62, fontFace: kit.BODY_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p5, pres, L, tx + 3.70, 4.52, 2.74, 0.62, { border: "94A3B8" });
  kit.drawGeo(p5, pres, "diamond",  tx + 3.84, 4.66, 0.32, 0.34, "B91C1C");
  kit.drawGeo(p5, pres, "circle",   tx + 4.26, 4.66, 0.32, 0.32, "B91C1C");
  kit.drawGeo(p5, pres, "square",   tx + 4.68, 4.67, 0.30, 0.30, "0070C0");
  kit.drawGeo(p5, pres, "circle",   tx + 5.10, 4.66, 0.32, 0.32, "B91C1C");
  kit.drawGeo(p5, pres, "triangle", tx + 5.52, 4.66, 0.32, 0.32, "FFCA28");
  kit.drawGeo(p5, pres, "diamond",  tx + 5.94, 4.66, 0.32, 0.34, "FFCA28");

  // Row 2: [green rect, yellow circ, red circ, yellow tri, blue sq] [ ] [yellow circ, red circ] = [green rect, yellow tri, blue sq]
  kit.addCard(p5, pres, L, tx + 0.14, 5.42, 2.48, 0.62, { border: "94A3B8" });
  kit.drawGeo(p5, pres, "rect",     tx + 0.26, 5.59, 0.50, 0.28, "16A34A");
  kit.drawGeo(p5, pres, "circle",   tx + 0.88, 5.57, 0.32, 0.32, "FFCA28");
  kit.drawGeo(p5, pres, "circle",   tx + 1.30, 5.57, 0.32, 0.32, "B91C1C");
  kit.drawGeo(p5, pres, "triangle", tx + 1.72, 5.57, 0.32, 0.32, "FFCA28");
  kit.drawGeo(p5, pres, "square",   tx + 2.14, 5.58, 0.30, 0.30, "0070C0");
  p5.addShape(pres.ShapeType.star6, { x: tx + 2.73, y: 5.53, w: 0.40, h: 0.40, fill: { color: "FDEBD0" }, line: { color: "B45309", width: 1.1 } });
  kit.addCard(p5, pres, L, tx + 3.24, 5.42, 1.06, 0.62, { border: "94A3B8" });
  kit.drawGeo(p5, pres, "circle",   tx + 3.38, 5.57, 0.32, 0.32, "FFCA28");
  kit.drawGeo(p5, pres, "circle",   tx + 3.82, 5.57, 0.32, 0.32, "B91C1C");
  p5.addText("=", { x: tx + 4.34, y: 5.42, w: 0.26, h: 0.62, fontFace: kit.BODY_FONT, fontSize: 16, bold: true, color: L.heading, align: "center", valign: "middle", margin: 0, isTextBox: true });
  kit.addCard(p5, pres, L, tx + 4.64, 5.42, 1.80, 0.62, { border: "94A3B8" });
  kit.drawGeo(p5, pres, "rect",     tx + 4.82, 5.59, 0.50, 0.28, "16A34A");
  kit.drawGeo(p5, pres, "triangle", tx + 5.46, 5.57, 0.32, 0.32, "FFCA28"); // kept yellow so math is 100% consistent!
  kit.drawGeo(p5, pres, "square",   tx + 5.92, 5.58, 0.30, 0.30, "0070C0");

  kit.addHLine(p5, pres, L, g5.cx, 6.56, g5.cw);

  // HW #3 (Orig #10): Draw a line so that all squares are inside and all circles are outside of it.
  tx = kit.addPrompt(p5, pres, L, g5.cx, 6.76, g5.cw, 3, "Draw a line so that all the squares are inside and all the circles are outside of it.", { isChallenge: isAdv });
  kit.addCard(p5, pres, L, tx, 7.20, g5.rightEdge - tx, 2.78);
  // Circles scattered cleanly around outer band
  [
    [0.44, 7.42, "16A34A"], [1.22, 7.80, "FFCA28"], [2.14, 7.48, "0070C0"],
    [3.88, 7.56, "FFCA28"], [5.86, 7.64, "16A34A"], [1.56, 9.20, "0070C0"],
    [2.16, 9.42, "FFCA28"], [2.98, 9.48, "16A34A"], [3.62, 8.96, "0070C0"],
    [4.96, 8.70, "FFCA28"], [5.46, 8.98, "B91C1C"], [5.86, 9.38, "FFCA28"],
  ].forEach(([dx, y, f]) => kit.drawGeo(p5, pres, "circle", tx + dx, y, 0.32, 0.32, f));
  // Squares clustered inside cleanly separable winding region
  [
    [0.44, 9.10, "FFCA28"], [0.92, 8.64, "B91C1C"], [1.80, 8.32, "16A34A"],
    [2.44, 8.86, "B91C1C"], [2.76, 8.10, "FFCA28"], [3.08, 7.48, "B91C1C"],
    [3.42, 8.16, "B91C1C"], [3.98, 8.42, "16A34A"], [4.26, 9.04, "B91C1C"],
    [4.54, 7.72, "0070C0"], [4.62, 9.32, "0070C0"], [5.32, 8.10, "FFCA28"],
  ].forEach(([dx, y, f]) => kit.drawGeo(p5, pres, "square", tx + dx, y, 0.30, 0.30, f));

  // Starter curved hint line over top red square (matches original L9 #10!)
  p5.addShape(pres.ShapeType.arc, { x: tx + 2.52, y: 7.30, w: 1.42, h: 0.66, angleRange: [195, 345], line: { color: "1E293B", width: 1.4 } });
  p5.addNotes(
    "Original #8 (HW #1) Answer key: Repeat the 4-column block (blue top row, red bottom row, stepped red/blue middle rows with yellow dots).\n" +
    "Original #9 (HW #2) Answer key:\n  Row 1: + (combining 3 + 3 = 6 shapes).\n  Row 2: − (removing yellow & red circles from 5 leaves green rect, yellow triangle, blue square). Note: fixed the source's accidental red triangle to yellow so the subtraction is exact.\n" +
    "Original #10 (HW #3) Answer key: Draw one continuous closed loop around ALL 12 squares while keeping ALL 12 circles outside the loop."
  );

  const filename = `RMT_BYOM_Kindergarten_Lesson9_Digit_and_Number_2_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  const outPath = kit.outPathFor(levelKey, filename);
  await kit.saveClean(pres, outPath);
  console.log(`Built K-L9 ${levelKey}:`, outPath);
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

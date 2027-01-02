/**
 * Builds Kindergarten Lesson 53: Digit and number 10. (Regular + Advanced)
 * Source: Kindergarten_Lesson 53_Digit and number 10.pptx (#1-#7)
 *   Classwork (Pages 1-3): #1-#4
 *   Homework  (Pages 4-5): Divider + HW #1-#3 (orig #5-#7)
 */
const path = require("path");
const kit = require("./k_workbook_kit");

const ASSETS = path.join(__dirname, "k_assets");
const A53 = path.join(ASSETS, "l53");

const LESSON_NUM = 53;
const LESSON_TITLE = "Digit and number 10";
const LESSON_FOLDER = "Lessons 51-60";

async function buildLevel(levelKey) {
  const { pres, L, masterName } = kit.createPres(
    levelKey,
    `RMT Build Your Own Math - Kindergarten ${kit.LEVELS[levelKey].levelTitle}, Lesson ${LESSON_NUM}: ${LESSON_TITLE}`,
    `Kindergarten ${kit.LEVELS[levelKey].levelTitle} Workbook - Lesson ${LESSON_NUM}`
  );
  const isAdv = levelKey === "advanced";

  // =========================================================
  // PAGE 1 (RECTO - CW): Opener + #1 (0..10 Intro) + #2 (5 Colored Pots w/ Apples)
  // =========================================================
  const p1 = pres.addSlide({ masterName });
  const g1 = kit.addPageChrome(p1, pres, L, LESSON_NUM, LESSON_TITLE, 1, "classwork");
  kit.addOpener(p1, L, g1, LESSON_NUM, LESSON_TITLE);

  let tx = kit.addPrompt(p1, pres, L, g1.cx, 1.88, g1.cw, 1,
    "What is the tenth month of the year? Count from 0 to 10 and match:"
  );
  const cardW = g1.rightEdge - tx; // 6.60
  kit.addCard(p1, pres, L, tx, 2.40, cardW, 1.38);

  // 0..10 in 1 clean row across!
  for (let n = 0; n <= 10; n++) {
    const cx = tx + 0.14 + n * 0.58;
    const isTen = n === 10;
    p1.addShape(pres.ShapeType.ellipse, {
      x: cx, y: 2.82, w: 0.50, h: 0.50,
      fill: { color: isTen ? "FEF2F2" : "EFF6FF" },
      line: { color: isTen ? "DC2626" : "1E293B", width: isTen ? 1.8 : 1.1 },
    });
    p1.addText(String(n), {
      x: cx, y: 2.81, w: 0.50, h: 0.50,
      fontFace: kit.HEAD_FONT, fontSize: 15, bold: true, color: isTen ? "DC2626" : L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  }

  kit.addHLine(p1, pres, L, g1.cx, 4.02, g1.cw);

  tx = kit.addPrompt(p1, pres, L, g1.cx, 4.22, g1.cw, 2,
    "Count the apples in each pot and match each pot to the right number:"
  );
  kit.addCard(p1, pres, L, tx, 4.78, cardW, 5.14);

  // Top 3 pots (Red=8, Navy=10, Green=9), Bottom 2 pots (Orange=7, Blue=0) + Boxes (5, 10, 9, 8, 0, 6, 7)
  const pots = [
    ["pot_red.png",    tx + 0.24, 5.06],
    ["pot_navy.png",   tx + 2.38, 5.06],
    ["pot_green.png",  tx + 4.52, 5.06],
    ["pot_orange.png", tx + 1.04, 7.12],
    ["pot_blue.png",   tx + 3.74, 7.12],
  ];
  pots.forEach(([fn, px, py]) => {
    kit.addImageFit(p1, path.join(A53, fn), px, py, 1.84, 1.58);
  });

  const numCards = ["5", "10", "9", "8", "0", "6", "7"];
  numCards.forEach((v, i) => {
    kit.addSignBox(p1, pres, L, tx + 0.58 + i * 0.80, 9.16, 0.50, v);
  });

  p1.addNotes(
    "Page 1 - Classwork #1 & #2 Answer Key:\n" +
    "- #1: October is the tenth month of the year (Autumn / Fall).\n" +
    "- #2: Red pot = 8 apples, Navy pot = 10 apples, Green pot = 9 apples, Orange pot = 7 apples, Blue pot = 0 apples (draw lines to 8, 10, 9, 7, 0; 5 and 6 are unused decoys)."
  );

  // =========================================================
  // PAGE 2 (VERSO - CW): #3 (1..10 Path) + #4 (Two 4x5 Window Houses)
  // =========================================================
  const p2 = pres.addSlide({ masterName });
  const g2 = kit.addPageChrome(p2, pres, L, LESSON_NUM, LESSON_TITLE, 2, "classwork");

  tx = kit.addPrompt(p2, pres, L, g2.cx, 1.02, g2.cw, 3,
    "Connect the numbers in order from 1 to 10 so that the lines don't intersect:"
  );
  kit.addCard(p2, pres, L, tx, 1.56, cardW, 3.60);
  kit.addImageFit(p2, path.join(A53, "path_map.png"), tx + 0.14, 1.66, cardW - 0.28, 3.40);

  kit.addHLine(p2, pres, L, g2.cx, 5.40, g2.cw);

  tx = kit.addPrompt(p2, pres, L, g2.cx, 5.58, g2.cw, 4,
    "Lights were lit in 10 windows in each house. On every floor, there should be lights on. Make sure the number of lit windows in each house on each floor is different:",
    { isChallenge: isAdv }
  );
  kit.addCard(p2, pres, L, tx, 6.32, cardW, 3.62);

  kit.addImageFit(p2, path.join(A53, "girl_waving.png"), tx + 0.14, 6.96, 1.32, 2.55);
  kit.addImageFit(p2, path.join(A53, "house_4x5_blue.png"), tx + 1.56, 6.72, 2.34, 2.75);
  kit.addImageFit(p2, path.join(A53, "house_4x5_red.png"),  tx + 4.10, 6.72, 2.34, 2.75);

  p2.addNotes(
    "Page 2 - Classwork #3 & #4 Answer Key:\n" +
    "- #3: Trace continuously 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> 8 -> 9 -> 10 without crossing paths.\n" +
    "- #4: 1 + 2 + 3 + 4 = 10 lights on the 4 floors of each house, arranged in two different floor orders (for example Blue roof: 1, 2, 3, 4; Red roof: 4, 2, 1, 3)."
  );

  // =========================================================
  // PAGE 3 (HOMEWORK DIVIDER)
  // =========================================================
  kit.addHomeworkDivider(pres, masterName, L, LESSON_NUM, LESSON_TITLE, 3);

  // =========================================================
  // PAGE 4 (VERSO - HW): HW #1 (3x6 Circles) + HW #2 (5 Cat Faces) + HW #3 (6 Bowties)
  // =========================================================
  const p4 = pres.addSlide({ masterName });
  const g4 = kit.addPageChrome(p4, pres, L, LESSON_NUM, LESSON_TITLE, 4, "homework");

  tx = kit.addPrompt(p4, pres, L, g4.cx, 1.02, g4.cw, 1,
    "Circle how many: 1) small circles; 2) large circles; 3) red circles; 4) blue circles; 5) yellow circles:"
  );
  kit.addCard(p4, pres, L, tx, 1.66, cardW, 2.66);

  // Exact Key Findings: 3x6 grid:
  // R0: LB, SR, LB, LR, SB, LY
  // R1: SR, LB, LR, SR, LY, SR
  // R2: LY, SR, SB, LB, SY, SY
  const gRows = [
    [["L","B"],["S","R"],["L","B"],["L","R"],["S","B"],["L","Y"]],
    [["S","R"],["L","B"],["L","R"],["S","R"],["L","Y"],["S","R"]],
    [["L","Y"],["S","R"],["S","B"],["L","B"],["S","Y"],["S","Y"]],
  ];
  const colHex = { B: "3B82F6", R: "EF4444", Y: "FACC15" };
  gRows.forEach((row, r) => row.forEach(([sz, ch], c) => {
    const d = sz === "L" ? 0.44 : 0.25;
    const cx = tx + 0.56 + c * 0.96 - d / 2;
    const cy = 2.02 + r * 0.56 - d / 2;
    kit.drawGeo(p4, pres, "circle", cx, cy, d, d, colHex[ch]);
  }));
  ["6", "9", "5", "7", "10", "4", "8"].forEach((v, i) => {
    kit.addSignBox(p4, pres, L, tx + 0.72 + i * 0.76, 3.74, 0.44, v);
  });

  kit.addHLine(p4, pres, L, g4.cx, 4.52, g4.cw);

  tx = kit.addPrompt(p4, pres, L, g4.cx, 4.70, g4.cw, 2,
    "Compare the kittens. How are they alike and how do they differ?"
  );
  kit.addCard(p4, pres, L, tx, 5.22, cardW, 1.84);
  kit.addImageFit(p4, path.join(A53, "cat_faces_5.png"), tx + 0.16, 5.40, cardW - 0.32, 1.48);

  kit.addHLine(p4, pres, L, g4.cx, 7.26, g4.cw);

  tx = kit.addPrompt(p4, pres, L, g4.cx, 7.46, g4.cw, 3,
    "Continue the pattern:"
  );
  kit.addCard(p4, pres, L, tx, 7.98, cardW, 1.82);
  kit.addImageFit(p4, path.join(A53, "bowties_6.png"), tx + 0.16, 8.20, cardW - 0.32, 1.38);

  p4.addNotes(
    "Page 4 - Homework #1, #2 & #3 Answer Key:\n" +
    "- #1: 9 small, 9 large, 7 red, 6 blue, 5 yellow (total 18 circles; 4, 8, and 10 are decoys).\n" +
    "- #2: Kittens differ by: 1) round pupils, 2) oval eyes, 3) dark ears, 4) top mohawk tuft, 5) closed sleeping eyes.\n" +
    "- #3: Draw vertical blue stripes inside the remaining 4 bowties following the dashed arrow example."
  );

  const fn = `RMT_BYOM_Kindergarten_Lesson${LESSON_NUM}_Digit_and_Number_10_${kit.LEVELS[levelKey].levelTitle}.pptx`;
  await kit.saveClean(pres, kit.outPathFor(levelKey, fn, LESSON_FOLDER));
}

(async () => {
  await buildLevel("regular");
  await buildLevel("advanced");
  console.log(`Built L${LESSON_NUM} Regular + Advanced.`);
})();

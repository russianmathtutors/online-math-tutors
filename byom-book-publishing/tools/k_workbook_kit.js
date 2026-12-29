/**
 * Shared RMT Build Your Own Math (Kindergarten Regular & Advanced) workbook builder kit.
 * Uses strictly relative paths from __dirname so anyone can rebuild cleanly from the repo.
 *
 * Dependencies: npm install pptxgenjs jszip
 * Usage: NODE_PATH=<node_modules> node tools/build_k_l4.js
 */
const path = require("path");
const fs = require("fs");
const pptxgen = require("pptxgenjs");
const JSZip = require("jszip");

const TOOLS_DIR = __dirname;
const REPO_ROOT = path.resolve(TOOLS_DIR, "..");
const BRAND_DIR = path.join(TOOLS_DIR, "k_assets", "brand");

const HEAD_FONT = "Poppins";
const BODY_FONT = "Segoe UI";

const LEVELS = {
  regular: {
    key: "regular",
    label: "REGULAR",
    levelTitle: "Regular",
    primary: "16A961",
    primaryDark: "0B7F48",
    pillBg: "E3F5EC",
    pillFg: "0B7F48",
    heading: "0B3D59",
    ink: "0E1B2C",
    muted: "546478",
    subBg: "E3F5EC",
    subFg: "0B6B3B",
    zoneBg: "F3F8FC",
    hairline: "D2E1EE",
    inputBorder: "8FB1CF",
    starBg: "FFC83D",
    starFg: "0A1F55",
  },
  advanced: {
    key: "advanced",
    label: "ADVANCED",
    levelTitle: "Advanced",
    primary: "0F2D74",
    primaryDark: "0A1F55",
    pillBg: "0F2D74",
    pillFg: "FFC83D",
    heading: "0F2D74",
    ink: "0E1B2C",
    muted: "546478",
    subBg: "E6EEF8",
    subFg: "0F2D74",
    zoneBg: "F3F6FB",
    hairline: "CDD9EA",
    inputBorder: "8CA3C4",
    starBg: "FFC83D",
    starFg: "0A1F55",
  },
};

function outPathFor(levelKey, filename, lessonFolder = "Lessons 1-10") {
  const folder = levelKey === "regular"
    ? "Russian Math (BYOM Regular)"
    : "Russian Math (BYOM Advanced)";
  return path.join(REPO_ROOT, folder, "Kindergarten", lessonFolder, filename);
}

function createPres(levelKey, title, subject) {
  const L = LEVELS[levelKey];
  const pres = new pptxgen();
  pres.defineLayout({ name: "US_LETTER_PORTRAIT", width: 8.5, height: 11.0 });
  pres.layout = "US_LETTER_PORTRAIT";
  pres.author = "Alamin Islam Apon";
  pres.company = " ";
  pres.title = title;
  pres.subject = subject;
  pres.theme = { headFontFace: HEAD_FONT, bodyFontFace: BODY_FONT };
  pres.defineSlideMaster({
    title: `BYOM ${L.levelTitle} Blank`,
    background: { color: "FFFFFF" },
  });
  return { pres, L, masterName: `BYOM ${L.levelTitle} Blank` };
}

function addPageChrome(slide, pres, L, lessonNum, lessonTitle, pageNum, section = "classwork") {
  const verso = pageNum % 2 === 0;
  const stripW = 0.52;
  const stripX = verso ? 0.0 : 7.98;
  const cx = 0.65;
  const cw = 7.10;
  const rightEdge = cx + cw; // 7.75

  // Top header chrome (matches shipped BYOM Master Layout 2)
  slide.addImage({
    path: path.join(BRAND_DIR, "logo_color.png"),
    x: 0.65, y: 0.36, w: 1.38, h: 0.361,
  });
  slide.addShape(pres.ShapeType.line, {
    x: 2.16, y: 0.40, w: 0, h: 0.28,
    line: { color: L.hairline, width: 1.0 },
  });
  slide.addText("Build Your Own Math", {
    x: 2.30, y: 0.40, w: 2.80, h: 0.28,
    fontFace: HEAD_FONT, fontSize: 10.5, bold: true, color: L.heading,
    valign: "middle", margin: 0, isTextBox: true,
  });
  slide.addShape(pres.ShapeType.roundRect, {
    x: 6.22, y: 0.39, w: 1.53, h: 0.30, rectRadius: 0.15,
    fill: { color: L.pillBg }, line: { type: "none" },
  });
  slide.addText(L.label, {
    x: 6.22, y: 0.39, w: 1.53, h: 0.30,
    fontFace: HEAD_FONT, fontSize: 9.5, bold: true, color: L.pillFg,
    align: "center", valign: "middle", charSpacing: 0.8, margin: 0, isTextBox: true,
  });
  slide.addShape(pres.ShapeType.line, {
    x: 0.65, y: 0.84, w: 7.10, h: 0,
    line: { color: L.hairline, width: 0.85 },
  });
  slide.addShape(pres.ShapeType.line, {
    x: 0.65, y: 10.30, w: 7.10, h: 0,
    line: { color: L.hairline, width: 0.75 },
  });

  // Full-height alternating outer strip
  slide.addShape(pres.ShapeType.rect, {
    x: stripX, y: 0.0, w: stripW, h: 11.0,
    fill: { color: L.primary }, line: { type: "none" },
  });

  // Homework 45-degree white diagonal hatching (CLAUDE_WORKBOOK_DESIGN_RULES §8.11b)
  if (section === "homework") {
    const bands = [[1.04, 3.58], [8.40, 9.56]];
    for (const [yStart, yEnd] of bands) {
      for (let y = yStart; y <= yEnd - 0.12 + 1e-6; y += 0.14) {
        slide.addShape(pres.ShapeType.line, {
          x: stripX, y, w: stripW, h: stripW,
          flipV: true,
          line: { color: "FFFFFF", width: 0.8 },
        });
      }
    }
  }

  // Spine LESSON kicker + number (no spine logo or page number per Dec 16 removal)
  slide.addText("LESSON", {
    x: stripX, y: 0.22, w: stripW, h: 0.22,
    fontFace: HEAD_FONT, fontSize: 7.5, bold: true, color: "FFFFFF",
    align: "center", valign: "middle", margin: 0, isTextBox: true,
  });
  slide.addText(String(lessonNum), {
    x: stripX, y: 0.44, w: stripW, h: 0.52,
    fontFace: HEAD_FONT, fontSize: 24, bold: true, color: "FFFFFF",
    align: "center", valign: "middle", margin: 0, isTextBox: true,
  });

  slide.addText(`Grade K  ·  Lesson ${lessonNum}  ·  ${lessonTitle}`, {
    x: stripX + 0.26 - 2.30, y: 6.00 - 0.16, w: 4.60, h: 0.32,
    fontFace: HEAD_FONT, fontSize: 9.0, bold: true, color: "FFFFFF",
    align: "center", valign: "middle", margin: 0, rotate: verso ? 90 : 270, isTextBox: true,
  });

  // Main-body footer (auto-scales slightly on long titles so verso footers never wrap to 2 lines)
  const footerLeft = verso ? 1.05 : 0.65;
  const footerW = verso ? 6.82 : 7.20;
  const footerText = `Russian Math Tutors  ·  Build Your Own Math  ·  Grade K (${L.levelTitle})  ·  Lesson ${lessonNum}: ${lessonTitle}`;
  const footerFs = footerText.length > 112 ? 7.6 : footerText.length > 100 ? 8.0 : 8.5;
  slide.addText(
    footerText,
    {
      x: footerLeft, y: 10.40, w: footerW, h: 0.26,
      fontFace: BODY_FONT, fontSize: footerFs, color: L.muted,
      valign: "middle", margin: 0, isTextBox: true,
    }
  );

  return { cx, cw, rightEdge, verso };
}

function addOpener(slide, L, g, lessonNum, lessonTitle) {
  slide.addText(`Grade K  ·  Lesson ${lessonNum}`, {
    x: g.cx, y: 0.96, w: 3.00, h: 0.28,
    fontFace: HEAD_FONT, fontSize: 12, bold: true, color: L.heading,
    valign: "middle", margin: 0, isTextBox: true,
  });
  slide.addText("Name:  _______________________________", {
    x: g.cx + 3.30, y: 0.96, w: g.cw - 3.30, h: 0.28,
    fontFace: BODY_FONT, fontSize: 11, color: L.ink,
    align: "right", valign: "middle", margin: 0, isTextBox: true,
  });
  slide.addText(lessonTitle, {
    x: g.cx, y: 1.30, w: g.cw, h: 0.48,
    fontFace: HEAD_FONT, fontSize: 21, bold: true, color: L.heading,
    margin: 0, isTextBox: true,
  });
}

function addQuestionBadge(slide, pres, L, x, y, num, isChallenge = false) {
  const bg = isChallenge ? L.starBg : L.primary;
  const fg = isChallenge ? L.starFg : "FFFFFF";
  const label = isChallenge ? `${num}*` : String(num);
  const w = label.length >= 3 ? 0.44 : 0.36;
  slide.addShape(pres.ShapeType.roundRect, {
    x, y, w, h: 0.34, rectRadius: 0.07,
    fill: { color: bg }, line: { type: "none" },
  });
  slide.addText(label, {
    x, y: y - 0.01, w, h: 0.35,
    fontFace: HEAD_FONT, fontSize: label.length >= 3 ? 11.5 : 12.5, bold: true, color: fg,
    align: "center", valign: "middle", margin: 0, isTextBox: true,
  });
  return x + w + 0.14;
}

function addHomeworkDivider(pres, masterName, L, lessonNum, lessonTitle, pageNum) {
  const s = pres.addSlide({ masterName });
  addPageChrome(s, pres, L, lessonNum, lessonTitle, pageNum, "homework");
  s.addShape(pres.ShapeType.roundRect, {
    x: 0.65, y: 4.80, w: 7.10, h: 1.20, rectRadius: 0.14,
    fill: { color: L.primary }, line: { type: "none" },
  });
  s.addText("HOMEWORK", {
    x: 0.65, y: 4.80, w: 7.10, h: 1.20,
    fontFace: HEAD_FONT, fontSize: 40, bold: true, color: "FFFFFF",
    align: "center", valign: "middle", margin: 0, isTextBox: true,
  });
  s.addText("Problems for home practice", {
    x: 0.65, y: 6.20, w: 7.10, h: 0.40,
    fontFace: BODY_FONT, fontSize: 12, color: L.muted,
    align: "center", margin: 0, isTextBox: true,
  });
  s.addNotes("Homework divider page. The problems that follow are intended for home practice; teachers may still complete them in class if time permits.");
  return s;
}

function addPrompt(slide, pres, L, x, y, w, num, text, opts = {}) {
  const tx = addQuestionBadge(slide, pres, L, x, y, num, Boolean(opts.isChallenge));
  const fs = opts.fontSize || 11.6;
  const textW = x + w - tx;
  // Accurate Poppins Bold avg glyph width (~0.465 * fs / 72 in) so single-line prompts center dead-middle with the badge
  const charsPerLine = Math.floor(textW / ((fs * 0.465) / 72));
  const isSingleLine = text.length <= charsPerLine && !text.includes("\n");
  const h = isSingleLine ? 0.34 : Math.max(opts.h || 0.44, 0.42);
  slide.addText(text, {
    x: tx,
    y: isSingleLine ? y : y + 0.01,
    w: textW,
    h,
    fontFace: HEAD_FONT, fontSize: fs, bold: true, color: L.ink,
    valign: isSingleLine ? "middle" : "top",
    lineSpacing: opts.lineSpacing || 15,
    margin: 0, isTextBox: true,
  });
  return tx;
}

function addCard(slide, pres, L, x, y, w, h, opts = {}) {
  slide.addShape(pres.ShapeType.roundRect, {
    x, y, w, h, rectRadius: opts.radius || 0.08,
    fill: { color: opts.fill || "FFFFFF" },
    line: { color: opts.border || L.hairline, width: opts.borderW || 0.85, dashType: opts.dash ? "dash" : "solid" },
  });
}

function addHLine(slide, pres, L, x, y, w) {
  slide.addShape(pres.ShapeType.line, {
    x, y, w, h: 0,
    line: { color: L.hairline, width: 0.85 },
  });
}

function drawGeo(slide, pres, kind, x, y, w, h, fillColor, strokeColor = "1F2937", strokeW = 1.15) {
  const map = {
    rect: pres.ShapeType.rect,
    square: pres.ShapeType.rect,
    circle: pres.ShapeType.ellipse,
    oval: pres.ShapeType.ellipse,
    triangle: pres.ShapeType.triangle,
    diamond: pres.ShapeType.diamond,
    hexagon: pres.ShapeType.hexagon,
    trapezoid: pres.ShapeType.trapezoid,
    star: pres.ShapeType.star5,
    pentagon: pres.ShapeType.pentagon,
  };
  slide.addShape(map[kind], {
    x, y, w, h,
    fill: fillColor ? { color: fillColor } : { color: "FFFFFF" },
    line: { color: strokeColor, width: strokeW },
  });
}

function addSignBox(slide, pres, L, x, y, sz, symbol = "") {
  slide.addShape(pres.ShapeType.rect, {
    x, y, w: sz, h: sz,
    fill: { color: symbol ? "EFF6FF" : "FFFFFF" },
    line: { color: symbol ? "60A5FA" : L.inputBorder, width: 1.0, dashType: symbol ? "solid" : "dash" },
  });
  if (symbol) {
    slide.addText(symbol, {
      x, y: y - 0.01, w: sz, h: sz,
      fontFace: BODY_FONT, fontSize: Math.round(sz * 44), bold: true, color: L.heading,
      align: "center", valign: "middle", margin: 0, isTextBox: true,
    });
  }
}

async function saveClean(pres, outPath) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  await pres.writeFile({ fileName: outPath });
  const zip = await JSZip.loadAsync(fs.readFileSync(outPath));
  if (zip.files["docProps/app.xml"]) {
    let appXml = await zip.files["docProps/app.xml"].async("string");
    appXml = appXml
      .replace(/<Company>[^<]*<\/Company>/, "<Company></Company>")
      .replace(/<PresentationFormat>[^<]*<\/PresentationFormat>/, "<PresentationFormat>Letter Paper (8.5x11 in)</PresentationFormat>");
    zip.file("docProps/app.xml", appXml, { createFolders: false });
  }
  // Scrub local file paths from image descr attributes (zero username/UUID leaks!)
  for (const k of Object.keys(zip.files)) {
    if (zip.files[k].dir) {
      delete zip.files[k];
      continue;
    }
    if (k.startsWith("ppt/") && k.endsWith(".xml")) {
      let xml = await zip.files[k].async("string");
      const scrubbed = xml.replace(/descr="([^"]*)"/g, (full, val) => {
        if (!(/[\\/]/.test(val) || /^[A-Za-z]:/.test(val))) return full;
        const v = val.toLowerCase();
        if (v.includes("logo")) return 'descr="Russian Math Tutors logo"';
        return 'descr="Workbook illustration"';
      });
      if (scrubbed !== xml) zip.file(k, scrubbed, { createFolders: false });
    }
  }
  const buf = await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, buf);
}

/**
 * Read exact pixel dimensions from PNG or JPEG header (pure Node, zero extra deps).
 */
function getImageSize(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf[0] === 0x89 && buf[1] === 0x50) {
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  }
  if (buf[0] === 0xFF && buf[1] === 0xD8) {
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xFF) break;
      const marker = buf[i + 1];
      if (marker === 0xC0 || marker === 0xC2) {
        return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  return { w: 1, h: 1 };
}

/**
 * Place an image strictly preserving its true native aspect ratio inside (x, y, maxW, maxH).
 */
function addImageFit(slide, filePath, x, y, maxW, maxH, align = "center", valign = "middle") {
  const { w: iw, h: ih } = getImageSize(filePath);
  const scale = Math.min(maxW / iw, maxH / ih);
  const nw = iw * scale;
  const nh = ih * scale;
  let nx = x;
  if (align === "center") nx = x + (maxW - nw) / 2;
  else if (align === "right") nx = x + (maxW - nw);
  let ny = y;
  if (valign === "middle") ny = y + (maxH - nh) / 2;
  else if (valign === "bottom") ny = y + (maxH - nh);
  slide.addImage({ path: filePath, x: nx, y: ny, w: nw, h: nh });
  return { x: nx, y: ny, w: nw, h: nh };
}

module.exports = {
  TOOLS_DIR, REPO_ROOT, HEAD_FONT, BODY_FONT, LEVELS,
  outPathFor, createPres, addPageChrome, addOpener, addQuestionBadge,
  addHomeworkDivider, addPrompt, addCard, addHLine, drawGeo, addSignBox, saveClean, addImageFit,
};

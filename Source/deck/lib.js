// House style for Anvest decks: modern white canvas, Georgia Bold claims, Helvetica Neue evidence, high-whitespace cards.
const path = require("path");
const pptxgen = require("pptxgenjs");

const C = {
  ink: "14182B", body: "363C50", mute: "6A7084", rule: "C9CDD6", hair: "E2E4E9",
  tint: "F5F6FA", violet: "3A2C88", violetSoft: "EFEFFC", amber: "B4690E",
  redBg: "FDF2F2", redText: "B91C1C", greenBg: "ECFDF5", greenText: "047857",
  white: "FFFFFF",
};
const SERIF = "Georgia", SANS = "Helvetica Neue";
const W = 13.333, H = 7.5, MX = 0.6, CW = W - 2 * MX;
const VERSION = "Version 8 Dec 2026";
const IMG = path.join(__dirname, "img");

function newDeck({ title, footer }) {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.author = "Harsh Bhardwaj";
  pres.company = "Anvest Fintech Private Limited";
  pres.title = title;
  pres.theme = { headFontFace: SERIF, bodyFontFace: SANS };
  const titlePh = {
    placeholder: {
      options: {
        name: "title", type: "title", x: MX, y: 0.42, w: CW, h: 0.96,
        fontFace: SERIF, fontSize: 25, bold: true, color: C.ink, margin: 0, valign: "top", align: "left",
      },
      text: "",
    },
  };
  const foot = [
    { line: { x: MX, y: 7.0, w: CW, h: 0, line: { color: C.hair, width: 0.75 } } },
    { text: { text: `Anvest  |  ${footer}  |  ${VERSION}`, options: { x: MX, y: 7.05, w: 8.5, h: 0.26, fontFace: SANS, fontSize: 9.5, color: C.mute, margin: 0, align: "left" } } },
  ];
  const num = { x: W - MX - 0.6, y: 7.05, w: 0.6, h: 0.26, fontFace: SANS, fontSize: 9.5, color: C.mute, align: "right", margin: 0 };
  pres.defineSlideMaster({ title: "Claim and evidence", background: { color: C.white }, objects: [titlePh, ...foot], slideNumber: num });
  pres.defineSlideMaster({ title: "Opening page", background: { color: C.white }, objects: [] });
  return pres;
}

let counter = 0;
const nm = (name) => name || `Element ${++counter}`;

function T(s, text, x, y, w, h, o = {}) {
  const { name, ...rest } = o;
  s.addText(text, { x, y, w, h, margin: 0, valign: "top", isTextBox: true, fontFace: SANS, fontSize: 14, color: C.body, objectName: nm(name), ...rest });
}

const lead = (a, b, o = {}) => [{ text: a, options: { bold: true, color: C.ink, ...o } }, { text: b, options: { ...o } }];

function cap(s, text, x, y, w) {
  T(s, text, x, y, w, 0.28, { fontSize: 12, bold: true, color: C.ink, name: "Exhibit caption" });
}
function src(s, text, y = 6.62, h = 0.34, x = MX, w = CW) {
  T(s, text, x, y, w, h, { fontSize: 9.5, color: C.mute, name: "Source note", valign: "bottom" });
}
function rule(s, x, y, w, color = C.rule, width = 0.75) {
  s.addShape("line", { x, y, w, h: 0, line: { color, width }, objectName: "Rule" });
}
function card(s, x, y, w, h, { fill = C.tint, border = C.hair, radius = 0.08, pt = 0.75, name = "Card" } = {}) {
  s.addShape("roundRect", {
    x, y, w, h,
    rectRadius: radius,
    fill: { color: fill },
    line: border ? { color: border, width: pt } : { type: "none" },
    objectName: nm(name),
  });
}
function pill(s, text, x, y, w, h, { fill = C.violetSoft, color = C.violet, fontSize = 11.5, bold = true, border = null } = {}) {
  card(s, x, y, w, h, { fill, border, radius: 0.5, pt: 0.5, name: `Pill ${text}` });
  T(s, text, x + 0.1, y, w - 0.2, h, { fontSize, bold, color, align: "center", valign: "middle", name: `Pill text ${text}` });
}
function bar(s, segments, x, y, w, h) {
  let cx = x;
  segments.forEach(([share, color, label]) => {
    const sw = w * share;
    s.addShape("rect", { x: cx, y, w: sw, h, fill: { color }, line: { color: C.white, width: 1.0 }, objectName: `Bar ${label}` });
    if (label && sw > 0.7) {
      T(s, label, cx + 0.05, y, sw - 0.1, h, { fontSize: 11, bold: true, color: C.white, align: "center", valign: "middle" });
    }
    cx += sw;
  });
}

const none = { type: "none" };
const line = (color = C.hair, pt = 0.75) => ({ type: "solid", pt, color });

function table(s, rows, o) {
  const { x = MX, y, w = CW, colW, rowH, fontSize = 12, headFont = 11, align = [], boldFirst = false, emphasise = [], name = "Table" } = o;
  const out = rows.map((r, ri) => r.map((c, ci) => {
    const cell = typeof c === "object" && !Array.isArray(c) && c !== null ? c : { text: c };
    const head = ri === 0;
    const em = emphasise.includes(ri);
    return {
      text: cell.text,
      options: {
        fontFace: SANS,
        fontSize: head ? headFont : fontSize,
        bold: head || em || (boldFirst && ci === 0) || cell.bold || false,
        color: head ? C.mute : (em || (boldFirst && ci === 0) ? C.ink : C.body),
        align: align[ci] || "left",
        valign: head ? "bottom" : "top",
        fill: em ? { color: C.tint } : undefined,
        border: [head ? none : none, none, head ? line(C.ink, 0.75) : line(), none],
        margin: [4, 7, 4, 4],
        ...(cell.options || {}),
      },
    };
  }));
  s.addTable(out, { x: x - 3 / 72, y, w: w + 3 / 72, colW: colW && [colW[0] + 3 / 72, ...colW.slice(1)], rowH, fontFace: SANS, objectName: name, autoPage: false });
}

function pic(s, file, x, y, w, h, alt) {
  s.addImage({ path: path.join(IMG, file), x, y, w, h, altText: alt, objectName: alt });
  s.addShape("rect", { x, y, w, h, fill: { type: "none" }, line: { color: C.rule, width: 0.75 }, objectName: `${alt} border` });
}

module.exports = { C, SERIF, SANS, W, H, MX, CW, VERSION, IMG, newDeck, T, lead, cap, src, rule, card, pill, bar, table, pic, line, none };

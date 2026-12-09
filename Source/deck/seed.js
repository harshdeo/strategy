// 14-slide No-BS Pitch Deck (11 Core + 3 Appendix), light mode throughout.
const { C, SERIF, SANS, W, MX, CW, VERSION, newDeck, T, lead, cap, src, rule, card, pill, bar, table, pic } = require("./lib");
const M = require("./model.json");
const SNAP = require("../product_metrics_snapshot_20261208.json");
const US = SNAP.users_and_usage;
const COV = SNAP.coverage;
const QD = SNAP.qdrant_corporate_announcements;
const OUT = process.argv[2] || "seed.pptx";
const TRACK_B = process.argv.includes("--track-b");

const F = M.first_close, P = M.target, X = M.maximum, SB = M.seed_track_b, SD = M.scenario_drivers, MK = M.market;
const short = (cr) => (cr < 1 ? `₹${Math.round(cr * 100)} L` : `₹${String(+cr.toFixed(2))} Cr`);
const n = (x) => Math.round(x).toLocaleString("en-IN");
const U = P.use_of_funds_usd_k, UB = SB.use_of_funds_usd_k;
const pct = (v, tot = P.raise_usd_k) => Math.round((v / tot) * 100);
const R = US.workflows.research;
const activationPct = Math.round((US.activated_external / US.external) * 100);
const repeatResearchPct = Math.round((R.external_repeat_users / R.external_users) * 100);

const pres = newDeck({ title: TRACK_B ? "Anvest Seed Track B Deck, December 2026" : "Anvest Pre-Seed Deck, December 2026", footer: TRACK_B ? "Seed Track B" : "Pre-Seed round" });
const page = () => pres.addSlide({ masterName: "Claim and evidence" });
const head = (s, t) => s.addText(t, { placeholder: "title" });

// ---------------------------------------------------------------- 1 Cover
let s = pres.addSlide({ masterName: "Opening page" });
T(s, "Anvest", MX, 0.65, 4.0, 0.55, { fontSize: 30, bold: true, color: C.violet, name: "Brand" });
T(s, "The AI research & strategy terminal for Indian markets.", MX, 1.55, 5.9, 2.3, { fontFace: SERIF, fontSize: 34, bold: true, color: C.ink, lineSpacingMultiple: 1.08, name: "Tagline" });
T(s, "Ask about any company, screen stocks in plain English, backtest with real Indian costs, and paper-trade your thesis in one place.", MX, 4.05, 5.7, 1.35, { fontSize: 16.5, color: C.body, lineSpacingMultiple: 1.25, name: "Subline" });
pic(s, "cover_home.jpg", 6.85, 1.45, 5.88, 3.68, "Anvest home page, light mode");
T(s, "anvest.in  ·  live product", 6.85, 5.22, 5.88, 0.28, { fontSize: 11, color: C.mute, name: "Hero caption" });
rule(s, MX, 6.42, CW, C.hair, 0.75);
T(s, TRACK_B ? `Raising Seed ($500K–$1.5M+ flexible)  |  Harsh Bhardwaj  |  harsh@anvest.in  |  anvest.in  |  ${VERSION}` : `$500K Pre-Seed ($3.5M post-money cap)  |  Harsh Bhardwaj  |  harsh@anvest.in  |  anvest.in  |  ${VERSION}`, MX, 6.58, CW, 0.35, { fontSize: 11.5, color: C.mute, name: "Cover footer" });
s.addNotes(TRACK_B ? "Anvest is the AI research and strategy terminal for Indian markets. Raising Seed ($500K–$1.5M+ flexible)." : "Anvest is the AI research and strategy terminal for Indian markets. Raising $500K Pre-Seed at a $3.5M post-money cap.");

// ---------------------------------------------------------------- 2 Problem
s = page();
head(s, "Indian investors and advisers have no single place to research, test, and track ideas.");
[
  ["Broken Exchange Filings", "Key company numbers sit inside scanned PDFs and messy XBRL files that generic AI misreads silently."],
  ["No Way to Test Ideas", "Investors jump from tips to real orders without Indian-cost backtesting or simulated paper trading."],
  ["New SEBI AI Liability", "Dec 2024 rules make 3,900 SEBI RA, IA & PMS firms personally liable for unverified AI outputs."],
].forEach(([title, body], i) => {
  const x = MX + i * 4.12;
  card(s, x, 1.7, 3.88, 2.85, { fill: C.tint, border: C.hair, name: `Problem card ${i + 1}` });
  T(s, title, x + 0.26, 2.02, 3.36, 0.68, { fontFace: SERIF, fontSize: 19, bold: true, color: C.ink, lineSpacingMultiple: 1.12 });
  T(s, body, x + 0.26, 2.84, 3.36, 1.48, { fontSize: 15, color: C.body, lineSpacingMultiple: 1.25 });
});
rule(s, MX, 4.95, CW, C.ink, 0.75);
[["13.4 Cr", "registered NSE investors"], ["4.6 Cr", "active NSE retail clients"], [n(MK.sebi_firms), "SEBI RA, IA & PMS firms"]].forEach(([stat, label], i) => {
  const x = MX + i * 4.12;
  T(s, stat, x, 5.2, 3.88, 0.56, { fontFace: SERIF, fontSize: 31, bold: true, color: C.ink });
  T(s, label, x, 5.82, 3.88, 0.36, { fontSize: 14.5, color: C.body });
});
src(s, "NSE Market Pulse (Jul–Aug 2026); SEBI intermediary directory (Oct 2026).");
s.addNotes("Indian investors and SEBI advisers struggle with three connected problems: broken filing PDFs, no unified way to test ideas with real costs, and strict AI liability rules.");

// ---------------------------------------------------------------- 3 Product: Closed-Loop Investing Workflow
s = page();
head(s, "Go from a plain-English idea to a tested thesis in four steps.");
const loopSteps = [
  ["1. Screen", "prod_screener.jpg", "Type an idea in plain English; edit the ratios; click Backtest."],
  ["2. Backtest", "prod_backtest.jpg", "Test 5-year returns with real brokerage, STT, stamp duty and slippage."],
  ["3. Paper Trade", "prod_paper.jpg", "Deploy into ₹1L virtual cash before risking real capital."],
  ["4. Track Thesis", "prod_journal.jpg", "Log your thesis, exit rules and outcomes alongside holdings."],
];
loopSteps.forEach(([title, img, desc], i) => {
  const x = MX + i * 3.09;
  pill(s, title, x, 1.56, 2.86, 0.36, { fill: i === 0 ? C.violet : C.violetSoft, color: i === 0 ? C.white : C.violet, fontSize: 12 });
  pic(s, img, x, 2.02, 2.86, 1.79, `${title} on anvest.in`);
  card(s, x, 3.92, 2.86, 1.62, { fill: C.tint, border: C.hair, name: `Loop card ${i + 1}` });
  T(s, desc, x + 0.18, 4.1, 2.5, 1.28, { fontSize: 13.5, color: C.body, lineSpacingMultiple: 1.24 });
  if (i < 3) {
    s.addShape("chevron", { x: x + 2.91, y: 2.78, w: 0.14, h: 0.24, fill: { color: C.violet }, line: { type: "none" }, objectName: `Flow arrow ${i + 1}` });
  }
});
card(s, MX, 5.76, CW, 0.66, { fill: C.violetSoft, border: C.violet, name: "Loop guardrail bar" });
T(s, "Live today at anvest.in  ·  Research and simulation only (zero buy/sell tips or target prices).", MX + 0.24, 5.88, CW - 0.48, 0.42, { fontSize: 14, bold: true, color: C.violet, align: "center", valign: "middle" });
src(s, "Live screenshots captured in light mode on anvest.in.");
s.addNotes("Four steps in one connected workflow: screen stocks in plain English, backtest across 5 years of Indian transaction costs, deploy to virtual paper trading, and track your thesis outcomes.");

// ---------------------------------------------------------------- 4 Full Multi-Asset Platform
s = page();
head(s, "Built for the full Indian portfolio: research, funds, bonds and wealth.");
[
  ["Filing-Cited AI Research", "Ask plain-English questions and get answers linked straight to exchange filings, with strict refusal when data is missing."],
  ["Stocks, Mutual Funds, Bonds & IPOs", "Screen and compare every asset an Indian household or advisor actually holds in one account."],
  ["Wealth & Stress Simulator", "Test retirement, goals, inflation and drawdowns across equity, debt and gold with transparent math."],
].forEach(([title, desc], i) => {
  const y = 1.62 + i * 1.56;
  card(s, MX, y, 5.95, 1.38, { fill: C.tint, border: C.hair, name: `Platform card ${i + 1}` });
  T(s, title, MX + 0.24, y + 0.16, 5.47, 0.36, { fontFace: SERIF, fontSize: 16, bold: true, color: C.ink });
  T(s, desc, MX + 0.24, y + 0.56, 5.47, 0.72, { fontSize: 13.5, color: C.body, lineSpacingMultiple: 1.2 });
});
pic(s, "prod_simulator.jpg", 6.9, 1.64, 5.83, 3.61, "Live Wealth and Stress Simulator on anvest.in");
card(s, 6.9, 5.42, 5.83, 0.66, { fill: C.tint, border: C.hair, name: "Simulator caption" });
T(s, "Live Wealth & Stress Simulator at anvest.in (no login required).", 7.1, 5.52, 5.43, 0.46, { fontSize: 13.5, bold: true, color: C.ink, valign: "middle" });
src(s, "Unified multi-asset workspace live on anvest.in.");
s.addNotes("Because Indian investors and advisors manage portfolios across asset classes, the same verified data layer also covers mutual funds, bonds, IPOs and household wealth planning.");

// ---------------------------------------------------------------- 5 Why We Win (Hard Data Layer)
s = page();
head(s, "Why ChatGPT and wrappers fail here: raw Indian filings are broken.");
card(s, MX, 1.54, CW, 0.68, { fill: C.violetSoft, border: C.violet, name: "Insight bar" });
T(s, "We repair exchange filings first and run every calculation in Python code, never in an LLM.", MX + 0.24, 1.66, CW - 0.48, 0.44, { fontFace: SERIF, fontSize: 15.5, bold: true, color: C.violet, align: "center", valign: "middle" });
[
  ["Reliance Q4 (XBRL)", "Quarter and full-year columns share the same Jan–Mar date tag.", "Parser restores true annual periods automatically."],
  ["Adani Ports FY25 (Feeds)", "A major feed showed ₹1,09,197 Cr profit instead of ₹11,092 Cr filed (10x off).", "Cross-source checks block 10x outliers before display."],
  ["City Union Bank Q1 (Scans)", "Printed PDF reads 21.73% CAR; hidden text layer reads 27.73%.", "OCR trust gate detects and rejects corrupted bank scans."],
].forEach(([company, raw, fix], i) => {
  const x = MX + i * 4.12;
  card(s, x, 2.42, 3.88, 3.16, { fill: C.white, border: C.rule, name: `Data card ${i + 1}` });
  T(s, company, x + 0.24, 2.6, 3.4, 0.42, { fontFace: SERIF, fontSize: 17.5, bold: true, color: C.ink });
  rule(s, x + 0.24, 3.08, 3.4, C.hair, 0.75);
  T(s, "RAW SOURCE FAILS", x + 0.24, 3.22, 3.4, 0.24, { fontSize: 10.5, bold: true, color: C.redText });
  T(s, raw, x + 0.24, 3.48, 3.4, 0.78, { fontSize: 13.5, color: C.body, lineSpacingMultiple: 1.18 });
  T(s, "ANVEST FIX", x + 0.24, 4.38, 3.4, 0.24, { fontSize: 10.5, bold: true, color: C.greenText });
  T(s, fix, x + 0.24, 4.64, 3.4, 0.78, { fontSize: 13.5, bold: true, color: C.ink, lineSpacingMultiple: 1.18 });
});
card(s, MX, 5.8, CW, 0.6, { fill: C.tint, border: C.hair, name: "Audit proof bar" });
T(s, "Audited: 50/50 Q2 FY27 exchange filing match  ·  5,650/5,650 full stock parity (7 Dec 2026)", MX + 0.24, 5.9, CW - 0.48, 0.4, { fontSize: 14, bold: true, color: C.ink, align: "center", valign: "middle" });
src(s, "Anvest production audits (Oct–Dec 2026). Full database corpus & methodology in Appendix A3.");
s.addNotes("Generic LLMs break on Indian XBRL tags, 10x vendor errors and scanned bank PDFs. Fixing those data traps first and keeping all arithmetic inside Python code is why Anvest answers hold up under advisor review.");

// ---------------------------------------------------------------- 6 Traction (headline prefix required by finish_deck.py)
s = page();
head(s, "5× account growth and 68% repeat AI usage with ₹0 spent on ads");
cap(s, "Continuous weekly growth through 8 Dec 2026 (live at anvest.in)", MX, 1.48, 7.35);
// native chart added by finish_deck.py at (0.6, 1.82, 7.35, 3.55)
[
  [`${n(US.registered)} accounts`, `Up 5× since Oct  ·  ${activationPct}% activated  ·  ${n(US.retained_external_2plus_weeks)} active 2+ weeks`],
  [`${repeatResearchPct}% repeat AI`, `${n(R.external_rows)} external research queries across ${n(R.external_users)} users`],
  ["₹0 ad spend", "100% organic growth; paid checkout awaits NSE/BSE data license"],
].forEach(([kpi, detail], i) => {
  const y = 1.6 + i * 1.32;
  card(s, 8.2, y, 4.53, 1.15, { fill: i === 2 ? C.violetSoft : C.tint, border: i === 2 ? C.violet : C.hair, name: `Traction KPI ${i + 1}` });
  T(s, kpi, 8.42, y + 0.14, 4.1, 0.42, { fontFace: SERIF, fontSize: 22, bold: true, color: C.violet });
  T(s, detail, 8.42, y + 0.6, 4.1, 0.46, { fontSize: 13.5, color: C.body, lineSpacingMultiple: 1.15 });
});
card(s, MX, 5.58, CW, 0.82, { fill: C.white, border: C.rule, name: "Traction bottom strip" });
T(s, "Built solo in 12 months with ₹0 raised. Converting SEBI RA/IA design partners ahead of licensed checkout.", MX + 0.24, 5.72, CW - 0.48, 0.54, { fontSize: 14.5, bold: true, color: C.ink, align: "center", valign: "middle" });
src(s, "Production snapshot (8 Dec 2026). Active accounts exclude internal and disposable-domain test addresses.");
s.addNotes("With zero marketing spend, live user accounts grew 5x since October to 156 total with 68% repeat AI usage across 693 queries and 16 accounts returning across multiple weeks.");

// ---------------------------------------------------------------- 7 Business Model & GTM
s = page();
head(s, "Land with SEBI advisory desks; grow organically across retail investors.");
const plans = [
  ["Free", "₹0", "Public stock, MF, bond & simulator pages", "Organic funnel", C.tint, C.ink],
  ["Retail Pro", "₹199–₹599/mo", "AI Q&A, costed backtests, alerts & planning", "Consumer scale", C.tint, C.ink],
  ["Anvest Desk", "₹2,999/seat", "Audit-ready workspace for SEBI RAs, IAs & MFDs", "Year-1 wedge", C.violetSoft, C.violet],
  ["Broker APIs", "₹6–₹15/user", "Read-only filing Q&A & digests inside broker apps", "Year 2+ expansion", C.tint, C.ink],
];
plans.forEach(([name, price, desc, role, bg, fg], i) => {
  const x = MX + i * 3.08;
  card(s, x, 1.58, 2.9, 2.42, { fill: bg, border: bg === C.violetSoft ? C.violet : C.hair, name: `Plan ${i + 1}` });
  T(s, name, x + 0.2, 1.76, 2.5, 0.34, { fontSize: 14.5, bold: true, color: fg });
  T(s, price, x + 0.2, 2.14, 2.5, 0.44, { fontFace: SERIF, fontSize: 22, bold: true, color: C.ink });
  T(s, desc, x + 0.2, 2.66, 2.5, 0.84, { fontSize: 13, color: C.body, lineSpacingMultiple: 1.18 });
  T(s, role, x + 0.2, 3.58, 2.5, 0.28, { fontSize: 12, bold: true, color: C.violet });
});
[
  ["Year-1 Wedge (Anvest Desk)", "Dec 2024 SEBI rules hold 3,900 advisory firms liable for AI errors, creating urgent demand for audit-ready research while free public pages bring organic retail traffic."],
  ["Software Unit Economics", `~₹0.75 per AI answer supports ${P.incremental_desk_gm_pct}% incremental Desk gross margin per seat. Fixed exchange data fees dilute early blended margin until scale.`],
].forEach(([h1, copy], i) => {
  const x = MX + i * 6.18;
  card(s, x, 4.26, 5.95, 2.02, { fill: C.white, border: C.rule, name: `GTM box ${i + 1}` });
  T(s, h1, x + 0.24, 4.46, 5.47, 0.36, { fontFace: SERIF, fontSize: 17, bold: true, color: C.ink });
  T(s, copy, x + 0.24, 4.92, 5.47, 1.2, { fontSize: 14, color: C.body, lineSpacingMultiple: 1.22 });
});
src(s, "Full operating model unit economics and sensitivity scenarios are in Appendix A1 and A2.");
s.addNotes("Our Year-1 revenue wedge is B2B Anvest Desk sold to SEBI advisory firms under AI liability rules, while public asset and simulator pages pull organic retail sign-ups.");

// ---------------------------------------------------------------- 8 Competition
s = page();
head(s, "Incumbents solve one piece. Nobody connects verified filings to strategy testing.");
table(s, [
  ["Alternative", "What they do well", "Where they stop"],
  ["Screener / Tijori / Trendlyne", "Strong equity ratios and screens", "No filing AI Q&A, no costed backtests, no paper trading, no MFs or bonds."],
  ["ChatGPT / Perplexity", "Fast conversational answers", "Breaks on Indian XBRL and bank scans, guesses math, no backtest or journal."],
  ["Excel + Broker Apps", "Familiar manual workflow", "Hours of copy-paste; no Indian-cost simulation or linked thesis tracking."],
  ["Anvest", "Repaired Indian filings + Python math", "NL Screener, 5Y Costed Backtest, Paper Trade, Filing AI & Multi-Asset Wealth in one account."],
], { y: 1.72, colW: [2.8, 3.7, 5.63], rowH: [0.42, 1.0, 1.0, 1.0, 1.08], fontSize: 13.5, boldFirst: true, emphasise: [4], name: "Competition table" });
src(s, "Public product capabilities reviewed Oct–Nov 2026.");
s.addNotes("Legacy screeners lack backtesting and AI synthesis; generic chat models break silently on raw Indian filings; manual spreadsheets have no integrated execution testing. Anvest unifies all four.");

// ---------------------------------------------------------------- 9 Market & Why Now
s = page();
head(s, "A $1.3B Indian market, starting with 21,750 pro seats and 96L active traders.");
[
  ["TAM  ·  $1.3B / yr", "4.6 Cr active NSE retail investors + 3.55L financial professionals", C.tint, C.ink],
  ["SAM  ·  $255M / yr", "96L active traders + 21,750 initial pro seats (3,900 SEBI firms + 3,350 MFDs)", C.violetSoft, C.violet],
  ["Global Benchmark  ·  AlphaSense", "$600M+ ARR at $7.5B valuation proves verified financial AI scales globally.", C.white, C.ink],
].forEach(([tag, desc, bg, fg], i) => {
  const y = 1.65 + i * 1.54;
  card(s, MX, y, 5.85, 1.36, { fill: bg, border: bg === C.white ? C.rule : C.hair, name: `Market card ${i + 1}` });
  T(s, tag, MX + 0.24, y + 0.2, 5.37, 0.38, { fontFace: SERIF, fontSize: 17.5, bold: true, color: fg === C.violet ? C.violet : C.ink });
  T(s, desc, MX + 0.24, y + 0.64, 5.37, 0.6, { fontSize: 13.5, color: C.body, lineSpacingMultiple: 1.18 });
});
cap(s, "Why Now (2024–2026 Catalysts)", 6.85, 1.65, 5.88);
[
  ["Dec 2024 · SEBI AI Liability", "RA & IA amendments make advisers personally liable for AI errors."],
  ["2025–26 · ~₹0.75 / Answer", "Sub-₹1 AI economics make a free retail funnel viable for the first time."],
  ["Apr 2026 · Retail Algo Rules", "SEBI's algo framework creates a compliant path for rule baskets post-RA approval."],
].forEach(([headTxt, bodyTxt], i) => {
  const y = 2.02 + i * 1.42;
  card(s, 6.85, y, 5.88, 1.24, { fill: C.tint, border: C.hair, name: `Catalyst ${i + 1}` });
  T(s, headTxt, 7.1, y + 0.16, 5.38, 0.34, { fontFace: SERIF, fontSize: 15.5, bold: true, color: C.violet });
  T(s, bodyTxt, 7.1, y + 0.56, 5.38, 0.56, { fontSize: 13.5, color: C.body, lineSpacingMultiple: 1.18 });
});
src(s, "NSE Market Pulse (Aug 2026); SEBI directory (Oct 2026); Cafemutual (Jun 2026); fintech.global (Jun 2026). FX ₹93/$.");
s.addNotes("India's $1.3B bottom-up opportunity starts inside a focused $255M SAM of active traders and 21,750 professional advisory seats, catalyzed by SEBI's December 2024 AI liability mandate.");

// ---------------------------------------------------------------- 10 Team
s = page();
head(s, "Built solo in 12 months with ₹0 raised, now hiring to scale distribution.");
card(s, MX, 1.62, 6.2, 4.65, { fill: C.tint, border: C.hair, name: "Founder card" });
T(s, "Harsh Bhardwaj", MX + 0.28, 1.85, 5.64, 0.48, { fontFace: SERIF, fontSize: 25, bold: true, color: C.ink });
T(s, "Founder & CEO  ·  7.5 Years AI & Backend Engineering", MX + 0.28, 2.38, 5.64, 0.34, { fontSize: 14.5, bold: true, color: C.violet });
[["IIT Guwahati", 1.5], ["New Relic", 1.32], ["Shiprocket", 1.38], ["Weave", 1.05]].forEach(([org, bw], i) => {
  const bx = MX + 0.28 + [0, 1.6, 3.02, 4.5][i];
  pill(s, org, bx, 2.86, bw, 0.36, { fill: C.white, color: C.ink, border: C.rule, fontSize: 11 });
});
pill(s, "Jaguar Land Rover", MX + 0.28, 3.3, 2.05, 0.36, { fill: C.white, color: C.ink, border: C.rule, fontSize: 11 });
T(s, "• Led production multi-agent AI and distributed backend systems.\n• Shipped Anvest solo in 12 months with ₹0 raised.\n• Transitioning full-time on close with clean IP documentation.", MX + 0.28, 3.88, 5.64, 2.15, { fontSize: 14.2, color: C.body, lineSpacingMultiple: 1.35 });

cap(s, TRACK_B ? "Core Seed Hires (Months 2–10)" : "Core Pre-Seed Hires (Months 2–9)", 7.15, 1.62, 5.58);
[
  ["Month 2", "Growth & Partnerships Lead", "Converts SEBI Desk pilots, retail PLG and broker APIs"],
  ["Month 3", "Data Engineer", "Owns exchange ingestion, OCR gates and data parity"],
  ["Month 6", "Full-Stack / Quant Engineer", "Ships Desk workspaces, alerts and PDF citations"],
  [TRACK_B ? "M4–M10" : "M9 (Gated)", TRACK_B ? "Eng + Two Desk Sellers" : "Second Desk Seller", TRACK_B ? "Scales to 107 Desk teams by Month 15" : "Hired on M2–M8 pilot proof; scales to 77 Desk teams"],
].forEach(([when, role, job], i) => {
  const y = 1.98 + i * 0.92;
  card(s, 7.15, y, 5.58, 0.84, { fill: C.white, border: C.rule, name: `Hire ${i + 1}` });
  pill(s, when, 7.3, y + 0.12, 1.12, 0.28, { fill: C.violetSoft, color: C.violet, fontSize: 10 });
  T(s, role, 8.52, y + 0.1, 4.08, 0.3, { fontFace: SERIF, fontSize: 15, bold: true, color: C.ink });
  T(s, job, 7.3, y + 0.46, 5.26, 0.32, { fontSize: 12, color: C.body });
});
card(s, 7.15, 5.68, 5.58, 0.62, { fill: C.violetSoft, border: C.violet, name: "Advisory note" });
T(s, "Onboarding 1–2 SEBI capital-markets advisors ahead of close.", 7.3, 5.74, 5.28, 0.5, { fontSize: 12.5, bold: true, color: C.violet, valign: "middle" });
src(s, "Hiring schedule and salaries reconcile with the Anvest operating model.");
s.addNotes("Harsh brings 7.5 years of AI and distributed backend engineering across New Relic, Shiprocket, Weave and JLR, and built Anvest solo with zero outside capital.");

// ---------------------------------------------------------------- 11 The Ask & 18-Month Milestones
s = page();
const AR = TRACK_B ? SB : P;
const AU = TRACK_B ? UB : U;
const AK = AR.raise_usd_k;
head(s, TRACK_B ? "Raising $1.5M Seed ($500K–$1.5M+ flexible) to scale Desk, broker APIs and hiring." : "Raising $500K Pre-Seed to launch licensed revenue and reach Institutional Seed.");
T(s, TRACK_B ? "Raising $1.5M Seed ($500K–$1.5M+ flexible)  ·  18-month scale plan  ·  CCD / CCPS / iSAFE" : "$500K Pre-Seed  ·  $3.5M post-money cap  ·  18-month milestone plan (36-month cash runway)", MX, 1.42, CW, 0.34, { fontSize: 14.5, bold: true, color: C.violet, name: "Round terms" });
cap(s, TRACK_B ? "Use of funds ($1.5M allocation)" : "Use of funds ($500K allocation)", MX, 1.88, CW);
bar(s, [
  [AU.team / AK, C.violet, `Team ${pct(AU.team, AK)}% ($${AU.team}K)`],
  [AU.compliance_infra / AK, "5B4EB1", pct(AU.compliance_infra, AK) < 10 ? `${pct(AU.compliance_infra, AK)}%\n$${AU.compliance_infra}K` : `Data/Cloud ${pct(AU.compliance_infra, AK)}% ($${AU.compliance_infra}K)`],
  [AU.growth_founder / AK, "7E73C9", pct(AU.growth_founder, AK) < 12 ? `${pct(AU.growth_founder, AK)}%\n$${AU.growth_founder}K` : `GTM ${pct(AU.growth_founder, AK)}% ($${AU.growth_founder}K)`],
  [AU.reserve_runway / AK, "A49CE0", `Buffer ${pct(AU.reserve_runway, AK)}% ($${AU.reserve_runway}K)`],
], MX, 2.22, CW, 0.72);
T(s, TRACK_B ? `Team ($${AU.team}K): hires + sellers  |  Data/SEBI/Cloud ($${AU.compliance_infra}K)  |  GTM ($${AU.growth_founder}K)  |  M19+ Scale Reserve ($${AU.reserve_runway}K)` : `Team ($${AU.team}K): 4 hires + founder  |  Data/SEBI/Cloud ($${AU.compliance_infra}K)  |  GTM ($${AU.growth_founder}K)  |  M19–36 Buffer ($${AU.reserve_runway}K)`, MX, 3.04, CW, 0.32, { fontSize: 12, color: C.body });

cap(s, "18-Month Value-Inflection Milestones", MX, 3.52, CW);
[
  ["Month 3 · Paid Launch", "Commercial exchange license active, paid checkout live, 10+ paid Desk pilots."],
  ["Month 12 · Scale Sales", `~${AR.teams_m12} Desk teams, ${AR.partners_m12} paid broker partner(s), SEBI RA filed, ${short(AR.arr_m12_cr)} ARR.`],
  ["Month 18 · Next Round", `~${AR.teams_m18} Desk teams & ${short(AR.arr_m18_cr)} ARR (${AR.teams} teams & ${short(AR.arr_cr)} ARR at Month 15).`],
].forEach(([title, desc], i) => {
  const x = MX + i * 4.12;
  card(s, x, 3.9, 3.88, 2.02, { fill: i === 2 ? C.violetSoft : C.tint, border: i === 2 ? C.violet : C.hair, name: `Milestone ${i + 1}` });
  T(s, title, x + 0.24, 4.1, 3.4, 0.44, { fontFace: SERIF, fontSize: 16.5, bold: true, color: i === 2 ? C.violet : C.ink });
  T(s, desc, x + 0.24, 4.66, 3.4, 1.1, { fontSize: 14, color: C.body, lineSpacingMultiple: 1.22 });
});
T(s, "Harsh Bhardwaj  ·  harsh@anvest.in  ·  anvest.in", MX, 6.16, CW, 0.34, { fontSize: 14, bold: true, color: C.ink, align: "center" });
src(s, TRACK_B ? "Anvest operating model (FX ₹93/$). Detailed financial bridges & sensitivities in Appendix A1–A2." : "Anvest operating model (FX ₹93/$). Detailed financial bridges & sensitivities in Appendix A1–A2.");
s.addNotes(TRACK_B ? "Modeled $1.5M Seed plan reaches ₹1.31 Cr M15 ARR (₹1.69 Cr M18 ARR) and Month-40 operating break-even with zero cash-out; flexible $500K–$1.5M+ sizing." : "Raising $500K Pre-Seed at a $3.5M post-money cap ($400K minimum close, room to $750K), funding commercial exchange licensing and 18-month execution toward Institutional Seed.");

// ================================================================ Appendix (3 Slides)
// A1 Operating Model & Unit Economics
s = page();
const C1 = TRACK_B ? P : F, C2 = TRACK_B ? X : P, C3 = TRACK_B ? SB : X;
const H1 = TRACK_B ? "$500K" : "$400K", H2 = TRACK_B ? "$750K" : "$500K", H3 = TRACK_B ? "$1.5M" : "$750K";
head(s, TRACK_B ? "Appendix A1. Seed Track B ($1.5M) vs $500K / $750K operating model bridge" : "Appendix A1. 18-month operating model and unit economics bridge");
table(s, [
  ["Line", "Drivers", H1, H2, H3],
  ["Desk", "Founder 1 team/mo from M3. Sellers 4 teams/mo ramped. 3 seats/team, 2% churn, ₹2,245 net/seat.", `₹${C1.rev_lakh.desk.toFixed(1)} L`, `₹${C2.rev_lakh.desk.toFixed(1)} L`, `₹${C3.rev_lakh.desk.toFixed(1)} L`],
  ["Partners", TRACK_B ? "3–4 paid partners by M15 (4k–6k users each, +6%/mo, ₹15/₹10/₹6 tiers)." : "Paid M10 & M14 ($750K: M9, M12, M15). 4,000 users each, +6%/mo, ₹15/₹10/₹6 tiers.", `₹${C1.rev_lakh.partners.toFixed(1)} L`, `₹${C2.rev_lakh.partners.toFixed(1)} L`, `₹${C3.rev_lakh.partners.toFixed(1)} L`],
  ["Individuals", `${n(C2.mau)} MAU at M15 (${H3}: ${n(C3.mau)}). 0.3% convert/mo, 5% churn, ₹200 net/sub.`, `₹${C1.rev_lakh.retail.toFixed(1)} L`, `₹${C2.rev_lakh.retail.toFixed(1)} L`, `₹${C3.rev_lakh.retail.toFixed(1)} L`],
  ["Net MRR, M15", "Net of 18% GST and launch discounts (₹6,735 net MRR/team)", `₹${C1.mrr_lakh.toFixed(1)} L`, `₹${C2.mrr_lakh.toFixed(1)} L`, `₹${C3.mrr_lakh.toFixed(1)} L`],
  ["ARR run-rate", "Net MRR x 12", short(C1.arr_cr), short(C2.arr_cr), short(C3.arr_cr)],
  ["Desk teams (seats)", "", `${C1.teams} (${C1.seats})`, `${C2.teams} (${C2.seats})`, `${C3.teams} (${C3.seats})`],
  ["Spend, M1–18", "", `₹${C1.spend_m1_18_cr.toFixed(2)} Cr`, `₹${C2.spend_m1_18_cr.toFixed(2)} Cr`, `₹${C3.spend_m1_18_cr.toFixed(2)} Cr`],
  ["Cash horizon", "On fixed planned spend ($500K BE M44 needs ~₹20 L post-M36)", C1.cash_out_month ? `M${C1.cash_out_month} (BE M${C1.breakeven_month})` : `M${C1.breakeven_month} BE`, C2.cash_out_month ? `M${C2.cash_out_month} (BE M${C2.breakeven_month})` : `M${C2.breakeven_month} BE`, `M${C3.breakeven_month} BE`],
], { y: 1.32, colW: [2.1, 5.53, 1.5, 1.5, 1.5], rowH: [0.34, 0.64, 0.56, 0.44, 0.4, 0.38, 0.38, 0.38, 0.46], fontSize: 11.2, boldFirst: true, align: ["left", "left", "right", "right", "right"], emphasise: [5], name: "Bridge table" });
card(s, MX, 5.56, CW, 0.9, { fill: C.tint, border: C.hair, name: "Unit econ & stop rule" });
T(s, lead("Unit Economics & Stop Rule: ", `87% incremental Desk GM (${Math.round(P.desk_payback_months_gm)}m inc. payback, 6.1x LTV/CAC; full-seller CAC ₹${P.desk_cac_full_seller_lakh.toFixed(2)}L at ${P.desk_payback_full_seller_rev}m rev; founder-loaded ₹${P.desk_cac_fully_loaded_lakh.toFixed(2)}L). M15 blended 36% GM reflects fixed exchange licensing. Second seller hires only on pilot conversion.`), MX + 0.22, 5.66, CW - 0.44, 0.7, { fontSize: 11.8, lineSpacingMultiple: 1.18 });
src(s, "Anvest operating model (FX ₹93/$). Full 8-case stress test workbook inside Anvest_Operating_Model.xlsx.");

// A2 5-Year Scale Scenario (headline prefix required by finish_deck.py)
s = page();
head(s, TRACK_B ? `Appendix A2. Phase 1 5-year baseline: ${short(M.scenario_arr_cr.Y5)} (~$${M.scenario_y5_usd_m}M) ARR (3.4% SAM)` : `Appendix A2. 5-year scale scenario: ${short(M.scenario_arr_cr.Y5)} (~$${M.scenario_y5_usd_m}M) ARR post-Seed`);
cap(s, "Exit ARR by revenue line, ₹ crore", MX, 1.5, 6.4);
table(s, [["", "Sellers*", "Site MAU", "Retail subs", "Desk seats", "Partners (users)", "ARR"],
  ...[["M15", "M15"], ["Y2", "Y2"], ["Y3", "Y3"], ["Y4", "Y4"], ["Y5", "Y5"]].map(([k, l]) => {
    const d = SD[k];
    return [l, String(d.sellers + 1), n(d.mau), n(d.retail_subs), n(d.seats), `${d.partners} (${n(d.partner_users)})`, short(d.arr_cr)];
  })], { x: 7.2, y: 1.55, w: 5.53, colW: [0.56, 0.78, 0.86, 0.76, 0.64, 1.12, 0.81], rowH: [0.5, 0.38, 0.38, 0.38, 0.38, 0.38], fontSize: 10.5, align: ["left", "right", "right", "right", "right", "right", "right"], boldFirst: true, name: "Scenario table" });
T(s, [
  { text: "Scale Assumptions (all added costs expensed)", options: { bold: true, color: C.ink, breakLine: true } },
  { text: "Institutional Seed & Series A fund organic/creator retail growth, engineering and sales.", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: "Retail Plus/Pro reaches 0.65%/mo conversion at ₹300 blended net ARPU (~2.2M MAU by Y5).", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: "12 broker/wealth partners + SEBI-compliant rule baskets from M22 post-RA & empanelment.", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: `Core subscriptions (retail + Desk) add ₹${M.scenario_y5_core_cr} Cr; partners & baskets add ₹${M.scenario_y5_conditional_cr} Cr.`, options: { bullet: { indent: 12 } } },
], 7.2, 4.05, 5.53, 2.4, { fontSize: 12, paraSpaceAfter: 5, name: "Scenario conditions" });
src(s, TRACK_B ? "Anvest operating model. *Including founder. Phase 2 expands deeper inside $255M SAM / $1.3B TAM via broker APIs, AIFs & family offices. FX ₹93/$." : "Anvest operating model. *Including founder. Post-Y5 expands into AIFs, family offices and CA wealth practices. FX ₹93/$.");

// A3 Verification Architecture, Corpus Scale & SEBI Guardrails
s = page();
head(s, "Appendix A3. Technical corpus scale, audit architecture and SEBI guardrails");
cap(s, "5-Step Answer Pipeline (Code computes; AI only explains)", MX, 1.4, CW);
table(s, [
  ["Step", "How it works", "Measured scope / guardrail"],
  ["1. Interpret & Retrieve", "Shared ranker resolves company & period; pulls from Postgres & Qdrant.", `${n(QD.passages_exact)} passages across ${n(QD.distinct_doc_id)} doc IDs (8 Dec 2026).`],
  ["2. Compute & Validate", "Deterministic Python math + post-LLM numeric claim-ledger check.", "50/50 Q2 FY27 XBRL match; 5,650/5,650 parity; 0 unsupported figures."],
  ["3. Cite & Abstain", "Links directly to exchange filings; declines missing/out-of-scope data.", "Page-level PDF anchors & sealed 50-Q public benchmark by M6."],
  ["4. Asset & Corpus Scale", "Unified warehouse across stocks, funds, bonds, IPOs and filings.", `${n(COV.dashboard_symbols)} stocks · ${n(COV.mf_schemes_total)} MFs (19,615 classes) · ${n(COV.bonds_total)} bonds · ${n(COV.ipos_total)} IPOs · 2.96M ann.`],
], { y: 1.72, colW: [2.2, 5.0, 4.93], rowH: [0.34, 0.5, 0.5, 0.5, 0.54], fontSize: 11, boldFirst: true, name: "Pipeline summary" });
cap(s, "SEBI Compliance & Data Rights", MX, 4.28, CW);
table(s, [
  ["Area", "Current Product Rule", TRACK_B ? "Funded Seed Action" : "Funded Pre-Seed Action"],
  ["Advice Boundary", "Zero buy/sell/hold calls, zero target prices, deterministic planners only.", "Counsel review before each planning feature release."],
  ["SEBI RA / Retail Algos", "Backtests & paper trading are educational simulations; no live execution.", "SEBI RA (16 Dec 2024 Regs) filed M6; live baskets wait approval."],
  ["Exchange Data", "Statutory filings indexed; paywall stays gated pre-licence.", `Derived M1–18 data/SEBI/cloud budget ($${AU.compliance_infra}K) covers NSE/BSE terms.`],
], { y: 4.62, colW: [2.2, 5.0, 4.93], rowH: [0.34, 0.5, 0.5, 0.5], fontSize: 11, boldFirst: true, name: "Regulatory summary" });
src(s, "Full technical & eval details in Anvest_Data_Provenance_Memo.pdf.");

pres.writeFile({ fileName: OUT }).then(() => console.log("wrote", OUT));

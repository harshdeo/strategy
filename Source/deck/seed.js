// Seed deck: 11 core slides + 3 appendix, light mode. Every figure comes from model.json or the dated product snapshot.
// `--track-b` builds the $1.5M seed variant (24-month plan); the default is the $500K pre-seed.
const { C, SERIF, MX, CW, VERSION, newDeck, T, lead, cap, src, rule, card, pill, bar, table, pic } = require("./lib");
const M = require("./model.json");
const SNAP = require("../product_metrics_snapshot_20261208.json");
const US = SNAP.users_and_usage;
const COV = SNAP.coverage;
const OUT = process.argv[2] || "seed.pptx";
const TRACK_B = process.argv.includes("--track-b");

const F = M.first_close, P = M.target, X = M.maximum, SB = M.seed_track_b, SD = M.scenario_drivers, MK = M.market;
const short = (cr) => (cr < 1 ? `₹${Math.round(cr * 100)} L` : `₹${String(+cr.toFixed(2))} Cr`);
const n = (x) => Math.round(x).toLocaleString("en-IN");
const pct = (v, tot) => Math.round((v / tot) * 100);
const R = US.workflows.research;
const FXT = `FX ₹${M.fx}/$`;

const pres = newDeck({ title: TRACK_B ? "Anvest Seed Deck, December 2026" : "Anvest Pre-Seed Deck, December 2026", footer: TRACK_B ? "Seed round" : "Pre-seed round" });
const page = () => pres.addSlide({ masterName: "Claim and evidence" });
const head = (s, t) => s.addText(t, { placeholder: "title" });
const threeCards = (s, items, y, h, titleSize = 18) => items.forEach(([title, body], i) => {
  const x = MX + i * 4.12;
  card(s, x, y, 3.88, h, { fill: C.tint, border: C.hair, name: `Card ${title}` });
  T(s, title, x + 0.26, y + 0.26, 3.36, 0.62, { fontFace: SERIF, fontSize: titleSize, bold: true, color: C.ink, lineSpacingMultiple: 1.1 });
  T(s, body, x + 0.26, y + 1.0, 3.36, h - 1.15, { fontSize: 14.5, color: C.body, lineSpacingMultiple: 1.25 });
});

// ---------------------------------------------------------------- 1 Cover
let s = pres.addSlide({ masterName: "Opening page" });
T(s, "Anvest", MX, 0.65, 4.0, 0.55, { fontSize: 30, bold: true, color: C.violet, name: "Brand" });
T(s, "Research, test and track Indian stock ideas in one place.", MX, 1.55, 5.9, 2.3, { fontFace: SERIF, fontSize: 34, bold: true, color: C.ink, lineSpacingMultiple: 1.08, name: "Tagline" });
T(s, "Ask about any listed company in plain English, backtest with Indian trading costs, paper-trade, and keep the thesis on record. Company figures come from repaired exchange filings.", MX, 4.05, 5.7, 1.6, { fontSize: 16, color: C.body, lineSpacingMultiple: 1.25, name: "Subline" });
pic(s, "cover_home.jpg", 6.85, 1.45, 5.88, 3.68, "Anvest home page, light mode");
T(s, "anvest.in  ·  live product", 6.85, 5.22, 5.88, 0.28, { fontSize: 11, color: C.mute, name: "Hero caption" });
rule(s, MX, 6.42, CW, C.hair, 0.75);
T(s, `${TRACK_B ? "Seed round" : "Pre-seed round"}  |  Harsh Bhardwaj, founder  |  harsh@anvest.in  |  anvest.in  |  ${VERSION}`, MX, 6.58, CW, 0.35, { fontSize: 11.5, color: C.mute, name: "Cover footer" });
s.addNotes("Anvest is a research and strategy workspace for Indian equities. An investor or adviser can ask about a company, screen, backtest with Indian costs, paper-trade and keep the thesis in one account, and every number traces back to the exchange filing.");

// ---------------------------------------------------------------- 2 Problem
s = page();
head(s, "Indian investors can find opinions anywhere, but cannot easily check the numbers or test an idea.");
threeCards(s, [
  ["Filings are messy", "Results arrive as XBRL and scanned PDFs. Period tags collide and data feeds carry 10× errors that chat tools repeat."],
  ["Ideas go untested", "Few retail tools backtest with Indian costs (brokerage, STT, stamp duty), so tips become orders untested."],
  ["Advisers own AI risk", "Since Dec 2024, SEBI-registered research analysts and advisers that use AI must disclose it and are solely responsible for its output."],
], 1.7, 2.85);
rule(s, MX, 4.95, CW, C.ink, 0.75);
[["13.4 Cr", "registered NSE investors"], ["4.6 Cr", "active NSE retail clients"], [n(MK.sebi_firms), "SEBI-registered RA, IA and PMS firms"]].forEach(([stat, label], i) => {
  const x = MX + i * 4.12;
  T(s, stat, x, 5.2, 3.88, 0.56, { fontFace: SERIF, fontSize: 31, bold: true, color: C.ink });
  T(s, label, x, 5.82, 3.88, 0.36, { fontSize: 14.5, color: C.body });
});
src(s, "NSE Market Pulse (Jul–Aug 2026); SEBI intermediary directory (Oct 2026); SEBI RA and IA amendment regulations notified 16 Dec 2024.");
s.addNotes("Three problems. Exchange data is messy enough that generic AI repeats its errors. Retail investors rarely test an idea with real Indian costs before trading. And since December 2024, registered research analysts and advisers who use AI must disclose it and carry full responsibility for what it produces, so they need output they can check.");

// ---------------------------------------------------------------- 3 Product workflow
s = page();
head(s, "One workflow: screen an idea, backtest it with Indian costs, paper-trade it, track the thesis.");
[
  ["1. Screen", "prod_screener.jpg", "Describe an idea in plain English; adjust the ratios; send it to a backtest."],
  ["2. Backtest", "prod_backtest.jpg", "Five years of returns after brokerage, STT, stamp duty and slippage."],
  ["3. Paper trade", "prod_paper.jpg", "Run the strategy with ₹1 lakh of virtual cash before risking capital."],
  ["4. Track the thesis", "prod_journal.jpg", "Record the reasoning and exit rules, then compare against what happened."],
].forEach(([title, img, desc], i) => {
  const x = MX + i * 3.09;
  pill(s, title, x, 1.56, 2.86, 0.36, { fill: i === 0 ? C.violet : C.violetSoft, color: i === 0 ? C.white : C.violet, fontSize: 12 });
  pic(s, img, x, 2.02, 2.86, 1.79, `${title} on anvest.in`);
  card(s, x, 3.92, 2.86, 1.62, { fill: C.tint, border: C.hair, name: `Loop card ${i + 1}` });
  T(s, desc, x + 0.18, 4.1, 2.5, 1.28, { fontSize: 13.5, color: C.body, lineSpacingMultiple: 1.24 });
  if (i < 3) s.addShape("chevron", { x: x + 2.91, y: 2.78, w: 0.14, h: 0.24, fill: { color: C.violet }, line: { type: "none" }, objectName: `Flow arrow ${i + 1}` });
});
card(s, MX, 5.76, CW, 0.66, { fill: C.violetSoft, border: C.violet, name: "Scope bar" });
T(s, "Live at anvest.in. Research and simulation only: no buy or sell calls, no target prices, no order execution.", MX + 0.24, 5.88, CW - 0.48, 0.42, { fontSize: 14, bold: true, color: C.violet, align: "center", valign: "middle" });
src(s, "Screenshots of the live product, light mode.");
s.addNotes("This is the core loop. Screen in plain English, backtest over five years with Indian transaction costs, paper-trade with virtual cash, and record the thesis. Anvest does not give buy or sell calls or execute orders; it helps people test their own ideas.");

// ---------------------------------------------------------------- 4 Research and coverage
s = page();
head(s, "Ask about any listed company and get an answer built from filed numbers, across stocks, funds and bonds.");
[
  ["AI research on filed data", "Plain-English questions about a company. Figures come from repaired filings, maths runs in code, gaps are stated."],
  ["Coverage today", `${n(COV.dashboard_symbols)} stocks, ${n(COV.mf_schemes_total)} mutual-fund schemes, ${n(COV.bonds_total)} bonds and ${n(COV.ipos_total)} IPOs on one data layer.`],
  ["Wealth and stress simulator", "Goals, inflation and drawdowns across equity, debt and gold, with the maths shown."],
].forEach(([title, desc], i) => {
  const y = 1.62 + i * 1.56;
  card(s, MX, y, 5.95, 1.38, { fill: C.tint, border: C.hair, name: `Platform card ${i + 1}` });
  T(s, title, MX + 0.24, y + 0.16, 5.47, 0.36, { fontFace: SERIF, fontSize: 16, bold: true, color: C.ink });
  T(s, desc, MX + 0.24, y + 0.56, 5.47, 0.76, { fontSize: 13.5, color: C.body, lineSpacingMultiple: 1.2 });
});
pic(s, "prod_ai.jpg", 6.9, 1.64, 5.83, 3.4, "AI company profile on anvest.in");
card(s, 6.9, 5.2, 5.83, 0.66, { fill: C.tint, border: C.hair, name: "Profile caption" });
T(s, "AI company profile: growth, cash conversion and watch-points from filings.", 7.1, 5.3, 5.43, 0.46, { fontSize: 13.5, bold: true, color: C.ink, valign: "middle" });
src(s, `Coverage counts from the production database, 8 Dec 2026. Screenshot of the live product.`);
s.addNotes(`Research is the feature people use most: ${n(R.external_users)} external users have asked ${n(R.external_rows)} questions. The same data layer covers stocks, mutual funds, bonds and IPOs, because advisers and households hold all of them.`);

// ---------------------------------------------------------------- 5 Data advantage
s = page();
head(s, "Indian filings are messy. We repair the data before the AI sees it.");
card(s, MX, 1.54, CW, 0.68, { fill: C.violetSoft, border: C.violet, name: "Insight bar" });
T(s, "We cross-check filings against other sources and run every calculation in code, not in the model.", MX + 0.24, 1.66, CW - 0.48, 0.44, { fontFace: SERIF, fontSize: 15.5, bold: true, color: C.violet, align: "center", valign: "middle" });
[
  ["Reliance Q4 (XBRL)", "Quarter and full-year columns carry the same Jan–Mar date tag.", "The parser restores the true annual period."],
  ["Adani Ports FY25 (data feed)", "A data feed showed ₹1,09,197 Cr profit against ₹11,092 Cr filed, about 10× off.", "Cross-source checks block the outlier before display."],
  ["City Union Bank Q1 (scan)", "Printed PDF: 21.73% capital adequacy. Hidden text layer: 27.73%.", "An OCR check catches the mismatch and rejects the text layer."],
].forEach(([company, raw, fix], i) => {
  const x = MX + i * 4.12;
  card(s, x, 2.42, 3.88, 3.16, { fill: C.white, border: C.rule, name: `Data card ${i + 1}` });
  T(s, company, x + 0.24, 2.6, 3.4, 0.42, { fontFace: SERIF, fontSize: 17, bold: true, color: C.ink });
  rule(s, x + 0.24, 3.08, 3.4, C.hair, 0.75);
  T(s, "RAW SOURCE", x + 0.24, 3.22, 3.4, 0.24, { fontSize: 10.5, bold: true, color: C.redText });
  T(s, raw, x + 0.24, 3.48, 3.4, 0.82, { fontSize: 13.5, color: C.body, lineSpacingMultiple: 1.18 });
  T(s, "WHAT ANVEST DOES", x + 0.24, 4.38, 3.4, 0.24, { fontSize: 10.5, bold: true, color: C.greenText });
  T(s, fix, x + 0.24, 4.64, 3.4, 0.78, { fontSize: 13.5, bold: true, color: C.ink, lineSpacingMultiple: 1.18 });
});
card(s, MX, 5.8, CW, 0.6, { fill: C.tint, border: C.hair, name: "Audit bar" });
T(s, "Audit, 20 Oct 2026: revenue and profit for 50/50 companies' Q2 FY27 results matched their exchange XBRL filings.", MX + 0.24, 5.9, CW - 0.48, 0.4, { fontSize: 14, bold: true, color: C.ink, align: "center", valign: "middle" });
src(s, "Examples from Anvest's data-correction register (Oct–Dec 2026). Audit method and sample in the data provenance memo.");
s.addNotes("General chat tools read Indian filings as they are, so they repeat these errors. Anvest repairs the data first and runs the arithmetic in code. The October audit took the 50 most recent Q2 FY27 filings and compared revenue and profit in our warehouse with the exchange XBRL; all 50 matched.");

// ---------------------------------------------------------------- 6 Traction (honest funnel, shapes only)
s = page();
head(s, `Early usage without paid marketing: ${n(US.registered)} accounts and ${n(R.external_rows)} research questions.`);
cap(s, "External accounts, 8 Dec 2026", MX, 1.48, 7.35);
const funnel = [
  [US.external, "external accounts", "Internal and disposable-domain sign-ups excluded."],
  [R.external_users, "asked research questions", `${n(R.external_rows)} questions in total.`],
  [R.external_repeat_users, "asked more than once", "Came back to research a second time or more."],
  [US.retained_external_2plus_weeks, "used Anvest in 2+ separate weeks", "Our retention measure today."],
];
funnel.forEach(([v, label, note], i) => {
  const y = 1.86 + i * 0.9;
  const w = Math.max(0.9, 3.6 * (v / US.external));
  card(s, MX, y, w, 0.7, { fill: C.violetSoft, border: null, radius: 0.04, name: `Funnel bar ${i + 1}` });
  T(s, n(v), MX + 0.12, y, w - 0.2, 0.7, { fontFace: SERIF, fontSize: 22, bold: true, color: C.violet, valign: "middle" });
  T(s, label, MX + 3.8, y + 0.06, 3.55, 0.32, { fontSize: 14.5, bold: true, color: C.ink });
  T(s, note, MX + 3.8, y + 0.38, 3.55, 0.3, { fontSize: 12, color: C.body });
});
[
  ["₹0 revenue", "Paid plans switch on once the NSE/BSE data licence is signed, the first use of this round."],
  ["No paid marketing", "No spend on ads or paid acquisition to date."],
  ["Next proof point", "Advisers paying for Desk. Month-3 target: licensed checkout and the first paying teams."],
].forEach(([kpi, detail], i) => {
  const y = 1.6 + i * 1.32;
  card(s, 8.2, y, 4.53, 1.15, { fill: i === 2 ? C.violetSoft : C.tint, border: i === 2 ? C.violet : C.hair, name: `Traction fact ${i + 1}` });
  T(s, kpi, 8.42, y + 0.12, 4.1, 0.4, { fontFace: SERIF, fontSize: 19, bold: true, color: C.violet });
  T(s, detail, 8.42, y + 0.54, 4.1, 0.56, { fontSize: 12.5, color: C.body, lineSpacingMultiple: 1.15 });
});
card(s, MX, 5.58, CW, 0.82, { fill: C.white, border: C.rule, name: "Traction strip" });
T(s, "What is proven: people come back to ask research questions. What is not yet proven: that advisers will pay. The round is sized to test that first.", MX + 0.24, 5.72, CW - 0.48, 0.54, { fontSize: 14, bold: true, color: C.ink, align: "center", valign: "middle" });
src(s, "Production database snapshot, 8 Dec 2026, read-only. Counts exclude the founder's own and disposable-domain accounts.");
s.addNotes(`${n(US.registered)} accounts in total, ${n(US.external)} of them external. ${n(R.external_users)} have used AI research and asked ${n(R.external_rows)} questions; ${n(R.external_repeat_users)} came back to ask again and ${n(US.retained_external_2plus_weeks)} used the product in two or more separate weeks. There is no revenue yet because paid plans wait for the exchange data licence. The thing this round must prove first is that advisers pay.`);

// ---------------------------------------------------------------- 7 Business model
s = page();
head(s, "Advisers pay first; free public pages bring retail investors in.");
[
  ["Free", "₹0", "Public stock, fund, bond and simulator pages", "Acquisition", C.tint, C.ink],
  ["Retail Pro", "₹199–₹599/mo", "AI research, costed backtests, alerts and planning", "Consumer revenue", C.tint, C.ink],
  ["Anvest Desk", "₹2,999/seat/mo", "Research workspace for RAs, IAs and mutual-fund distributors", "First revenue", C.violetSoft, C.violet],
  ["Partner API", "₹6–₹15/user/mo", "Read-only filing research inside broker and wealth apps", "Year 2", C.tint, C.ink],
].forEach(([name, price, desc, role, bg, fg], i) => {
  const x = MX + i * 3.08;
  card(s, x, 1.58, 2.9, 2.42, { fill: bg, border: bg === C.violetSoft ? C.violet : C.hair, name: `Plan ${i + 1}` });
  T(s, name, x + 0.2, 1.76, 2.5, 0.34, { fontSize: 14.5, bold: true, color: fg });
  T(s, price, x + 0.2, 2.14, 2.5, 0.44, { fontFace: SERIF, fontSize: 21, bold: true, color: C.ink });
  T(s, desc, x + 0.2, 2.66, 2.5, 0.84, { fontSize: 13, color: C.body, lineSpacingMultiple: 1.18 });
  T(s, role, x + 0.2, 3.58, 2.5, 0.28, { fontSize: 12, bold: true, color: C.violet });
});
[
  ["Why advisers first", "They already pay for research tools, must keep the reasoning behind each report on record, and now answer for any AI they use. The plan assumes three seats per firm."],
  ["How we sell", "Founder-led sales to SEBI-registered firms and top distributors from month 3, then a growth lead and Desk sellers. Retail grows through free pages and search; partners follow in year 2."],
].forEach(([h1, copy], i) => {
  const x = MX + i * 6.18;
  card(s, x, 4.26, 5.95, 2.02, { fill: C.white, border: C.rule, name: `GTM box ${i + 1}` });
  T(s, h1, x + 0.24, 4.46, 5.47, 0.36, { fontFace: SERIF, fontSize: 17, bold: true, color: C.ink });
  T(s, copy, x + 0.24, 4.92, 5.47, 1.24, { fontSize: 14, color: C.body, lineSpacingMultiple: 1.22 });
});
src(s, "List prices before 18% GST. Plan economics and sensitivities in Appendix A1 and A2.");
s.addNotes("Desk is the first revenue line: advisory firms pay for tools already, keep research records under SEBI rules, and are responsible for any AI they use. Free public pages bring in retail users, who convert to Retail Pro over time. Broker and wealth-app partners come in year two.");

// ---------------------------------------------------------------- 8 Competition
s = page();
head(s, "Investors stitch together several tools today. Anvest joins research, testing and tracking in one account.");
table(s, [
  ["Alternative", "Good at", "Where Anvest is different"],
  ["Screener.in, Tijori, Trendlyne", "Deep equity data, ratios and screens", "Adds plain-English research over repaired filings, plus costed backtests and paper trading in the same account."],
  ["Tickertape, smallcase, StockEdge", "Retail-friendly screens, model portfolios and learning", "Lets investors test their own idea with Indian costs before money moves."],
  ["ChatGPT, Perplexity, Claude", "Fast general answers with web search", "Uses repaired Indian filings and runs every calculation in code, so each figure can be traced."],
  ["Excel and broker apps", "Flexible and familiar", "Removes the copy-paste between research, testing and record-keeping."],
], { y: 1.72, colW: [3.0, 3.4, 5.73], rowH: [0.42, 0.95, 0.95, 0.95, 0.95], fontSize: 13.5, boldFirst: true, name: "Competition table" });
src(s, "Public product pages reviewed Oct–Nov 2026. Competitors ship features often; this is a dated snapshot.");
s.addNotes("These are good products, and some of them will add AI. Our difference is the combination: research built on repaired Indian filings, with testing and record-keeping in the same place. The data repair work is the part that takes longest to copy.");

// ---------------------------------------------------------------- 9 Market and why now
s = page();
head(s, `A $${MK.tam_usd_b}B market at list prices; the first buyers are ${n(MK.initial_professional_seats)} adviser seats.`);
[
  [`TAM  ·  $${MK.tam_usd_b}B / yr`, "4.6 Cr active NSE retail clients at Retail Pro prices, plus 3.55 lakh financial professionals at Desk prices.", C.tint, C.ink],
  [`SAM  ·  $${MK.sam_usd_m}M / yr`, `96 lakh active traders, plus ${n(MK.initial_professional_seats)} professional seats.`, C.tint, C.ink],
  [`First buyers  ·  ${n(MK.initial_professional_seats)} seats`, `${n(MK.sebi_firms)} SEBI-registered RA, IA and PMS firms and ${n(MK.top_mfds)} top mutual-fund distributors.`, C.violetSoft, C.violet],
].forEach(([tag, desc, bg, fg], i) => {
  const y = 1.65 + i * 1.54;
  card(s, MX, y, 5.85, 1.36, { fill: bg, border: bg === C.violetSoft ? C.violet : C.hair, name: `Market card ${i + 1}` });
  T(s, tag, MX + 0.24, y + 0.2, 5.37, 0.38, { fontFace: SERIF, fontSize: 17.5, bold: true, color: fg });
  T(s, desc, MX + 0.24, y + 0.64, 5.37, 0.62, { fontSize: 13.5, color: C.body, lineSpacingMultiple: 1.18 });
});
cap(s, "Why now", 6.85, 1.65, 5.88);
[
  ["Dec 2024 · SEBI AI rules", "Registered analysts and advisers using AI must disclose it and are responsible for its output."],
  ["2025–26 · AI cost per answer", "Serving a research answer now costs under ₹1, so a free retail tier is affordable."],
  ["Feb 2025 · SEBI retail algo framework", "A regulated route for rule-based strategies, which we would offer only after RA registration."],
].forEach(([headTxt, bodyTxt], i) => {
  const y = 2.02 + i * 1.42;
  card(s, 6.85, y, 5.88, 1.24, { fill: C.tint, border: C.hair, name: `Catalyst ${i + 1}` });
  T(s, headTxt, 7.1, y + 0.16, 5.38, 0.34, { fontFace: SERIF, fontSize: 15.5, bold: true, color: C.violet });
  T(s, bodyTxt, 7.1, y + 0.56, 5.38, 0.56, { fontSize: 13.5, color: C.body, lineSpacingMultiple: 1.18 });
});
src(s, `Bottom-up at list prices: NSE Market Pulse (Aug 2026); SEBI intermediary directory (Oct 2026); SEBI FY25 trader study; AMFI via Cafemutual (Jun 2026). ${FXT}.`);
s.addNotes(`The market is sized bottom-up from list prices. We start with ${n(MK.initial_professional_seats)} professional seats at SEBI-registered firms and the top mutual-fund distributors, where the December 2024 AI rules create a reason to buy, and widen to active retail traders from free pages.`);

// ---------------------------------------------------------------- 10 Team
s = page();
const hiresTail = TRACK_B
  ? ["M4–M19", "5 engineers and 5 Desk sellers", `Team of ${SB.headcount_m24} by month 24; sellers added as targets are met`]
  : ["Month 9", "Second Desk seller", "Hired only after the first pilots convert to paying teams"];
head(s, "A technical founder who built the product alone; the round funds the first hires.");
card(s, MX, 1.62, 6.2, 4.65, { fill: C.tint, border: C.hair, name: "Founder card" });
T(s, "Harsh Bhardwaj", MX + 0.28, 1.85, 5.64, 0.48, { fontFace: SERIF, fontSize: 25, bold: true, color: C.ink });
T(s, "Founder and CEO  ·  7.5 years of engineering", MX + 0.28, 2.38, 5.64, 0.34, { fontSize: 14.5, bold: true, color: C.violet });
[["IIT Guwahati", 1.5], ["New Relic", 1.32], ["Shiprocket", 1.38], ["Weave", 1.05]].forEach(([org, bw], i) => {
  pill(s, org, MX + 0.28 + [0, 1.6, 3.02, 4.5][i], 2.86, bw, 0.36, { fill: C.white, color: C.ink, border: C.rule, fontSize: 11 });
});
pill(s, "Jaguar Land Rover", MX + 0.28, 3.3, 2.05, 0.36, { fill: C.white, color: C.ink, border: C.rule, fontSize: 11 });
T(s, "• Led production multi-agent AI and distributed backend systems.\n• Built Anvest end to end in 12 months with no outside capital: data pipeline, filing repair, AI research and the web app.\n• Sells the first Desk teams himself from month 3.", MX + 0.28, 3.88, 5.64, 2.25, { fontSize: 14, color: C.body, lineSpacingMultiple: 1.32 });
cap(s, TRACK_B ? "Hires funded by this round" : "Hires funded by this round (months 2–9)", 7.15, 1.62, 5.58);
[
  ["Month 2", "Growth and partnerships lead", "Runs Desk pilots, retail growth and partner talks"],
  ["Month 3", "Data engineer", "Owns exchange ingestion, OCR checks and data accuracy"],
  ["Month 6", "Full-stack / quant engineer", "Builds Desk workspaces, alerts and citations"],
  hiresTail,
].forEach(([when, role, job], i) => {
  const y = 1.98 + i * 0.92;
  card(s, 7.15, y, 5.58, 0.84, { fill: C.white, border: C.rule, name: `Hire ${i + 1}` });
  pill(s, when, 7.3, y + 0.12, 1.12, 0.28, { fill: C.violetSoft, color: C.violet, fontSize: 10 });
  T(s, role, 8.52, y + 0.1, 4.08, 0.3, { fontFace: SERIF, fontSize: 15, bold: true, color: C.ink });
  T(s, job, 7.3, y + 0.46, 5.26, 0.32, { fontSize: 12, color: C.body });
});
src(s, "Hiring months and salaries match the operating model.");
s.addNotes(`Harsh has 7.5 years in AI and backend engineering at New Relic, Shiprocket, Weave and Jaguar Land Rover, and built every part of Anvest himself. The first hire is a growth lead to run adviser pilots, then a data engineer and a full-stack engineer. ${TRACK_B ? "The larger round adds five engineers and five Desk sellers over two years." : "A second seller is hired only once pilots convert."}`);

// ---------------------------------------------------------------- 11 The ask
s = page();
const AR = TRACK_B ? SB : P;
const AU = AR.use_of_funds_usd_k;
const AK = AR.raise_usd_k;
const hires = AR.headcount_m24 - 1;
head(s, TRACK_B
  ? `Raising $1.5M to build the sales team and reach ${short(AR.arr_m24_cr)} ARR in 24 months.`
  : `Raising $${AK}K to start revenue and reach seed metrics in 18 months.`);
T(s, TRACK_B
  ? `$1.5M seed  ·  24-month plan  ·  cash stays positive in the model (low point ${short(AR.cash_low_cr)}, month ${AR.cash_low_month})`
  : `$${AK}K pre-seed  ·  $${M.round_terms.post_money_cap_usd / 1e6}M post-money cap  ·  $${F.raise_usd_k}K first close  ·  cash lasts to month ${AR.cash_out_month} on planned spend`,
  MX, 1.42, CW, 0.34, { fontSize: 14.5, bold: true, color: C.violet, name: "Round terms" });
cap(s, `Use of funds, months 1–${AR.uof_months}`, MX, 1.88, CW);
bar(s, [
  [AU.team / AK, C.violet, `Team ${pct(AU.team, AK)}% ($${AU.team}K)`],
  [AU.compliance_infra / AK, "5B4EB1", pct(AU.compliance_infra, AK) < 12 ? `${pct(AU.compliance_infra, AK)}%\n$${AU.compliance_infra}K` : `Data/SEBI ${pct(AU.compliance_infra, AK)}% ($${AU.compliance_infra}K)`],
  [AU.growth_founder / AK, "7E73C9", pct(AU.growth_founder, AK) < 12 ? `${pct(AU.growth_founder, AK)}%\n$${AU.growth_founder}K` : `Sales ${pct(AU.growth_founder, AK)}% ($${AU.growth_founder}K)`],
  [AU.reserve_runway / AK, "A49CE0", `Reserve ${pct(AU.reserve_runway, AK)}% ($${AU.reserve_runway}K)`],
], MX, 2.22, CW, 0.72);
T(s, `Team: founder + ${hires} hires  |  Data/SEBI: exchange data licence, RA registration, cloud  |  Sales: marketing, commissions, fees  |  Reserve: months ${AR.uof_months + 1}+`, MX, 3.04, CW, 0.32, { fontSize: 12, color: C.body });
cap(s, "Milestones", MX, 3.52, CW);
const last = TRACK_B
  ? ["Month 24 · Series A", `${AR.teams_m24} Desk teams and ${short(AR.arr_m24_cr)} ARR (month 18: ${AR.teams_m18} teams, ${short(AR.arr_m18_cr)}).`]
  : ["Month 18 · Seed round", `${AR.teams_m18} Desk teams and ${short(AR.arr_m18_cr)} ARR (month 15: ${AR.teams} teams, ${short(AR.arr_cr)}).`];
[
  ["Month 3 · Paid launch", `Exchange data licence signed, paid checkout live, first ${AR.teams_m3} paying Desk teams.`],
  ["Month 12 · Repeatable sales", `${AR.teams_m12} Desk teams, ${AR.partners_m12} paying partner${AR.partners_m12 === 1 ? "" : "s"}, SEBI RA application filed, ${short(AR.arr_m12_cr)} ARR.`],
  last,
].forEach(([title, desc], i) => {
  const x = MX + i * 4.12;
  card(s, x, 3.9, 3.88, 2.02, { fill: i === 2 ? C.violetSoft : C.tint, border: i === 2 ? C.violet : C.hair, name: `Milestone ${i + 1}` });
  T(s, title, x + 0.24, 4.1, 3.4, 0.44, { fontFace: SERIF, fontSize: 16.5, bold: true, color: i === 2 ? C.violet : C.ink });
  T(s, desc, x + 0.24, 4.66, 3.4, 1.1, { fontSize: 14, color: C.body, lineSpacingMultiple: 1.22 });
});
T(s, "Harsh Bhardwaj  ·  harsh@anvest.in  ·  anvest.in", MX, 6.16, CW, 0.34, { fontSize: 14, bold: true, color: C.ink, align: "center" });
src(s, `Anvest operating model, ${FXT}. All revenue figures are plan, not results. Bridges and sensitivities in Appendix A1–A2.`);
s.addNotes(TRACK_B
  ? `The $1.5M plan spends $${AK - AU.reserve_runway}K over 24 months on ${hires} hires, the data licence, SEBI registration and sales, and keeps $${AU.reserve_runway}K in reserve. It reaches ${AR.teams_m18} Desk teams and ${short(AR.arr_m18_cr)} ARR at month 18 and ${short(AR.arr_m24_cr)} at month 24; cash stays positive throughout the model.`
  : `We are raising $${AK}K at a $${M.round_terms.post_money_cap_usd / 1e6}M post-money cap, with a $${F.raise_usd_k}K first close and room to $${X.raise_usd_k}K. The first spend is the exchange data licence so paid plans can switch on by month 3. The plan reaches ${AR.teams_m18} Desk teams and ${short(AR.arr_m18_cr)} ARR at month 18, the point to raise a seed round.`);

// ================================================================ Appendix
// A1 Operating model
s = page();
const C1 = TRACK_B ? P : F, C2 = TRACK_B ? X : P, C3 = TRACK_B ? SB : X;
const H1 = TRACK_B ? "$500K" : "$400K", H2 = TRACK_B ? "$750K" : "$500K", H3 = TRACK_B ? "$1.5M" : "$750K";
head(s, `Appendix A1. Month-15 operating model: ${H1}, ${H2} and ${H3}`);
const horizon = (c) => (c.cash_out_month ? `M${c.cash_out_month} / M${c.breakeven_month}` : `Never / M${c.breakeven_month}`);
table(s, [
  ["Line (monthly net revenue, M15)", "Drivers", H1, H2, H3],
  ["Desk", "Founder closes 1 team/mo from M3; each seller 4 teams/mo after ramp. 3 seats/team, 2% monthly churn, ₹2,245 net/seat.", `₹${C1.rev_lakh.desk.toFixed(1)} L`, `₹${C2.rev_lakh.desk.toFixed(1)} L`, `₹${C3.rev_lakh.desk.toFixed(1)} L`],
  ["Partners", "4,000–6,000 users per partner at launch, +6%/mo, ₹15/₹10/₹6 per user tiers.", `₹${C1.rev_lakh.partners.toFixed(1)} L`, `₹${C2.rev_lakh.partners.toFixed(1)} L`, `₹${C3.rev_lakh.partners.toFixed(1)} L`],
  ["Retail Pro", `${n(C2.mau)} monthly users at M15 (${H3}: ${n(C3.mau)}); 0.3% convert/mo, 5% churn, ₹200 net.`, `₹${C1.rev_lakh.retail.toFixed(1)} L`, `₹${C2.rev_lakh.retail.toFixed(1)} L`, `₹${C3.rev_lakh.retail.toFixed(1)} L`],
  ["Net MRR", "After 18% GST and launch discounts", `₹${C1.mrr_lakh.toFixed(1)} L`, `₹${C2.mrr_lakh.toFixed(1)} L`, `₹${C3.mrr_lakh.toFixed(1)} L`],
  ["ARR run-rate", "Net MRR × 12", short(C1.arr_cr), short(C2.arr_cr), short(C3.arr_cr)],
  ["Desk teams (seats)", "", `${C1.teams} (${C1.seats})`, `${C2.teams} (${C2.seats})`, `${C3.teams} (${C3.seats})`],
  ["Spend, months 1–18", "", `₹${C1.spend_m1_18_cr.toFixed(2)} Cr`, `₹${C2.spend_m1_18_cr.toFixed(2)} Cr`, `₹${C3.spend_m1_18_cr.toFixed(2)} Cr`],
  ["Cash runs out / break-even", "No new funding; month-18 team kept", horizon(C1), horizon(C2), horizon(C3)],
], { y: 1.32, colW: [2.3, 5.33, 1.5, 1.5, 1.5], rowH: [0.34, 0.64, 0.5, 0.5, 0.4, 0.38, 0.38, 0.38, 0.42], fontSize: 11.2, boldFirst: true, align: ["left", "left", "right", "right", "right"], emphasise: [5], name: "Bridge table" });
card(s, MX, 5.56, CW, 0.9, { fill: C.tint, border: C.hair, name: "Unit economics" });
T(s, lead("Plan assumptions, not measured results. ", `A Desk seat lists at ₹2,999 (₹2,245 net). After AI and payment costs each added seat keeps about ${P.incremental_desk_gm_pct}% gross margin. A seller costs ₹${P.desk_cac_full_seller_lakh.toFixed(2)} L per team won, recovered in ${P.desk_payback_full_seller_rev} months of that team's revenue. Sellers are added only once the last one is closing teams on plan.`), MX + 0.22, 5.66, CW - 0.44, 0.7, { fontSize: 11.8, lineSpacingMultiple: 1.18 });
src(s, `Anvest operating model, ${FXT}. The monthly model and eight stress cases are available on request.`);
s.addNotes(`Month-15 view of three round sizes. Desk drives revenue in every case. Unit economics are modelled, not measured: there is no paid usage yet. The model and its stress cases, such as slower sales or no partner, are available on request.`);

// A2 Five-year scenario (headline prefix required by finish_deck.py)
s = page();
head(s, `Appendix A2. Five-year scenario: ${short(M.scenario_arr_cr.Y5)} (~$${M.scenario_y5_usd_m}M) ARR`);
cap(s, "Exit ARR by revenue line, ₹ crore", MX, 1.5, 6.4);
table(s, [["", "Sellers*", "Monthly users", "Retail subs", "Desk seats", "Partners (users)", "ARR"],
  ...["M15", "Y2", "Y3", "Y4", "Y5"].map((k) => {
    const d = SD[k];
    return [k, String(d.sellers + 1), n(d.mau), n(d.retail_subs), n(d.seats), `${d.partners} (${n(d.partner_users)})`, short(d.arr_cr)];
  })], { x: 7.2, y: 1.55, w: 5.53, colW: [0.56, 0.7, 0.94, 0.76, 0.64, 1.12, 0.81], rowH: [0.5, 0.38, 0.38, 0.38, 0.38, 0.38], fontSize: 10.5, align: ["left", "right", "right", "right", "right", "right", "right"], boldFirst: true, name: "Scenario table" });
T(s, [
  { text: "Assumptions (all added costs expensed)", options: { bold: true, color: C.ink, breakLine: true } },
  { text: "A seed round and a Series A fund retail growth, engineering and sales.", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: "Retail Pro reaches 0.65% monthly conversion at ₹300 blended net ARPU.", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: "12 broker and wealth partners; rule-based baskets only after SEBI RA approval.", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: `Subscriptions (retail and Desk) make ₹${M.scenario_y5_core_cr} Cr; partners and baskets add ₹${M.scenario_y5_conditional_cr} Cr.`, options: { bullet: { indent: 12 } } },
], 7.2, 4.05, 5.53, 2.4, { fontSize: 12, paraSpaceAfter: 5, name: "Scenario conditions" });
src(s, `Anvest operating model, scenario case. *Including the founder. ${FXT}.`);
s.addNotes(`A scenario, not a forecast. It assumes further funding after month 18. Subscriptions carry most of year-5 revenue; partners and rule-based baskets depend on agreements and SEBI approval, so they are shown separately.`);

// A3 How answers are checked, and the regulatory line
s = page();
head(s, "Appendix A3. How answers are checked, and the SEBI boundary");
cap(s, "Answer pipeline: code computes, the model only explains", MX, 1.4, CW);
table(s, [
  ["Step", "How it works", "Evidence or commitment"],
  ["1. Find", "Resolve the company and reporting period; pull repaired filings and market data.", `${n(COV.dashboard_symbols)} stocks, ${n(COV.mf_schemes_total)} fund schemes, ${n(COV.bonds_total)} bonds, ${n(COV.ipos_total)} IPOs (8 Dec 2026).`],
  ["2. Compute and check", "Calculations run in code; every figure in the answer is checked against the source data.", "Revenue and profit matched the exchange XBRL for 50/50 Q2 FY27 filings (audit, 20 Oct 2026)."],
  ["3. Cite or decline", "Answers link to the filing; missing or out-of-scope data gets a plain refusal.", "Publish a 50-question public accuracy test by month 6."],
], { y: 1.72, colW: [2.2, 5.0, 4.93], rowH: [0.34, 0.56, 0.56, 0.56], fontSize: 11.5, boldFirst: true, name: "Pipeline summary" });
cap(s, "SEBI and data rights", MX, 4.28, CW);
table(s, [
  ["Area", "Rule today", "Funded action"],
  ["Advice", "No buy, sell or hold calls; no target prices; planners use stated maths.", "Legal review before each planning feature ships."],
  ["RA registration and algos", "Backtests and paper trades are simulations; no live execution.", "Apply for SEBI RA registration by month 6; baskets only after approval."],
  ["Exchange data", "Public statutory filings today; paid plans stay off until licensed.", `NSE/BSE data licence funded from the $${AU.compliance_infra}K data and SEBI budget.`],
], { y: 4.62, colW: [2.2, 5.0, 4.93], rowH: [0.34, 0.5, 0.5, 0.5], fontSize: 11, boldFirst: true, name: "Regulatory summary" });
src(s, "Method, sample and open items are set out in the Anvest data provenance memo.");
s.addNotes("Answers are built in three steps: find the right company and period, compute in code and check every figure against the source, then cite the filing or decline. On regulation, Anvest gives no recommendations or target prices, runs no live execution, and will apply for SEBI research-analyst registration with this round.");

pres.writeFile({ fileName: OUT }).then(() => console.log("wrote", OUT));

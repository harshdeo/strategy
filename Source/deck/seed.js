// Redesigned 17-slide Pre-Seed deck (13 Core + 4 Appendix).
// Compound AI research & wealth operating system, light mode throughout.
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
const passM = (QD.passages_exact / 1e6).toFixed(2);
const sens = Object.fromEntries(M.sensitivity.map((r) => [r.case, r]));
const fate = (r) => (r.cash_out_month ? `Cash to month ${r.cash_out_month}` : `Break-even month ${r.breakeven_month}`);
const R = US.workflows.research;
const activationPct = Math.round((US.activated_external / US.external) * 100);
const repeatResearchPct = Math.round((R.external_repeat_users / R.external_users) * 100);
const reach = SD.Y5.mau + SD.Y5.partner_users;

const pres = newDeck({ title: TRACK_B ? "Anvest Seed Track B Deck, December 2026" : "Anvest Pre-Seed Deck, December 2026", footer: TRACK_B ? "Seed Track B" : "Pre-Seed round" });
const page = () => pres.addSlide({ masterName: "Claim and evidence" });
const head = (s, t) => s.addText(t, { placeholder: "title" });

// ---------------------------------------------------------------- 1 Cover
let s = pres.addSlide({ masterName: "Opening page" });
T(s, "Anvest", MX, 0.55, 4.0, 0.6, { fontSize: 32, bold: true, color: C.violet, name: "Brand" });
T(s, "India's document-grounded AI research & wealth operating system.", MX, 1.5, 5.95, 2.35, { fontFace: SERIF, fontSize: 30, bold: true, color: C.ink, lineSpacingMultiple: 1.08, name: "Tagline" });
T(s, "Verified filing intelligence, AI screening, costed backtesting and multi-asset planning: audit-grade for SEBI advisors, plain language for everyday investors.", MX, 3.95, 5.75, 1.12, { fontSize: 15.5, color: C.body, lineSpacingMultiple: 1.18, name: "Subline" });
pic(s, "cover_home.jpg", 6.85, 1.35, 5.88, 3.68, "Anvest home page, light mode, 8 December 2026");
T(s, "anvest.in (live, light mode, 8 Dec 2026)", 6.85, 5.1, 5.88, 0.25, { fontSize: 10, color: C.mute, name: "Hero caption" });
pill(s, `${n(COV.dashboard_symbols)} Stocks · ${n(COV.mf_schemes_total)} MFs · ${n(COV.bonds_total)} Bonds`, MX, 5.55, 4.15, 0.44);
pill(s, `${passM}M Filing Passages`, MX + 4.35, 5.55, 2.55, 0.44);
pill(s, "AI Screener + 5Y Backtester", MX + 7.1, 5.55, 2.95, 0.44);
pill(s, TRACK_B ? "$1.5M Seed" : "$500K Pre-Seed", MX + 10.25, 5.55, 1.88, 0.44, { fill: C.violet, color: C.white });
rule(s, MX, 6.45, CW, C.hair, 0.75);
T(s, TRACK_B ? `Raising $1.5M Seed ($500K–$1.5M+ flexible)  |  Harsh Bhardwaj, Founder & CEO  |  harsh@anvest.in  |  anvest.in  |  ${VERSION}` : `Raising $500K Pre-Seed ($3.5M post-money cap)  |  Harsh Bhardwaj, Founder & CEO  |  harsh@anvest.in  |  anvest.in  |  ${VERSION}`, MX, 6.62, CW, 0.35, { fontSize: 11, color: C.mute, name: "Cover footer" });
s.addNotes(TRACK_B ? "Anvest puts verified filing intelligence and costed strategy testing in plain language for SEBI research analysts and retail investors across India. Raising $1.5M Seed ($500K–$1.5M+ flexible)." : "Anvest puts verified filing intelligence and costed strategy testing in plain language for SEBI research analysts and retail investors across India. Raising $500K Pre-Seed at a $3.5M post-money cap.");

// ---------------------------------------------------------------- 2 Problem
s = page();
head(s, "Institutions have analysts, terminals and quant desks. Everyone else has a PDF and a tip.");
const probs = [
  ["61,875 filings/mo", "Unreadable Disclosures", "NSE and BSE publish tens of thousands of announcements monthly, mostly raw or scanned PDFs read by hand."],
  ["5 Disconnected Tools", "Fragmented Multi-Asset Tools", "Investors and advisors juggle separate portals for filings, equity screeners, backtest spreadsheets, MF/bond tools and wealth planners."],
  ["3,900 liable firms", "New SEBI AI Liability", "Dec 2024 rules make SEBI RAs and IAs personally liable for AI output, banning unverified wrappers."],
];
probs.forEach(([kicker, title, body], i) => {
  const x = MX + i * 4.12;
  card(s, x, 1.65, 3.88, 3.05, { fill: C.tint, border: C.hair, name: `Problem card ${i + 1}` });
  T(s, kicker, x + 0.25, 1.84, 3.38, 0.32, { fontSize: 13, bold: true, color: C.violet });
  T(s, title, x + 0.25, 2.22, 3.38, 0.72, { fontFace: SERIF, fontSize: 18, bold: true, color: C.ink, lineSpacingMultiple: 1.12 });
  T(s, body, x + 0.25, 3.04, 3.38, 1.52, { fontSize: 14, color: C.body, lineSpacingMultiple: 1.18 });
});
rule(s, MX, 5.0, CW, C.ink, 0.75);
[["13.4 Cr", "registered NSE investors"], ["4.6 Cr", "active NSE retail clients"], [n(MK.sebi_firms), "SEBI RA, IA & PMS firms"]].forEach(([stat, label], i) => {
  const x = MX + i * 4.12;
  T(s, stat, x, 5.2, 3.88, 0.55, { fontFace: SERIF, fontSize: 30, bold: true, color: C.ink });
  T(s, label, x, 5.8, 3.88, 0.35, { fontSize: 14, color: C.body });
});
src(s, "NSE Market Pulse (Jul–Aug 2026); SEBI intermediary directory (Oct 2026); Anvest warehouse announcement counts (Aug 2026).");
s.addNotes("Both retail investors and independent SEBI advisory firms sit on the same side of the tools divide: high filing volume, fragmented point tools, and strict regulatory liability for AI errors.");

// ---------------------------------------------------------------- 3 Hard Layer (Hero Slide)
s = page();
head(s, "Indian filings are not machine-ready. Wrapping an LLM around raw feeds fails silently.");
const diffs = [
  ["Reliance Q4 XBRL", "Broken Period Dates", "Quarter and full-year columns both tagged Jan to Mar.", "Parser resolves true annual periods across FY23+ filings."],
  ["Adani Ports FY25", "10x Vendor Conflict", "Secondary feed reported ₹1,09,197 Cr profit vs ₹11,092 Cr filed.", "3,608 conflicts flagged across 1,022 issuers (1,521 ~10x out)."],
  ["City Union Bank Q1", "Corrupted Bank Scans", "Printed PDF reads 21.73% CAR; hidden text layer reads 27.73%.", "OCR trust gates block 10/10 scanned tier-1 bank PDFs."],
];
diffs.forEach(([company, tag, bad, good], i) => {
  const x = MX + i * 4.12;
  card(s, x, 1.55, 3.88, 3.65, { fill: C.white, border: C.rule, name: `Diff card ${i + 1}` });
  T(s, company, x + 0.22, 1.72, 3.44, 0.36, { fontFace: SERIF, fontSize: 18, bold: true, color: C.ink });
  T(s, tag, x + 0.22, 2.1, 3.44, 0.28, { fontSize: 12.5, bold: true, color: C.violet });
  card(s, x + 0.2, 2.48, 3.48, 1.18, { fill: C.redBg, border: null, name: `Bad ${i + 1}` });
  T(s, "RAW SOURCE ERROR", x + 0.32, 2.56, 3.24, 0.22, { fontSize: 9.5, bold: true, color: C.redText });
  T(s, bad, x + 0.32, 2.8, 3.24, 0.8, { fontSize: 13, color: C.ink, lineSpacingMultiple: 1.15 });
  card(s, x + 0.2, 3.8, 3.48, 1.22, { fill: C.greenBg, border: null, name: `Good ${i + 1}` });
  T(s, "ANVEST VERIFIED", x + 0.32, 3.88, 3.24, 0.22, { fontSize: 9.5, bold: true, color: C.greenText });
  T(s, good, x + 0.32, 4.12, 3.24, 0.84, { fontSize: 13, color: C.ink, lineSpacingMultiple: 1.15 });
});
card(s, MX, 5.38, CW, 1.1, { fill: C.violetSoft, border: C.violet, name: "Proof bar" });
T(s, "50/50 Q2 FY27 XBRL match  ·  15,899 cash-flow rows recovered (0 errors)  ·  5,650/5,650 screener parity (7 Dec)", MX + 0.25, 5.47, CW - 0.5, 0.3, { fontSize: 13.5, bold: true, color: C.violet, align: "center" });
T(s, "This same audited data graph and deterministic Python kernel powers every stock, MF, bond, backtest and wealth calculation on Anvest.", MX + 0.25, 5.82, CW - 0.5, 0.58, { fontFace: SERIF, fontSize: 13.8, bold: true, color: C.ink, align: "center", lineSpacingMultiple: 1.1 });
src(s, "Anvest data audits (Jul–Sep 2026), 50-filing source check (20 Oct 2026), 30-company audit (5 Dec 2026) and full cache-to-MV parity check (7 Dec 2026).");
s.addNotes("This data-repair layer is our core engineering barrier. Standard RAG pipelines break silently on Indian XBRL dates, vendor errors and scanned bank PDFs. We check every number deterministically in Python before an answer is displayed.");

// ---------------------------------------------------------------- 4 Product Part 1 (Workflow Depth)
s = page();
head(s, "Three live workflows in one account: filing AI, natural-language screening & 5Y backtests");
pic(s, "prod_ai.jpg", MX, 1.56, 3.88, 2.26, "Live filing-backed AI company profile on anvest.in");
pic(s, "prod_screener.jpg", 4.72, 1.48, 3.88, 2.425, "Natural-language screener over 5,695+ stocks on anvest.in");
pic(s, "prod_backtest.jpg", 8.84, 1.48, 3.88, 2.425, "5-year Indian-cost backtester and paper trading on anvest.in");
[
  ["1. Research · Filing-Backed AI", "AI Profiles & Filing Q&A", `Filing-backed AI profiles (shown: RELIANCE) & conversational Q&A on anvest.in/research over ${(QD.passages_exact / 1e6).toFixed(2)}M passages.`],
  ["2. Screen · Editable Rules", "Natural-Language Screener", `Plain-English prompts compile into editable rules across ${n(COV.screener_universe_mv)}+ stocks with 1-click Backtest handoff.`],
  ["3. Validate · 5Y Indian Costs", "Costed Backtest & Paper Trade", "5Y daily backtests (shown: Blue Chip Pullback) with ₹20 brokerage, STT, stamp duty & 0.10% slippage."],
].forEach(([badge, title, detail], i) => {
  const x = MX + i * 4.12;
  card(s, x, 4.1, 3.88, 2.25, { fill: C.tint, border: C.hair, name: `Workflow step ${i + 1}` });
  pill(s, badge, x + 0.2, 4.28, 2.75, 0.32, { fill: C.violetSoft, color: C.violet, fontSize: 10.5 });
  T(s, title, x + 0.2, 4.7, 3.48, 0.38, { fontFace: SERIF, fontSize: 16.5, bold: true, color: C.ink });
  T(s, detail, x + 0.2, 5.14, 3.48, 1.05, { fontSize: 12.8, color: C.body, lineSpacingMultiple: 1.18 });
});
src(s, "Three independent live surfaces captured 8 Dec 2026 at anvest.in. Strict guardrail: zero buy, sell or hold calls and zero target prices.");
s.addNotes("Slide 4 showcases three independent live workflows in one product: filing-backed AI profiles and conversational Q&A on anvest.in/research, natural-language stock screening across 5,695+ equities, and 5-year Indian-cost backtesting feeding into paper trading.");

// ---------------------------------------------------------------- 5 Product Part 2 (Compound Multi-Asset & Wealth Platform)
s = page();
head(s, "One document-grounded AI brain across every Indian asset and wealth decision");
T(s, "One audited Indian document and Python math engine powering four connected workflows in a single account.", MX, 1.36, CW, 0.32, { fontSize: 14, bold: true, color: C.violet, name: "Compound thesis" });
card(s, MX, 1.74, 6.85, 0.84, { fill: C.violet, border: C.violet, name: "Anvest Core Engine" });
T(s, "ANVEST CORE ENGINE", MX + 0.2, 1.81, 6.45, 0.24, { fontSize: 10.5, bold: true, color: C.violetSoft });
T(s, "Repaired statutory filings + AMFI/RBI data + Deterministic Python math (zero LLM arithmetic)", MX + 0.2, 2.06, 6.45, 0.46, { fontSize: 11.2, bold: true, color: C.white, lineSpacingMultiple: 1.1 });
[
  ["1. Document-Grounded Research", `Plain-English Q&A across ${n(COV.dashboard_symbols)} stocks, ${(SNAP.announcements.total_rows / 1e6).toFixed(2)}M announcements and ${(QD.passages_exact / 1e6).toFixed(2)}M passages with filing links.`],
  ["2. AI Screener & Strategy Lab", `Natural-language rules over ${n(COV.screener_universe_mv)}+ stocks, 5Y costed backtests and paper-trading journals.`],
  ["3. Multi-Asset Discovery", `Unified screening across ${n(COV.mf_schemes_total)} MFs (19,615 share classes), ${n(COV.bonds_total)} bonds and ${n(COV.ipos_total)} IPOs.`],
  ["4. Deterministic Wealth Planning", "Retirement, goal-gap and portfolio stress simulations across equity, debt and gold with open assumptions."],
].forEach(([spokeTitle, spokeDesc], i) => {
  const col = i % 2, row = Math.floor(i / 2);
  const x = MX + col * 3.51, y = 2.7 + row * 1.48;
  card(s, x, y, 3.34, 1.38, { fill: C.tint, border: C.hair, name: `Spoke ${i + 1}` });
  T(s, spokeTitle, x + 0.18, y + 0.1, 2.98, 0.56, { fontFace: SERIF, fontSize: 13.6, bold: true, color: C.ink, lineSpacingMultiple: 1.08 });
  T(s, spokeDesc, x + 0.18, y + 0.7, 2.98, 0.62, { fontSize: 11.2, color: C.body, lineSpacingMultiple: 1.12 });
});
pic(s, "prod_simulator.jpg", 7.7, 1.78, 5.03, 3.12, "Live Portfolio Stress Simulator on anvest.in");
T(s, "Live Portfolio Stress Simulator (anvest.in, no sign-in): deterministic inflation, rate and drawdown tests across equity, debt and gold.", 7.7, 5.0, 5.03, 0.58, { fontSize: 11.5, color: C.body, lineSpacingMultiple: 1.15 });
card(s, MX, 5.76, CW, 0.74, { fill: C.violetSoft, border: C.violet, name: "Compound retention strip" });
T(s, lead("Compound retention advantage: ", "Point tools lose users between stocks, funds, bonds and retirement goals. Anvest keeps the entire investor and SEBI-advisor workflow in one verified account, with strict non-advisory guardrails (zero buy/sell/hold calls)."), MX + 0.22, 5.88, CW - 0.44, 0.54, { fontSize: 12, lineSpacingMultiple: 1.16 });
src(s, `Unified coverage verified in Anvest production warehouse (8 Dec 2026): ${n(COV.dashboard_symbols)} stocks, ${n(COV.mf_schemes_total)} mutual funds, ${n(COV.bonds_total)} bonds and ${n(COV.ipos_total)} IPOs.`);
s.addNotes("We did not build five disconnected tools. One audited multi-asset document warehouse and Python math kernel powers stocks, mutual funds, bonds, costed backtesting and wealth planning in a single account.");

// ---------------------------------------------------------------- 5 Why Now
s = page();
head(s, "Three shifts in 2024–2026 made verified Indian financial AI inevitable");
const catalysts = [
  ["Dec 2024", "SEBI AI Accountability", "SEBI RA & IA amendments mandate AI disclosure and hold advisers solely liable for errors. Citation-backed, deterministic math is now required."],
  ["2025–26", "~₹0.75/Answer Economics", "Efficient multi-step LLMs and local BGE-M3 embeddings drop cost per verified answer below ₹1, enabling a sustainable free retail acquisition funnel."],
  ["Apr 2026", "Retail Algo Clarity", "SEBI's retail algo framework covers all brokers, creating a compliant path for transparent, user-editable rule baskets post-RA approval."],
];
catalysts.forEach(([when, title, desc], i) => {
  const x = MX + i * 4.12;
  card(s, x, 1.62, 3.88, 3.2, { fill: C.tint, border: C.hair, name: `Catalyst ${i + 1}` });
  pill(s, when, x + 0.24, 1.82, 1.35, 0.36, { fill: C.violetSoft, color: C.violet, fontSize: 11 });
  T(s, title, x + 0.24, 2.32, 3.4, 0.72, { fontFace: SERIF, fontSize: 18, bold: true, color: C.ink, lineSpacingMultiple: 1.12 });
  T(s, desc, x + 0.24, 3.14, 3.4, 1.56, { fontSize: 13.8, color: C.body, lineSpacingMultiple: 1.18 });
});
card(s, MX, 5.1, CW, 1.24, { fill: C.white, border: C.violet, pt: 1.0, name: "Global proof" });
T(s, "Global Category Proof: AlphaSense reached $600M+ ARR at a $7.5B valuation (Jun 2026)", MX + 0.3, 5.22, CW - 0.6, 0.36, { fontFace: SERIF, fontSize: 17.5, bold: true, color: C.violet });
T(s, "Source-cited AI research is proven at institutional scale globally. India's 13.4 Cr investors and 3,900+ firms have no verified native equivalent.", MX + 0.3, 5.64, CW - 0.6, 0.58, { fontSize: 13.5, color: C.body, lineSpacingMultiple: 1.16 });
src(s, "SEBI RA (Third Amend.) / IA (Second Amend.) Regs (16 Dec 2024); Retail Algo Circulars (2025); fintech.global (Jun 2026); Anvest measured cost (Nov 2026).");
s.addNotes("Four forces converged: regulatory liability on advisers, cheap inference below ₹1 per query, clear retail algo rules, and global category validation via AlphaSense.");

// ---------------------------------------------------------------- 6 Traction
s = page();
head(s, "5× account growth and 68% repeat AI research usage, with ₹0 marketing spend");
cap(s, "Continuous weekly growth through 8 Dec 2026: real accounts & AI queries (29 fakes excluded)", MX, 1.48, 7.35);
// native chart added by finish_deck.py at MX, 1.8, 7.35 x 3.6
[
  [`${n(US.registered)} real accounts`, `up 5× from 31 on 20 Oct (${n(US.external)} external). ${n(US.activated_external)} activated (${activationPct}%).`],
  [`${repeatResearchPct}% repeat AI`, `${n(R.external_rows)} external AI queries by ${n(R.external_users)} users (${n(R.external_repeat_users)} repeat).`],
  [`${n(US.retained_external_2plus_weeks)} active 2+ wks`, "Multi-week retained external accounts; checkout gated on NSE/BSE licence."],
].forEach(([kpi, detail], i) => {
  const y = 1.6 + i * 1.32;
  card(s, 8.2, y, 4.53, 1.15, { fill: i === 2 ? C.violetSoft : C.tint, border: i === 2 ? C.violet : C.hair, name: `Traction KPI ${i + 1}` });
  T(s, kpi, 8.42, y + 0.12, 4.1, 0.42, { fontFace: SERIF, fontSize: 22, bold: true, color: C.violet });
  T(s, detail, 8.42, y + 0.56, 4.1, 0.5, { fontSize: 12.5, color: C.body, lineSpacingMultiple: 1.1 });
});
card(s, MX, 5.58, CW, 0.88, { fill: C.white, border: C.rule, name: "Traction bottom note" });
T(s, lead("Verified workflow activity & retention: ", `${n(US.retained_external_2plus_weeks)} external accounts returned across 2+ weeks (${n(US.workflows.hypothesis.rows)} hypotheses, ${n(US.workflows.paper_order.rows)} paper orders). After Oct 19's +52 spike (cause unverified), weekly adds held at ~9–13/wk; focus is SEBI RA/IA Desk LOIs.`), MX + 0.22, 5.7, CW - 0.44, 0.66, { fontSize: 12.5, lineSpacingMultiple: 1.15 });
src(s, "Read-only M1 Postgres snapshot (8 Dec 2026). Excluded 29 disposable accounts (mail.tm, maxxspace.com); ₹0 marketing spend.");
s.addNotes("Excluding 29 disposable-domain test accounts from late October, genuine external accounts grew ~5x to 154 (156 total), with 105 activated (68%), 16 retained across 2+ weeks and 68% repeat AI usage.");

// ---------------------------------------------------------------- 7 Market
s = page();
head(s, "A $1.3B Indian market: scale from advisory desks to millions of retail investors");
const tiers = [
  ["TAM", "$1.3B / yr", `₹${n(MK.tam_cr)} Cr: 4.6 Cr active NSE clients + 3.55L pro seats`, C.tint, C.ink],
  ["SAM", "$255M / yr", `₹${n(MK.sam_cr)} Cr: 96L active traders + 21,750 initial pro seats`, C.violetSoft, C.violet],
  TRACK_B
    ? ["Phase 1 Baseline", `₹${M.scenario_arr_cr.Y5} Cr (~$${M.scenario_y5_usd_m}M)`, `Just ${MK.som_share_pct}% of SAM baseline inside $255M SAM`, C.violet, C.white]
    : ["Year-5 Scale", `₹${M.scenario_arr_cr.Y5} Cr (~$${M.scenario_y5_usd_m}M)`, `Just ${MK.som_share_pct}% of SAM across retail, Desk, APIs & baskets`, C.violet, C.white],
];
tiers.forEach(([tag, val, desc, bg, fg], i) => {
  const y = 1.65 + i * 1.48;
  card(s, MX, y, 5.8, 1.28, { fill: bg, border: C.hair, name: `Market tier ${i + 1}` });
  T(s, tag, MX + 0.24, y + 0.16, 1.4, 0.3, { fontSize: 12.5, bold: true, color: fg === C.white ? C.violetSoft : C.violet });
  T(s, val, MX + 0.24, y + 0.48, 5.3, 0.42, { fontFace: SERIF, fontSize: 22, bold: true, color: fg });
  T(s, desc, MX + 0.24, y + 0.92, 5.3, 0.3, { fontSize: 12, color: fg === C.white ? C.white : C.body });
});
cap(s, "Bottom-up sizing at list prices", 6.75, 1.65, 5.98);
table(s, [
  ["Segment", "Population", "List / yr", "Annual Value"],
  ["Active NSE Retail", "4.6 Cr clients", "₹2,388", `₹${n(MK.tam_retail_cr)} Cr`],
  ["Active Traders (SAM)", "96 lakh traders", "₹2,388", `₹${n(MK.sam_retail_cr)} Cr`],
  ["All Professionals", "3.55L seats", "₹35,988", `₹${n(MK.tam_pro_cr)} Cr`],
  [{ text: "Initial Pro Wedge" }, "21,750 seats*", "₹35,988", `₹${MK.sam_pro_cr} Cr`],
], { x: 6.75, y: 2.0, w: 5.98, colW: [1.85, 1.45, 1.15, 1.53], rowH: [0.36, 0.56, 0.56, 0.56, 0.58], fontSize: 12, align: ["left", "right", "right", "right"], emphasise: [4], name: "Market table" });
T(s, TRACK_B ? "Phase 1 models 3.4% of Indian SAM via Desk + retail; broker MCP APIs, AIFs, family offices and regulated baskets expand deeper into $255M SAM / $1.3B TAM." : "Because Anvest unifies stocks, MFs, bonds and wealth planning, all 3,350 top MFDs and SEBI IAs are immediate Desk buyers alongside equity RAs.", 6.75, 5.15, 5.98, 0.85, { fontSize: 13.5, color: C.body, lineSpacingMultiple: 1.18 });
src(s, "NSE Market Pulse (Aug 2026); SEBI FY25 study & directory (Oct 2026); Cafemutual ARN/EUIN counts (Jun 2026). *3,900 SEBI firms + 3,350 top MFDs x 3 seats. FX ₹93/$.");
s.addNotes("India's $1.3B research market spans 4.6 Cr active retail clients and 3.55 lakh registered financial professionals. Capturing just 3.4% of reachable SAM reaches ₹80+ Cr ARR by Year 5.");

// ---------------------------------------------------------------- 8 Go-To-Market
s = page();
head(s, "Land via SEBI desks; compound organic reach and retain across the full wallet");
card(s, MX, 1.62, 5.88, 3.45, { fill: C.violetSoft, border: C.violet, pt: 1.0, name: "GTM Engine 1" });
T(s, "ENGINE 1 · LAND VIA ANVEST DESK (M1–M18)", MX + 0.25, 1.82, 5.38, 0.28, { fontSize: 11.5, bold: true, color: C.violet });
T(s, "Anvest Desk (SEBI RAs, IAs & MFDs)", MX + 0.25, 2.14, 5.38, 0.68, { fontFace: SERIF, fontSize: 18, bold: true, color: C.ink, lineSpacingMultiple: 1.1 });
T(s, "• 3,900 SEBI firms & 3,350 top MFDs facing Dec 2024 AI liability\n• 90-day sprint: 200 firms contacted -> 40 demos -> 10+ pilots\n• Converts to ₹2,999/seat/mo (75% of Month-15 revenue)", MX + 0.25, 2.94, 5.38, 2.0, { fontSize: 13.8, color: C.body, lineSpacingMultiple: 1.32 });

card(s, 6.85, 1.62, 5.88, 3.45, { fill: C.tint, border: C.hair, name: "GTM Engine 2" });
T(s, "ENGINE 2 · ORGANIC INBOUND & EXPAND", 7.1, 1.82, 5.38, 0.28, { fontSize: 11.5, bold: true, color: C.violet });
T(s, "Public Asset Pages & Compound Workflow", 7.1, 2.14, 5.38, 0.68, { fontFace: SERIF, fontSize: 18, bold: true, color: C.ink, lineSpacingMultiple: 1.1 });
T(s, `• ${n(COV.dashboard_symbols)} stocks (${n(SNAP.public_pages_in_sitemap)} in sitemap), ${n(COV.mf_schemes_total)} MFs, ${n(COV.bonds_total)} bonds\n• No-login calculators & simulator pull organic search\n• Expands retention across screening, backtesting & wealth`, 7.1, 2.94, 5.38, 2.0, { fontSize: 13.8, color: C.body, lineSpacingMultiple: 1.32 });

card(s, MX, 5.32, CW, 0.98, { fill: C.white, border: C.rule, name: "Phase 2 GTM" });
T(s, lead("Phase 2 Expansion (Months 10+ / Post-RA): ", "B2B2C Broker & Wealth-App Partner APIs (Kite MCP compatible, ₹6–₹15/active user) and SEBI-compliant Rule-Based Strategy Baskets."), MX + 0.25, 5.5, CW - 0.5, 0.65, { fontSize: 14, lineSpacingMultiple: 1.2 });
src(s, "GTM sequence focuses 100% of Year-1 sales effort on SEBI Desk while public data pages compound organic acquisition.");
s.addNotes("This resolves any split-brain GTM confusion: Anvest Desk is our direct Year-1 revenue wedge, while free public stock/MF/bond pages act as our compounding SEO acquisition funnel.");

// ---------------------------------------------------------------- 9 Business Model & Unit Economics
s = page();
head(s, "High-margin SaaS ladder led by B2B Desk early, compounding into retail scale");
const plans = [
  ["Free Funnel", "₹0", "Public asset pages, screener, simulator & starter AI", "Reach", C.tint, C.ink],
  ["Plus & Pro", "₹199–₹599/mo", "Retail AI Q&A, costed backtests, alerts & wealth tools", "Y4–Y5 #1", C.tint, C.ink],
  ["Anvest Desk", "₹2,999/seat", "Team workspace, filing digests for RAs, IAs & PMS", "75% M15", C.violetSoft, C.violet],
  ["Partner API", "₹6–₹15/user", "Read-only broker APIs + regulated baskets (Y2+)", "20% M15", C.tint, C.ink],
];
plans.forEach(([name, price, desc, role, bg, fg], i) => {
  const x = MX + i * 3.08;
  card(s, x, 1.55, 2.9, 2.35, { fill: bg, border: bg === C.violetSoft ? C.violet : C.hair, name: `Plan ${i + 1}` });
  T(s, name, x + 0.18, 1.72, 2.54, 0.34, { fontSize: 14, bold: true, color: fg });
  T(s, price, x + 0.18, 2.08, 2.54, 0.42, { fontFace: SERIF, fontSize: 21, bold: true, color: C.ink });
  T(s, desc, x + 0.18, 2.58, 2.54, 0.85, { fontSize: 12, color: C.body, lineSpacingMultiple: 1.15 });
  T(s, role, x + 0.18, 3.5, 2.54, 0.28, { fontSize: 11.5, bold: true, color: C.violet });
});
[
  [`${P.incremental_desk_gm_pct}% Incremental GM`, "Per Desk seat (~₹0.75/query). M15 blended 36% reflects fixed data licence amortized early; 78% at Y5."],
  ["₹6,735 Net MRR / Team", "Average 3 seats per Desk team at ₹2,245 net/seat after GST & launch discounts."],
  [`${Math.round(P.desk_payback_months_gm)} mo Inc. GM Payback`, `87% inc. GM (6.1x LTV/CAC). Full-seller CAC ₹${P.desk_cac_full_seller_lakh.toFixed(2)}L (${P.desk_payback_full_seller_rev}m rev); M15 blended 36% GM (2.5x LTV/CAC).`],
].forEach(([kpi, note], i) => {
  const x = MX + i * 4.12;
  card(s, x, 4.18, 3.88, 2.1, { fill: C.white, border: C.rule, name: `Econ card ${i + 1}` });
  T(s, kpi, x + 0.22, 4.36, 3.44, 0.56, { fontFace: SERIF, fontSize: 18.5, bold: true, color: C.violet, lineSpacingMultiple: 1.12 });
  T(s, note, x + 0.22, 5.02, 3.44, 1.12, { fontSize: 13, color: C.body, lineSpacingMultiple: 1.18 });
});
src(s, "Anvest operating model (FX ₹93/$; ARR net of 18% GST). Full sensitivity scenarios moved to Appendix A4.");
s.addNotes("Unit economics are strong at the software layer (87% incremental Desk gross margin). Lower blended M15 margin simply reflects fixed exchange licensing amortized over early ARR before scaling to 78% by Year 5.");

// ---------------------------------------------------------------- 10 Competition (2x2 Matrix)
s = page();
head(s, "No competitor pairs audited Indian filings with end-to-end AI and costed backtests");
// 2x2 Quadrant box on left (x: 0.6..8.45, y: 1.5..6.35)
const qx = MX, qy = 1.62, qw = 7.75, qh = 4.55;
card(s, qx, qy, qw, qh, { fill: C.white, border: C.rule, radius: 0.04, name: "Matrix frame" });
s.addShape("rect", { x: qx + qw / 2, y: qy, w: qw / 2, h: qh / 2, fill: { color: C.violetSoft }, line: { type: "none" }, objectName: "Winning quadrant" });
rule(s, qx, qy + qh / 2, qw, C.mute, 1.0);
s.addShape("line", { x: qx + qw / 2, y: qy, w: 0, h: qh, line: { color: C.mute, width: 1.0 }, objectName: "Vertical axis" });
// Axis labels
T(s, "END-TO-END AI + COSTED BACKTEST", qx, qy - 0.28, qw, 0.24, { fontSize: 10.5, bold: true, color: C.violet, align: "center" });
T(s, "STATIC SCREENER / POINT TOOL", qx, qy + qh + 0.06, qw, 0.24, { fontSize: 10, bold: true, color: C.mute, align: "center" });
T(s, "Raw Feeds /\nPrice-Only", qx + 0.12, qy + qh / 2 - 0.45, 1.6, 0.42, { fontSize: 10, bold: true, color: C.mute });
T(s, "Audited Filing\nWarehouse", qx + qw - 1.72, qy + qh / 2 - 0.45, 1.6, 0.42, { fontSize: 10, bold: true, color: C.violet, align: "right" });

const plotNode = (label, nx, ny, highlight = false, pw = null) => {
  const w = pw || (highlight ? 1.8 : 1.44);
  const px = Math.max(qx + 0.14, Math.min(qx + qw - w - 0.14, qx + nx * qw - w / 2));
  const py = qy + (1 - ny) * qh - 0.2;
  pill(s, label, px, py, w, 0.38, {
    fill: highlight ? C.violet : C.white,
    color: highlight ? C.white : C.ink,
    border: highlight ? C.violet : C.rule,
    fontSize: highlight ? 13 : 10.8,
  });
};
plotNode("Anvest", 0.78, 0.78, true);
plotNode("Perplexity / ChatGPT", 0.26, 0.68, false, 2.05);
plotNode("Streak (Technical)", 0.22, 0.35, false, 1.82);
plotNode("Multibagg", 0.49, 0.56);
plotNode("Trendlyne", 0.59, 0.42);
plotNode("Tijori", 0.68, 0.24);
plotNode("Screener.in", 0.76, 0.14);

[
  ["Legacy Screeners", "Screener, Tijori & Trendlyne offer equity ratios and timelines, but lack MFs/bonds, costed backtests and conversational planning."],
  ["Price & Chat Wrappers", "Streak lacks fundamental filings; Perplexity & ChatGPT lack repaired Indian XBRL/OCR data and deterministic Python math."],
  ["Anvest Advantage", "Single audited multi-asset warehouse connecting filing Q&A, AI screening, 5Y costed backtests, MFs/bonds and wealth simulation."],
].forEach(([h1, desc], i) => {
  const y = 1.62 + i * 1.6;
  card(s, 8.65, y, 4.08, 1.4, { fill: i === 2 ? C.violetSoft : C.tint, border: i === 2 ? C.violet : C.hair, name: `Comp note ${i + 1}` });
  T(s, h1, 8.85, y + 0.14, 3.68, 0.32, { fontFace: SERIF, fontSize: 16, bold: true, color: i === 2 ? C.violet : C.ink });
  T(s, desc, 8.85, y + 0.48, 3.68, 0.85, { fontSize: 12.5, color: C.body, lineSpacingMultiple: 1.15 });
});
src(s, "Public product capabilities reviewed Oct–Nov 2026.");
s.addNotes("Plotting the market side-by-side makes our wedge obvious: legacy Indian screeners sit on strong data without an end-to-end AI-to-backtest loop, while chat wrappers lack repaired Indian XBRL/OCR data.");

// ---------------------------------------------------------------- 11 Team
s = page();
head(s, "One systems engineer built the entire platform in 12 months with ₹0 raised");
card(s, MX, 1.62, 6.2, 4.65, { fill: C.tint, border: C.hair, name: "Founder card" });
T(s, "Harsh Bhardwaj", MX + 0.28, 1.85, 5.64, 0.48, { fontFace: SERIF, fontSize: 24, bold: true, color: C.ink });
T(s, "Founder & CEO  ·  7.5 Years AI & Backend Engineering", MX + 0.28, 2.36, 5.64, 0.34, { fontSize: 14, bold: true, color: C.violet });
[["IIT Guwahati", 1.5], ["New Relic", 1.32], ["Shiprocket", 1.38], ["Weave", 1.05]].forEach(([org, bw], i) => {
  const bx = MX + 0.28 + [0, 1.6, 3.02, 4.5][i];
  pill(s, org, bx, 2.84, bw, 0.36, { fill: C.white, color: C.ink, border: C.rule, fontSize: 11 });
});
pill(s, "Jaguar Land Rover", MX + 0.28, 3.28, 2.05, 0.36, { fill: C.white, color: C.ink, border: C.rule, fontSize: 11 });
T(s, "• Senior engineering lead on production multi-agent AI & distributed backends\n• 12 months, ₹0 raised: built multi-asset data engine, XBRL/OCR gates, AI screener, 5Y backtester, wealth suite & 11,600+ tests\n• Transitioning full-time on round close (clean IP provenance prepared)", MX + 0.28, 3.82, 5.64, 2.25, { fontSize: 13.2, color: C.body, lineSpacingMultiple: 1.28 });

cap(s, TRACK_B ? "Core Seed Hires (Months 2–10, matched to model)" : "Core Pre-Seed Hires (Months 2–9, matched to model)", 7.15, 1.62, 5.58);
[
  ["Month 2", "Growth & Partnerships Lead", "Converts SEBI Desk pilots, runs retail PLG & partner APIs"],
  ["Month 3", "Data Engineer", "Owns NSE/BSE ingestion SLAs, OCR & multi-source parity"],
  ["Month 6", "Full-Stack / Quant Engineer", "Ships Desk workspaces, alerts & page-level PDF anchors"],
  [TRACK_B ? "M4/M6/M10" : "M9 (Gated)", TRACK_B ? "Eng + Two Desk Sellers" : "Second Desk Seller", TRACK_B ? "Accelerates broker MCP & Desk to 107 teams at M15" : "Hired on M2–M8 pilot proof; scales to 77 Desk teams at M15"],
].forEach(([when, role, job], i) => {
  const y = 1.98 + i * 0.92;
  card(s, 7.15, y, 5.58, 0.84, { fill: C.white, border: C.rule, name: `Hire ${i + 1}` });
  pill(s, when, 7.3, y + 0.12, 1.12, 0.28, { fill: C.violetSoft, color: C.violet, fontSize: 10 });
  T(s, role, 8.52, y + 0.1, 4.08, 0.3, { fontFace: SERIF, fontSize: 15, bold: true, color: C.ink });
  T(s, job, 7.3, y + 0.46, 5.26, 0.32, { fontSize: 11.5, color: C.body });
});
card(s, 7.15, 5.68, 5.58, 0.66, { fill: C.violetSoft, border: C.violet, name: "Advisory note" });
T(s, "Onboarding 1–2 SEBI-compliance & capital-markets advisors ahead of close.", 7.3, 5.75, 5.28, 0.52, { fontSize: 11.5, bold: true, color: C.violet, valign: "middle" });
src(s, "Hiring schedule and salaries reconcile with the Anvest operating model.");
s.addNotes("Harsh brings 7.5 years of distributed backend and multi-agent AI engineering experience across New Relic, Shiprocket, Weave and JLR, and built the entire live platform solo with zero outside capital. Transitioning full-time upon close with clean IP documentation.");

// ---------------------------------------------------------------- 12 The Ask & 18-Month Plan
s = page();
const AR = TRACK_B ? SB : P;
const AU = TRACK_B ? UB : U;
const AK = AR.raise_usd_k;
head(s, TRACK_B ? "Raising $1.5M Seed ($500K–$1.5M+ flexible) to scale Desk, broker MCP & hiring" : "Raising $500K Pre-Seed to start licensed revenue and reach Institutional Seed");
T(s, TRACK_B ? "Modeled $1.5M Seed case (BE M40, no cash-out) · Zero hardcoded cap · CCD / CCPS / iSAFE" : "$500K Pre-Seed · $3.5M post-money cap · 36-mo cash horizon (18-mo milestone plan)", MX, 1.42, CW, 0.34, { fontSize: 14, bold: true, color: C.violet, name: "Round terms" });
cap(s, TRACK_B ? "Use of funds ($1.5M derived M1–18 spend + M19+ scale reserve)" : "Use of funds ($500K derived M1–18 spend + M19–36 buffer)", MX, 1.85, CW);
bar(s, [
  [AU.team / AK, C.violet, `Team ${pct(AU.team, AK)}% ($${AU.team}K)`],
  [AU.compliance_infra / AK, "5B4EB1", pct(AU.compliance_infra, AK) < 10 ? `${pct(AU.compliance_infra, AK)}%\n$${AU.compliance_infra}K` : `Data/Cloud ${pct(AU.compliance_infra, AK)}% ($${AU.compliance_infra}K)`],
  [AU.growth_founder / AK, "7E73C9", pct(AU.growth_founder, AK) < 12 ? `${pct(AU.growth_founder, AK)}%\n$${AU.growth_founder}K` : `GTM ${pct(AU.growth_founder, AK)}% ($${AU.growth_founder}K)`],
  [AU.reserve_runway / AK, "A49CE0", `Buffer ${pct(AU.reserve_runway, AK)}% ($${AU.reserve_runway}K)`],
], MX, 2.2, CW, 0.68);
T(s, TRACK_B ? `Team ($${AU.team}K): hires + sellers  |  Data/Cloud ($${AU.compliance_infra}K)  |  GTM ($${AU.growth_founder}K)  |  M19+ Scale Reserve ($${AU.reserve_runway}K): BE M${AR.breakeven_month}` : `Team ($${AU.team}K): 4 hires + founder  |  Data/SEBI/Cloud ($${AU.compliance_infra}K)  |  GTM ($${AU.growth_founder}K)  |  M19–36 Buffer ($${AU.reserve_runway}K): 36-mo cash`, MX, 2.98, CW, 0.32, { fontSize: 11.5, color: C.body });

cap(s, "18-Month Value-Inflection Milestones", MX, 3.45, CW);
[
  ["Month 3", "Licensed Checkout", TRACK_B ? "Exchange licence confirmed, checkout live, 10+ paid Desk pilots & Plus/Pro" : "Exchange licence confirmed, checkout live, 10+ paid Desk pilots & initial Plus/Pro"],
  ["Month 6", "Benchmark & RA", `Public 50-Q AI benchmark published; SEBI RA filed; ~${AR.teams_m6} Desk teams`],
  ["Month 12", "Scale & Partner #1", `~${AR.teams_m12} Desk teams, ${AR.partners_m12} paid Broker Partner(s), ${short(AR.arr_m12_cr)} ARR`],
  ["Month 18", "Series A / Seed Ready", `~${AR.teams_m18} Desk teams, ${short(AR.arr_m18_cr)} ARR, ${AR.partners} partners -> Series A ready`],
].forEach(([m, title, desc], i) => {
  const x = MX + i * 3.08;
  card(s, x, 3.8, 2.9, 2.15, { fill: i === 3 ? C.violetSoft : C.tint, border: i === 3 ? C.violet : C.hair, name: `Milestone ${i + 1}` });
  pill(s, m, x + 0.18, 3.98, 1.15, 0.32, { fill: i === 3 ? C.violet : C.white, color: i === 3 ? C.white : C.violet, border: C.violet, fontSize: 11 });
  T(s, title, x + 0.18, 4.42, 2.54, 0.38, { fontFace: SERIF, fontSize: 17, bold: true, color: C.ink });
  T(s, desc, x + 0.18, 4.86, 2.54, 0.95, { fontSize: 12.5, color: C.body, lineSpacingMultiple: 1.18 });
});
T(s, TRACK_B ? `harsh@anvest.in  ·  anvest.in  ·  $1.5M Seed: BE M${SB.breakeven_month} (no cash-out)  |  Y5 Modeled Baseline: ${short(M.scenario_arr_cr.Y5)} (~$${M.scenario_y5_usd_m}M)` : `harsh@anvest.in  ·  anvest.in  ·  Cash lasts to M${P.cash_out_month} (M${P.breakeven_month} BE needs ~₹20L more, or $750K)`, MX, 6.18, CW, 0.35, { fontSize: 13.5, bold: true, color: C.ink, align: "center" });
src(s, TRACK_B ? "Anvest operating model (FX ₹93/$). Milestones derive from the 18-month Seed Track B plan." : "Anvest operating model (FX ₹93/$). Targets are milestones from the 18-month Pre-Seed plan.");
s.addNotes(TRACK_B ? "Modeled $1.5M Seed Track B plan reaches ₹1.31 Cr M15 ARR (₹1.69 Cr M18 ARR) and Month-40 operating break-even with no cash-out; flexible $500K–$1.5M+ sizing." : "Raising $500K Pre-Seed ($3.5M cap; $400K min close, room to $750K). On fixed planned spend, $500K gives a 36-month cash horizon; reaching M44 operating break-even requires ~₹20 L (~$22K) more, or the $750K case.");

// ================================================================ Appendix (4 Slides)
// A1 Bridge
s = page();
const C1 = TRACK_B ? P : F, C2 = TRACK_B ? X : P, C3 = TRACK_B ? SB : X;
const H1 = TRACK_B ? "$500K" : "$400K", H2 = TRACK_B ? "$750K" : "$500K", H3 = TRACK_B ? "$1.5M" : "$750K";
head(s, TRACK_B ? "Appendix A1. Seed Track B ($1.5M) vs $500K / $750K month-15 revenue bridge" : "Appendix A1. 18-month operating model and month-15 revenue bridge");
table(s, [
  ["Line", "Drivers", H1, H2, H3],
  ["Desk", "Founder 1 team/mo from M3. Sellers 4 teams/mo ramped. 3 seats/team, 2% churn, ₹2,245 net/seat.", `₹${C1.rev_lakh.desk.toFixed(1)} L`, `₹${C2.rev_lakh.desk.toFixed(1)} L`, `₹${C3.rev_lakh.desk.toFixed(1)} L`],
  ["Partners", TRACK_B ? "3–4 paid partners by M15 (4k–6k users each, +6%/mo, ₹15/₹10/₹6 tiers)." : "Paid M10 & M14 ($750K: M9, M12, M15). 4,000 users each, +6%/mo, ₹15/₹10/₹6 tiers.", `₹${C1.rev_lakh.partners.toFixed(1)} L`, `₹${C2.rev_lakh.partners.toFixed(1)} L`, `₹${C3.rev_lakh.partners.toFixed(1)} L`],
  ["Individuals", `${n(C2.mau)} MAU at M15 (${H3}: ${n(C3.mau)}). 0.3% convert/mo, 5% churn, ₹200 net/sub.`, `₹${C1.rev_lakh.retail.toFixed(1)} L`, `₹${C2.rev_lakh.retail.toFixed(1)} L`, `₹${C3.rev_lakh.retail.toFixed(1)} L`],
  ["Net MRR, M15", "Net of 18% GST and launch discounts", `₹${C1.mrr_lakh.toFixed(1)} L`, `₹${C2.mrr_lakh.toFixed(1)} L`, `₹${C3.mrr_lakh.toFixed(1)} L`],
  ["ARR run-rate", "Net MRR x 12", short(C1.arr_cr), short(C2.arr_cr), short(C3.arr_cr)],
  ["Desk teams (seats)", "", `${C1.teams} (${C1.seats})`, `${C2.teams} (${C2.seats})`, `${C3.teams} (${C3.seats})`],
  ["Net burn / month", "Month 15", `₹${C1.net_burn_m15_lakh} L`, `₹${C2.net_burn_m15_lakh} L`, `₹${C3.net_burn_m15_lakh} L`],
  ["Spend, M1–18", "", `₹${C1.spend_m1_18_cr.toFixed(2)} Cr`, `₹${C2.spend_m1_18_cr.toFixed(2)} Cr`, `₹${C3.spend_m1_18_cr.toFixed(2)} Cr`],
  ["Cash horizon", "On fixed planned spend", C1.cash_out_month ? `M${C1.cash_out_month} (BE M${C1.breakeven_month})` : `M${C1.breakeven_month} BE`, C2.cash_out_month ? `M${C2.cash_out_month} (BE M${C2.breakeven_month})` : `M${C2.breakeven_month} BE`, `M${C3.breakeven_month} BE`],
], { y: 1.3, colW: [2.1, 5.53, 1.5, 1.5, 1.5], rowH: [0.34, 0.68, 0.56, 0.44, 0.38, 0.38, 0.38, 0.38, 0.38, 0.38], fontSize: 11.5, boldFirst: true, align: ["left", "left", "right", "right", "right"], emphasise: [5], name: "Bridge table" });
src(s, "Anvest operating model (FX ₹93/$). Cash-out reflects fixed plan spend without bridging ~₹20 L at M43 for $500K.");

// A2 5-Year Venture Scale Scenario (chart added by finish_deck.py)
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

// A3 Verification Architecture & Regulatory Guardrails
s = page();
head(s, "Appendix A3. Verification architecture and SEBI regulatory posture");
cap(s, "5-Step Answer Pipeline (Code computes; AI only explains)", MX, 1.45, CW);
table(s, [
  ["Step", "How it works", "Measured scope / guardrail"],
  ["1. Interpret & Retrieve", "Shared ranker resolves company & period; pulls from Postgres & Qdrant.", `${n(QD.passages_exact)} passages across ${n(QD.distinct_doc_id)} doc IDs (8 Dec 2026).`],
  ["2. Compute & Validate", "Deterministic Python math + post-LLM numeric claim-ledger check.", "50/50 Q2 FY27 XBRL match; 5,650/5,650 parity; 0 unsupported figures."],
  ["3. Cite & Abstain", "Links directly to exchange filings; declines missing/out-of-scope data.", "Page-level PDF anchors & sealed 50-Q public benchmark by M6."],
], { y: 1.8, colW: [2.2, 5.2, 4.73], rowH: [0.34, 0.56, 0.56, 0.56], fontSize: 11.5, boldFirst: true, name: "Pipeline summary" });
cap(s, "SEBI Compliance & Data Rights", MX, 4.05, CW);
table(s, [
  ["Area", "Current Product Rule", TRACK_B ? "Funded Seed Action" : "Funded Pre-Seed Action"],
  ["Advice Boundary", "Zero buy/sell/hold calls, zero target prices, deterministic planners only.", "Counsel review before each planning feature release."],
  ["SEBI RA / Retail Algos", "Backtests & paper trading are educational simulations; no live execution.", "SEBI RA (16 Dec 2024 Regs) filed M6; live baskets wait approval."],
  ["Exchange Data", "Statutory filings indexed; paywall stays gated pre-licence.", `Derived M1–18 data/SEBI/cloud budget ($${AU.compliance_infra}K) covers NSE/BSE terms.`],
], { y: 4.4, colW: [2.2, 5.2, 4.73], rowH: [0.34, 0.52, 0.52, 0.52], fontSize: 11.5, boldFirst: true, name: "Regulatory summary" });
src(s, "Full technical & eval details in Anvest_Data_Provenance_Memo.pdf.");

// A4 Downside Sensitivity Summary (4 key cases)
s = page();
head(s, TRACK_B ? "Appendix A4. Downside stress tests on the $500K base plan ($1.5M adds M19+ buffer)" : "Appendix A4. Downside stress tests on the $500K plan");
const keepCases = ["Plan as modelled", "No paying partner", "Sellers close 2 teams a month, not 4", "No partner, 3 teams a month, 2 seats"];
table(s, [["Scenario (fixed cost base)", "ARR, M15", "ARR, M18", "Teams, M15", "Cash-out month"],
  ...M.sensitivity.filter((r) => keepCases.includes(r.case)).map((r) => [r.case, short(r.arr_m15_cr), short(r.arr_m18_cr), String(r.teams_m15), r.cash_out_month ? `Month ${r.cash_out_month}` : `BE M${r.breakeven_month}`])],
{ y: 1.65, colW: [4.8, 1.7, 1.7, 1.7, 2.23], rowH: [0.44, 0.58, 0.58, 0.58, 0.58], fontSize: 13, align: ["left", "right", "right", "right", "right"], emphasise: [1], name: "Sensitivity summary" });
card(s, MX, 4.85, CW, 1.25, { fill: C.tint, border: C.hair, name: "Stop rule" });
T(s, lead("Disciplined Capital Stop Rule: ", "Hiring a second seller depends on pilot conversion. If 200 SEBI firms produce fewer than 3 paid pilots, we refine ICP or pricing before expanding sales spend. Every single-assumption miss still preserves 28–32+ months of runway."), MX + 0.28, 5.05, CW - 0.56, 0.85, { fontSize: 14, lineSpacingMultiple: 1.2 });
src(s, "Anvest operating model sensitivities (FX ₹93/$). Full 8-case table inside Anvest_Operating_Model.xlsx.");

pres.writeFile({ fileName: OUT }).then(() => console.log("wrote", OUT));

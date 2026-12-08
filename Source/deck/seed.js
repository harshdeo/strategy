// Redesigned 16-slide Pre-Seed deck (12 Core + 4 Appendix).
// Crisp high-whitespace visual cards, large body text, zero dense paragraphs, light mode throughout.
const { C, SERIF, SANS, W, MX, CW, VERSION, newDeck, T, lead, cap, src, rule, card, pill, bar, table, pic } = require("./lib");
const M = require("./model.json");
const SNAP = require("../product_metrics_snapshot_20261208.json");
const US = SNAP.users_and_usage;
const COV = SNAP.coverage;
const QD = SNAP.qdrant_corporate_announcements;
const OUT = process.argv[2] || "seed.pptx";

const F = M.first_close, P = M.target, X = M.maximum, SD = M.scenario_drivers, MK = M.market;
const short = (cr) => (cr < 1 ? `₹${Math.round(cr * 100)} L` : `₹${String(+cr.toFixed(2))} Cr`);
const n = (x) => Math.round(x).toLocaleString("en-IN");
const U = P.use_of_funds_usd_k;
const pct = (v) => Math.round((v / P.raise_usd_k) * 100);
const sens = Object.fromEntries(M.sensitivity.map((r) => [r.case, r]));
const fate = (r) => (r.cash_out_month ? `Cash to month ${r.cash_out_month}` : `Break-even month ${r.breakeven_month}`);
const R = US.workflows.research;
const activationPct = Math.round((US.activated_external / US.external) * 100);
const repeatResearchPct = Math.round((R.external_repeat_users / R.external_users) * 100);
const reach = SD.Y5.mau + SD.Y5.partner_users;

const pres = newDeck({ title: "Anvest Pre-Seed Deck, December 2026", footer: "Pre-Seed round" });
const page = () => pres.addSlide({ masterName: "Claim and evidence" });
const head = (s, t) => s.addText(t, { placeholder: "title" });

// ---------------------------------------------------------------- 1 Cover
let s = pres.addSlide({ masterName: "Opening page" });
T(s, "Anvest", MX, 0.55, 4.0, 0.6, { fontSize: 32, bold: true, color: C.violet, name: "Brand" });
T(s, "The verified AI research terminal built on repaired Indian exchange filings.", MX, 1.55, 5.95, 2.25, { fontFace: SERIF, fontSize: 31, bold: true, color: C.ink, lineSpacingMultiple: 1.08, name: "Tagline" });
T(s, "Plain-English filing Q&A, editable screens and costed backtests for SEBI analysts and everyday Indian investors.", MX, 4.05, 5.75, 0.95, { fontSize: 16, color: C.body, lineSpacingMultiple: 1.18, name: "Subline" });
pic(s, "cover_home.jpg", 6.85, 1.35, 5.88, 3.68, "Anvest home page, light mode, 8 December 2026");
T(s, "anvest.in (live, light mode, 8 Dec 2026)", 6.85, 5.1, 5.88, 0.25, { fontSize: 10, color: C.mute, name: "Hero caption" });
pill(s, `${n(COV.dashboard_symbols)}+ Indian Stocks`, MX, 5.55, 2.7, 0.44);
pill(s, "6.83M Filing Passages", MX + 2.9, 5.55, 2.85, 0.44);
pill(s, "5,650/5,650 Parity", MX + 5.95, 5.55, 2.6, 0.44);
pill(s, "$500K Pre-Seed", MX + 8.75, 5.55, 3.38, 0.44, { fill: C.violet, color: C.white });
rule(s, MX, 6.45, CW, C.hair, 0.75);
T(s, `Raising $500K Pre-Seed ($3.5M post-money cap)  |  Harsh Bhardwaj, Founder & CEO  |  harsh@anvest.in  |  anvest.in  |  ${VERSION}`, MX, 6.62, CW, 0.35, { fontSize: 11, color: C.mute, name: "Cover footer" });
s.addNotes("Anvest puts verified filing intelligence and costed strategy testing in plain language for SEBI research analysts and retail investors across India. Raising $500K Pre-Seed at a $3.5M post-money cap.");

// ---------------------------------------------------------------- 2 Problem
s = page();
head(s, "Institutions have analysts, terminals and quant desks. Everyone else has a PDF and a tip.");
const probs = [
  ["61,875 filings/mo", "Unreadable Disclosures", "NSE and BSE publish tens of thousands of announcements monthly, mostly raw or scanned PDFs read by hand."],
  ["Zero costed testing", "Fragmented Tools & Tips", "Investors bounce between rigid ratio screeners, manual Excel sheets and unverified messaging-group stock tips."],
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
card(s, MX, 5.42, CW, 0.96, { fill: C.violetSoft, border: C.violet, name: "Proof bar" });
T(s, "50/50 Q2 FY27 XBRL match  ·  15,899 cash-flow rows recovered (0 errors)  ·  5,650/5,650 screener parity (7 Dec)", MX + 0.25, 5.54, CW - 0.5, 0.32, { fontSize: 14, bold: true, color: C.violet, align: "center" });
T(s, "Deterministic Python runs every calculation; AI only interprets and explains verified numbers.", MX + 0.25, 5.9, CW - 0.5, 0.34, { fontFace: SERIF, fontSize: 16, bold: true, color: C.ink, align: "center" });
src(s, "Anvest data audits (Jul–Sep 2026), 50-filing source check (20 Oct 2026), 30-company audit (5 Dec 2026) and full cache-to-MV parity check (7 Dec 2026).");
s.addNotes("This data-repair layer is our core engineering barrier. Standard RAG pipelines break silently on Indian XBRL dates, vendor errors and scanned bank PDFs. We check every number deterministically in Python before an answer is displayed.");

// ---------------------------------------------------------------- 4 Product (Live Today)
s = page();
head(s, "From plain-English question to costed strategy in one live workflow");
pic(s, "prod_research.jpg", MX, 1.48, 5.88, 3.68, "TCS verified financials and filings page on anvest.in");
pic(s, "prod_screener.jpg", 6.85, 1.48, 5.88, 3.68, "Natural-language screener and backtest trigger on anvest.in");
[
  ["1. Ask", "Query 6.83M filing passages with direct source links"],
  ["2. Screen", `Editable filters across ${n(COV.screener_universe_mv)}+ stocks`],
  ["3. Backtest", "5Y history with STT, brokerage, stamp duty & slippage"],
  ["4. Practise & Plan", `Paper trade + ${n(COV.mf_schemes_total)} MFs, ${n(COV.bonds_total)} bonds & simulators`],
].forEach(([step, detail], i) => {
  const x = MX + i * 3.08;
  card(s, x, 5.34, 2.9, 1.08, { fill: C.tint, border: C.hair, name: `Step ${i + 1}` });
  T(s, step, x + 0.16, 5.44, 2.58, 0.3, { fontSize: 13.5, bold: true, color: C.violet });
  T(s, detail, x + 0.16, 5.76, 2.58, 0.6, { fontSize: 11.5, color: C.body, lineSpacingMultiple: 1.12 });
});
src(s, "Live at anvest.in (light mode captures, 8 Dec 2026). Strict product guardrail: zero buy, sell or hold calls and zero target prices.");
s.addNotes("Live today at anvest.in: one connected flow from verified company financials and filing Q&A to editable screens, Indian costed backtesting, paper trading and multi-asset comparison.");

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
card(s, MX, 5.15, CW, 1.1, { fill: C.white, border: C.violet, pt: 1.0, name: "Global proof" });
T(s, "Global Category Proof: AlphaSense reached $600M+ ARR at a $7.5B valuation (Jun 2026)", MX + 0.3, 5.28, CW - 0.6, 0.38, { fontFace: SERIF, fontSize: 18, bold: true, color: C.violet });
T(s, "Source-cited AI research is proven at institutional scale globally. India's 13.4 Cr investors and 3,900+ firms have no verified native equivalent.", MX + 0.3, 5.72, CW - 0.6, 0.42, { fontSize: 14, color: C.body });
src(s, "SEBI RA/IA Amendments (Dec 2024); SEBI Retail Algo Circulars (Feb/Sep 2025); fintech.global (Jun 2026); Anvest measured inference cost (Nov 2026).");
s.addNotes("Four forces converged: regulatory liability on advisers, cheap inference below ₹1 per query, clear retail algo rules, and global category validation via AlphaSense.");

// ---------------------------------------------------------------- 6 Traction
s = page();
head(s, "6× account growth and 68% repeat AI research usage, with ₹0 marketing spend");
cap(s, "Continuous weekly growth through 7 Dec 2026: cumulative accounts & AI queries", MX, 1.48, 7.35);
// native chart added by finish_deck.py at MX, 1.8, 7.35 x 3.6
[
  [`${n(US.registered)} accounts`, `up 6× from 31 on 20 Oct (${n(US.external)} external). ${n(US.activated_external)} activated (${activationPct}%).`],
  [`${repeatResearchPct}% repeat AI`, `${n(R.external_rows)} external AI queries by ${n(R.external_users)} users (${n(R.external_repeat_users)} repeat).`],
  ["Gated solely on license", "Paywall waits on commercial NSE/BSE data licence funded in this round."],
].forEach(([kpi, detail], i) => {
  const y = 1.6 + i * 1.32;
  card(s, 8.2, y, 4.53, 1.15, { fill: i === 2 ? C.violetSoft : C.tint, border: i === 2 ? C.violet : C.hair, name: `Traction KPI ${i + 1}` });
  T(s, kpi, 8.42, y + 0.12, 4.1, 0.42, { fontFace: SERIF, fontSize: 22, bold: true, color: C.violet });
  T(s, detail, 8.42, y + 0.56, 4.1, 0.5, { fontSize: 12.5, color: C.body, lineSpacingMultiple: 1.1 });
});
card(s, MX, 5.62, CW, 0.8, { fill: C.white, border: C.rule, name: "Traction bottom note" });
T(s, lead("Sustained multi-week retention: ", `${n(US.retained_external_2plus_weeks)} external accounts returned across 2+ calendar weeks; ${n(US.backtests.rows)} stored backtests & ${n(US.workflows.hypothesis.rows)} hypotheses. Immediate priority: locking initial SEBI RA design partners alongside checkout launch.`), MX + 0.22, 5.76, CW - 0.44, 0.55, { fontSize: 13, lineSpacingMultiple: 1.15 });
src(s, "Read-only M1 production Postgres snapshot (8 Dec 2026). Continuous 10-week series from 28 Sep to 7 Dec 2026; marketing spend ₹0.");
s.addNotes("Unlike a one-week traffic spike, cumulative accounts and external AI queries compounded continuously through December 7 with zero marketing spend. Paywall activation awaits commercial exchange redistribution licensing funded in this round.");

// ---------------------------------------------------------------- 7 Market
s = page();
head(s, "A $1.3B Indian market: scale from advisory desks to millions of retail investors");
const tiers = [
  ["TAM", "$1.3B / yr", `₹${n(MK.tam_cr)} Cr: 4.6 Cr active NSE clients + 3.55L pro seats`, C.tint, C.ink],
  ["SAM", "$255M / yr", `₹${n(MK.sam_cr)} Cr: 96L active traders + 21,750 initial pro seats`, C.violetSoft, C.violet],
  ["Year-5 Scale", `₹${M.scenario_arr_cr.Y5} Cr (~$${M.scenario_y5_usd_m}M)`, `Just ${MK.som_share_pct}% of SAM across retail, Desk, APIs & baskets`, C.violet, C.white],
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
T(s, "Excludes AIFs, family offices and CA wealth practices, expanding long-term upside beyond $50M+ ARR potential.", 6.75, 5.15, 5.98, 0.85, { fontSize: 13.5, color: C.body, lineSpacingMultiple: 1.18 });
src(s, "NSE Market Pulse (Aug 2026); SEBI FY25 study & directory (Oct 2026); Cafemutual ARN/EUIN counts (Jun 2026). *3,900 SEBI firms + 3,350 top MFDs x 3 seats. FX ₹93/$.");
s.addNotes("India's $1.3B research market spans 4.6 Cr active retail clients and 3.55 lakh registered financial professionals. Capturing just 3.4% of reachable SAM reaches ₹80+ Cr ARR by Year 5.");

// ---------------------------------------------------------------- 8 Go-To-Market
s = page();
head(s, "Monetize early through SEBI desks; compound organic reach via public asset pages");
card(s, MX, 1.62, 5.88, 3.45, { fill: C.violetSoft, border: C.violet, pt: 1.0, name: "GTM Engine 1" });
T(s, "ENGINE 1 · IMMEDIATE REVENUE WEDGE (M1–M18)", MX + 0.25, 1.82, 5.38, 0.28, { fontSize: 11.5, bold: true, color: C.violet });
T(s, "Anvest Desk (SEBI RAs, IAs & PMS)", MX + 0.25, 2.15, 5.38, 0.42, { fontFace: SERIF, fontSize: 20, bold: true, color: C.ink });
T(s, "• 3,900 publicly listed SEBI firms facing Dec 2024 AI liability\n• 90-day sprint: 200 firms contacted -> 40 demos -> 10+ pilots\n• Converts to ₹2,999/seat/mo (75% of Month-15 revenue)", MX + 0.25, 2.7, 5.38, 2.15, { fontSize: 14, color: C.body, lineSpacingMultiple: 1.35 });

card(s, 6.85, 1.62, 5.88, 3.45, { fill: C.tint, border: C.hair, name: "GTM Engine 2" });
T(s, "ENGINE 2 · ZERO-CAC INBOUND FUNNEL", 7.1, 1.82, 5.38, 0.28, { fontSize: 11.5, bold: true, color: C.violet });
T(s, "Public Asset Pages & Free Tools", 7.1, 2.15, 5.38, 0.42, { fontFace: SERIF, fontSize: 20, bold: true, color: C.ink });
T(s, `• ${n(COV.dashboard_symbols)} stock pages (${n(SNAP.public_pages_in_sitemap)} in sitemap), ${n(COV.mf_schemes_total)} MFs, ${n(COV.bonds_total)} bonds\n• No-login calculators & simulator pull organic search\n• Converts retail to Plus/Pro and feeds inbound Desk leads`, 7.1, 2.7, 5.38, 2.15, { fontSize: 14, color: C.body, lineSpacingMultiple: 1.35 });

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
  [`${Math.round(P.desk_payback_months_gm)} mo GM Payback`, `Desk CAC ₹${P.desk_cac_lakh.toFixed(2)} L via founder-led & inbound PLG motion (<12 mo payback).`],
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

const plotNode = (label, nx, ny, highlight = false) => {
  const px = qx + nx * qw - (highlight ? 0.9 : 0.72);
  const py = qy + (1 - ny) * qh - 0.2;
  pill(s, label, px, py, highlight ? 1.8 : 1.44, 0.38, {
    fill: highlight ? C.violet : C.white,
    color: highlight ? C.white : C.ink,
    border: highlight ? C.violet : C.rule,
    fontSize: highlight ? 13 : 11,
  });
};
plotNode("Anvest", 0.78, 0.78, true);
plotNode("Perplexity / ChatGPT", 0.24, 0.68);
plotNode("Streak (Technical)", 0.18, 0.35);
plotNode("Multibagg", 0.48, 0.56);
plotNode("Trendlyne", 0.58, 0.42);
plotNode("Tijori", 0.66, 0.24);
plotNode("Screener.in", 0.74, 0.14);

[
  ["Legacy Screeners", "Screener, Tijori & Trendlyne offer ratio data and timelines, but lack costed backtests, paper trading & conversational planning."],
  ["Price & Chat Wrappers", "Streak lacks fundamental filings; Perplexity & ChatGPT lack repaired Indian XBRL/OCR data and deterministic Python math."],
  ["Anvest Advantage", "Single verified warehouse running filing Q&A -> editable screens -> costed 5Y backtests -> paper trading."],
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
T(s, "• Senior engineering lead on production multi-agent AI & distributed backends\n• Solo-built XBRL repair, OCR gates, 93-route app, backtester & 11,600+ tests\n• Transitioning full-time on round close (clean IP provenance prepared)", MX + 0.28, 3.82, 5.64, 2.2, { fontSize: 13.5, color: C.body, lineSpacingMultiple: 1.3 });

cap(s, "Core Pre-Seed Hires (Months 2–6)", 7.15, 1.62, 5.58);
[
  ["Month 2", "Growth & Partnerships Lead", "Converts SEBI Desk pilots, runs retail PLG & broker API partnerships"],
  ["Month 3", "Data Engineer", "Owns NSE/BSE ingestion SLAs, OCR quality & multi-source redundancy"],
  ["Month 6", "Full-Stack / Quant Engineer", "Ships Desk team workspaces, alerts & page-level PDF citation anchors"],
].forEach(([when, role, job], i) => {
  const y = 2.0 + i * 1.15;
  card(s, 7.15, y, 5.58, 1.0, { fill: C.white, border: C.rule, name: `Hire ${i + 1}` });
  pill(s, when, 7.32, y + 0.16, 1.05, 0.32, { fill: C.violetSoft, color: C.violet, fontSize: 10.5 });
  T(s, role, 8.48, y + 0.14, 4.1, 0.34, { fontFace: SERIF, fontSize: 16, bold: true, color: C.ink });
  T(s, job, 7.32, y + 0.56, 5.24, 0.36, { fontSize: 12, color: C.body });
});
card(s, 7.15, 5.5, 5.58, 0.77, { fill: C.violetSoft, border: C.violet, name: "Advisory note" });
T(s, "SEBI-compliance & capital-markets advisors onboarding alongside round close.", 7.32, 5.66, 5.24, 0.45, { fontSize: 12.5, bold: true, color: C.violet });
src(s, "Hiring schedule and salaries are reconciled in operating_model.py.");
s.addNotes("Harsh brings 7.5 years of distributed backend and multi-agent AI engineering experience across New Relic, Shiprocket, Weave and JLR, and built the entire live platform solo with zero outside capital. Transitioning full-time upon close with clean IP documentation.");

// ---------------------------------------------------------------- 12 The Ask & 18-Month Plan
s = page();
head(s, "Raising $500K Pre-Seed to start licensed revenue and reach Institutional Seed");
T(s, "$3.5M post-money cap · CCD / CCPS / iSAFE (settled with counsel) · $400K first close, room to $750K", MX, 1.42, CW, 0.34, { fontSize: 14, bold: true, color: C.violet, name: "Round terms" });
cap(s, "Use of funds ($500K · 18–24 months runway)", MX, 1.85, CW);
bar(s, [
  [U.team / 500, C.violet, `Team ${pct(U.team)}% ($${U.team}K)`],
  [U.compliance_infra / 500, "5B4EB1", `Licensing/RA ${pct(U.compliance_infra)}% ($${U.compliance_infra}K)`],
  [U.growth_founder / 500, "7E73C9", `Launch/GTM ${pct(U.growth_founder)}% ($${U.growth_founder}K)`],
  [U.reserve_runway / 500, "A49CE0", `Buffer ${pct(U.reserve_runway)}% ($${U.reserve_runway}K)`],
], MX, 2.2, CW, 0.68);
T(s, "Team ($225K): 3 core hires + founder  |  Licensing & Cloud ($100K): NSE/BSE data, SEBI RA, AWS/GCP Mumbai  |  GTM ($100K): checkout & pilots  |  Buffer ($75K): 24+ mo runway", MX, 2.98, CW, 0.32, { fontSize: 11.5, color: C.body });

cap(s, "18-Month Value-Inflection Milestones", MX, 3.45, CW);
[
  ["Month 3", "Licensed Checkout", "Exchange licence confirmed, checkout live, 10+ paid Desk pilots & initial Plus/Pro"],
  ["Month 6", "Benchmark & RA", "Public 50-Q AI benchmark published; SEBI RA filed; ~16 Desk teams"],
  ["Month 12", "Scale & Partner #1", "~54 Desk teams, first paid Broker Partner API live, ₹56 L ARR"],
  ["Month 18", "Institutional Seed", `~${P.teams_m18} Desk teams, ${short(P.arr_m18_cr)} ARR, verified retention -> Seed ready`],
].forEach(([m, title, desc], i) => {
  const x = MX + i * 3.08;
  card(s, x, 3.8, 2.9, 2.15, { fill: i === 3 ? C.violetSoft : C.tint, border: i === 3 ? C.violet : C.hair, name: `Milestone ${i + 1}` });
  pill(s, m, x + 0.18, 3.98, 1.15, 0.32, { fill: i === 3 ? C.violet : C.white, color: i === 3 ? C.white : C.violet, border: C.violet, fontSize: 11 });
  T(s, title, x + 0.18, 4.42, 2.54, 0.38, { fontFace: SERIF, fontSize: 17, bold: true, color: C.ink });
  T(s, desc, x + 0.18, 4.86, 2.54, 0.95, { fontSize: 12.5, color: C.body, lineSpacingMultiple: 1.18 });
});
T(s, `harsh@anvest.in  ·  anvest.in  ·  5-Year Venture Scenario: ${short(M.scenario_arr_cr.Y5)} (~$${M.scenario_y5_usd_m}M) ARR`, MX, 6.18, CW, 0.35, { fontSize: 13.5, bold: true, color: C.ink, align: "center" });
src(s, "Anvest operating model (FX ₹93/$). Targets are milestones from the 18-month Pre-Seed plan.");
s.addNotes("We are raising $500K Pre-Seed at a $3.5M post-money cap ($400K first close, room to $750K) to fund 18–24 months of runway to Institutional Seed readiness at ~100 Desk teams and ₹1.12 Cr+ ARR.");

// ================================================================ Appendix (4 Slides)
// A1 Bridge
s = page();
head(s, "Appendix A1. 18-month operating model and month-15 revenue bridge");
table(s, [
  ["Line", "Drivers", "$400K", "$500K", "$750K"],
  ["Desk", "Founder 1 team/mo from M3. Sellers 4 teams/mo ramped. 3 seats/team, 2% churn, ₹2,245 net/seat.", `₹${F.rev_lakh.desk.toFixed(1)} L`, `₹${P.rev_lakh.desk.toFixed(1)} L`, `₹${X.rev_lakh.desk.toFixed(1)} L`],
  ["Partners", "Paid M10 & M14 ($750K: M9, M12, M15). 4,000 users each, +6%/mo, ₹15/₹10/₹6 tiers.", `₹${F.rev_lakh.partners.toFixed(1)} L`, `₹${P.rev_lakh.partners.toFixed(1)} L`, `₹${X.rev_lakh.partners.toFixed(1)} L`],
  ["Individuals", `${n(P.mau)} MAU at M15 ($750K: ${n(X.mau)}). 0.3% convert/mo, 5% churn, ₹200 net/sub.`, `₹${F.rev_lakh.retail.toFixed(1)} L`, `₹${P.rev_lakh.retail.toFixed(1)} L`, `₹${X.rev_lakh.retail.toFixed(1)} L`],
  ["Net MRR, M15", "Net of 18% GST and launch discounts", `₹${F.mrr_lakh.toFixed(1)} L`, `₹${P.mrr_lakh.toFixed(1)} L`, `₹${X.mrr_lakh.toFixed(1)} L`],
  ["ARR run-rate", "Net MRR x 12", short(F.arr_cr), short(P.arr_cr), short(X.arr_cr)],
  ["Desk teams (seats)", "", `${F.teams} (${F.seats})`, `${P.teams} (${P.seats})`, `${X.teams} (${X.seats})`],
  ["Net burn / month", "Month 15", `₹${F.net_burn_m15_lakh} L`, `₹${P.net_burn_m15_lakh} L`, `₹${X.net_burn_m15_lakh} L`],
  ["Spend, M1–18", "", `₹${F.spend_m1_18_cr.toFixed(2)} Cr`, `₹${P.spend_m1_18_cr.toFixed(2)} Cr`, `₹${X.spend_m1_18_cr.toFixed(2)} Cr`],
  ["Cash horizon", "Assuming fixed plan burn continues", `M${F.cash_out_month}`, `M${P.cash_out_month}`, `M${X.breakeven_month} BE`],
], { y: 1.3, colW: [2.1, 5.53, 1.5, 1.5, 1.5], rowH: [0.34, 0.68, 0.56, 0.44, 0.38, 0.38, 0.38, 0.38, 0.38, 0.38], fontSize: 11.5, boldFirst: true, align: ["left", "left", "right", "right", "right"], emphasise: [5], name: "Bridge table" });
src(s, "Anvest operating model (FX ₹93/$). Workbook available in data room.");

// A2 5-Year Venture Scale Scenario (chart added by finish_deck.py)
s = page();
head(s, `Appendix A2. 5-year scale scenario: ${short(M.scenario_arr_cr.Y5)} (~$${M.scenario_y5_usd_m}M) ARR post-Seed`);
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
src(s, "Anvest operating model. *Including founder. Post-Y5 expands into AIFs, family offices and CA wealth practices. FX ₹93/$.");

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
  ["Area", "Current Product Rule", "Funded Seed Action"],
  ["Advice Boundary", "Zero buy/sell/hold calls, zero target prices, deterministic planners only.", "Counsel review before each planning feature release."],
  ["SEBI RA / Retail Algos", "Backtests & paper trading are educational simulations; no live execution.", "SEBI RA registration filed M6; live baskets wait on approvals."],
  ["Exchange Data", "Statutory filings indexed; paywall stays gated pre-licence.", "$100K licensing/RA/cloud bucket covers NSE/BSE terms pre-checkout."],
], { y: 4.4, colW: [2.2, 5.2, 4.73], rowH: [0.34, 0.52, 0.52, 0.52], fontSize: 11.5, boldFirst: true, name: "Regulatory summary" });
src(s, "Full technical & eval details in Anvest_Data_Provenance_Memo.pdf.");

// A4 Downside Sensitivity Summary (4 key cases)
s = page();
head(s, "Appendix A4. Downside stress tests on the $500K Pre-Seed plan");
const keepCases = ["Plan as modelled", "No paying partner", "Sellers close 2 teams a month, not 4", "No partner, 3 teams a month, 2 seats"];
table(s, [["Scenario (fixed cost base)", "ARR, M15", "ARR, M18", "Teams, M15", "Cash-out month"],
  ...M.sensitivity.filter((r) => keepCases.includes(r.case)).map((r) => [r.case, short(r.arr_m15_cr), short(r.arr_m18_cr), String(r.teams_m15), r.cash_out_month ? `Month ${r.cash_out_month}` : `BE M${r.breakeven_month}`])],
{ y: 1.65, colW: [4.8, 1.7, 1.7, 1.7, 2.23], rowH: [0.44, 0.58, 0.58, 0.58, 0.58], fontSize: 13, align: ["left", "right", "right", "right", "right"], emphasise: [1], name: "Sensitivity summary" });
card(s, MX, 4.85, CW, 1.25, { fill: C.tint, border: C.hair, name: "Stop rule" });
T(s, lead("Disciplined Capital Stop Rule: ", "Hiring a second seller depends on pilot conversion. If 200 SEBI firms produce fewer than 3 paid pilots, we refine ICP or pricing before expanding sales spend. Every single-assumption miss still preserves 28–32+ months of runway."), MX + 0.28, 5.05, CW - 0.56, 0.85, { fontSize: 14, lineSpacingMultiple: 1.2 });
src(s, "Anvest operating model sensitivities (FX ₹93/$). Full 8-case table inside Anvest_Operating_Model.xlsx.");

pres.writeFile({ fileName: OUT }).then(() => console.log("wrote", OUT));

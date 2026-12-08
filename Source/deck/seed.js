// Seed deck. Every model figure comes from model.json (operating_model.py --json); traffic and usage come from
// the frozen snapshots in Source/. finish_deck.py then adds the founder's flow screenshots and the native charts.
const path = require("path");
const { C, SERIF, SANS, W, MX, CW, VERSION, IMG, newDeck, T, lead, cap, src, rule, table, pic } = require("./lib");
const M = require("./model.json");
const AN = require("../analytics_snapshot_20261101.json");
const AN_DEC = require("../analytics_snapshot_20261208.json");
const SNAP = require("../product_metrics_snapshot_20261208.json");
const US = SNAP.users_and_usage;
const COV = SNAP.coverage;
const QD = SNAP.qdrant_corporate_announcements;
const ANN = SNAP.announcements;
const OUT = process.argv[2] || "seed.pptx";

const F = M.first_close, P = M.target, X = M.maximum, SD = M.scenario_drivers, MK = M.market;
const lakh = (cr) => `₹${Math.round(cr * 100)} lakh`;
const crore = (cr) => `₹${String(+cr.toFixed(2))} crore`;
const money = (cr) => (cr < 1 ? lakh(cr) : crore(cr));
const short = (cr) => (cr < 1 ? `₹${Math.round(cr * 100)} L` : `₹${String(+cr.toFixed(2))} Cr`);
const n = (x) => Math.round(x).toLocaleString("en-IN");
const U = P.use_of_funds_usd_k;
const pct = (v) => Math.round((v / P.raise_usd_k) * 100);
const sens = Object.fromEntries(M.sensitivity.map((r) => [r.case, r]));
const fate = (r) => (r.cash_out_month ? `Cash to month ${r.cash_out_month}` : `Break-even month ${r.breakeven_month}`);
const IN = AN.by_country[0];
const inOS = Object.fromEntries(AN.by_country_os.filter((r) => r.country === "IN").map((r) => [r.os, r]));
const allV = AN.by_country.reduce((a, r) => a + r.visitors, 0), allP = AN.by_country.reduce((a, r) => a + r.pageviews, 0);
const phone = Math.round(((inOS.Android.visitors + inOS.iOS.visitors) / IN.visitors) * 100);
const searchTotal = Object.values(AN.search_referred.daily_visitors).reduce((a, b) => a + b, 0);
const searchIN = ["google.com", "bing.com", "android_google_search", "search.brave.com", "duckduckgo.com", "search.yahoo.com", "in.search.yahoo.com"].reduce((a, k) => a + AN.india_referrers[k], 0);
const home = Math.round((AN.search_referred.landing_pages["/"] / searchTotal) * 100);
const R = US.workflows.research;
const reach = SD.Y5.mau + SD.Y5.partner_users;
const activationPct = Math.round((US.activated_external / US.external) * 100);
const repeatResearchPct = Math.round((R.external_repeat_users / R.external_users) * 100);

const pres = newDeck({ title: "Anvest seed deck, December 2026", footer: "Seed round" });
const page = () => pres.addSlide({ masterName: "Claim and evidence" });
const head = (s, t) => s.addText(t, { placeholder: "title" });

// ---------------------------------------------------------------- 1 Opening
let s = pres.addSlide({ masterName: "Opening page" });
T(s, "Anvest", MX, 0.55, 4, 0.6, { fontSize: 30, bold: true, color: C.violet, name: "Company name" });
T(s, "The research tools institutions use, in plain language, for every Indian investor.", MX, 1.5, 6.15, 2.0, { fontFace: SERIF, fontSize: 31, bold: true, color: C.ink, name: "Thesis", lineSpacingMultiple: 1.04 });
T(s, "Ask Anvest Intelligence a question in ordinary words. It answers from exchange filings, builds the screen, tests the idea with Indian trading costs and helps you plan your money. A first-time retail investor can start here. A SEBI-registered analyst can inspect the filing behind every number.", MX, 3.72, 5.95, 1.5, { fontSize: 14.5, color: C.body, lineSpacingMultiple: 1.1, name: "What it does" });
pic(s, "cover_home.jpg", 7.1, 1.5, 5.63, 3.52, "Anvest home page, signed out, 8 December 2026");
T(s, "anvest.in, signed out, 8 Dec 2026", 7.1, 5.08, 5.63, 0.25, { fontSize: 9, color: C.mute, name: "Screenshot caption" });
rule(s, MX, 5.62, CW, C.ink, 0.75);
[[`${n(COV.dashboard_symbols)}+`, "stocks, plus 5,324 funds & 6,201 bonds"], ["2.96 million", "corporate announcements, 6.83M indexed passages"], [`${n(US.registered)} accounts`, `${activationPct}% activated, ${repeatResearchPct}% repeat research users`], ["$500K", "seed round, $3.5M post-money cap"]].forEach(([a, b], i) => {
  const x = MX + i * 3.08;
  T(s, a, x, 5.74, 2.9, 0.42, { fontSize: 21, bold: true, color: C.ink, name: `Fact ${i + 1}` });
  T(s, b, x, 6.17, 2.85, 0.45, { fontSize: 10.5, color: C.body, name: `Fact ${i + 1} label` });
});
T(s, `Harsh Bhardwaj, founder  |  harsh@anvest.in  |  anvest.in  |  ${VERSION}  |  Confidential`, MX, 7.0, CW, 0.26, { fontSize: 9, color: C.mute, name: "Contact line" });
s.addNotes("Anvest puts everyday Indian retail investors on equal footing with institutional desks: verified exchange filings, plain-language screening, cost-adjusted backtesting and financial planning in one place. We launched free public tools for reach, and monetize across consumer subscriptions, professional Desk seats and partner APIs.");

// ---------------------------------------------------------------- 2 Problem
s = page();
head(s, "Institutions have analysts, terminals and quant desks. Everyone else has a PDF and a tip.");
cap(s, "The same four jobs, on either side of the divide", MX, 1.5, CW);
table(s, [
  ["The job", "At an institution", "For a retail investor or independent adviser today"],
  ["Find out what a company actually reported", "Analysts and paid filing search", `Exchange PDFs read by hand, many of them scans. NSE and BSE carried ${n(61875)} announcements in August 2026 alone.`],
  ["Find companies that fit an idea", "Terminal screens on cleaned data", "Ratio screeners that expect a query language, or a stock name in a messaging group"],
  ["Test the idea before risking money", "A quant team with cost models", "A spreadsheet, or a strategy tool built only around price charts"],
  ["See what it does to my money", "A portfolio system and a wealth manager", "Generic calculators, and advice from whoever earns commission on the product"],
], { y: 1.82, colW: [3.5, 3.35, 5.28], rowH: [0.34, 0.68, 0.68, 0.5, 0.5], boldFirst: true, fontSize: 12.5, name: "Divide table" });
T(s, "Retail investors deserve the same clean data, testing and arithmetic as a fund desk, without needing a terminal.", MX, 4.92, 7.1, 1.1, { fontFace: SERIF, fontSize: 21, bold: true, color: C.violet, name: "Takeaway", lineSpacingMultiple: 1.05 });
[["13.4 crore", "unique investors registered with NSE"], ["4.6 crore", "active NSE clients"], [n(MK.sebi_firms), "SEBI-registered research, advisory and PMS firms"]].forEach(([a, b], i) => {
  const y = 4.9 + i * 0.54;
  T(s, a, 8.35, y, 1.65, 0.44, { fontSize: 17, bold: true, color: C.ink, name: `Population ${i + 1}` });
  T(s, b, 10.05, y + 0.03, 2.68, 0.46, { fontSize: 10.5, name: `Population ${i + 1} label` });
});
src(s, "Anvest warehouse by announcement date, snapshot 8 Dec 2026. NSE Market Pulse, Jul and Aug 2026. SEBI intermediary directory, 19 Oct 2026.");
s.addNotes("India added tens of millions of retail investors, yet retail research still runs on tips and raw PDFs. Both everyday investors and small advisory practices sit on the wrong side of the tools gap, so one unified platform serves the full spectrum.");

// ---------------------------------------------------------------- 3 Insight
s = page();
head(s, "Indian filings are not machine-ready. A model pointed at them inherits every error.");
cap(s, "Real filing failures solved in the warehouse, verified by multi-layer audits", MX, 1.5, CW);
table(s, [
  ["What the source does", "A real case", "How far it goes"],
  ["XBRL dates every column with the quarter, even full-year figures. No separate annual file exists.", "RELIANCE Q4 filing: quarter and full-year contexts both say January to March. True period sits in other facts.", "Q4 and annual filings from FY23 onward"],
  ["Cash flow is filed half-yearly and year-to-date, often under a context a parser rejects.", "Recovered only when four lines close their own identity. TCS FY21 operating cash flow (₹38,802 Cr) ties to annual report.", `${n(15899)} rows recovered, none failing reconciliation`],
  ["A secondary source and the filing disagree for the same period.", "ADANIPORTS FY25 profit: ₹1,09,197 Cr in a secondary source, ₹11,092 Cr as filed.", `${n(3608)} conflicts across ${n(1022)} companies; ${n(1521)} are ~10× out`],
  ["Bank results arrive as scans, with a hidden text layer that can be wrong in place.", "City Union Bank Q1 FY27: capital adequacy reads 21.73 on the page and 27.73 in the text layer.", "10 of 10 tier-1 bank results in a 21-filing sample were scans"],
], { y: 1.82, colW: [4.45, 5.0, 2.68], rowH: [0.34, 0.72, 0.72, 0.52, 0.72], fontSize: 12, name: "Filing failures table" });
T(s, [
  { text: "Verified in production (Oct–Dec 2026): ", options: { bold: true, color: C.ink } },
  { text: "50 of 50 audited Q2 FY27 NSE XBRL filings matched on revenue and PAT; 30-company Dec 5 audit verified continuing vs discontinued ROE and bank equity; Dec 7 cache-to-screener parity hit 5,650 of 5,650 stocks with 0 mismatches. Code does the math; AI explains." },
], MX, 5.15, CW, 1.05, { fontSize: 14, lineSpacingMultiple: 1.1, name: "So what" });
src(s, "Anvest data audits (Jul–Sep 2026), 50-filing source check (20 Oct 2026), 30-company filing audit (5 Dec 2026) and full cache-to-MV parity run (7 Dec 2026).");
s.addNotes("Wrapping an LLM around exchange feeds fails silently on mislabelled periods and scanned PDFs. We spent a year building deterministic XBRL repair, OCR trust gates and cross-surface parity checks so every answer sits on verified numbers.");

// ---------------------------------------------------------------- 4 Flow (screenshots added by finish_deck.py)
s = page();
head(s, "From a question to a tested strategy, in one flow");
[
  ["1  Ask", "Ask in plain English", "“Find profitable companies with high ROE and low debt.”"],
  ["2  Screen", "AI builds the screen", `Plain English becomes visible, editable filters across ${n(COV.screener_universe_mv)}+ stocks, with a one-click backtest.`],
  ["3  Backtest", "Test it on history", "Brokerage, STT, stamp duty and slippage built in; alpha, drawdown and Sharpe reported, with every rule shown."],
  ["4  Practise", "Practise, then act", "Paper-trade the strategy with virtual cash and review every decision in a journal."],
].forEach(([tag, h1, b], i) => {
  const x = [0.64, 3.695, 7.027, 10.072][i];
  T(s, tag, x, 1.62, 2.6, 0.3, { fontSize: 13, bold: true, color: C.violet, name: `Step ${i + 1} label` });
  T(s, h1, x, 3.72, 2.75, 0.3, { fontSize: 14, bold: true, color: C.ink, name: `Step ${i + 1} heading` });
  T(s, b, x, 4.04, 2.72, 0.95, { fontSize: 11.5, name: `Step ${i + 1} detail` });
});
T(s, [
  { text: "End-to-end connected workflow on anvest.in: ", options: { bold: true, color: C.ink } },
  { text: "this prompt produced a 516-stock screen (live counts update as filings arrive), a one-year costed backtest and a 10-stock paper basket. Engine v9 enforces 5-year Nifty 500 chunked execution and explicit withholding disclosures." },
], MX, 5.2, 10.1, 0.75, { fontSize: 13, name: "Test note" });
s.addImage({ path: path.join(IMG, "qr_screen.png"), x: 11.53, y: 5.12, w: 1.2, h: 1.2, altText: "QR code to the live screen on anvest.in", objectName: "QR code to live screen" });
T(s, "Try the screen, no sign-in", 10.75, 6.36, 1.98, 0.22, { fontSize: 9, color: C.mute, align: "right", name: "QR caption" });
s.addNotes("This is one continuous path on the live site: natural-language question to editable screen to costed backtest to paper portfolio. Scan the QR code to test the live screener without signing in.");

// ---------------------------------------------------------------- 5 Novice
s = page();
head(s, "A first-time investor gets the same engine, in words they already use");
pic(s, "sim.jpg", MX, 1.5, 6.5, 4.06, "Portfolio simulator on anvest.in, signed out, 8 December 2026");
T(s, `Portfolio simulator, live without sign-in. Explore how inflation spikes, rate cuts or market crashes affect ₹10 lakh across equities, debt and gold, with assumptions visible on the page.`, MX, 5.62, 6.5, 0.6, { fontSize: 10.5, color: C.mute, name: "Simulator caption" });
const nov = [
  ["Ask in ordinary words. ", `“How is ITC doing?” “Is TCS expensive right now?” Answers draw on ${n(COV.dashboard_symbols)} stock pages, filings and shareholding.`],
  ["Plan retirement and goals. ", "Enter age, savings and monthly spending in plain text. Anvest runs deterministic cash-flow math, shows assumptions and solves paths to close the gap."],
  ["Compare funds, bonds and IPOs. ", `${n(COV.mf_schemes_total)} mutual fund schemes (${n(COV.mf_share_classes_total)} share classes), ${n(COV.bonds_total)} G-Secs and bonds, and ${n(COV.ipos_total)} IPOs with prospectus dates.`],
  ["Practise before risking capital. ", "Virtual cash, real exchange prices, realistic fee deductions and a decision journal."],
];
let yy = 1.5;
nov.forEach(([a, b], i) => {
  const h = [0.72, 1.02, 0.78, 0.56][i];
  T(s, lead(a, b), 7.45, yy, 5.28, h, { fontSize: 12.5, name: `Beginner task ${i + 1}` });
  yy += h + 0.1;
});
rule(s, 7.45, 4.9, 5.28);
T(s, lead("Multi-asset unified intelligence: ", "new guest-access AI and unified conversational wealth planning are built and completing sealed evaluation gates before production cutover."), 7.45, 5.0, 5.28, 0.72, { fontSize: 12, name: "Next step" });
T(s, "Anvest shows the arithmetic and the assumptions. It does not tell anyone what to buy.", 7.45, 5.78, 5.28, 0.5, { fontSize: 12.5, bold: true, color: C.violet, name: "Boundary" });
src(s, "Simulator captured signed out, 8 Dec 2026. Asset counts from live M1 warehouse snapshot, 8 Dec 2026.");
s.addNotes("Most investing apps push retail users straight into order placement without helping them understand risk. Anvest lets a beginner test scenarios, inspect mutual funds, bonds and IPOs, and ask plain questions before risking real money.");

// ---------------------------------------------------------------- 6 Traction
s = page();
head(s, "With zero marketing spend, registered accounts grew 6× since October and 68% of AI users repeat");
cap(s, "Organic India traffic breakthrough (Oct) followed by sustained Nov–Dec product usage", MX, 1.5, 7.4);
// native chart added by finish_deck.py at MX, 1.8, 7.4 x 3.45
const facts = [
  [`${n(US.registered)} accounts`, `up from 31 on 20 Oct (${n(US.external)} external). ${n(US.activated_external)} activated a workflow (${activationPct}%).`],
  [`${n(R.external_rows)} AI queries`, `from ${n(R.external_users)} outside users; ${n(R.external_repeat_users)} asked repeatedly (${repeatResearchPct}% repeat rate). ${n(US.retained_external_2plus_weeks)} retained across 2+ weeks.`],
  [`5× India traffic`, `${n(IN.visitors)} India visitors (5.7 pages each, ${phone}% mobile) in Oct; ${n(AN_DEC.india_16d_totals.visitors)} visitors (${AN_DEC.india_16d_totals.pages_per_visitor} pages each) in Nov 22–Dec 7 active telemetry.`],
];
yy = 1.5;
facts.forEach(([a, b], i) => {
  T(s, a, 8.3, yy, 4.43, 0.4, { fontSize: 20, bold: true, color: C.violet, name: `Traction fact ${i + 1}` });
  T(s, b, 8.3, yy + 0.42, 4.43, 0.72, { fontSize: 11.5, name: `Traction fact ${i + 1} detail` });
  yy += 1.24;
});
T(s, lead("Engineering velocity: ", "93 frontend routes, separated read/account/AI services, 11,600+ automated tests across repos, and verified 4 Dec encrypted restore drill."), 8.3, 5.2, 4.43, 0.55, { fontSize: 11, name: "Engineering velocity" });
rule(s, MX, 5.82, CW, C.ink, 0.75);
T(s, lead("Commercial status: ", "pre-revenue; checkout goes live immediately after round close to convert organic consumer demand and initial Desk adviser pilots into paid MRR."), MX, 5.9, CW, 0.35, { fontSize: 11.5, name: "Revenue line" });
src(s, `M1 production snapshot 8 Dec 2026 (read-only aggregate); Vercel Web Analytics India-only (2 Oct–1 Nov in chart; 22 Nov–7 Dec active window). Automated non-India crawler traffic excluded; detail in Appendix A8. Marketing spend: ₹0.`, 6.24, 0.72);
s.addNotes("Since our October snapshot, registered accounts grew nearly sixfold from 31 to 184 with zero ad spend, and 68% of external AI research users came back to ask repeat questions. We are pre-revenue today because checkout is not wired up yet; turning that switch on is a Day 1 post-close priority.");

// ---------------------------------------------------------------- 7 Why now
s = page();
head(s, "Since December 2024 advisers answer for their AI output, and since April 2026 retail algos have a legal route");
table(s, [
  ["When", "What changed", "What it means for Anvest"],
  ["Dec 2024", "SEBI RA and IA amendments: advisers must disclose AI use to clients and remain solely responsible for output.", "Professionals need filing-linked, code-verified answers they can audit before sending to clients."],
  ["2025", "Open broker APIs and Kite MCP allow investors to connect portfolios to external AI tools.", "Portfolio connections exist, but agents still need clean, verified Indian fundamental data underneath."],
  ["2025–26", "Inference costs dropped to ~₹0.75 per verified answer while multi-step reasoning improved.", "For the first time, unit economics support an always-free retail entry tier at Indian price points."],
  ["Apr 2026", "SEBI's retail algo framework applies across brokers. Black-box providers need RA registration and empanelment.", "Transparent, user-editable rules get a clear regulatory path. Anvest shows every rule and tests costs first."],
  ["Jun 2026", "AlphaSense reached $600M+ ARR at a $7.5B valuation selling source-cited AI research to institutions.", "Category value is proven globally. India has 13.4 Cr investors and 3,900+ advisory firms underserved by terminals."],
], { y: 1.55, colW: [1.0, 5.9, 5.23], rowH: [0.34, 0.92, 0.66, 0.66, 0.92, 0.92], fontSize: 13, boldFirst: true, name: "Why now table" });
src(s, "SEBI (Research Analysts) (Third Amendment) Regulations 2024; SEBI (Investment Advisers) (Second Amendment) Regulations 2024; SEBI circulars of 4 Feb and 30 Sep 2025; Zerodha; fintech.global, Jun 2026.");
s.addNotes("Four regulatory and cost shifts hit India at once: SEBI holds advisers liable for AI output, broker APIs opened up, inference became cheap enough to serve retail investors for free, and retail algos gained a rulebook.");

// ---------------------------------------------------------------- 8 Market and first buyers
s = page();
head(s, "A $1.3B Indian market: scale through retail investors, monetize early through SEBI advisers");
cap(s, "Bottom-up market sizing at list prices", MX, 1.5, 7.6);
table(s, [
  ["Segment", "Who", "How many", "Price a year", "Value a year"],
  ["Active retail investors", "Active NSE clients", "4.6 crore", "₹2,388", `₹${n(MK.tam_retail_cr)} Cr`],
  ["Active traders", "SEBI FY25 study population", "96 lakh", "₹2,388", `₹${n(MK.sam_retail_cr)} Cr`],
  ["All professionals", "SEBI firms and ARN holders", "3.55 lakh seats", "₹35,988", `₹${n(MK.tam_pro_cr)} Cr`],
  [{ text: "Initial pro buyers" }, `${n(MK.sebi_firms)} SEBI firms and ${n(MK.top_mfds)} top distributors, 3 seats each`, `${n(MK.initial_professional_seats)} seats`, "₹35,988", `₹${MK.sam_pro_cr} Cr`],
], { y: 1.82, w: 7.6, colW: [1.85, 2.4, 1.25, 1.0, 1.1], rowH: [0.34, 0.44, 0.44, 0.44, 0.62], fontSize: 11.5, align: ["left", "left", "right", "right", "right"], emphasise: [4], name: "Market table" });
T(s, lead(`Total market ₹${n(MK.tam_cr)} Cr ($${MK.tam_usd_b}B). Reachable ₹${n(MK.sam_cr)} Cr ($${MK.sam_usd_m}M). `, `Year-5 scale scenario of ${short(M.scenario_arr_cr.Y5)} captures ${MK.som_share_pct}% of reachable SAM, before adding AIFs, family offices and CA wealth practices.`), MX, 4.62, 7.6, 0.8, { fontSize: 12, name: "Market summary" });
T(s, `Consumer acquisition engine: ${n(COV.dashboard_symbols)} stock pages (${n(SNAP.public_pages_in_sitemap)} indexed in sitemap), ${n(COV.mf_schemes_total)} mutual funds, ${n(COV.bonds_total)} bonds and free calculators compound organic search and social sharing.`, MX, 5.45, 7.6, 0.75, { fontSize: 12, name: "Search note" });
T(s, "Two-engine go-to-market", 8.7, 1.5, 4.03, 0.3, { fontSize: 12, bold: true, color: C.ink, name: "Right heading" });
T(s, "1. Retail bottom-up: free public pages, simulators and guest AI attract everyday investors who convert to Plus/Pro.\n2. Pro Desk wedge: 3,900 listed SEBI firms pay ₹2,999/seat early and validate data accuracy.", 8.7, 1.84, 4.03, 1.5, { fontSize: 12.5, lineSpacingMultiple: 1.08, name: "Why professionals" });
T(s, lead(`${P.seats} pro seats `, `by month 15 (~1% of initial list) plus self-serve retail and 2 partners drive early revenue.`), 8.7, 3.38, 4.03, 0.55, { fontSize: 12, name: "Penetration" });
rule(s, 8.7, 4.0, 4.03, C.ink);
T(s, "First 90 days after close: commercial targets", 8.7, 4.08, 4.03, 0.3, { fontSize: 11.5, bold: true, color: C.ink, name: "Funnel heading" });
[["200", "SEBI firms contacted from public directory"], ["40", "live product demos + self-serve checkout"], ["10", "paid Desk pilots + first retail cohort"]].forEach(([a, b], i) => {
  const y = 4.42 + i * 0.48;
  T(s, a, 8.7, y, 0.75, 0.42, { fontSize: 20, bold: true, color: C.violet, name: `Funnel ${i + 1}` });
  T(s, b, 9.5, y + 0.08, 3.2, 0.34, { fontSize: 12, name: `Funnel ${i + 1} label` });
});
src(s, "NSE Market Pulse, Aug 2026. SEBI FY25 study & intermediary directory, Oct 2026. Cafemutual ARN/EUIN counts, Jun 2026. List prices: Plus ₹199/mo, Pro ₹599/mo, Desk ₹2,999/seat/mo.");
s.addNotes("Our mission and long-term scale come from India's 4.6 crore active retail investors. Selling Anvest Desk to SEBI-registered firms alongside self-serve retail Plus/Pro gives us immediate high-ARPU revenue and real-world accuracy pressure from Day 1.");

// ---------------------------------------------------------------- 9 Business model and plan
s = page();
head(s, `Four compounding revenue lines. On plan, $500K reaches break-even in month ${P.breakeven_month}.`);
cap(s, "Monetization ladder (checkout launches post-close)", MX, 1.5, 7.05);
table(s, [
  ["Plan", "For whom, and what", "Price", "Month-15 revenue"],
  ["Free", "Everyone: stock/MF/bond/IPO pages, screener, simulator and starter AI questions", "₹0", "Organic funnel"],
  ["Plus, Pro", "Retail investors: 150 to 600 AI questions a month, costed backtests, alerts, wealth planning", "₹199–₹599 a month", `${Math.round((P.rev_lakh.retail / P.mrr_lakh) * 100)}% (scales to #1 in Y4–Y5)`],
  ["Desk", "Advisory, research and PMS teams, 1 to 5+ seats. Team workspace & coverage digests", "₹2,999 a seat a month", `${Math.round((P.rev_lakh.desk / P.mrr_lakh) * 100)}%`],
  ["Partner API", "Brokers and wealth apps via per-active-user tiered API (unsigned; target month 10)", "₹15, ₹10, ₹6 a user/mo", `${Math.round((P.rev_lakh.partners / P.mrr_lakh) * 100)}%`],
  ["Baskets", "Rule-based baskets through partner brokers after RA registration & empanelment", "₹250 a month net + share", "Year 2+ (post-approval)"],
], { y: 1.82, w: 7.05, colW: [0.95, 3.4, 1.5, 1.2], rowH: [0.42, 0.56, 0.62, 0.68, 0.68, 0.56], fontSize: 11, boldFirst: true, name: "Pricing table" });
T(s, lead("Unit economics: ", `Desk averages 3 seats at ₹${n(M.pricing.desk_net_seat_month_inr)} net/seat; CAC ₹${P.desk_cac_lakh.toFixed(2)} L repays in ~${Math.round(P.desk_payback_months_revenue)} months revenue. Blended gross margin reaches ${P.gross_margin_pct}% at M15 and ~${M.scenario_y5_gross_margin_pct}% at Y5 scale (model inputs until live cohorts replace them).`), MX, 5.64, 7.05, 0.85, { fontSize: 11, name: "Unit economics" });
cap(s, "Downside resilience ($500K plan, fixed cost base)", 8.0, 1.5, 4.73);
const sensRows = [["Plan as modelled", "Plan as modelled"], ["No paying partner", "No paying partner"], ["Sellers close 3 teams a month, not 4", "Sellers close 3 teams, not 4"], ["Sellers close 2 teams a month, not 4", "Sellers close 2 teams, not 4"], ["Teams average 2 seats, not 3", "Teams average 2 seats, not 3"], ["First Desk sales slip three months", "First sales slip 3 months"], ["No partner, 3 teams a month, 2 seats", "All of: no partner, 3 teams, 2 seats"]];
table(s, [["Case", "Month-15 ARR", "Outcome"], ...sensRows.map(([k, label]) => [label, short(sens[k].arr_m15_cr), fate(sens[k])])], { x: 8.0, y: 1.82, w: 4.73, colW: [2.25, 0.78, 1.7], rowH: [0.42, 0.42, 0.42, 0.42, 0.42, 0.42, 0.42, 0.42], fontSize: 11, align: ["left", "right", "left"], emphasise: [1], name: "Sensitivity table" });
T(s, "Every single-assumption miss still leaves at least 33 months of cash. Combined stress leaves 29.", 8.0, 5.3, 4.73, 0.62, { fontFace: SERIF, fontSize: 15, bold: true, color: C.violet, name: "Sensitivity takeaway" });
src(s, `Anvest operating model; ARR net of 18% GST; ₹95 = $1. Plan: ${short(P.arr_cr)} at M15, ${short(P.arr_m18_cr)} at M18, cash low ₹${Math.round(P.cash_low_cr * 100)} lakh in M${P.cash_low_month}.`);
s.addNotes("Capital efficiency is built into the model: Desk seats cover early burn, consumer Plus/Pro scales as the largest long-term line, and even if any single driver misses we still have 33+ months of cash.");

// ---------------------------------------------------------------- 10 Competition
s = page();
head(s, "Point tools exist for each step. None connects verified filings to screens, costed tests and planning.");
table(s, [
  ["Product", "What it does well", "Where the user still has to leave (or what Anvest adds)"],
  ["Screener.in", "Fast ratio data and custom screens; AI over company documents sold as metered credits", "No costed backtesting, paper trading or personal wealth planning on Premium page"],
  ["Tijori", "Natural-language screener, filing timeline, stock and fund tracking. Powers Kite fundamentals", "No strategy backtesting, paper trading or retail goal planners shown on site"],
  ["Trendlyne", "Broadest legacy alternative: AI screener creation, concall summaries, screener backtests, baskets", "Paper trading and conversational wealth planning are not listed"],
  ["Multibagg (Iris)", "Plain-English answers from filings, broker portfolio sync, WhatsApp alerts, calculators", "Costed backtesting and paper-trading practice are not offered"],
  ["Streak", "Technical-rule strategies, backtests, paper and live trading through Zerodha", "Built around price indicators, with no fundamental filing warehouse or research AI"],
  ["Perplexity Finance / ChatGPT", "Fast general answers, broad coverage, live Indian earnings-call transcripts", "No costed Indian backtest, no repaired XBRL/OCR warehouse and no deterministic ratio parity"],
  [{ text: "Anvest" }, "Filing answer to editable screen to costed backtest to paper trade, plus simulators and wealth planners in one account", "Funded this round: live checkout, read-only broker portfolio sync, page-level PDF citations and concall transcripts"],
], { y: 1.5, colW: [2.2, 5.2, 4.73], rowH: [0.32, 0.5, 0.64, 0.52, 0.5, 0.5, 0.64, 0.72], fontSize: 11.5, boldFirst: true, emphasise: [7], name: "Competition table" });
src(s, "Vendors' public product pages reviewed Oct–Nov 2026. Anvest roadmap items are explicitly sequenced in this seed budget.");
s.addNotes("Competitors each solve one slice of the investing journey. Anvest connects the full loop for retail investors and advisers on one verified Indian filings warehouse, and this round funds the final pieces: checkout, broker links, page-level citations and concalls.");

// ---------------------------------------------------------------- 11 Team
s = page();
head(s, "One systems engineer built the entire platform in twelve months. This round builds the team.");
T(s, "Harsh Bhardwaj", MX, 1.5, 6.3, 0.48, { fontFace: SERIF, fontSize: 22, bold: true, color: C.ink, name: "Founder name" });
T(s, "Founder & CEO. Full-time from first close.", MX, 1.98, 6.3, 0.3, { fontSize: 13, bold: true, color: C.violet, name: "Founder role" });
T(s, [
  { text: "B.Tech, Electronics and Communication, IIT Guwahati (2015–19)", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: "Seven years building high-throughput backends and distributed systems at New Relic, Shiprocket, Weave and Jaguar Land Rover", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: "Senior engineering lead on production multi-agent AI systems", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: "Built the XBRL repair engine, OCR trust gates, 93-route web app, backtest engine and 11,600+ tests with zero outside capital", options: { bullet: { indent: 12 } } },
], MX, 2.42, 6.3, 2.1, { fontSize: 13, paraSpaceAfter: 6, name: "Founder background" });
rule(s, MX, 4.65, 6.3);
T(s, "Execution proof: the hardest part of Anvest is financial data engineering and deterministic AI verification, which matches Harsh's 7-year systems background. Hire #1 brings dedicated GTM and adviser sales.", MX, 4.76, 6.3, 1.05, { fontSize: 13.5, lineSpacingMultiple: 1.06, color: C.ink, name: "Founder fit" });
cap(s, "Key hires funded by this round", 7.5, 1.5, 5.23);
table(s, [
  ["Month", "Role", "Focus"],
  ["2", "Growth and partnerships lead", "Closes Desk pilots, launches retail growth and broker talks"],
  ["3", "Data engineer", "Owns exchange ingestion, OCR quality and freshness SLAs"],
  ["6", "Full-stack and quant engineer", "Team workspace, filing alerts and strategy tools"],
  ["9", "Second seller (at $500K)", "Scales Desk outreach to 8+ new teams per month"],
], { x: 7.5, y: 1.82, w: 5.23, colW: [0.6, 2.2, 2.43], rowH: [0.34, 0.56, 0.56, 0.56, 0.56], fontSize: 11.5, name: "Hiring table" });
T(s, "SEBI-compliance and capital-markets advisers are being onboarded alongside round close.", 7.5, 4.76, 5.23, 0.6, { fontSize: 12, color: C.body, name: "Advisers" });
src(s, "Hiring schedule and salaries are fully modelled in operating_model.py.");
s.addNotes("Everything live on anvest.in today was built by a single engineer with zero outside capital, proving execution speed and capital discipline. The seed round converts that solo velocity into a four-person core team led by our first Growth and Partnerships hire.");

// ---------------------------------------------------------------- 12 Execution discipline & risk mitigation
s = page();
head(s, "Disciplined execution: regulatory clarity, accuracy gates and capital controls");
table(s, [
  ["Dimension", "Verified foundation today", "Milestone & control in this round"],
  ["Commercial proof", `Pre-revenue today while checkout is built; ${n(US.registered)} organic accounts and ${repeatResearchPct}% repeat AI usage show clear pull.`, "Launch live checkout in Month 1; target 10 paid Desk pilots + Plus/Pro cohorts by Month 3. Stop rule: if 200 firms yield <3 pilots, refine ICP/pricing before Hire #4."],
  ["Data & AI accuracy", "50/50 Q2 FY27 XBRL extraction match; 30-company Dec 5 audit; 5,650-stock Dec 7 parity (0 diffs).", "New AI builds stay gated behind sealed evaluations; publish an independently graded 50-question public benchmark by Month 6."],
  ["SEBI compliance", "Strict product guardrails: zero buy/sell/hold calls, zero price targets, arithmetic-only planners.", "Counsel review before each planning release; SEBI Research Analyst (RA) registration funded and filed by Month 6."],
  ["Data rights & serving", "Public exchange filings indexed; hybrid M1 Max + Vercel stack keeps burn near zero pre-revenue.", "$65K budgeted for counsel, exchange data licences and cloud-portable scaling before paid paywall activation."],
  ["Team & continuity", "11,600+ automated tests, documented ops runbooks and verified 4 Dec encrypted restore drill.", "Founder transitions full-time at first close; Growth Lead, Data Engineer and Quant Engineer onboard by Month 6."],
], { y: 1.48, colW: [2.35, 4.65, 5.13], rowH: [0.34, 0.96, 0.86, 0.82, 0.82, 0.82], fontSize: 11.5, boldFirst: true, name: "Risk mitigation table" });
s.addNotes("Investors ask five sharp diligence questions on pre-seed Indian wealthtech: commercial conversion, AI accuracy, SEBI boundaries, exchange licensing and key-person continuity. Every one has an active engineering guard and a funded milestone in this round.");

// ---------------------------------------------------------------- 13 Ask
s = page();
head(s, "Raising $500K to launch monetization, scale retail reach and convert professional desks");
T(s, "$3.5M post-money cap. CCD or CCPS (or iSAFE), settled with counsel. First close $400K, room to $750K.", MX, 1.4, CW, 0.3, { fontSize: 13, color: C.ink, name: "Terms" });
cap(s, "Use of funds ($500K target)", MX, 1.78, 5.9);
table(s, [
  ["Amount", "Use", "What it pays for"],
  [`$${U.team}K (${pct(U.team)}%)`, "Team", "Growth lead, data engineer, full-stack/quant engineer, second seller from month 9"],
  [`$${U.compliance_infra}K (${pct(U.compliance_infra)}%)`, "Compliance, data, infra", "SEBI RA registration, legal counsel, exchange data licence, cloud serving & AI"],
  [`$${U.growth_founder}K (${pct(U.growth_founder)}%)`, "Growth & founder", "Checkout launch, retail acquisition, adviser pilots, founder salary"],
  [`$${U.reserve_runway}K (${pct(U.reserve_runway)}%)`, "Runway reserve", `Funds operations from month 19 to break-even in month ${P.breakeven_month} if no new round comes`],
], { y: 2.04, w: 5.9, colW: [1.05, 1.45, 3.4], rowH: [0.32, 0.56, 0.56, 0.42, 0.56], fontSize: 11.5, boldFirst: true, name: "Use of funds table" });
cap(s, "Seed milestones (from operating model)", 6.85, 1.78, 5.88);
table(s, [
  ["By", "Target", "Why it matters"],
  ["Month 3", "Checkout live, 10 paid Desk pilots, initial Plus/Pro cohorts", "Proves willingness to pay"],
  ["Month 6", `~${P.teams_m6} Desk teams, public benchmark, SEBI RA filed`, "External proof of accuracy & compliance"],
  ["Month 12", `~${P.teams_m12} Desk teams, ${short(P.arr_m12_cr)} ARR, first paid partner`, "Repeatable multi-engine sales"],
  ["Month 15", `${P.teams} Desk teams (${P.seats} seats), ${short(P.arr_cr)} ARR`, "Measured unit economics"],
  ["Month 18", `~${P.teams_m18} Desk teams, ${short(P.arr_m18_cr)} ARR, cohort retention verified`, "Series A readiness metrics"],
], { x: 6.85, y: 2.04, w: 5.88, colW: [0.9, 2.95, 2.03], rowH: [0.32, 0.44, 0.44, 0.44, 0.44, 0.44], fontSize: 11.5, boldFirst: true, name: "Milestone table" });
T(s, lead("Flexibility: ", `$400K first close delivers ${short(F.arr_cr)} M15 ARR and cash to M${F.cash_out_month}. $750K room accelerates to ${short(X.arr_cr)} M15 ARR with Hire #4 in M6 and 3 partners.`), MX, 4.82, CW, 0.3, { fontSize: 12, name: "Other amounts" });
rule(s, MX, 5.2, CW, C.ink);
T(s, `At Series A scale: our 5-year scenario reaches ${short(M.scenario_arr_cr.Y5)} (~$${M.scenario_y5_usd_m}M) ARR and ${Math.round(reach / 100000)} lakh monthly users across anvest.in and broker partners, led by retail Plus/Pro and Desk.`, MX, 5.3, 9.8, 0.95, { fontFace: SERIF, fontSize: 15.5, bold: true, color: C.violet, lineSpacingMultiple: 1.05, name: "Ambition" });
T(s, "harsh@anvest.in\nanvest.in", 10.8, 5.32, 1.93, 0.6, { fontSize: 13, bold: true, color: C.ink, align: "right", name: "Contact" });
src(s, `Anvest operating model; ₹95 = $1. Year-5 scenario (conditional on Series A & approvals): ${n(SD.Y5.mau)} site MAU, ${n(SD.Y5.retail_subs)} retail subs, ${n(SD.Y5.seats)} pro seats, ${n(SD.Y5.partner_users)} partner users.`);
s.addNotes("We are raising $500K on a $3.5M post-money cap with a $400K first close and room to $750K. Every dollar maps to clear milestones: checkout and pilots in 90 days, public benchmark and RA filing by month 6, and a Series A-ready trajectory by month 18.");

// ================================================================ Appendix
// A1 Bridge
s = page();
head(s, "Appendix. How the seed plan reaches month-15 revenue");
table(s, [
  ["Line", "Drivers", "$400K", "$500K", "$750K"],
  ["Desk", "Founder 1 team/mo from M3. Sellers 4 teams/mo once ramped (half rate 2 mo). 3 seats/team, 2% churn, 1% expansion, ₹2,245 net/seat.", `₹${F.rev_lakh.desk.toFixed(1)} L`, `₹${P.rev_lakh.desk.toFixed(1)} L`, `₹${X.rev_lakh.desk.toFixed(1)} L`],
  ["Partners", "Paid from M10 & M14 ($750K: M9, M12, M15). 4,000 active users each, +6%/mo. ₹15, ₹10, ₹6/user by band.", `₹${F.rev_lakh.partners.toFixed(1)} L`, `₹${P.rev_lakh.partners.toFixed(1)} L`, `₹${X.rev_lakh.partners.toFixed(1)} L`],
  ["Individuals", `${n(P.mau)} monthly users at M15 ($750K: ${n(X.mau)}). 0.3% convert/mo, 5% churn, ₹200 net/sub.`, `₹${F.rev_lakh.retail.toFixed(1)} L`, `₹${P.rev_lakh.retail.toFixed(1)} L`, `₹${X.rev_lakh.retail.toFixed(1)} L`],
  ["Net MRR, month 15", "After 18% GST and launch discounts", `₹${F.mrr_lakh.toFixed(1)} L`, `₹${P.mrr_lakh.toFixed(1)} L`, `₹${X.mrr_lakh.toFixed(1)} L`],
  ["ARR run-rate", "Net MRR × 12", short(F.arr_cr), short(P.arr_cr), short(X.arr_cr)],
  ["Desk teams (seats)", "", `${F.teams} (${F.seats})`, `${P.teams} (${P.seats})`, `${X.teams} (${X.seats})`],
  ["Net burn a month", "Month 15", `₹${F.net_burn_m15_lakh} L`, `₹${P.net_burn_m15_lakh} L`, `₹${X.net_burn_m15_lakh} L`],
  ["Spend, months 1–18", "", `₹${F.spend_m1_18_cr.toFixed(2)} Cr`, `₹${P.spend_m1_18_cr.toFixed(2)} Cr`, `₹${X.spend_m1_18_cr.toFixed(2)} Cr`],
  ["With no new funding", "Same team and spend continue", `Cash to month ${F.cash_out_month}`, `Break-even month ${P.breakeven_month}`, `Break-even month ${X.breakeven_month}`],
], { y: 1.2, colW: [2.1, 5.53, 1.5, 1.5, 1.5], rowH: [0.3, 0.72, 0.56, 0.42, 0.36, 0.36, 0.36, 0.36, 0.36, 0.36], fontSize: 11, boldFirst: true, align: ["left", "left", "right", "right", "right"], emphasise: [5], name: "Bridge table" });
src(s, "Anvest operating model. Every driver is a planning assumption until pilot and checkout data replace it. Workbook available in data room. ₹95 = $1.");

// A2 Sensitivity
s = page();
head(s, "Appendix. What happens to the $500K plan when an assumption misses");
table(s, [["Case (costs stay as planned)", "ARR, month 15", "ARR, month 18", "Teams, month 15", "Cash low", "Outcome with no new funding"],
  ...M.sensitivity.map((r) => [r.case, short(r.arr_m15_cr), short(r.arr_m18_cr), String(r.teams_m15), r.cash_low_cr >= 0 ? `₹${Math.round(r.cash_low_cr * 100)} L` : "Below zero", r.cash_out_month ? `Cash runs out in month ${r.cash_out_month}; revenue covers costs by month ${r.breakeven_month}` : `Break-even in month ${r.breakeven_month}`])],
{ y: 1.5, colW: [3.5, 0.95, 0.95, 0.95, 1.0, 4.78], rowH: [0.46, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4], fontSize: 11.5, align: ["left", "right", "right", "right", "right", "left"], emphasise: [1], name: "Full sensitivity table" });
T(s, "We would not run these cases to zero. Hiring the second seller depends on pilot evidence, so spending adjusts if Desk selling is slower. Holding costs fixed makes this table conservative.", MX, 5.5, CW, 0.7, { fontSize: 13, name: "Reading note" });
src(s, "Anvest operating model, function sensitivities(). ₹95 = $1.");

// A3 Long-term scenario (chart added by finish_deck.py)
s = page();
head(s, `Appendix. Long-term scenario: ${short(M.scenario_arr_cr.Y5)} (~$${M.scenario_y5_usd_m}M) ARR in year 5 at Series A scale`);
cap(s, "Exit ARR by revenue line, ₹ crore", MX, 1.5, 6.4);
table(s, [["", "Sellers*", "Site MAU", "Retail subs", "Desk seats", "Partners (users)", "ARR"],
  ...[["M15", "Month 15"], ["Y2", "Year 2"], ["Y3", "Year 3"], ["Y4", "Year 4"], ["Y5", "Year 5"]].map(([k, l]) => {
    const d = SD[k];
    return [l, String(d.sellers + 1), n(d.mau), n(d.retail_subs), n(d.seats), `${d.partners} (${n(d.partner_users)})`, short(d.arr_cr)];
  })], { x: 7.2, y: 1.55, w: 5.53, colW: [0.78, 0.62, 0.85, 0.72, 0.6, 1.12, 0.84], rowH: [0.5, 0.36, 0.36, 0.36, 0.36, 0.36], fontSize: 10.2, align: ["left", "right", "right", "right", "right", "right", "right"], boldFirst: true, name: "Scenario table" });
T(s, [
  { text: "What drives Year-5 scale (all costs modelled)", options: { bold: true, color: C.ink, breakLine: true } },
  { text: "Series A near M18 funds organic/creator retail growth, engineering and sales; MAU grows 18%/mo Y2–3 and 9.5%/mo Y4–5 (reaching ~2.2M MAU, <5% of active NSE clients).", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: "Plus/Pro blended conversion lifts to 0.65%/mo at ₹300 net ARPU as multi-asset & planning depth ships.", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: "12 broker/wealth partners (20K starting users, +6.5%/mo) and rule-based baskets from M22 post-RA & empanelment.", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: `Core subscriptions (retail + Desk) contribute ₹${M.scenario_y5_core_cr} Cr; partners and baskets add ₹${M.scenario_y5_conditional_cr} Cr.`, options: { bullet: { indent: 12 } } },
], 7.2, 3.9, 5.53, 2.55, { fontSize: 11.5, paraSpaceAfter: 4, name: "Scenario conditions" });
src(s, "Anvest operating model, built on the $500K plan. *Including the founder. Scenario, not a forecast. ₹95 = $1.");

// A4 Product
s = page();
head(s, "Appendix. Multi-asset coverage live today at anvest.in without signing in");
[["cap_stock.jpg", "Stock pages", `${n(COV.dashboard_symbols)} stocks with scores, financials, shareholding and filings`], ["cap_ipo.jpg", "IPO coverage", `${n(COV.ipos_total)} IPOs with prospectus dates, price bands and subscription`], ["cap_mf.jpg", "Mutual funds", `${n(COV.mf_schemes_total)} schemes compared on return, expense ratio and risk`], ["cap_bonds.jpg", "Bonds", `${n(COV.bonds_total)} G-Secs and corporate bonds by yield, rating and calculator`], ["cap_screens.jpg", "Curated screens", "Ready-made fundamental and momentum screens, each editable"], ["cap_research.jpg", "Anvest Intelligence", "Plain-English answers backed by exchange filings (account required)"]].forEach(([f, h1, b], i) => {
  const x = MX + (i % 3) * 4.15, y = 1.2 + Math.floor(i / 3) * 2.82;
  pic(s, f, x, y, 3.83, 2.0, `${h1} on anvest.in, 8 December 2026`);
  T(s, h1, x, y + 2.05, 3.83, 0.25, { fontSize: 12, bold: true, color: C.ink, name: `${h1} heading` });
  T(s, b, x, y + 2.3, 3.83, 0.4, { fontSize: 10.5, name: `${h1} detail` });
});

// A5 Answer pipeline
s = page();
head(s, "Appendix. How an answer is produced, verified and audited");
table(s, [
  ["Step", "What happens", "Evidence or scope"],
  ["Interpret", "Model classifies intent, resolves company and period via shared ranker.", "Ambiguous queries fail closed: asks or declines rather than guessing."],
  ["Retrieve", "Evidence pulled from Postgres warehouse and Qdrant index via the same services as pages.", `${n(QD.passages_exact)} passages across ${n(QD.distinct_doc_id)} document IDs (${n(QD.distinct_ticker)} tickers), 8 Dec 2026.`],
  ["Compute", "Deterministic Python finance kernel runs all math. The LLM never calculates.", "Backtest v9 models brokerage, STT, stamp duty, slippage & 5Y chunking."],
  ["Validate", "Post-LLM numerical verifier checks every generated figure against the claim ledger.", "Unmatched figures are repaired or stripped before display."],
  ["Cite", "Answers link directly to exchange filings and show underlying screening rules.", "Filing-level today; page-level PDF citation anchors funded this round."],
], { y: 1.2, colW: [1.3, 6.1, 4.73], rowH: [0.3, 0.46, 0.46, 0.46, 0.46, 0.62], fontSize: 11.5, boldFirst: true, name: "Pipeline table" });
T(s, lead("Source audit (20 Oct 2026): ", "revenue and PAT extraction matched 50 of 50 consolidated Q2 FY27 NSE XBRL filings against source XMLs (checks extraction, not full AI answers)."), MX, 4.15, CW, 0.55, { fontSize: 12.5, name: "Audit note" });
T(s, lead("Thirty-company & full-cache parity audits (5–7 Dec 2026): ", "30 major NSE companies (10 lenders, 20 non-lenders) verified against FY26 annual reports and Q1/Q2 FY27 filings; full production cache-to-screener parity hit 5,650 of 5,650 stocks with 0 mismatches."), MX, 4.78, CW, 0.62, { fontSize: 12.5, name: "Spot check note" });
T(s, lead("Release & evaluation gate: ", "new AI intelligence builds (including guest access and corrected margin labels) pass sealed evaluation before cutover. An independently graded 50-question public benchmark is a month-6 deliverable."), MX, 5.48, CW, 0.62, { fontSize: 12.5, name: "Gate note" });
src(s, "Anvest source audits, December parity receipts and data provenance memo.");

// A6 Regulatory
s = page();
head(s, "Appendix. Regulatory position");
table(s, [
  ["Area", "Position today", "Next step"],
  ["Advice boundary", "Enforced in product logic, not only disclaimers: no buy/sell/hold calls, no target prices, no personalised advice.", "Counsel reviews planning and portfolio features prior to release."],
  ["Research analyst", "Not registered today.", "SEBI RA application funded in this round and targeted by month 6."],
  ["Investment adviser", "Not registered. Planners run deterministic math on user inputs and name no securities.", "Personalised portfolio recommendations would require IA registration separately."],
  ["AI in research", "SEBI holds registered RAs/IAs accountable for AI output and disclosure.", "Sources and assumptions stay inspectable so registered buyers can review every figure."],
  ["Retail algos", "Backtests and paper trading are simulations; no live execution offered.", "Live strategies require legal review, broker controls, empanelment and RA status."],
  ["Exchange data", "Public filings indexed; commercial redistribution terms confirmed prior to paid checkout.", "$65K compliance and data allocation funds licensing and counsel."],
], { y: 1.2, colW: [1.9, 5.5, 4.73], rowH: [0.3, 0.62, 0.46, 0.62, 0.62, 0.62, 0.46], fontSize: 11.5, boldFirst: true, name: "Regulatory table" });
src(s, "SEBI RA and IA amendments, Dec 2024; SEBI retail algo circulars, 4 Feb and 30 Sep 2025. Position confirmed with counsel.");

// A7 Rule-based investing
s = page();
head(s, "Appendix. Where rule-based investing goes, and where Anvest fits");
[["54%", "of NSE cash-market turnover is algorithmic"], ["67%", "of equity-derivatives turnover (73% in stock futures)"], ["1 Apr 2026", "SEBI's retail algo framework applies to all brokers"]].forEach(([a, b], i) => {
  const y = 1.3 + i * 1.3;
  T(s, a, MX, y, 3.9, 0.62, { fontFace: SERIF, fontSize: i === 2 ? 28 : 36, bold: true, color: C.violet, name: `Algo fact ${i + 1}`, valign: "bottom" });
  T(s, b, MX, y + 0.66, 3.9, 0.5, { fontSize: 12, name: `Algo fact ${i + 1} label` });
});
table(s, [
  ["Stage", "What the user does", "Status"],
  ["Idea", "Ask an investing question in plain English", "Live"],
  ["Rules", "Readable rules on fundamentals and technicals (P/E, ROE, RSI, SMA)", "Live"],
  ["Evidence", "Backtest with Indian costs and periodic rebalancing", "Live"],
  ["Practice", "Forward-test with virtual cash and a decision journal", "Live"],
  ["Deploy", "Rebalance baskets through partner brokers, after RA registration and empanelment", "Post-seed"],
], { x: 4.9, y: 1.35, w: 7.83, colW: [1.1, 5.7, 1.03], rowH: [0.32, 0.46, 0.46, 0.46, 0.46, 0.62], fontSize: 12.5, boldFirst: true, name: "Algo path" });
T(s, "Exchange algo volume is mostly intraday. Anvest targets long-term rule-based investors: filing-aware portfolios, tested with real costs and rebalanced periodically.", 4.9, 4.55, 7.83, 0.95, { fontSize: 13, lineSpacingMultiple: 1.06, name: "Algo reading" });
src(s, "NSE Market Pulse, Dec 2025 (turnover share, FY26 to November). SEBI circulars of 4 Feb and 30 Sep 2025.");

// A8 Traffic detail
s = page();
head(s, "Appendix. Traffic hygiene: India organic demand vs filtered bot sessions");
const seg = (c, o) => AN.by_country_os.find((r) => r.country === c && r.os === o);
const row = (l, r, read) => [l, n(r.visitors), n(r.pageviews), (r.pageviews / r.visitors).toFixed(1), read];
table(s, [
  ["Segment (2 Oct–1 Nov)", "Visitors", "Views", "Pages each", "How we classify it"],
  row("India, Android", seg("IN", "Android"), "Organic mobile users"),
  row("India, Windows", seg("IN", "Windows"), "Organic desktop users"),
  row("India, Mac", seg("IN", "Mac"), "Desktop users (includes internal)"),
  row("India, iPhone", seg("IN", "iOS"), "Organic mobile users"),
  row("Singapore, Windows", seg("SG", "Windows"), "Single-page automated crawl. Excluded"),
  row("US, Windows", seg("US", "Windows"), "Single-page automated crawl. Excluded"),
  row("US, Linux", seg("US", "GNU/Linux"), "Headless crawler traffic. Excluded"),
  row("China, Windows", seg("CN", "Windows"), "Single-page automated crawl. Excluded"),
], { y: 1.2, w: 8.0, colW: [2.1, 0.75, 0.7, 0.8, 3.65], rowH: [0.32, 0.36, 0.36, 0.36, 0.36, 0.36, 0.36, 0.36, 0.36], fontSize: 11, align: ["left", "right", "right", "right", "left"], boldFirst: true, name: "Traffic table" });
T(s, [
  { text: "Nov–Dec 2026 update & WAF hardening", options: { bold: true, color: C.ink, breakLine: true } },
  { text: `22 Nov–7 Dec active window: ${n(AN_DEC.india_16d_totals.visitors)} India visitors, ${n(AN_DEC.india_16d_totals.pageviews)} views (${AN_DEC.india_16d_totals.pages_per_visitor} pages/visitor).`, options: { bullet: { indent: 12 }, breakLine: true } },
  { text: "Automated non-India scrapers remain excluded from headline traction figures.", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: "Production Telemetry & WAF hardening committed Dec 7 to filter headless crawlers at edge.", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: "Database accounts grew from 31 (20 Oct) to 184 (8 Dec) with 690 external research queries.", options: { bullet: { indent: 12 } } },
], 8.95, 1.2, 3.78, 3.9, { fontSize: 11.8, paraSpaceAfter: 6, name: "Traffic reading" });
src(s, "Vercel Web Analytics, project anvest.in (2 Oct–1 Nov and 22 Nov–7 Dec snapshots). Account and workflow counts from M1 production snapshot, 8 Dec 2026.");

// A9 Milestones
s = page();
head(s, "Appendix. Eighteen months of milestones, and what comes after");
table(s, [
  ["When", "Product and data", "Commercial", "Team and regulatory"],
  ["Months 1–6", "Guest AI & unified wealth planning cutover. Team workspace and coverage digests. Public benchmark.", `Checkout live. 10 paid pilots, then ~${P.teams_m6} Desk teams. Self-serve Plus and Pro.`, "Growth lead, data engineer, full-stack & quant engineer. SEBI RA filed."],
  ["Months 7–12", "Filing alerts. Partner API built to signed scope.", `~${P.teams_m12} Desk teams, ${short(P.arr_m12_cr)} ARR. First paid partner in month 10.`, "Second seller in month 9. RA approval targeted."],
  ["Months 13–18", "Page-level PDF citations. Concall transcripts.", `~${P.teams_m18} Desk teams, ${short(P.arr_m18_cr)} ARR at month 18. Second partner.`, "Series A readiness on measured retention & CAC."],
  ["Series A+", "Full multi-asset conversational intelligence across every holding.", "Scale consumer Plus/Pro, MFD/family-office Desk & 12 partner apps.", "Rule-based baskets through brokers post-approval."],
], { y: 1.2, colW: [1.5, 4.2, 3.4, 3.03], rowH: [0.32, 0.96, 0.8, 0.8, 0.8], fontSize: 12, boldFirst: true, name: "Roadmap table" });
src(s, "Anvest operating model and founder plan. Targets, not forecasts. Regulatory timing is SEBI's decision.");

pres.writeFile({ fileName: OUT }).then(() => console.log("wrote", OUT));

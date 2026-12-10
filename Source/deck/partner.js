// 6-slide Zerodha Kite MCP Pilot Proposal (adds concrete portfolio-digest visual & testable engineering SLAs).
const { C, SERIF, W, MX, CW, VERSION, newDeck, T, lead, cap, src, rule, card, pill, table } = require("./lib");
const SNAP = require("../product_metrics_snapshot_20261208.json");
const COV = SNAP.coverage;
const OUT = process.argv[2] || "partner.pptx";
const n = (x) => Math.round(x).toLocaleString("en-IN");
const pres = newDeck({ title: "Anvest: proposed partner pilot", footer: "Prepared for Zerodha" });
const page = () => pres.addSlide({ masterName: "Claim and evidence" });
const head = (s, t) => s.addText(t, { placeholder: "title" });

// ---------------------------------------------------------------- 1 Opening
let s = pres.addSlide({ masterName: "Opening page" });
T(s, "Anvest", MX, 0.55, 4, 0.6, { fontSize: 30, bold: true, color: C.violet, name: "Company name" });
T(s, "A verified Indian filings intelligence layer for the questions your users ask about their holdings", MX, 1.5, 9.8, 1.7, { fontFace: SERIF, fontSize: 31, bold: true, color: C.ink, name: "Thesis", lineSpacingMultiple: 1.06 });
T(s, "A proposal for a small, read-only Kite MCP / opted-in pilot. Built to complement Tijori's fundamental widgets and Streak's technical trading with filing-cited Q&A and deterministic math.", MX, 3.45, 9.2, 1.0, { fontSize: 15, lineSpacingMultiple: 1.15, name: "Proposal" });
rule(s, MX, 5.0, CW, C.ink);
[[n(COV.dashboard_symbols), "listed symbols in the warehouse"], ["2.96M / 6.85M", "announcements & indexed passages"], ["50/50", "Q2 FY27 filings matched on revenue and profit (20 Oct)"]].forEach(([a, b], i) => {
  const x = MX + i * 4.1;
  T(s, a, x, 5.12, 3.8, 0.42, { fontSize: 21, bold: true, color: C.ink, name: `Fact ${i + 1}` });
  T(s, b, x, 5.55, 3.7, 0.5, { fontSize: 11, name: `Fact ${i + 1} label` });
});
T(s, `Harsh Bhardwaj, founder  |  harsh@anvest.in  |  anvest.in  |  Prepared for Zerodha  |  ${VERSION}`, MX, 7.0, CW, 0.26, { fontSize: 9.5, color: C.mute, name: "Contact line" });
s.addNotes("This is a read-only pilot proposal to test whether filing-cited answers on a user's own holdings improve engagement alongside Kite MCP, Tijori and Streak.");

// ---------------------------------------------------------------- 2 Ecosystem Fit
s = page();
head(s, "Complementary filing intelligence for Kite MCP alongside Tijori and Streak");
table(s, [
  ["Layer", "What exists in your ecosystem", "What Anvest adds (via MCP / API)", "Pilot scope boundary"],
  ["Fundamentals", "Tijori powers Kite's fundamentals widget and Console timeline.", "Plain-language filing answers and weekly holding digests cited back to exact NSE/BSE filings.", "Complements Tijori's structured widgets; does not replace them."],
  ["Strategies", "Streak: technical & price-rule backtesting and live execution.", "Fundamental + technical screens backtested with STT, stamp duty, brokerage and slippage.", "Anvest never executes trades; read-only research only."],
  ["AI access", "Kite MCP lets users connect an AI assistant to their portfolio.", "Verified Indian filing retrieval and deterministic Python math that assistant can call safely.", "Opted-in, read-only pilot; no live Kite integration exists today."],
], { y: 1.55, colW: [1.4, 3.75, 3.6, 3.38], rowH: [0.34, 0.85, 0.85, 0.85], fontSize: 12.5, boldFirst: true, name: "Ecosystem table" });
T(s, lead("Core user question for the pilot: ", "“What did the companies in my Kite portfolio disclose this week, and did margins or debt change?” In Q2 FY27, NSE and BSE averaged 48,810 announcements per month. Phase-2 optionality: verified coverage also spans 5,324 MF schemes and 6,201 bonds for Zerodha Coin."), MX, 5.0, CW, 1.0, { fontSize: 13.5, lineSpacingMultiple: 1.15, name: "Pilot question" });
src(s, "Zerodha Z-Connect on Tijori & Kite MCP; Streak. Announcement counts: Anvest warehouse (8 Dec 2026).");
s.addNotes("Tijori handles structured fundamentals and timelines; Streak handles technical execution. Anvest plugs cleanly into Kite MCP as a verified filing-Q&A and holdings-digest engine.");

// ---------------------------------------------------------------- 3 Concrete Pilot Output Visual
s = page();
head(s, "What a Kite user sees: weekly filing digest with exact source citations");
cap(s, "Illustrative 5-stock Kite holding digest (built on live Anvest warehouse filings)", MX, 1.48, 7.45);
table(s, [
  ["Holding", "Key filing signal (verified)", "Source link"],
  ["TCS", "Q2 FY27 PAT ₹13,934 Cr (+14.9% YoY); EBIT margin 23.98% (-120 bps YoY).", "NSE XBRL (8 Oct)"],
  ["RELIANCE", "Q4/FY period context verified; EBITDA margin 17.01% (+177 bps QoQ).", "NSE Filing"],
  ["HDFCBANK", "Q2 FY27 consol NII ₹44,464 Cr; provisions ₹4,209 Cr; PAT ₹20,700 Cr.", "NSE Bank XBRL (17 Oct)"],
  ["ADANIPORTS", "FY25 PAT verified at ₹11,092 Cr (blocked 10x secondary feed error).", "BSE/NSE AR"],
  ["ICICIBANK", "Q2 FY27 consol NII ₹30,336 Cr; provisions ₹895 Cr; PAT ₹17,312 Cr; ROCE withheld.", "NSE Bank XBRL (17 Oct)"],
], { y: 1.82, w: 7.45, colW: [1.35, 4.6, 1.5], rowH: [0.34, 0.62, 0.62, 0.62, 0.62, 0.66], fontSize: 11.2, boldFirst: true, name: "Digest mockup" });

card(s, 8.4, 1.48, 4.33, 4.15, { fill: C.tint, border: C.rule, name: "MCP payload box" });
T(s, "KITE MCP TOOL RESPONSE (READ-ONLY)", 8.6, 1.66, 3.93, 0.28, { fontSize: 10.5, bold: true, color: C.violet });
T(s, "{\n  \"tool\": \"anvest_holding_digest\",\n  \"symbol\": \"TCS\",\n  \"period\": \"Q2_FY27_CONSOL\",\n  \"metrics\": {\n    \"revenue_cr\": 73188,\n    \"pat_cr\": 13934,\n    \"ebit_margin_pct\": 23.98\n  },\n  \"claim_ledger_verified\": true,\n  \"filing_ref\": \"NSE_XBRL_20261008\"\n}", 8.6, 2.02, 3.93, 3.4, { fontFace: "Noto Sans", fontSize: 10.2, color: C.ink, lineSpacingMultiple: 1.15 });
src(s, "Illustrative pilot output showing verified Q2 FY27 / audited figures from Anvest's production warehouse. No live Kite connection exists.");
s.addNotes("Here is the exact output a Kite user or Kite MCP client receives: deterministic metrics checked against the claim ledger and linked directly to the statutory exchange filing.");

// ---------------------------------------------------------------- 4 Hard Data Layer
s = page();
head(s, "The hard part is the filing layer underneath, and we check it against the filings");
table(s, [
  ["What raw exchange feeds do", "Verified production case", "Warehouse repair"],
  ["XBRL dates full-year columns with quarter dates.", "RELIANCE Q4: quarter & full-year both tagged Jan–Mar.", "True period resolved FY23+"],
  ["YTD cash flows sit in contexts parsers reject.", "TCS FY21 operating cash flow (₹38,802 Cr) ties to AR.", "15,899 rows recovered (0 fails)"],
  ["Secondary feeds disagree with exchange filings.", "ADANIPORTS FY25 PAT: ₹1,09,197 Cr vs ₹11,092 Cr filed.", "3,608 conflicts flagged (1,022 cos)"],
  ["Bank PDFs carry corrupted OCR text layers.", "City Union Bank Q1: 21.73 printed vs 27.73 text layer.", "OCR trust gate (10/10 bank scans)"],
], { y: 1.4, colW: [4.4, 4.85, 2.88], rowH: [0.34, 0.66, 0.66, 0.66, 0.66], fontSize: 12, boldFirst: true, name: "Filing failures table" });
T(s, lead("Verified Dec 2026: ", "revenue and profit matched the exchange XBRL for 50/50 Q2 FY27 filings (20 Oct); 30-company audit (5 Dec); stock pages consistent with the warehouse for 5,650/5,650 stocks (7 Dec, internal check)."), MX, 4.75, CW, 0.55, { fontSize: 13, name: "Live" });
T(s, lead("Scoped pilot deliverables: ", "partner API / MCP keys, per-holding weekly filing digest and page-level PDF citation anchors built to your agreed specification."), MX, 5.4, CW, 0.6, { fontSize: 13, name: "Deliverables" });
src(s, "Anvest data audits (Jul–Dec 2026); 19 Nov route qualification eval; 7 Dec internal consistency check.");
s.addNotes("Our year of XBRL repair and OCR trust gating saves a partner from rediscovering thousands of Indian filing edge cases.");

// ---------------------------------------------------------------- 5 Pilot SLAs
s = page();
head(s, "An 8–12 week read-only pilot judged on concrete engineering SLAs");
T(s, "Opted-in user cohort · Approved read-only MCP / OAuth path · Zero credential storage", MX, 1.32, CW, 0.32, { fontSize: 14, bold: true, color: C.violet, name: "Pilot terms" });
table(s, [
  ["Metric", "Measurement method", "Proposed SLA target"],
  ["Numeric accuracy", "Sampled answers on real holdings checked against filings by your reviewers", ">=99.5% filing match; 0 unsupported numbers"],
  ["Query latency", "Retrieval + synthesis latency logged per request (tiered by workflow)", "<1.5s p95 cached digests; <4.5s p50 / <8.0s p95 live synthesis"],
  ["Unit cost", "Measured inference + embedding cost per query at pilot & scale", "<₹1.00 / query (₹0.18–₹0.58 measured today)"],
  ["Security & privacy", "Zero user credential storage; least-privilege OAuth / MCP token scope", "Pass / fail per your security review"],
  ["User retention", "Weekly repeat usage of opted-in cohort vs control group", ">=30% W4 repeat engagement"],
], { y: 1.8, colW: [2.3, 5.7, 4.13], rowH: [0.36, 0.62, 0.54, 0.54, 0.62, 0.54], fontSize: 12.5, boldFirst: true, name: "Pilot SLA table" });
T(s, lead("Commercial path if SLAs pass: ", "tiered per-active-user licence (₹15 -> ₹10 -> ₹6/user/mo) or usage pricing. If not, we conclude cleanly with shared learnings."), MX, 5.45, CW, 0.55, { fontSize: 13.5, name: "After pilot" });
src(s, "Proposed pilot targets. No live Kite agreement or commercial contract exists today.");
s.addNotes("Instead of vague placeholders, we propose tiered engineering SLAs matched to measured telemetry: >=99.5% numeric accuracy, <1.5s p95 cached digests, <4.5s p50 / <8.0s p95 live synthesis, <₹1.00/query and zero credential storage.");

// ---------------------------------------------------------------- 6 Next Step
s = page();
head(s, "Suggested next step: thirty minutes with your engineers on Kite MCP and filings");
T(s, [
  { text: "Agenda for a 30-minute engineering review", options: { bold: true, color: C.ink, breakLine: true } },
  { text: "Review how weekly filing digests & Q&A complement Tijori widgets inside Kite MCP", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: "Confirm approved read-only access pattern, OAuth scope and security review bar", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: "Live demo of XBRL repair, deterministic finance kernel and post-LLM claim verification", options: { bullet: { indent: 12 } } },
], MX, 1.65, CW, 2.2, { fontSize: 15, paraSpaceAfter: 10, name: "Questions" });
rule(s, MX, 4.1, CW);
T(s, "Separately, Anvest is raising its initial institutional equity round. This technical pilot does not depend on it, and Rainmatter can evaluate equity independently.", MX, 4.3, 11.2, 0.9, { fontSize: 14, lineSpacingMultiple: 1.15, name: "Round note" });
T(s, "Harsh Bhardwaj  |  harsh@anvest.in  |  anvest.in", MX, 5.5, CW, 0.35, { fontSize: 14.5, bold: true, color: C.violet, name: "Contact" });
s.addNotes("Happy to run a 30-minute technical walkthrough with your engineering team; commercial pilot and Rainmatter investment discussions remain cleanly separated.");

pres.writeFile({ fileName: OUT }).then(() => console.log("wrote", OUT));

// Partner proposal, same house style. It describes a proposed pilot; no integration or agreement exists.
const { C, SERIF, W, MX, CW, VERSION, newDeck, T, lead, cap, src, rule, table } = require("./lib");
const SNAP = require("../product_metrics_snapshot_20261208.json");
const COV = SNAP.coverage;
const ANN = SNAP.announcements;
const OUT = process.argv[2] || "partner.pptx";
const n = (x) => Math.round(x).toLocaleString("en-IN");
const pres = newDeck({ title: "Anvest: proposed partner pilot", footer: "Prepared for Zerodha" });
const page = () => pres.addSlide({ masterName: "Claim and evidence" });
const head = (s, t) => s.addText(t, { placeholder: "title" });

let s = pres.addSlide({ masterName: "Opening page" });
T(s, "Anvest", MX, 0.55, 4, 0.6, { fontSize: 30, bold: true, color: C.violet, name: "Company name" });
T(s, "A checked Indian filings layer for the questions your users ask about what they own", MX, 1.5, 9.6, 1.7, { fontFace: SERIF, fontSize: 32, bold: true, color: C.ink, name: "Thesis", lineSpacingMultiple: 1.04 });
T(s, "A proposal for a small, read-only pilot with an opted-in group of Kite users. Nothing here is live on Kite, and no agreement exists. This is an invitation to test one specific idea.", MX, 3.45, 8.4, 1.0, { fontSize: 15, lineSpacingMultiple: 1.1, name: "Proposal" });
rule(s, MX, 5.0, CW, C.ink);
[[n(COV.dashboard_symbols), "listed symbols in the warehouse"], ["2.96 million", "corporate announcements, 6.83M passages"], ["50 of 50 + 5,650", "audited XBRL extraction & Dec 7 screener parity (0 diffs)"]].forEach(([a, b], i) => {
  const x = MX + i * 4.1;
  T(s, a, x, 5.12, 3.8, 0.42, { fontSize: 21, bold: true, color: C.ink, name: `Fact ${i + 1}` });
  T(s, b, x, 5.55, 3.7, 0.5, { fontSize: 11, name: `Fact ${i + 1} label` });
});
T(s, `Harsh Bhardwaj, founder  |  harsh@anvest.in  |  anvest.in  |  Prepared for Zerodha  |  ${VERSION}`, MX, 7.0, CW, 0.26, { fontSize: 9, color: C.mute, name: "Contact line" });
s.addNotes("This is a proposal to test one idea with a small group of opted-in users. There is no integration today. I would like your engineers to judge it on accuracy, latency and cost.");

s = page();
head(s, "Kite already has fundamentals, strategies and an AI connection. This adds verified filing intelligence between them.");
table(s, [
  ["Layer", "What exists in your ecosystem", "What Anvest adds", "Pilot scope boundary"],
  ["Fundamentals", "Tijori powers the Kite fundamentals widget and Console timeline.", "Plain-language answers cited back to the exact exchange filing for a user's holdings.", "Pilot tests whether conversational, filing-cited digests increase user engagement."],
  ["Strategies", "Streak: no-code rules on price and technical indicators, with live deployment.", "Rules combining fundamentals and technicals, backtested with STT, stamp duty, brokerage and slippage.", "Anvest does not execute. Live strategies stay separate and gated by approvals."],
  ["AI access", "Kite MCP lets a user connect an AI assistant to their account.", "Checked Indian filings and deterministic financial math that assistant can query via MCP.", "Read-only pilot only; no live Kite connection exists today."],
], { y: 1.55, colW: [1.4, 3.75, 3.6, 3.38], rowH: [0.34, 0.72, 0.85, 0.72], fontSize: 12.5, boldFirst: true, name: "Ecosystem table" });
T(s, lead("The question for the pilot: ", "“What did the companies I hold disclose this week, and did anything material change?” In Q2 FY27, NSE and BSE carried an average of 48,810 announcements a month."), MX, 4.9, CW, 0.9, { fontSize: 14, lineSpacingMultiple: 1.08, name: "Pilot question" });
src(s, "Zerodha Z-Connect on the Tijori fundamentals widget and Console timeline; Zerodha on Streak and Rainmatter. Announcement counts: Anvest warehouse, snapshot 8 Dec 2026.");
s.addNotes("Tijori covers structured fundamentals and timelines; Streak covers price-based trading. Anvest focuses on plain-language filing synthesis, fundamental backtests with real Indian costs and verified quantitative math.");

s = page();
head(s, "The hard part is the data underneath, which is what took a year");
table(s, [
  ["What the source does", "A real case", "How far it goes"],
  ["XBRL dates every column with the quarter, even the full-year figures.", "RELIANCE Q4 filing: quarter and full-year contexts both say January to March.", "Q4 and annual filings from FY23 onward"],
  ["Cash flow is filed half-yearly and year-to-date, often under a context a parser rejects.", "Recovered only when the four lines close their own identity.", `${n(15899)} rows recovered, none failing reconciliation`],
  ["A secondary source and the filing disagree for the same period.", "ADANIPORTS FY25 profit: ₹1,09,197 Cr in a secondary source, ₹11,092 Cr as filed.", `${n(3608)} conflicts across ${n(1022)} companies`],
  ["Bank results arrive as scans, with a hidden text layer that can be wrong in place.", "City Union Bank Q1 FY27: capital adequacy 21.73 on the page, 27.73 in the text layer.", "10 of 10 tier-1 bank results in a 21-filing sample"],
], { y: 1.3, colW: [4.6, 4.75, 2.78], rowH: [0.34, 0.6, 0.6, 0.6, 0.6], fontSize: 12.5, name: "Filing failures table" });
T(s, lead("Live on anvest.in today: ", "verified filings warehouse, answers linked to filings, natural-language screens, costed backtests and paper trading. Code does the math; if data is missing, the answer declines."), MX, 4.5, CW, 0.7, { fontSize: 13, name: "Live" });
T(s, lead("Built to your scope for the pilot: ", "partner API keys and endpoint, per-holding filing digest, and page-level PDF citation anchors."), MX, 5.25, CW, 0.7, { fontSize: 13, name: "Not built" });
src(s, "Anvest data audits (Jul–Sep 2026), 50-filing source audit (20 Oct 2026), 30-company audit (5 Dec 2026) and 5,650-stock cache-to-MV parity check (7 Dec 2026).");
s.addNotes("This data-repair layer is where we spent twelve months and where a partner saves a year of edge-case engineering. I have noted the exact pilot integration deliverables clearly.");

s = page();
head(s, "A small pilot, judged the way your engineers would judge it");
T(s, "8 to 12 weeks. A small group of opted-in users. Read-only access through a path you approve. Criteria agreed before it starts.", MX, 1.2, CW, 0.32, { fontSize: 14, color: C.ink, name: "Pilot terms" });
table(s, [
  ["What we measure", "How", "Threshold"],
  ["Accuracy and citations", "A sample of answers on real holdings, each figure checked against the filing by your reviewers", "Agreed up front. Unsupported figures count as failures"],
  ["Latency", "p95 end to end, and retrieval alone, logged per request", "Agreed up front against your engineering SLA"],
  ["Cost", "Rupees per answered question, at pilot volume and projected to your scale", "Agreed up front"],
  ["Data handling", "Least-privilege, user-authorised access. Retention, identity and token handling set by your security review", "Pass or fail, by your team"],
  ["Repeat use", "Weekly return of the opted-in group, compared with a control if helpful", "Agreed up front"],
], { y: 1.72, colW: [2.5, 6.1, 3.53], rowH: [0.34, 0.62, 0.46, 0.46, 0.62, 0.46], fontSize: 12.5, boldFirst: true, name: "Pilot metrics table" });
T(s, lead("If the results justify it: ", "a per-active-user licence, usage pricing or a white-label layer. If not, we stop cleanly with full learnings."), MX, 5.2, CW, 0.4, { fontSize: 13.5, name: "After pilot" });
src(s, "Proposed terms. No pilot, permission or commercial agreement exists.");
s.addNotes("Your engineering team sets the accuracy, latency and security bars up front. We want the pilot judged on objective numbers.");

s = page();
head(s, "Suggested next step: thirty minutes with your engineers on the pipeline and live product");
T(s, [
  { text: "Topics for a 30-minute engineering review", options: { bold: true, color: C.ink, breakLine: true } },
  { text: "How filing-cited Q&A on user holdings complements your existing fundamentals widgets", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: "Preferred read-only access path, security review requirements and Kite MCP alignment", options: { bullet: { indent: 12 }, breakLine: true } },
  { text: "Live walkthrough of our XBRL repair pipeline, deterministic finance kernel and verification gates", options: { bullet: { indent: 12 } } },
], MX, 1.6, CW, 2.0, { fontSize: 15, paraSpaceAfter: 8, name: "Questions" });
rule(s, MX, 3.85, CW);
T(s, "Separately, Anvest is raising a $500K seed round. This commercial pilot does not depend on it, and either can proceed independently.", MX, 4.0, 10.8, 1.0, { fontSize: 14, lineSpacingMultiple: 1.08, name: "Round note" });
T(s, "Harsh Bhardwaj  |  harsh@anvest.in  |  anvest.in", MX, 5.3, CW, 0.3, { fontSize: 14, bold: true, color: C.violet, name: "Contact" });
s.addNotes("Thank you for reading. The commercial pilot and the investment track are completely separate conversations.");

pres.writeFile({ fileName: OUT }).then(() => console.log("wrote", OUT));

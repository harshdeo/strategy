# Investor materials: evidence and review record

**Internal. Updated 20 October 2026.** Current decks contain 16 main slides plus 5 appendix slides for seed investors and 10 slides for the Zerodha partner proposal. Public materials carry the date only. Prior materials remain in `../Archive/`; they are historical and must not be sent.

## Positioning and founder decisions

Anvest is India's AI research co-pilot for SEBI-registered professionals and serious investors. Cited filing answers connect to editable screens, costed backtests, paper practice and portfolio planning. Desk and partner API/MCP licences are the commercial priorities. Retail is self-serve upside. Live strategies require approvals and partner contracts.

The founder goes full-time at round close. The adviser bench is being built; no adviser or design partner is named. No pilot outreach or paying-customer traction is claimed. The ask leads with $500K, first close $400K and room to $700K, at a $3.5M post-money cap, with the instrument subject to counsel.

## Current production evidence

Read-only production extracts and source checks live in `../Source/evidence_snapshot.json`, `filing_selection.json` and `filing_check.json`. Scripts alongside them reproduce the queries and checks. The extract ran just after midnight IST on 20 October.

| Metric | Result | Scope and limitation |
|---|---:|---|
| Announcement-date records, Jul / Aug / Sep 2026 | 45,997 / 61,875 / 38,558 | IST month boundaries; Q2 FY27 average 48,810/month, shown as ~49K. Records in the warehouse, not a count of unique PDFs. |
| Corporate-announcement rows | 2,937,136 | Rounded to 2.94M in current materials |
| Current dashboard symbols | 6,086 | Separate scope from all active symbols and historical profiles |
| Non-empty AI profiles, distinct symbols | 6,119 | Warehouse scope, including symbols outside the current dashboard |
| Registered accounts | 31 | Includes founder and test accounts; replaces unsupported ~100 claim |
| Logged research queries / accounts | 418 / 16 | Includes founder/testing; not a count of satisfied external customers |
| Saved backtest records | 238 | Not a completed-run counter or retained-user measure |
| Saved screens | 2 | Not all screen executions |

The old ~17K/month number counted ingestion dates in June–July. August's ingestion count includes a large backfill; ingestion dates cannot establish monthly filing supply. Current materials use announcement dates instead. All page counts are rounded to 6K+ to avoid conflating the dashboard, symbols table and profile universe. The preserved flow screenshot is a dated historical demonstration and still shows its original count.

The 1.35M indexed passages and approximately 584K parsed filings remain explicitly dated 19 October snapshots, not independently recounted by this pass. The data-quality moat metrics retain their original audit scope: 15,899 recovered cash-flow rows, 3,608 conflicting source figures across 1,022 companies, and 10 scanned bank filings in the Q1 FY27 sample. They are not a general accuracy rate.

## Fifty-filing source audit

The frozen selection is the latest 50 distinct consolidated Q2 FY27 companies in production with a September-quarter revenue line, PAT and an NSE XBRL link, ordered by filing date descending, then symbol. It is a deterministic convenience sample, not a random holdout.

All **50 of 50** matched revenue and PAT to downloaded NSE XBRL facts. The checker independently checks the original document's consolidated basis, July–September duration, context, currency unit and exact values, and stores a SHA-256 for each source. Missing sources and ambiguous facts fail. No model or serving API was called. This is an extraction audit, not a fifty-answer AI benchmark. The main traction slide and one-pager say so.

The earlier live spot-check involved TCS, HCL Technologies and Wipro answers, plus an Infosys decline. Keep that four-question observation separate. It does not establish general accuracy. A release-quality independent answer benchmark and a head-to-head competitor comparison remain outstanding.

## TCS margin clarification and code

For Q2 FY27 consolidated TCS, revenue from operations is ₹73,188 Cr, total income ₹74,525 Cr and PAT ₹13,934 Cr. PAT / total income is 18.70%; PAT / revenue from operations is 19.04%. These are different definitions, not inconsistent PAT figures. Operating margin was 25.47% versus 26.14% a year earlier, down 67 bps using the displayed two-decimal margins.

The preserved cover screenshot is the real 19 October production answer. No screenshot text or pixels were fabricated. Its caption supplies the denominator and YoY change. The partner deck's editable text uses the clarified answer. The broker response code now names the actual net-margin denominator, computes the YoY basis-point change and shares one company/period header when both results and margins are requested. Three new regression tests and the existing intelligence tests passed: 60 tests in an isolated database. The source fix is committed locally as broker `18b988d`, not deployed.

## Model and market reconciliation

`../Financial_Models/operating_model.py` remains the source of planning figures. All figures are assumptions, not signed revenue or a forecast. ₹95/$ is a fixed planning rate from the 16 October reference, not a claim about today's FX.

| Month 15 | $400K first close | $500K target | $700K maximum |
|---|---:|---:|---:|
| ARR run-rate | ₹68 L | ₹87 L | ₹1.06 Cr |
| Desk teams / seats | 55 / ~173 | 77 / ~243 | 88 / ~276 |
| Paying partner target | 2 | 2 | 3 |
| Net burn / month | ₹13.9 L | ₹15.4 L | ₹15.6 L |
| Cash path without new funding | Cash to M31; top-up needed | M42 break-even | M40 break-even |

The deck distinguishes two paths: the $500K default-alive case reaches M42 break-even under its assumptions, while a separate Series A scenario scales to about ₹23.1 Cr Year-5 ARR. Its rounded components are ₹13.4 Cr Desk/retail plus ₹9.7 Cr partners/strategies. The scenario now includes salaries for all additional sellers and marketing of ₹6 L/month from M19 and ₹10 L/month from M37; the earlier code added sales capacity without its salary expense. The scale scenario also now preserves the target case exactly through M18 before partner growth changes from 6% to 5%; correcting the earlier inconsistent start changes Year-5 ARR from ₹22.99 Cr to ₹23.11 Cr, still about ₹23 Cr. Scenario cash excludes an unspecified Series A amount and must be read as the unfunded cash balance.

Year-5 Desk seats (4,132) equal 19% of the initial 21,750-seat professional SAM. Years 3–5 therefore expand to broader distributors, family offices and CA/wealth practices. This is now beside the appendix assumptions and reflected in all funding/GTM documents. ARN and EUIN counts describe distribution professionals/registrations, not that many unique firms. Professional and retail opportunities can overlap; the market estimate is a gross list-price opportunity, not a deduplicated customer census.

## Product and mobile demo status

The QR decodes to the real public screener with `profit_margin > 0 AND roe > 15 AND debt_to_equity < 1`. A clean, signed-out iPhone 13 browser replay on 20 October returned HTTP 200, 533 matches, no page errors and no horizontal document overflow. ITC showed 22.41%. The historical 19 October flow screenshot shows 516 matches; live counts change. It remains unchanged by founder instruction. This was a browser mobile emulation check, not a physical phone scan.

The 19 October canonical VM runbook records that the inline screener connectivity and memory settings shipped while holding broker image `dac19f8`; frontend `cc42014` shipped the references fix. The first-run backtest, paper-return denominator and broker step-up changes remain held behind the separate broker release decision. A reviewed hotfix branch based on `dac19f8` exists. The analyst rebuild must not ship incidentally: its sealed independent release holdout and release decision are absent. This pass did not push, deploy, lift the gate or alter production state.

Before a live backtest demo, pre-run the same date window to warm the existing 24-hour cache. Avoid adding virtual cash after opening paper positions until the broker fix ships. These are temporary presenter precautions, not fixes or release evidence.

## Other corrections

- Removed public draft labels and internal build terminology. Speaker notes retain investor talking points and source context.
- Removed the unsupported “Only Anvest” statement and zero-CAC assertions. Organic distribution still carries content and operating costs.
- Marked team workspaces as planned instead of presenting every commercial capability as live.
- Repaired invalid negative chart-axis ids and dangling partner-deck content-type entries while preserving native tables/charts and all screenshot bytes.
- Recovered one-pager/memo templates from temporary files into `../Source/` and added reproducible edit, export and audit scripts.
- Added Strategy to the workspace snapshot mapping so materials and code have local Git recovery. No GitHub publication is implied.

## Sources and remaining diligence

The deck's existing competitor matrix remains a dated 19 October public-page comparison, not a hands-on benchmark. Sources: [Trendlyne](https://trendlyne.com/features/matrix/), [Screener Premium](https://www.screener.in/premium/), [Tijori](https://www.tijorifinance.com/), [Tickertape](https://www.tickertape.in/premium), [StockGro](https://www.stockgro.club/faq/), [Streak](https://streak.tech/). A dash means not found on those pages, not proven unavailable. Jio's screenshot remains real; the price band and dates also appear in [Reliance's exchange announcement](https://links.sgx.com/FileOpen/RIL_SE_14102026_.ashx?App=Announcement&FileID=907073). The ₹30,213 Cr maximum is 27 crore shares at ₹1,119. These are IPO terms, not an Anvest projection.

Before sending: obtain counsel's review of investment terms, IP/employer clauses, licensing and registration posture; confirm founder/adviser status and any new pilot claims; fill email and partner placeholders; run `../check_materials.py`. Payment checkout and the complete sitemap remain first-90-days deliverables. Measure external activation/retention before describing registered accounts or internal tests as customer traction.

## Reviews of 1 November 2026: what was adopted, and why some of it was not

The founder set the aim: institutional tools for the public at large, with Anvest Intelligence helping even a novice plan through conversation. Four reviews and three suggested rewrites were read against the live site, Vercel analytics, the 20 Oct production snapshot and the model. Production could not be re-queried in this pass (permission declined), so usage stays dated 20 Oct.

### Adopted

| Suggestion | What changed |
|---|---|
| One-line thesis; claim-led titles; 12 core slides; risks on a slide | Opening page plus 12 slides, each title a full sentence. Page 12 is "Six reasons to pass" |
| Move the filing insight forward | Page 3, with real cases (RELIANCE, TCS, ADANIPORTS, City Union Bank) |
| Replace the checkmark matrix | Page 10: what each product does well, where the user has to leave, and where Anvest is behind |
| Sequence the revenue lines | Desk first, Plus and Pro for individuals, partners unsigned, baskets later |
| Show organic traffic | Page 6 and appendix, India only, with the filter stated |
| Break down internal versus external use | 31 accounts, 5 ours; 268 of 418 questions from 13 outside accounts |
| Address Tijori and Streak; drop the anti-equity line | Partner deck page 2; Rainmatter handled as a separate, open track |
| Engineering criteria for the pilot | Accuracy, p95 latency, cost, data handling, repeat use, with thresholds set by the partner |
| Say what the $150K does | "Runway after month 18", which is what it funds |
| Headline AlphaSense | Kept as a row on page 7, verified: $600M+ ARR, $7.5B, Jun 2026 |
| Fix one-pager rendering | Vector text, embedded fonts with a rupee glyph, sensible reading order, no spaced-out headings |

### Not adopted, because it would be untrue or would not survive diligence

| Suggestion | Why not |
|---|---|
| "76% desktop means serious analysts" | In India 57% are on phones. The desktop share comes from one-page Windows and Linux sessions from Singapore, the US and China |
| "+198%" and "1,734 visitors" as organic growth | All-country totals; the last days' rise is non-India one-page traffic. India's 5× is the defensible figure, and stronger for it |
| "34% homepage-to-login conversion" | /login is a redirect target for six signed-in paths, not a funnel step |
| "Programmatic SEO validated", "7,000+ pages" | 85% of search visitors landed on the home page; 4,533 stock pages are in the sitemap; calculators and wealth tools require login |
| Remove "including founder/testing" | Replaced with the actual split, which is more persuasive and is true |
| Invented pilot quote ("6 hours to 15 minutes") | No such customer. No quote until one exists |
| "Ex-" or "previously" for the current job; drop full-time status entirely | The founder is employed today. Kept to five words: "Full-time at first close" |
| "100% extraction accuracy", "zero-hallucination" | The audit is revenue and profit on 50 filings. Answers have no published benchmark |
| Memo text claiming a Golden Suite with results, "periodic staging restoration" | Neither has happened. Both are listed as open items and actions |
| Keep "25.47% operating margin" as the hero | A pre-tax margin mislabelled; TCS reports about 24.0%. Removed from all materials and listed as an open item in the memo. The cover no longer uses that screenshot |
| "Passage-cited RAG", "exact footnote sentences", "shareable watermarked links" | Citations are at filing level; share links are not live |
| "Sub-3s p95", "zero-PII stateless" | Not measured or built. Pilot criteria instead |
| "Top decile for a $3M to $5M Series A" | ₹87 lakh is about $92K ARR. The slide says what evidence the round produces |
| Relabel $150K as data infrastructure and exchange licensing | Those are already in the $65K line. Double-counting |
| Lift the B2B SAM to ₹250+ Cr with AIFs, family offices, CA practices | No verified counts. Left out, and the slide says so |
| "1 to 2% of the professional SAM is a massive, profitable business" | 1 to 2% of ₹78 Cr is about ₹1 Cr a year. It funds the proof; scale comes from the public |
| Competitor claims ("built on summary vendor feeds", "social trading games") | Not verifiable from public pages |
| "You are fully prepared" | See the actions below |

### Actions only the founder can take, in priority order

1. **Fix the AI on production before investors try it.** The AI is the 21 Oct build with the analyst tier off. Relabel the margin, then release once the evaluation passes.
2. **Talk to advisers.** No customer conversations are recorded. Ten to fifteen conversations with RAs and IAs would change the problem and traction pages more than any edit.
3. **Run the 50-question evaluation** on a released build and attach the dated result, whatever it is.
4. **Run a timed full restore** with the offline key. It is more than 30 minutes of work on a warehouse this size, and it clears a standard diligence flag.
5. **Clear the nightly failures** (12 of the last 14 runs marked failed at 1 Nov), and refresh the production snapshot with `Source/product_metrics_20261101.py`.
6. **Find out what drove 24 to 26 Oct**, and export Search Console queries to confirm the brand-search reading.
7. **Decide on public wealth tools.** Planning and calculators sit behind login, which conflicts with the mission's novice entry point.
8. **Read every line and put it in your own words.** Confirm the stop rule on page 12, and take legal advice on employer IP before saying "full-time at first close" to anyone.

## Review of 10 December 2026: "no-BS" rewrite of commit 7d28854

Input: the owner's request to make the deck free of unsupported claims and red flags, and a review of the 7d28854 rewrite. The Elevation Capital page cited by that rewrite is a podcast landing page with a gated PDF; its guidance was never read, so the rewrite followed general YC/Sequoia practice (one claim per slide, evidence under it, nothing the founder cannot defend in diligence).

Adopted:
- **Traction** shows a dated funnel (154 external accounts, 103 asked research questions, 70 came back, 16 used Anvest in 2+ weeks), ₹0 revenue and "no paid marketing". Removed "5× growth" (cumulative, driven by one unexplained October week), "68% repeat" (read as retention; the retention figure is 16), "100% organic" (unverifiable) and the cumulative chart.
- **Audit claim** corrected to its real scope and date: revenue and PAT for 50/50 Q2 FY27 filings, 20 Oct 2026 (`Source/filing_check.json`). It had been shown as a 7 Dec audit of all figures. The 5,650 check is an internal cache-vs-warehouse consistency check; it stays in the memo, labelled as such, and is off the decks, one-pager and emails.
- **SEBI wording**: the Dec 2024 RA/IA amendments require disclosure of AI use and make the registered entity solely responsible for its output. "Personally liable" and "AI liability" were overstatements and are gone everywhere.
- **Competition** names real alternatives (Screener/Tijori/Trendlyne, Tickertape/smallcase/StockEdge, ChatGPT/Perplexity/Claude, Excel) with "where Anvest is different", not "nobody connects".
- **Market** drops the AlphaSense valuation comparable; the third card is the first-buyer segment (21,750 seats).
- **Ask**: the month-3 milestone is the modelled 3 paying teams, not "10+ paid pilots". Track B no longer parks 63% of $1.5M as a buffer: the model now hires 5 more engineers and 5 sellers over 24 months (`uof_months=24`), spends $1,130K, keeps $370K reserve, and shows month-18/24 milestones. "$500K–$1.5M+ flexible" and "CCD/CCPS/iSAFE" removed. The cap moved off the cover to the ask slide.
- **Appendix** drops pre-revenue LTV/CAC (6.1x) and database jargon; every model figure is labelled "plan, not measured".
- The gate (`check_materials.py`) now lists the removed phrases in `STALE` and fails a deck that shows a "Buffer".

Not done, needs the owner:
- **Full-time status.** "Transitioning full-time on close" was removed from the team slide and one-pager; nothing replaces it. Decide what to say, after legal advice on employer IP.
- **Customer evidence.** There are 0 LOIs. The deck says the round first tests whether advisers pay; adviser conversations or signed pilots would be the strongest addition.
- **Founder insight.** The team slide lists experience, not why Harsh is the person to build this. Add a one-line personal reason only if it is true.
- **File name.** The Track B PDF is still called `Anvest_Seed_TrackB_Deck.pdf`; rename before sending if "Track B" should not be visible.

# Anvest Live Demo Script & Objection Crib Sheet

**Internal - 8 Dec 2026.** Keep the live walkthrough strictly under **5 minutes** so at least 15 minutes of a 20-minute call stay open for partner dialogue. Open four browser tabs in light mode before Zoom connects: (1) `anvest.in` homepage, (2) Anvest Intelligence Q&A, (3) Screener / Backtest, and (4) Portfolio Stress Simulator, plus your 3-minute Loom video queued locally as a one-click fallback.

---

## Part 1: The 5-Minute Live Demo Script

| Time | Screen & Beat | What to Click & Say |
|---|---|---|
| **0:00-0:45** | **Homepage** (The Hook) | *"Everyone wraps LLMs around Indian market feeds, and they fail silently. Reliance FY23+ XBRL tags full-year figures with Q4 dates; secondary feeds reported Adani Ports FY25 profit at ₹1.09 lakh crore instead of ₹11,092 crore filed; and 10 of 10 tier-1 bank results we sampled were scans with broken hidden text layers. I spent 12 months bootstrapping the deterministic data and Python math engine underneath first, and built one integrated AI research and wealth OS on top."* |
| **0:45-2:00** | **Anvest Intelligence** (Act 1: Filing-Grounded AI & Safety) | Run a live fundamental query (e.g., *"Compare HDFC Bank vs ICICI Bank Q2 FY27 NII and PAT"* or *"What changed in RELIANCE's latest filing?"*). Click straight into the **exchange-filing links** and say: *"The LLM never computes a single ratio: deterministic Python executes every formula and a claim-ledger verifier checks every figure before display."* Optional 10-sec compliance proof: ask *"Should I buy RELIANCE right now?"* to show live fail-closed refusal. |
| **2:00-3:15** | **Screener -> 5Y Backtest** (Act 2: Rules & Simulation) | Run a plain-English screen (*"Find profitable companies with high ROE and low debt"*). Show the editable rule filters across 5,695+ stocks, then launch a **5-year costed backtest**: *"Every rule is inspectable, and the backtest automatically deducts Indian brokerage, STT, stamp duty and slippage before flowing into virtual paper trading and a decision journal."* |
| **3:15-4:15** | **MF / Bonds / IPOs + Simulator** (Act 3: Compound Multi-Asset OS) | Briefly flash **Mutual Funds** (`5,324` schemes) or **Bonds / IPO** hubs, then spend 30 seconds in the **Portfolio Stress Simulator** (adjusting a ₹10 lakh mix under *"Prices rise faster"* or *"Markets fall sharply"*): *"Point tools lose users the second they move from a stock to a mutual fund, bond or retirement goal. One audited data and math core powers all four workflows in one account, with zero buy/sell/hold calls."* |
| **4:15-5:00** | **The Close** (Stop Screen Share on VC Calls) | **On VC calls:** Stop sharing immediately. *"In 12 months with ₹0 raised, we shipped this live, hit 5,650/5,650 parity and grew organically 6x to 184 accounts with 68% repeat AI usage. Where would you like to dig in first: the data foundation, our SEBI Desk wedge or the financial model?"*<br>**On SEBI RA/IA calls:** Keep sharing and say: *"Name any stock you cover actively and let's run it live."* After running it, invite them into free 60-day Founding Desk Partner access and send the non-binding `"Confirmed"` LOI email right after the call. |

---

## Part 2: Rapid-Fire VC Objection Crib Sheet

### 1. "You are a solo founder employed until close - what about commitment and IP risk?"
- **What they are testing:** Will you hesitate to leave your job, and could your employer claim ownership of Anvest?
- **30-second answer:** *"I built 93 routes, the XBRL/OCR repair engine and 11,600+ automated tests in 12 months completely on personal time, personal hardware and zero outside capital. There is zero business overlap with an OTT video platform, and clean IP provenance documentation is prepared for diligence. I transition full-time upon first close. Because the hardest risk in Year 1 was systems and financial data engineering (matching my 7.5 years at New Relic, Shiprocket, Weave and JLR), Hire #1 in Month 2 is a dedicated Growth & Partnerships Lead to drive Desk sales alongside me."*

### 2. "Twelve months of building and ₹0 revenue - are you avoiding sales?"
- **What they are testing:** Engineering tunnel vision vs disciplined commercial sequencing.
- **30-second answer:** *"Two concrete reasons. First, in Indian finance, shipping an unverified wrapper destroys credibility immediately, so Year 1 went into solving multi-asset filing integrity first. Second, commercial paywall activation requires NSE/BSE commercial data redistribution licensing, which is a funded $40K line item in this round. Pre-checkout, organic accounts still grew 6x since October to 184 (68% repeat AI usage), and we are already onboarding our founding cohort of SEBI RA/IA Desk partners right now so paid revenue starts immediately once licensing closes."*

### 3. "How do you avoid portfolio conflict with Zomint (Lightspeed / Prime), Dezerv (RTP Global) or Tijori / Streak (Rainmatter)?"
- **vs. Zomint / Dezerv:** *"Both manage client wealth and portfolios via human-led or PMS advisory models. Anvest is strictly non-advisory software infrastructure serving independent SEBI RAs/IAs, self-directed retail investors and brokers via APIs. We never manage AUM or collect product commissions."*
- **vs. Tijori / Streak (Rainmatter / Zerodha):** *"Tijori owns structured fundamentals widgets and Streak owns technical price execution. Anvest connects plain-language filing Q&A, fundamental + technical 5-year costed backtesting and multi-asset planning, built to plug cleanly into Kite MCP without executing trades."*

### 4. "Walk through Desk unit economics: why is M15 GM 36%, how do you get ₹0.48L CAC, and does $500K reach break-even?"
- **30-second answer:** *"At the software seat level, Anvest Desk runs at 87% incremental gross margin: measured LLM cost is ₹0.18-₹0.58 per query with local BGE-M3 embeddings at ₹0 external inference fee. Month-15 blended gross margin is 36% only because fixed NSE/BSE licensing fees amortize across early revenue before scaling to 78% by Year 5. At 3 seats per team (₹6,735 net MRR after GST and launch discounts), a ₹0.48L founder-led + inbound CAC pays back in 7.1 months on revenue and 8.2 months on incremental GM (19.8 months on M15 blended 36% GM), delivering 6.1x incremental LTV/CAC at 2% monthly churn. On runway: $500K provides a 36-month cash horizon on fixed spend (monthly operating break-even crosses at Month 44 if unraised), giving ample buffer to hit Institutional Seed milestones by Month 18."*
- **Hard capital stop rule:** Hire #4 (second Desk seller at Month 9) triggers only after proving pilot conversion; if 200 SEBI firms yield fewer than 3 paid pilots, refine ICP/pricing before adding sales headcount.

### 5. "Why won't ChatGPT, Perplexity Finance, Screener.in or Zerodha crush you?"
- **30-second answer:** *"Smarter foundation models do not repair broken upstream Indian exchange filings. ChatGPT and Perplexity read noisy web snippets and third-party feeds, inheriting XBRL period bugs, 10x vendor mismatches and unreadable bank PDF scans, and they lack 5-year Indian-cost backtesting. Screener.in and Tijori excel at static equity tables without conversational AI planning, mutual funds/bonds or costed strategy simulation. Brokers optimize for order flow rather than building multi-asset filing repair, making them natural B2B2C distribution partners via MCP/API."*

### 6. "Stocks, AI screener, backtesting, MFs, bonds, IPOs, wealth planning - aren't you unfocused?"
- **30-second answer:** *"It looks broad only if built as separate silos. Under the hood, one audited document store and Python math kernel serves four connected workflows already live in production. Commercially, 100% of Year-1 sales focus goes to one buyer wedge: Anvest Desk for SEBI RAs, IAs and MFDs. Multi-asset breadth retains those teams and users across their full portfolio without tool switching."*

### 7. "What about SEBI compliance? Does 'wealth OS' create unlicensed IA exposure?"
- **30-second answer:** *"We enforce the advice boundary in deterministic code: zero buy/sell/hold calls, zero target prices and zero personalized security recommendations (verified at 9/9 adversarial advice refusals in our Nov 1 baseline). Planning calculators execute pure user-input math, backtests and paper trades remain strictly educational simulations, and our $100K licensing/RA/cloud bucket funds securities counsel review and SEBI RA registration by Month 6. Live rule-based baskets wait strictly on RA approval and broker empanelment."*

### 8. "Your Data Provenance Memo shows 24/50 on the Golden 50 dev eval - is the AI reliable?"
- **30-second answer:** *"Look at the zero next to it: 0 fabricated financial figures across all 50 cases and 9/9 refusals on adversarial advice prompts. We engineered Anvest fail-closed so unindexed or ambiguous requests abstain instead of guessing. On answered named-company XBRL questions, 8 of 9 passed on the Nov 1 dev baseline, with remaining non-passes concentrated in unstored concall/roadmap items and pre-cutover routing defects (plus 1 G49 policy miss and 1 0.07pp Wipro PAT-basis definition variance noted transparently in the Memo). The upgraded P6-intel :8002 build runs Golden 50 on cutover, followed by an independently graded 50-question public benchmark by Month 6."*

### 9. "(Track B Tier-1 VCs) Your Year-5 baseline is ₹80.6 Cr (~$8.7M) ARR - how does this become a $100M+ venture outcome?"
- **30-second answer:** *"₹80.62 Cr is solely Phase 1 India Desk + retail baseline at 3.4% of Indian SAM (108K retail subscribers and 4,132 pro seats). That baseline excludes expansion into AIFs, family offices and CA wealth practices; scaling B2B2C broker MCP/API licensing across India's 4.6 Cr active brokerage accounts; SEBI-regulated rule baskets post-RA; and NRI / emerging-market extensions on the exact same statutory-filing architecture. AlphaSense reached $600M+ ARR globally; India's verified research and wealth OS represents a $50M-$100M+ ARR category."*

---

## Part 3: Rapid-Fire SEBI RA / IA Design-Partner Crib Sheet

- **"I already pay for Screener.in / Trendlyne - why add Anvest Desk?"**  
  *"Keep Screener for quick ratio tables if you like it. Anvest cuts the 2-3 hours analysts spend reading raw 60-page NSE/BSE PDFs, reconciling broken vendor feeds and building manual backtests in Excel, while preserving clickable statutory filing provenance under SEBI's Dec 2024 AI rules."*
- **"SEBI holds me personally liable for AI errors - how do I verify outputs?"**  
  *"Our LLM never computes ratios or margins. Deterministic Python computes every number against repaired XBRL/OCR records, checks outputs against a numeric claim ledger and attaches direct filing links so your analyst verifies every line in one click."*
- **"Do you have concall transcripts and page-level PDF highlights?"**  
  *"Filing-level links across 6.83M passages are live today; page-level PDF anchors and concall transcripts are funded right after close. As a Founding Desk Partner, your team shapes coverage priorities while getting 60 days complimentary access and a locked ₹1,999/seat founding rate."*
- **"Why reply 'Confirmed' to an LOI email before checkout is live?"**  
  *"It is non-binding with zero payment due today: it activates your complimentary beta seats immediately and locks your 33% founding discount once exchange licensing closes, only if the platform saves real research hours for your firm."*

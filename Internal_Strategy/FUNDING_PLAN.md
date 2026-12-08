# Anvest — Current Funding Plan

**INTERNAL, not for sharing. Positioning and evidence updated 8 December 2026; see [investor-readiness-shortcomings-plan-2026-12-08.md](../../docs/investor-readiness-shortcomings-plan-2026-12-08.md).**

## Company and positioning

Anvest gives ordinary Indian investors the research tools institutions use, in plain language. A person asks a question in ordinary words; Anvest Intelligence answers from exchange filings, builds the screen across 5,695+ stocks, tests the idea with Indian trading costs and helps plan the money across stocks, 5,324 mutual funds, 6,201 bonds and 448 IPOs. That is the mission: putting retail investors on equal footing with institutional desks.

Commercial monetization runs across three compounding engines: consumer subscriptions (`Plus ₹199/mo`, `Pro ₹599/mo`), `Anvest Desk` for SEBI-registered RAs, IAs, PMS teams and distributors (`₹2,999/seat/mo`), and B2B2C `Partner API` + SEBI-compliant `Rule-Based Baskets` post-registration and empanelment.

## Current round

| Item | Working plan |
|---|---|
| Headline raise | $500,000 Pre-Seed |
| First close | $400,000 |
| Room to | $750,000 |
| Post-money cap | $3.5 million, same stated cap across the round |
| Instrument | CCD/CCPS (or iSAFE); exact structure to be confirmed with counsel |
| Runway | 18–24 months Pre-Seed runway to Institutional Seed readiness (~₹1.12 Cr ARR / ~99 Desk teams at M18); full cash horizon 36 months on target plan (`FX = ₹93/$`). |
| Founder | Harsh Bhardwaj (7.5 years AI & backend engineering); transitioning full-time on round close with clean IP provenance declaration prepared |

Lead with $500K. The first close at $400K needs an institutional lead plus angels, larger angel commitments, or a clearly defined smaller initial close. See [INVESTOR_TARGETING_PLAN.md](INVESTOR_TARGETING_PLAN.md) for the 77-target sequencing and investor priorities.

## Use of funds ($500K target)

| Allocation | $400K | $500K | $750K | Purpose |
|---|---:|---:|---:|---|
| Team | $200K | $225K | $240K | Core hires (Growth Lead, Data Engineer, Full-Stack/Quant Engineer) + founder compensation |
| Licensing, SEBI RA & cloud | $85K | $100K | $90K | Commercial NSE/BSE data licence ($40K), SEBI RA & counsel ($25K), AWS/GCP Mumbai serving ($35K) |
| Commercial launch & GTM | $70K | $100K | $95K | Licensed checkout launch, SEBI Desk pilots and retail SEO/acquisition |
| Operating buffer | $45K | $75K | $325K | Extends Pre-Seed runway cleanly to 24+ months across execution scenarios |
| Total | $400K | $500K | $750K | |

## This round's operating plan, and the long-term scenario

All figures come from [operating_model.py](../Financial_Models/operating_model.py), a monthly model of users, conversion, churn, seller capacity, partner usage, pricing, salaries, serving, data, compliance and growth spend. It also writes [Anvest_Operating_Model.xlsx](../Financial_Models/Anvest_Operating_Model.xlsx) for the data room. Every input is a planning assumption, not measured conversion or contracted revenue.

| Month 15 | $400K first close | $500K target | $750K maximum |
|---|---:|---:|---:|
| Net MRR | ₹5.7 L | ₹7.3 L | ₹8.8 L |
| ARR run-rate | ₹68 L (~$73K) | ₹87 L (~$94K) | ₹1.06 Cr (~$114K) |
| Desk teams (seats) | 55 (~173) | 77 (~243) | 88 (~276) |
| Paying partner integrations | 2 | 2 | 3 |
| Retail subscribers | ~186 | ~186 | ~230 |
| Net burn per month | ₹15.3 L | ₹16.7 L | ₹16.9 L |
| Plan spend, months 1–18 | ₹3.30 Cr | ₹3.60 Cr | ₹3.94 Cr |
| Cash horizon | cash to month 26 | cash to month 36 | break-even month 41 |

Unit economics at $500K: **87% incremental software gross margin per Desk seat** (~₹0.75/query budget vs ₹2,245 net/seat); blended M15 gross margin 36% reflects fixed commercial exchange licensing amortized on early ARR, scaling to 78% at Year-5. Desk CAC is ₹0.48 lakh per team (~7.1 months revenue / ~8.2 months incremental GM payback via founder-led + PLG inbound motion).

**Long-term scenario (Series A scale, conditional on approvals & contracts).** Built on the $500K Pre-Seed plan, it assumes Institutional Seed/Series A funding organic/creator retail growth, product/data hires, sellers (15 including the founder by year 5), 12 partner integrations and rule-based baskets from month 22 post-RA & empanelment. All added salaries, infra, data licences and marketing (₹18 L -> ₹45 L/mo) are expensed in full. Exit ARR: ₹2.99 Cr in year 2, ₹12.26 Cr in year 3, ₹33.18 Cr in year 4 and **₹80.62 Cr (~$8.7M) in year 5** (₹50.1 Cr core Desk + retail Plus/Pro; ₹30.5 Cr conditional partner API + baskets).

## If an assumption misses ($500K plan, costs fixed)

| Case | ARR, month 15 | Cash horizon |
|---|---:|---|
| Plan as modelled | ₹87 L | Cash to month 36 |
| No paying partner | ₹70 L | Cash to month 30 |
| Sellers close 3 teams a month, not 4 | ₹73 L | Cash to month 31 |
| Sellers close 2 teams a month, not 4 | ₹59 L | Cash to month 28 |
| Teams average 2 seats, not 3 | ₹65 L | Cash to month 29 |
| Monthly team churn 4%, not 2% | ₹81 L | Cash to month 32 |
| First Desk sales slip three months | ₹67 L | Cash to month 31 |
| No partner, 3 teams a month, 2 seats | ₹39 L | Cash to month 26 |

Every single-assumption miss leaves at least 28 months of cash. Stop rule: if 200 SEBI firms yield fewer than 3 paid pilots, refine the buyer or price before hiring the second seller.

## Verified evidence as of 8 December 2026

- **Accounts & Usage (read-only M1 aggregate, 8 Dec 2026):** 184 registered accounts (182 external, 2 internal — 6x growth from 31 on 20 Oct), 105 activated external accounts (58%), 103 external AI research users asking 690 questions (70 repeat users, 68% repeat rate), 16 active across 2+ IST weeks, 249 completed backtests. Pre-revenue (checkout launches post-close).
- **Data & Verification Audits:** 50 of 50 audited Q2 FY27 NSE XBRL filings matched on revenue and PAT (20 Oct); 30-company independent filing audit (5 Dec); 5,650-stock cache-to-MV 0-diff parity and 4,743-row 0-break R8 ROE audit (7 Dec); 11,600+ automated tests; 4 Dec encrypted raw-only restore drill (6.2 min restore, 0 technical-indicator diffs).
- **Architecture:** Vercel (`anvest.in`) + containerized M1 Max (`query-api`, `broker-portfolio`, `intelligence`) behind Cloudflare tunnel; cloud-portable Docker/Postgres/Qdrant stack ready to deploy on AWS/GCP Mumbai post-close.

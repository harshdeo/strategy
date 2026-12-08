# Anvest — Current Funding Plan

**INTERNAL, not for sharing. Positioning and evidence updated 8 December 2026; see [investor-readiness-shortcomings-plan-2026-12-08.md](../../docs/investor-readiness-shortcomings-plan-2026-12-08.md).**

## Company and positioning

Anvest gives ordinary Indian investors the research tools institutions use, in plain language. A person asks a question in ordinary words; Anvest Intelligence answers from exchange filings, builds the screen across 5,695+ stocks, tests the idea with Indian trading costs and helps plan the money across stocks, 5,324 mutual funds, 6,201 bonds and 448 IPOs. That is the mission: putting retail investors on equal footing with institutional desks.

Commercial monetization runs across three compounding engines: consumer subscriptions (`Plus ₹199/mo`, `Pro ₹599/mo`), `Anvest Desk` for SEBI-registered RAs, IAs, PMS teams and distributors (`₹2,999/seat/mo`), and B2B2C `Partner API` + SEBI-compliant `Rule-Based Baskets` post-registration and empanelment.

## Current round

| Item | Working plan |
|---|---|
| Headline raise | $500,000 |
| First close | $400,000 |
| Room to | $750,000 |
| Post-money cap | $3.5 million, same stated cap across the round |
| Instrument | CCD/CCPS (or iSAFE); exact structure to be confirmed with counsel |
| Runway | At $500K, revenue covers costs by about month 42 with cash never below about ₹51 L, without new funding. At $400K, cash lasts about 31 months. |
| Founder | Harsh Bhardwaj, full-time on Anvest from the close of this round; IP assignment & notice timeline packaged in P0 legal hygiene |

Lead with $500K. The first close at $400K needs an institutional lead plus angels, larger angel commitments, or a clearly defined smaller initial close. See [INVESTOR_TARGETING_PLAN.md](INVESTOR_TARGETING_PLAN.md) for the 77-target sequencing and investor priorities.

## Use of funds ($500K target)

| Allocation | $400K | $500K | $750K | Purpose |
|---|---:|---:|---:|---|
| Team | $155K | $185K | $195K | Growth lead, data engineer, full-stack/quant engineer; second seller from month 9 at $500K (month 6 at $750K) |
| Compliance and infrastructure | $60K | $65K | $65K | SEBI RA registration and counsel, exchange data licence, cloud serving and inference |
| Growth and founder | $100K | $100K | $125K | Checkout launch, retail acquisition, Desk pilots and founder salary |
| Runway after month 18 | $85K | $150K | $365K | Pays burn from month 19 onward; carries $500K plan to break-even in month 42 without a new round |
| Total | $400K | $500K | $750K | |

## This round's operating plan, and the long-term scenario

All figures come from [operating_model.py](../Financial_Models/operating_model.py), a monthly model of users, conversion, churn, seller capacity, partner usage, pricing, salaries, serving, data, compliance and growth spend. It also writes [Anvest_Operating_Model.xlsx](../Financial_Models/Anvest_Operating_Model.xlsx) for the data room. Every input is a planning assumption, not measured conversion or contracted revenue.

| Month 15 | $400K first close | $500K target | $750K maximum |
|---|---:|---:|---:|
| Net MRR | ₹5.7 L | ₹7.3 L | ₹8.8 L |
| ARR run-rate | ₹68 L (~$72K) | ₹87 L (~$92K) | ₹1.06 Cr (~$112K) |
| Desk teams (seats) | 55 (~173) | 77 (~243) | 88 (~276) |
| Paying partner integrations | 2 | 2 | 3 |
| Retail subscribers | ~186 | ~186 | ~230 |
| Net burn per month | ₹13.9 L | ₹15.4 L | ₹15.6 L |
| Plan spend, months 1–18 | ₹3.02 Cr | ₹3.32 Cr | ₹3.66 Cr |
| Without new funding | cash to month 31 | break-even month 42 | break-even month 40 |

Unit economics at $500K: gross margin 46% at month 15 (on a small initial base) and 78% at Year-5 scale. Desk CAC is ₹0.73 lakh per team, repaid by ~10.8 months of team revenue.

**Long-term scenario (Series A scale, conditional on approvals & contracts).** Built on the $500K seed plan, it assumes a Series A near month 18 funding organic/creator retail growth, product/data hires, sellers (15 including the founder by year 5), 12 partner integrations and rule-based baskets from month 22 post-RA & empanelment. All added salaries, infra, data licences and marketing (₹18 L -> ₹45 L/mo) are expensed in full. Exit ARR: ₹2.99 Cr in year 2, ₹12.26 Cr in year 3, ₹33.18 Cr in year 4 and **₹80.62 Cr (~$8.5M) in year 5** (₹50.1 Cr core Desk + retail Plus/Pro; ₹30.5 Cr conditional partner API + baskets).

## If an assumption misses ($500K plan, costs fixed)

| Case | ARR, month 15 | Outcome with no new funding |
|---|---:|---|
| Plan as modelled | ₹87 L | Break-even month 42 |
| No paying partner | ₹70 L | Cash to month 37 |
| Sellers close 3 teams a month, not 4 | ₹73 L | Cash to month 39 |
| Sellers close 2 teams a month, not 4 | ₹59 L | Cash to month 33 |
| Teams average 2 seats, not 3 | ₹65 L | Cash to month 35 |
| Monthly team churn 4%, not 2% | ₹81 L | Cash to month 40 |
| First Desk sales slip three months | ₹67 L | Break-even month 43 |
| No partner, 3 teams a month, 2 seats | ₹39 L | Cash to month 29 |

Every single-assumption miss leaves at least 33 months of cash. Stop rule: if 200 SEBI firms yield fewer than 3 paid pilots, refine the buyer or price before hiring the second seller.

## Verified evidence as of 8 December 2026

- **Accounts & Usage (read-only M1 aggregate, 8 Dec 2026):** 184 registered accounts (182 external, 2 internal — 6x growth from 31 on 20 Oct), 105 activated external accounts (58%), 103 external AI research users asking 690 questions (70 repeat users, 68% repeat rate), 16 active across 2+ IST weeks, 249 completed backtests. Pre-revenue (checkout launches post-close).
- **Data & Verification Audits:** 50 of 50 audited Q2 FY27 NSE XBRL filings matched on revenue and PAT (20 Oct); 30-company independent filing audit (5 Dec); 5,650-stock cache-to-MV 0-diff parity and 4,743-row 0-break R8 ROE audit (7 Dec); 11,600+ automated tests; 4 Dec encrypted raw-only restore drill (6.2 min restore, 0 technical-indicator diffs).
- **Architecture:** Vercel (`anvest.in`) + containerized M1 Max (`query-api`, `broker-portfolio`, `intelligence`) behind Cloudflare tunnel; cloud-portable Docker/Postgres/Qdrant stack ready to deploy on AWS/GCP Mumbai post-close.

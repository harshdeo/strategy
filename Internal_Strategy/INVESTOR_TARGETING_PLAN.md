# Anvest: Who to Target First, and How to Sequence the Round

**INTERNAL - not for sharing.** Contacts, sequencing and verified evidence as of 8 December 2026. The researched [outreach playbook](../Outreach/OUTREACH_PLAYBOOK.md), [tracker](../Outreach/Anvest_Investor_Tracker.xlsx), and [demo & objection crib sheet](DEMO_AND_OBJECTION_CRIB_SHEET.md) are the authoritative operational references (95 targets total: `INV01-INV95`). Companion to [FUNDING_PLAN.md](FUNDING_PLAN.md), [GTM_PLAN.md](GTM_PLAN.md), and [investor-readiness-shortcomings-plan-2026-12-08.md](../../docs/investor-readiness-shortcomings-plan-2026-12-08.md).

## 1. Two-Track financing arithmetic

- **Track A Baseline (`Anvest_PreSeed_Deck.pdf`):** Headline ask is **$500K Pre-Seed**, with a minimum first close at **$400K** and room to **$750K** at a **$3.5M post-money cap** (`FX = 93.0`: `$400K ≈ ₹3.72 Cr`, `$500K ≈ ₹4.65 Cr`, `$750K ≈ ₹6.98 Cr`). Model month-15 ARR targets: `$400K` `₹68 L`, `$500K` `₹87 L`, `$750K` `₹1.06 Cr`. Month-18 target (~`₹1.12 Cr` ARR / `~99` Desk teams) establishes **Institutional Seed readiness**.
  - **Single runway statement (M36 vs M44):** Cash lasts to Month 36 on `$500K` fixed spend (**36-month cash horizon** on an **18-month Institutional Seed milestone plan**); reaching monthly operating break-even at Month 44 requires ~₹20 L (~$22K) more, or the `$750K` case (`M41 BE` without cash-out).
  - **Derived UoF (`$500K`):** Team `$230K` (`46%`), Licensing/SEBI/Cloud `$85K` (`17%`), Launch/GTM `$70K` (`14%`), M19-M36 Runway Buffer `$115K` (`23%`) - derived directly from `$387K` M1-18 spend in `operating_model.py`.
- **Track B Modeled Seed Plan (`Anvest_Seed_TrackB_Deck.pdf`):** **`$1.5M` Seed (`$500K-$1.5M+` flexible, zero hardcoded cap)** reaching `₹1.31 Cr` M15 ARR (`107` Desk teams, `3` partners), `₹1.69 Cr` M18 ARR, and **Month-40 break-even with zero cash-out** (`$325K` Team / `$90K` Data/Cloud / `$135K` GTM / `$950K` M19+ Reserve). Frame Y5 `₹80.62 Cr` (`$8.7M`) cleanly as the **Phase-1 modeled baseline (`3.4%` of `$255M` SAM)** inside India's `$1.3B` TAM.
- Pair one institutional lead with strategic operator angels (`₹25L-₹50L` cheques) and pool smaller angel cheques (`<₹10L`) through one syndicate/SPV (`AngelList India` or `We Founder Circle`).

## 2. Holiday-shielded launch sequence (95 records total; 65 active)

| Launch Bucket | Count | Priority Targets | Deck & Approach |
|---|---:|---|---|
| Live Rehearsal & SEBI Warmup (`Wed Dec 9`) | - | Confirm `market-ui@7c201b8` / `bf71084` live on Vercel (`P6-intel` held for `AI3-GATE`), record 3-min Loom, mint ungated DocSend links, send 25-30 SEBI RA DMs | Rehearse live demo on current M1 build; start booking SEBI demos before Thursday VC outreach. |
| Bucket 1: Track A Wave 1A/1B + Track B Intro Prep (`Thu Dec 10 - Fri Dec 11`) | 11 | **Wave 1A (`Dec 10`):** Eximius, Inuka, PointOne, Gemba, PeerCapital; **Wave 1B (`Dec 11`):** All In, Titan, AJVC, Together, DeVC, Cedar Hill | `Anvest_PreSeed_Deck.pdf` via `/anvest-w1a` & `/anvest-w1b` (`9-10:30 AM IST`); line up Jan 5 introducers in Dec. |
| Bucket 2: Portals & Accelerators (`Fri Dec 11 - Sun Dec 13`) | 14 | **Track B (`4`):** Peak XV Surge, Accel Atoms AI, YC Late W27/S27 ED, SPC India; **Wave 2 (`10`):** Rainmatter, IQ, Zeropearl, Whiteboard, First Cheque, SenseAI, Arali, Kae, 3one4, Riverwalk | Rolling portal review queues clear Monday morning; never send cold VC emails Sat/Sun. Use `Anvest_Seed_TrackB_Deck.pdf` for Track B portals. |
| Bucket 3: India Wave 2 Direct (`Mon Dec 14 - Tue Dec 15`) | 5 | z21 Ventures, Multiply Ventures, Java Capital, Pravega Ventures, Better Capital | Send ahead of India's Dec 20 holiday slowdown (`Anvest_PreSeed_Deck.pdf`). |
| Bucket 4: Holiday Shield - ALL Track B + Global W2 + Wave 3 (`Mon Jan 5 - Thu Jan 8, 2027`) | 35 | **All 10 India Track B:** GC India, Nexus, Lightspeed (Zomint), BEENEXT, RTP (Dezerv), Kalaari, Chiratae Sonic, pi Ventures, IvyCap, Jungle First Cheque; **Global (`11`):** Ribbit, Goodwater, Khosla, Nyca, Portage, Fin Capital, Clocktower, Prosus, Flourish, QED, Quona; **Track A Wave 3 (`14`):** Elevation, Z47, Prime (Zomint), WaterBridge, Stellaris, Info Edge, Speciale, Grayscale, Antler Direct, Neon, FortyTwo, 100X, OTP, Huddle | Zero meetings booked in `Dec 21-Jan 2`; enters fresh Q1 IC budgets backed by confirmed SEBI LOIs and Wave 1-2 call momentum. |
| Operator Angels & Pools (`Warm Intro`) | 9 | **Pravin Jadhav (Dhan)**, **Vasanth Kamath (smallcase)**, **Jitendra Gupta (Jupiter)**, **Amrish Rau (Pine Labs)**, **Harshil Mathur & Shashank Kumar (Razorpay)**, **Deepak Shenoy (Capitalmind)**, **IITG Quant & Shiprocket Pool (`INV95`)** + prior targets | Warm introductions first (zero guessed emails); acts as both intro multiplier and angel tranche. |
| Networks / Later / Verify (`Staged`) | 21 | **WFC**, IAN, LVX, AngelList, Blume, Sparrow, **Bajaj Finserv Ventures**, etc. | Staged separately or revisited post-initial Desk revenue. |

## 3. Diligence Q&A: concise, verified Dec 8 answers

**Q: How many users and how much traction do you have?**  
Read-only M1 production snapshot (`8 Dec 2026`, `29` disposable-domain `mail.tm`/`maxxspace.com` test accounts excluded): **156 genuine registered accounts** (`154` external, `2` internal - up ~5x from `31` on 20 Oct), **105 activated external accounts** (`68%`), **16 external accounts active across 2+ distinct IST weeks**, and **103 external AI research users asking 693 questions** (`70` repeat users, `68%` repeat rate). Note: Oct 19 `+52` spike cause is unverified; weekly adds after held at `9-13/wk` on ₹0 ads.

**Q: Revenue?**  
Pre-revenue today while paywall stays gated on commercial NSE/BSE redistribution licensing (`$85K` derived M1-18 data/SEBI/cloud budget); launch pricing is set (`Free / Plus ₹199 / Pro ₹599 / Desk ₹2,999/seat`). Booking SEBI RA/IA live demos from Dec 9 onward and converting `"Confirmed"` LOIs is P0 alongside self-serve checkout readiness.

**Q: Why sell to SEBI advisers if the mission is putting retail investors on equal footing with institutional desks?**  
Retail investors (`4.6 Cr` active NSE clients, `₹2,292 Cr` active-trader SAM within the `$1.3B` TAM / `$255M` SAM) are the long-term scale engine (`₹50+ Cr` of Year-5 core ARR alongside `Plus/Pro`). Selling `Desk` to `3,900` listed SEBI RAs/IAs/PMS under SEBI's 16 Dec 2024 AI Amendments (`SEBI/LAD-NRO/GN/2024/220` & `219`) gives high-ARPU early revenue (`₹87 L` M15 ARR target; `87%` incremental software GM `6.1x` LTV/CAC; `36%` M15 blended GM `2.5x` LTV/CAC; CAC `₹0.48 L` attributed / `₹0.73 L` full seller / `₹0.92 L` founder-loaded).

**Q: How accurate is the data and AI?**  
Code runs all math; the LLM explains filings. Verified audits: `50/50` Q2 FY27 NSE XBRL extraction match (`20 Oct`), `30`-company filing-vs-surface audit (`5 Dec`), `5,650`-stock `0`-diff cache-to-MV parity (`7 Dec`), and `4,743` ROE rows with `0` R8 breaks. Concrete vendor bugs caught in production include Reliance XBRL period shifts, 10x Adani Ports FY25 profit errors and corrupted City Union Bank scans. `Anvest_Data_Provenance_Memo.pdf` reports the exact 1 Nov dev Golden 50 cause labels (`24/50 PASS, 26/50 FAIL`), with an independently graded 50-question public benchmark funded at Month 6.

**Q: Where does production run? Isn't a solo founder on a Mac risky?**  
`anvest.in` runs on Vercel, backed by containerized FastAPI/Postgres/Qdrant services on M1 Max behind Cloudflare Tunnel - keeping fixed burn near zero pre-revenue while delivering Apple GPU MPS embeddings (`6.85M` Qdrant passages). On `4 Dec 2026`, an encrypted raw-only restore & rebuild drill completed in `6.2 min` (`0` technical-indicator diffs). Post-close, the stack migrates cleanly to AWS/GCP Mumbai, and `Growth Lead`, `Data Engineer` and `Quant Engineer` onboard by Month 6.

**Q: Founder status, IP and SEBI posture?**  
Founder brings 7.5 years of AI and distributed backend engineering (New Relic, Shiprocket, Weave, JLR; IIT Guwahati) and transitions full-time on round close with a clean IP provenance declaration prepared for data room diligence. Product rules prohibit buy/sell/hold calls and target prices; SEBI RA registration is funded in this round and filed by Month 6.

# Anvest investor outreach - practical playbook

**Internal - 8 Dec 2026. No emails sent or applications submitted.**

**Distribution rule (Per-Target Ungated DocSend vs PDF, never `.pptx`):**
- **Track A vs Track B Deck Match:** Send `Anvest_PreSeed_Deck.pdf` (`$500K Pre-Seed / $3.5M cap`) strictly to **Track A** Indian micro-VCs/pre-seed funds. Send **`Anvest_Seed_TrackB_Deck.pdf`** (`Pre-Seed / Institutional Seed $500K-$1.5M+` + Phase-1 `₹80.62 Cr` to `$50M-$100M+` category framing) to **all Track B** global/Tier-1 funds and Seed conversations so there is zero valuation-cap anchoring friction.
- **Per-target ungated DocSend links:** Keep DocSend **ungated** (zero email-entry wall on mobile), and mint distinct links for **Wave 1A**, **Wave 1B**, and **each Tier-1 Track B fund** (`/anvest-gc`, `/anvest-ribbit`, `/anvest-nexus`) for exact slide-by-slide partner dwell telemetry. Pair with `<5MB` PDFs on warm forwards. **Never email `.pptx` files.**
- **Runway wording discipline:** On `$500K`, fixed-spend cash horizon is **36 months** (operating break-even crosses at Month 44 if unraised); describe `$500K` cleanly as **24-36 months runway to Institutional Seed milestones** rather than claiming `$500K` breaks even unraised.

**Outreach conversion benchmarks (DocSend / NFX / First Round):** Warm introductions convert at **10%-35%** into first meetings versus **1%-4%** for generic cold outreach (rising to **5%-8%** for concise, thesis-matched cold notes). Meanwhile **30%-44%** of funded rounds still include at least one cold-sourced investor. Exhaust warm paths first, send calibration emails at `9:00-10:30 AM IST`, and **never send cold VC emails on Saturday or Sunday**.

## Two-Track fundraising structure

| Track | Deck & Capital Scope | Target Profile | Active Targets | Launch Window |
|---|---|---|---|---:|
| **Track A** | `Anvest_PreSeed_Deck.pdf` · `$500K Pre-Seed` (`$3.5M` cap; `$400K` min) | Fast-close Indian micro-VCs & AI/fintech specialists | **43** (`11` W1 + `18` W2 + `14` W3) | **Dec 10-13 / Jan 5-8** |
| **Track B** | `Anvest_Seed_TrackB_Deck.pdf` · `$500K-$1.5M+ Pre-Seed / Seed` | Tier-1 India & global VCs + top accelerators | **22** (`10` B1 + `12` B2) | **Dec 11-17 (India/Portals) / Jan 5-8 (Global)** |
| **Warm Angels / Later / Other** | `₹25L-₹50L` strategic cheques / syndicates | Operator angels (`INV72-77`, `INV95`), networks & later-stage | **30** | Staged post-intros / revenue |

## Holiday-shielded launch schedule (9 December 2026 - 8 January 2027)

Do NOT blast US/European/Singapore funds or Tier-1 warm intros during the **Dec 21 - Jan 3 holiday dead zone**. Follow these 4 buckets and the 5-day launch sprint:

1. **Wed Dec 9 - Code Freeze & SEBI Warmup:**
   - Deploy `market-ui@bf71084` + WAF to Vercel and cut over `P6-intel :8002` on M1; smoke-test 5 demo queries (`/stocks/TCS` vs `/screener` parity); freeze code until demos begin.
   - Record a crisp **3-minute Loom backup video** and upload ungated DocSend links (`/anvest-w1a`, `/anvest-w1b`, per-fund Track B).
   - Send **25-30 SEBI RA/IA WhatsApp/LinkedIn DMs** right away to book live demos starting Fri Dec 11 (`Founding Desk Partners`).
2. **Thu Dec 10 - Fri Dec 11 - Bucket 1: Wave 1A/1B + Warm Intro Requests (11 India Pre-Seed):**
   - **Thu Dec 10 (9:00-10:30 AM IST):** Send **Wave 1A calibration batch** (`5` funds: Eximius, Inuka, PointOne, Gemba, PeerCapital) and message **15-20 IIT Guwahati (`INV95`), Shiprocket & New Relic contacts** requesting warm intros to **India Track B** (GC India, Nexus, Lightspeed, BEENEXT, RTP Global) + DeVC/Together/Cedar Hill. Asking Thursday lands intros in partner inboxes Mon-Tue Dec 14-15.
   - **Fri Dec 11 (by 10:30 AM IST):** Review Thu DocSend drop-off, verify truthful LOI phrasing (no unedited `[X...]` brackets), and send **Wave 1B** (`6` funds: All In, Titan, AJVC, Together, DeVC, Cedar Hill). Run first SEBI demos -> send non-binding `"Confirmed"` LOI emails immediately.
3. **Fri Dec 11 - Sun Dec 13 - Bucket 2: Rolling Portals & Accelerators (14 Portals):**
   - **Fri Dec 11:** Submit Peak XV Surge (`INV19`), Accel Atoms AI (`INV38`), Rainmatter (`INV11`), and Zerodha Kite MCP technical pilot proposal.
   - **Sat Dec 12 - Sun Dec 13:** Submit Y Combinator Late W27/S27 ED (`INV30`), South Park Commons India (`INV69`), and **9 Wave 2 portals** (India Quotient, Zeropearl, Whiteboard, First Cheque, SenseAI, Arali, Kae, 3one4, Riverwalk) so they enter Monday morning review queues cleanly. Rehearse [DEMO_AND_OBJECTION_CRIB_SHEET.md](../Internal_Strategy/DEMO_AND_OBJECTION_CRIB_SHEET.md) twice.
4. **Mon Dec 14 - Thu Dec 17 - Bucket 3: India Track B Warm Intros + Remaining India Wave 2 Direct (15 targets):**
   - Fire warm intros to General Catalyst India (`INV78`), Nexus (`INV80`), Lightspeed India (`INV37` - Zomint check), BEENEXT (`INV90`), RTP Global (`INV88` - Dezerv check), Kalaari (`INV91`), Chiratae Sonic (`INV92`), pi Ventures (`INV93`), IvyCap (`INV94`), Jungle First Cheque (`INV89`) using `Anvest_Seed_TrackB_Deck.pdf`, plus India Wave 2 direct emails (`z21`, `Multiply`, `Java`, `Pravega`, `Better Capital`).
5. **Mon Jan 5 - Thu Jan 8, 2027 - Bucket 4: Holiday Shield (US/Global Track B + Global Wave 2 + Wave 3 - 25 targets):**
   - Hold US/European/Singapore Track B & Wave 2 (`Ribbit`, `Goodwater`, `Khosla`, `Nyca`, `Portage`, `Fin Capital`, `Clocktower`, `Prosus`, `Flourish`, `QED`, `Quona`) plus Track A Wave 3 (`14` funds: WaterBridge, Prime [Zomint check], Elevation, Z47, Grayscale, Antler Direct, Neon, FortyTwo, 100X, OTP, Huddle, Info Edge, Stellaris, Speciale) until **Jan 5-8, 2027** so pitches hit fresh Q1 partner budgets backed by confirmed SEBI LOIs and Wave 1 momentum.
6. **Follow-ups:** Follow up on **day 7** and **day 14** in the same thread; stop after two unanswered follow-ups, a pass or an opt-out.

## Current-round portfolio conflict checks

- **Dual Zomint Conflict (`INV37` Lightspeed India AND `INV16` Prime Venture Partners):** Both funds co-led Zomint's ₹36 Cr (`$3.75M`) Seed round in Oct 2026 (human-led AI wealth tech). Position Anvest strictly as non-advisory, self-directed research software + B2B SEBI RA/IA Desk infrastructure using Template Track B4 before pitching either fund.
- **Dezerv Overlap (`INV88` RTP Global India):** RTP backed Dezerv (managed PMS/wealth). Emphasize Anvest's self-directed investor + independent SEBI RA/IA Desk wedge.

## Full Bucket Sequence Summary (65 Active Current-Round Targets)

| Bucket / Dates | Count | Targets | Deck & Route |
|---|---:|---|---|
| Bucket 1 · `Dec 10-11` | **11** | Track A Wave 1A (`Eximius, Inuka, PointOne, Gemba, PeerCapital`) + Wave 1B (`All In, Titan, AJVC, Together, DeVC, Cedar Hill`) | `Anvest_PreSeed_Deck.pdf` via `/anvest-w1a` & `/anvest-w1b` |
| Bucket 2 · `Dec 11-13` | **14** | Portals: `Surge, Accel Atoms, YC, SPC India, Rainmatter` + 9 Wave 2 forms (`IQ, Zeropearl, Whiteboard, First Cheque, SenseAI, Arali, Kae, 3one4, Riverwalk`) | `Anvest_Seed_TrackB_Deck.pdf` (Track B portals) / `PreSeed` (Wave 2 forms) |
| Bucket 3 · `Dec 14-17` | **15** | India Track B warm intros (`GC India, Nexus, Lightspeed, BEENEXT, RTP Global, Kalaari, Chiratae, pi, IvyCap, Jungle`) + Wave 2 direct (`z21, Multiply, Java, Pravega, Better`) | `Anvest_Seed_TrackB_Deck.pdf` per-fund DocSend / `PreSeed` |
| Bucket 4 · `Jan 5-8, 2027` | **25** | US/Global Track B + Wave 2 (`Ribbit, Goodwater, Khosla, Nyca, Portage, Fin, Clocktower, Prosus, Flourish, QED, Quona`) + Track A Wave 3 (`14` funds) | `Anvest_Seed_TrackB_Deck.pdf` (Track B) / `PreSeed` (Track A W3) |

*(Exact per-firm emails, verified official URLs, contact names, caveats and personal openers remain in [Anvest_Investor_Tracker.xlsx](Anvest_Investor_Tracker.xlsx) and [investor_contacts.json](investor_contacts.json).)*

## Verified 8 Dec 2026 Facts & Crib Sheet Reference

- **Production traction (`8 Dec 2026`, read-only M1 aggregate):** 184 registered accounts (182 external, 2 internal - up ~6x from 31 on 20 Oct), 105 activated external accounts (58%), 103 external AI research users asking 690 questions (70 repeat users, 68% repeat rate), 16 retained across 2+ IST weeks, 249 completed backtests.
- **Traffic (`Vercel Web Analytics`, India-only):** 676 visitors (5.7 pages/visit, 57% mobile, 5x weekly surge) in 2 Oct-1 Nov; 322 India visitors (5.0 pages/visit) in 22 Nov-7 Dec active telemetry. Non-India crawler traffic excluded.
- **Warehouse & Audits:** 6,127 dashboard stocks, 5,324 MF schemes (19,615 share classes), 6,201 bonds, 448 IPOs, 2.96M announcements, 6.83M Qdrant passages (658,328 doc IDs). Verified by 50/50 XBRL extraction audit (20 Oct), 30-company audit (5 Dec), 5,650-stock 0-diff cache/MV parity (7 Dec), 11,600+ automated tests, and 4 Dec encrypted restore drill (6.2 min restore).
- **Live Demo & Objections:** Follow the 5-minute light-mode script and rapid-fire answers in [DEMO_AND_OBJECTION_CRIB_SHEET.md](../Internal_Strategy/DEMO_AND_OBJECTION_CRIB_SHEET.md).

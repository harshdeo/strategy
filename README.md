# Anvest Strategy: File Guide

**Organised by use case, 14 October 2026. Current investor materials: 8 Dec 2026.**

## Folder map

| Folder | Purpose | Contents |
|---|---|---|
| [Investor_Materials](Investor_Materials/) | Presenting the company and supporting diligence | Pre-Seed deck (`Anvest_PreSeed_Deck`), Track B Seed deck (`Anvest_Seed_TrackB_Deck`), partner deck (`Anvest_Strategic_Integration_Deck`), one-pager and provenance memo |
| [Outreach](Outreach/) | Preparing messages and tracking conversations | Verified contact register, practical playbook, personalized drafts and investor tracker |
| [Internal_Strategy](Internal_Strategy/) | Deciding what to fund, sell and prioritise | Pitch review, funding plan, GTM plan, investor targeting/Q&A and broker/data strategy |
| [Financial_Models](Financial_Models/) | Revenue, cost and runway | Monthly operating model (`.py` plus a generated `.xlsx`) and the dated pricing and unit-economics reference |
| [Source](Source/) | Rebuilding and auditing materials | Deck generators in `Source/deck`, document templates, read-only metric queries, frozen evidence and the style audit |
| [Brand](Brand/) | Reusing Anvest's visual identity | Brand guide and three backgrounds |
| [Archive](Archive/) | Superseded files, never sent | 14 October originals, external review files, superseded calculators, the old brand template and a Keynote duplicate |
| [check_materials.py](check_materials.py) | Consistency check | Confirms every material matches the operating model and carries one date label |

## Investor and partner materials

| File | Use |
|---|---|
| [Pre-Seed deck](Investor_Materials/Anvest_PreSeed_Deck.pptx) ([PDF](Investor_Materials/Anvest_PreSeed_Deck.pdf)) | Track A Pre-Seed pitch (`$500K / $3.5M cap`): 13 core slides + 4 appendix slides, with speaker notes. |
| [Seed Track B deck](Investor_Materials/Anvest_Seed_TrackB_Deck.pptx) ([PDF](Investor_Materials/Anvest_Seed_TrackB_Deck.pdf)) | Track B Tier-1/Global pitch (`$1.5M` modeled Seed plan; `$500K-$1.5M+` flexible, zero hardcoded cap). |
| [Strategic integration deck](Investor_Materials/Anvest_Strategic_Integration_Deck.pptx) ([PDF](Investor_Materials/Anvest_Strategic_Integration_Deck.pdf)) | Six-slide proposal for a small, approved, read-only Kite MCP pilot, written for Zerodha. No integration exists. Rewrite the ecosystem page for any other broker. |
| [One-pager](Investor_Materials/Anvest_OnePager.pdf) | Investor overview to pair with an ungated DocSend link or first warm intro |
| [Data provenance memo](Investor_Materials/Anvest_Data_Provenance_Memo.pdf) | Diligence memo, on request |

The `.pptx` files are the editable masters, with speaker notes. The `.pdf` files are the copies to send: they render the same everywhere and leave out the notes. Each PDF carries the same date label as its master.

The story in one line: **the research tools institutions use, in plain language, for every Indian investor.** Putting retail investors on equal footing with institutional desks across stocks, mutual funds, bonds and IPOs, with Plus/Pro retail subscriptions, Anvest Desk for SEBI professionals and partner APIs. The $500K Track A Pre-Seed ($400K first close, $750K max) and $1.5M Track B Seed cases are modeled terms. ITR is deliberately left out while it is in progress.

## Working documents

- Use the [product and data bug backlog](Internal_Strategy/PRODUCT_DATA_BUG_BACKLOG_2026-10-20.md) for separate follow-up. Each issue records evidence, status and what closes it; the [correction register](Internal_Strategy/ISSUES_AND_FIXES_2026-10-20.md) lists fixes already made in the investor-materials task.

- Read the [pitch review](Internal_Strategy/PITCH_REVIEW_2026-10-19.md) first. It covers the objective, the evidence behind each claim, the competitor sources, what is verified and what is not, the model, and the checklist to complete before sending.
- [operating_model.py](Financial_Models/operating_model.py) is the single source for every revenue, cost, runway and market-size figure. Run it for a summary; run it with `--xlsx` to regenerate [Anvest_Operating_Model.xlsx](Financial_Models/Anvest_Operating_Model.xlsx). The [pricing reference](Financial_Models/PRICING_AND_UNIT_ECONOMICS.md) is the dated tier-design and unit-cost analysis.
- Use the [funding plan](Internal_Strategy/FUNDING_PLAN.md), [GTM plan](Internal_Strategy/GTM_PLAN.md), [targeting plan](Internal_Strategy/INVESTOR_TARGETING_PLAN.md) and [live demo & objection crib sheet](Internal_Strategy/DEMO_AND_OBJECTION_CRIB_SHEET.md) for priorities, demo execution and diligence preparation.
- The [broker/data strategy](Internal_Strategy/LIVE_DATA_AND_BROKER_STRATEGY.md) preserves a dated 9 October audit; it is not a fresh production certification.
- Start with the [outreach playbook](Outreach/OUTREACH_PLAYBOOK.md): **65 active current-round targets** sequenced across 4 holiday-shielded buckets (`Dec 10-15` India W1/Portals/W2 + `Jan 5-8, 2027` ALL Track B Warm Intros & Wave 3, out of **95** total tracker rows). Use the [drafts](Outreach/Anvest_Outreach_Emails.md), log actual sends and follow-ups in the [tracker](Outreach/Anvest_Investor_Tracker.xlsx), and review [contact research notes](Outreach/CONTACT_RESEARCH_NOTES.md). No messages were sent.
- Review the [investor-readiness & red-flag closure plan](../docs/investor-readiness-shortcomings-plan-2026-12-08.md) for P0/P1/P2 engineering, monetization, legal and SEBI actions.
- The [brand guide](Brand/BRAND_GUIDE.md) maps the palette and backgrounds; the current seed deck is the visual reference.

## After any change

1. Update the model inputs or the `.pptx` master. Keep the date label consistent in every material; evidence snapshot dates stay attached to the evidence.
2. Rebuild with `Source/deck/build.sh`, export with `Source/deck/render.sh`, install with `Source/deck/install.py`, and render the documents with `Source/render_documents.py`.
3. Run the check; it must print PASS:

```bash
/opt/homebrew/bin/python3 /Users/harsh/anvest/strategy/check_materials.py
```

This folder is its own git repository (split out of `ops/business/Strategy` on 20 October 2026; the earlier history stays in `ops`). After edits, commit here: `git add <your files> && git commit`. A deck's `.pptx` master and its exported `.pdf` go in the same commit. There is no remote yet; pushing remains a separate decision. Agent rules are in [CLAUDE.md](CLAUDE.md).

## Before sending

Send the PDFs, not the .pptx files. Complete the "Verify before sending" checklist in the pitch review: the cleaned user count (excluding 29 disposable-domain accounts), the vendor pages and the launch-pricing labels. Fill in every email placeholder and the partner name, and adapt the Zerodha-specific partner slides for other brokers. Keep the tracker, strategy documents and financial models internal; share the operating-model workbook only in a data room.

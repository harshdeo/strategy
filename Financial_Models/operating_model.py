"""Anvest monthly operating model (8 December 2026).

Single source for every revenue, cost, runway and market-size figure in the investor materials.
Round cases (months 1-18 are the plan this round funds; later months only show runway):
  first_close -- $400K: Desk seats (founder + one seller), retail subscriptions, two paid partners.
  target      -- $500K (the headline ask): first close plus a second seller from month 9.
  maximum     -- $750K: second seller from month 6, more growth spend and a third partner.
Long-term scenario: built on the target case, conditional on a Series A near month 18, SEBI RA
registration, exchange empanelment, a partner broker and signed partner contracts.
Every input is a planning assumption, not measured conversion, usage or contracted revenue.
After changing inputs, rerun and then run ../check_materials.py.

Run:  /opt/homebrew/bin/python3 operating_model.py            # summary
      /opt/homebrew/bin/python3 operating_model.py --json     # key figures for the materials
      /opt/homebrew/bin/python3 operating_model.py --xlsx     # writes Anvest_Operating_Model.xlsx
"""
import json
import sys
from dataclasses import dataclass, field, replace

FX = 93.0                       # INR per USD: spot USD/INR on 8 Dec 2026 (~92.69)
LAKH, CR = 1e5, 1e7
POST_MONEY_CAP_USD = 3_500_000  # Proposed financing term; confirm with counsel and investors

# ---------- Market sizing (annual, list prices) ----------
ACTIVE_NSE_CLIENTS = 4.6 * CR   # NSE Market Pulse, Aug 2026
ACTIVE_TRADERS = 96 * LAKH      # SEBI FY25 study population of individual traders (top 13 brokers)
MFD_PROFESSIONALS = 3.53 * LAKH # valid ARN + EUIN holders, Jun 2026 (Cafemutual)
TOP_MFDS = 3_350                # MFDs recognised as top distributors for FY26 (AMFI ARN committee, via Cafemutual)
SEBI_FIRMS = 2_304 + 539 + 1_057  # SEBI intermediary directory, 19 Oct 2026: RAs + PMS + IAs
PLUS_ANNUAL = 199 * 12
DESK_ANNUAL = 2_999 * 12
SAM_SEATS_PER_FIRM = 3          # average Desk seats per professional firm (1-5 seat plans)


@dataclass(frozen=True)
class Plan:
    name: str = "first_close"
    months: int = 18
    uof_months: int = 18                 # months of planned spend the use-of-funds split covers; the rest is reserve
    raise_usd: float = 400_000
    # Retail: organic search, launch and creators bring monthly active users (MAU)
    launch_month: int = 2
    mau_at_launch: float = 2_000
    mau_growth_y1: float = 0.15          # monthly, until month 12
    mau_growth_later: float = 0.08       # monthly, from month 13 (until scale_from in the scenario)
    scale_from: int = 999                # first month of Series A-funded growth (scenario only)
    mau_growth_scale: float = 0.08       # monthly MAU growth from scale_from to month 36
    mau_growth_late: float = 0.06        # monthly, after month 36
    paid_conversion: float = 0.003       # share of MAU converting to paid each month
    paid_conversion_scale: float | None = None  # optional Series A conversion lift (scenario only)
    retail_churn: float = 0.05
    retail_net: float = 200              # Rs/month per subscriber after GST and launch discounts
    retail_net_scale: float | None = None       # optional blended Plus/Pro ARPU post-scale (scenario only)
    # Desk: 1-5 seat plans for RAs, IAs, PMS desks and distributors
    seller_starts: tuple = ((3, 4.0),)   # (start month, new teams/month once ramped); ramp: half for two months
    founder_teams_from: int = 3          # founder sells after the first paid pilots convert
    founder_teams_pm: float = 1.0
    seats_per_team: float = 3.0          # average new team: mix of solo practitioners and 5-seat desks
    team_churn: float = 0.02
    seat_expansion: float = 0.01         # monthly seat growth inside retained teams
    seat_net: float = 2_245              # Rs/seat-month (list Rs 2,999 incl. GST, after discounts)
    # Partners: paid integrations, tiered per active integrated user
    partner_live: tuple = ((10, 4_000), (14, 4_000))  # (month a paid partner goes live, users at launch)
    partner_user_growth: float = 0.06    # monthly
    partner_growth_after_scale: float | None = None
    partner_tiers: tuple = ((10_000, 15.0), (50_000, 10.0), (float("inf"), 6.0))  # Rs/user/month by band
    # Strategies: subscriptions after RA registration, exchange empanelment and a partner broker
    strategy_launch: int = 0             # 0 = not in this plan
    strategy_net: float = 250            # Rs/month to Anvest after broker revenue share
    strategy_adopt_partner: float = 0.004  # share of integrated partner users subscribing per month
    strategy_adopt_retail: float = 0.02    # share of retail subscribers adding strategies per month
    strategy_churn: float = 0.06
    # Costs (Rs/month unless noted)
    founder_salary: float = 2.0 * LAKH
    hires: tuple = ((2, 2.75 * LAKH), (3, 3.25 * LAKH), (6, 2.75 * LAKH))  # growth lead, data engineer, full-stack/quant
    overhead: float = 0.10               # benefits, hiring, equipment on salaries
    infra_fixed: tuple = ((1, 0.8 * LAKH), (10, 1.5 * LAKH))  # cloud AWS/GCP Mumbai serving, backups, hosting
    cost_per_answer: float = 0.75        # Rs per AI answer (planning value inside Rs 0.18-0.58 measured range)
    answers_free_mau: float = 3
    answers_retail: float = 40
    answers_seat: float = 300
    answers_partner_user: float = 2
    data_licence: tuple = ((3, 2.0 * LAKH),)  # commercial NSE/BSE exchange data licence estimate
    compliance_once: tuple = ((2, 4 * LAKH), (3, 4 * LAKH), (4, 3 * LAKH))  # SEBI RA registration, net worth & counsel
    compliance_monthly: float = 0.5 * LAKH  # from month 6
    marketing: tuple = ((2, 2.0 * LAKH), (7, 3.5 * LAKH))
    tools_misc: float = 0.5 * LAKH
    commission: float = 0.05             # of Desk revenue
    seller_cost: float = 2.75 * LAKH     # monthly salary per seller (the growth lead is the first)
    payment_fee: float = 0.0236          # of gross subscription receipts
    reserve_share: float = 0.15          # operating buffer target


FIRST_CLOSE = Plan()
TARGET = replace(FIRST_CLOSE, name="target", raise_usd=500_000,
                 seller_starts=((3, 4.0), (9, 4.0)), hires=FIRST_CLOSE.hires + ((9, 2.5 * LAKH),))
MAXIMUM = replace(FIRST_CLOSE, name="maximum", raise_usd=750_000, mau_growth_y1=0.18,
                  seller_starts=((3, 4.0), (6, 4.0)), hires=FIRST_CLOSE.hires + ((6, 2.5 * LAKH),),
                  partner_live=((9, 4_000), (12, 4_000), (15, 4_000)),
                  marketing=((2, 3.0 * LAKH), (7, 5.0 * LAKH)))
# Track B deploys the $1.5M over 24 months instead of parking most of it: five engineers (M4, M8, M12, M15, M18)
# and five sellers (M6, M10, M13, M16, M19) on top of the founding three, with marketing stepping up at M7 and M13.
# What is not spent by M24 is the reserve.
SEED_TRACK_B = replace(
    MAXIMUM,
    name="seed_track_b",
    raise_usd=1_500_000,
    uof_months=24,
    mau_growth_y1=0.22,
    seller_starts=((3, 4.0), (6, 4.0), (10, 4.0), (13, 4.0), (16, 4.0), (19, 4.0)),
    hires=FIRST_CLOSE.hires + ((4, 3.25 * LAKH), (6, 2.5 * LAKH), (10, 2.5 * LAKH),
                               (8, 3.0 * LAKH), (12, 3.0 * LAKH), (15, 3.25 * LAKH), (18, 3.0 * LAKH),
                               (13, 2.75 * LAKH), (16, 2.75 * LAKH), (19, 2.75 * LAKH)),
    partner_live=((8, 4_000), (11, 5_000), (14, 6_000), (17, 6_000)),
    marketing=((2, 4.0 * LAKH), (7, 8.0 * LAKH), (13, 14.0 * LAKH)),
)
SCENARIO = replace(
    TARGET, name="scenario", months=60,
    # Series A near month 18 funds consumer growth, sellers, and partner distribution.
    seller_starts=TARGET.seller_starts + tuple((m, 4.0) for m in (20, 22, 24, 27, 30, 33, 36, 40, 44, 48, 52, 56)),
    scale_from=19, mau_growth_scale=0.18, mau_growth_late=0.095,
    paid_conversion_scale=0.0065, retail_net_scale=300,
    partner_live=TARGET.partner_live + tuple((m, 20_000) for m in (20, 23, 26, 29, 32, 36, 40, 44, 49, 54)),
    partner_growth_after_scale=0.065,
    strategy_launch=22,
    hires=TARGET.hires + tuple((m, TARGET.seller_cost) for m in (20, 22, 24, 27, 30, 33, 36, 40, 44, 48, 52, 56))
    + ((19, 8.0 * LAKH), (25, 8.0 * LAKH), (37, 12.0 * LAKH)),
    infra_fixed=TARGET.infra_fixed + ((19, 5.0 * LAKH), (37, 10.0 * LAKH)),
    data_licence=TARGET.data_licence + ((19, 3.5 * LAKH), (37, 7.0 * LAKH)),
    marketing=TARGET.marketing + ((19, 18 * LAKH), (31, 30 * LAKH), (43, 45 * LAKH)),
)
CASES = (FIRST_CLOSE, TARGET, MAXIMUM, SEED_TRACK_B)


def at(schedule, m):
    v = 0
    for start, val in schedule:
        if m >= start:
            v = val
    return v


def partner_fee(users, tiers):
    fee, lower = 0.0, 0.0
    for upper, price in tiers:
        band = max(0.0, min(users, upper) - lower)
        fee += band * price
        lower = upper
        if users <= upper:
            break
    return fee


@dataclass
class Month:
    m: int
    mau: float = 0
    retail_subs: float = 0
    teams: float = 0
    seats: float = 0
    partners: int = 0
    partner_users: float = 0
    strategy_subs: float = 0
    new_teams: float = 0
    sellers: int = 0
    rev: dict = field(default_factory=dict)
    cost: dict = field(default_factory=dict)
    cash: float = 0

    @property
    def mrr(self):
        return sum(self.rev.values())

    @property
    def spend(self):
        return sum(self.cost.values())


def run(p: Plan, months=None):
    months = months or p.months
    cash = p.raise_usd * FX
    mau = subs = teams = seats = strat = 0.0
    out = []
    for m in range(1, months + 1):
        if m == p.launch_month:
            mau = p.mau_at_launch
        elif m > p.launch_month:
            g = (p.mau_growth_y1 if m <= 12 else p.mau_growth_later if m < p.scale_from
                 else p.mau_growth_scale if m <= 36 else p.mau_growth_late)
            mau *= 1 + g
        conv = p.paid_conversion_scale if (p.paid_conversion_scale and m >= p.scale_from) else p.paid_conversion
        subs = subs * (1 - p.retail_churn) + mau * conv
        new_teams = p.founder_teams_pm if m >= p.founder_teams_from else 0
        for start, rate in p.seller_starts:
            if m >= start + 2:
                new_teams += rate
            elif m >= start:
                new_teams += rate / 2
        teams = teams * (1 - p.team_churn) + new_teams
        seats = seats * (1 - p.team_churn) * (1 + p.seat_expansion) + new_teams * p.seats_per_team
        live = [(s, u) for s, u in p.partner_live if m >= s]
        def partner_users(start, initial):
            if p.partner_growth_after_scale is None:
                return initial * (1 + p.partner_user_growth) ** (m - start)
            early = max(0, min(m, p.scale_from - 1) - start)
            late = max(0, m - max(start, p.scale_from - 1))
            return initial * (1 + p.partner_user_growth) ** early * (1 + p.partner_growth_after_scale) ** late
        users_each = [partner_users(s, u) for s, u in live]
        pusers = sum(users_each)
        if p.strategy_launch and m >= p.strategy_launch:
            strat = strat * (1 - p.strategy_churn) + pusers * p.strategy_adopt_partner + subs * p.strategy_adopt_retail
        retail_arpu = p.retail_net_scale if (p.retail_net_scale and m >= p.scale_from) else p.retail_net
        rev = {
            "retail": subs * retail_arpu,
            "desk": seats * p.seat_net,
            "partners": sum(partner_fee(u, p.partner_tiers) for u in users_each),
            "strategies": strat * p.strategy_net,
        }
        hired = sum(sal for start, sal in p.hires if m >= start)
        answers = (mau * p.answers_free_mau + subs * p.answers_retail + seats * p.answers_seat
                   + pusers * p.answers_partner_user)
        gross_subs = (rev["retail"] + rev["desk"] + rev["strategies"]) * 1.18
        cost = {
            "salaries": (p.founder_salary + hired) * (1 + p.overhead),
            "infrastructure": at(p.infra_fixed, m) + answers * p.cost_per_answer,
            "data_and_compliance": at(p.data_licence, m) + sum(v for s, v in p.compliance_once if s == m)
                                   + (p.compliance_monthly if m >= 6 else 0),
            "growth": at(p.marketing, m) + rev["desk"] * p.commission,
            "other": p.tools_misc + gross_subs * p.payment_fee,
        }
        cash += sum(rev.values()) - sum(cost.values())
        sellers = sum(1 for start, _ in p.seller_starts if m >= start)
        out.append(Month(m, mau, subs, teams, seats, len(live), pusers, strat, new_teams, sellers, rev, cost, cash))
    return out


def unit_economics(p: Plan, rows, m=15):
    """Blended gross margin at month m, incremental Desk seat GM, and Desk CAC payback."""
    d = unit_economics_detail(p, rows, m)
    return d["gm"], d["inc_desk_gm"], d["cac"], d["pay_rev"], d["pay_gm"]


def unit_economics_detail(p: Plan, rows, m=15):
    """Attributed plus fully loaded Desk CAC, payback, and incremental vs blended LTV/CAC."""
    r = rows[m - 1]
    cogs = r.cost["infrastructure"] + (r.cost["other"] - p.tools_misc) + at(p.data_licence, m)
    gm = 1 - cogs / r.mrr if r.mrr else 0
    # Incremental software gross margin per Desk seat (excluding fixed amortized data licence)
    seat_var_cost = p.answers_seat * p.cost_per_answer + (p.seat_net * 1.18 * p.payment_fee)
    inc_desk_gm = 1 - seat_var_cost / p.seat_net
    # Attributed Desk CAC (65% of seller payroll + Desk commissions); plus 100% seller and 50% founder views.
    sm = sum((x.sellers * p.seller_cost * (1 + p.overhead) * 0.65) + x.rev["desk"] * p.commission for x in rows[:m])
    sm_full_seller = sum((x.sellers * p.seller_cost * (1 + p.overhead)) + x.rev["desk"] * p.commission for x in rows[:m])
    sm_fully_loaded = sum(
        (x.sellers * p.seller_cost * (1 + p.overhead))
        + (0.5 * p.founder_salary * (1 + p.overhead) if x.m >= p.founder_teams_from else 0)
        + x.rev["desk"] * p.commission
        for x in rows[:m]
    )
    won = sum(x.new_teams for x in rows[:m])
    cac = sm / won if won else 0
    cac_full_seller = sm_full_seller / won if won else 0
    cac_fully_loaded = sm_fully_loaded / won if won else 0
    team_monthly = p.seats_per_team * p.seat_net
    ltv_inc = (team_monthly * inc_desk_gm) / max(p.team_churn, 0.0001)
    ltv_blended = (team_monthly * max(gm, 0.0001)) / max(p.team_churn, 0.0001)
    return {
        "gm": gm,
        "inc_desk_gm": inc_desk_gm,
        "cac": cac,
        "cac_full_seller": cac_full_seller,
        "cac_fully_loaded": cac_fully_loaded,
        "pay_rev": cac / team_monthly,
        "pay_gm": cac / (team_monthly * max(inc_desk_gm, 0.0001)),
        "pay_blended_gm": cac / (team_monthly * max(gm, 0.0001)),
        "pay_full_seller_rev": cac_full_seller / team_monthly,
        "pay_fully_loaded_rev": cac_fully_loaded / team_monthly,
        "ltv_cac_inc": ltv_inc / cac if cac else 0,
        "ltv_cac_blended": ltv_blended / cac if cac else 0,
    }


def runway(p: Plan, horizon=72):
    """Cash runway from close if the month-18 team and spend continue with no new funding.

    Revenue keeps compounding on the same drivers; no hires after the plan. Returns the month cash
    runs out (None if it never does within the horizon) and the first month revenue covers spend.
    """
    rows = run(p, months=horizon)
    out = next((r.m for r in rows if r.cash < 0), None)
    breakeven = next((r.m for r in rows if r.mrr >= r.spend), None)
    return out, breakeven, rows


def sensitivities():
    """What happens to the $500K plan when one assumption misses. Costs stay as planned in every row."""
    base = TARGET
    cases = (
        ("Plan as modelled", base),
        ("No paying partner", replace(base, partner_live=())),
        ("Sellers close 3 teams a month, not 4", replace(base, seller_starts=((3, 3.0), (9, 3.0)))),
        ("Sellers close 2 teams a month, not 4", replace(base, seller_starts=((3, 2.0), (9, 2.0)))),
        ("Teams average 2 seats, not 3", replace(base, seats_per_team=2.0)),
        ("Monthly team churn 4%, not 2%", replace(base, team_churn=0.04)),
        ("First Desk sales slip three months", replace(base, founder_teams_from=6, seller_starts=((6, 4.0), (12, 4.0)))),
        ("No partner, 3 teams a month, 2 seats", replace(base, partner_live=(), seats_per_team=2.0,
                                                         seller_starts=((3, 3.0), (9, 3.0)))),
    )
    out = []
    for label, p in cases:
        rows = run(p)
        cash_out, breakeven, long_rows = runway(p)
        low = min(long_rows, key=lambda r: r.cash)
        out.append({"case": label, "arr_m15_cr": round(rows[14].mrr * 12 / CR, 2), "arr_m18_cr": round(rows[17].mrr * 12 / CR, 2),
                    "teams_m15": round(rows[14].teams), "seats_m15": round(rows[14].seats), "cash_out_month": cash_out,
                    "breakeven_month": breakeven, "cash_low_cr": round(low.cash / CR, 2)})
    return out


def market():
    retail_tam = ACTIVE_NSE_CLIENTS * PLUS_ANNUAL
    pro_tam = (MFD_PROFESSIONALS + SEBI_FIRMS) * DESK_ANNUAL
    retail_sam = ACTIVE_TRADERS * PLUS_ANNUAL
    pro_sam = (SEBI_FIRMS + TOP_MFDS) * SAM_SEATS_PER_FIRM * DESK_ANNUAL
    return retail_tam, pro_tam, retail_sam, pro_sam


def key_figures():
    tam_r, tam_p, sam_r, sam_p = market()
    out = {"fx": FX}
    out["round_terms"] = {
        "target_raise_usd": TARGET.raise_usd,
        "first_close_usd": FIRST_CLOSE.raise_usd,
        "maximum_raise_usd": MAXIMUM.raise_usd,
        "post_money_cap_usd": POST_MONEY_CAP_USD,
    }
    out["pricing"] = {
        "desk_list_seat_month_inr": DESK_ANNUAL / 12,
        "desk_net_seat_month_inr": TARGET.seat_net,
        "partner_tiers_inr_per_user_month": [price for _, price in FIRST_CLOSE.partner_tiers],
        "strategy_net_month_inr": SCENARIO.strategy_net,
        "strategy_launch_month": SCENARIO.strategy_launch,
    }

    def arr(rows, m):
        return {k: round(v * 12 / CR, 2) for k, v in rows[m - 1].rev.items()} | {"total": round(rows[m - 1].mrr * 12 / CR, 2)}

    for p in CASES:
        rows = run(p)
        r15 = rows[14]
        ue = unit_economics_detail(p, rows)
        gm, inc_desk_gm, cac, pay_rev, pay_gm = ue["gm"], ue["inc_desk_gm"], ue["cac"], ue["pay_rev"], ue["pay_gm"]
        cash_out, breakeven, long_rows = runway(p)
        low = min(long_rows, key=lambda r: r.cash)
        uof_rows = run(p, months=p.uof_months)
        cat = {k: sum(r.cost[k] for r in uof_rows) for k in uof_rows[0].cost}
        uses = {"team": cat["salaries"],
                "compliance_infra": cat["infrastructure"] + cat["data_and_compliance"],
                "growth_founder": cat["growth"] + cat["other"]}
        uses = {k: round(v / FX / 5e3) * 5 for k, v in uses.items()}
        uses["reserve_runway"] = round(p.raise_usd / 1e3) - sum(uses.values())
        spend18 = sum(r.spend for r in rows)
        rev18 = sum(r.mrr for r in rows)
        out[p.name] = {
            "raise_usd_k": round(p.raise_usd / 1e3),
            "mrr_lakh": round(r15.mrr / LAKH, 1), "arr_cr": round(r15.mrr * 12 / CR, 2),
            "arr_usd_k": round(r15.mrr * 12 / FX / 1e3),
            "teams": round(r15.teams), "seats": round(r15.seats), "teams_m6": round(rows[5].teams),
            "teams_m12": round(rows[11].teams), "retail_subs": round(r15.retail_subs), "mau": round(r15.mau),
            "arr_m12_cr": round(rows[11].mrr * 12 / CR, 2), "arr_m18_cr": round(rows[17].mrr * 12 / CR, 2),
            "teams_m18": round(rows[17].teams), "partners_m12": rows[11].partners,
            "partners": r15.partners, "rev_lakh": {k: round(v / LAKH, 2) for k, v in r15.rev.items()},
            "net_burn_m15_lakh": round((r15.spend - r15.mrr) / LAKH, 1),
            "spend_m1_18_cr": round(spend18 / CR, 2), "spend_m1_18_usd_k": round(spend18 / FX / 1e3),
            "revenue_m1_18_cr": round(rev18 / CR, 2),
            "cash_m18_cr": round(rows[17].cash / CR, 2), "cash_m18_usd_k": round(rows[17].cash / FX / 1e3),
            "cash_out_month": cash_out, "breakeven_month": breakeven,
            "gross_margin_pct": round(gm * 100), "incremental_desk_gm_pct": round(inc_desk_gm * 100),
            "desk_cac_lakh": round(cac / LAKH, 2),
            "desk_cac_full_seller_lakh": round(ue["cac_full_seller"] / LAKH, 2),
            "desk_cac_fully_loaded_lakh": round(ue["cac_fully_loaded"] / LAKH, 2),
            "desk_payback_months_revenue": round(pay_rev, 1), "desk_payback_months_gm": round(pay_gm, 1),
            "desk_payback_months_blended_gm": round(ue["pay_blended_gm"], 1),
            "desk_payback_full_seller_rev": round(ue["pay_full_seller_rev"], 1),
            "desk_payback_fully_loaded_rev": round(ue["pay_fully_loaded_rev"], 1),
            "ltv_cac_incremental": round(ue["ltv_cac_inc"], 1),
            "ltv_cac_blended": round(ue["ltv_cac_blended"], 1),
            "spend_by_category_usd_k": {k: round(sum(r.cost[k] for r in rows) / FX / 1e3) for k in rows[0].cost},
            "cash_low_cr": round(low.cash / CR, 2), "cash_low_month": low.m,
            "use_of_funds_usd_k": uses, "uof_months": p.uof_months,
            "teams_m3": round(rows[2].teams), "arr_m24_cr": round(uof_rows[-1].mrr * 12 / CR, 2) if p.uof_months >= 24 else None,
            "teams_m24": round(uof_rows[-1].teams) if p.uof_months >= 24 else None,
            "headcount_m18": 1 + sum(1 for start, _ in p.hires if start <= 18),
            "headcount_m24": 1 + sum(1 for start, _ in p.hires if start <= 24),
        }
    out["sensitivity"] = sensitivities()
    sc = run(SCENARIO)
    y5_gm, _, _, _, _ = unit_economics(SCENARIO, sc, 60)
    out["scenario_additional_capital_floor_cr"] = round(max(0, -min(r.cash for r in sc)) / CR, 2)
    labels = (("M15", 15), ("Y2", 24), ("Y3", 36), ("Y4", 48), ("Y5", 60))
    out["scenario_arr_cr"] = {k: arr(sc, m)["total"] for k, m in labels}
    out["scenario_by_engine_cr"] = {k: arr(sc, m) for k, m in labels}
    out["scenario_drivers"] = {k: {"sellers": sc[m - 1].sellers, "mau": round(sc[m - 1].mau), "seats": round(sc[m - 1].seats),
                                   "partners": sc[m - 1].partners, "partner_users": round(sc[m - 1].partner_users),
                                   "strategy_subs": round(sc[m - 1].strategy_subs), "retail_subs": round(sc[m - 1].retail_subs),
                                   "arr_cr": round(sc[m - 1].mrr * 12 / CR, 2)} for k, m in labels}
    y5 = out["scenario_by_engine_cr"]["Y5"]
    out["scenario_y5_usd_m"] = round(y5["total"] * CR / FX / 1e6, 1)
    out["scenario_y5_core_cr"] = round(y5["retail"] + y5["desk"], 1)
    out["scenario_y5_conditional_cr"] = round(y5["partners"] + y5["strategies"], 1)
    out["scenario_y5_gross_margin_pct"] = round(y5_gm * 100)
    out["market"] = {
        "tam_cr": round((tam_r + tam_p) / CR), "tam_usd_b": round((tam_r + tam_p) / FX / 1e9, 1),
        "tam_retail_cr": round(tam_r / CR), "tam_pro_cr": round(tam_p / CR),
        "sam_cr": round((sam_r + sam_p) / CR), "sam_usd_m": round((sam_r + sam_p) / FX / 1e6),
        "sam_retail_cr": round(sam_r / CR), "sam_pro_cr": round(sam_p / CR),
        "sebi_firms": SEBI_FIRMS, "top_mfds": TOP_MFDS,
        "initial_professional_seats": (SEBI_FIRMS + TOP_MFDS) * SAM_SEATS_PER_FIRM,
        "y5_initial_professional_seat_share_pct": round(sc[59].seats / ((SEBI_FIRMS + TOP_MFDS) * SAM_SEATS_PER_FIRM) * 100, 1),
        "som_share_pct": round(out["scenario_arr_cr"]["Y5"] / ((sam_r + sam_p) / CR) * 100, 1),
    }
    return out


def print_summary():
    k = key_figures()
    print(f"FX Rs {k['fx']}/USD")
    for name in ("first_close", "target", "maximum", "seed_track_b"):
        c = k[name]
        print(f"{name.upper():12s} ${c['raise_usd_k']}K | M15 MRR Rs {c['mrr_lakh']} L (ARR Rs {c['arr_cr']} Cr, ${c['arr_usd_k']}K) | "
              f"teams M6/M12/M15 {c['teams_m6']}/{c['teams_m12']}/{c['teams']} ({c['seats']} seats) | partners {c['partners']} | "
              f"M15 net burn Rs {c['net_burn_m15_lakh']} L/mo | spend M1-18 Rs {c['spend_m1_18_cr']} Cr (${c['spend_m1_18_usd_k']}K) | "
              f"cash M18 Rs {c['cash_m18_cr']} Cr | cash-out month {c['cash_out_month']} | breakeven month {c['breakeven_month']} | low Rs {c['cash_low_cr']} Cr at M{c['cash_low_month']}")
        print("             use of funds $K:", c["use_of_funds_usd_k"])
        print("             M15 revenue (Rs L/mo):", c["rev_lakh"], "| spend by category $K:", c["spend_by_category_usd_k"])
        print(f"             GM {c['gross_margin_pct']}% (inc Desk GM {c['incremental_desk_gm_pct']}%) | Desk CAC Rs {c['desk_cac_lakh']} L | payback {c['desk_payback_months_revenue']} mo revenue / {c['desk_payback_months_gm']} mo inc GM")
    print("SCENARIO ARR (Rs Cr):", k["scenario_arr_cr"], f"Y5 ${k['scenario_y5_usd_m']}M; core {k['scenario_y5_core_cr']} + conditional {k['scenario_y5_conditional_cr']}; Y5 GM {k['scenario_y5_gross_margin_pct']}%")
    for y, v in k["scenario_drivers"].items():
        print("  ", y, v)
    print("Market:", k["market"])
    print("Sensitivity on the $500K plan:")
    for r in k["sensitivity"]:
        print("  ", r)


def write_xlsx(path=None):
    """Refresh the existing value-snapshot workbook using Artifact Tool.

    The Python schedules remain authoritative. This preserves the supplied
    workbook's intentionally separate cases rather than changing its design.
    """
    import subprocess
    from pathlib import Path
    root = Path(__file__).resolve().parents[2]
    build = root / ".tmp/investor-materials-20261020"
    build.mkdir(parents=True, exist_ok=True)
    payload = {"Read me": [[text] for text in [
        "Anvest operating model, 8 Dec 2026. Value snapshot: edit Python inputs and regenerate; workbook cells do not recalculate the model.",
        "First close $400K; target $500K; maximum $750K. Planning assumptions, not measured conversion or contracted revenue. Planning FX Rs 93/USD.",
        "Round cases extend to month 72. On fixed planned spend, $500K cash lasts to month 36 (18-month Institutional Seed milestone plan); reaching monthly BE at M44 needs ~₹20 L (~$22K) more, or the $750K case (M41 BE without cash-out).",
        "The separate scale scenario assumes an Institutional Seed/Series A near M18, approvals and contracts. Its cash balance excludes unpriced financing.",
        "All added sellers, product/eng hires, infra, data licence and post-seed growth marketing are fully expensed in the scenario.",
        "Years 3-5 expand retail Plus/Pro via organic/creator distribution, Desk into MFDs/family offices, and B2B2C broker partners + baskets.",
    ]]}
    payload["Assumptions"] = [["Input", "First close $400K", "Target $500K", "Maximum $750K", "Seed Track B $1.5M", "Scenario"]]
    for name in Plan.__dataclass_fields__:
        payload["Assumptions"].append([name] + [str(getattr(p, name)) for p in (FIRST_CLOSE, TARGET, MAXIMUM, SEED_TRACK_B, SCENARIO)])
    hdr = ["Month", "MAU", "Retail subscribers", "Desk teams", "Desk seats", "Partners live", "Partner users",
           "Strategy subscribers", "Retail rev", "Desk rev", "Partner rev", "Strategy rev", "MRR",
           "Salaries", "Infrastructure", "Data & compliance", "Growth", "Other", "Total spend", "Cash"]
    for title, rows in [("First close $400K", run(FIRST_CLOSE,72)), ("Target $500K",run(TARGET,72)),
                        ("Maximum $750K",run(MAXIMUM,72)), ("Seed Track B $1.5M",run(SEED_TRACK_B,72)), ("Scenario",run(SCENARIO))]:
        payload[title] = [hdr] + [[r.m,round(r.mau),round(r.retail_subs),round(r.teams,1),round(r.seats),r.partners,
            round(r.partner_users),round(r.strategy_subs),*(round(r.rev[k]) for k in ("retail","desk","partners","strategies")),round(r.mrr),
            *(round(r.cost[k]) for k in ("salaries","infrastructure","data_and_compliance","growth","other")),round(r.spend),round(r.cash)] for r in rows]
    data = build / "workbook_payload.json"
    data.write_text(json.dumps(payload))
    output = Path(path).resolve() if path else Path(__file__).with_name("Anvest_Operating_Model.xlsx")
    from openpyxl import load_workbook
    if output.exists():
        wb_rename = load_workbook(output)
        changed = False
        if "Maximum $700K" in wb_rename.sheetnames and "Maximum $750K" not in wb_rename.sheetnames:
            wb_rename["Maximum $700K"].title = "Maximum $750K"
            changed = True
        if "Seed Track B $1.5M" not in wb_rename.sheetnames and "Maximum $750K" in wb_rename.sheetnames:
            ws_sb = wb_rename.copy_worksheet(wb_rename["Maximum $750K"])
            ws_sb.title = "Seed Track B $1.5M"
            changed = True
        if changed:
            wb_rename.save(output)
        wb_rename.close()
    subprocess.run(["/Users/harsh/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node",
        str(root / "strategy/Source/update_workbook.mjs"),str(data),str(output)],check=True)
    from openpyxl import load_workbook
    wb = load_workbook(output)
    ws_readme = wb["Read me"]
    if ws_readme.max_row > 6:
        ws_readme.delete_rows(7, ws_readme.max_row - 6)
    k = key_figures()
    kt, ks, km, kr = k["target"], k["seed_track_b"], k["market"], k["round_terms"]
    ku = kt["use_of_funds_usd_k"]
    pct_u = lambda val: round(val / kt["raise_usd_k"] * 100)
    summary_rows = [
        [],
        ["Key Summary (Target $500K derived from M1–18 spend)", "Value", "Notes"],
        ["Planning FX", f"₹{k['fx']:g}/$", "Spot USD/INR on 8 Dec 2026 (~92.69)"],
        ["Headline Ask / Post-Money Cap", f"${kt['raise_usd_k']}K Pre-Seed / ${kr['post_money_cap_usd'] / 1e6:g}M", "First close $400K / room $750K; Track B $1.5M Seed in separate sheet"],
        [f"UoF: Team ({pct_u(ku['team'])}%)", f"${ku['team']}K", "Derived M1–18 salaries ($231K modeled): Founder + Growth, Data, Quant & M9 Seller"],
        [f"UoF: Licensing, SEBI & Cloud ({pct_u(ku['compliance_infra'])}%)", f"${ku['compliance_infra']}K", "Derived M1–18 infra + data & SEBI compliance ($85K modeled)"],
        [f"UoF: Launch, GTM & Misc ({pct_u(ku['growth_founder'])}%)", f"${ku['growth_founder']}K", "Derived M1–18 marketing, commissions & payment/tools fees ($70K modeled)"],
        [f"UoF: M19–M36 Runway Buffer ({pct_u(ku['reserve_runway'])}%)", f"${ku['reserve_runway']}K", "Post-M18 buffer giving 36-month cash horizon on fixed spend"],
        ["Desk Net MRR / Team", "₹6,735", "3 seats/team x ₹2,245 net/seat after GST & launch discounts"],
        ["Gross Margin (Inc. Desk / M15 / Y5)", f"{kt['incremental_desk_gm_pct']}% / {kt['gross_margin_pct']}% / {k['scenario_y5_gross_margin_pct']}%", "87% incremental software GM; M15 36% includes fixed exchange data licence"],
        ["Desk CAC (65% seller / 100% / +50% founder)", f"₹{kt['desk_cac_lakh']:.2f} L / ₹{kt['desk_cac_full_seller_lakh']:.2f} L / ₹{kt['desk_cac_fully_loaded_lakh']:.2f} L", f"Payback: {kt['desk_payback_months_revenue']}/{kt['desk_payback_full_seller_rev']}/{kt['desk_payback_fully_loaded_rev']} mo rev; {kt['desk_payback_months_gm']} mo inc GM; {kt['desk_payback_months_blended_gm']} mo blended GM"],
        ["LTV / CAC (Inc. 87% GM / M15 Blended 36% GM)", f"{kt['ltv_cac_incremental']}x / {kt['ltv_cac_blended']}x", "At 2% monthly team churn on 65%-attributed Desk CAC"],
        ["TAM / SAM (List Prices)", f"${km['tam_usd_b']}B / ${km['sam_usd_m']}M", f"₹{km['tam_cr']:,} Cr TAM / ₹{km['sam_cr']:,} Cr SAM"],
        ["M15 Target ARR / Cash Horizon", f"₹{round(kt['arr_cr'] * 100)} L / {kt['teams']} teams", f"{kt['seats']} seats, {kt['partners']} partners; cash lasts to M{kt['cash_out_month']} (M{kt['breakeven_month']} BE needs ~₹20 L more, or $750K)"],
        ["M18 Institutional Seed Target", f"₹{kt['arr_m18_cr']} Cr / {kt['teams_m18']} teams", "Institutional Seed readiness milestone"],
        ["Track B ($1.5M Seed Case)", f"M18 ₹{ks['arr_m18_cr']} Cr / M24 ₹{ks['arr_m24_cr']} Cr", f"{ks['teams_m18']} -> {ks['teams_m24']} Desk teams; M1–24 spend uses ${1500 - ks['use_of_funds_usd_k']['reserve_runway']}K, reserve ${ks['use_of_funds_usd_k']['reserve_runway']}K; BE M{ks['breakeven_month']} (no cash-out)"],
        ["Y5 Venture Scale Scenario", f"₹{k['scenario_arr_cr']['Y5']} Cr (${k['scenario_y5_usd_m']}M)", f"Core ₹{k['scenario_y5_core_cr']} Cr + Conditional ₹{k['scenario_y5_conditional_cr']} Cr"],
    ]
    for srow in summary_rows:
        ws_readme.append(srow)
    ws_readme.column_dimensions["A"].width = 36
    ws_readme.column_dimensions["B"].width = 28
    ws_readme.column_dimensions["C"].width = 62
    if "Sensitivity" in wb.sheetnames:
        del wb["Sensitivity"]
    ws = wb.create_sheet("Sensitivity")
    ws.append(["Case (Target $500K, costs as planned)", "ARR M15 (Rs Cr)", "ARR M18 (Rs Cr)", "Teams M15", "Seats M15", "Cash-out month", "Break-even month", "Cash low (Rs Cr)"])
    for r in sensitivities():
        ws.append([r["case"], r["arr_m15_cr"], r["arr_m18_cr"], r["teams_m15"], r["seats_m15"], r["cash_out_month"] or "none", r["breakeven_month"], r["cash_low_cr"]])
    ws.column_dimensions["A"].width = 44
    for col in "BCDEFGH":
        ws.column_dimensions[col].width = 16
    wb.save(output)


if __name__ == "__main__":
    if "--json" in sys.argv:
        print(json.dumps(key_figures(), indent=1))
    elif "--xlsx" in sys.argv:
        write_xlsx()
    else:
        print_summary()

"""Fill the one-pager from the operating model, render both documents to PDF and set their properties."""
import json
import subprocess
import sys
from pathlib import Path

import fitz

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(ROOT / "Financial_Models"))
from operating_model import key_figures  # noqa: E402

k = key_figures()
t, x, mk, rt, price = k["target"], k["maximum"], k["market"], k["round_terms"], k["pricing"]
u = t["use_of_funds_usd_k"]
mix = t["rev_lakh"]
total = sum(mix.values())
share = lambda v: round(v / (rt["target_raise_usd"] / 1000) * 100)

snap = json.loads((HERE / "product_metrics_snapshot_20261208.json").read_text())
us, cov, qd, ann = snap["users_and_usage"], snap["coverage"], snap["qdrant_corporate_announcements"], snap["announcements"]
act_pct = round(us["activated_external"] / us["external"] * 100)
res = us["workflows"]["research"]
rep_pct = round(res["external_repeat_users"] / res["external_users"] * 100)


def inr(cr):
    return f"₹{round(cr * 100)} L" if cr < 1 else f"₹{cr:.2f} Cr".replace(".00 Cr", " Cr")


tok = {
    "VERSION": "8 Dec 2026",
    "STOCKS_COUNT": f"{cov['dashboard_symbols']:,}",
    "SCREENER_UNIVERSE": f"{cov['screener_universe_mv']:,}",
    "MF_COUNT": f"{cov['mf_schemes_total']:,}",
    "BONDS_COUNT": f"{cov['bonds_total']:,}",
    "IPOS_COUNT": f"{cov['ipos_total']:,}",
    "REGISTERED_ACCTS": us["registered"],
    "EXTERNAL_ACCTS": us["external"],
    "ACTIVATED_EXTERNAL": us["activated_external"],
    "RETAINED_2W": us["retained_external_2plus_weeks"],
    "DISPOSABLE_EXCLUDED": us["disposable_excluded"],
    "ACTIVATION_PCT": act_pct,
    "RESEARCH_USERS": res["external_users"],
    "RESEARCH_ROWS": res["external_rows"],
    "REPEAT_PCT": f"{rep_pct}%",
    "REPEAT_USERS": res["external_repeat_users"],
    "T_TEAMS_M3": t["teams_m3"], "T_TEAMS_M12": t["teams_m12"], "T_ARR_M12": inr(t["arr_m12_cr"]),
    "PASSAGES_M": f"{qd['passages_exact'] / 1e6:.2f}M",
    "ANN_M": f"{ann['total_rows'] / 1e6:.2f}M",
    "T_CASHOUT": t["cash_out_month"],
    "T_BE": t["breakeven_month"],
    "TAM_USD_B": mk["tam_usd_b"], "SAM_USD_M": mk["sam_usd_m"], "SEBI_FIRMS": f"{mk['sebi_firms']:,}",
    "SAM_RETAIL_CR": f"{mk['sam_retail_cr']:,}", "SAM_PRO_CR": mk["sam_pro_cr"], "SAM_PRO_SEATS": f"{mk['initial_professional_seats']:,}",
    "T_ARR": inr(t["arr_cr"]), "T_ARR_M18": inr(t["arr_m18_cr"]), "T_TEAMS": t["teams"], "T_TEAMS_M18": t["teams_m18"], "T_SEATS": t["seats"], "X_ARR": inr(x["arr_cr"]),
    "Y5_ARR": inr(k["scenario_arr_cr"]["Y5"]), "Y5_USD_M": k["scenario_y5_usd_m"],
    "FX": f"{k['fx']:g}", "U_TEAM": u["team"], "U_COMP": u["compliance_infra"], "U_GROW": u["growth_founder"], "U_RES": u["reserve_runway"],
    "U_TEAM_SHARE": share(u["team"]), "U_COMP_SHARE": share(u["compliance_infra"]), "U_GROW_SHARE": share(u["growth_founder"]), "U_RES_SHARE": share(u["reserve_runway"]),
    "ROUND_TARGET_K": rt["target_raise_usd"] // 1000, "ROUND_FIRST_K": rt["first_close_usd"] // 1000, "ROUND_MAX_K": rt["maximum_raise_usd"] // 1000,
    "ROUND_CAP_M": f"{rt['post_money_cap_usd'] / 1e6:g}", "DESK_LIST": f"{int(price['desk_list_seat_month_inr']):,}",
    "DESK_SHARE": round(mix["desk"] / total * 100), "PARTNER_SHARE": round(mix["partners"] / total * 100), "RETAIL_SHARE": round(mix["retail"] / total * 100),
}
html = (HERE / "onepager.html").read_text()
for a, b in tok.items():
    html = html.replace(f"%%{a}%%", str(b))
assert "%%" not in html, "unfilled token"
build = HERE / "deck"
filled = build / "onepager_filled.html"
filled.write_text(html)

jobs = [(filled, ROOT / "Investor_Materials/Anvest_OnePager.pdf", "Anvest Pre-Seed Overview, December 2026"),
        (HERE / "provenance.html", ROOT / "Investor_Materials/Anvest_Data_Provenance_Memo.pdf", "Anvest data provenance, AI architecture and methodology")]
for src, out, title in jobs:
    subprocess.run(["node", str(HERE / "render_pdf.mjs"), str(src), str(out)], check=True)
    d = fitz.open(out)
    d.set_metadata({"title": title, "author": "Harsh Bhardwaj", "subject": "", "keywords": "", "creator": "", "producer": d.metadata.get("producer", "")})
    d.save(str(out) + ".part", garbage=3, deflate=True)
    d.close()
    Path(str(out) + ".part").replace(out)
    print(out.name, fitz.open(out).page_count, "pages")

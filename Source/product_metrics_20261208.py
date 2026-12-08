"""Dated read-only snapshot for the December 2026 investor materials.

Aggregates only: no email, user id, question text or filing content leaves the database,
and the snapshot written next to this file never contains the internal-account list.
Queries live M1 production Postgres over SSH in a read-only transaction plus M1 Qdrant.

    ANVEST_INTERNAL_EMAILS="a@example.com,b@example.com" /opt/homebrew/bin/python3 product_metrics_20261208.py
"""
import json
import os
import re
import shlex
import subprocess
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

HERE = Path(__file__).parent
IST = timezone(timedelta(hours=5, minutes=30))
STAMP = datetime.now(IST).strftime("%Y%m%d")
M1_HOST = os.environ.get("ANVEST_M1_HOST", "anvest-m1")
PSQL_BIN = "/opt/homebrew/bin/psql"
DB = "anvest_import_20261013"


def m1_ssh(command):
    return subprocess.check_output(
        ["ssh", "-o", "ConnectTimeout=10", M1_HOST, command],
        text=True,
    )


def sql_json(sql):
    pgopts = shlex.quote("-c default_transaction_read_only=on -c statement_timeout=60000")
    out = m1_ssh(f"PGOPTIONS={pgopts} {PSQL_BIN} -U postgres -d {DB} -X -Atc {shlex.quote(sql)}")
    return json.loads(out)


DISPOSABLE_EMAIL_DOMAINS = ("mail.tm", "maxxspace.com")


def disposable_clause():
    listed = ",".join("'" + d + "'" for d in DISPOSABLE_EMAIL_DOMAINS)
    return f"lower(split_part(email, '@', 2)) = any(array[{listed}]::text[])"


def internal_clause():
    raw = [e.strip().lower() for e in os.environ.get("ANVEST_INTERNAL_EMAILS", "").split(",") if e.strip()]
    for e in raw:
        if not re.fullmatch(r"[a-z0-9._+\-]+@[a-z0-9.\-]+", e):
            raise SystemExit(f"not an email address: {e!r}")
    listed = "array[" + ",".join("'" + e + "'" for e in raw) + "]::text[]" if raw else "array[]::text[]"
    return (f"(lower(email) = any({listed}) or email ilike '%@anvest.in' "
            "or email ~* '(e2e|playwright|\\+test|@example\\.)')")


def users_sql():
    internal = internal_clause()
    disposable = disposable_clause()
    return f"""
with all_u as (select id, {internal} as internal, {disposable} as disposable, auth_provider, email_verified, created_at from users),
u as (select * from all_u where not disposable),
act as (
  select user_id, created_at as ts, 'research' as w from research_copilot_logs
  union all select s.user_id, b.created_at at time zone 'UTC', 'backtest' from backtests b join strategies s on s.id = b.strategy_id
  union all select user_id, created_at, 'saved_screen' from screener_queries
  union all select user_id, created_at, 'paper_order' from paper_trading_orders
  union all select user_id, created_at, 'planning' from planning_scenarios
  union all select user_id, created_at, 'simulator' from scenario_simulation_runs
  union all select user_id, created_at, 'hypothesis' from hypotheses
),
per_user as (
  select user_id, min(ts) first_ts, max(ts) last_ts,
         count(distinct date_trunc('week', ts at time zone 'Asia/Kolkata')) weeks
  from act where user_id is not null group by 1
),
ext_research as (
  select l.user_id, l.created_at
  from research_copilot_logs l
  join u on u.id = l.user_id
  where not u.internal
)
select json_build_object(
  'as_of', now(),
  'registered', (select count(*) from u),
  'ids_ever_issued', (select last_value from users_id_seq),
  'ids_without_a_row_now', (select last_value from users_id_seq) - (select count(*) from u),
  'by_provider', (select json_object_agg(coalesce(auth_provider,'none'), n) from (select auth_provider, count(*) n from u group by 1) t),
  'email_verified', (select count(*) from u where email_verified),
  'internal', (select count(*) from u where internal),
  'external', (select count(*) from u where not internal),
  'disposable_excluded', (select count(*) from all_u where disposable),
  'created_by_ist_month', (select json_object_agg(m, n) from (select to_char(created_at at time zone 'Asia/Kolkata','YYYY-MM') m, count(*) n from u group by 1 order by 1) t),
  'activated_external', (select count(*) from per_user p join u on u.id = p.user_id where not u.internal),
  'retained_external_2plus_weeks', (select count(*) from per_user p join u on u.id = p.user_id where not u.internal and p.weeks >= 2),
  'activated_internal', (select count(*) from per_user p join u on u.id = p.user_id where u.internal),
  'external_with_no_workflow_row', (select count(*) from u where not internal and id not in (select user_id from per_user)),
  'workflows', (select json_object_agg(w, json_build_object(
      'rows', rows, 'users', users, 'external_rows', ext_rows, 'external_users', ext_users, 'external_repeat_users', ext_repeat)) from (
      select a.w, count(*) rows, count(distinct a.user_id) users,
             count(*) filter (where not u.internal) ext_rows,
             count(distinct a.user_id) filter (where not u.internal) ext_users,
             (select count(*) from (select a2.user_id from act a2 join u u2 on u2.id=a2.user_id where a2.w=a.w and not u2.internal group by 1 having count(*) >= 2) r) ext_repeat
      from act a join u on u.id = a.user_id group by a.w) t),
  'backtests', json_build_object('rows', (select count(*) from backtests),
      'statuses', (select json_object_agg(status, n) from (select status, count(*) n from backtests group by 1) t),
      'with_trades', (select count(*) from backtests where total_trades > 0),
      'zero_trades', (select count(*) from backtests where coalesce(total_trades,0) = 0),
      'no_strategy_owner', (select count(*) from backtests where strategy_id is null),
      'linked_to_a_hypothesis', (select count(*) from backtests where hypothesis_id is not null),
      'by_created_month', (select json_object_agg(m, n) from (select to_char(created_at,'YYYY-MM') m, count(*) n from backtests group by 1 order by 1) t)),
  'research_log_rows_with_response', (select count(*) from research_copilot_logs where response_json is not null)
);"""


def activity_sql():
    internal = internal_clause()
    disposable = disposable_clause()
    return f"""
with u as (select id, {internal} as internal, created_at from users where not ({disposable})),
act as (
  select user_id, created_at as ts, 'research' as w from research_copilot_logs
  union all select user_id, created_at, 'saved_screen' from screener_queries
  union all select user_id, created_at, 'paper_order' from paper_trading_orders
  union all select user_id, created_at, 'planning' from planning_scenarios
  union all select user_id, created_at, 'simulator' from scenario_simulation_runs
  union all select user_id, created_at, 'hypothesis' from hypotheses
),
ext as (select a.* from act a join u on u.id = a.user_id where not u.internal)
select json_build_object(
  'as_of', now(),
  'external_active_last_30d', (select count(distinct user_id) from ext where ts >= now() - interval '30 days'),
  'external_active_last_7d', (select count(distinct user_id) from ext where ts >= now() - interval '7 days'),
  'external_research_rows_last_30d', (select count(*) from ext where w = 'research' and ts >= now() - interval '30 days'),
  'external_research_users_last_30d', (select count(distinct user_id) from ext where w = 'research' and ts >= now() - interval '30 days'),
  'new_external_last_30d', (select count(*) from u where not internal and created_at >= now() - interval '30 days'),
  'external_research_rows_by_ist_month', (select json_object_agg(m, n) from (
      select to_char(ts at time zone 'Asia/Kolkata','YYYY-MM') m, count(*) n from ext where w = 'research' group by 1 order by 1) t),
  'external_research_users_by_ist_month', (select json_object_agg(m, n) from (
      select to_char(ts at time zone 'Asia/Kolkata','YYYY-MM') m, count(distinct user_id) n from ext where w = 'research' group by 1 order by 1) t)
);"""


COVERAGE_SQL = """
with s as (select distinct symbol from symbols where is_active),
     d as (select distinct symbol from stock_dashboard_cache),
     p as (select distinct symbol from stock_profiles where nullif(trim(short_summary), '') is not null)
select json_build_object(
  'as_of', now(),
  'active_symbols', (select count(*) from s),
  'dashboard_symbols', (select count(*) from d),
  'profile_symbols', (select count(*) from p),
  'dashboard_and_profile', (select count(*) from d join p using (symbol)),
  'screener_universe_mv', (select count(*) from screener_universe_mv),
  'mf_schemes_total', (select count(*) from mf_schemes),
  'mf_share_classes_total', (select count(*) from mf_share_classes),
  'bonds_total', (select count(*) from bond_instruments),
  'ipos_total', (select count(*) from ipo_issues)
);"""


ANNOUNCEMENTS_SQL = """
select json_build_object(
  'as_of', now(),
  'total_rows', (select count(*) from corporate_announcements),
  'by_announcement_date_ist', (select json_object_agg(m, n) from (
      select to_char(announcement_date at time zone 'Asia/Kolkata','YYYY-MM') m, count(*) n from corporate_announcements
      where announcement_date >= '2026-07-01 00:00:00+05:30' and announcement_date < '2026-12-01 00:00:00+05:30' group by 1 order by 1) t),
  'latest_announcement_ist', (select to_char(max(announcement_date) at time zone 'Asia/Kolkata','YYYY-MM-DD HH24:MI') from corporate_announcements)
);"""


FRESHNESS_SQL = """
select json_build_object(
  'as_of', now(),
  'latest_price_date', (select max(date) from ohlcv_daily where date <= current_date),
  'latest_q2fy27_results_filing', (select max(filing_date) from financials_quarterly where period_end_date = '2026-09-30'),
  'q2fy27_consolidated_or_standalone_rows', (select count(*) from financials_quarterly where period_end_date = '2026-09-30'),
  'q2fy27_distinct_symbols', (select count(distinct symbol_id) from financials_quarterly where period_end_date = '2026-09-30')
);"""


def weekly_growth_sql():
    internal = internal_clause()
    disposable = disposable_clause()
    return f"""
with weeks as (
  select generate_series('2026-09-28'::date, date_trunc('week', now() at time zone 'Asia/Kolkata')::date, '7 days'::interval)::date as wk
),
u as (select id, (created_at at time zone 'Asia/Kolkata')::date as d, {internal} as internal from users where not ({disposable})),
r as (select l.id, (l.created_at at time zone 'Asia/Kolkata')::date as d from research_copilot_logs l join u on u.id = l.user_id where not u.internal)
select json_agg(json_build_object(
  'week_start', to_char(w.wk, 'YYYY-MM-DD'),
  'label', case when w.wk = '2026-11-30'::date then '30 Nov–7 Dec' else to_char(w.wk, 'FMDD Mon') end,
  'cum_accounts', (select count(*) from u where d <= w.wk + 6),
  'cum_external', (select count(*) from u where not internal and d <= w.wk + 6),
  'new_accounts_wk', (select count(*) from u where d >= w.wk and d <= w.wk + 6),
  'cum_ext_queries', (select count(*) from r where d <= w.wk + 6),
  'wk_ext_queries', (select count(*) from r where d >= w.wk and d <= w.wk + 6)
) order by w.wk) from weeks w;"""


QDRANT_SH = r"""
Q=http://127.0.0.1:6333
curl -s -X POST $Q/collections/corporate_announcements/points/count -H 'content-type: application/json' -d '{"exact":true}'
echo
curl -s -X POST $Q/collections/corporate_announcements/facet -H 'content-type: application/json' \
  -d '{"key":"doc_id","limit":2000000,"exact":false}' | /opt/homebrew/bin/python3 -c 'import sys,json;h=json.load(sys.stdin)["result"]["hits"];print(len(h))'
curl -s -X POST $Q/collections/corporate_announcements/facet -H 'content-type: application/json' \
  -d '{"key":"ticker","limit":100000,"exact":false}' | /opt/homebrew/bin/python3 -c 'import sys,json;h=json.load(sys.stdin)["result"]["hits"];print(len(h))'
"""


def sitemap_pages():
    """Stock URLs in the public sitemap: the definition of a page."""
    total = 0
    for i in range(0, 20):
        try:
            with urllib.request.urlopen(f"https://anvest.in/sitemaps/stocks-{i}.xml", timeout=60) as r:
                total += len(re.findall(r"<loc>https://anvest\.in/stocks/", r.read().decode()))
        except Exception:
            break
    return total


def try_sql(sql):
    try:
        return sql_json(sql)
    except Exception as exc:
        return {"error": str(exc)[:300]}


if __name__ == "__main__":
    qdrant = m1_ssh(QDRANT_SH).strip().split("\n")
    result = {
        "host": "anvest-m1",
        "users_and_usage": try_sql(users_sql()),
        "activity": try_sql(activity_sql()),
        "coverage": try_sql(COVERAGE_SQL),
        "announcements": try_sql(ANNOUNCEMENTS_SQL),
        "freshness": try_sql(FRESHNESS_SQL),
        "weekly_growth": try_sql(weekly_growth_sql()),
        "public_pages_in_sitemap": sitemap_pages(),
        "qdrant_corporate_announcements": {
            "passages_exact": json.loads(qdrant[0])["result"]["count"],
            "distinct_doc_id": int(qdrant[1]),
            "distinct_ticker": int(qdrant[2]),
        },
    }
    out = HERE / f"product_metrics_snapshot_{STAMP}.json"
    out.write_text(json.dumps(result, indent=2) + "\n")
    print(out)
    print(json.dumps(result, indent=2))

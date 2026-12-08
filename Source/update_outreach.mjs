// Refresh researched inputs while preserving the six-tab tracker and live CRM fields.
// Run with bundled artifact-tool. This command never sends email or submits a form.
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {FileBlob, SpreadsheetFile} from '/Users/harsh/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const input=process.argv[2] || path.join(root,'Outreach/Anvest_Investor_Tracker.xlsx');
const output=process.argv[3] || input;
const previews=path.resolve(root,'../.tmp/outreach-20261208');
await fs.mkdir(previews,{recursive:true});
const contacts=JSON.parse(await fs.readFile(path.join(root,'Outreach/investor_contacts.json'),'utf8'));
const model=JSON.parse(execFileSync('/opt/homebrew/bin/python3',[path.join(root,'Financial_Models/operating_model.py'),'--json'],{encoding:'utf8'}));
const measured=JSON.parse(await fs.readFile(path.join(root,'Source/product_metrics_snapshot_20261208.json'),'utf8'));
const usage=measured.users_and_usage;
const w=await SpreadsheetFile.importXlsx(await FileBlob.load(input));
const navy='#203864', pale='#EAF0F8', green='#E2EFDA', yellow='#FFF2CC', gray='#F2F2F2';
const col=n=>{let a='';for(;n;n=Math.floor((n-1)/26))a=String.fromCharCode(65+(n-1)%26)+a;return a};
const date=s=>s ? new Date(s+'T00:00:00Z') : null;
const statuses=['Not started','Intro requested','Sent','Replied','Meeting','Diligence','Committed','Passed','Paused','Research needed','Do not contact'];
const old=w.worksheets.getItem('Investor Targets').getRange('A6:AC100').values;
const history=new Map();
for(const row of old){if(row[28])history.set(row[28],row);}
const oldActions=new Map(w.worksheets.getItem('DO THIS NEXT').getRange('A6:I100').values.filter(r=>r[0]).map(r=>[String(r[0]),[r[5],r[6],r[7]]]));
const oldTimeline=new Map(w.worksheets.getItem('Timeline').getRange('A6:F100').values.filter(r=>r[2]).map(r=>[r[2],[r[3],r[4],r[5]]]));
const roundBefore=w.worksheets.getItem('Round Model');
const priorCapital=history.size?roundBefore.getRange('B13:D14').values:null;
// Preserve original tracker fields as evidence; source workbook is also retained in Git.
// Rebuilding obsolete pre-revenue gates and unit-mislabeled round inputs is intentional.
function prep(name,last,rows,title,subtitle){
 const s=w.worksheets.getItem(name);
 const whole=s.getRange(`A1:${last}${Math.max(rows,100)}`);
 whole.unmerge();whole.clear({applyTo:'all'});whole.dataValidation=null;whole.conditionalFormats.clear();
 const r=s.getRange(`A1:${last}${rows}`);r.format.font={name:'Calibri',size:11,color:'#1F2937'};r.format.wrapText=true;r.format.verticalAlignment='top';r.format.rowHeightPx=68;
 s.mergeCells(`A1:${last}1`);s.getRange('A1').values=[[title]];
 s.getRange(`A1:${last}1`).format={fill:navy,font:{name:'Calibri',size:16,bold:true,color:'#FFFFFF'},rowHeightPx:38};
 s.mergeCells(`A2:${last}2`);s.getRange('A2').values=[[subtitle]];s.getRange(`A2:${last}2`).format.rowHeightPx=42;
 s.getRange(`A3:${last}4`).format.rowHeightPx=15;
 s.freezePanes.unfreeze();s.freezePanes.freezeRows(5);
 return s;
}
function header(s,last,labels){s.getRange(`A5:${last}5`).values=[labels];s.getRange(`A5:${last}5`).format={fill:navy,font:{bold:true,color:'#FFFFFF'},rowHeightPx:40};}
function widths(s,ws){ws.forEach((v,i)=>s.getRange(`${col(i+1)}1:${col(i+1)}100`).format.columnWidthPx=v);}
function write(s,rows){if(rows.length)s.getRange(`A6:${col(rows[0].length)}${rows.length+5}`).values=rows;}
function validate(s,range,list){s.getRange(range).dataValidation={allowBlank:true,list:{inCellDropDown:true,source:list}};}

const targets=contacts.targets;
const lastRow=targets.length+5;
let s=prep('Investor Targets','AC',lastRow,'ANVEST — VERIFIED CONTACTS & OUTREACH PIPELINE','Version 8 Dec 2026 | $500K target; $400K first close; room $750K | Source dates are recorded per row. Planned dates are proposed; nothing has been sent.');
header(s,'AC',['Wave','Name','Type','Published cheque / terms','Lead role','Fit assessment','Why this target','Constraint / verification note','Introduction path','Priority','Status','Owner','Next action','Planned action date','Notes','Contact person','Published email','Best route','Contact / form URL','Primary source URL','Checked on','Suggested personal opener','First sent','Last touch','Follow-ups sent','Reply / outcome','Intro owner','Next follow-up','Record ID']);
const rows=targets.map(t=>{
 const active=['1','2','3'].includes(t.wave), verified=!!t.source;
 const prior=history.get(t.id);
 const status=prior?.[10] || (active||['Network','Program'].includes(t.wave)?'Not started':t.wave==='Later'?'Paused':'Research needed');
 const oldPlanned=prior?.[13];
 const usePriorPlan=oldPlanned && new Date(oldPlanned).getTime()>=Date.parse('2026-12-01T00:00:00Z');
 const checked=t.verified_on || contacts.reviewed_on;
 const r=[t.wave,t.name,t.type,t.size,t.lead,active?'Current-round candidate':t.wave,t.fit,t.caveat,'No actual introducer recorded',active?'P'+t.wave:t.wave,status,prior?.[11]||'Harsh',prior?.[12]||t.action,usePriorPlan?oldPlanned:date(t.date),prior?.[14]||'',t.person,t.email,t.route,t.url,t.source,verified?date(checked):null,t.angle,prior?.[22]||null,prior?.[23]||null,prior?.[24]||0,prior?.[25]||'',prior?.[26]||'',null,t.id];
 return r;
});
write(s,rows);widths(s,[95,225,135,220,160,155,300,370,220,95,135,95,350,145,240,250,255,265,310,310,125,380,130,130,110,230,180,140,95]);
if(!history.size)s.tables.add(`A5:AC${lastRow}`,true,'InvestorContacts');
s.freezePanes.freezeColumns(2);
s.getRange(`N6:N${lastRow}`).setNumberFormat('dd-mmm-yyyy');s.getRange(`U6:U${lastRow}`).setNumberFormat('dd-mmm-yyyy');s.getRange(`W6:X${lastRow}`).setNumberFormat('dd-mmm-yyyy');s.getRange(`AB6:AB${lastRow}`).setNumberFormat('dd-mmm-yyyy');
validate(s,`K6:K${lastRow}`,statuses);
s.getRange(`Y6:Y${lastRow}`).dataValidation={rule:{type:'whole',operator:'between',formula1:0,formula2:2},errorAlert:{style:'stop',title:'Follow-up count',message:'Enter 0, 1 or 2. Pause after two unanswered follow-ups.'}};
for(let i=6;i<=lastRow;i++){
 const t=targets[i-6];
 s.getRange(`AB${i}`).formulas=[[`=IF(OR(K${i}="Passed",K${i}="Paused",K${i}="Committed",K${i}="Replied",K${i}="Meeting",K${i}="Diligence",K${i}="Do not contact",K${i}="Research needed",Z${i}<>"",Y${i}>=2,W${i}=""),"",IF(X${i}="",W${i},X${i})+7)`]];
 s.getRange(`A${i}:C${i}`).format.fill=t.wave==='1'?green:t.wave==='2'?yellow:t.wave==='3'?pale:gray;
 s.getRange(`A${i}:AC${i}`).format.rowHeightPx=100;
}
s.getRange(`K6:O${lastRow}`).format.font.color='#1D4ED8';s.getRange(`W6:AA${lastRow}`).format.font.color='#1D4ED8';

const actions=[
 ['1','10 Dec','Prepare Wave 1 personalized pitches (11 funds)','Eximius, All In, Titan, Inuka, Gemba, DeVC, AJVC, Together, PointOne, PeerCapital, Cedar Hill.','60 min','Not started',null,'One recipient/route per fund. No bulk BCC.','OUTREACH_PLAYBOOK.md'],
 ['2','10–12 Dec','Send Wave 1 pitches in two small batches','Attach updated Version 8 Dec 2026 Seed PDF; include live anvest.in link.','60 min','Not started',null,'Highlight 184 accounts (6x since Oct) and Dec 5–7 verification audits.','Investor Targets'],
 ['3','This week','Ask genuine mutual contacts for warm intros (Better, Prime, Operator Angels)','Record introducer name in AA; wait up to 48h before official route.','30 min','Not started',null,'Includes Pravin Jadhav, Vasanth Kamath, Jitendra Gupta, Amrish Rau, Razorpay founders, Deepak Shenoy.','INV72–INV77'],
 ['4','Before first call','Verify live production routes and record 3-minute walkthrough','Test anvest.in signed-out mobile screen and AI research answer before every call.','45 min','Not started',null,'Deploy market-ui@df8e0b9 and P6-intel :8002 cutover per shortcomings plan.','investor-readiness-shortcomings-plan-2026-12-08.md'],
 ['5','This week','Prepare legal & diligence packet','Cap table, signed founder IP assignment, employment notice timeline, counsel-confirmed CCD/CCPS or iSAFE.','1–2 hours','Not started',null,'Close P0 legal hygiene items before first term sheet.','Round Model'],
 ['6','16–20 Dec','Work Wave 2 fintech/AI specialists & global India funds','India Quotient, Zeropearl, Whiteboard, z21, First Cheque, Rainmatter, SenseAI, Better, 3one4, Flourish, QED, Quona, Arali, Kae, Multiply, Java, Riverwalk, Pravega.','45 min/day','Not started',null,'Save submission confirmations for every portal form.','Investor Targets'],
 ['7','23–30 Dec','Work Wave 3 after reviewing Wave 1–2 feedback','WaterBridge, Prime, Elevation, Z47, Surge, Grayscale, Antler Direct, Neon, FortyTwo, 100X, OTP, Huddle, Info Edge, Stellaris, Speciale.','45 min/day','Not started',null,'Refine messaging clarity based on real investor questions.','Investor Targets'],
 ['8','Parallel daily','Run 15–20 customer calls & launch checkout','Contact SEBI RAs/IAs for Desk pilots and turn on Plus/Pro self-serve checkout.','Daily sales block','Not started',null,'Turning pre-revenue into first paying users removes the top seed objection.','GTM_PLAN.md'],
 ['9','Within 24h of meeting','Send Data Provenance Memo & requested diligence answers','Share Anvest_Data_Provenance_Memo.pdf (8 Dec 2026) and data-room Excel on request.','15 min','Not started',null,'Never attach internal tracker or strategy notes.','Anvest_Outreach_Emails.md'],
 ['10','Day 7 after send','Follow up once in the same thread','Concise update with any new user/pilot milestone.','10 min/day','Not started',null,'Do not create duplicate portal submissions.','Investor Targets AB'],
 ['11','Day 14 after send','Send final useful follow-up, then pause','Maximum 2 follow-ups without a reply.','10 min/day','Not started',null,'Later updates only with substantive revenue or pilot progress.','Investor Targets Y / Z'],
 ['12','Jan 2027','Evaluate Spring/Summer 2027 accelerators separately','YC next batch and South Park Commons India (Winter 2027 deadline passed 2 Nov).','Founder decision','Not started',null,'Evaluate separately from direct $500K pre-seed close.','INV30 / INV69'],
 ['13','Weekly','Review funnel conversion and update Dec/Jan snapshots','Track replies, meetings, diligence and live cohort metrics.','30 min','Not started',null,'Keep send dates blank until messages actually go out.','Metrics Gate']
];
s=prep('DO THIS NEXT','I',actions.length+5,'ANVEST — DO THIS NEXT','Version 8 Dec 2026 | Start with Wave 1 pre-seed & AI/fintech leads in measured batches. This is a preparation and tracking workbook; nothing has been sent.');
for(const row of actions){const prior=oldActions.get(String(row[0]));if(prior){row[5]=prior[0];row[6]=prior[1];row[7]=prior[2]||row[7];}}
header(s,'I',['#','When','Do this','Why / what it unblocks','Effort','Status','Done date','Notes','Reference']);write(s,actions);widths(s,[55,150,360,420,140,135,140,420,300]);validate(s,`F6:F${actions.length+5}`,['Not started','In progress','Done','Blocked']);s.getRange(`G6:G${actions.length+5}`).setNumberFormat('dd-mmm-yyyy');

const metrics=[
 ['Contact provenance','Primary-source dates recorded by target (20 Oct–8 Dec 2026)','Suitable email or official pitch/social route','Source links in Investor Targets / Sources','Ready for researched routes','Publication verified; inbox deliverability and form submission are untested.'],
 ['Headline round','Proposed, not raised','$500K target; $400K first close; $750K room',500000,'Ready','$3.5M post-money cap proposed; exact instrument subject to counsel.'],
 ['Registered accounts','M1 production aggregate, 8 Dec 2026','Disclose scope; 6x growth since 20 Oct (31 -> 184)',usage.registered,'Scoped evidence',`${usage.internal} internal; ${usage.external} external under documented filter.`],
 ['Logged research queries','M1 production aggregate, 8 Dec 2026','External AI Q&A usage (68% repeat user rate)',usage.workflows.research.external_rows,'Scoped evidence',`${usage.workflows.research.external_users} external users; ${usage.workflows.research.external_repeat_users} repeat users.`],
 ['Saved backtest records','M1 production aggregate, 8 Dec 2026','Disclose scope; not all attempts recorded',usage.backtests.rows,'Scoped evidence','Includes unattributed/historical backtests; failed attempts not logged.'],
 ['Saved screens','M1 production aggregate, 8 Dec 2026','Disclose scope',usage.workflows.saved_screen.rows,'Scoped evidence','Includes saved queries only, not ephemeral screen executions.'],
 ['MRR / paid customers','Documented pre-revenue position','Launch checkout & convert first 10 Desk pilots',0,'Pre-revenue','Checkout not live yet; prioritized in P0 readiness plan.'],
 ['Extraction & parity audits','20 Oct (50 filings) + 5 Dec (30 cos) + 7 Dec (5,650 cache/MV)','Keep scope explicit alongside pending 50-Q AI benchmark','50/50 XBRL + 5,650 0-diff parity','Verified','Checks extraction & cross-surface parity; sealed AI benchmark due M6.'],
 ['Restore & DR drill','4 Dec 2026 timed raw-only restore & rebuild','Clears operational diligence flag','6.2 min restore / 0 indicator diffs','Verified','Isolated drill against encrypted USB age dump on M5 Pro.'],
 ['External accounts with workflow','8 Dec 2026; account filter + workflow-table union','At least one recorded workflow row',usage.activated_external,'Scoped evidence','105 of 182 external accounts (58%) completed a recorded workflow.'],
 ['External activity in 2+ weeks','8 Dec 2026; distinct IST calendar weeks','Repeat multi-week activity',usage.retained_external_2plus_weeks,'Scoped evidence','16 external accounts active in 2+ distinct IST weeks.'],
 ['External research use','8 Dec 2026; research log attribution','Queries / users / repeat users',`${usage.workflows.research.external_rows} / ${usage.workflows.research.external_users} / ${usage.workflows.research.external_repeat_users}`,'Scoped evidence','690 queries across 103 users; 70 repeat users (68%).'],
 ['Cohort retention / task success','Telemetry gap closed in P0 plan','Instrument attempt/fail + D7/D30 retention',null,'In P0 plan','Backtests log COMPLETED only; attempt logging tracked in shortcomings plan.'],
 ['Company / IP / cap table','Counsel review scheduled in P0 plan','Founder provides signed IP assignment & cap table',null,'P0 action','Prepare before Wave 1 calls / term sheet.'],
 ['Outreach started','No send actions authorized or performed','Log real sends and meetings',null,'Not started','Sending dates stay blank until user actually sends.']
];
s=prep('Metrics Gate','F',metrics.length+5,'ANVEST — EVIDENCE & READINESS','Version 8 Dec 2026 | Ready for outreach with honest disclosures. Evidence dates remain attached to each measure.');
header(s,'F',['Item','Evidence date / basis','What to communicate / measure','Verified value / current state','Readiness','Definition / limitation']);write(s,metrics);widths(s,[215,290,320,245,185,490]);
s.getRange('D7').setNumberFormat('"$"#,##0');s.getRange('D8:D12').setNumberFormat('#,##0');

s=prep('Round Model','F',39,'ANVEST — PROPOSED ROUND TERMS','Version 8 Dec 2026 | Proposed Pre-Seed target, not committed capital. USD and INR units are explicit. See operating_model.py for the full monthly plan.');
header(s,'F',['Input / calculation','Target','First close','Maximum','Unit','Basis / limitation']);
const round=[
 ['Raise',model.target.raise_usd_k*1000,model.first_close.raise_usd_k*1000,model.maximum.raise_usd_k*1000,'USD','Proposed Pre-Seed amounts; no investor commitment implied.'],
 ['Post-money cap',model.round_terms.post_money_cap_usd,model.round_terms.post_money_cap_usd,model.round_terms.post_money_cap_usd,'USD','Proposed financing cap from the operating model; exact instrument subject to counsel.'],
 ['Planning exchange rate',model.fx,model.fx,model.fx,'INR / USD','From Financial_Models/operating_model.py (FX Rs 93/USD).'],
 ['Raise at planning FX',null,null,null,'INR crore','USD raise × INR/USD ÷ 10,000,000.'],
 ['Simple raise / cap ratio',null,null,null,'%','Illustrative ratio only; not an actual cap-table dilution calculation.'],
 ['Instrument','Counsel to confirm','Counsel to confirm','Counsel to confirm','','CCD/CCPS/iSAFE referenced in materials; signed terms do not exist here.'],
 ['Founder commitment','Full-time on close','Full-time on close','Full-time on close','','Clean IP provenance declaration & notice timeline prepared for data room.'],
 ['Capital committed',null,null,null,'USD','Unknown: enter only signed/confirmed amounts; blank is not zero.'],
 ['Capital received',null,null,null,'USD','Unknown: enter only cleared funds; blank is not zero.'],
 ['','','','','',''],
 ['TARGET USE OF FUNDS','USD','Share of target','','','18-24 month Pre-Seed milestone allocation.'],
 ['Team',model.target.use_of_funds_usd_k.team*1000,null,'','','Core hires (Growth, Data, Quant) + founder compensation.'],
 ['Licensing, SEBI RA & Cloud',model.target.use_of_funds_usd_k.compliance_infra*1000,null,'','','NSE/BSE data licence, SEBI RA, counsel, AWS/GCP Mumbai serving.'],
 ['Commercial launch & GTM',model.target.use_of_funds_usd_k.growth_founder*1000,null,'','','Checkout activation, SEBI Desk acquisition & retail SEO/growth.'],
 ['Operating buffer',model.target.use_of_funds_usd_k.reserve_runway*1000,null,'','','Working capital buffer extending runway to 24+ months.'],
 ['Total',null,null,'','','Sum must equal target raise.'],
 ['Difference vs target',null,'','','USD','Zero means allocation equals target raise.'],
 ['','','','','',''],
 ['MODEL OUTPUTS','Target','First close','Maximum','Unit','Planning scenarios; not current revenue.'],
 ['Month-15 ARR',model.target.arr_cr*1e7,model.first_close.arr_cr*1e7,model.maximum.arr_cr*1e7,'INR / year','Rounded from monthly operating model; see primary model for exact values.'],
 ['Month-15 Desk teams',model.target.teams,model.first_close.teams,model.maximum.teams,'Teams','Planning output, not current contracts.'],
 ['Month-15 Desk seats',model.target.seats,model.first_close.seats,model.maximum.seats,'Seats','Teams average 3 seats on acquisition; expansion adds seats.'],
 ['Month-15 partners',model.target.partners,model.first_close.partners,model.maximum.partners,'Paid partners','Planning output; no pilot/contract claim.'],
 ['Break-even month',model.target.breakeven_month,model.first_close.breakeven_month,model.maximum.breakeven_month,'Month','First-close case runs out of cash before its break-even; target avoids cash-out under assumptions.'],
 ['Cash-out month',model.target.cash_out_month??'None in model',model.first_close.cash_out_month??'None in model',model.maximum.cash_out_month??'None in model','Month','No guaranteed runway. Target break-even depends on modeled sales, churn and cost.'],
 ['Target cash low point',model.target.cash_low_cr*1e7,'','','INR','₹0.51 Cr ≈ ₹51L; value below displayed in lakh with formula.'],
 ['Target cash low point (lakh)',null,'','','INR lakh','Links preceding input; no second independent amount.'],
 ['','','','','',''],
 ['Source','Financial_Models/operating_model.py','','','','Snapshot 20 Oct 2026. Use this source for all updated revenue/cost/runway assumptions.'],
 ['Proposed terms source','Outreach/Anvest_Outreach_Emails.md','','','','Target amounts and proposed cap. No founder ownership is assumed.'],
 ['Diligence note','Verified cap table required','','','','Never infer founder ownership as 1 minus raise/cap. ESOPs, existing holders and instrument mechanics matter.'],
 ['Model caution','Default-alive is conditional','','','','Month-42 break-even is the target bootstrap case; later scale assumes a separate Series A.'],
 ['Contact sizing','Fund cheque is not round total','','','','A smaller cheque can join a lead; a published range is not an investor offer.'],
 ['Do not send this tracker','Internal only','','','','Share seed PDF first; model goes to diligence on request.']
];
write(s,round);widths(s,[305,225,225,225,145,520]);
if(priorCapital)s.getRange('B13:D14').values=priorCapital;
for(const c of ['B','C','D']){s.getRange(`${c}9`).formulas=[[`=${c}6*${c}8/10000000`]];s.getRange(`${c}10`).formulas=[[`=${c}6/${c}7`]];s.getRange(`${c}6:${c}8`).format.font.color='#0000FF';s.getRange(`${c}10`).setNumberFormat('0.0%');s.getRange(`${c}9`).setNumberFormat('0.00');}
s.getRange('B6:D8').setNumberFormat('#,##0');s.getRange('B17:B20').setNumberFormat('"$"#,##0');
for(let r=17;r<=20;r++){s.getRange(`C${r}`).formulas=[[`=B${r}/$B$6`]];s.getRange(`C${r}`).setNumberFormat('0.0%');}
s.getRange('B21').formulas=[['=SUM(B17:B20)']];s.getRange('C21').formulas=[['=SUM(C17:C20)']];s.getRange('C21').setNumberFormat('0.0%');s.getRange('B21').setNumberFormat('"$"#,##0');s.getRange('B22').formulas=[['=B21-B6']];s.getRange('B22').setNumberFormat('#,##0.00;(#,##0.00);0.00');
// Low point is ₹0.51 crore = ₹5.1M = ₹51 lakh.
s.getRange('B32').formulas=[['=B31/100000']];s.getRange('B32').setNumberFormat('0.0');s.getRange('B25:D31').setNumberFormat('#,##0');
for(const r of [16,24])s.getRange(`A${r}:F${r}`).format={fill:navy,font:{bold:true,color:'#FFFFFF'}};

const timeline=[
 ['10–12 Dec','Wave 1','11 core pre-seed & AI/fintech funds (incl. Eximius, All In, Titan, Inuka, Gemba, DeVC, AJVC, Together, PointOne, PeerCapital, Cedar Hill)','Not started',null,'Personalize each email with Dec 8 figures; one route per fund.'],
 ['16–20 Dec','Wave 2','18 specialist fintech/AI funds & global India teams (incl. Flourish, QED, Quona, Arali, Kae, Rainmatter, Better, 3one4)','Not started',null,'Save confirmation receipts on portal forms.'],
 ['23–30 Dec','Wave 3','15 additional funds & accelerator tracks (WaterBridge, Prime, Elevation, Z47, Surge, Info Edge, Stellaris, Speciale, etc.)','Not started',null,'Refine messaging based on Wave 1–2 feedback.'],
 ['Jan 2027','Programs & Angels','Spring/Summer 2027 YC prep, South Park Commons India, plus warm intros to fintech operator angels (INV72–INV77)','Not started',null,'Pool smaller angel cheques into one clean syndicate/SPV.'],
 ['Day 7 / Day 14','Follow-ups','At most 2 unanswered follow-ups, in the existing thread','Not started',null,'Set actual sent date, last touch and count.'],
 ['Every working day','Customer & checkout','Ship checkout + run 15–20 SEBI RA/IA customer interviews','Not started',null,'First paying customers remove the top seed objection.'],
 ['Weekly','Pipeline review','Review meetings, objections, diligence, terms and next owners','Not started',null,'Keep customer evidence separate from investor pipeline.'],
 ['After real progress','Later / parked','Update later-stage funds and CVC arms (Blume, Sparrow, Bajaj Finserv Ventures) once revenue starts','Not started',null,'Share measured retention and paid ARR updates.']
];
s=prep('Timeline','F',timeline.length+5,'ANVEST — PRACTICAL OUTREACH SEQUENCE','Proposed start 10 Dec 2026 | Parallel customer/checkout execution and investor conversations. No messages have been sent.');
for(const row of timeline){const prior=oldTimeline.get(row[2]);if(prior){row[3]=prior[0];row[4]=prior[1];row[5]=prior[2]||row[5];}}
header(s,'F',['When','Track','Deliverable','Status','Done date','Notes']);write(s,timeline);widths(s,[160,165,500,145,140,530]);validate(s,'D6:D13',['Not started','In progress','Done','Blocked']);s.getRange('E6:E13').setNumberFormat('dd-mmm-yyyy');

const sources=targets.filter(t=>t.source).map(t=>[t.id,t.name,t.source,t.url,date(t.verified_on || contacts.reviewed_on),t.email||'No suitable public email verified',t.caveat]);
sources.push(['MODEL','Round / financial outputs','Financial_Models/operating_model.py','',date('2026-12-08'),'Internal source','Planning assumptions; rounded outputs. Proposed cap comes from the operating model.']);
sources.push(['METRICS','Production usage snapshot','Source/product_metrics_snapshot_20261208.json','',date('2026-12-08'),'Internal evidence','Read-only M1 production aggregates (184 registered, 105 activated, 690 external research rows).']);
sources.push(['AUDIT','Extraction & parity audits','Source/filing_check.json + Dec 5/7 receipts','',date('2026-12-07'),'Internal evidence','50/50 Q2 FY27 XBRL extraction, 30-company Dec 5 audit, 5,650-stock 0-diff parity.']);
s=prep('Sources','G',sources.length+5,'ANVEST — CONTACT SOURCES & LIMITS','Contact sources carry their individual verification dates. Metrics and filing evidence retain their own source dates. Publication verified; delivery and form submission are untested.');
header(s,'G',['Record','Target / evidence','Primary source','Contact route URL','Checked on','Email / evidence type','Scope / limitation']);write(s,sources);widths(s,[95,270,440,400,140,295,550]);s.getRange(`E6:E${sources.length+5}`).setNumberFormat('dd-mmm-yyyy');

// Recalculation checks exercise date changes, reply handling and follow-up cap, then restore blank actuals.
const crm=w.worksheets.getItem('Investor Targets');
const originalStatus=crm.getRange('K6').values;
const originalActuals=crm.getRange('W6:AA6').values;
crm.getRange('K6').values=[['Sent']];
crm.getRange('W6:AA6').values=[[date('2026-10-20'),null,0,'','']];w.recalculate();
const due=crm.getRange('AB6').values[0][0];
if(due!==46322)throw Error(`Follow-up date is incorrect: ${due}`);
await fs.writeFile(path.join(previews,'followup-check.json'),JSON.stringify({firstSent:'2026-10-20',expectedDue:'2026-10-27',computedDue:due}));
crm.getRange('Z6').values=[['Reply received']];w.recalculate();
if(crm.getRange('AB6').values[0][0]!=='')throw Error('Reply failed to stop follow-up');
crm.getRange('Z6').values=[['']];crm.getRange('K6').values=[['Replied']];w.recalculate();
if(crm.getRange('AB6').values[0][0]!=='')throw Error('Replied status failed to stop follow-up');
crm.getRange('K6').values=[['Sent']];
crm.getRange('Z6').values=[['']];crm.getRange('Y6').values=[[2]];w.recalculate();
if(crm.getRange('AB6').values[0][0]!=='')throw Error('Follow-up cap failed');
crm.getRange('W6:AA6').values=originalActuals;crm.getRange('K6').values=originalStatus;
w.recalculate();
const errors=await w.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!|#SPILL!|#CALC!',options:{useRegex:true,maxResults:100},maxChars:2000});
await fs.writeFile(path.join(previews,'formula-errors.ndjson'),errors.ndjson);
for(const [sheetName,range] of [['Investor Targets','A5:H10'],['Investor Targets','P5:V10'],['DO THIS NEXT','A5:F10'],['Metrics Gate','A5:F11'],['Round Model','A5:F13'],['Round Model','A16:F22'],['Timeline','A5:F10'],['Sources','A5:G9']]){
 const b=await w.render({sheetName,range,scale:1.2});await fs.writeFile(path.join(previews,`final-${sheetName.replaceAll(' ','_')}-${range.split(':')[0]}.png`),new Uint8Array(await b.arrayBuffer()));
}
await (await SpreadsheetFile.exportXlsx(w)).save(output);
console.log(JSON.stringify({output,targets:targets.length,publishedEmails:targets.filter(t=>t.email).length,firstThreeWaves:targets.filter(t=>['1','2','3'].includes(t.wave)).length,errors:errors.ndjson}));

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
const navy='#203864', pale='#EAF0F8', green='#E2EFDA', yellow='#FFF2CC', gray='#F2F2F2', trackB1='#DCE9F8', trackB2='#FDEFD2';
const col=n=>{let a='';for(;n;n=Math.floor((n-1)/26))a=String.fromCharCode(65+(n-1)%26)+a;return a};
const date=s=>s ? new Date(s+'T00:00:00Z') : null;
const statuses=['Not started','Intro requested','Sent','Replied','Meeting','Diligence','Committed','Passed','Paused','Research needed','Do not contact'];
const old=w.worksheets.getItem('Investor Targets').getRange('A6:AC130').values;
const history=new Map();
for(const row of old){if(row[28])history.set(row[28],row);}
const oldActions=new Map(w.worksheets.getItem('DO THIS NEXT').getRange('A6:I130').values.filter(r=>r[0]).map(r=>[String(r[0]),[r[5],r[6],r[7]]]));
const oldTimeline=new Map(w.worksheets.getItem('Timeline').getRange('A6:F130').values.filter(r=>r[2]).map(r=>[r[2],[r[3],r[4],r[5]]]));
const roundBefore=w.worksheets.getItem('Round Model');
const priorCapital=history.size?roundBefore.getRange('B13:D14').values:null;
// Preserve original tracker fields as evidence; source workbook is also retained in Git.
// Rebuilding obsolete pre-revenue gates and unit-mislabeled round inputs is intentional.
function prep(name,last,rows,title,subtitle){
 const s=w.worksheets.getItem(name);
 const whole=s.getRange(`A1:${last}${Math.max(rows,130)}`);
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
function widths(s,ws){ws.forEach((v,i)=>s.getRange(`${col(i+1)}1:${col(i+1)}130`).format.columnWidthPx=v);}
function write(s,rows){if(rows.length)s.getRange(`A6:${col(rows[0].length)}${rows.length+5}`).values=rows;}
function validate(s,range,list){s.getRange(range).dataValidation={allowBlank:true,list:{inCellDropDown:true,source:list}};}

const targets=contacts.targets;
const lastRow=targets.length+5;
let s=prep('Investor Targets','AC',lastRow,'ANVEST — VERIFIED CONTACTS & OUTREACH PIPELINE','8 Dec 2026 | Track A: $500K Pre-Seed ($3.5M cap); Track B: $1.5M Seed ($500K-$1.5M+ flexible) | Dec 9 rehearse -> Dec 10-15 India W1/Portals/W2 -> Jan 5-8 All Track B & W3. Nothing sent.');
header(s,'AC',['Wave','Name','Type','Published cheque / terms','Lead role','Fit assessment','Why this target','Constraint / verification note','Introduction path','Priority','Status','Owner','Next action','Planned action date','Notes','Contact person','Published email','Best route','Contact / form URL','Primary source URL','Checked on','Suggested personal opener','First sent','Last touch','Follow-ups sent','Reply / outcome','Intro owner','Next follow-up','Record ID']);
const activeWaves=['1','2','3','Track B - 1','Track B - 2'];
const rows=targets.map(t=>{
 const active=activeWaves.includes(t.wave), verified=!!t.source;
 const prior=history.get(t.id);
 const status=prior?.[10] || (active||['Network','Program'].includes(t.wave)?'Not started':t.wave==='Later'?'Paused':'Research needed');
 const unstarted=!prior || status==='Not started' || status==='Paused' || status==='Research needed';
 const oldPlanned=prior?.[13];
 const usePriorPlan=!unstarted && oldPlanned && new Date(oldPlanned).getTime()>=Date.parse('2026-12-01T00:00:00Z');
 const checked=t.verified_on || contacts.reviewed_on;
 const priority=t.wave==='1'?'P1':t.wave==='Track B - 1'?'P-B1':t.wave==='2'?'P2':t.wave==='Track B - 2'?'P-B2':t.wave==='3'?'P3':t.wave;
 const r=[t.wave,t.name,t.type,t.size,t.lead,active?'Current-round candidate':t.wave,t.fit,t.caveat,'No actual introducer recorded',priority,status,prior?.[11]||'Harsh',unstarted?t.action:(prior?.[12]||t.action),usePriorPlan?oldPlanned:date(t.date),prior?.[14]||'',t.person,t.email,t.route,t.url,t.source,verified?date(checked):null,t.angle,prior?.[22]||null,prior?.[23]||null,prior?.[24]||0,prior?.[25]||'',prior?.[26]||'',null,t.id];
 return r;
});
write(s,rows);widths(s,[105,235,140,225,165,165,300,370,220,95,135,95,350,145,240,250,255,265,310,310,125,380,130,130,110,230,180,140,95]);
if(!history.size)s.tables.add(`A5:AC${lastRow}`,true,'InvestorContacts');
s.freezePanes.freezeColumns(2);
s.getRange(`N6:N${lastRow}`).setNumberFormat('dd-mmm-yyyy');s.getRange(`U6:U${lastRow}`).setNumberFormat('dd-mmm-yyyy');s.getRange(`W6:X${lastRow}`).setNumberFormat('dd-mmm-yyyy');s.getRange(`AB6:AB${lastRow}`).setNumberFormat('dd-mmm-yyyy');
validate(s,`K6:K${lastRow}`,statuses);
s.getRange(`Y6:Y${lastRow}`).dataValidation={rule:{type:'whole',operator:'between',formula1:0,formula2:2},errorAlert:{style:'stop',title:'Follow-up count',message:'Enter 0, 1 or 2. Pause after two unanswered follow-ups.'}};
for(let i=6;i<=lastRow;i++){
 const t=targets[i-6];
 s.getRange(`AB${i}`).formulas=[[`=IF(OR(K${i}="Passed",K${i}="Paused",K${i}="Committed",K${i}="Replied",K${i}="Meeting",K${i}="Diligence",K${i}="Do not contact",K${i}="Research needed",Z${i}<>"",Y${i}>=2,W${i}=""),"",IF(X${i}="",W${i},X${i})+7)`]];
 s.getRange(`A${i}:C${i}`).format.fill=t.wave==='1'?green:t.wave==='Track B - 1'?trackB1:t.wave==='2'?yellow:t.wave==='Track B - 2'?trackB2:t.wave==='3'?pale:gray;
 s.getRange(`A${i}:AC${i}`).format.rowHeightPx=100;
}
s.getRange(`K6:O${lastRow}`).format.font.color='#1D4ED8';s.getRange(`W6:AA${lastRow}`).format.font.color='#1D4ED8';

const actions=[
 ['1','Wed 9 Dec','Freeze code, verify live demo & mint ungated DocSend links','Confirm market-ui@7c201b8/bf71084 live on Vercel, rehearse demo on current M1 image (P6-intel held for AI3-GATE), record 3-min Loom backup, and create per-target ungated DocSend links (/anvest-w1a, /anvest-w1b, per-fund Track B).','Evening block','Not started',null,'Zero email walls on DocSend; keep Anvest_PreSeed_Deck.pdf (Track A) and Anvest_Seed_TrackB_Deck.pdf (Track B) clean.','investor-readiness-shortcomings-plan-2026-12-08.md'],
 ['2','Wed 9 Dec onward','Send 25-30 SEBI RA/IA WhatsApp/LinkedIn DMs for Desk LOIs','Book 15-min live demos starting Fri Dec 11 and follow positive demos immediately with the non-binding Confirmed LOI email.','2 hrs/day','Not started',null,'Tier-0 copy sits in Anvest_Outreach_Emails.md today; upgrade only after real Confirmed replies land.','Anvest_Outreach_Emails.md'],
 ['3','Thu 10 Dec (9-10:30 AM IST)','Launch Wave 1A Calibration (5 funds) + line up Jan Track B introducers','Wave 1A: Eximius, Inuka, PointOne, Gemba, PeerCapital. Ask IITG/Shiprocket/New Relic/INV95 contacts who know GC India, Nexus, Lightspeed, Ribbit, BEENEXT, RTP so warm intros are queued to fire Mon Jan 5.','90 min','Not started',null,'Warm intros convert 10%-35% vs 1%-4% cold; holding Track B intros until Jan 5 avoids Dec 21-Jan 2 holiday dead zone.','INV72-INV95'],
 ['4','Fri 11 Dec (by 10:30 AM IST)','Launch Wave 1B (6 funds) + Top Track B Portals + first SEBI demos','Review Thu DocSend drop-off first. Send All In, Titan, AJVC, Together, DeVC, Cedar Hill. Submit Peak XV Surge, Accel Atoms AI, Rainmatter & Zerodha Kite MCP pilot note.','2 hrs','Not started',null,'Use Anvest_PreSeed_Deck.pdf for Track A; Anvest_Seed_TrackB_Deck.pdf for Track B portals.','OUTREACH_PLAYBOOK.md'],
 ['5','Sat 12 - Sun 13 Dec','Submit YC, SPC India & Wave 2 portals + queue Mon direct sends','Submit YC (Late W27/S27 ED), SPC India, and Wave 2 forms (IQ, Zeropearl, Whiteboard, First Cheque, SenseAI, Arali, Kae, 3one4, Riverwalk). Queue Mon 8:45 AM IST sends.','3 hrs','Not started',null,'Never send cold VC emails Sat/Sun; portals enter Mon morning triage cleanly.','Investor Targets'],
 ['6','Mon 14 - Tue 15 Dec','Send remaining India Wave 2 direct emails (z21, Multiply, Java, Pravega, Better)','Clean India direct follow-through before holiday wind-down; track DocSend dwell & book Dec 15-18 calls.','60 min/day','Not started',null,'Keep India & Global Track B warm intros parked until Jan 5-7 so first meetings do not fall into Dec 21-Jan 2.','Investor Targets'],
 ['7','Before first VC call (Dec 11-15)','Finalize legal/diligence packet & rehearse 5-min Demo Crib Sheet','Cap table, clean IP provenance notice, counsel-confirmed CCD/CCPS/iSAFE, plus twice-rehearsed 5-min demo and rapid-fire objection answers.','90 min','Not started',null,'Reference DEMO_AND_OBJECTION_CRIB_SHEET.md for M36 vs M44, loaded CAC & Zomint/Dezerv answers.','DEMO_AND_OBJECTION_CRIB_SHEET.md'],
 ['8','Mon 5 - Thu 8 Jan 2027','Holiday Shield: Fire ALL Track B Warm Intros + Global W2 + Wave 3 (35 targets)','All 10 India Track B + 11 US/Global Track B/W2 + 14 Track A Wave 3 funds (with Anvest_Seed_TrackB_Deck.pdf for Track B).','60 min/day','Not started',null,'Fresh Q1 2027 IC budgets backed by confirmed SEBI LOIs and Wave 1-2 call momentum.','Investor Targets'],
 ['9','Within 24h of meeting','Send Data Provenance Memo & Operating Model on request','Share Anvest_Data_Provenance_Memo.pdf (8 Dec 2026) and Anvest_Operating_Model.xlsx to data room only.','15 min','Not started',null,'Never share internal tracker or strategy docs externally.','Anvest_Outreach_Emails.md'],
 ['10','Day 7 / Day 14 after send','Follow up up to 2x max in same thread, then pause','Concise progress update with new LOIs/metrics; max 2 unanswered follow-ups.','10 min/day','Not started',null,'Do not duplicate portal submissions.','Investor Targets AB'],
 ['11','Parallel daily','Convert SEBI RA/IA demos into Confirmed LOIs & prep checkout','Keep building Confirmed Desk Design Partner list every afternoon.','Daily block','Not started',null,'Removing pre-revenue risk boosts Jan Track B conversion.','GTM_PLAN.md'],
 ['12','Weekly','Review DocSend dwell, reply rates & Dec/Jan cohort metrics','Check slide bounce rates and adjust conversation openers cleanly.','30 min','Not started',null,'Keep send dates blank until messages actually go out.','Metrics Gate']
];
s=prep('DO THIS NEXT','I',actions.length+5,'ANVEST — DO THIS NEXT','8 Dec 2026 | Wed 9 Dec Demo Rehearsal -> Dec 10-15 India W1/Portals/W2 -> Jan 5-8 All Track B & Wave 3. Nothing has been sent.');
for(const row of actions){const prior=oldActions.get(String(row[0]));if(prior&&prior[0]!=='Not started'){row[5]=prior[0];row[6]=prior[1];row[7]=prior[2]||row[7];}}
header(s,'I',['#','When','Do this','Why / what it unblocks','Effort','Status','Done date','Notes','Reference']);write(s,actions);widths(s,[55,150,360,420,140,135,140,420,300]);validate(s,`F6:F${actions.length+5}`,['Not started','In progress','Done','Blocked']);s.getRange(`G6:G${actions.length+5}`).setNumberFormat('dd-mmm-yyyy');

const metrics=[
 ['Contact provenance','Primary-source dates recorded by target (20 Oct–8 Dec 2026)','Suitable email or official pitch/social route','Source links in Investor Targets / Sources','Ready for researched routes','Publication verified; inbox deliverability and form submission are untested.'],
 ['Headline round','Proposed, not raised','$500K target; $400K first close; $750K room',500000,'Ready','$3.5M post-money cap proposed; exact instrument subject to counsel.'],
 ['Registered accounts','M1 production aggregate, 8 Dec 2026','Disclose scope; ~5x growth since 20 Oct (31 -> 156); 29 disposable fakes excluded',usage.registered,'Scoped evidence',`${usage.internal} internal; ${usage.external} external (${usage.disposable_excluded} mail.tm/maxxspace.com excluded).`],
 ['Logged research queries','M1 production aggregate, 8 Dec 2026','External AI Q&A usage (68% repeat user rate)',usage.workflows.research.external_rows,'Scoped evidence',`${usage.workflows.research.external_users} external users; ${usage.workflows.research.external_repeat_users} repeat users.`],
 ['Hypothesis / paper orders','M1 production aggregate, 8 Dec 2026','External user workflow activity (replaces unowned 249-backtest tally)',usage.workflows.hypothesis.external_rows,'Scoped evidence',`${usage.workflows.hypothesis.external_users} external hypothesis users; ${usage.workflows.paper_order.external_rows} external paper orders across ${usage.workflows.paper_order.external_users} users.`],
 ['Saved screens','M1 production aggregate, 8 Dec 2026','Disclose scope',usage.workflows.saved_screen.rows,'Scoped evidence','Includes saved queries only, not ephemeral screen executions.'],
 ['MRR / paid customers','Documented pre-revenue position','Launch checkout & convert first 10 Desk pilots',0,'Pre-revenue','Checkout not live yet; prioritized in P0 readiness plan.'],
 ['Extraction & parity audits','20 Oct (50 filings) + 5 Dec (30 cos) + 7 Dec (5,650 cache/MV)','Keep scope explicit alongside pending 50-Q AI benchmark','50/50 XBRL + 5,650 0-diff parity','Verified','Checks extraction & cross-surface parity; sealed AI benchmark due M6.'],
 ['Restore & DR drill','4 Dec 2026 timed raw-only restore & rebuild','Clears operational diligence flag','6.2 min restore / 0 indicator diffs','Verified','Isolated drill against encrypted USB age dump on M5 Pro.'],
 ['External accounts with workflow','8 Dec 2026; account filter + workflow-table union','At least one recorded workflow row',usage.activated_external,'Scoped evidence',`${usage.activated_external} of ${usage.external} external accounts (${Math.round(usage.activated_external/usage.external*100)}%) completed a recorded workflow.`],
 ['External activity in 2+ weeks','8 Dec 2026; distinct IST calendar weeks','Lead retention metric across 2+ weeks',usage.retained_external_2plus_weeks,'Scoped evidence',`${usage.retained_external_2plus_weeks} external accounts active in 2+ distinct IST weeks.`],
 ['External research use','8 Dec 2026; research log attribution','Queries / users / repeat users',`${usage.workflows.research.external_rows} / ${usage.workflows.research.external_users} / ${usage.workflows.research.external_repeat_users}`,'Scoped evidence',`${usage.workflows.research.external_rows} queries across ${usage.workflows.research.external_users} users; ${usage.workflows.research.external_repeat_users} repeat users (${Math.round(usage.workflows.research.external_repeat_users/usage.workflows.research.external_users*100)}%).`],
 ['Cohort retention / task success','Telemetry gap closed in P0 plan','Instrument attempt/fail + D7/D30 retention',null,'In P0 plan','Backtests log COMPLETED only; attempt logging tracked in shortcomings plan.'],
 ['Company / IP / cap table','Counsel review scheduled in P0 plan','Founder provides signed IP assignment & cap table',null,'P0 action','Prepare before Wave 1 calls / term sheet.'],
 ['Outreach started','No send actions authorized or performed','Log real sends and meetings',null,'Not started','Sending dates stay blank until user actually sends.']
];
s=prep('Metrics Gate','F',metrics.length+5,'ANVEST — EVIDENCE & READINESS','8 Dec 2026 | Ready for outreach with honest disclosures. Evidence dates remain attached to each measure.');
header(s,'F',['Item','Evidence date / basis','What to communicate / measure','Verified value / current state','Readiness','Definition / limitation']);write(s,metrics);widths(s,[215,290,320,245,185,490]);
s.getRange('D7').setNumberFormat('"$"#,##0');s.getRange('D8:D12').setNumberFormat('#,##0');

s=prep('Round Model','F',39,'ANVEST — PROPOSED ROUND TERMS','8 Dec 2026 | Proposed Pre-Seed target, not committed capital. USD and INR units are explicit. See operating_model.py for the full monthly plan.');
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
 ['TARGET USE OF FUNDS (DERIVED M1-18 SPEND)','USD','Share of target','','','Derived from M1-18 model spend ($387K) + M19-M36 cash reserve ($115K).'],
 ['Team',model.target.use_of_funds_usd_k.team*1000,null,'','','Derived M1-18 salaries ($231K modeled): Founder + Growth, Data, Quant & M9 Seller.'],
 ['Licensing, SEBI RA & Cloud',model.target.use_of_funds_usd_k.compliance_infra*1000,null,'','','Derived M1-18 data/SEBI/cloud ($85K modeled).'],
 ['Commercial launch & GTM',model.target.use_of_funds_usd_k.growth_founder*1000,null,'','','Derived M1-18 marketing, commissions & tools ($70K modeled).'],
 ['M19-M36 runway buffer',model.target.use_of_funds_usd_k.reserve_runway*1000,null,'','','Post-M18 buffer giving 36-month cash horizon on fixed spend.'],
 ['Total',null,null,'','','Sum must equal target raise.'],
 ['Difference vs target',null,'','','USD','Zero means allocation equals target raise.'],
 ['','','','','',''],
 ['MODEL OUTPUTS','Target','First close','Maximum','Unit','Planning scenarios; not current revenue.'],
 ['Month-15 ARR',model.target.arr_cr*1e7,model.first_close.arr_cr*1e7,model.maximum.arr_cr*1e7,'INR / year','Rounded from monthly operating model; see primary model for exact values.'],
 ['Month-15 Desk teams',model.target.teams,model.first_close.teams,model.maximum.teams,'Teams','Planning output, not current contracts.'],
 ['Month-15 Desk seats',model.target.seats,model.first_close.seats,model.maximum.seats,'Seats','Teams average 3 seats on acquisition; expansion adds seats.'],
 ['Month-15 partners',model.target.partners,model.first_close.partners,model.maximum.partners,'Paid partners','Planning output; no pilot/contract claim.'],
 ['Break-even month',model.target.breakeven_month,model.first_close.breakeven_month,model.maximum.breakeven_month,'Month','Cash lasts to M36 ($500K); operating BE at M44 needs ~₹20 L (~$22K) more, or $750K (M41 BE) / Track B $1.5M (M40 BE).'],
 ['Cash-out month',model.target.cash_out_month??'None in model',model.first_close.cash_out_month??'None in model',model.maximum.cash_out_month??'None in model','Month','Fixed-spend cash horizon: 36 mo on $500K target, 26 mo on $400K close, None in model on $750K/$1.5M.'],
 ['Target cash low point',model.target.cash_low_cr*1e7,'','','INR','-₹0.20 Cr (-₹20L) at M43 on fixed spend (M36 cash horizon); value below displayed in lakh with formula.'],
 ['Target cash low point (lakh)',null,'','','INR lakh','Links preceding input; no second independent amount.'],
 ['','','','','',''],
 ['Source','Financial_Models/operating_model.py','','','','Snapshot 8 Dec 2026 (includes Seed Track B $1.5M case). Use this source for all financial assumptions.'],
 ['Proposed terms source','Outreach/Anvest_Outreach_Emails.md','','','','Track A ($500K / $3.5M cap) and Track B ($1.5M Seed; $500K-$1.5M+ flexible). No founder ownership is assumed.'],
 ['Diligence note','Verified cap table required','','','','Never infer founder ownership as 1 minus raise/cap. ESOPs, existing holders and instrument mechanics matter.'],
 ['Model caution','Conditional cash runway','','','','Cash lasts to M36 on $500K fixed spend (36-month cash horizon); monthly BE at M44 needs ~₹20 L more, or $750K (M41 BE).'],
 ['Contact sizing','Fund cheque is not round total','','','','A smaller cheque can join a lead; a published range is not an investor offer.'],
 ['Do not send this tracker','Internal only','','','','Share per-target ungated DocSend link (Pre-Seed PDF for Track A; Seed Track B PDF for Track B); model goes to diligence on request.']
];
write(s,round);widths(s,[305,225,225,225,145,520]);
if(priorCapital)s.getRange('B13:D14').values=priorCapital;
for(const c of ['B','C','D']){s.getRange(`${c}9`).formulas=[[`=${c}6*${c}8/10000000`]];s.getRange(`${c}10`).formulas=[[`=${c}6/${c}7`]];s.getRange(`${c}6:${c}8`).format.font.color='#0000FF';s.getRange(`${c}10`).setNumberFormat('0.0%');s.getRange(`${c}9`).setNumberFormat('0.00');}
s.getRange('B6:D8').setNumberFormat('#,##0');s.getRange('B17:B20').setNumberFormat('"$"#,##0');
for(let r=17;r<=20;r++){s.getRange(`C${r}`).formulas=[[`=B${r}/$B$6`]];s.getRange(`C${r}`).setNumberFormat('0.0%');}
s.getRange('B21').formulas=[['=SUM(B17:B20)']];s.getRange('C21').formulas=[['=SUM(C17:C20)']];s.getRange('C21').setNumberFormat('0.0%');s.getRange('B21').setNumberFormat('"$"#,##0');s.getRange('B22').formulas=[['=B21-B6']];s.getRange('B22').setNumberFormat('#,##0.00;(#,##0.00);0.00');
// Target cash low on fixed spend is -₹0.20 crore = -₹20 lakh at Month 43 (M36 cash horizon).
s.getRange('B32').formulas=[['=B31/100000']];s.getRange('B32').setNumberFormat('0.0');s.getRange('B25:D31').setNumberFormat('#,##0');
for(const r of [16,24])s.getRange(`A${r}:F${r}`).format={fill:navy,font:{bold:true,color:'#FFFFFF'}};

const timeline=[
 ['Wed 9 Dec','Live Check & SEBI Warmup','Confirm market-ui@7c201b8/bf71084 live on Vercel, rehearse on current M1 image (P6-intel held for AI3-GATE), record 3-min Loom, set per-target ungated DocSend links, send 25-30 SEBI RA DMs','Not started',null,'Zero unverified live deployment claims before investor calls begin.'],
 ['Thu 10 - Fri 11 Dec','Bucket 1: Wave 1A/1B + Track B Prep','5 Wave 1A calibration emails Thu 9-10:30 AM + line up IITG/Shiprocket/New Relic warm-intro holders for Jan 5; 6 Wave 1B emails Fri by 10:30 AM + first SEBI demos','Not started',null,'Use Anvest_PreSeed_Deck.pdf for Track A; use Tier-0 LOI phrasing until Confirmed replies land.'],
 ['Fri 11 - Sun 13 Dec','Bucket 2: Rolling Portals & Queue','Submit Peak XV Surge, Accel Atoms, YC Late W27/S27 ED, SPC India, Rainmatter, Zerodha Kite MCP + 9 Wave 2 forms; queue Mon Wave 2 direct sends','Not started',null,'Never send cold VC emails Sat/Sun; portals enter Mon morning review cleanly.'],
 ['Mon 14 - Tue 15 Dec','Bucket 3: India Wave 2 Direct','Send India Wave 2 direct emails (z21, Multiply, Java, Pravega, Better Capital); confirm Jan warm-intro holders before Dec 18','Not started',null,'India & US/Global Track B warm intros held cleanly until Mon Jan 5 so first meetings avoid Dec 21-Jan 2.'],
 ['Mon 5 - Thu 8 Jan 2027','Bucket 4: All Track B + Global W2 + W3 (35)','Fire ALL 21 Tier-1 Track B warm intros (10 India + 11 US/Global & Wave 2) + 14 Track A Wave 3 funds','Not started',null,'Enters fresh Q1 2027 IC budgets armed with confirmed SEBI LOIs and Wave 1-2 feedback.'],
 ['Day 7 / Day 14','Follow-ups & Angels','Max 2 unanswered follow-ups in existing thread + INV72-77 & INV95 angel SPV coordination','Not started',null,'Set actual sent date, last touch and count.'],
 ['Every working day','SEBI LOIs & Checkout','Convert SEBI RA/IA demos into non-binding Confirmed LOIs and prep checkout post-licensing','Not started',null,'Only quote live LOI counts in investor updates.'],
 ['After real progress','Later / parked','Update later-stage funds and CVC arms (Blume, Sparrow, Bajaj Finserv Ventures) once paid ARR starts','Not started',null,'Share measured retention and paid ARR updates.']
];
s=prep('Timeline','F',timeline.length+5,'ANVEST — HOLIDAY-SHIELDED OUTREACH SEQUENCE','Wed 9 Dec Rehearsal -> Dec 10-15 India W1/Portals/W2 -> Jan 5-8 All Track B & Wave 3. Nothing has been sent.');
for(const row of timeline){const prior=oldTimeline.get(row[2]);if(prior&&prior[0]!=='Not started'){row[3]=prior[0];row[4]=prior[1];row[5]=prior[2]||row[5];}}
header(s,'F',['When','Track','Deliverable','Status','Done date','Notes']);write(s,timeline);widths(s,[160,175,520,145,140,530]);validate(s,`D6:D${timeline.length+5}`,['Not started','In progress','Done','Blocked']);s.getRange(`E6:E${timeline.length+5}`).setNumberFormat('dd-mmm-yyyy');

const sources=targets.filter(t=>t.source).map(t=>[t.id,t.name,t.source,t.url,date(t.verified_on || contacts.reviewed_on),t.email||'No suitable public email verified',t.caveat]);
sources.push(['MODEL','Round / financial outputs','Financial_Models/operating_model.py','',date('2026-12-08'),'Internal source','Planning assumptions; rounded outputs. Proposed cap comes from the operating model.']);
sources.push(['METRICS','Production usage snapshot','Source/product_metrics_snapshot_20261208.json','',date('2026-12-08'),'Internal evidence',`Read-only M1 aggregate (${usage.registered} registered, ${usage.activated_external} activated, ${usage.retained_external_2plus_weeks} active 2+ wks, ${usage.workflows.research.external_rows} external research rows; ${usage.disposable_excluded} disposable fakes excluded).`]);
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
console.log(JSON.stringify({output,targets:targets.length,publishedEmails:targets.filter(t=>t.email).length,trackAWaves:targets.filter(t=>['1','2','3'].includes(t.wave)).length,trackBWaves:targets.filter(t=>['Track B - 1','Track B - 2'].includes(t.wave)).length,activeTotal:targets.filter(t=>activeWaves.includes(t.wave)).length,errors:errors.ndjson}));

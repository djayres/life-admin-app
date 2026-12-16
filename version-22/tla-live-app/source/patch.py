src='/home/claude/lifeapp/index.html'
s=open(src,encoding='utf-8').read()
n=0
def rep(old,new,count=1):
    global s,n
    c=s.count(old)
    assert c==count,(c,old[:90])
    s=s.replace(old,new);n+=1

rep('<title>Life Admin</title>','<title>TLA: Training Life Admin</title>')
rep('const GM="Gmail", GD="Google Drive", GS="Google Sheets", GC="Google Calendar", TITLE="Life Admin Tracker";',
    'const GM="Gmail", GD="Google Drive", GS="Google Sheets", GC="Google Calendar", TITLE="TLA Demo Tracker";\n/* TLA: training/demo clone. Reads demo emails from Drive folder "TLA Demo Emails", never Gmail, and uses its own TLA Demo Tracker sheet. */')
# header badge
rep('<h1>Life admin</h1></div>','<h1>Life admin <span class="tlab">TLA</span></h1></div>')
rep('</style>\n</head>','.tlab{display:inline-block;vertical-align:middle;margin-left:6px;padding:3px 8px 2px;border-radius:999px;background:#0f3d24;color:#fff;font:800 11px/1.2 "Plus Jakarta Sans",system-ui,sans-serif;letter-spacing:.06em}\n.tlanote{font-size:13px!important;color:var(--muted);margin:6px 0 0}\n</style>\n</head>')
# setup text
rep('<p>I\'ll make a private "Life Admin Tracker" sheet in your Google Drive, then look through your emails for MOTs, insurance renewals, energy and phone contracts and other bills. Anything I find comes to you to check first.</p>',
    '<p>This is <b>TLA</b>, the training copy of Life Admin. I\'ll make a separate "TLA Demo Tracker" sheet in your Google Drive, then read the sample emails in your <b>TLA Demo &gt; TLA Demo Emails</b> folder, just like a real email sweep. Your real tracker and Gmail aren\'t touched.</p>')
# sweep card buttons
rep('<div class="row"><button class="b p" id="sweepBtn">Sweep my emails now</button><button class="b" id="calNowBtn" hidden>Check my calendar now</button></div>',
    '<div class="row"><button class="b p" id="sweepBtn">Sweep the demo emails</button><button class="b" id="calNowBtn" hidden>Check my calendar now</button><button class="b" id="demoStmt" type="button">Use the demo statement</button></div>\n      <p class="tlanote">Training copy: the demo emails and the sample Harbour Bank statement are built into TLA. Nothing here touches your real Life Admin.</p>')
# demo email reader + sweep
rep('async function sweepEmails(){',
r'''let DEMO=null;
const TLA_DEMO_EMAILS=["2026-11-18 | Plympton Motor Centre | Your MOT is due soon - Ford Focus AB19 KLM | This is a friendly reminder that the MOT on your Ford Focus (AB19 KLM) is due on 14 January 2027. You can book up to a month early and keep the same expiry date. MOT test fee: £54.85.", "2026-11-20 | Lighthouse Car Insurance | Your car insurance renewal - policy LCI-4471902 | Your comprehensive car insurance for the Ford Focus AB19 KLM renews on 22 February 2027. Last year you paid £468.20. Your renewal price this year is £512.40 (or 12 monthly payments of £44.83). If you do nothing, your policy will auto renew using your saved card.", "2026-06-02 | Anchor Home Insurance | Your policy schedule - buildings and contents AHI-208833 | Your buildings and contents cover for 14 Harbour View, Plymouth runs from 2 June 2026 to 1 June 2027. Annual premium: £312.00, paid in full by card. Policy number AHI-208833.", "2026-03-04 | PawsCover Pet Insurance | Biscuit's pet insurance is confirmed - PC-55120 | Biscuit (Cocker Spaniel) is covered with PawsCover Lifetime from 4 March 2026 to 3 March 2027. You pay £16.40 a month by Direct Debit on the 4th. Your renewal invitation will arrive about 3 weeks before the renewal date.", "2026-11-10 | Tamar Energy | Your fixed tariff ends on 30 April 2027 | Your Tamar Fix 18 tariff for gas and electricity ends on 30 April 2027. Your monthly Direct Debit is £142.00, taken on the 8th. You can switch without exit fees from 49 days before your end date.", "2026-10-15 | Fibrelink Broadband | Your Fibrelink bill is ready - October | Your Fibrelink 500 bill for October is £34.99, collected by Direct Debit on the 15th. Your 24-month minimum term ends on 15 August 2027. After that your price goes up to £46.00 a month unless you re-contract.", "2026-11-21 | Pebble Mobile | Thanks for your payment - 30 day SIM plan | We've taken £12.00 for your Pebble 40GB SIM plan. It renews every month on the 21st and you can cancel any time.", "2026-02-03 | Vehicle Tax Service | Vehicle tax Direct Debit set up - AB19 KLM | Your vehicle tax for AB19 KLM is now paid by monthly Direct Debit of £15.75 on the 1st of each month, from 1 March 2026. Your tax renews automatically each year as long as the vehicle has a valid MOT.", "2026-03-12 | Tamarton District Council | Your council tax bill for 2026/27 | Your council tax for 14 Harbour View (Band C) for April 2026 to March 2027 is £1,780.00. You pay by Direct Debit: 10 instalments of £178.00 on the 1st of each month.", "2026-04-02 | Westcountry Water | Your water and sewerage charges 2026/27 | Your charges for 2026/27 are £498.00. Your Direct Debit is £41.50 a month on the 22nd.", "2026-11-12 | Streamly | Your Streamly Standard subscription will renew | Your Streamly Standard plan renews on 12 December 2026 for £10.99 a month. From January the price goes up to £12.99 a month.", "2026-02-09 | Coastline Gym | Welcome to Coastline Gym - your membership confirmation | Your 12-month membership starts on 10 February 2026. You'll pay £29.00 a month by Direct Debit on the 10th. Your minimum term ends on 9 February 2027.", "2026-11-05 | TV Licence Service | Your TV licence renews on 1 March 2027 | Your TV licence for 14 Harbour View expires on 28 February 2027. The renewal fee is £174.50.", "2026-11-16 | Tax Office Reminders | Self Assessment: your tax return is due by 31 January 2027 | Your 2025 to 2026 Self Assessment tax return must be filed online by 31 January 2027. Any tax you owe is due on the same day.", "2026-10-12 | The Daily Ledger Subscriptions | Confirmation of your Digital subscription | One year for £39, paid today by PayPal. Your subscription renews automatically on 12 October 2027 at the standard price of £119 a year unless you cancel auto-renewal.", "2026-05-06 | RoadAid Breakdown | Your RoadAid breakdown cover is active | Your RoadAid Roadside and Home Start cover runs from 6 May 2026 to 5 May 2027. You paid £89.00 by card.", "2026-11-22 | ShopSmart Compare | Is your car insurance due? Compare 100+ insurers and save up to £300 | Thousands of drivers are overpaying on renewal. Compare car, home and pet insurance in minutes. (marketing email)", "2026-09-01 | Splash Academy | Swimming lessons for Ellie - autumn term booking | Ellie is booked into Stage 4 lessons on Tuesdays at 4.30pm. Lessons are £38.00 a month by Direct Debit on the 1st. Spring term bookings open on 1 December 2026.", "2026-11-24 | Grandma Pat | Ellie's birthday party - 19 December 2026 | Just a reminder that Ellie's 9th birthday party is on 19 December 2026 at the soft play. Present ideas: art set or a scooter helmet.", "2026-11-27 | Harbourside Primary School | Nativity: Year 4 performance on 16 December 2026 | Year 4's nativity is on 16 December 2026 at 2pm in the school hall. Ellie is a shepherd, so a tea towel and a dressing gown please!", "2026-11-25 | Priya (Sam's mum) | You're invited: Sam's 9th birthday party - 9 January 2027 | Sam is turning 9! Party at Plymouth Trampoline Park on 9 January 2027, 2 to 4pm. Please let me know by 2 January.", "2026-11-28 | Harbourside Primary School | Parents' evening booking - 13 January 2027 | Parents' evening for Year 4 is on 13 January 2027. Book a 10-minute slot with Mrs Hale using the school app.", "2026-11-26 | Harbour Restaurant | Your anniversary table - 14 February 2027 | Thanks for booking your wedding anniversary dinner for 14 February 2027 at 7.30pm, table for two."];
async function demoLines(){return DEMO||(DEMO=TLA_DEMO_EMAILS.slice().sort())}
async function sweepEmails(){''')
rep('''  const seen=new Set(),lines=[];
  for(const [i,qs] of queries.entries()){busy("Reading your emails ("+(i+1)+"/"+queries.length+")…");
   const p=await call(GM,"search_threads",{query:qs+" newer_than:14m -category:promotions",pageSize:20,view:"THREAD_VIEW_SUMMARY"});
   for(const t of (p?.threads||p?.content?.threads||[])){if(seen.has(t.id))continue;seen.add(t.id);const m=t.messages?.[0]||{};
    lines.push([String(m.date||"").slice(0,10),m.sender||"",m.subject||"",(m.snippet||"").replace(/[͏\\s]+/g," ").slice(0,220)].join(" | "))}}''',
'''  void queries;DEMO=null;busy("Reading the demo emails in TLA Demo Emails…");
  const lines=await demoLines();''')
rep('await addFindings(found,"Gmail");\n  await setStatus("Emails","Gmail searched ("+lines.length+" emails); "',
    'await addFindings(found,"Demo emails");\n  await setStatus("Emails","Demo emails read ("+lines.length+" emails); "')
rep('''  let stmt="";
  busy("");flash((n?''',
'''  const stmt=" Next: tap \\u201cUse the demo statement\\u201d to read the sample bank statement.";
  busy("");flash((n?''')
rep('async function readEmailedStatements(){','async function readEmailedStatements(){return 0;')
rep('catch(e){busy("");flash(e?.code?errText(e,GM):"The sweep didn\'t finish: "','catch(e){busy("");flash(e?.code?errText(e,GD):"The sweep didn\'t finish: "')
# price check
rep('''  const p=await call(GM,"search_threads",{query:`(${terms}) (renewal OR renew OR quote OR premium OR price OR "your new") newer_than:4m -category:promotions`,pageSize:15,view:"THREAD_VIEW_SUMMARY"});
  const lines=(p?.threads||p?.content?.threads||[]).map(t=>{const m=t.messages?.[0]||{};return[String(m.date||"").slice(0,10),m.sender||"",m.subject||"",(m.snippet||"").replace(/[͏\\s]+/g," ").slice(0,300)].join(" | ")});''',
'''  void terms;const keys=[prov,ref].filter(k=>k&&k.length>2).map(k=>k.toLowerCase());
  const lines=(await demoLines()).filter(l=>keys.some(k=>l.toLowerCase().includes(k)));''')
rep('say(e?.code?errText(e,GM):"Couldn\'t fetch: "','say(e?.code?errText(e,GD):"Couldn\'t fetch: "')
rep('say("Searching your emails for "','say("Searching the demo emails for "')
# docs folder
rep("title = 'Life Admin Documents'","title = 'TLA Demo Documents'")
rep('create_file",{title:"Life Admin Documents"','create_file",{title:"TLA Demo Documents"')
# demo statement button
rep(' if(t.id==="sweepBtn")return sweepEmails();',
''' if(t.id==="sweepBtn")return sweepEmails();
 if(t.id==="demoStmt"){t.disabled=true;busy("Opening the demo statement…");fetch("demo-statement.pdf").then(r=>{if(!r.ok)throw new Error("demo statement missing");return r.blob()}).then(b=>readStatement(new File([b],"TLA_demo_bank_statement_2026-09-01_2026-11-28.pdf",{type:"application/pdf"}))).catch(e=>{busy("");flash("Couldn't open the demo statement: "+(e?.message||e))}).finally(()=>{t.disabled=false});return}''')
# wipe = full TLA reset
rep('<b>Delete everything in your tracker?</b>','<b>Delete everything and reset TLA?</b>')
rep("This empties your Life Admin tracker: every renewal, bill, note, present and date. It can\\'t be undone. Your saved documents stay in your Google Drive folder until you delete them there.",
    "This empties the TLA Demo Tracker, moves it to your Drive bin and resets TLA, so the welcome screens and Set me up start again for the next demo. Your real Life Admin isn\\'t touched. The demo emails and statement are built into TLA, ready for next time.")
rep('''    m.textContent="Done. Your tracker is empty. Reloading…";''',
'''    try{await a.call("Google Drive","trash_file",{fileId:a.sheet})}catch(e){}
    try{["la_onboarded","la_ob_day"].forEach(k=>localStorage.removeItem(k))}catch(e){}
    m.textContent="Done. TLA is reset. Reloading…";''')
rep("<p class=\"ver\">Life Admin '+VERSION+'</p>","<p class=\"ver\">TLA (training copy of Life Admin '+VERSION+')</p>")

rep('It\'s been a week since your last email sweep. Tap “Sweep my emails now” to check for anything ne','It\'s been a week since the last demo sweep. Tap “Sweep the demo emails” to check for anything ne')
# TLA demo data never goes into a real Google Calendar
rep('function calOn(){return !!(window.LA_calReady&&LA_calReady())}','window.LA_NOCAL=1;function calOn(){return false}')
# TLA: statement guide uses the demo statement, downloaded like a real one
rep('<ol><li>Open your <b>banking app</b> (or online banking).</li><li>Find <b>Statements</b>. It\\\'s often under <b>⋯</b> or <b>More</b>.</li><li>Pick the <b>last 3 months</b> and tap <b>Download</b> or <b>Share as PDF</b>. It saves to your Downloads.</li><li>Come back here and tap <b>Choose my statement</b>.</li></ol>',
    '<p class="tlanote" style="margin:6px 0 4px">Training copy: pretend the button below is your banking app.</p><ol><li>Tap <a class="b sm" href="demo-statement.pdf" download="Harbour-Bank-statement.pdf" style="display:inline-flex;align-items:center;min-height:34px;padding:0 12px;text-decoration:none">Download demo statement</a>. It saves to your Downloads, just like a real one.</li><li>Tap <b>Choose my statement</b> and pick <b>Harbour-Bank-statement.pdf</b> (usually at the top of Recent).</li></ol>')

# TLA: the demo statement is read on the phone with fixed results, so the demo works without Claude's AI
rep('if(!sample){if(window.LA_openClaude)return LA_openClaude("Reading statements");',
    'const tlaDemo=/harbour|tla_demo/i.test(file.name||"")||file.size===10574;if(!sample&&!tlaDemo){if(window.LA_openClaude)return LA_openClaude("Reading statements");')
rep('${text.slice(0,90000)}`;\n  const found=cleanItems(await sample.json(prompt,{modelTier:"default",cache:false}));',
    '${text.slice(0,90000)}`;\n  const found=tlaDemo?cleanItems(TLA_DEMO_FOUND):cleanItems(await sample.json(prompt,{modelTier:"default",cache:false}));')
rep('async function readStatement(file){',
    'const TLA_DEMO_FOUND=[["Tamarton District Council","Council tax","bill","",178,"Monthly, 1st","01/11/2026","£178 to Tamarton District Council every month. Add your council tax?"],["Tamar Energy","Energy","bill","",142,"Monthly, 8th","08/11/2026","£142 a month to Tamar Energy. Add your energy bill?"],["Westcountry Water","Water","bill","",41.5,"Monthly, 22nd","22/11/2026","£41.50 a month to Westcountry Water. Add it?"],["Fibrelink","Broadband","renewal","",34.99,"Monthly, 15th","15/11/2026","£34.99 a month Fibrelink broadband. Track when the contract ends?"],["Pebble Mobile","Mobile SIM","renewal","",12,"Monthly, 21st","21/11/2026","£12 a month to Pebble Mobile. Track your SIM deal?"],["Coastline Gym","Gym membership","bill","",29,"Monthly, 10th","10/11/2026","£29 a month to Coastline Gym. Still going?"],["Streamly","Streaming subscription","bill","",10.99,"Monthly, 12th","12/11/2026","£10.99 a month to Streamly. Add it?"],["Barbican Pizza Co","Takeaway","bill","",24.66,"Most weeks","12/10/2026","Barbican Pizza Co most weeks. Looks like takeaways rather than a bill. Leave it off?"]].map(r=>({payee:r[0],provider:r[1],kind:r[2],due_date:r[3],amount:r[4],how_often:r[5],last_seen:r[6],question:r[7]}));\nasync function readStatement(file){')

# TLA: read the demo emails on the phone when Claude's AI isn't available (installed app)
rep(' if(!sample&&window.LA_gmailReady&&LA_gmailReady())return deviceSweepEmails();\n','') # TLA never reads real Gmail
rep(' if(!sample&&window.LA_SHELL&&!window.LA_CLAUDE_URL){const em=(D.stamp||[]).find(r=>r[0]==="Emails");flash("Your emails are checked for you automatically every morning, so there\'s nothing to press."+(em&&em[1]?" Last checked "+em[1]+(em[2]?": "+em[2].replace(/^Gmail searched/,"searched")+".":"."):""));return}\n','') # LA-only: website shows automatic-check note
rep('async function sweepEmails(){\n if(!sample){if(window.LA_openClaude)return LA_openClaude("Email sweeps");',
    'function tlaParse(lines){const M={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};const out=[];const dmy=s=>{let best="",bt=0;for(const m of String(s).matchAll(/(\\d{1,2})(?:st|nd|rd|th)?\\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\s+(20\\d\\d)/gi)){const mo=M[m[2].toLowerCase().slice(0,3)],t=new Date(+m[3],mo-1,+m[1]).getTime();if(t>bt){bt=t;best=String(m[1]).padStart(2,"0")+"/"+String(mo).padStart(2,"0")+"/"+m[3]}}return best};\n for(const l of lines){const [d,from,subj,body]=l.split(" | ");const prov=String(from||"").replace(/<.*$/,"").replace(/\\\\/g,"").trim();const txt=(subj||"")+" "+(body||"");const amt=(txt.match(/£\\s?([\\d,]+(?:\\.\\d\\d)?)\\s+(?:a month|per month)/i)||txt.match(/£\\s?([\\d,]+(?:\\.\\d\\d)?)/)||[])[1];const due=dmy(txt);\n  const date=/birthday|anniversary|party|wedding|save the date|nativity|concert|parents.{0,2}evening|school trip|non-uniform/i.test(txt);const ren=!date&&(due||/renew|expires|MOT|insurance|licence|due by|contract/i.test(txt));const monthly=/a month|monthly|per month/i.test(txt);const ls=(d||"").match(/(\\d{4})-(\\d\\d)-(\\d\\d)/);\n  out.push({payee:(prov?prov+": ":"")+String(subj||"").slice(0,50),provider:prov,kind:date?"date":ren?"renewal":"bill",due_date:due,amount:amt?Number(amt.replace(/,/g,"")):null,how_often:monthly?"Monthly":ren?"Yearly":"",last_seen:ls?ls[3]+"/"+ls[2]+"/"+ls[1]:"",question:String(subj||"").replace(/\\.$/,"")+(amt?" (£"+amt+")":"")+". Track it?"})}\n const skip=/tamarton|tamar energy|westcountry|fibrelink|pebble|coastline|streamly|barbican|shopsmart/i;const keep=out.filter(x=>!skip.test(x.payee+" "+x.provider));const pd=s=>{const m=String(s||"").match(/(\\d+)\\/(\\d+)\\/(\\d+)/);return m?new Date(+m[3],m[2]-1,+m[1]).getTime():9e15};const ins=x=>/insurance|insure|cover/i.test(x.payee)?0:1;const ren=keep.filter(x=>x.kind==="renewal"&&x.due_date&&pd(x.due_date)>=Date.now()).sort((a,b)=>ins(a)-ins(b)||pd(a.due_date)-pd(b.due_date)),dts=keep.filter(x=>x.kind==="date"),rest=keep.filter(x=>x.kind!=="renewal"&&x.kind!=="date");const pick=[...dts.slice(0,5),...ren.slice(0,5)];for(const x of [...ren.slice(5),...dts.slice(5),...rest]){if(pick.length>=10)break;pick.push(x)}\n return pick.slice(0,10)}\nasync function sweepEmails(){\n if(false){if(window.LA_openClaude)return LA_openClaude("Email sweeps");')
rep('const found=cleanItems(await sample.json(prompt,{modelTier:"default",cache:false}));\n  const n=await addFindings(found,"Demo emails");',
    'const found=sample?cleanItems(await sample.json(prompt,{modelTier:"default",cache:false})):cleanItems(tlaParse(lines));\n  const n=await addFindings(found,"Demo emails");')

# New day one (14 Dec): which AI, connect, first sweep. Training copy first.
rep('/* ---------- boot ---------- */','window.LA_NEWONB="tla";window.LA_ONETAP=1;\n/* ---------- boot ---------- */')

# On-device finder (14 Dec): the demo sweep reads the emails with deviceFind (device AI or rules), then keeps the demo's mix
rep('const found=sample?cleanItems(await sample.json(prompt,{modelTier:"default",cache:false})):cleanItems(tlaParse(lines));',
    'const found=sample?cleanItems(await sample.json(prompt,{modelTier:"default",cache:false})):cleanItems(tlaPick((await deviceFind(lines)).items));')
rep('async function sweepEmails(){','function tlaPick(out){const skip=/tamarton|tamar energy|westcountry|fibrelink|pebble|coastline|streamly|barbican|shopsmart/i;const keep=out.filter(x=>!skip.test(x.payee+" "+(x.provider||"")));const pd=s=>{const m=String(s||"").match(/(\\d+)\\/(\\d+)\\/(\\d+)/);return m?new Date(+m[3],m[2]-1,+m[1]).getTime():9e15};const ins=x=>/insurance|insure|cover/i.test(x.payee)?0:1;const ren=keep.filter(x=>x.kind==="renewal").sort((a,b)=>ins(a)-ins(b)||pd(a.due_date)-pd(b.due_date)),dts=keep.filter(x=>x.kind==="date"),rest=keep.filter(x=>x.kind!=="renewal"&&x.kind!=="date");const pick=[...dts.slice(0,5),...ren.slice(0,6)];for(const x of [...ren.slice(6),...dts.slice(5),...rest]){if(pick.length>=12)break;pick.push(x)}return pick}\nasync function sweepEmails(){')

open('/home/claude/tla/app/index.html','w',encoding='utf-8').write(s)
print("edits",n)

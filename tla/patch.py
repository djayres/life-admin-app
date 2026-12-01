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
rep('<div class="row"><button class="b p" id="sweepBtn">Sweep my emails now</button></div>',
    '<div class="row"><button class="b p" id="sweepBtn">Sweep the demo emails</button><button class="b" id="demoStmt" type="button">Use the demo statement</button></div>\n      <p class="tlanote">Training copy: demo emails come from Drive\'s TLA Demo folder, and the demo statement is a sample Harbour Bank PDF (also in TLA Demo Statements). Nothing here touches your real Life Admin.</p>')
# demo email reader + sweep
rep('async function sweepEmails(){',
r'''let DEMO=null;
async function demoLines(){if(DEMO)return DEMO;
 const f=await call(GD,"search_files",{query:"title = 'TLA Demo Emails' and mimeType = 'application/vnd.google-apps.folder' and owner = 'me' and trashed = false",pageSize:5,excludeContentSnippets:true});
 const fid=((f?.files||f?.items||f?.content?.files||[])[0]||{}).id;
 if(!fid)throw{code:"tool_error",server:GD,message:"couldn't find the TLA Demo Emails folder in your Drive"};
 const p=await call(GD,"search_files",{query:"'"+fid+"' in parents and trashed = false",pageSize:50,snippetVerbosity:"BRIEF"});
 const out=[];
 for(const x of (p?.files||p?.items||p?.content?.files||[])){
  const sn=String(x.contentSnippet||"").replace(/\\</g,"<").replace(/\\>/g,">");
  const g=k=>((sn.match(new RegExp("^\\s*"+k+":\\s*(.+)$","mi"))||[])[1]||"").trim();
  const body=sn.split(/\n/).map(l=>l.trim()).filter(l=>l&&!/^(SAMPLE EMAIL|Date:|From:|To:|Subject:)/i.test(l)).join(" ");
  out.push([g("Date"),g("From"),g("Subject")||x.title||"",body.slice(0,420)].join(" | "))}
 out.sort();return DEMO=out}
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
    "This empties the TLA Demo Tracker, moves it to your Drive bin and resets TLA, so the welcome screens and Set me up start again for the next demo. Your real Life Admin isn\\'t touched. The demo emails and statement stay in your Drive\\'s TLA Demo folder for next time.")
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
    'const TLA_DEMO_FOUND=[["Tamarton District Council","Council tax","bill","",178,"Monthly, 1st","01/11/2026","£178 to Tamarton District Council every month. Add your council tax?"],["DVLA","Vehicle tax AB19KLM","renewal","",15.75,"Monthly, 1st","01/11/2026","£15.75 a month vehicle tax for AB19KLM. Track the renewal?"],["Splash Academy","Swimming lessons","bill","",38,"Monthly, 1st","01/11/2026","£38 a month to Splash Academy for swimming. Add it?"],["Tunebox Music","Music subscription","bill","",11.99,"Monthly, 3rd","03/11/2026","£11.99 a month to Tunebox Music. Still using it?"],["Pawscover","Pet insurance","renewal","",16.4,"Monthly, 4th","04/11/2026","£16.40 a month pet insurance with Pawscover. Track the renewal?"],["Tamar Energy","Energy","bill","",142,"Monthly, 8th","08/11/2026","£142 a month to Tamar Energy. Add your energy bill?"],["Cloudsafe","Cloud storage","bill","",2.99,"Monthly, 9th","09/11/2026","£2.99 a month to Cloudsafe storage. Add it?"],["Coastline Gym","Gym membership","bill","",29,"Monthly, 10th","10/11/2026","£29 a month to Coastline Gym. Still going?"],["Streamly","Streaming subscription","bill","",10.99,"Monthly, 12th","12/11/2026","£10.99 a month to Streamly. Add it?"],["Fibrelink","Broadband","renewal","",34.99,"Monthly, 15th","15/11/2026","£34.99 a month Fibrelink broadband. Track when the contract ends?"],["BrightApps (PayPal)","App subscription","bill","",7.99,"Monthly, 17th","17/11/2026","PAYPAL *BRIGHTAPPS £7.99 every month. Not sure what this is?"],["Pebble Mobile","Mobile SIM","renewal","",12,"Monthly, 21st","21/11/2026","£12 a month to Pebble Mobile. Track your SIM deal?"],["Westcountry Water","Water","bill","",41.5,"Monthly, 22nd","22/11/2026","£41.50 a month to Westcountry Water. Add it?"],["Sunrise Life Assurance","Life insurance","renewal","",18.6,"Monthly, 28th","28/11/2026","£18.60 a month to Sunrise Life Assurance. Track the policy?"]].map(r=>({payee:r[0],provider:r[1],kind:r[2],due_date:r[3],amount:r[4],how_often:r[5],last_seen:r[6],question:r[7]}));\nasync function readStatement(file){')

# TLA: read the demo emails on the phone when Claude's AI isn't available (installed app)
rep('async function sweepEmails(){\n if(!sample){if(window.LA_openClaude)return LA_openClaude("Email sweeps");',
    'function tlaParse(lines){const M={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};const out=[];const dmy=s=>{const m=s.match(/(\\d{1,2})(?:st|nd|rd|th)?\\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\s+(20\\d\\d)/i);return m?String(m[1]).padStart(2,"0")+"/"+String(M[m[2].toLowerCase().slice(0,3)]).padStart(2,"0")+"/"+m[3]:""};\n for(const l of lines){const [d,from,subj,body]=l.split(" | ");const prov=String(from||"").replace(/<.*$/,"").replace(/\\\\/g,"").trim();const txt=(subj||"")+" "+(body||"");const amt=(txt.match(/£\\s?([\\d,]+(?:\\.\\d\\d)?)\\s+(?:a month|per month)/i)||txt.match(/£\\s?([\\d,]+(?:\\.\\d\\d)?)/)||[])[1];const due=dmy(txt);\n  const date=/birthday|anniversary|party|wedding|save the date/i.test(txt);const ren=!date&&(due||/renew|expires|MOT|insurance|licence|due by|contract/i.test(txt));const monthly=/a month|monthly|per month/i.test(txt);const ls=(d||"").match(/(\\d{4})-(\\d\\d)-(\\d\\d)/);\n  out.push({payee:(prov?prov+": ":"")+String(subj||"").slice(0,50),provider:prov,kind:date?"date":ren?"renewal":"bill",due_date:due,amount:amt?Number(amt.replace(/,/g,"")):null,how_often:monthly?"Monthly":ren?"Yearly":"",last_seen:ls?ls[3]+"/"+ls[2]+"/"+ls[1]:"",question:String(subj||"").replace(/\\.$/,"")+(amt?" (£"+amt+")":"")+". Track it?"})}\n return out.slice(0,25)}\nasync function sweepEmails(){\n if(false){if(window.LA_openClaude)return LA_openClaude("Email sweeps");')
rep('const found=cleanItems(await sample.json(prompt,{modelTier:"default",cache:false}));\n  const n=await addFindings(found,"Demo emails");',
    'const found=sample?cleanItems(await sample.json(prompt,{modelTier:"default",cache:false})):cleanItems(tlaParse(lines));\n  const n=await addFindings(found,"Demo emails");')

open('/home/claude/tla/app/index.html','w',encoding='utf-8').write(s)
print("edits",n)

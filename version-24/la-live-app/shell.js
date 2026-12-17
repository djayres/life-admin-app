window.LA_SHELL=1;
/* Life Admin standalone shell: Google sign-in + Google Sheets/Drive, standing in for Claude's connectors.
   The app's own code calls window.claude.use("mcp").callTool(server, tool, input) exactly as it does inside Claude. */
(function(){
  /* iPhone app sign-in: Google sends the iPhone app's sign-in back here, so pass it straight on to the app */
  if (/(^|&)state=la-iphone(%7C|\|)/i.test(location.hash.slice(1))) { location.replace("lifeadmin://auth" + location.hash);
    document.addEventListener("DOMContentLoaded", function(){ document.body.innerHTML = '<p style="font:18px system-ui;text-align:center;margin-top:30vh"><a href="lifeadmin://auth' + location.hash.replace(/"/g, "") + '">Back to the Life Admin app</a></p>'; }); return; }
  var CLIENT_ID = window.LA_CLIENT_ID || "";
  var SCOPES = "openid email profile https://www.googleapis.com/auth/drive.file";
  var DARREN = "https://claude.ai/artifact/CwsuuFE2Q9RbHzYv3tapXF";
  var SHARED = "https://claude.ai/artifact/CwsuuFE2Q9RbHzYv3tapXF";
  var HERE = location.origin + location.pathname;
  var CAL = "https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/calendar.calendarlist.readonly";
  /* Gmail, read on the device only (14 Dec). Asked for only from test accounts until Google approves gmail.readonly. */
  var GMS = "https://www.googleapis.com/auth/gmail.readonly";
  var GMAIL_TESTERS = ["djayres1@gmail.com"];
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}

  // 1. Coming back from Google with a token in the URL
  var hp = new URLSearchParams(location.hash.slice(1));
  if (hp.get("access_token")) {
    ls("la_tok", hp.get("access_token"));
    ls("la_exp", String(Date.now() + (Number(hp.get("expires_in")) || 3600) * 1000 - 60000));
    if ((hp.get("scope") || "").indexOf("calendar.events") >= 0) ls("la_cal", "1");
    if ((hp.get("scope") || "").indexOf("calendarlist") >= 0) ls("la_callist", "1");
    if ((hp.get("scope") || "").indexOf("gmail.readonly") >= 0) ls("la_gmail", "1"); else if (hp.get("scope")) ls("la_gmail", null);
    var back = hp.get("state") || "";
    history.replaceState(null, "", HERE + (back && back.charAt(0) === "#" ? back : ""));
  } else if (hp.get("error")) {
    ls("la_silent_failed", "1");
    history.replaceState(null, "", HERE);
  }

  /* Google reviewer route (15 Dec): ?gmailtest turns the Gmail option on for any account on this browser */
  try { if (/[?&]gmailtest/.test(location.search)) ls("la_gmail_try", "1"); } catch(e) {}
  function gmailTester(){ if (/^tla\./.test(location.hostname) || /\/(tla|TLA)\//.test(location.pathname)) return false; return ls("la_gmail_try") === "1" || GMAIL_TESTERS.indexOf((ls("la_email") || "").toLowerCase()) >= 0; }
  function token(){var t=ls("la_tok"),e=Number(ls("la_exp")||0);return t&&e>Date.now()?t:null}
  function signIn(silent, addCal){
    var p = new URLSearchParams({client_id:CLIENT_ID, redirect_uri:HERE, response_type:"token", scope:SCOPES + " " + CAL + (gmailTester() && ls("la_gmail_try") === "1" ? " " + GMS : ""),
      include_granted_scopes:"true", state:location.hash||""});
    var em = ls("la_email");
    if (silent) { p.set("prompt","none"); if (em) p.set("login_hint", em); }
    else { p.set("prompt", em ? "consent" : "select_account consent"); if (em) p.set("login_hint", em); }
    location.href = "https://accounts.google.com/o/oauth2/v2/auth?" + p.toString();
  }
  window.LA_showError = function(msg, withSignIn){
    var go=function(){var sp=document.getElementById("splash");if(sp)sp.remove();
      var d=document.getElementById("laerr")||document.createElement("div");d.id="laerr";
      d.style.cssText="position:fixed;left:12px;right:12px;top:max(12px,env(safe-area-inset-top));z-index:100;background:#fff;color:#7a1414;border-radius:14px;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.25);font:15px/1.45 system-ui,sans-serif";
      d.textContent=msg;
      if(withSignIn){var b=document.createElement("button");b.textContent="Sign in with Google";b.style.cssText="display:block;margin-top:10px;min-height:44px;padding:0 18px;border-radius:22px;border:0;background:#0a6136;color:#fff;font:700 15px system-ui,sans-serif";b.onclick=function(){ls("la_tok",null);ls("la_email",null);ls("la_silent_failed",null);ls("la_reauth_at",null);signIn(false)};d.appendChild(b)}
      document.body.appendChild(d);if(withSignIn){var st=document.getElementById("start");if(st)st.hidden=true}};
    if(document.body)go();else document.addEventListener("DOMContentLoaded",go);
  };
  window.addEventListener("error",function(e){window.LA_showError&&LA_showError("Something went wrong: "+(e.message||"unknown")+" \u2014 please screenshot this for Darren.")});
  window.addEventListener("unhandledrejection",function(e){var r=e.reason||{};if(r.code==="needs_reauth")return;window.LA_showError&&LA_showError("Couldn\u2019t load: "+(r.message||r.code||String(r)).slice(0,160))});
  /* Google Calendar: asked for only the first time someone turns on a reminder */
  window.LA_calReady = function(){ return ls("la_cal") === "1" && ls("la_cal_off") !== "1"; };
  window.LA_calSwitch = function(on){ if (!on) { ls("la_cal_off", "1"); return true; } ls("la_cal_off", null); if (ls("la_cal") === "1") return true; window.LA_calConnect(); return false; };
  window.LA_calConnect = function(){ ls("la_cal_asked", "1"); signIn(false, true); };
  window.LA_gmailTester = gmailTester;
  window.LA_gmailReady = function(){ return ls("la_gmail") === "1" && ls("la_gmail_off") !== "1"; };
  window.LA_gmailConnect = function(){ ls("la_gmail_try", "1"); ls("la_gmail_off", null); signIn(false); };
  /* Settings switch: off just stops Life Admin looking (Google access is removed at myaccount.google.com/permissions); on asks Google if needed */
  window.LA_gmailSwitch = function(on){ if (!on) { ls("la_gmail_off", "1"); return true; } ls("la_gmail_off", null); if (ls("la_gmail") === "1") return true; window.LA_gmailConnect(); return false; };
  window.LA_signOut = function(){ls("la_tok",null);ls("la_exp",null);ls("la_email",null);location.href=HERE};

  // 2. No valid token: try a silent refresh once (no tap needed), otherwise show the sign-in screen
  if (!token()) {
    if (CLIENT_ID && ls("la_email") && !ls("la_silent_failed")) { signIn(true); return; }
    ls("la_silent_failed", null);
    document.addEventListener("DOMContentLoaded", function(){
      var s = document.createElement("div");
      s.id = "gsignin";
      s.innerHTML = '<div class="gs-in"><img src="icon-192.png" alt="" width="96" height="96"><h1>Life Admin</h1>'
        + '<p><b>Less admin. More life.</b><br>Running a household, let\u2019s be honest, is a big mental load. Well, we\u2019re here to get it all sorted and share the load around. We think you\u2019re going to like it.</p>'
        + (CLIENT_ID ? '<button id="gsbtn">Sign in with Google</button>' : '<p><b>Not set up yet:</b> the Google sign-in key hasn’t been added.</p>')
        + '<small>Only you can see your data. It stays in your Google account.</small>'
        + '<p class="gs-priv"><a href="mission.html" target="_blank" rel="noopener">Why we built this</a> &nbsp;·&nbsp; <a href="privacy.html" target="_blank" rel="noopener">Privacy policy</a></p></div>';
      document.body.appendChild(s);
      var b = document.getElementById("gsbtn"); if (b) b.onclick = function(){ signIn(false); };
    });
    window.claude = { use: function(){ return Promise.reject(new Error("signed out")); } };
    return;
  }
  ls("la_silent_failed", null);

  // 3. Google APIs standing in for the Claude connectors
  function api(url, opt){
    opt = opt || {};
    opt.headers = Object.assign({Authorization:"Bearer " + token()}, opt.headers || {});
    return fetch(url, opt).then(function(r){
      if (r.status === 401) { ls("la_tok", null);
        var last = Number(ls("la_reauth_at")||0);
        if (Date.now() - last > 120000) { ls("la_reauth_at", String(Date.now())); signIn(true); }
        else { ls("la_email", null); window.LA_showError && LA_showError("Google sign-in didn\u2019t stick. Tap below to sign in again.", true); }
        throw {code:"needs_reauth", server:"Google"}; }
      if (r.status === 403) { window.LA_showError && LA_showError("Life Admin needs permission to its files in your Google Drive. Tap below, sign in again and tick the Google Drive box on Google\u2019s screen.", true); }
      return r.text().then(function(t){
        var j; try { j = t ? JSON.parse(t) : {}; } catch(e) { j = {raw:t}; }
        if (!r.ok) throw {code:"tool_error", server:"Google", message:(j.error && j.error.message) || ("HTTP " + r.status)};
        return j;
      });
    });
  }
  var SH = "https://sheets.googleapis.com/v4/spreadsheets/", DR = "https://www.googleapis.com/drive/v3/files";
  function enc(s){return encodeURIComponent(s)}
  function driveQ(q){return String(q||"").replace(/\btitle\b/g,"name").replace(/owner\s*=\s*'me'/g,"'me' in owners")}
  function b64ToBlob(b64,type){var bin=atob(b64),a=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:type})}

  var CA = "https://www.googleapis.com/calendar/v3/calendars/primary/events";
  function capi(url, opt){ opt = opt || {}; opt.headers = Object.assign({Authorization:"Bearer " + token()}, opt.headers || {});
    return fetch(url, opt).then(function(r){ return r.text().then(function(t){ var j; try { j = t ? JSON.parse(t) : {}; } catch(e) { j = {}; }
      if (r.status === 401 || r.status === 403) { if (r.status === 403 && /insufficient|scope/i.test((j.error && j.error.message) || "")) ls("la_cal", null); }
      if (!r.ok && !(opt.method === "DELETE" && (r.status === 404 || r.status === 410))) throw {code:"tool_error", server:"Google Calendar", message:(j.error && j.error.message) || ("HTTP " + r.status)};
      return j; }); }); }
  function nextDay(d){ var x = new Date(d + "T12:00:00"); x.setDate(x.getDate() + 1); return x.toISOString().slice(0, 10); }
  var tools = {
    "Google Calendar": {
      insert_event: function(i){ var ev = i.time ? {summary:i.summary, description:i.description || "", start:{dateTime:i.date + "T" + i.time + ":00", timeZone:"Europe/London"}, end:{dateTime:i.date + "T" + i.time + ":00", timeZone:"Europe/London"},
          reminders:{useDefault:false, overrides:[{method:"popup", minutes:0}, {method:"email", minutes:0}]}} : {summary:i.summary, description:i.description || "", start:{date:i.date}, end:{date:nextDay(i.date)}, transparency:"transparent",
          reminders:{useDefault:false, overrides:[{method:"email", minutes:20160}, {method:"popup", minutes:20160}]}};
        if (i.yearly) ev.recurrence = ["RRULE:FREQ=YEARLY"];
        return capi(CA, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(ev)}).then(function(j){ return {id:j.id, link:j.htmlLink}; }); },
      list_calendars: function(){ return fetch("https://www.googleapis.com/calendar/v3/users/me/calendarList?minAccessRole=reader&maxResults=100", {headers:{Authorization:"Bearer " + token()}})
          .then(function(r){ return r.json().then(function(j){ if (!r.ok) { ls("la_callist", null); return {items:[{id:"primary", summary:"My calendar", primary:true}], limited:true}; }
            ls("la_callist", "1"); return {items:(j.items || []).filter(function(c){ return !c.hidden; }).map(function(c){ return {id:c.id, summary:c.summaryOverride || c.summary || "", primary:!!c.primary}; })}; }); }); },
      list_events: function(i){ var u = "https://www.googleapis.com/calendar/v3/calendars/" + encodeURIComponent(i.calendarId) + "/events?singleEvents=true&orderBy=startTime&maxResults=250&timeMin=" + enc(i.timeMin) + "&timeMax=" + enc(i.timeMax) + "&fields=" + enc("items(id,summary,description,start,end,status,recurringEventId,attendees(self,responseStatus))");
          return fetch(u, {headers:{Authorization:"Bearer " + token()}}).then(function(r){ return r.json().then(function(j){ if (!r.ok) throw {code:"tool_error", server:"Google Calendar", message:(j.error && j.error.message) || ("HTTP " + r.status)}; return {items:j.items || []}; }); }); },
      delete_event: function(i){ return capi(CA + "/" + encodeURIComponent(i.eventId), {method:"DELETE"}).then(function(){ return {ok:true}; }); }
    },
    "Gmail": {
      /* Runs in the person's browser: the token and the emails never leave the device */
      /* Full text of the newest message in a thread, for reading a renewal price. Read on the device only. */
      thread_text: function(i){
        var T = "https://gmail.googleapis.com/gmail/v1/users/me/threads/" + encodeURIComponent(i.id) + "?format=full", H = {headers:{Authorization:"Bearer " + token()}};
        var dec = function(d){ try { var b = atob(String(d).replace(/-/g, "+").replace(/_/g, "/")); return decodeURIComponent(escape(b)); } catch (e) { try { return atob(String(d).replace(/-/g, "+").replace(/_/g, "/")); } catch (e2) { return ""; } } };
        var walk = function(p, out){ if (!p) return; if (p.body && p.body.data && /^text\/(plain|html)/.test(p.mimeType || "")) out.push({t:p.mimeType, s:dec(p.body.data)}); (p.parts || []).forEach(function(c){ walk(c, out); }); };
        return fetch(T, H).then(function(r){ return r.json().then(function(j){ if (!r.ok) throw {code:"tool_error", server:"Gmail", message:(j.error && j.error.message) || ("HTTP " + r.status)};
          var ms = j.messages || [], m = ms[ms.length - 1] || {}, out = []; walk(m.payload, out);
          var pl = out.filter(function(x){ return x.t === "text/plain"; }).map(function(x){ return x.s; }).join("\n");
          if (!pl) pl = out.map(function(x){ return x.s.replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&pound;/g, "£").replace(/&#163;/g, "£").replace(/&amp;/g, "&"); }).join("\n");
          return {text:pl.replace(/\s+/g, " ").slice(0, 20000), snippet:m.snippet || ""}; }); });
      },
      search_threads: function(i){
        var G = "https://gmail.googleapis.com/gmail/v1/users/me/messages", H = {headers:{Authorization:"Bearer " + token()}};
        var fail = function(r, j){ if (r.status === 403 || r.status === 401) ls("la_gmail", null); throw {code:"tool_error", server:"Gmail", message:(j.error && j.error.message) || ("HTTP " + r.status)}; };
        return fetch(G + "?maxResults=" + (i.pageSize || 20) + "&q=" + enc(i.query || ""), H).then(function(r){ return r.json().then(function(j){ if (!r.ok) fail(r, j);
          return Promise.all((j.messages || []).map(function(m){ return fetch(G + "/" + m.id + "?format=metadata&metadataHeaders=From&metadataHeaders=Subject&metadataHeaders=Date", H).then(function(r2){ return r2.ok ? r2.json() : null; }).catch(function(){ return null; }); }));
        }); }).then(function(ms){ return {threads:ms.filter(Boolean).map(function(m){ var h = {}; ((m.payload && m.payload.headers) || []).forEach(function(x){ h[x.name.toLowerCase()] = x.value; });
          return {id:m.threadId || m.id, messages:[{date:new Date(+m.internalDate || Date.now()).toISOString().slice(0, 10), sender:h.from || "", subject:h.subject || "", snippet:(m.snippet || "").replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"')}]}; })}; });
      }
    },
    "Google Sheets": {
      get_values: function(i){return api(SH+i.spreadsheetId+"/values/"+enc(i.range)+"?valueRenderOption=FORMATTED_VALUE")},
      update_values: function(i){return api(SH+i.spreadsheetId+"/values/"+enc(i.range)+"?valueInputOption=USER_ENTERED",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({values:i.values})})},
      get_spreadsheet: function(i){var f=Array.isArray(i.fields)?i.fields.join(","):(i.fields||"");return api(SH+i.spreadsheetId+(f?"?fields="+enc(f):""))},
      update_spreadsheet: function(i){return api(SH+i.spreadsheetId+":batchUpdate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({requests:i.requests})})}
    },
    "Google Drive": {
      search_files: function(i){return api(DR+"?q="+enc(driveQ(i.query))+"&pageSize="+(i.pageSize||10)+"&fields="+enc("files(id,name,webViewLink)")+"&supportsAllDrives=true").then(function(j){return {files:(j.files||[]).map(function(f){return {id:f.id,title:f.name,viewUrl:f.webViewLink}})}})},
      trash_file: function(i){return api(DR+"/"+i.fileId+"?supportsAllDrives=true",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({trashed:true})}).then(function(){return {ok:true}})},
      create_file: function(i){
        var meta = {name:i.title, mimeType:i.contentMimeType}; if (i.parentId) meta.parents = [i.parentId];
        var c = i.base64Content;
        if (!c) return api(DR+"?fields=id,webViewLink",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(meta)}).then(function(j){return {id:j.id,viewUrl:j.webViewLink}});
        var blob = (c && c.$file) ? c.$file.data : b64ToBlob(c, i.contentMimeType || "application/octet-stream");
        var fd = new FormData();
        fd.append("metadata", new Blob([JSON.stringify(meta)],{type:"application/json"}));
        fd.append("file", blob);
        return api("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,webViewLink",{method:"POST",body:fd}).then(function(j){return {id:j.id,viewUrl:j.webViewLink}});
      }
    }
  };
  // Google Picker: lets someone who already has a tracker point Life Admin at it once (narrow "files you use with this app" permission)
  var PICKER_KEY = window.LA_PICKER_KEY || "", APP_ID = String(CLIENT_ID).split("-")[0];
  function loadPicker(){ return new Promise(function(ok, no){
    if (window.google && google.picker) return ok();
    var s = document.createElement("script"); s.src = "https://apis.google.com/js/api.js";
    s.onload = function(){ gapi.load("picker", {callback: ok, onerror: no}); }; s.onerror = no; document.head.appendChild(s); }); }
  window.LA_pickFile = PICKER_KEY ? function(opts){ opts = opts || {};
    return loadPicker().then(function(){ return new Promise(function(ok){
      var v = new google.picker.DocsView(opts.folder ? google.picker.ViewId.FOLDERS : google.picker.ViewId.SPREADSHEETS).setMode(google.picker.DocsViewMode.LIST);
      if (opts.folder) v.setSelectFolderEnabled(true); if (opts.query) v.setQuery(opts.query);
      new google.picker.PickerBuilder().addView(v).setOAuthToken(token()).setDeveloperKey(PICKER_KEY).setAppId(APP_ID)
        .setTitle(opts.title || "Pick your Life Admin Tracker")
        .setCallback(function(d){ if (d.action === google.picker.Action.PICKED) ok(d.docs[0].id); else if (d.action === google.picker.Action.CANCEL) ok(null); })
        .build().setVisible(true); }); }); } : null;
  var mcp = {
    callTool: function(server, tool, input){
      var s = tools[server], f = s && s[tool];
      if (!f) return Promise.reject({code:"needs_claude", server:server, message:"That runs through Claude"});
      return f(input||{}).then(function(p){return {payload:p}});
    },
    listTools: function(){ return Promise.resolve({fileArgs:true}); },
    watchTool: function(){ return function(){}; }
  };
  window.claude = { use: function(cap){ return cap === "mcp" ? Promise.resolve(mcp) : Promise.reject(new Error("not here")); } };

  // 4. AI jobs (email sweep, statements, price checks) still run in Claude: open the right Claude page for them
  window.LA_openClaude = function(what){
    var em = (ls("la_email")||"").toLowerCase();
    var url = window.LA_CLAUDE_URL || (em === "djayres1@gmail.com" ? DARREN : SHARED);
    var m = document.getElementById("msg");
    var w = null; try { w = window.open(url, "_blank"); } catch (e) {}
    if (m) { m.innerHTML = what + " use Claude’s AI, which runs in the Claude app for now. " + (w ? "I’ve opened Life Admin in Claude. It starts sweeping straight away; when it says it’s done, come back here and the results will be waiting." : "") + ' <a href="' + url + '" target="_blank" rel="noopener" style="font-weight:700;color:#0f3d24">Open Life Admin in Claude</a>'; try { m.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {} }
  };

  // 5. Remember who signed in (for the silent refresh and the right Claude link)
  if (!ls("la_email") || !ls("la_name")) api("https://www.googleapis.com/oauth2/v3/userinfo").then(function(u){
    if (u.email) ls("la_email", u.email);
    if (u.given_name && !ls("la_name")) { ls("la_name", u.given_name); try{window.dispatchEvent(new CustomEvent("la-name",{detail:u.given_name}))}catch(e){} }
  }).catch(function(){});
})();

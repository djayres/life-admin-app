/* Life Admin for iPhone: the small extra layer that only runs inside the iPhone app. */
(function(){
  window.LA_IPHONE = 1;
  var C = window.Capacitor, P = (C && C.Plugins) || {};
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
  var HOME = location.origin + location.pathname;

  /* Google sign-in through Apple's secure sign-in sheet */
  window.LA_REDIRECT = "https://wearelifeadmin.com/";
  window.LA_nativeAuth = function(url, silent){
    if (!P.LAAuth) { window.LA_showError && LA_showError("Sign-in isn't available in this build yet."); return; }
    P.LAAuth.start({url: url}).then(function(r){
      var h = (r.url.split("#")[1] || r.url.split("?")[1] || "");
      var q = new URLSearchParams(h); var st = q.get("state") || "";
      q.set("state", st.replace(/^la-iphone\|/, ""));
      history.replaceState(null, "", HOME + "#" + q.toString()); location.reload();
    }).catch(function(){
      if (silent) { ls("la_silent_failed", "1"); location.replace(HOME); }
    });
  };

  /* Reminders on the phone itself, as well as in Google Calendar */
  var asked = false;
  function nid(s){ var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h) || 1; }
  window.LA_notify = function(i){
    var LN = P.LocalNotifications; if (!LN || !i || !i.date) return;
    var at = i.time ? new Date(i.date + "T" + i.time + ":00") : new Date(i.date + "T09:00:00");
    if (!i.time) at.setDate(at.getDate() - 14);
    if (i.yearly) while (at < new Date()) at.setFullYear(at.getFullYear() + 1);
    if (at < new Date()) return;
    var go = function(){ return LN.schedule({notifications:[{id: nid((i.summary||"") + i.date + (i.time||"")), title: i.time ? (i.summary||"Reminder") : "Coming up in 2 weeks", body: i.time ? "Life Admin reminder" : (i.summary||""), schedule:{at: at, allowWhileIdle: true}}]}); };
    (asked ? Promise.resolve() : LN.requestPermissions().then(function(){ asked = true; })).then(go).catch(function(){});
  };
  /* Face ID lock: on when the app opens, and again after 2 minutes away */
  var A = P.LAAuth, kind = "none", locked = false, away = 0;
  function cover(on){
    var c = document.getElementById("laLock");
    if (!on) { if (c) c.remove(); return; }
    if (c) return;
    c = document.createElement("div"); c.id = "laLock";
    c.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:#0fb5ae;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;font:600 18px system-ui,sans-serif;color:#fff";
    c.innerHTML = '<img src="icon-192.png" width="96" height="96" style="border-radius:22px" alt=""><button style="min-height:48px;padding:0 26px;border-radius:24px;border:0;background:#fff;color:#0a6136;font:700 17px system-ui,sans-serif">Unlock Life Admin</button>';
    c.querySelector("button").onclick = unlock;
    (document.body || document.documentElement).appendChild(c);
  }
  function unlock(){
    if (!A) return cover(false);
    A.unlock({reason:"Unlock Life Admin"}).then(function(r){ if (r.ok) { locked = false; cover(false); } });
  }
  function lockNow(){ if (ls("la_faceid") === "1" && kind !== "none") { locked = true; cover(true); unlock(); } }
  if (A) A.lockKind().then(function(r){ kind = r.kind; lockNow(); }).catch(function(){});
  if (P.App) P.App.addListener("appStateChange", function(st){
    if (!st.isActive) { away = Date.now(); return; }
    if (away && Date.now() - away > 120000 && !locked) lockNow();
  });
  /* the switch for it, in Settings */
  new MutationObserver(function(){
    if (!A || kind === "none" || document.getElementById("sFace")) return;
    var h = [].slice.call(document.querySelectorAll(".sgrp h3")).filter(function(x){ return x.textContent === "Notifications"; })[0];
    if (!h) return;
    var name = kind === "face" ? "Face ID" : kind === "touch" ? "Touch ID" : "your passcode";
    var g = document.createElement("div"); g.className = "sgrp";
    g.innerHTML = '<h3>Privacy</h3><div class="slist"><label class="srow"><span>Lock with ' + name + '<small>Asks when you open Life Admin</small></span><input type="checkbox" class="tgl" id="sFace"' + (ls("la_faceid") === "1" ? " checked" : "") + '></label></div>';
    h.parentNode.parentNode.insertBefore(g, h.parentNode);
    var t = g.querySelector("#sFace");
    t.onchange = function(){
      if (!t.checked) { ls("la_faceid", null); return; }
      A.unlock({reason:"Turn on " + name + " for Life Admin"}).then(function(r){ if (r.ok) ls("la_faceid", "1"); else t.checked = false; });
    };
  }).observe(document.documentElement, {childList:true, subtree:true});

  /* Share a bank statement PDF to Life Admin from any app */
  function takeFile(url){
    if (!url || !/^file:/i.test(url) || !/\.pdf$/i.test(url.split("?")[0])) return;
    var tries = 0;
    (function wait(){
      var inp = document.getElementById("pdf");
      if (!inp || document.getElementById("gsignin") || document.getElementById("splash")) { if (++tries < 120) setTimeout(wait, 500); return; }
      fetch(C.convertFileSrc(url)).then(function(r){ return r.blob(); }).then(function(b){
        var name = decodeURIComponent(url.split("/").pop());
        var dt = new DataTransfer(); dt.items.add(new File([b], name, {type:"application/pdf"}));
        inp.files = dt.files; inp.dispatchEvent(new Event("change", {bubbles:true}));
        var card = document.getElementById("dropz"); if (card && card.scrollIntoView) card.scrollIntoView({behavior:"smooth", block:"center"});
      }).catch(function(){ window.LA_showError && LA_showError("Couldn't open that PDF. Try sharing it again."); });
    })();
  }
  if (P.App) {
    P.App.addListener("appUrlOpen", function(e){ takeFile(e.url); });
    P.App.getLaunchUrl().then(function(r){ if (r && r.url) takeFile(r.url); }).catch(function(){});
  }
})();

/* Life Admin: Share list. Shared lists that live on a small Cloudflare server (api.wearelifeadmin.com),
   so the people you invite by WhatsApp can add, comment and take things on without an account.
   Used by the Share list tab in the app and by l.html, the page an invite link opens. */
(function () {
  "use strict";
  var API = window.LA_LISTS_API || "https://api.wearelifeadmin.com";
  var TEAL = "#0fb5ae";
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function req(method, path, body, key) {
    var h = { "Content-Type": "application/json" }; if (key) h["X-List-Key"] = key;
    return fetch(API + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined, cache: "no-store" })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) { var e = new Error(j.error || ("Error " + r.status)); e.status = r.status; throw e; } return j; }); });
  }
  function me() { var n = ls("la_name") || ls("lal_name") || ""; return String(n).trim().split(/\s+/)[0] || ""; }
  function setMe(n) { n = String(n || "").trim().slice(0, 40); if (n) ls("lal_name", n); return n; }
  function link(id) {
    var base = /(^|\.)wearelifeadmin\.com$/.test(location.hostname) ? location.origin + "/" : "https://wearelifeadmin.com/";
    return base + "l.html#" + id;
  }
  /* Turn typed or spoken text into list items: new lines, commas, full stops, the word "next",
     and spoken numbering like "present 1 ... present 2 ..." all start a new item. */
  function split(text) {
    var t = " " + String(text || "") + " ";
    t = t.replace(/\b(?:present|item|number|thing|gift|idea|job|task)\s*(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten)\b\s*(?:is|was)?\s*[:.,\-–]?/gi, "\n");
    t = t.replace(/\b(?:next one|next|new item)\b/gi, "\n");
    return t.split(/[\n;,]|\.(?=\s|$)/).map(function (s) { return s.replace(/^[\s\-–•*\d.)]+/, "").replace(/\s+/g, " ").trim(); })
      .filter(function (s) { return s.length > 1 || /\w/.test(s); })
      .map(function (s) { return s.charAt(0).toUpperCase() + s.slice(1); }).slice(0, 50);
  }
  var LAL = {
    api: API, me: me, setMe: setMe, link: link, split: split, esc: esc,
    create: function (o) { return req("POST", "/lists", { title: o.title, note: o.note || "", items: o.items || [], by: o.by || me() || "Someone" }); },
    get: function (id) { return req("GET", "/lists/" + id); },
    join: function (id, by) { return req("POST", "/lists/" + id + "/join", { by: by }); },
    add: function (id, texts, by) { return req("POST", "/lists/" + id + "/items", { texts: texts, by: by || me() }); },
    patch: function (id, iid, o) { o.by = o.by || me(); return req("PATCH", "/lists/" + id + "/items/" + iid, o); },
    remove: function (id, iid) { return req("DELETE", "/lists/" + id + "/items/" + iid); },
    comment: function (id, iid, text, by) { return req("POST", "/lists/" + id + "/items/" + iid + "/comments", { text: text, by: by || me() }); },
    rename: function (id, title) { return req("PATCH", "/lists/" + id, { title: title }); },
    destroy: function (id, key) { return req("DELETE", "/lists/" + id, null, key); }
  };

  /* ---------- look ---------- */
  var CSS = ".lal{font-family:Inter,'Inter Tight',system-ui,sans-serif;color:#111}" +
    ".lal .lal-back{background:none;border:0;padding:6px 0;font:500 15px inherit;color:#555;cursor:pointer}" +
    ".lal h2.lal-t{font:500 30px/1.1 'Inter Tight',Inter,sans-serif;letter-spacing:-.035em;margin:6px 0 4px;color:#111;word-break:break-word}" +
    ".lal .lal-who{color:#666;font-weight:300;font-size:15px;margin:0 0 6px}.lal .lal-note{color:#444;font-weight:300;font-size:15px;line-height:1.45;margin:6px 0 10px;white-space:pre-wrap}" +
    ".lal .lal-inv{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 16px}" +
    ".lal .lal-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid #ddd;background:#fff;color:#111;font:500 15px Inter,sans-serif;cursor:pointer;text-decoration:none}" +
    ".lal .lal-btn.teal{background:" + TEAL + ";border-color:" + TEAL + ";color:#fff;font-weight:600}.lal .lal-btn.dark{background:#111;border-color:#111;color:#fff}.lal .lal-btn:disabled{opacity:.5}" +
    ".lal .lal-add{display:flex;gap:8px;align-items:flex-end;margin:4px 0 4px}.lal .lal-add textarea{flex:1;min-width:0;min-height:48px;max-height:160px;border:1px solid #ddd;border-radius:24px;padding:13px 16px;font:400 16px/1.35 Inter,sans-serif;resize:none;background:#fff;color:#111}" +
    ".lal .lal-mic{flex:none;width:48px;height:48px;border-radius:50%;border:0;background:" + TEAL + ";color:#fff;display:grid;place-items:center;cursor:pointer}.lal .lal-mic.on{background:#e8457a;animation:lalp 1s infinite}@keyframes lalp{50%{transform:scale(1.08)}}" +
    ".lal .lal-tip{color:#777;font-weight:300;font-size:13px;margin:4px 4px 14px}.lal .lal-msg{color:#08807a;font-size:14px;min-height:0;margin:4px 4px 8px}" +
    ".lal .lal-it{background:#fff;border:1px solid #eee;border-radius:20px;padding:14px 14px 12px;margin:0 0 10px;box-shadow:0 2px 10px rgba(0,0,0,.03)}" +
    ".lal .lal-row{display:flex;gap:12px;align-items:flex-start}.lal .lal-ck{flex:none;width:26px;height:26px;border-radius:50%;border:1.5px solid #bbb;background:#fff;cursor:pointer;margin-top:1px;display:grid;place-items:center;color:#fff;font-size:15px;padding:0}" +
    ".lal .lal-it.done .lal-ck{background:#111;border-color:#111}.lal .lal-it.done .lal-tx{text-decoration:line-through;color:#999}" +
    ".lal .lal-tx{flex:1;min-width:0;font-size:17px;line-height:1.35;word-break:break-word}.lal .lal-meta{display:block;color:#888;font-weight:300;font-size:13px;margin-top:3px}" +
    ".lal .lal-chip{display:inline-block;margin-top:7px;background:#e6f8f7;color:#08807a;border-radius:999px;padding:3px 11px;font-size:13px;font-weight:600}" +
    ".lal .lal-acts{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 0 38px}.lal .lal-acts .lal-btn{min-height:34px;padding:0 12px;font-size:13.5px;gap:5px}.lal .lal-acts .lal-btn svg{width:15px;height:15px}" +
    ".lal .lal-cm{margin:10px 0 0 38px;border-left:2px solid #eee;padding-left:12px}.lal .lal-c{font-size:15px;margin:0 0 8px;line-height:1.4}.lal .lal-c b{font-weight:600}.lal .lal-c span{color:#999;font-size:12px;margin-left:6px}" +
    ".lal .lal-cin{display:flex;gap:6px}.lal .lal-cin input{flex:1;min-width:0;min-height:40px;border:1px solid #ddd;border-radius:20px;padding:0 14px;font:400 15px Inter,sans-serif}" +
    ".lal h3.lal-h{font:500 13px Inter,sans-serif;text-transform:uppercase;letter-spacing:.1em;color:#888;margin:22px 4px 10px}" +
    ".lal .lal-empty{color:#777;font-weight:300;text-align:center;padding:24px 10px}.lal .lal-foot{margin:26px 0 10px;text-align:center}.lal .lal-foot button{background:none;border:0;color:#b4235a;font:500 14px Inter,sans-serif;cursor:pointer}";
  function css() { if (document.getElementById("lal-css")) return; var s = document.createElement("style"); s.id = "lal-css"; s.textContent = CSS; document.head.appendChild(s); }
  var MIC = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg>';
  var WA = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
  function ago(t) { var s = (Date.now() - t) / 1000; if (s < 90) return "just now"; if (s < 3600) return Math.round(s / 60) + " min ago"; if (s < 86400) return Math.round(s / 3600) + " h ago"; return new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" }); }
  function names(arr) { arr = arr || []; if (arr.length <= 1) return arr.join(""); return arr.slice(0, -1).join(", ") + " and " + arr[arr.length - 1]; }
  function wa(text) { location.href = "https://wa.me/?text=" + encodeURIComponent(text); }

  /* microphone: speech goes into the box; you check it, then Add */
  var REC = null;
  function mic(btn, box, msg) {
    var S = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!S) { box.focus(); msg("Tap the microphone on your keyboard to talk your list in. Say \"next\" between things."); return; }
    if (REC) { REC.stop(); return; }
    var start = box.value ? box.value.replace(/\s*$/, "") + "\n" : "";
    try {
      REC = new S(); REC.lang = "en-GB"; REC.interimResults = true; REC.continuous = true;
      REC.onresult = function (e) { var s = ""; for (var i = 0; i < e.results.length; i++) s += e.results[i][0].transcript + (e.results[i].isFinal ? " " : ""); box.value = start + s.trim(); box.dispatchEvent(new Event("input")); };
      REC.onerror = function (e) { REC = null; btn.classList.remove("on"); msg(/not-allowed/.test(e.error) ? "The microphone isn't allowed here. Use the microphone on your keyboard instead." : "Didn't catch that. Try again."); };
      REC.onend = function () { REC = null; btn.classList.remove("on"); if (box.value.trim()) msg("Check it looks right, then tap Add."); };
      REC.start(); btn.classList.add("on"); msg("Listening… say \"next\" between things. Tap the microphone again to stop.");
    } catch (e) { REC = null; box.focus(); msg("Tap the microphone on your keyboard to talk your list in."); }
  }

  /* ---------- one list, live ---------- */
  LAL.mount = function (el, id, opts) {
    opts = opts || {}; css();
    var L = null, open = {}, timer = null, dead = false, busy = false;
    el.classList.add("lal");
    function who() { return (opts.me && opts.me()) || me(); }
    function msg(t) { var m = el.querySelector(".lal-msg"); if (m) m.textContent = t || ""; }
    function typing() { var a = document.activeElement; return a && el.contains(a) && (a.tagName === "INPUT" || a.tagName === "TEXTAREA") && a.value; }
    function item(it) {
      var cm = it.comments || [], o = open[it.id];
      var meta = "Added by " + esc(it.by) + (it.done && it.doneBy ? " · ticked off by " + esc(it.doneBy) : "");
      return '<div class="lal-it' + (it.done ? " done" : "") + '" data-iid="' + it.id + '"><div class="lal-row"><button class="lal-ck" data-a="done" aria-label="' + (it.done ? "Not done" : "Done") + '">' + (it.done ? "✓" : "") + '</button>' +
        '<div class="lal-tx">' + esc(it.text) + '<span class="lal-meta">' + meta + '</span>' + (it.taker ? '<span class="lal-chip">' + esc(it.taker) + "'s got this</span>" : "") + "</div></div>" +
        '<div class="lal-acts">' + (it.done ? "" : it.taker ? (it.taker.toLowerCase() === who().toLowerCase() ? '<button class="lal-btn" data-a="untake">Give it back</button>' : "") : '<button class="lal-btn dark" data-a="take">I\'ll take it</button><button class="lal-btn teal" data-a="ask">' + WA + "Ask</button>") +
        '<button class="lal-btn" data-a="cm">' + (cm.length ? "Comments (" + cm.length + ")" : "Comment") + "</button>" + (o ? '<button class="lal-btn" data-a="del">Remove</button>' : "") + "</div>" +
        (o ? '<div class="lal-cm">' + cm.map(function (c) { return '<p class="lal-c"><b>' + esc(c.by) + "</b> " + esc(c.text) + "<span>" + ago(c.at) + "</span></p>"; }).join("") +
          '<div class="lal-cin"><input placeholder="Write a comment" aria-label="Comment"><button class="lal-btn dark" data-a="say">Send</button></div></div>' : "") + "</div>";
    }
    function paint() {
      if (!L) return;
      var keep = {}; el.querySelectorAll("textarea,input").forEach(function (x, i) { keep[i] = x.value; });
      var todo = L.items.filter(function (x) { return !x.done; }), done = L.items.filter(function (x) { return x.done; });
      el.innerHTML = (opts.onBack ? '<button class="lal-back" data-a="back">‹ All lists</button>' : "") +
        '<h2 class="lal-t">' + esc(L.title) + "</h2>" +
        '<p class="lal-who">' + (L.members.length > 1 ? "With " + esc(names(L.members)) : "Started by " + esc(L.owner)) + "</p>" +
        (L.note ? '<p class="lal-note">' + esc(L.note) + "</p>" : "") +
        '<div class="lal-inv"><button class="lal-btn teal" data-a="invite">' + WA + 'Invite by WhatsApp</button><button class="lal-btn" data-a="copy">Copy link</button></div>' +
        (opts.extra ? opts.extra(L) : "") +
        '<div class="lal-add"><button class="lal-mic" data-a="mic" aria-label="Talk your list in">' + MIC + '</button><textarea rows="1" placeholder="Add to the list" aria-label="Add to the list"></textarea><button class="lal-btn dark" data-a="add">Add</button></div>' +
        '<p class="lal-tip">Type or tap the microphone. Commas, new lines or saying "next" make separate items.</p><p class="lal-msg"></p>' +
        (todo.length ? todo.map(item).join("") : '<p class="lal-empty">Nothing on the list yet. Add the first thing above.</p>') +
        (done.length ? '<h3 class="lal-h">Done</h3>' + done.map(item).join("") : "") +
        (opts.key && opts.key() ? '<div class="lal-foot"><button data-a="destroy">Delete this list for everyone</button></div>' : "");
      el.querySelectorAll("textarea,input").forEach(function (x, i) { if (keep[i]) x.value = keep[i]; });
      var ta = el.querySelector("textarea"); if (ta) ta.addEventListener("input", function () { ta.style.height = "auto"; ta.style.height = Math.min(160, ta.scrollHeight) + "px"; });
    }
    function set(l) { L = l; paint(); if (opts.onChange) opts.onChange(l); }
    function load() {
      if (dead || busy) return Promise.resolve();
      return LAL.get(id).then(function (l) { if (!L || l.v !== L.v) { if (typing() && L) { L = l; return; } set(l); } })
        .catch(function (e) { if (e.status === 404) { dead = true; el.innerHTML = (opts.onBack ? '<button class="lal-back" data-a="back">‹ All lists</button>' : "") + '<p class="lal-empty">This list has been deleted.</p>'; if (opts.onGone) opts.onGone(id); } else if (!L) el.innerHTML = '<p class="lal-empty">Couldn\'t load the list. Check your signal and try again.</p>'; });
    }
    function act(p) { busy = true; return p.then(function (l) { busy = false; set(l); }).catch(function (e) { busy = false; msg(e.message === "Failed to fetch" ? "No connection. Try again in a moment." : e.message); }); }
    el.onclick = function (e) {
      var b = e.target.closest("[data-a]"); if (!b || !el.contains(b)) return;
      var a = b.dataset.a, card = b.closest("[data-iid]"), iid = card && card.dataset.iid, it = L && iid ? L.items.filter(function (x) { return x.id === iid; })[0] : null;
      if (a === "back") { stop(); return opts.onBack(); }
      if (!L) return;
      if (a === "mic") return mic(b, el.querySelector("textarea"), msg);
      if (a === "add") { if (REC) REC.stop(); var ta = el.querySelector("textarea"), xs = split(ta.value); if (!xs.length) { ta.focus(); return; } ta.value = ""; ta.style.height = ""; return act(LAL.add(id, xs, who())).then(function () { msg(xs.length > 1 ? xs.length + " things added." : ""); }); }
      if (a === "invite") return wa("I've started a list: *" + L.title + "*. Add your ideas, comment, or take something off my plate here 👇\n" + link(id) + "\n\n(It's on Life Admin. No app or sign-up needed.)");
      if (a === "copy") { try { navigator.clipboard.writeText(link(id)); msg("Link copied."); } catch (er) { msg(link(id)); } return; }
      if (a === "destroy") { if (!confirmDel(b)) return; return LAL.destroy(id, opts.key()).then(function () { stop(); if (opts.onDeleted) opts.onDeleted(id); }).catch(function (er) { msg(er.message); }); }
      if (!it) return;
      if (a === "done") return act(LAL.patch(id, iid, { done: !it.done, by: who() }));
      if (a === "take") return act(LAL.patch(id, iid, { taker: who(), by: who() }));
      if (a === "untake") return act(LAL.patch(id, iid, { taker: "", by: who() }));
      if (a === "ask") return wa("Hi! Could you take this one off me?\n\n*" + it.text + "*\n\nIt's on our list \"" + L.title + "\". If you can, open it and tap *I'll take this* 💚\n" + link(id));
      if (a === "cm") { open[iid] = !open[iid]; paint(); if (open[iid]) { var i2 = el.querySelector('[data-iid="' + iid + '"] .lal-cin input'); if (i2) i2.focus(); } return; }
      if (a === "del") { if (!confirmDel(b)) return; delete open[iid]; return act(LAL.remove(id, iid)); }
      if (a === "say") { var inp = card.querySelector(".lal-cin input"), t = inp.value.trim(); if (!t) { inp.focus(); return; } inp.value = ""; return act(LAL.comment(id, iid, t, who())); }
    };
    el.onkeydown = function (e) { if (e.key === "Enter" && e.target.matches(".lal-cin input")) { e.preventDefault(); var s = e.target.parentNode.querySelector('[data-a="say"]'); if (s) s.click(); } };
    function confirmDel(b) { if (b.dataset.sure) return true; b.dataset.sure = "1"; var old = b.textContent; b.textContent = "Tap again to confirm"; setTimeout(function () { if (b.isConnected) { delete b.dataset.sure; b.textContent = old; } }, 3000); return false; }
    function tick() { if (!el.isConnected) return stop(); if (document.visibilityState === "visible") load(); }
    function stop() { clearInterval(timer); timer = null; if (REC) try { REC.stop(); } catch (e) {} }
    el.innerHTML = '<p class="lal-empty">Loading the list…</p>';
    load(); timer = setInterval(tick, 6000);
    return { stop: stop, reload: load, paint: paint, get list() { return L; } };
  };
  window.LAL = LAL;
})();

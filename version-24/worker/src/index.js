// Life Admin "Share list" API. Each list lives in its own Durable Object, so edits from several people never clash.
// Anyone with a list's id (a long random code in the invite link) can read and add to it. Only the creator's key can delete it.
import { handleMcpRoutes, AuthDO } from "./mcp.js";
export { AuthDO };
const ORIGINS = [/^https:\/\/(www\.|tla\.)?wearelifeadmin\.com$/, /^https:\/\/djayres\.github\.io$/, /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/, /^https:\/\/[a-z0-9-]+\.claudeusercontent\.com$/, /^capacitor:\/\/localhost$/];
const cors = (req) => {
  const o = req.headers.get("Origin") || "";
  return { "Access-Control-Allow-Origin": ORIGINS.some(r => r.test(o)) ? o : "https://wearelifeadmin.com",
    "Access-Control-Allow-Methods": "GET,POST,PATCH,DELETE,OPTIONS", "Access-Control-Allow-Headers": "Content-Type,X-List-Key", "Access-Control-Max-Age": "86400", "Vary": "Origin" };
};
const json = (req, body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...cors(req) } });
const rid = (n = 22) => { const a = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789", b = crypto.getRandomValues(new Uint8Array(n)); return [...b].map(x => a[x % a.length]).join(""); };
const clip = (s, n) => String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n);

export default {
  async fetch(req, env) {
    const u = new URL(req.url), p = u.pathname.split("/").filter(Boolean);
    { const m = await handleMcpRoutes(req, env, u); if (m) return m; }   // Life Admin connector (mcp.js)
    if (req.method === "OPTIONS") return new Response(null, { headers: cors(req) });
    if (!p.length) return json(req, { ok: true, service: "Life Admin share lists" });
    if (p[0] === "y" && p[1]) return yesPage(req, env, p[1]);
    if (p[0] === "asks") return asks(req, env, p);
    if (p[0] !== "lists") return json(req, { error: "not found" }, 404);
    try {
      if (p.length === 1 && req.method === "POST") {            // create a list
        const id = rid(), key = rid(28), b = await req.json().catch(() => ({}));
        const stub = env.LIST.get(env.LIST.idFromName(id));
        const r = await stub.fetch("https://do/create", { method: "POST", body: JSON.stringify({ ...b, id, key }) });
        return json(req, await r.json(), r.status);
      }
      if (!/^[A-Za-z0-9]{16,40}$/.test(p[1] || "")) return json(req, { error: "bad list" }, 400);
      const stub = env.LIST.get(env.LIST.idFromName(p[1]));
      const r = await stub.fetch("https://do/" + p.slice(2).join("/"), { method: req.method, headers: { "X-List-Key": req.headers.get("X-List-Key") || "" }, body: ["GET", "HEAD"].includes(req.method) ? undefined : await req.text() });
      return json(req, await r.json(), r.status);
    } catch (e) { return json(req, { error: "server", detail: String(e && e.message || e).slice(0, 200) }, 500); }
  }
};

export class ListDO {
  constructor(state) { this.s = state.storage; }
  async load() { return (await this.s.get("list")) || null; }
  async save(l) { l.updated = Date.now(); l.v = (l.v || 0) + 1; await this.s.put("list", l); return l; }
  view(l) { const { key, ...rest } = l; return rest; }
  async fetch(req) {
    const u = new URL(req.url), p = u.pathname.split("/").filter(Boolean), m = req.method;
    const body = m === "GET" ? {} : await req.json().catch(() => ({}));
    const ok = (l) => new Response(JSON.stringify(this.view(l)), { status: 200 });
    const err = (e, s) => new Response(JSON.stringify({ error: e }), { status: s });
    if (p[0] === "create") {
      if (await this.load()) return err("exists", 409);
      const who = clip(body.by, 40) || "Someone";
      const l = { id: body.id, key: body.key, title: clip(body.title, 80) || "Our list", note: clip(body.note, 600), owner: who, created: Date.now(), members: [who], items: [] };
      for (const t of (Array.isArray(body.items) ? body.items : []).slice(0, 50)) { const x = clip(t, 300); if (x) l.items.push({ id: rid(10), text: x, by: who, at: Date.now(), done: false, taker: "", comments: [] }); }
      await this.save(l); return new Response(JSON.stringify({ ...this.view(l), key: l.key }), { status: 200 });
    }
    const l = await this.load(); if (!l) return err("gone", 404);
    const who = clip(body.by, 40);
    const meet = () => { if (who && !l.members.some(x => x.toLowerCase() === who.toLowerCase())) l.members.push(who); };
    if (!p.length) {
      if (m === "GET") return ok(l);
      if (m === "PATCH") { if (body.title) l.title = clip(body.title, 80); if (body.note != null) l.note = clip(body.note, 600); return ok(await this.save(l)); }
      if (m === "DELETE") { if (req.headers.get("X-List-Key") !== l.key) return err("only the person who started the list can delete it", 403); await this.s.deleteAll(); return new Response(JSON.stringify({ deleted: true })); }
    }
    if (p[0] === "join" && m === "POST") { if (!who) return err("name needed", 400); meet(); return ok(await this.save(l)); }
    if (p[0] === "items") {
      if (p.length === 1 && m === "POST") {
        if (l.items.length >= 300) return err("this list is full", 400);
        meet(); const texts = (Array.isArray(body.texts) ? body.texts : [body.text]).map(t => clip(t, 300)).filter(Boolean).slice(0, 50);
        for (const t of texts) l.items.push({ id: rid(10), text: t, by: who || "Someone", at: Date.now(), done: false, taker: "", comments: [] });
        return ok(await this.save(l));
      }
      const it = l.items.find(x => x.id === p[1]); if (!it) return err("item gone", 404);
      if (p.length === 2 && m === "PATCH") {
        meet();
        if (body.text != null) it.text = clip(body.text, 300) || it.text;
        if (body.done != null) { it.done = !!body.done; it.doneBy = it.done ? (who || "") : ""; it.doneAt = it.done ? Date.now() : 0; }
        if (body.taker != null) { it.taker = clip(body.taker, 40); it.takenAt = it.taker ? Date.now() : 0; }
        if (body.asked != null) it.asked = clip(body.asked, 40);
        return ok(await this.save(l));
      }
      if (p.length === 2 && m === "DELETE") { l.items = l.items.filter(x => x !== it); return ok(await this.save(l)); }
      if (p[2] === "comments" && m === "POST") {
        const t = clip(body.text, 500); if (!t) return err("empty", 400); meet();
        it.comments = (it.comments || []).concat([{ by: who || "Someone", text: t, at: Date.now() }]).slice(-60);
        return ok(await this.save(l));
      }
    }
    return err("not found", 404);
  }
}

/* ---------- Share me answers: "Can you take this one?" -> Yes / Not this time / Done ---------- */
const askStub = (env, id) => env.ASK.get(env.ASK.idFromName(id));
async function asks(req, env, p) {
  try {
    if (p.length === 1 && req.method === "POST") {
      const b = await req.json().catch(() => ({})), id = rid(8);
      const r = await askStub(env, id).fetch("https://do/create", { method: "POST", body: JSON.stringify({ ...b, id }) });
      return json(req, await r.json(), r.status);
    }
    if (p.length === 1 && req.method === "GET") {           // bulk status for the app: /asks?ids=a,b,c
      const ids = (new URL(req.url).searchParams.get("ids") || "").split(",").filter(x => /^[A-Za-z0-9]{6,16}$/.test(x)).slice(0, 60);
      const out = {};
      await Promise.all(ids.map(async id => { const r = await askStub(env, id).fetch("https://do/"); if (r.ok) { const a = await r.json(); out[id] = { status: a.status, at: a.at, doneAt: a.doneAt }; } else out[id] = { status: "gone" }; }));
      return json(req, out);
    }
    if (!/^[A-Za-z0-9]{6,16}$/.test(p[1] || "")) return json(req, { error: "bad ask" }, 400);
    const r = await askStub(env, p[1]).fetch("https://do/" + p.slice(2).join("/"), { method: req.method, body: req.method === "GET" ? undefined : await req.text() });
    return json(req, await r.json(), r.status);
  } catch (e) { return json(req, { error: "server", detail: String(e && e.message || e).slice(0, 200) }, 500); }
}
export class AskDO {
  constructor(state) { this.s = state.storage; }
  async fetch(req) {
    const u = new URL(req.url), p = u.pathname.split("/").filter(Boolean), m = req.method;
    const body = m === "GET" ? {} : await req.json().catch(() => ({}));
    const out = (o, s = 200) => new Response(JSON.stringify(o), { status: s });
    let a = await this.s.get("ask");
    if (p[0] === "create") {
      if (a) return out({ error: "exists" }, 409);
      a = { id: body.id, title: clip(body.title, 160) || "Something on my list", detail: clip(body.detail, 700), from: clip(body.from, 40) || "Someone", to: clip(body.to, 40), status: "open", created: Date.now(), at: 0, doneAt: 0 };
      await this.s.put("ask", a); return out(a);
    }
    if (!a) return out({ error: "gone" }, 404);
    if (!p.length && m === "GET") return out(a);
    if (p[0] === "answer" && m === "POST") {
      const ans = String(body.answer || "");
      if (ans === "yes") { a.status = "yes"; a.at = Date.now(); a.doneAt = 0; }
      else if (ans === "no") { a.status = "no"; a.at = Date.now(); a.doneAt = 0; }
      else if (ans === "done") { a.status = "done"; a.doneAt = Date.now(); if (!a.at) a.at = a.doneAt; }
      else return out({ error: "answer must be yes, no or done" }, 400);
      await this.s.put("ask", a); return out(a);
    }
    if (!p.length && m === "DELETE") { await this.s.deleteAll(); return out({ deleted: true }); }
    return out({ error: "not found" }, 404);
  }
}
async function yesPage(req, env, id) {
  const html = (body, status = 200) => new Response(body, { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
  if (!/^[A-Za-z0-9]{6,16}$/.test(id)) return html(page("Link not found", "<p>This link looks incomplete. Ask whoever sent it to share it again.</p>"), 404);
  const r = await askStub(env, id).fetch("https://do/");
  if (!r.ok) return html(page("This one's been taken back", "<p>Nothing to do here. Whoever sent it has taken it back.</p>"), 404);
  const a = await r.json();
  return html(page(a.from + " asked you", `
<p class="ask">${e(a.to ? "Hi " + a.to + ", c" : "C")}ould you take this off ${e(a.from)}'s plate?</p>
<div class="card"><b>${e(a.title)}</b>${a.detail ? "<span>" + e(a.detail) + "</span>" : ""}</div>
<div id="st"></div>
<script>
var A=${JSON.stringify({ id: a.id, status: a.status, from: a.from })};
function q(s){return document.querySelector(s)}
function show(){var s=A.status,h="";
 if(s==="open")h='<button class="b yes" data-a="yes">Yes, I\\'ll take it</button><button class="b no" data-a="no">Not this time</button>';
 else if(s==="yes")h='<p class="ok">You\\'ve got this one. '+esc(A.from)+' can see that.</p><button class="b yes" data-a="done">I\\'ve done it</button><button class="b no" data-a="no">Actually, I can\\'t</button>';
 else if(s==="done")h='<p class="ok">All sorted. Thank you! '+esc(A.from)+' can see it\\'s done ✓</p>';
 else h='<p class="ok">No worries. '+esc(A.from)+' can see you can\\'t this time.</p><button class="b no" data-a="yes">Actually, I can do it</button>';
 q("#st").innerHTML=h}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
document.addEventListener("click",function(ev){var b=ev.target.closest("[data-a]");if(!b)return;b.disabled=true;
 fetch("/asks/"+A.id+"/answer",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({answer:b.dataset.a})}).then(function(r){return r.json()}).then(function(j){if(j.status){A.status=j.status;show()}else{b.disabled=false;alert("Sorry, that didn't go through. Try again.")}}).catch(function(){b.disabled=false;alert("No connection. Try again in a moment.")})});
show();
</script>`));
}
const e = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function page(title, inner) {
  return `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${e(title)} · Life Admin</title>
<link rel="icon" href="https://wearelifeadmin.com/icon-192.png"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Inter+Tight:wght@400;500&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;background:#fff;color:#111;font:400 17px/1.5 Inter,system-ui,sans-serif}.w{max-width:480px;margin:0 auto;padding:22px 20px 50px}
.top{display:flex;align-items:center;gap:10px;font:500 18px 'Inter Tight',Inter,sans-serif;margin-bottom:26px}.top img{width:36px;height:36px;border-radius:10px}
h1{font:400 32px/1.1 'Inter Tight',Inter,sans-serif;letter-spacing:-.035em;margin:0 0 10px}.ask{font-weight:300;color:#444;margin:0 0 16px}
.card{border:1px solid #eee;border-radius:22px;padding:18px;margin:0 0 22px;box-shadow:0 2px 12px rgba(0,0,0,.04)}.card b{display:block;font:500 21px/1.25 'Inter Tight',Inter,sans-serif;letter-spacing:-.02em}.card span{display:block;color:#666;font-weight:300;margin-top:6px;white-space:pre-wrap}
.b{display:block;width:100%;min-height:54px;border-radius:999px;font:600 17px Inter,sans-serif;margin:0 0 10px;cursor:pointer}.yes{background:#0fb5ae;border:0;color:#fff}.no{background:#fff;border:1px solid #ddd;color:#111;font-weight:500}.b:disabled{opacity:.5}
.ok{font:400 20px/1.4 'Inter Tight',Inter,sans-serif;margin:4px 0 18px}.f{color:#888;font-weight:300;font-size:13px;text-align:center;margin-top:30px}.f a{color:#08807a}</style></head>
<body><div class="w"><div class="top"><img src="https://wearelifeadmin.com/icon-192.png" alt="">Life Admin</div><h1>${e(title)}</h1>${inner}
<p class="f">Sent with <a href="https://wearelifeadmin.com/">Life Admin</a>. Less admin, more life.</p></div></body></html>`;
}

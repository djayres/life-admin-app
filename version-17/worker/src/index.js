// Life Admin "Share list" API. Each list lives in its own Durable Object, so edits from several people never clash.
// Anyone with a list's id (a long random code in the invite link) can read and add to it. Only the creator's key can delete it.
const ORIGINS = [/^https:\/\/(www\.|tla\.)?wearelifeadmin\.com$/, /^https:\/\/djayres\.github\.io$/, /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/, /^https:\/\/[a-z0-9-]+\.claudeusercontent\.com$/];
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
    if (req.method === "OPTIONS") return new Response(null, { headers: cors(req) });
    const u = new URL(req.url), p = u.pathname.split("/").filter(Boolean);
    if (!p.length) return json(req, { ok: true, service: "Life Admin share lists" });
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

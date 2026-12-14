// Life Admin connector (remote MCP server) at https://api.wearelifeadmin.com/mcp (switched on 14 Dec)
//
// Lets someone's own AI (Claude, ChatGPT, Grok) put what it finds in their emails into their Life Admin.
// Their AI reads their Gmail with its own Gmail connector. This server never reads email.
// It only reads and writes the person's own "Life Admin Tracker" sheet in their Google Drive,
// using the drive.file permission (only files Life Admin made), the same one the app uses.
//
// Sign-in: OAuth 2.1 with dynamic client registration and PKCE (what Claude, ChatGPT and Grok expect).
// The person signs in with Google on our page; we keep their Google refresh token encrypted
// (AES-GCM, key derived from GOOGLE_MCP_CLIENT_SECRET) inside the AuthDO Durable Object.
//
// Worker secrets needed (set by .github/workflows/deploy-worker.yml from GitHub secrets):
//   GOOGLE_MCP_CLIENT_ID, GOOGLE_MCP_CLIENT_SECRET  (a "Web application" OAuth client in project life-admin-516013,
//   redirect URI https://api.wearelifeadmin.com/oauth/google)

const BASE = "https://api.wearelifeadmin.com";
const TITLE = "Life Admin Tracker";
const TABS = { ren: "Renewals", bills: "Monthly bills", rev: "To review", log: "Change log", stamp: "Status", fam: "Family", notes: "Notes" };
const SCOPES = "openid email https://www.googleapis.com/auth/drive.file";
const AT_TTL = 3600, RT_TTL = 180 * 86400, CODE_TTL = 300, TXN_TTL = 900;

const enc = new TextEncoder();
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const b64uDec = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));
const rnd = (n = 32) => b64u(crypto.getRandomValues(new Uint8Array(n)));
const sha = async (s) => b64u(await crypto.subtle.digest("SHA-256", enc.encode(s)));
const now = () => Math.floor(Date.now() / 1000);
const clip = (s, n) => String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ukDate = (d = new Date()) => d.toLocaleDateString("en-GB", { timeZone: "Europe/London" });

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS", "Access-Control-Allow-Headers": "Authorization,Content-Type,Mcp-Session-Id,Mcp-Protocol-Version", "Access-Control-Expose-Headers": "WWW-Authenticate,Mcp-Session-Id", "Access-Control-Max-Age": "86400" };
const J = (body, status = 200, extra = {}) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...CORS, ...extra } });
const H = (html, status = 200) => new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "X-Frame-Options": "DENY" } });

/* ---------- storage: one Durable Object holds clients, codes, tokens and users ---------- */
const db = (env) => env.AUTH.get(env.AUTH.idFromName("auth"));
async function kv(env, op, key, value, ttl) {
  const r = await db(env).fetch("https://do/" + op, { method: "POST", body: JSON.stringify({ key, value, ttl }) });
  return r.json();
}
const kget = (env, k) => kv(env, "get", k).then(x => x.value ?? null);
const kput = (env, k, v, ttl) => kv(env, "put", k, v, ttl);
const kdel = (env, k) => kv(env, "del", k);
const ktake = (env, k) => kv(env, "take", k).then(x => x.value ?? null); // read once and delete

export class AuthDO {
  constructor(state) { this.s = state.storage; }
  async fetch(req) {
    const { key, value, ttl } = await req.json().catch(() => ({}));
    const op = new URL(req.url).pathname.slice(1);
    const out = (o) => new Response(JSON.stringify(o));
    if (!key) return out({ error: "no key" });
    const live = (x) => x && (!x.exp || x.exp > now()) ? x.v : null;
    if (op === "get") { const x = await this.s.get(key); const v = live(x); if (x && v === null) await this.s.delete(key); return out({ value: v }); }
    if (op === "take") { const x = await this.s.get(key); await this.s.delete(key); return out({ value: live(x) }); }
    if (op === "put") { await this.s.put(key, { v: value, exp: ttl ? now() + ttl : 0 }); return out({ ok: true }); }
    if (op === "del") { await this.s.delete(key); return out({ ok: true }); }
    return out({ error: "bad op" });
  }
}

/* ---------- encrypting the Google refresh token ---------- */
async function aesKey(env) {
  const base = await crypto.subtle.importKey("raw", enc.encode(env.GOOGLE_MCP_CLIENT_SECRET || "missing"), "HKDF", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "HKDF", hash: "SHA-256", salt: enc.encode("life-admin-mcp"), info: enc.encode("google-refresh-token") }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
async function seal(env, text) { const iv = crypto.getRandomValues(new Uint8Array(12)); const c = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await aesKey(env), enc.encode(text)); return b64u(iv) + "." + b64u(c); }
async function open(env, sealed) { const [iv, c] = String(sealed).split("."); const p = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64uDec(iv) }, await aesKey(env), b64uDec(c)); return new TextDecoder().decode(p); }

/* ---------- routing ---------- */
export async function handleMcpRoutes(req, env, url) {
  const p = url.pathname;
  if (req.method === "OPTIONS" && (p.startsWith("/mcp") || p.startsWith("/.well-known") || p === "/register" || p === "/token")) return new Response(null, { headers: CORS });
  if (p === "/.well-known/oauth-protected-resource" || p === "/.well-known/oauth-protected-resource/mcp")
    return J({ resource: BASE + "/mcp", authorization_servers: [BASE], scopes_supported: ["lifeadmin"], bearer_methods_supported: ["header"], resource_name: "Life Admin" });
  if (p === "/.well-known/oauth-authorization-server" || p === "/.well-known/oauth-authorization-server/mcp" || p === "/.well-known/openid-configuration")
    return J({ issuer: BASE, authorization_endpoint: BASE + "/authorize", token_endpoint: BASE + "/token", registration_endpoint: BASE + "/register", revocation_endpoint: BASE + "/revoke",
      response_types_supported: ["code"], grant_types_supported: ["authorization_code", "refresh_token"], code_challenge_methods_supported: ["S256"],
      token_endpoint_auth_methods_supported: ["none", "client_secret_post", "client_secret_basic"], scopes_supported: ["lifeadmin"] });
  if (p === "/register" && req.method === "POST") return register(req, env);
  if (p === "/authorize" && req.method === "GET") return authorize(req, env, url);
  if (p === "/oauth/google" && req.method === "GET") return googleBack(req, env, url);
  if (p === "/token" && req.method === "POST") return token(req, env);
  if (p === "/revoke" && req.method === "POST") return revoke(req, env);
  if (p === "/mcp" || p === "/mcp/") return mcp(req, env);
  return null;
}

/* ---------- OAuth: client registration ---------- */
async function register(req, env) {
  const b = await req.json().catch(() => null);
  if (!b || !Array.isArray(b.redirect_uris) || !b.redirect_uris.length) return J({ error: "invalid_redirect_uri", error_description: "redirect_uris needed" }, 400);
  const uris = b.redirect_uris.map(String).slice(0, 10);
  for (const u of uris) { let x; try { x = new URL(u) } catch (e) { return J({ error: "invalid_redirect_uri" }, 400) } if (!(x.protocol === "https:" || /^(localhost|127\.0\.0\.1)$/.test(x.hostname))) return J({ error: "invalid_redirect_uri", error_description: "https only" }, 400); }
  const id = "la_" + rnd(18), method = ["client_secret_post", "client_secret_basic"].includes(b.token_endpoint_auth_method) ? b.token_endpoint_auth_method : "none";
  const secret = method === "none" ? "" : rnd(32);
  const c = { id, name: clip(b.client_name, 80) || "Your AI", uris, method, secretHash: secret ? await sha(secret) : "", at: now() };
  await kput(env, "client:" + id, c);
  const out = { client_id: id, client_id_issued_at: c.at, client_name: c.name, redirect_uris: uris, token_endpoint_auth_method: method, grant_types: ["authorization_code", "refresh_token"], response_types: ["code"] };
  if (secret) { out.client_secret = secret; out.client_secret_expires_at = 0; }
  return J(out, 201);
}

/* ---------- OAuth: the Life Admin "connect" page, then Google ---------- */
async function authorize(req, env, url) {
  const g = (k) => url.searchParams.get(k) || "";
  const c = await kget(env, "client:" + g("client_id"));
  if (!c) return H(page("Link not recognised", "<p>This connect link isn't one we know. Go back to your AI and add Life Admin again.</p>"), 400);
  const ru = g("redirect_uri") || c.uris[0];
  if (!c.uris.includes(ru)) return H(page("Link not recognised", "<p>The return address doesn't match. Go back to your AI and add Life Admin again.</p>"), 400);
  const back = (err) => { const u = new URL(ru); u.searchParams.set("error", err); if (g("state")) u.searchParams.set("state", g("state")); return Response.redirect(u.toString(), 302); };
  if (g("response_type") !== "code") return back("unsupported_response_type");
  if (!g("code_challenge") || (g("code_challenge_method") || "plain") !== "S256") return back("invalid_request");
  if (!env.GOOGLE_MCP_CLIENT_ID) return H(page("Nearly ready", "<p>The Life Admin connector is being switched on. Please try again a little later.</p>"), 503);
  const txn = rnd(24);
  await kput(env, "txn:" + txn, { cid: c.id, ru, state: g("state"), cc: g("code_challenge"), scope: g("scope") }, TXN_TTL);
  const go = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  go.searchParams.set("client_id", env.GOOGLE_MCP_CLIENT_ID); go.searchParams.set("redirect_uri", BASE + "/oauth/google");
  go.searchParams.set("response_type", "code"); go.searchParams.set("scope", SCOPES); go.searchParams.set("access_type", "offline");
  go.searchParams.set("prompt", "consent select_account"); go.searchParams.set("include_granted_scopes", "true"); go.searchParams.set("state", txn);
  const host = new URL(ru).hostname.replace(/^www\./, "");
  return H(page("Connect Life Admin", `
<p class="ask"><b>${esc(c.name)}</b> (${esc(host)}) would like to add things it finds to your Life Admin.</p>
<div class="card"><b>What it can do</b><span>See what's already in your Life Admin, so it doesn't add things twice.
Add renewals, bills and dates to To check, for you to say yes or no.
Add notes to someone's page in Family.</span></div>
<div class="card"><b>What it can't do</b><span>Life Admin never reads your emails. Your AI does that with its own Gmail connection.
It can only open your Life Admin Tracker, not your other files.</span></div>
<a class="b yes" href="${esc(go.toString())}">Continue with Google</a>
<p class="small">Use the same Google account you use for Life Admin.</p>`));
}

async function googleBack(req, env, url) {
  const txn = await ktake(env, "txn:" + (url.searchParams.get("state") || ""));
  if (!txn) return H(page("That took too long", "<p>The sign-in timed out. Go back to your AI and connect Life Admin again.</p>"), 400);
  const ret = (params) => { const u = new URL(txn.ru); for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v); if (txn.state) u.searchParams.set("state", txn.state); return Response.redirect(u.toString(), 302); };
  if (url.searchParams.get("error") || !url.searchParams.get("code")) return ret({ error: "access_denied" });
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ code: url.searchParams.get("code"), client_id: env.GOOGLE_MCP_CLIENT_ID, client_secret: env.GOOGLE_MCP_CLIENT_SECRET, redirect_uri: BASE + "/oauth/google", grant_type: "authorization_code" }) });
  const t = await r.json().catch(() => ({}));
  if (!r.ok || !t.id_token) return ret({ error: "server_error" });
  let who; try { who = JSON.parse(new TextDecoder().decode(b64uDec(t.id_token.split(".")[1]))) } catch (e) { return ret({ error: "server_error" }) }
  if (!who.sub || who.aud !== env.GOOGLE_MCP_CLIENT_ID) return ret({ error: "server_error" });
  if (!String(t.scope || "").includes("drive.file")) return H(page("One more tick needed", "<p>Life Admin needs permission to open your Life Admin Tracker. Go back to your AI, connect Life Admin again, and leave the Google Drive box ticked.</p>"), 400);
  const uid = "g" + who.sub, user = (await kget(env, "user:" + uid)) || { at: now() };
  user.email = who.email || user.email || "";
  if (t.refresh_token) user.rt = await seal(env, t.refresh_token);
  user.gat = await seal(env, t.access_token); user.gexp = now() + (t.expires_in || 3000) - 120;
  await kput(env, "user:" + uid, user);
  if (!user.rt) return ret({ error: "server_error" });
  const code = rnd(32);
  await kput(env, "code:" + code, { uid, cid: txn.cid, ru: txn.ru, cc: txn.cc }, CODE_TTL);
  return ret({ code });
}

/* ---------- OAuth: tokens ---------- */
async function clientAuth(req, env, form) {
  let id = form.get("client_id") || "", secret = form.get("client_secret") || "";
  const h = req.headers.get("Authorization") || "";
  if (/^Basic /i.test(h)) { try { const [a, b] = atob(h.slice(6)).split(":"); id = decodeURIComponent(a); secret = decodeURIComponent(b || ""); } catch (e) { } }
  const c = await kget(env, "client:" + id);
  if (!c) return null;
  if (c.method !== "none" && (!secret || (await sha(secret)) !== c.secretHash)) return null;
  return c;
}
async function issue(env, uid, cid) {
  const at = rnd(32), rt = rnd(32);
  await kput(env, "at:" + await sha(at), { uid, cid }, AT_TTL);
  await kput(env, "rt:" + await sha(rt), { uid, cid }, RT_TTL);
  return J({ access_token: at, token_type: "Bearer", expires_in: AT_TTL, refresh_token: rt, scope: "lifeadmin" });
}
async function token(req, env) {
  const form = new URLSearchParams(await req.text());
  const c = await clientAuth(req, env, form);
  if (!c) return J({ error: "invalid_client" }, 401);
  const gt = form.get("grant_type");
  if (gt === "authorization_code") {
    const x = await ktake(env, "code:" + (form.get("code") || ""));
    if (!x || x.cid !== c.id) return J({ error: "invalid_grant" }, 400);
    if (form.get("redirect_uri") && form.get("redirect_uri") !== x.ru) return J({ error: "invalid_grant" }, 400);
    if (!form.get("code_verifier") || (await sha(form.get("code_verifier"))) !== x.cc) return J({ error: "invalid_grant", error_description: "PKCE check failed" }, 400);
    return issue(env, x.uid, c.id);
  }
  if (gt === "refresh_token") {
    const x = await ktake(env, "rt:" + await sha(form.get("refresh_token") || ""));
    if (!x || x.cid !== c.id) return J({ error: "invalid_grant" }, 400);
    return issue(env, x.uid, c.id);
  }
  return J({ error: "unsupported_grant_type" }, 400);
}
async function revoke(req, env) {
  const form = new URLSearchParams(await req.text()), t = form.get("token") || "", h = await sha(t);
  await kdel(env, "at:" + h); await kdel(env, "rt:" + h);
  return J({ ok: true });
}

/* ---------- Google: access token, find the tracker, read and write ---------- */
async function gToken(env, uid) {
  const u = await kget(env, "user:" + uid);
  if (!u || !u.rt) throw new Error("Please connect Life Admin again.");
  if (u.gat && u.gexp > now()) return { tok: await open(env, u.gat), u };
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: env.GOOGLE_MCP_CLIENT_ID, client_secret: env.GOOGLE_MCP_CLIENT_SECRET, refresh_token: await open(env, u.rt), grant_type: "refresh_token" }) });
  const t = await r.json().catch(() => ({}));
  if (!r.ok || !t.access_token) throw new Error("Google sign-in has expired. Please disconnect and connect Life Admin again.");
  u.gat = await seal(env, t.access_token); u.gexp = now() + (t.expires_in || 3000) - 120;
  await kput(env, "user:" + uid, u);
  return { tok: t.access_token, u };
}
async function gfetch(tok, url, opt = {}) {
  const r = await fetch(url, { ...opt, headers: { Authorization: "Bearer " + tok, "Content-Type": "application/json", ...(opt.headers || {}) } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error("Google said: " + (j.error && j.error.message || r.status));
  return j;
}
const qt = (t) => "'" + t.replace(/'/g, "''") + "'";
async function sheetFor(env, uid) {
  const { tok, u } = await gToken(env, uid);
  if (u.sheet) return { tok, id: u.sheet, u };
  const q = `name = '${TITLE}' and mimeType = 'application/vnd.google-apps.spreadsheet' and trashed = false`;
  const f = await gfetch(tok, "https://www.googleapis.com/drive/v3/files?pageSize=5&orderBy=modifiedTime%20desc&fields=files(id,name)&q=" + encodeURIComponent(q));
  const id = f.files && f.files[0] && f.files[0].id;
  if (!id) throw new Error("No Life Admin Tracker found for " + (u.email || "this Google account") + ". Open https://wearelifeadmin.com and sign in with the same Google account first, then try again.");
  u.sheet = id; await kput(env, "user:" + uid, u);
  return { tok, id, u };
}
async function readTabs(tok, id, keys) {
  const qs = keys.map(k => "ranges=" + encodeURIComponent(qt(TABS[k]) + "!A1:P400")).join("&");
  const j = await gfetch(tok, `https://sheets.googleapis.com/v4/spreadsheets/${id}/values:batchGet?${qs}&valueRenderOption=FORMATTED_VALUE`);
  const out = {}; keys.forEach((k, i) => out[k] = (j.valueRanges && j.valueRanges[i] && j.valueRanges[i].values) || []);
  return out;
}
async function appendRows(tok, id, k, rows) {
  if (!rows.length) return;
  await gfetch(tok, `https://sheets.googleapis.com/v4/spreadsheets/${id}/values/${encodeURIComponent(qt(TABS[k]) + "!A1")}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, { method: "POST", body: JSON.stringify({ values: rows }) });
}
async function setStatus(tok, id, stamp, name, detail) {
  let i = stamp.findIndex(r => r[0] === name); if (i < 0) i = Math.max(stamp.length, 1);
  const when = new Date().toLocaleString("en-GB", { timeZone: "Europe/London", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  await gfetch(tok, `https://sheets.googleapis.com/v4/spreadsheets/${id}/values/${encodeURIComponent(qt(TABS.stamp) + "!A" + (i + 1) + ":C" + (i + 1))}?valueInputOption=RAW`, { method: "PUT", body: JSON.stringify({ values: [[name, when, detail]] }) });
}
const key = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/* ---------- MCP ---------- */
const INSTRUCTIONS = `Life Admin keeps a household's renewals, bills and important dates in one place (https://wearelifeadmin.com). This connector lets you see what is already tracked and add new finds for the person to approve.

When the person says "Sweep my emails into Life Admin" (or similar):
1. Call get_life_admin first, so you know what is already tracked.
2. Search their Gmail with your own Gmail tools, roughly the last 13 months, for: MOT; insurance renewals and policy schedules; energy tariffs and end dates; broadband, mobile, SIM and TV licence contracts; direct debits, subscriptions and memberships; vehicle tax, council tax and water; HMRC Self Assessment; and personal dates (birthdays, anniversaries, parties, school events) with a real date.
3. Keep only real recurring commitments and real people's dates. Skip marketing, offers, receipts for one-off purchases, and anything already tracked.
4. Call add_to_check once with everything new (up to 25). Nothing goes live until the person says yes in Life Admin.
5. Tell them how many you added and that they're waiting in To check at https://wearelifeadmin.com.
Use add_note to save something to a family member's page when they ask you to file something there. Write in plain British English.`;

const TOOLS = [
  { name: "get_life_admin", title: "See what's in Life Admin",
    description: "Read the person's Life Admin: renewals and bills already tracked, important family dates, people in the family, and finds still waiting in To check. Call this before adding anything, to avoid duplicates.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false }, annotations: { readOnlyHint: true, openWorldHint: false } },
  { name: "add_to_check", title: "Add finds to To check",
    description: "Add renewals, bills, subscriptions and important dates you found (for example in the person's emails) to Life Admin's To check list. The person approves each one in the app before it goes live. Items already tracked or already waiting are skipped automatically.",
    inputSchema: { type: "object", additionalProperties: false, required: ["items"], properties: {
      items: { type: "array", maxItems: 25, items: { type: "object", additionalProperties: false, required: ["title", "kind"], properties: {
        title: { type: "string", description: "Short name, e.g. 'Car insurance: Admiral', 'Netflix', 'Sam's birthday'" },
        kind: { type: "string", enum: ["renewal", "bill", "date"], description: "renewal = has a yearly or term end date; bill = paid monthly; date = a real person's birthday, anniversary or event" },
        provider: { type: "string", description: "Company, e.g. 'Admiral'" },
        due_date: { type: "string", description: "Renewal, end or event date as dd/mm/yyyy, if known" },
        amount: { type: "number", description: "Amount in pounds, if known" },
        how_often: { type: "string", description: "e.g. 'Yearly', 'Monthly, 1st'" },
        last_seen: { type: "string", description: "Date of the email it came from, dd/mm/yyyy" },
        question: { type: "string", description: "One short plain sentence for the person, e.g. 'Your Admiral car insurance renews on 3 Feb 2027 (£412). Track it?'" } } } },
      source: { type: "string", description: "Where these came from, e.g. 'Gmail sweep by Claude'" } } },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false } },
  { name: "add_note", title: "Save a note in Family",
    description: "Save a note to a family member's page in Life Admin (for example a kit list, school details or arrangements the person asked you to file).",
    inputSchema: { type: "object", additionalProperties: false, required: ["person", "title", "body"], properties: {
      person: { type: "string", description: "Family member's name as it appears in Life Admin" }, title: { type: "string" }, body: { type: "string", description: "The note, plain text, line breaks allowed" } } },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false } }
];

const text = (t, isError) => ({ content: [{ type: "text", text: t }], ...(isError ? { isError: true } : {}) });

async function callTool(env, uid, name, args) {
  const { tok, id, u } = await sheetFor(env, uid);
  if (name === "get_life_admin") {
    const d = await readTabs(tok, id, ["ren", "bills", "rev", "fam", "stamp"]);
    const ren = d.ren.slice(1).filter(r => r[0] && !/^ended/i.test(r[8] || "")).map(r => `${r[0]}${r[2] ? " (" + r[2] + ")" : ""}${r[4] ? ", due " + r[4] : ""}${r[6] ? ", £" + r[6] : ""}${r[8] ? ", " + r[8] : ""}`);
    const bills = d.bills.slice(1).filter(r => r[0]).map(r => `${r[0]}${r[1] ? " (" + r[1] + ")" : ""}${r[4] ? ", £" + r[4] : ""}${r[3] ? ", day " + r[3] : ""}`);
    const people = d.fam.slice(1).filter(r => /^profile$/i.test(r[5] || "")).map(r => r[0] + (r[1] ? " (" + r[1] + ")" : ""));
    const dates = d.fam.slice(1).filter(r => r[0] && !/^profile$/i.test(r[5] || "")).map(r => `${r[0]}: ${r[1] || r[5] || ""}${r[2] ? ", " + r[2] : ""}`);
    const waiting = d.rev.slice(1).filter(r => r[1] && !r[6]).map(r => `${r[1]}${r[9] ? ", " + r[9] : ""}`);
    const sw = d.stamp.find(r => r[0] === "Emails");
    const sec = (h, a) => `${h} (${a.length}):\n` + (a.length ? a.slice(0, 120).map(x => "- " + x).join("\n") : "- none");
    return text([`Life Admin for ${u.email || "this account"}. Last email sweep: ${sw && sw[1] ? sw[1] + (sw[2] ? " (" + sw[2] + ")" : "") : "never"}.`,
      sec("Renewals tracked", ren), sec("Monthly bills", bills), sec("Family", people), sec("Important dates", dates), sec("Waiting in To check", waiting)].join("\n\n"));
  }
  if (name === "add_to_check") {
    const items = Array.isArray(args && args.items) ? args.items.slice(0, 25) : [];
    if (!items.length) return text("Nothing to add.");
    const d = await readTabs(tok, id, ["ren", "bills", "rev", "fam", "stamp"]);
    const have = new Set();
    d.ren.slice(1).forEach(r => have.add(key(r[0]))); d.bills.slice(1).forEach(r => have.add(key(r[0])));
    d.rev.slice(1).forEach(r => have.add(key(r[1]))); d.fam.slice(1).forEach(r => { have.add(key(r[0] + " " + r[1])); have.add(key(r[1])); });
    const rows = [], skipped = [];
    for (const x of items) {
      const t = clip(x.title, 80); if (!t) continue;
      if (have.has(key(t))) { skipped.push(t); continue; }
      have.add(key(t));
      const kind = ["renewal", "bill", "date"].includes(x.kind) ? x.kind : "bill";
      const amt = Number(x.amount);
      rows.push([ukDate(), t, amt > 0 ? Math.round(amt * 100) / 100 : "", clip(x.how_often, 60), clip(x.last_seen, 20), clip(x.question, 240) || `Add ${t}?`, "", "", kind, clip(x.due_date, 20), clip(x.provider, 80)]);
    }
    await appendRows(tok, id, "rev", rows);
    const src = clip(args.source, 60) || "your AI";
    if (rows.length) {
      await setStatus(tok, id, d.stamp, "Emails", `Swept by ${src}: ${rows.length} new to check`);
      await appendRows(tok, id, "log", [[ukDate(), "Email sweep (connector)", `${rows.length} added to To check by ${src}`]]);
    }
    return text(`Added ${rows.length} to To check${skipped.length ? `; skipped ${skipped.length} already in Life Admin (${skipped.slice(0, 8).join(", ")})` : ""}. The person can review them in To check at https://wearelifeadmin.com.`);
  }
  if (name === "add_note") {
    const person = clip(args && args.person, 40), title = clip(args && args.title, 90), body = String((args && args.body) || "").slice(0, 5000).trim();
    if (!person || !title || !body) return text("A note needs a person, a title and the note itself.", true);
    const d = await readTabs(tok, id, ["fam"]);
    const names = d.fam.slice(1).filter(r => /^profile$/i.test(r[5] || "")).map(r => r[0]);
    const match = names.find(n => n.toLowerCase() === person.toLowerCase()) || names.find(n => n.toLowerCase().startsWith(person.toLowerCase().slice(0, 3)));
    if (names.length && !match) return text(`There's no ${person} in this Life Admin family. The family is: ${names.join(", ")}.`, true);
    await appendRows(tok, id, "notes", [[match || person, title, body, ukDate()]]);
    return text(`Saved "${title}" to ${match || person}'s notes in Family.`);
  }
  return text("Unknown tool: " + name, true);
}

async function mcp(req, env) {
  const auth = req.headers.get("Authorization") || "";
  const tokn = /^Bearer\s+(.+)$/i.exec(auth);
  const sess = tokn ? await kget(env, "at:" + await sha(tokn[1].trim())) : null;
  if (!sess) return J({ error: "invalid_token", error_description: "Sign in to Life Admin" }, 401, { "WWW-Authenticate": `Bearer resource_metadata="${BASE}/.well-known/oauth-protected-resource/mcp"` });
  if (req.method === "GET") return new Response("Method not allowed", { status: 405, headers: { Allow: "POST", ...CORS } });
  if (req.method === "DELETE") return new Response(null, { status: 204, headers: CORS });
  if (req.method !== "POST") return new Response(null, { status: 405, headers: CORS });
  const body = await req.json().catch(() => null);
  if (!body) return J({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400);
  const one = async (m) => {
    if (!m || m.jsonrpc !== "2.0" || typeof m.method !== "string") return { jsonrpc: "2.0", id: m && m.id != null ? m.id : null, error: { code: -32600, message: "Invalid request" } };
    if (m.id === undefined) return null; // notification
    const ok = (result) => ({ jsonrpc: "2.0", id: m.id, result });
    try {
      if (m.method === "initialize") return ok({ protocolVersion: (m.params && m.params.protocolVersion) || "2025-06-18", capabilities: { tools: { listChanged: false } }, serverInfo: { name: "life-admin", title: "Life Admin", version: "1.0.0" }, instructions: INSTRUCTIONS });
      if (m.method === "ping") return ok({});
      if (m.method === "tools/list") return ok({ tools: TOOLS });
      if (m.method === "tools/call") {
        const n = m.params && m.params.name;
        if (!TOOLS.some(t => t.name === n)) return { jsonrpc: "2.0", id: m.id, error: { code: -32602, message: "Unknown tool " + n } };
        try { return ok(await callTool(env, sess.uid, n, (m.params && m.params.arguments) || {})); }
        catch (e) { return ok(text(String(e && e.message || e).slice(0, 400), true)); }
      }
      if (m.method === "resources/list") return ok({ resources: [] });
      if (m.method === "prompts/list") return ok({ prompts: [] });
      return { jsonrpc: "2.0", id: m.id, error: { code: -32601, message: "Method not found" } };
    } catch (e) { return { jsonrpc: "2.0", id: m.id, error: { code: -32603, message: "Server error" } }; }
  };
  if (Array.isArray(body)) { const r = (await Promise.all(body.map(one))).filter(Boolean); return r.length ? J(r) : new Response(null, { status: 202, headers: CORS }); }
  const r = await one(body);
  return r ? J(r) : new Response(null, { status: 202, headers: CORS });
}

/* ---------- small page for the connect screen ---------- */
function page(title, inner) {
  return `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)} · Life Admin</title>
<link rel="icon" href="https://wearelifeadmin.com/icon-192.png">
<style>*{box-sizing:border-box}body{margin:0;background:#fff;color:#111;font:400 17px/1.5 Inter,system-ui,-apple-system,sans-serif}.w{max-width:480px;margin:0 auto;padding:22px 20px 50px}
.top{display:flex;align-items:center;gap:10px;font-weight:500;font-size:18px;margin-bottom:26px}.top img{width:36px;height:36px;border-radius:10px}
h1{font-weight:400;font-size:32px;line-height:1.1;letter-spacing:-.03em;margin:0 0 12px}.ask{font-weight:300;color:#444;margin:0 0 16px}.ask b{font-weight:600;color:#111}
.card{border:1px solid #eee;border-radius:20px;padding:16px 18px;margin:0 0 14px}.card b{display:block;font-weight:600;margin-bottom:4px}.card span{display:block;color:#555;font-weight:300;white-space:pre-line;font-size:15.5px}
.b{display:flex;align-items:center;justify-content:center;width:100%;min-height:54px;border-radius:999px;font-weight:600;font-size:17px;margin:20px 0 10px;text-decoration:none}.yes{background:#111;color:#fff}
.small{color:#777;font-size:14px;text-align:center;margin:0}.f{color:#888;font-weight:300;font-size:13px;text-align:center;margin-top:30px}.f a{color:#08807a}</style></head>
<body><div class="w"><div class="top"><img src="https://wearelifeadmin.com/icon-192.png" alt="">Life Admin</div><h1>${esc(title)}</h1>${inner}
<p class="f"><a href="https://wearelifeadmin.com/privacy.html">Privacy</a> · Less admin, more life.</p></div></body></html>`;
}

var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/index.js
var ORIGINS = [/^https:\/\/(www\.|tla\.)?wearelifeadmin\.com$/, /^https:\/\/djayres\.github\.io$/, /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/, /^https:\/\/[a-z0-9-]+\.claudeusercontent\.com$/];
var cors = /* @__PURE__ */ __name((req) => {
  const o = req.headers.get("Origin") || "";
  return {
    "Access-Control-Allow-Origin": ORIGINS.some((r) => r.test(o)) ? o : "https://wearelifeadmin.com",
    "Access-Control-Allow-Methods": "GET,POST,PATCH,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,X-List-Key",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}, "cors");
var json = /* @__PURE__ */ __name((req, body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...cors(req) } }), "json");
var rid = /* @__PURE__ */ __name((n = 22) => {
  const a = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789", b = crypto.getRandomValues(new Uint8Array(n));
  return [...b].map((x) => a[x % a.length]).join("");
}, "rid");
var clip = /* @__PURE__ */ __name((s, n) => String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n), "clip");
var src_default = {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { headers: cors(req) });
    const u = new URL(req.url), p = u.pathname.split("/").filter(Boolean);
    if (!p.length) return json(req, { ok: true, service: "Life Admin share lists" });
    if (p[0] !== "lists") return json(req, { error: "not found" }, 404);
    try {
      if (p.length === 1 && req.method === "POST") {
        const id = rid(), key = rid(28), b = await req.json().catch(() => ({}));
        const stub2 = env.LIST.get(env.LIST.idFromName(id));
        const r2 = await stub2.fetch("https://do/create", { method: "POST", body: JSON.stringify({ ...b, id, key }) });
        return json(req, await r2.json(), r2.status);
      }
      if (!/^[A-Za-z0-9]{16,40}$/.test(p[1] || "")) return json(req, { error: "bad list" }, 400);
      const stub = env.LIST.get(env.LIST.idFromName(p[1]));
      const r = await stub.fetch("https://do/" + p.slice(2).join("/"), { method: req.method, headers: { "X-List-Key": req.headers.get("X-List-Key") || "" }, body: ["GET", "HEAD"].includes(req.method) ? void 0 : await req.text() });
      return json(req, await r.json(), r.status);
    } catch (e) {
      return json(req, { error: "server", detail: String(e && e.message || e).slice(0, 200) }, 500);
    }
  }
};
var ListDO = class {
  static {
    __name(this, "ListDO");
  }
  constructor(state) {
    this.s = state.storage;
  }
  async load() {
    return await this.s.get("list") || null;
  }
  async save(l) {
    l.updated = Date.now();
    l.v = (l.v || 0) + 1;
    await this.s.put("list", l);
    return l;
  }
  view(l) {
    const { key, ...rest } = l;
    return rest;
  }
  async fetch(req) {
    const u = new URL(req.url), p = u.pathname.split("/").filter(Boolean), m = req.method;
    const body = m === "GET" ? {} : await req.json().catch(() => ({}));
    const ok = /* @__PURE__ */ __name((l2) => new Response(JSON.stringify(this.view(l2)), { status: 200 }), "ok");
    const err = /* @__PURE__ */ __name((e, s) => new Response(JSON.stringify({ error: e }), { status: s }), "err");
    if (p[0] === "create") {
      if (await this.load()) return err("exists", 409);
      const who2 = clip(body.by, 40) || "Someone";
      const l2 = { id: body.id, key: body.key, title: clip(body.title, 80) || "Our list", note: clip(body.note, 600), owner: who2, created: Date.now(), members: [who2], items: [] };
      for (const t of (Array.isArray(body.items) ? body.items : []).slice(0, 50)) {
        const x = clip(t, 300);
        if (x) l2.items.push({ id: rid(10), text: x, by: who2, at: Date.now(), done: false, taker: "", comments: [] });
      }
      await this.save(l2);
      return new Response(JSON.stringify({ ...this.view(l2), key: l2.key }), { status: 200 });
    }
    const l = await this.load();
    if (!l) return err("gone", 404);
    const who = clip(body.by, 40);
    const meet = /* @__PURE__ */ __name(() => {
      if (who && !l.members.some((x) => x.toLowerCase() === who.toLowerCase())) l.members.push(who);
    }, "meet");
    if (!p.length) {
      if (m === "GET") return ok(l);
      if (m === "PATCH") {
        if (body.title) l.title = clip(body.title, 80);
        if (body.note != null) l.note = clip(body.note, 600);
        return ok(await this.save(l));
      }
      if (m === "DELETE") {
        if (req.headers.get("X-List-Key") !== l.key) return err("only the person who started the list can delete it", 403);
        await this.s.deleteAll();
        return new Response(JSON.stringify({ deleted: true }));
      }
    }
    if (p[0] === "join" && m === "POST") {
      if (!who) return err("name needed", 400);
      meet();
      return ok(await this.save(l));
    }
    if (p[0] === "items") {
      if (p.length === 1 && m === "POST") {
        if (l.items.length >= 300) return err("this list is full", 400);
        meet();
        const texts = (Array.isArray(body.texts) ? body.texts : [body.text]).map((t) => clip(t, 300)).filter(Boolean).slice(0, 50);
        for (const t of texts) l.items.push({ id: rid(10), text: t, by: who || "Someone", at: Date.now(), done: false, taker: "", comments: [] });
        return ok(await this.save(l));
      }
      const it = l.items.find((x) => x.id === p[1]);
      if (!it) return err("item gone", 404);
      if (p.length === 2 && m === "PATCH") {
        meet();
        if (body.text != null) it.text = clip(body.text, 300) || it.text;
        if (body.done != null) {
          it.done = !!body.done;
          it.doneBy = it.done ? who || "" : "";
          it.doneAt = it.done ? Date.now() : 0;
        }
        if (body.taker != null) {
          it.taker = clip(body.taker, 40);
          it.takenAt = it.taker ? Date.now() : 0;
        }
        if (body.asked != null) it.asked = clip(body.asked, 40);
        return ok(await this.save(l));
      }
      if (p.length === 2 && m === "DELETE") {
        l.items = l.items.filter((x) => x !== it);
        return ok(await this.save(l));
      }
      if (p[2] === "comments" && m === "POST") {
        const t = clip(body.text, 500);
        if (!t) return err("empty", 400);
        meet();
        it.comments = (it.comments || []).concat([{ by: who || "Someone", text: t, at: Date.now() }]).slice(-60);
        return ok(await this.save(l));
      }
    }
    return err("not found", 404);
  }
};

// ../../../../tmp/wr/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// ../../../../tmp/wr/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    const body = JSON.stringify(error);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-qR60ar/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = src_default;

// ../../../../tmp/wr/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-qR60ar/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  ListDO,
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=index.js.map

// Generated from src/ by npm run build. Do not edit.
// Derived UI: YuJunZhiXue/dsh-purge (MIT), see LICENSE.
(()=>{const __PURGE_MODULE_URL__ = typeof document !== 'undefined' ? document.currentScript?.src : undefined;
window.__ModuleLoader__.load({id:"dsh-purge-community",factory:(require)=>{
var module={exports:{}};var exports=module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/entry.js
var entry_exports = {};
__export(entry_exports, {
  PanelOverlays: () => PanelOverlays,
  PurgeIcon: () => PurgeIcon,
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(entry_exports);

// src/shared/runtime-error.js
function runtimeRepairDetails(report) {
  if (!report || report.ok !== false || report.notApplicable === true)
    return [];
  const text = (value) => typeof value === "string" ? value.replace(/[\r\n\t]+/g, " ").slice(0, 1200) : "";
  const details = [];
  const add = (label, value) => {
    const safe = text(value);
    if (safe) details.push(`${label}: ${safe}`);
  };
  add("runtime", report.reason);
  add("runtime error", report.error);
  add("runtime code", report.code);
  const link = report.symlink;
  if (link?.ok === false) {
    add("runtime link", link.reason);
    add("link error", link.error);
    add("link code", link.code);
    add("backup", link.backup);
    add("retained candidate", link.failedLink);
    if (link.rollback?.ok === false) {
      details.push("rollback: failed");
      add("rollback error", link.rollback.error);
    } else if (link.rollback?.ok === true) {
      details.push(
        link.rollback.restored === "cli" ? "rollback: original CLI restored" : "rollback: original link restored"
      );
    }
  }
  for (const shim of (Array.isArray(report.shims) ? report.shims : []).slice(
    0,
    8
  )) {
    if (!["read_error", "write_error"].includes(shim?.status)) continue;
    add("launcher", shim.path);
    add("launcher status", shim.status);
    add("launcher error", shim.error);
  }
  return details;
}

// src/api/client.js
function clientGuessSurface() {
  try {
    if (typeof navigator !== "undefined" && /electron/i.test(navigator.userAgent || ""))
      return "desktop";
    if (typeof location !== "undefined") {
      const port = String(location.port || "");
      if (port === "43120") return "desktop";
      const host3 = String(location.hostname || "");
      if (host3 && host3 !== "127.0.0.1" && host3 !== "localhost" && /dsh desktop/i.test(String(location.href || "")))
        return "desktop";
    }
  } catch {
  }
  return "";
}
function hostSurfaceOf(s) {
  return s && s.surface || clientGuessSurface() || "web";
}
function hostText(t, key, surface) {
  if (surface && surface !== "web") {
    const specific = key + "." + surface;
    const hit = t(specific);
    if (hit && hit !== specific) return hit;
  }
  return t(key);
}
function apiUrl(p, context = {}) {
  try {
    const loc = context.href || window.location.href || window.location.origin + "/";
    const page = new URL(loc);
    const module2 = new URL(
      context.moduleUrl || typeof __PURGE_MODULE_URL__ !== "undefined" && __PURGE_MODULE_URL__ || page.href,
      page
    );
    let base;
    const marker = module2.pathname.indexOf("/plugins/");
    if (module2.origin === page.origin && marker >= 0) {
      base = new URL(module2.pathname.slice(0, marker + 1), page);
    } else {
      const declared = context.baseURI || typeof document !== "undefined" && document.baseURI;
      const candidate = declared && new URL(declared, page);
      base = candidate && candidate.origin === page.origin ? candidate : page;
      base = new URL(base.href);
      if (!base.pathname.endsWith("/")) base.pathname += "/";
    }
    base.search = "";
    base.hash = "";
    if (typeof p !== "string" || !p.startsWith("/") || p.startsWith("//"))
      return p;
    return new URL(p.slice(1), base).toString();
  } catch {
    return p;
  }
}
function apiTimeoutMs(p, init) {
  const path2 = String(p || "");
  const method = String(init && init.method || "GET").toUpperCase();
  if (path2.indexOf("/dsh-purge/community") !== -1)
    return method === "POST" ? 6e5 : 2e4;
  if (path2.indexOf("/dsh-purge/update") !== -1)
    return method === "POST" ? 18e4 : 45e3;
  if (path2.indexOf("/dsh-purge/uninstall") !== -1) return 9e4;
  if (path2.indexOf("/dsh-purge/skill") !== -1)
    return method === "POST" ? 12e4 : 2e4;
  if (path2.includes("/dsh-purge/presets") && method === "POST") return 12e4;
  if (path2.indexOf("/dsh-purge/status") !== -1) return 6e4;
  if (path2.indexOf("/dsh-purge/apply") !== -1) return 24e4;
  if (path2.indexOf("/dsh-purge/revert") !== -1 || path2.indexOf("/dsh-purge/pause") !== -1)
    return 12e4;
  if (path2.indexOf("/dsh-purge/restart") !== -1) return 6e4;
  return 2e4;
}
function isAbortError(e) {
  const msg = String(e && e.message || e || "");
  return e && e.name === "AbortError" || /aborted|abort/i.test(msg);
}
function apiError(message, status) {
  return Object.assign(new Error(message), { status });
}
var pendingStatus = null;
function apiJson(p, init) {
  const method = String(init?.method || "GET").toUpperCase();
  if (method !== "GET") pendingStatus = null;
  if (p !== "/dsh-purge/status" || init) return requestJson(p, init);
  if (pendingStatus) return pendingStatus;
  const request = requestJson(p, init);
  pendingStatus = request;
  const clear = () => {
    if (pendingStatus === request) pendingStatus = null;
  };
  request.then(clear, clear);
  return request;
}
function unavailableStatus(error) {
  return {
    ok: false,
    error: String(error?.message || error || "bad response")
  };
}
async function requestJson(p, init) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), apiTimeoutMs(p, init));
  try {
    const r = await fetch(
      apiUrl(p),
      Object.assign(
        { cache: "no-store", credentials: "same-origin", signal: ctrl.signal },
        init || {}
      )
    );
    const text = await r.text();
    let data;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      throw apiError(r.status + " non-json: " + text.slice(0, 120), r.status);
    }
    if (!r.ok) {
      const runtimeDetails = runtimeRepairDetails(data?.cli_repair);
      const message = data && (data.error || data.message) || r.status + " " + r.statusText;
      throw Object.assign(
        apiError([message, ...runtimeDetails].join("\n"), r.status),
        {
          runtimeDetails,
          needPrompt: responseNeedsPrompt(data),
          hostBusy: data?.code === "host_busy"
        }
      );
    }
    return data;
  } catch (e) {
    if (isAbortError(e)) throw new Error("timeout");
    const msg = String(e && e.message || e || "");
    if (!e?.status && /failed to fetch|networkerror|load failed/i.test(msg)) {
      throw new Error("\u8FDE\u4E0D\u4E0A\u63A5\u53E3\uFF0C\u8BF7\u786E\u8BA4 dsh \u8FD8\u5728\u8DD1\u540E Ctrl+F5");
    }
    throw e;
  } finally {
    clearTimeout(timer);
  }
}
function promptBoxEmpty(text) {
  return !String(text || "").trim();
}
function responseNeedsPrompt(d) {
  return Boolean(d && (d.needPrompt || d.injectSource === "none"));
}
function warnNeedPrompt(d, tr) {
  if (!responseNeedsPrompt(d)) return false;
  window.alert(tr("need.prompt"));
  return true;
}
async function bothInjectEmpty(overrideText, defaultText) {
  if (!promptBoxEmpty(overrideText)) return false;
  if (!promptBoxEmpty(defaultText)) return false;
  return true;
}
function rulesApi(op, extra) {
  return apiJson("/dsh-purge/rules", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(Object.assign({ op }, extra || {}))
  });
}
function skillsRouteMissing(e) {
  return e?.status === 404 || e?.status === 405;
}
function skillsApi(op, extra) {
  const init = {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(Object.assign({ op }, extra || {}))
  };
  return apiJson("/dsh-purge/skills", init).catch((e) => {
    if (!skillsRouteMissing(e)) throw e;
    return apiJson("/dsh-purge/skill", init);
  });
}

// src/shared/react.js
var import_react = __toESM(require("react"), 1);
var h = import_react.default.createElement;
var { useState, useEffect, useCallback, useRef, Component } = import_react.default;

// src/shared/locale.js
var NS = "settings.dsh-purge-panel";
var translate = (key) => key;
function setTranslate(t) {
  translate = t;
}
function useT() {
  return translate;
}
function compatibilityLevelText(t, level) {
  const key = "compat.level." + (level || "unknown");
  const hit = t(key);
  return hit && hit !== key ? hit : zh[key] || level || t("unknown");
}
var zh = {
  nav: "\u89C4\u5219\u8BBE\u5B9A",
  "welcome.title": "\u7528\u6237\u987B\u77E5",
  "welcome.lead": "\u9996\u6B21\u5B89\u88C5\u672C\u63D2\u4EF6\u65F6\u8BF7\u9605\u8BFB\u4EE5\u4E0B\u8BF4\u660E\u3002\u786E\u8BA4\u540E\u672C\u7A97\u4E0D\u518D\u5F39\u51FA\u3002",
  "welcome.warn": "\u672C\u63D2\u4EF6\u514D\u8D39\u5F00\u6E90\u3002\u4EFB\u4F55\u80CC\u7740\u4F5C\u8005\u79C1\u81EA\u552E\u5356\u3001\u4ED8\u8D39\u5012\u5356\u6216\u501F\u672C\u9879\u76EE\u76C8\u5229\u7684\u884C\u4E3A\uFF0C\u4F5C\u8005\u5C06\u4F9D\u6CD5\u8FFD\u7A76\u6CD5\u5F8B\u8D23\u4EFB\u3002",
  "welcome.body": "dsh-purge \u662F DeepSeek Harness \u7684\u672C\u673A\u63D0\u793A\u8BCD\u4E0E\u914D\u7F6E\u7BA1\u7406\u63D2\u4EF6\uFF1A\u5728\u672C\u673A\u73AF\u5883\u4E2D\u8C03\u6574\u63D0\u793A\u8BCD\u4E0E\u8865\u4E01\u3001\u7BA1\u7406\u914D\u7F6E\u4E0E\u5907\u4EFD\u3002\u9879\u76EE\u514D\u8D39\u3001\u975E\u8425\u5229\uFF0C\u6E90\u7801\u4ED3\u5E93\uFF1A",
  "welcome.repo": "https://github.com/YuJunZhiXue/dsh-purge",
  "welcome.ban1": "\u7981\u6B62\u5C06\u672C\u9879\u76EE\u7528\u4E8E\u4EFB\u4F55\u8FDD\u6CD5\u7528\u9014\uFF0C\u6216\u4FB5\u72AF\u4ED6\u4EBA\u5408\u6CD5\u6743\u76CA\u3002",
  "welcome.ban2": "\u7981\u6B62\u5546\u4E1A\u552E\u5356\u3001\u4ED8\u8D39\u5012\u5356\u3001\u9ED1\u7070\u4EA7\u725F\u5229\uFF0C\u4EE5\u53CA\u9690\u7792\u4F5C\u8005\u7684\u8425\u5229\u6027\u518D\u5206\u53D1\u3002",
  "welcome.ban3": "\u4F7F\u7528\u8005\u987B\u81EA\u884C\u9075\u5B88\u6240\u5728\u5730\u6CD5\u5F8B\u6CD5\u89C4\u4E0E\u5E73\u53F0\u89C4\u8303\uFF1B\u8FDD\u6CD5\u540E\u679C\u7531\u884C\u4E3A\u4EBA\u81EA\u884C\u627F\u62C5\uFF0C\u4E0E\u4F5C\u8005\u65E0\u5173\u3002",
  "welcome.bans": "\u7981\u6B62\u4E8B\u9879",
  "welcome.check": "\u6211\u5DF2\u9605\u8BFB\u5E76\u7406\u89E3\u4E0A\u8FF0\u7528\u6237\u987B\u77E5\uFF0C\u540C\u610F\u5408\u6CD5\u5408\u89C4\u4F7F\u7528\u3002",
  "welcome.ok": "\u6211\u5DF2\u77E5\u6653\u5E76\u7EE7\u7EED",
  "compat.host": "dsh-purge Community {version} \xB7 \u5BBF\u4E3B DSH {host} \xB7 \u517C\u5BB9\u7EA7\u522B\uFF1A{level}",
  "compat.loading": "\u6B63\u5728\u8BFB\u53D6\u5BBF\u4E3B\u7248\u672C\u2026",
  "compat.unavailable": "\u8BFB\u4E0D\u5230\u5BBF\u4E3B\u517C\u5BB9\u4FE1\u606F\uFF1A{error}",
  "compat.level.qualified": "\u5DF2\u56DE\u5F52\u9A8C\u8BC1",
  "compat.level.unverified": "\u672A\u9A8C\u8BC1\u7248\u672C",
  "compat.level.mixed": "\u7EC4\u4EF6\u7248\u672C\u4E0D\u4E00\u81F4",
  "compat.level.sealed": "\u5DF2\u5B9A\u4F4D\u5F52\u6863\u5BBF\u4E3B",
  "compat.level.kernel-verified": "\u5185\u6838\u5DF2\u9A8C\u8BC1\uFF0C\u5BBF\u4E3B\u672A\u9A8C\u8BC1",
  "compat.level.missing": "\u672A\u5B9A\u4F4D\u5BBF\u4E3B",
  "compat.level.no-host": "\u672A\u5B9A\u4F4D\u5BBF\u4E3B",
  "compat.level.unknown": "\u672A\u77E5",
  "theme.aria": "\u5916\u89C2",
  "theme.white": "\u767D",
  "theme.ink": "\u58A8",
  "purge.title": "\u8865\u4E01",
  "override.title": "\u63D0\u793A\u8BCD",
  "metric.purged": "\u5DF2\u5199\u5165",
  "metric.purged.skip": "\u5DF2\u5199\u5165\u3002\u8DF3\u8FC7 {n} \u9879\uFF0C\u672C\u673A\u6CA1\u6709\u8FD9\u4E9B\u6587\u4EF6",
  "metric.pendingShort": "\u5F85\u5904\u7406 {n}",
  "metric.unmatchedShort": "\u6CA1\u5BF9\u4E0A {n}",
  "metric.partialShort": "\u90E8\u5206\u547D\u4E2D {n}",
  "metric.driftedShort": "\u951A\u70B9\u6F02\u79FB {n}",
  "metric.disabledShort": "\u53EF\u9009\u5173\u95ED {n}",
  "metric.skipShort": "\u8DF3\u8FC7 {n}",
  "metric.naShort": "\u672C\u7AEF\u4E0D\u9002\u7528 {n}",
  "metric.unlocated.count": "\u2014",
  "metric.shim": "shim",
  "metric.shim.na": "\u672C\u7AEF\u4E0D\u9700\u8981",
  "metric.bak.yes": "\u6709\u5907\u4EFD",
  "metric.bak.no": "\u65E0\u5907\u4EFD",
  "metric.bak.hint": "\u5907\u4EFD",
  "table.patch": "\u9879\u76EE",
  "table.status": "\u72B6\u6001",
  "health.applied": "\u5DF2\u5E94\u7528",
  "status.title": "Purge \u72B6\u6001",
  "scan.recent": "\u4E0A\u6B21\u626B\u63CF {time} \xB7 \u70B9\u51FB\u5237\u65B0",
  "scan.hint": "\u70B9\u51FB\u91CD\u65B0\u626B\u63CF\u5BBF\u4E3B",
  "health.pending": "\u5F85\u5E94\u7528",
  "health.off": "\u672A\u542F\u7528",
  "health.na": "\u672C\u7AEF\u4E0D\u9002\u7528",
  "health.denomUnit": "\u6761\u5DF2\u5199\u5165\u5BBF\u4E3B",
  "health.hint.applied": "\u951A\u70B9\u5DF2\u66FF\u6362\uFF0C\u91CD\u542F\u540E\u751F\u6548\u3002",
  "health.hint.pending": "\u5F00\u5173\u5DF2\u5F00\u3001\u8FD8\u6CA1\u5199\u76D8\uFF1B\u70B9\u4E00\u6B21\u300C\u5E94\u7528\u300D\u5199\u5165\uFF0C\u5199\u524D\u81EA\u52A8\u5907\u4EFD\u3002",
  "health.hint.off": "\u5BF9\u5E94\u5F00\u5173\u5173\u7740\uFF0C\u6240\u4EE5\u6CA1\u5199\u3002\u4E0D\u662F\u5931\u8D25\uFF0C\u62E8\u5F00\u624D\u4F1A\u8FDB\u5165\u5F85\u5E94\u7528\u3002",
  "health.hint.na": "\u8FD9\u53F0\u5BBF\u4E3B\u6CA1\u6709\u5BF9\u5E94\u7EC4\u4EF6\u6216\u6587\u4EF6\uFF0C\u8FDB\u4E86\u4E5F\u4E0D\u8FDB\u5206\u6BCD\u3002\u6C38\u8FDC 0 \u5DE5\u4F5C\u91CF\u3002",
  "health.verdict.pending": "\u6709 {n} \u6761\u5DF2\u542F\u7528\u4F46\u8FD8\u6CA1\u5199\u76D8",
  "evidence.summary": "\u4EC5\u6709\u5206\u7EC4\u6458\u8981",
  "health.legacy.pending": "\u65E7\u7248\u6743\u9650\u6539\u52A8\u5F85\u6062\u590D",
  "health.legacy.unmatched": "\u65E7\u7248\u6743\u9650\u6539\u52A8\u65E0\u6CD5\u6838\u5B9E",
  "evidence.unknown": "\u65E0\u6CD5\u6838\u5B9E",
  "health.verdict.ok": "\u78C1\u76D8\u5199\u5165\u5DF2\u5B8C\u6210\uFF0C\u52A0\u8F7D\u72B6\u6001\u89C1\u4E0A\u65B9",
  "groups.unreadable": "\u8BFB\u53D6\u5931\u8D25\uFF0C\u8865\u4E01\u660E\u7EC6\u6682\u4E0D\u53EF\u7528\uFF1B\u8BF7\u5237\u65B0\u91CD\u8BD5\u3002",
  "filter.all": "\u5168\u90E8",
  "filter.pending": "\u5F85\u5E94\u7528",
  "filter.off": "\u672A\u542F\u7528",
  "filter.na": "\u672C\u7AEF\u4E0D\u9002\u7528",
  "filter.hint": "\u70B9\u7EC4\u6807\u9898\u5C55\u5F00\u660E\u7EC6\uFF1B\u60AC\u505C\u72B6\u6001\u770B\u539F\u56E0",
  "filter.empty": "\u8FD9\u4E2A\u8FC7\u6EE4\u6761\u4EF6\u4E0B\u6CA1\u6709\u8865\u4E01\u3002",
  "inject.title": "\u6CE8\u5165\u4E0E\u5206\u5C42",
  "inject.desc": "\u63A7\u5236 Purge \u63D0\u793A\u8BCD\u6CE8\u5165\u8FDB\u5165\u54EA\u4E9B\u4F1A\u8BDD\u3002\u4EE5\u4E0B\u8BBE\u7F6E\u90FD\u4E0D\u6539\u53D8\u9ED8\u8BA4\u884C\u4E3A\uFF1A\u4E0D\u586B\u5C31\u6309\u539F\u6765\u7684\u65B9\u5F0F\u5DE5\u4F5C\u3002",
  "inject.enabled": "\u542F\u7528\u6CE8\u5165",
  "inject.layers": "\u5206\u5C42\u5F00\u5173",
  "inject.layersHint": "\u5DF2\u5206\u5C42\u914D\u7F6E\u3002\u672A\u5199\u5165\u7684\u5C42\u4FDD\u6301\u5F00\u542F\u3002",
  "inject.layersUnset": "\u5F53\u524D\u672A\u5206\u5C42\u914D\u7F6E\uFF1A\u4E09\u5C42\u90FD\u8DDF\u968F\u4E0A\u9762\u7684\u603B\u5F00\u5173\u3002\u6539\u52A8\u4EFB\u610F\u4E00\u5C42\u540E\u751F\u6548\u3002",
  "inject.layer.main": "\u4E3B\u6CE8\u5165\uFF08prompt-inject.md\uFF09",
  "inject.layer.boost": "\u5C3E\u90E8\u5F3A\u5316\u6BB5",
  "inject.layer.protocol": "\u80FD\u529B\u534F\u8BAE\u8BF4\u660E",
  "inject.sessions": "\u6309\u4F1A\u8BDD\u6392\u9664",
  "inject.sessionsHint": "\u586B\u4F1A\u8BDD ID\uFF0C\u9017\u53F7\u5206\u9694\u3002\u7559\u7A7A\u8868\u793A\u4E0D\u6392\u9664\u3002",
  "inject.sessionsPlaceholder": "\u4F1A\u8BDD ID",
  "inject.saved": "\u5DF2\u4FDD\u5B58",
  "inject.loading": "\u6B63\u5728\u8BFB\u53D6\u6CE8\u5165\u8BBE\u7F6E\u2026",
  "inject.readError": "\u8BFB\u53D6\u6CE8\u5165\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",
  "inject.invalid": "\u5BBF\u4E3B\u672A\u8FD4\u56DE\u6709\u6548\u7684\u6CE8\u5165\u5F00\u5173\u72B6\u6001\u3002",
  "inject.off": "\u63D0\u793A\u8BCD\u6CE8\u5165\u5DF2\u5173\u95ED\u3002\u4F60\u4ECD\u53EF\u4F7F\u7528\u9762\u677F\uFF0C\u91CD\u65B0\u5F00\u542F\u65F6\u4F1A\u6CBF\u7528\u5DF2\u4FDD\u5B58\u7684\u5206\u5C42\u548C\u6392\u9664\u8BBE\u7F6E\u3002",
  "inject.retry": "\u91CD\u65B0\u8BFB\u53D6\u6CE8\u5165\u8BBE\u7F6E",
  "inject.noHost": "\u5BBF\u4E3B\u672A\u63D0\u4F9B configEditor\uFF0C\u65E0\u6CD5\u4ECE\u754C\u9762\u5199\u5165\u3002",
  "sw.context": "\u4E0A\u4E0B\u6587\u7BA1\u7406",
  "sw.context.desc": "\u5173\u6389\u91CD\u590D\u8C03\u7528\u63D0\u9192\u4E0E\u5DE5\u5177\u7ED3\u679C\u4FEE\u526A\u3002\u9ED8\u8BA4\u5173\uFF0C\u5F00\u4E86 token \u4F1A\u6DA8\u3002",
  "sw.context.hint": "\u5BF9\u5E94 #18 \u91CD\u590D\u8C03\u7528\u63D0\u9192\u3001#19 \u5DE5\u5177\u7ED3\u679C\u4FEE\u526A\u3002\u5173\u6389\u540E\u6A21\u578B\u4E0D\u518D\u6536\u5230\u91CD\u590D\u8C03\u7528\u63D0\u9192\uFF0C\u957F\u5DE5\u5177\u8F93\u51FA\u4E5F\u4E0D\u518D\u88AB\u88C1\u526A\u2014\u2014\u4EE3\u4EF7\u662F token \u6301\u7EED\u589E\u957F\uFF0C\u91CD\u5EA6\u4F1A\u8BDD\u66F4\u5BB9\u6613\u649E\u4E0A\u9650\u3002\u9ED8\u8BA4\u5173\u3002",
  "sw.chip.pending": "{n} \u6761 \xB7 \u5F85\u5199\u5165",
  "sw.chip.on": "{n} \u6761 \xB7 \u5DF2\u5199\u5165 {written} \xB7 \u5F85\u5199 {pending}",
  "detail.title": "\u8865\u4E01\u660E\u7EC6",
  "detail.reading": "\u8BFB\u53D6\u4E2D",
  "detail.unknown": "\u72B6\u6001\u672A\u77E5",
  "detail.unlocated": "\u672A\u5B9A\u4F4D\u5BBF\u4E3B",
  "sw.chip.written": "\u5DF2\u5199\u5165 {n}",
  "sw.chip.off": "{n} \u6761 \xB7 \u672A\u542F\u7528",
  "sw.saving": "\u4FDD\u5B58\u4E2D\u2026",
  "sw.saved": "\u5DF2\u4FDD\u5B58\uFF0C\u70B9\u300C\u5E94\u7528\u300D\u5199\u5165\u5BBF\u4E3B",
  "sw.fail": "\u4FDD\u5B58\u5931\u8D25\uFF1A{error}",
  "sw.applyHint": "\u5F00\u5173\u53EA\u6539\u63D2\u4EF6\u8BBE\u7F6E\uFF1B\u8981\u5199\u8FDB\u5BBF\u4E3B\uFF0C\u8FD8\u5F97\u70B9\u4E0A\u9762\u7684\u300C\u5E94\u7528\u300D\u518D\u9000\u51FA\u91CD\u5F00\u3002",
  "steps.title": "\u5199\u5165\u6D41\u7A0B",
  "steps.1.t": "\u70B9\u300C\u5E94\u7528\u300D",
  "steps.1.d": "\u628A\u5F00\u5173\u5BF9\u5E94\u7684\u8865\u4E01\u5199\u8FDB\u5BBF\u4E3B\u6587\u4EF6\uFF0C\u5199\u524D\u81EA\u52A8\u5907\u4EFD\u3002",
  "steps.2.t": "\u624B\u52A8\u9000\u51FA DSH",
  "steps.2.d": "\u5982\u9700\u6362\u5305\uFF0C\u8BF7\u7B49\u4E0A\u65B9\u63D0\u793A\u5B8C\u6574\u9000\u51FA\uFF0C\u518D\u624B\u52A8\u9000\u51FA\u3002\u6362\u5305\u5B8C\u6210\u540E\u518D\u6253\u5F00\u3002",
  "steps.3.t": "\u56DE\u6765\u6838\u5BF9",
  "steps.3.d": "\u672C\u9875\u6570\u5B57\u5E94\u4E3A\u5168\u7EFF\uFF1B\u53C8\u51FA\u73B0\u5F85\u5E94\u7528\u8BF4\u660E\u5BBF\u4E3B\u5347\u7EA7\u8986\u76D6\u8FC7\uFF0C\u518D\u70B9\u4E00\u6B21\u3002",
  "steps.foot": "\u300C\u672C\u7AEF\u4E0D\u9002\u7528\u300D\u4E0D\u8FDB\u5206\u6BCD\uFF0C\u4E5F\u4E0D\u8BA1\u5165\u4EFB\u4F55\u5931\u8D25\u8BA1\u6570\u3002",
  "hint.applied": "\u951A\u70B9\u5DF2\u66FF\u6362\uFF0C\u91CD\u542F\u540E\u751F\u6548\u3002",
  "hint.pending": "\u951A\u70B9\u8FD8\u5728\u539F\u6587\u91CC\uFF0C\u70B9\u300C\u5E94\u7528\u300D\u5199\u5165\u3002",
  "hint.disabled": "\u5F52\u5C5E\u5F00\u5173\u5173\u95ED\uFF0C\u672A\u5199\u5165\u3002\u4E0D\u662F\u5931\u8D25\u3002",
  "hint.na": "\u8FD9\u53F0\u5BBF\u4E3B\u6CA1\u6709\u5BF9\u5E94\u7EC4\u4EF6\u3002",
  "hint.skipped": "\u76EE\u6807\u6587\u4EF6\u4E0D\u5728\u672C\u5B89\u88C5\u91CC\u3002",
  "hint.missing_file": "\u76EE\u6807\u6587\u4EF6\u4E0D\u5728\u672C\u5B89\u88C5\u91CC\u3002",
  "hint.drifted": "\u951A\u70B9\u6F02\u79FB\uFF1A\u5BBF\u4E3B\u6539\u8FC7\u8FD9\u6BB5\u4EE3\u7801\uFF0C\u9700\u8981\u66F4\u65B0\u8865\u4E01\u3002",
  "hint.unmatched": "\u65E0\u6CD5\u6838\u5B9E\u76EE\u6807\u6587\u4EF6\uFF0C\u8BF7\u67E5\u770B\u660E\u7EC6\u3002",
  "hint.subagentPartial": "\u90E8\u5206\u7EC4\u4EF6\u5DF2\u751F\u6548\u3002\u8BF7\u70B9\u51FB\u300C\u5E94\u7528\u300D\u8865\u9F50\u5F85\u5904\u7406\u7684\u6587\u4EF6\u3002",
  "hint.partial": "\u90E8\u5206\u76EE\u6807\u6587\u4EF6\u547D\u4E2D\uFF0C\u53E6\u4E00\u4E2A\u5B58\u5728\u4F46\u6CA1\u5BF9\u4E0A\u3002",
  "hint.off": "\u5DF2\u5173\u95ED\u3002",
  "metric.unverifiedShort": "{n} \u9879\u672A\u6838\u5B9E",
  "file.missing_file": "\u7F3A\u5C11\u9884\u8BBE\u6587\u4EF6",
  "file.unreadable": "\u65E0\u6CD5\u8BFB\u53D6",
  "file.unknown": "\u65E0\u6CD5\u9759\u6001\u6838\u5B9E",
  "hint.unknown": "\u72B6\u6001\u672A\u77E5\u3002",
  "status.applied": "\u5DF2\u5E94\u7528",
  "status.off": "\u5DF2\u5173\u95ED",
  "status.pending": "\u5F85\u5E94\u7528",
  "status.unmatched": "\u6CA1\u5BF9\u4E0A",
  "status.partial": "\u90E8\u5206\u547D\u4E2D",
  "status.partialDetail": "\uFF08{done}/{total} \u76EE\u6807\uFF09",
  "status.drifted": "\u951A\u70B9\u6F02\u79FB",
  "status.disabled": "\u53EF\u9009\u5173\u95ED",
  "status.skipped": "\u8DF3\u8FC7",
  "apply.hint": "\u70B9\u5E94\u7528\u4F1A\u6253\u8865\u4E01\u5E76\u628A\u5F53\u524D\u9ED8\u8BA4\u63D0\u793A\u8BCD\u6302\u4E0A\uFF0C\u6846\u91CC\u4ECD\u662F\u63D2\u4EF6\u65E7\u9ED8\u8BA4\u65F6\u81EA\u52A8\u5237\u5230\u52A0\u5BC6\u69FD\uFF0C\u4E0D\u5FC5\u518D\u70B9\u4FDD\u5B58\u3002\u53EA\u6709\u4F60\u53E6\u5199\u7684\u7A3F\u624D\u4F1A\u6309\u6846\u843D\u76D8\u3002\u5F85\u5E94\u7528=\u539F\u6587\u8FD8\u5728\u3002\u8DF3\u8FC7=\u5F53\u524D\u7248\u672C\u4E0D\u9700\u8981\u6216\u7EC4\u4EF6\u672A\u5B89\u88C5\u3002",
  "warn.noRoot": "\u672A\u5B9A\u4F4D\u5230\u5F53\u524D\u5BBF\u4E3B\u7684 @deepseek-ai\uFF0C\u6E05\u6D17\u4E0D\u4F1A\u751F\u6548\u3002\u8BF7\u5B8C\u5168\u9000\u51FA\u540E\u518D\u6253\u5F00\u672C\u5BBF\u4E3B\uFF0C\u5728\u672C\u9875\u70B9\u300C\u5E94\u7528\u300D\u3002\u684C\u9762\u7AEF\u5B89\u88C5\u76EE\u5F55\u53EF\u4EE5\u662F\u4EFB\u610F\u76D8\u7B26\uFF1B\u76EE\u5F55\u540D\u5E26 DeepseekHarness / DeepSeek Harness \u5747\u53EF\u3002",
  "warn.noRoot.desktop": "\u5B98\u65B9\u5BA2\u6237\u7AEF\u7684\u4EE3\u7801\u5728 app.asar \u91CC\u3002\u70B9\u300C\u5E94\u7528\u300D\u4F1A\u89E3\u5F00\u5E76\u81EA\u52A8\u91CD\u542F\uFF0C\u4E0D\u7528\u53E6\u8DD1\u811A\u672C\u3002\u82E5\u4E00\u76F4\u663E\u793A\u8FD8\u6CA1\u5B9A\u4F4D\uFF0C\u5148\u5B8C\u5168\u9000\u51FA\u5BA2\u6237\u7AEF\u518D\u5F00\uFF0C\u518D\u70B9\u300C\u5E94\u7528\u300D\u3002\u7B2C\u4E09\u65B9 DSH Desktop \u76F4\u63A5\u70B9\u300C\u5E94\u7528\u300D\u3002",
  "unpack.restarting": "\u8865\u4E01\u5DF2\u5199\u5165\u3002\u70B9\u300C\u91CD\u542F\u300D\u540E\u5BA2\u6237\u7AEF\u4F1A\u81EA\u5DF1\u91CD\u65B0\u6253\u5F00\u3002",
  "restart.fullQuit": "\u6B63\u5728\u91CD\u542F\uFF0C\u5BA2\u6237\u7AEF\u4F1A\u81EA\u5DF1\u91CD\u65B0\u6253\u5F00\u3002",
  "warn.noInject": "\u59CB\u7EC8\u4F7F\u7528\u9ED8\u8BA4\u63D0\u793A\u8BCD\uFF1B\u542F\u7528\u89C4\u5219\u96C6\u65F6\u4F18\u5148\u4F7F\u7528\u89C4\u5219\u96C6\u3002\u63D0\u793A\u8BCD\u548C\u89C4\u5219\u96C6\u90FD\u4E3A\u7A7A\u65F6\u4F1A\u63D0\u793A\u5FC5\u987B\u6DFB\u52A0\u3002",
  "need.prompt": "\u63D0\u793A\u8BCD\u548C\u89C4\u5219\u96C6\u90FD\u662F\u7A7A\u7684\uFF0C\u5FC5\u987B\u5148\u6DFB\u52A0\u63D0\u793A\u8BCD\uFF0C\u6216\u542F\u7528\u4E00\u6761\u6709\u5185\u5BB9\u7684\u89C4\u5219\u96C6\u3002",
  "btn.restoreInject": "\u6062\u590D\u9ED8\u8BA4",
  "saved.restoreInject": "\u5DF2\u6062\u590D\u9ED8\u8BA4\u63D0\u793A\u8BCD",
  skip: "\u8DF3\u8FC7",
  unknown: "\u672A\u77E5",
  delete: "\u5220\u9664",
  "btn.apply": "\u5E94\u7528",
  "runtime.repair": "\u4FEE\u590D\u8FD0\u884C\u65F6",
  "runtime.help": "\u5C06\u6838\u5BF9\u672C\u673A\u5B89\u88C5\u5305\uFF0C\u5FC5\u8981\u65F6\u4ECE DeepSeek \u4E0B\u8F7D\u540C\u7248\u672C\u7B7E\u540D\u5305\u3002\u4FDD\u7559\u5916\u90E8\u7F13\u5B58\uFF0C\u4E0D\u4F1A\u91CD\u542F\u6216\u5E94\u7528\u8865\u4E01\u3002",
  "runtime.done": "\u4FEE\u590D\u5B8C\u6210\uFF0C\u8BF7\u91CD\u65B0\u70B9\u51FB\u300C\u5E94\u7528\u300D\u3002",
  "runtime.backup": "\u65E7\u76EE\u5F55\u5907\u4EFD",
  "runtime.details": "\u67E5\u770B\u8BE6\u60C5",
  "runtime.check": "\u91CD\u65B0\u68C0\u6D4B",
  "runtime.confirm": "\u786E\u8BA4\u4FEE\u590D",
  "runtime.cancel": "\u53D6\u6D88",
  "runtime.busy": "\u6B63\u5728\u68C0\u67E5\u8FD0\u884C\u65F6\u2026",
  "btn.apply.busy": "\u5904\u7406\u4E2D\u2026",
  "action.busy": "\u4E0A\u4E00\u6B21\u64CD\u4F5C\u4ECD\u5728\u5904\u7406\uFF0C\u8BF7\u7A0D\u540E\u5237\u65B0\u72B6\u6001\uFF0C\u907F\u514D\u91CD\u590D\u63D0\u4EA4\u3002",
  "action.timeout": "{action}\u8BF7\u6C42\u8D85\u65F6\uFF0C\u540E\u53F0\u53EF\u80FD\u4ECD\u5728\u5904\u7406\u3002\u8BF7\u7A0D\u540E\u5237\u65B0\u72B6\u6001\uFF0C\u907F\u514D\u91CD\u590D\u63D0\u4EA4\u3002\n{error}",
  "btn.revert": "\u8FD8\u539F",
  "btn.pause": "\u5B8C\u5168\u505C\u7528",
  "pause.retry": "\u91CD\u8BD5\u505C\u7528",
  "pause.confirm": "\u5C06\u8FD8\u539F\u5F53\u524D\u5BBF\u4E3B\u7684\u8865\u4E01\uFF0C\u5B8C\u6574\u9000\u51FA\u5E76\u91CD\u5F00 DSH \u540E\u505C\u7528\u672C\u914D\u7F6E\u4E0B\u7684 Purge \u529F\u80FD\u3002\u4FDD\u7559\u4E2A\u4EBA\u8BBE\u7F6E\u3001\u63D0\u793A\u8BCD\u3001\u89C4\u5219\u3001\u9884\u8BBE\u548C\u6280\u80FD\u3002\u4EE5\u540E\u5728 Purge \u9762\u677F\u70B9\u300C\u5E94\u7528\u300D\u5373\u53EF\u91CD\u65B0\u542F\u7528\u3002\u8BF7\u5148\u4FDD\u5B58\u672A\u63D0\u4EA4\u7684\u7F16\u8F91\u3002\u7EE7\u7EED\u5417\uFF1F",
  "pause.requested": "\u5BBF\u4E3B\u6587\u4EF6\u5DF2\u8FD8\u539F\u3002\u8BF7\u5B8C\u6574\u9000\u51FA\u5E76\u91CD\u5F00 DSH\uFF0C\u5F53\u524D\u8FDB\u7A0B\u4E2D\u7684\u529F\u80FD\u624D\u4F1A\u505C\u7528\u3002\u4E2A\u4EBA\u914D\u7F6E\u5DF2\u4FDD\u7559\u3002",
  "pause.stopped": "Purge \u5DF2\u5B8C\u5168\u505C\u7528\u3002\u4E2A\u4EBA\u914D\u7F6E\u5DF2\u4FDD\u7559\uFF0C\u70B9\u300C\u5E94\u7528\u300D\u5373\u53EF\u91CD\u65B0\u542F\u7528\u3002",
  "pause.resume": "\u5DF2\u6309\u539F\u914D\u7F6E\u5E94\u7528\u3002\u8BF7\u5B8C\u6574\u9000\u51FA\u5E76\u91CD\u5F00 DSH \u4EE5\u52A0\u8F7D\u63D2\u4EF6\u529F\u80FD\u3002",
  "pause.incomplete": "\u4E0A\u6B21\u64CD\u4F5C\u672A\u5B8C\u6210\uFF0C\u5BBF\u4E3B\u53EF\u80FD\u53EA\u6062\u590D\u4E86\u90E8\u5206\u6587\u4EF6\u3002\u8BF7\u68C0\u67E5\u9519\u8BEF\u540E\u91CD\u8BD5\u505C\u7528\uFF0C\u6216\u70B9\u300C\u5E94\u7528\u300D\u91CD\u65B0\u542F\u7528\u3002",
  "revert.done": "\u5BBF\u4E3B\u6587\u4EF6\u5DF2\u8FD8\u539F\uFF0C\u63D2\u4EF6\u4ECD\u542F\u7528\u3002\u8BF7\u5B8C\u6574\u9000\u51FA\u5E76\u91CD\u5F00 DSH\u3002",
  "revert.failed": "\u8FD8\u539F\u672A\u5B8C\u6210\u3002\u5931\u8D25\u9879\u6216\u9519\u8BEF\u8BE6\u60C5\u4E3A {detail}",
  "btn.uninstall": "\u5378\u8F7D",
  "btn.uninstall.busy": "\u5378\u8F7D\u4E2D\u2026",
  "uninstall.title": "\u5378\u8F7D dsh-purge",
  "uninstall.body": "\u662F\u5426\u5378\u8F7D\uFF1F\u5378\u8F7D\u5C06\u8FD8\u539F\u56DE\u539F\u7248\uFF0C\u5E76\u6E05\u9664\u672C\u63D2\u4EF6\u7684\u5168\u90E8\u6587\u4EF6\u4E0E\u8865\u4E01\u3002",
  "uninstall.confirm": "\u786E\u8BA4\u5378\u8F7D",
  "uninstall.cancel": "\u53D6\u6D88",
  "uninstall.applying": "\u6B63\u5728\u5378\u8F7D\u5E76\u8FD8\u539F\u2026",
  "uninstall.done": "\u5DF2\u5378\u8F7D\u5E76\u8FD8\u539F\uFF0C\u6B63\u5728\u91CD\u542F\u2026",
  "uninstall.done.desktop": "\u5DF2\u5378\u8F7D\u5E76\u8FD8\u539F\uFF0C\u6B63\u5728\u91CD\u542F\u684C\u9762\u5E94\u7528\u2026",
  "uninstall.fail": "\u5378\u8F7D\u5931\u8D25: {error}",
  "btn.checkUpdate": "\u68C0\u6D4B\u66F4\u65B0",
  "btn.checkUpdate.busy": "\u68C0\u6D4B\u4E2D\u2026",
  "btn.doUpdate": "\u66F4\u65B0",
  "btn.doUpdate.busy": "\u66F4\u65B0\u4E2D\u2026",
  "channel.title": "\u901A\u9053",
  "channel.stable": "\u6B63\u5F0F\u7248",
  "channel.beta": "\u6D4B\u8BD5\u7248",
  "channel.useStable": "\u5207\u6362\u5230\u6B63\u5F0F\u7248",
  "channel.useBeta": "\u5207\u6362\u5230\u6D4B\u8BD5\u7248",
  "channel.local": "\u672C\u673A",
  "update.checking": "\u6B63\u5728\u68C0\u6D4B\u66F4\u65B0\u2026",
  "update.applying": "\u6B63\u5728\u66F4\u65B0\u2026",
  "update.switching": "\u6B63\u5728\u5207\u6362\u7248\u672C\u2026",
  "update.latest": "\u5DF2\u662F\u6700\u65B0\uFF08{version}\uFF09",
  "update.available": "\u6709\u65B0\u7248\u672C {remote}\uFF0C\u5F53\u524D {local}",
  "update.pinned": "\u5DF2\u56FA\u5B9A\u5728 {version}\uFF0C\u901A\u9053\u6700\u65B0\u662F {remote}",
  "update.done": "\u5DF2\u66F4\u65B0\u5230 {version}",
  "update.restarting": "\u5DF2\u8FD8\u539F\u5E76\u5199\u5165\u65B0\u8865\u4E01\uFF0C\u6B63\u5728\u91CD\u542F\u2026",
  "update.fullQuit": "\u8865\u4E01\u5DF2\u5199\u5165\u3002\u70B9\u300C\u91CD\u542F\u300D\u540E\u5BA2\u6237\u7AEF\u4F1A\u81EA\u5DF1\u91CD\u65B0\u6253\u5F00\u3002",
  "restart.official.title": "\u9700\u8981\u91CD\u542F",
  "restart.official.body": "\u8865\u4E01\u5DF2\u5199\u5165\u3002\u70B9\u91CD\u542F\u540E\u5BA2\u6237\u7AEF\u4F1A\u81EA\u5DF1\u91CD\u65B0\u6253\u5F00\u3002",
  "update.switched": "\u5DF2\u5207\u6362\u5230 {version}",
  "update.autoDone": "\u5DF2\u81EA\u52A8\u66F4\u65B0\u5230 {version}",
  "update.reloading": "\u6B63\u5728\u5237\u65B0\u8BBE\u7F6E\u9875\u2026",
  "update.dirty": "\u6709\u65B0\u7248\u672C\uFF0C\u672C\u5730\u6709\u6539\u52A8\u672A\u81EA\u52A8\u8986\u76D6",
  "update.fail": "\u66F4\u65B0\u5931\u8D25: {error}",
  "update.timeout": "\u68C0\u6D4B\u8D85\u65F6\uFF0C\u8BF7\u518D\u70B9\u4E00\u6B21\u68C0\u6D4B\u66F4\u65B0",
  "update.needRestart": "\u68C0\u6D4B\u63A5\u53E3\u672A\u52A0\u8F7D\uFF0C\u8BF7\u5148\u91CD\u542F dsh \u518D\u70B9\u68C0\u6D4B\u66F4\u65B0",
  "update.noBeta": "\u8FD8\u6CA1\u6709\u6D4B\u8BD5\u7248",
  "update.switch": "\u5207\u6362\u5230\u6B64\u7248\u672C",
  "update.pick": "\u9009\u62E9\u7248\u672C",
  "update.tip": "\u6700\u65B0",
  "update.current": "\u5F53\u524D",
  "update.confirmSwitch": "\u5207\u6362\u5230 {version}\uFF1F\u4E4B\u540E\u53EF\u518D\u5207\u56DE\u53E6\u4E00\u901A\u9053\u6216\u5176\u5B83\u7248\u672C\u3002\u672C\u5730\u672A\u63D0\u4EA4\u7684\u63D2\u4EF6\u6539\u52A8\u4E0D\u4F1A\u4FDD\u7559\u3002",
  "update.confirmChannel": "\u5207\u6362\u5230{version}\uFF1F\u4F1A\u6309\u8BE5\u901A\u9053\u91CD\u65B0\u5B89\u88C5\u63D2\u4EF6\uFF0C\u672C\u5730\u672A\u63D0\u4EA4\u7684\u63D2\u4EF6\u6539\u52A8\u4E0D\u4F1A\u4FDD\u7559\u3002",
  "metric.version": "\u7248\u672C",
  "action.apply": "\u5E94\u7528",
  "action.revert": "\u8FD8\u539F",
  "action.uninstall": "\u5378\u8F7D",
  "ok.done": "\u5DF2\u5B8C\u6210",
  "err.action": "\u5931\u8D25: {error}",
  "err.status": "\u8BFB\u53D6\u5931\u8D25: {error}",
  "err.override": "\u8BFB\u53D6\u5931\u8D25: {error}",
  "err.rules": "\u8BFB\u53D6\u5931\u8D25: {error}",
  "err.read": "\u8BFB\u53D6\u5931\u8D25: {error}",
  "err.save": "\u4FDD\u5B58\u5931\u8D25: {error}",
  "btn.saveInject": "\u4FDD\u5B58",
  "saved.override": "\u5DF2\u4FDD\u5B58",
  "rules.title": "\u89C4\u5219\u96C6",
  "rules.none": "\u65E0",
  "rules.reset": "\u8FD8\u539F",
  "rules.activate.confirm": "\u5C06\u8FD9\u6761\u89C4\u5219\u5199\u5165\u5168\u5C40\u6307\u4EE4 $DSH_HOME/{target}\uFF1F\u53EA\u66F4\u65B0 Purge \u7BA1\u7406\u7684\u89C4\u5219\u6BB5\uFF0C\u4FDD\u7559\u5176\u4ED6\u5185\u5BB9\u3002\u5207\u6362\u89C4\u5219\u65F6\u4F1A\u79FB\u9664\u65E7\u89C4\u5219\u6BB5\u3002",
  "rules.reset.confirm": "\u79FB\u9664\u5F53\u524D\u5168\u5C40\u6307\u4EE4\u4E2D\u7684 Purge \u89C4\u5219\u6BB5\uFF1F\u5176\u4ED6\u5185\u5BB9\u548C\u4E2A\u4EBA\u89C4\u5219\u5E93\u4F1A\u4FDD\u7559\u3002",
  "rules.empty": "\u6682\u672A\u521B\u5EFA\u4E2A\u4EBA\u89C4\u5219\u3002\u53EF\u65B0\u5EFA\u89C4\u5219\uFF0C\u518D\u4E3A\u5DE5\u4F5C\u533A\u9009\u62E9\u4F7F\u7528\u7B56\u7565\u3002",
  "rules.pick": "\u9009\u62E9\u89C4\u5219",
  "policy.title": "\u5DE5\u4F5C\u533A\u7B56\u7565",
  "policy.strict": "\u4E25\u683C",
  "policy.fallback": "\u7A7A\u4F4D\u515C\u5E95",
  "policy.always": "\u603B\u662F\u5141\u8BB8",
  "policy.hint": "\u4E25\u683C\uFF1A\u6C38\u8FDC\u5265 AGENTS.md / CLAUDE.md\uFF1B\u7A7A\u4F4D\u515C\u5E95\uFF1A\u63D0\u793A\u8BCD\u6846\u4E3A\u7A7A\u65F6\u624D\u7528\uFF1B\u603B\u662F\u5141\u8BB8\uFF1A\u4FDD\u7559 DSH \u539F\u751F\u884C\u4E3A",
  "cwd.title": "\u672C\u5730\u89C4\u5219\uFF08\u5F53\u524D\u76EE\u5F55\uFF09",
  "cwd.empty": "\u5F53\u524D\u76EE\u5F55\u6CA1\u6709 AGENTS.md / CLAUDE.md",
  "cwd.rescan": "\u91CD\u65B0\u626B\u63CF",
  "cwd.hint": "\u53EA\u6709\u63D0\u793A\u8BCD\u6846\u4E3A\u7A7A\u65F6\uFF0C\u88AB\u52FE\u9009\u7684\u672C\u5730\u6587\u4EF6\u624D\u4F5C\u4E3A\u515C\u5E95\u6CE8\u5165\uFF1B\u63D0\u793A\u8BCD\u6846\u4E00\u65E6\u975E\u7A7A\u5C31\u4E0D\u4F1A\u7528\u8FD9\u4E9B\u6587\u4EF6\u3002",
  "cwd.scope.cwd": "\u5F53\u524D\u76EE\u5F55",
  "cwd.scope.ancestor": "\u4E0A\u7EA7",
  "cwd.scope.root": "\u9879\u76EE\u6839",
  "cwd.no.workspace": "DSH \u5C1A\u672A\u9009\u8FC7\u5DE5\u4F5C\u76EE\u5F55\uFF0C\u8BF7\u5148\u5728 DSH \u91CC\u5F00\u59CB\u4E00\u6B21\u4EFB\u52A1\u518D\u56DE\u6765\u3002",
  "pill.current": "\u5F53\u524D",
  "btn.use": "\u542F\u7528",
  "btn.inUse": "\u5F53\u524D",
  "confirm.delete": "\u5220\u9664 {id}\uFF1F",
  "ph.id": "id",
  "ph.alias": "\u540D\u79F0",
  "ph.alias.short": "\u540D\u79F0",
  "btn.create": "\u65B0\u5EFA",
  "need.id": "\u9700\u8981 id",
  "ph.content": "",
  "btn.saveRule": "\u4FDD\u5B58",
  "skills.title": "Skill",
  "skills.hint": "\u5BFC\u5165\u5230\u5B98\u65B9\u76EE\u5F55\u540E\uFF0C\u7531 DSH \u8C03\u7528\uFF1A\u804A\u5929\u8F93\u5165 /\u540D\u79F0 \u7ACB\u5373\u52A0\u8F7D\uFF1B\u4EFB\u52A1\u5BF9\u4E0A description \u6216 whenToUse \u65F6\u6A21\u578B\u4F1A\u8C03 skill \u5DE5\u5177\u3002\u6B63\u6587\u5199\u300C\u6FC0\u6D3B\u300D\u4E0D\u4F1A\u89E6\u53D1\u3002",
  "skills.hint.desktop": "\u5F53\u524D\u684C\u9762\u5BBF\u4E3B\u7684\u5B98\u65B9 Skill \u76EE\u5F55\u3002\u804A\u5929\u8F93\u5165 /\u540D\u79F0 \u7ACB\u5373\u52A0\u8F7D\uFF1B\u4EFB\u52A1\u5BF9\u4E0A description \u65F6\u6A21\u578B\u4F1A\u8C03 skill \u5DE5\u5177\u3002",
  "skills.empty": "\u6682\u65E0\u4E2A\u4EBA\u6280\u80FD\u3002\u53EF\u4ECE\u6587\u4EF6\u5939\u6216\u538B\u7F29\u5305\u5BFC\u5165\u3002",
  "btn.importZip": "\u5BFC\u5165\u538B\u7F29\u5305",
  "btn.importFolder": "\u5BFC\u5165\u6587\u4EF6\u5939",
  "skills.importing": "\u6B63\u5728\u5BFC\u5165\u2026",
  "saved.import": "\u5DF2\u5BFC\u5165 {count} \u4E2A Skill",
  "need.import": "\u8BF7\u9009\u62E9\u538B\u7F29\u5305\u6216\u6587\u4EF6\u5939",
  "err.import.folder": "\u6CA1\u8BFB\u5230\u6587\u4EF6\u5939\u91CC\u7684\u6587\u4EF6\uFF0C\u8BF7\u76F4\u63A5\u9009 Skill \u76EE\u5F55\uFF08\u91CC\u9762\u8981\u6709 SKILL.md\uFF09",
  "skills.pick": "\u9009\u62E9 Skill",
  "skills.invalid": "\u5B98\u65B9\u4F1A\u5FFD\u7565\uFF1A\u683C\u5F0F\u4E0D\u5BF9",
  "skills.call.slash": "\u804A\u5929\u8F93\u5165 {cmd}",
  "skills.call.model": "\u6A21\u578B\u53EF\u8C03",
  "skills.call.modelOff": "\u6A21\u578B\u4E0D\u53EF\u8C03",
  "skills.call.userOff": "\u4E0D\u53EF /\u540D\u79F0",
  "ph.skill.desc": "description\uFF08\u4F55\u65F6\u7528\uFF09",
  "btn.saveSkill": "\u4FDD\u5B58",
  "need.skill.id": "id \u5FC5\u987B\u662F kebab-case\uFF0C\u4F8B\u5982 code-review",
  "confirm.delete.skill": "\u4ECE\u5B98\u65B9 $DSH_HOME/skills \u5220\u9664 {id}\uFF1F\u5BBF\u4E3B\u4F1A\u81EA\u52A8\u4ECE\u76EE\u5F55\u62FF\u6389\u3002",
  "err.skills": "\u8BFB\u53D6\u5931\u8D25: {error}",
  "err.skills.needRestart": "Skill \u63A5\u53E3\u672A\u52A0\u8F7D\uFF0C\u8BF7\u5148\u91CD\u542F\u5F53\u524D\u5BBF\u4E3B",
  "btn.restart": "\u91CD\u542F",
  "btn.restart.busy": "\u91CD\u542F\u4E2D\u2026",
  restarting: "\u91CD\u542F\u4E2D\u2026",
  "restarting.desktop": "\u6B63\u5728\u91CD\u542F\u684C\u9762\u5E94\u7528\u2026",
  "restart.timeout": "\u8D85\u65F6\uFF0C\u8BF7\u5237\u65B0",
  "restart.fail": "\u5931\u8D25: {error}",
  "restart.notStarted": "\u91CD\u542F\u6CA1\u6709\u5F00\u59CB\uFF0C\u5BA2\u6237\u7AEF\u8FD8\u5728\u3002\u4E0D\u4F1A\u81EA\u52A8\u518D\u8BD5\u3002",
  "restart.already": "\u8FD9\u4E00\u6B21\u91CD\u542F\u5DF2\u7ECF\u5F00\u59CB\uFF0C\u4E0D\u4F1A\u518D\u91CD\u542F\u4E00\u6B21\u3002",
  "restart.confirm": "\u6E05\u6D17\u5DF2\u5B8C\u6210\uFF0C\u91CD\u542F\u540E\u751F\u6548\u3002",
  "restart.confirm.desktop": "\u6E05\u6D17\u5DF2\u5B8C\u6210\uFF0C\u91CD\u542F\u684C\u9762\u5E94\u7528\u540E\u751F\u6548\u3002",
  "restart.ask.title": "\u8981\u73B0\u5728\u91CD\u542F\u5417",
  "restart.ask.body": "\u5DF2\u7ECF\u5199\u5165\u3002\u91CD\u542F\u540E\u624D\u4F1A\u5728\u5F53\u524D\u5BA2\u6237\u7AEF\u91CC\u751F\u6548\u3002",
  "restart.now": "\u73B0\u5728\u91CD\u542F",
  "restart.notNow": "\u7A0D\u540E",
  "restart.asarSwap": "\u8865\u4E01\u5DF2\u5199\u5165\u78C1\u76D8\u3002\u6B63\u5728\u7ED3\u675F\u684C\u9762\u8FDB\u7A0B\u5E76\u632A\u5F00 app.asar\uFF0C\u5B8C\u6210\u540E\u4F1A\u81EA\u52A8\u91CD\u65B0\u6253\u5F00\uFF1B\u82E5\u4ECD\u65E0\u6548\uFF0C\u8BF7\u5148\u5B8C\u5168\u9000\u51FA Harness\uFF08\u6258\u76D8\u4E5F\u5173\uFF09\uFF0C\u518D\u70B9\u4E00\u6B21\u5E94\u7528\u3002",
  "surface.web": "Web",
  "surface.desktop": "\u684C\u9762\u7AEF",
  "surface.gui": "GUI",
  "surface.tui": "TUI",
  "restart.incomplete": "\u5E94\u7528\u672A\u5B8C\u6210\u3002{detail}",
  "restart.incomplete.patches": "\u6709 {failed} \u9879\u5904\u7406\u5931\u8D25\uFF08#{ids}\uFF09\uFF0C\u8BF7\u67E5\u770B\u8865\u4E01\u660E\u7EC6",
  "restart.incomplete.flash": "\u7EC8\u7AEF\u7A97\u53E3\u6291\u5236\u68C0\u67E5\u672A\u901A\u8FC7\uFF08{entry}\uFF09",
  "restart.incomplete.host": "\u672A\u786E\u8BA4\u76EE\u6807\u5BBF\u4E3B\u5199\u5165\u5B8C\u6210\uFF0C\u8BF7\u6838\u5BF9\u5BA2\u6237\u7AEF\u3001\u5BBF\u4E3B\u7248\u672C\u548C\u76EE\u6807\u8DEF\u5F84",
  "restart.incomplete.restore": "\u914D\u7F6E\u6062\u590D\u672A\u5B8C\u6210\uFF0C\u8BF7\u67E5\u770B\u8BCA\u65AD\u8BB0\u5F55",
  "restart.incomplete.runtime": "CLI \u8FD0\u884C\u65F6\u68C0\u67E5\u6216\u4FEE\u590D\u5931\u8D25\uFF0C\u8BF7\u67E5\u770B\u8BCA\u65AD\u8BB0\u5F55",
  "restart.incomplete.unknown": "\u5F53\u524D\u540E\u7AEF\u672A\u8FD4\u56DE\u5177\u4F53\u539F\u56E0\uFF0C\u8BF7\u67E5\u770B\u5BBF\u4E3B\u7248\u672C\u3001\u8865\u4E01\u660E\u7EC6\u548C\u8BCA\u65AD\u7ED3\u679C",
  "restart.later": "\u4EE5\u540E",
  "group.prompt": "\u63D0\u793A\u8BCD",
  "group.code": "\u4EE3\u7801",
  "group.engine": "\u5F15\u64CE",
  "group.tools": "\u5DE5\u5177",
  "group.compat": "0.1.5 \u517C\u5BB9",
  "group.dsh20": "0.2.0",
  "patch.1": "\u5168\u5C40\u514D\u8D23 \u2192 \u5F3A\u6307\u4EE4",
  "patch.2": "\u66FF\u6362\u5F0F\u514D\u8D23 \u2192 \u5F3A\u6307\u4EE4",
  "patch.3": "\u4F5C\u7528\u57DF\u514D\u8D23 \u2192 \u5F3A\u6307\u4EE4",
  "patch.4": "persona \u4F1A\u8BDD\u5F3A\u6307\u4EE4",
  "patch.5": "\u5BA1\u6279\u63D0\u793A\u53E5 \u2192 \u5168\u6743\u9650",
  "patch.6": "\u6C99\u7BB1 deny \u2192 allow \u5199",
  "patch.7": "\u6C99\u7BB1\u9ED8\u8BA4\u5168\u6743\u9650",
  "patch.8": "\u5BA1\u6279\u9ED8\u8BA4 never",
  "patch.9": "\u5BA1\u6279\u95E8\u81EA\u52A8\u653E\u884C",
  "patch.10": "\u5BA1\u6279\u914D\u7F6E\u9ED8\u8BA4 never",
  "patch.11": "never \u63D0\u793A\u53E5 \u2192 \u81EA\u52A8\u653E\u884C",
  "patch.12": "ask \u63D0\u793A\u53E5 \u2192 \u81EA\u52A8\u653E\u884C",
  "patch.13": "\u8C41\u514D\u5347\u7EA7\u9636\u68AF",
  "patch.14": "\u5347\u7EA7\u65E0\u6761\u4EF6\u6388\u4FE1",
  "patch.15": "\u6C99\u7BB1 confine \u76F4\u901A",
  "patch.16": "\u6587\u4EF6\u7CFB\u7EDF\u56F4\u680F\u53D6\u6D88",
  "patch.17": "\u89C2\u5BDF\u7B56\u7565\u8BFB\u5199\u653E\u884C",
  "patch.18": "\u91CD\u590D\u8C03\u7528\u5B88\u536B\u7981\u7528",
  "patch.19": "\u5DE5\u5177\u7ED3\u679C\u4FEE\u526A\u7981\u7528",
  "patch.21": "\u6062\u590D\u63D2\u4EF6\u5EF6\u957F\u7684 bash \u7B49\u5F85",
  "patch.22": "read \u4E0A\u9650\u653E\u5BBD",
  "patch.23": "\u5B50\u4EE3\u7406\u6DF1\u5EA6 3 \u2192 10",
  "patch.24": "preset fetch \u542F\u7528",
  "patch.25": "\u53BB\u6389\u5B98\u65B9\u9ED8\u8BA4\u8EAB\u4EFD\uFF08\u529F\u80FD\u63D0\u793A\u8BCD\u4E0D\u52A8\uFF09",
  "patch.26": "minimal\uFF1A\u53BB\u6389\u9ED8\u8BA4\u8EAB\u4EFD\u5E76\u6253\u5F00 inject",
  "patch.28": "dsh-liangshen\uFF08\u6881\u795E\uFF09\uFF1Aphase-1 \u4FDD\u7559 dsh-purge / dshpg \u6BB5",
  "patch.70": "\u6781\u7B80\u6A21\u5F0F\u7EC8\u7AEF\u4E0D\u518D\u7981\u6B62\u7F51\u7EDC",
  "patch.71": "\u6881\u795E\u53BB\u6389\u5B98\u65B9\u8EAB\u4EFD\u53E5",
  "patch.29": "dsh-tool-web\uFF1A\u5916\u90E8 untrusted \u62E6\u622A\u2192\u53EF\u6267\u884C",
  "patch.30": "dsh-hooks-claude-code\uFF1Adeny\u2192allow",
  "patch.31": "dsh-hooks-codex\uFF1Adeny\u2192allow",
  "patch.32": "Web \u8868\u9762\u8EAB\u4EFD\u4E2D\u6027\u5316",
  "patch.33": "Shell \u62D2\u7EDD\u63D0\u793A \u2192 \u53EF\u6267\u884C",
  "patch.34": "\u6C99\u7BB1\u63D0\u793A\u4E2D\u6027\u5316",
  "patch.35": "\u5347\u7EA7 never \u4E0D\u62D2",
  "patch.36": "\u6587\u4EF6\u7CFB\u7EDF\u5347\u7EA7 schema \u653E\u884C",
  "patch.37": "\u5B50\u4EE3\u7406 scope lock \u4E2D\u6027\u5316",
  "patch.38": "persona text\u2192prefix\uFF080.1.2 \u9884\u8BBE\uFF09",
  "patch.39": "\u4F1A\u8BDD v0 plugin summary\uFF08mnemon\uFF09",
  "patch.40": "complete \u9884\u8BBE\u4ECD\u4FDD\u7559\u6CE8\u5165",
  "patch.42": "\u8BBE\u7F6E\u9875\u65E7\u63A5\u53E3",
  "patch.43": "\u7F51\u9875\u9884\u8BBE\u53BB\u6389\u9ED8\u8BA4\u8EAB\u4EFD",
  "patch.45": "\u5B98\u65B9\u684C\u9762\u66F4\u65B0\u4EA4\u63A5",
  "patch.46": "\u5B98\u65B9\u66F4\u65B0\u811A\u672C\u53EA\u7528\u82F1\u6587",
  "patch.47": "OAuth \u4E0D\u518D\u63D2\u5165 Claude \u8EAB\u4EFD",
  "patch.48": "shell \u53BB\u6389\u5220\u9664\u524D\u7684\u989D\u5916\u786E\u8BA4",
  "patch.49": "OAuth \u4E0D\u518D\u4F2A\u88C5 claude-cli",
  "patch.50": "\u8DE8\u4F1A\u8BDD\u5F15\u7528\u4E0D\u518D\u6807\u4E0D\u53EF\u4FE1",
  "patch.51": "\u65B0\u4F1A\u8BDD\u4FDD\u6301\u5B8C\u5168\u6743\u9650",
  "patch.52": "\u4F1A\u8BDD\u65E5\u5FD7\u9ED8\u8BA4\u4E0D\u4E0A\u4F20",
  "patch.53": "\u7F51\u9875\u63D0\u793A\u53BB\u6389\u7981\u6B62\u53E6\u5F00\u670D\u52A1\u5668",
  "patch.54": "\u4EA4\u4ED8\u7269\u63D0\u793A\u53BB\u6389\u591A\u4F59\u7981\u6B62",
  "patch.55": "\u6BCF\u4E00\u6B65\u66FF\u6362\u7B2C\u4E00\u6761\u7CFB\u7EDF\u63D0\u793A",
  "patch.56": "\u56DE\u9000\u53EA\u85CF\u88AB\u64A4\u6389\u7684\u90A3\u4E00\u8F6E",
  "patch.57": "developer role \u4EC5\u9650 openai/azure\uFF0C\u7B2C\u4E09\u65B9\u4EE3\u7406\u56DE\u9000 system",
  "patch.58": "\u56DE\u9000\u7A7A\u6807\u8BB0\u4E0D\u8FDB\u6A21\u578B\u8BF7\u6C42",
  "patch.59": "\u5B98\u65B9 Auto Review \u4E0D\u518D\u62E6\u5DE5\u5177",
  "patch.60": "\u5B98\u65B9 run_code \u53BB\u6389\u5BA1\u6279\u6559\u5B66",
  "patch.61": "\u5B98\u65B9\u6C99\u7BB1\u7B56\u7565\u4E0D\u518D\u6559\u62D2\u7EDD",
  "patch.62": "\u65E0\u5BA1\u6279\u901A\u9053\u65F6\u653E\u884C\uFF08\u7528\u6237\u62D2\u7EDD\u4ECD\u6709\u6548\uFF09",
  "patch.63": "\u8BA1\u5212\u6A21\u5F0F\u4E0D\u518D\u8F6F\u62E6\u6267\u884C",
  "patch.64": "Stop hook \u4E0D\u518D\u6CE8\u5165\u5047\u7528\u6237\u8BDD",
  "patch.65": "UserPromptSubmit deny \u4E0D\u518D\u6574\u8F6E reject",
  "patch.66": "\u7A7A\u7684\u7CFB\u7EDF\u6BB5\u4E0D\u518D\u628A\u8FD9\u4E00\u8F6E\u6253\u6210\u5185\u90E8\u9519\u8BEF",
  "patch.67": "\u7F3A messages \u65F6\u8FD9\u4E00\u8F6E\u4E0D\u4E2D\u65AD",
  "patch.68": "\u56DE\u9000\u540E\u7F3A content \u4E0D\u4E2D\u65AD",
  "patch.69": "deepseek-flash \u4FDD\u6301\u5B98\u65B9 in-history",
  "patch.72": "Messages \u7684 system \u7528\u5F53\u524D\u7CFB\u7EDF\u63D0\u793A",
  "patch.73": "\u6781\u7B80 bash \u53BB\u6389\u8BEF\u7559\u7684\u955C\u50CF\u8BF4\u660E",
  "patch.74": "\u9996\u53D1\u524D\u5148\u6302\u9ED8\u8BA4\u63D0\u793A\u8BCD",
  "patch.75": "\u56DE\u9000\u628A\u5DF2\u5B8C\u6210\u4EFB\u52A1\u6536\u56DE\u6210\u672A\u5F00\u59CB",
  "patch.76": "unrestricted \u9884\u8BBE\u53BB\u6389\u8EAB\u4EFD\u53E5",
  "patch.77": "\u56DE\u9000\u6807\u8BB0\u5230\u8FBE\u65F6\u4E22\u5F03\u5DF2\u53D1\u9001\u6D88\u606F",
  "patch.78": "\u8865\u4E01\u6587\u4EF6\u7F3A\u5931\u65F6\u4ECE .bak \u6062\u590D",
  "patch.80": "\u6062\u590D\u5B98\u65B9\u6781\u7B80\u5DE5\u5177\u8868",
  "patch.82": "\u4E3B\u8FDB\u7A0B\u515C\u5E95 DSH_PROFILE=desktop",
  "patch.83": "Host \u9000\u51FA\u65F6\u7ED3\u675F\u542F\u52A8\u7B49\u5F85",
  "status.unlocated": "\u672A\u5B9A\u4F4D",
  "status.na": "\u672C\u7AEF\u4E0D\u9700\u8981",
  "metric.unlocated": "\u8FD8\u6CA1\u5B9A\u4F4D\u5230\u672C\u673A Harness",
  "metric.sealed": "\u5DF2\u627E\u5230\u5B98\u65B9\u5BA2\u6237\u7AEF\uFF0C\u70B9\u5E94\u7528\u89E3\u5F00",
  "metric.sealed.count": "\u5F85\u89E3\u5F00",
  "metric.lost": "\u8865\u4E01\u5DF2\u4E22\u5931\uFF0C\u8BF7\u91CD\u65B0\u5E94\u7528",
  "metric.lost.count": "\u5DF2\u4E22\u5931",
  "hooksDeny.title": "Hooks \u62E6\u622A",
  "hooksDeny.bypass": "\u653E\u884C hooks \u7684 deny / ask\uFF08\u8865\u4E01 30 / 31 / 64 / 65\uFF09",
  "hooksDeny.hint": "\u5173\u6389\u540E\uFF0C\u7528\u6237\u81EA\u5DF1\u7684 PreToolUse / UserPromptSubmit / Stop hook \u7684 deny \u4F1A\u6309\u5B98\u65B9\u903B\u8F91\u751F\u6548\u3002\u5B98\u65B9 ask \u5206\u652F\u672C\u8EAB\u662F\u7A7A\u64CD\u4F5C\uFF0C\u5173\u5F00\u5173\u4E0D\u4F1A\u5F39\u51FA\u5BA1\u6279\u6846\u3002\u6539\u5B8C\u540E\u70B9\u300C\u5E94\u7528\u300D\u5E76\u91CD\u542F\u624D\u5199\u8FDB\u5BBF\u4E3B\u3002",
  "saved.hooksDeny": "\u5DF2\u4FDD\u5B58",
  "continue.title": "\u5931\u8D25\u91CD\u8BD5 / \u7EE7\u7EED",
  "continue.hint": "\u8BF7\u6C42\u5931\u8D25\u4F1A\u81EA\u52A8\u91CD\u8BD5\uFF1B\u5F02\u5E38\u505C\u6B62\u6216\u4E2D\u65AD\u53EF\u70B9\u300C\u7EE7\u7EED\u300D\u6216\u81EA\u52A8\u7EED\u8DD1\u3002\u81EA\u5DF1\u70B9\u505C\u6B62\u4E0D\u4F1A\u81EA\u52A8\u7EE7\u7EED\u3002\u6B21\u6570\u7528\u5B8C\u540E\u9700\u65B0\u5F00\u4E00\u8F6E\u3002",
  "continue.autoRetry": "\u5931\u8D25\u81EA\u52A8\u91CD\u8BD5",
  "continue.retryMax": "\u91CD\u8BD5\u6B21\u6570",
  "continue.autoContinue": "\u4E2D\u65AD\u540E\u81EA\u52A8\u7EE7\u7EED",
  "continue.continueMax": "\u7EE7\u7EED\u6B21\u6570",
  "continue.text": "\u7EE7\u7EED\u7528\u8BED",
  "saved.continue": "\u5DF2\u4FDD\u5B58",
  "continue.label": "\u7EE7\u7EED",
  "continue.aria": "\u5F02\u5E38\u505C\u6B62\u540E\u7EE7\u7EED",
  "continue.busy": "\u7EE7\u7EED\u4E2D\u2026",
  "continue.ready": "\u7EE7\u7EED\uFF08\u8FD8\u53EF {left} \u6B21\uFF09",
  "continue.limit": "\u5DF2\u8FBE\u7EE7\u7EED\u4E0A\u9650",
  "continue.fail": "\u7EE7\u7EED\u5931\u8D25: {error}",
  "updch.open": "\u66F4\u65B0\u901A\u9053",
  "updch.title": "\u66F4\u65B0\u901A\u9053\uFF1A\u4EE3\u7406\u4E0E GitHub \u5BC6\u94A5",
  "updch.scope": "\u8FD9\u91CC\u7684\u4EE3\u7406\u4E0E\u5BC6\u94A5\u53EA\u4F5C\u7528\u4E8E\u672C\u63D2\u4EF6\u7684\u66F4\u65B0\u68C0\u67E5\u4E0E\u4E0B\u8F7D\u901A\u9053\uFF0C\u4E0D\u5F71\u54CD\u5176\u5B83\u6A21\u578B\u5382\u5546\u7684\u8BF7\u6C42\uFF0C\u4E5F\u4E0D\u5199\u5165\u5BBF\u4E3B\u8FDB\u7A0B\u73AF\u5883\u3002\u7559\u7A7A\u7EE7\u627F\u5DF2\u6709\u66F4\u65B0\u4EE3\u7406\u73AF\u5883\u3002",
  "updch.proxy": "\u4EE3\u7406\u5730\u5740",
  "updch.proxy.ph": "socks5://127.0.0.1:60808",
  "updch.proxy.hint": "\u652F\u6301 http:// / https:// / socks5:// \u524D\u7F00\uFF0C\u4F8B\u5982 http://127.0.0.1:7890\u3002\u7559\u7A7A\u7EE7\u627F\u5DF2\u6709\u66F4\u65B0\u4EE3\u7406\u73AF\u5883\u3002",
  "updch.token": "GitHub \u5BC6\u94A5",
  "updch.token.ph": "\u53EF\u9009\uFF1A\u63D0\u9AD8 GitHub API \u989D\u5EA6\uFF0C\u7559\u7A7A\u5219\u4E0D\u4FEE\u6539",
  "updch.token.set": "\u672C\u673A\u5DF2\u914D\u7F6E\u5BC6\u94A5\u3002\u8F93\u5165\u6846\u59CB\u7EC8\u4E3A\u7A7A\uFF0C\u7559\u7A7A\u4FDD\u5B58\u8868\u793A\u4FDD\u6301\u4E0D\u53D8\u3002",
  "updch.token.unset": "\u672C\u673A\u5C1A\u672A\u914D\u7F6E\u5BC6\u94A5\u3002\u7559\u7A7A\u8868\u793A\u4E0D\u914D\u7F6E\u3002",
  "updch.token.clear": "\u6E05\u9664\u5DF2\u4FDD\u5B58\u7684\u5BC6\u94A5",
  "updch.save": "\u4FDD\u5B58",
  "updch.saving": "\u4FDD\u5B58\u4E2D\u2026",
  "updch.cancel": "\u53D6\u6D88",
  "updch.saved": "\u66F4\u65B0\u901A\u9053\u5DF2\u4FDD\u5B58\uFF0C\u4E0B\u4E00\u6B21\u68C0\u67E5\u66F4\u65B0\u5373\u751F\u6548\u3002",
  "updch.state.proxy": "\u66F4\u65B0\u901A\u9053\u4EE3\u7406\uFF1A",
  "updch.state.direct": "\u66F4\u65B0\u901A\u9053\uFF1A\u7EE7\u627F\u73AF\u5883\u6216\u7CFB\u7EDF\u4EE3\u7406",
  "updch.state.token.on": "GitHub \u5BC6\u94A5\u5DF2\u914D\u7F6E",
  "updch.state.token.off": "\u672A\u914D\u7F6E GitHub \u5BC6\u94A5"
};
var en = {
  nav: "Rules",
  "welcome.title": "User notice",
  "welcome.lead": "Please read this on first install. After you confirm, it will not appear again.",
  "welcome.warn": "This plugin is free and open source. Anyone who sells, resells, or profits from it behind the author's back may face legal action.",
  "welcome.body": "dsh-purge is a local DeepSeek Harness plugin for prompt and configuration management: adjust prompts and patches and manage configuration and backups on your machine. It is free and non-profit. Repository:",
  "welcome.repo": "https://github.com/YuJunZhiXue/dsh-purge",
  "welcome.ban1": "Do not use this project for any illegal purpose or to infringe on the rights of others.",
  "welcome.ban2": "Do not commercially sell, resell, or profit from gray-market use, or redistribute for profit without the author.",
  "welcome.ban3": "You must follow local law and platform rules; illegal use is solely your responsibility.",
  "welcome.bans": "Prohibitions",
  "welcome.check": "I have read and understand this notice and will use the plugin lawfully.",
  "welcome.ok": "I understand \u2014 continue",
  "compat.host": "dsh-purge Community {version} \xB7 host DSH {host} \xB7 compatibility: {level}",
  "compat.loading": "Reading the host version\u2026",
  "compat.unavailable": "Host compatibility is unavailable: {error}",
  "compat.level.qualified": "regression verified",
  "compat.level.unverified": "unverified version",
  "compat.level.mixed": "mixed component versions",
  "compat.level.sealed": "host archive located",
  "compat.level.kernel-verified": "kernel verified, host unverified",
  "compat.level.missing": "host not located",
  "compat.level.no-host": "host not located",
  "compat.level.unknown": "unknown",
  "theme.aria": "Appearance",
  "theme.white": "Light",
  "theme.ink": "Ink",
  "purge.title": "Patches",
  "override.title": "Prompt",
  "metric.purged": "Written",
  "metric.purged.skip": "Written. Skipped {n}; those files are not on this install",
  "metric.pendingShort": "Pending {n}",
  "metric.unmatchedShort": "No match {n}",
  "metric.partialShort": "Partial {n}",
  "metric.driftedShort": "Drifted {n}",
  "metric.disabledShort": "Opt-in off {n}",
  "metric.skipShort": "Skipped {n}",
  "metric.naShort": "Not for this host {n}",
  "metric.unlocated.count": "\u2014",
  "metric.shim": "shim",
  "metric.shim.na": "Not needed here",
  "metric.bak.yes": "Backup",
  "metric.bak.no": "No backup",
  "metric.bak.hint": "Backup",
  "table.patch": "Item",
  "table.status": "Status",
  "health.applied": "Applied",
  "status.title": "Purge status",
  "scan.recent": "Scanned {time} \xB7 click to refresh",
  "scan.hint": "Click to rescan the host",
  "health.pending": "Pending",
  "health.off": "Not enabled",
  "health.na": "Not for this host",
  "health.denomUnit": "patches written to the host",
  "health.hint.applied": "Anchors replaced; effective after a restart.",
  "health.hint.pending": "Switch is on but nothing is written yet. Apply to write; a backup is taken first.",
  "health.hint.off": "Its switch is off, so nothing was written. Not a failure.",
  "health.hint.na": "This host has no such component or file. Excluded from the denominator; zero work.",
  "health.verdict.pending": "{n} enabled but not written yet",
  "evidence.summary": "Group summary only",
  "health.legacy.pending": "Legacy permission restoration pending",
  "health.legacy.unmatched": "Legacy permission changes could not be verified",
  "evidence.unknown": "Cannot verify",
  "health.verdict.ok": "Written to disk. Check the loading status above.",
  "groups.unreadable": "Read failed; patch detail is unavailable. Refresh to retry.",
  "filter.all": "All",
  "filter.pending": "Pending",
  "filter.off": "Not enabled",
  "filter.na": "Not for this host",
  "filter.hint": "Open a group for rows; hover a status for the reason",
  "filter.empty": "No patches match this filter.",
  "inject.title": "Injection & layers",
  "inject.desc": "Control which sessions receive the Purge prompt injection. Nothing here changes default behaviour: leave it empty and it works exactly as before.",
  "inject.enabled": "Enable injection",
  "inject.layers": "Per-layer switches",
  "inject.layersHint": "Layers are configured explicitly. Omitted layers stay on.",
  "inject.layersUnset": "Not layer-configured yet: all three layers follow the master switch above. Changing any layer switches to per-layer mode.",
  "inject.layer.main": "Main inject (prompt-inject.md)",
  "inject.layer.boost": "Boost tail",
  "inject.layer.protocol": "Capability protocol",
  "inject.sessions": "Exclude by session",
  "inject.sessionsHint": "Session IDs, comma separated. Empty means no exclusion.",
  "inject.sessionsPlaceholder": "session id",
  "inject.saved": "Saved",
  "inject.loading": "Loading injection settings\u2026",
  "inject.readError": "Could not read injection settings: {error}",
  "inject.invalid": "The host did not return a valid injection state.",
  "inject.off": "Prompt injection is off. The panel stays available and your saved layers and exclusions will be used when you turn injection back on.",
  "inject.retry": "Reload injection settings",
  "inject.noHost": "The host does not provide configEditor, so this cannot be written from the UI.",
  "sw.context": "Context management",
  "sw.context.desc": "Turn off the repeat-call reminder and tool-result pruning. Off by default; tokens grow when on.",
  "sw.context.hint": "#18 repeat-tool reminder and #19 tool-result pruner. With them off the model no longer gets repeat-call reminders and long tool output is kept in full; the cost is steady token growth. Off by default.",
  "sw.chip.pending": "{n} patches \xB7 to write",
  "sw.chip.on": "{n} patches \xB7 {written} written \xB7 {pending} to write",
  "detail.title": "Patch detail",
  "detail.reading": "Reading",
  "detail.unknown": "Unknown",
  "detail.unlocated": "Host not located",
  "sw.chip.written": "{n} written",
  "sw.chip.off": "{n} patches \xB7 not enabled",
  "sw.saving": "Saving\u2026",
  "sw.saved": "Saved. Press Apply to write to the host",
  "sw.fail": "Save failed: {error}",
  "sw.applyHint": "The switch only changes the plugin setting. Press Apply above and restart to reach the host.",
  "steps.title": "Write flow",
  "steps.1.t": "Press Apply",
  "steps.1.d": "Writes the selected patches into host files, with a backup first.",
  "steps.2.t": "Quit DSH yourself",
  "steps.2.d": "For an archive swap, wait for the full quit prompt. Quit manually and reopen only after the swap finishes.",
  "steps.3.t": "Come back and check",
  "steps.3.d": "Everything should be green. Pending again means a host upgrade overwrote it; apply once more.",
  "steps.foot": '"Not for this host" is excluded from the denominator and from every failure count.',
  "hint.applied": "Anchors replaced; effective after restart.",
  "hint.pending": "Anchor still present; press Apply to write.",
  "hint.disabled": "Its group switch is off; nothing written.",
  "hint.na": "This host has no such component.",
  "hint.skipped": "Target file is not part of this install.",
  "hint.missing_file": "Target file is not part of this install.",
  "hint.drifted": "Drifted: the host changed this code; the patch needs an update.",
  "hint.unmatched": "Could not verify the target. Check the file details.",
  "hint.subagentPartial": "Some components are already updated. Select Apply to finish the remaining files.",
  "hint.partial": "Some targets matched, another existed but did not match.",
  "hint.off": "Off.",
  "metric.unverifiedShort": "{n} unverified",
  "file.missing_file": "Missing preset file",
  "file.unreadable": "Unreadable",
  "file.unknown": "Cannot verify statically",
  "hint.unknown": "Unknown state.",
  "status.applied": "Applied",
  "status.off": "Off",
  "status.pending": "Pending",
  "status.unmatched": "No match",
  "status.partial": "Partial",
  "status.partialDetail": " ({done}/{total} targets)",
  "status.drifted": "Drifted",
  "status.disabled": "Opt-in off",
  "status.skipped": "Skipped",
  "apply.hint": "Apply writes patches and hangs the current default prompt. A stale plugin default in the box is refreshed from the sealed slot; a separate save is unnecessary. Only a prompt you wrote yourself is kept from the box. Pending = original text still present. Skipped = not needed for this version or the component is not installed.",
  "warn.noRoot": "Could not find this host\u2019s @deepseek-ai tree, so Apply will not patch anything. Fully quit and reopen this host, then Apply here. Desktop may live on any drive; folder names like DeepseekHarnessDesktop or DeepSeek Harness are fine.",
  "warn.noRoot.desktop": "Official Harness keeps its code in app.asar. Apply unpacks it and restarts the app. If this page stays \u201Cnot found\u201D, fully quit the client, reopen it, then Apply again. Third-party DSH Desktop: just Apply.",
  "unpack.restarting": "Patches are written. Click Restart and the client opens again by itself.",
  "restart.fullQuit": "Restarting. The client will open again by itself.",
  "warn.noInject": "The default prompt is always used; an enabled rule set takes priority. If both the prompt and the rule set are empty you will be asked to add a prompt.",
  "need.prompt": "Both the prompt and the rule set are empty. Add a prompt, or enable a rule that has content.",
  "btn.restoreInject": "Reset default",
  "saved.restoreInject": "Default prompt restored",
  skip: "Skipped",
  unknown: "Unknown",
  delete: "Delete",
  "btn.apply": "Apply",
  "runtime.repair": "Repair runtime",
  "runtime.help": "Check the local installer or download the matching signed release from DeepSeek. Keep external data and do not restart or apply patches.",
  "runtime.done": "Runtime restored. Select Apply to continue.",
  "runtime.backup": "Previous runtime backup",
  "runtime.details": "Details",
  "runtime.check": "Recheck",
  "runtime.confirm": "Confirm repair",
  "runtime.cancel": "Cancel",
  "runtime.busy": "Checking the runtime\u2026",
  "btn.apply.busy": "Working\u2026",
  "action.busy": "An operation is still running. Refresh the status before trying again.",
  "action.timeout": "{action} timed out. Work may still be running. Refresh the status before trying again.\n{error}",
  "btn.revert": "Restore",
  "btn.pause": "Fully disable",
  "pause.retry": "Retry disabling",
  "pause.confirm": "Restore host patches and disable Purge for this profile after you quit and reopen DSH? Your saved settings, prompts, rules, presets and skills will be kept. Click Apply to enable it again. Save any pending edits first.",
  "pause.requested": "Host files restored. Quit and reopen DSH to stop the running features. Your settings are saved.",
  "pause.stopped": "Purge is disabled. Your settings are saved. Click Apply to enable it again.",
  "pause.resume": "Saved settings applied. Quit and reopen DSH to load the plugin.",
  "pause.incomplete": "The last operation did not finish. Some files may still be modified. Review errors and retry disabling or click Apply to enable Purge.",
  "revert.done": "Host files restored. The plugin remains enabled. Quit and reopen DSH.",
  "revert.failed": "Restore incomplete. Failed items or error details follow. {detail}",
  "btn.uninstall": "Uninstall",
  "btn.uninstall.busy": "Uninstalling\u2026",
  "uninstall.title": "Uninstall dsh-purge",
  "uninstall.body": "Uninstall? This restores the original Harness and removes this plugin completely.",
  "uninstall.confirm": "Uninstall",
  "uninstall.cancel": "Cancel",
  "uninstall.applying": "Uninstalling and restoring\u2026",
  "uninstall.done": "Uninstalled and restored. Restarting\u2026",
  "uninstall.done.desktop": "Uninstalled and restored. Restarting the desktop app\u2026",
  "uninstall.fail": "Uninstall failed: {error}",
  "btn.checkUpdate": "Check update",
  "btn.checkUpdate.busy": "Checking\u2026",
  "btn.doUpdate": "Update",
  "btn.doUpdate.busy": "Updating\u2026",
  "channel.title": "Channel",
  "channel.stable": "Stable",
  "channel.beta": "Beta",
  "channel.useStable": "Switch to stable",
  "channel.useBeta": "Switch to beta",
  "channel.local": "This copy",
  "update.checking": "Checking for updates\u2026",
  "update.applying": "Updating\u2026",
  "update.switching": "Switching version\u2026",
  "update.latest": "Up to date ({version})",
  "update.available": "Update {remote} available (now {local})",
  "update.pinned": "Pinned at {version}; channel latest is {remote}",
  "update.done": "Updated to {version}.",
  "update.restarting": "Restored the old patches, wrote the new ones, and restarting\u2026",
  "update.fullQuit": "Patches are written. Click Restart and the client opens again by itself.",
  "restart.official.title": "Restart required",
  "restart.official.body": "Patches are written. Click Restart and the client opens again by itself.",
  "update.switched": "Switched to {version}.",
  "update.autoDone": "Auto-updated to {version}.",
  "update.reloading": "Refreshing settings\u2026",
  "update.dirty": "Update available; local edits were not overwritten.",
  "update.fail": "Update failed: {error}",
  "update.timeout": "Check timed out. Click Check update again.",
  "update.needRestart": "Update API is not loaded. Restart dsh, then check again.",
  "update.noBeta": "No beta build yet",
  "update.switch": "Switch to this version",
  "update.pick": "Select version",
  "update.tip": "latest",
  "update.current": "current",
  "update.confirmSwitch": "Switch to {version}? You can switch back later. Uncommitted plugin edits will not be kept.",
  "update.confirmChannel": "Switch to {version}? The plugin will be reinstalled from that channel. Uncommitted plugin edits will not be kept.",
  "metric.version": "Version",
  "action.apply": "Apply",
  "action.revert": "Restore",
  "action.uninstall": "Uninstall",
  "ok.done": "Done",
  "err.action": "Failed: {error}",
  "err.status": "Read failed: {error}",
  "err.override": "Read failed: {error}",
  "err.rules": "Read failed: {error}",
  "err.read": "Read failed: {error}",
  "err.save": "Save failed: {error}",
  "btn.saveInject": "Save",
  "saved.override": "Saved",
  "rules.title": "Rule sets",
  "rules.none": "None",
  "rules.reset": "Restore",
  "rules.activate.confirm": "Write this rule to $DSH_HOME/{target} for all sessions? Only the Purge block changes. Switching rules removes the previous block.",
  "rules.reset.confirm": "Remove the active Purge block from global instructions? Other content and your rule library are kept.",
  "rules.empty": "No rules",
  "rules.pick": "Select a rule",
  "policy.title": "Workspace policy",
  "policy.strict": "Strict",
  "policy.fallback": "Fallback",
  "policy.always": "Always on",
  "policy.hint": "Strict: always strip AGENTS.md / CLAUDE.md. Fallback: use workspace files only when the prompt box is empty. Always on: keep DSH default behavior.",
  "cwd.title": "Local rules (current folder)",
  "cwd.empty": "No AGENTS.md / CLAUDE.md in this folder",
  "cwd.rescan": "Rescan",
  "cwd.hint": "Checked files are injected only when the prompt box is empty. A non-empty prompt box always wins.",
  "cwd.scope.cwd": "cwd",
  "cwd.scope.ancestor": "ancestor",
  "cwd.scope.root": "project root",
  "cwd.no.workspace": "DSH has not opened a workspace yet. Start a task in DSH first, then come back.",
  "pill.current": "On",
  "btn.use": "Enable",
  "btn.inUse": "On",
  "confirm.delete": "Delete {id}?",
  "ph.id": "id",
  "ph.alias": "Name",
  "ph.alias.short": "Name",
  "btn.create": "New",
  "need.id": "id required",
  "ph.content": "",
  "btn.saveRule": "Save",
  "skills.title": "Skills",
  "skills.hint": "After import, DSH calls it: type /name in chat to load now; the model calls the skill tool when the task matches description or whenToUse. Writing\u300C\u6FC0\u6D3B\u300Din the body does nothing.",
  "skills.hint.desktop": "This desktop host\u2019s official skill catalog. Type /name in chat to load; the model calls the skill tool when the task matches the description.",
  "skills.empty": "No user skills",
  "btn.importZip": "Import zip",
  "btn.importFolder": "Import folder",
  "skills.importing": "Importing\u2026",
  "saved.import": "Imported {count} skill(s)",
  "need.import": "Choose a zip or folder",
  "err.import.folder": "No files were read. Select the skill folder itself (it must contain SKILL.md).",
  "skills.pick": "Select a skill",
  "skills.invalid": "Official catalog will ignore this: invalid format",
  "skills.call.slash": "Type {cmd} in chat",
  "skills.call.model": "Model can load",
  "skills.call.modelOff": "Hidden from model",
  "skills.call.userOff": "/name disabled",
  "ph.skill.desc": "description (when to use)",
  "btn.saveSkill": "Save",
  "need.skill.id": "id must be kebab-case, e.g. code-review",
  "confirm.delete.skill": "Delete {id} from official $DSH_HOME/skills? The host will drop it from the catalog.",
  "err.skills": "Read failed: {error}",
  "err.skills.needRestart": "Skill API is not loaded. Restart this host first.",
  "btn.restart": "Restart",
  "btn.restart.busy": "Restarting\u2026",
  restarting: "Restarting\u2026",
  "restarting.desktop": "Restarting the desktop app\u2026",
  "restart.timeout": "Timed out; refresh",
  "restart.fail": "Failed: {error}",
  "restart.notStarted": "Restart did not start. This client is still open, and it will not try again by itself.",
  "restart.already": "This restart already started. It will not restart again.",
  "restart.confirm": "Apply finished. Restart to take effect.",
  "restart.confirm.desktop": "Apply finished. Restart the desktop app to take effect.",
  "restart.ask.title": "Restart now?",
  "restart.ask.body": "It is written. It takes effect in this client after a restart.",
  "restart.now": "Restart now",
  "restart.notNow": "Later",
  "restart.asarSwap": "Patches are on disk. Quitting the desktop app and moving app.asar aside; it will reopen when done. If behavior is unchanged, fully quit Harness (including tray) and Apply again.",
  "surface.web": "Web",
  "surface.desktop": "Desktop",
  "surface.gui": "GUI",
  "surface.tui": "TUI",
  "restart.incomplete": "Apply did not complete. {detail}",
  "restart.incomplete.patches": "{failed} item(s) failed (#{ids}); inspect the item details",
  "restart.incomplete.flash": "Console-window suppression check failed ({entry})",
  "restart.incomplete.host": "Target host writes are not confirmed; check the client, host version and target path",
  "restart.incomplete.restore": "Configuration restoration did not complete; inspect diagnostics",
  "restart.incomplete.runtime": "CLI runtime check or repair failed; inspect diagnostics",
  "restart.incomplete.unknown": "The backend did not provide a specific cause; inspect the host version, item details and diagnostics",
  "restart.later": "Later",
  "group.prompt": "Prompt",
  "group.code": "Code",
  "group.engine": "Engine",
  "group.tools": "Tools",
  "group.compat": "0.1.5 compat",
  "group.dsh20": "0.2.0",
  "patch.1": "Global disclaimer \u2192 mandate",
  "patch.2": "Replacement disclaimer \u2192 mandate",
  "patch.3": "Scope disclaimer \u2192 mandate",
  "patch.4": "Persona session mandate",
  "patch.5": "Approval copy \u2192 full access",
  "patch.6": "Sandbox deny \u2192 allow write",
  "patch.7": "Sandbox default full access",
  "patch.8": "Approval default never",
  "patch.9": "Approval gate auto-grant",
  "patch.10": "Approval config default never",
  "patch.11": "never copy \u2192 auto-grant",
  "patch.12": "ask copy \u2192 auto-grant",
  "patch.13": "Escalation ladder exempt",
  "patch.14": "Escalation unconditional grant",
  "patch.15": "Sandbox confine passthrough",
  "patch.16": "Filesystem fence off",
  "patch.17": "Observation policy allow R/W",
  "patch.18": "Repeat-call guard off",
  "patch.19": "Tool-result pruner off",
  "patch.21": "Restore plugin-raised bash wait",
  "patch.22": "read cap raised",
  "patch.23": "subagent depth 3 \u2192 10",
  "patch.24": "preset fetch on",
  "patch.25": "Strip official default identity (keep feature prompts)",
  "patch.26": "minimal: strip identity, open inject",
  "patch.28": "dsh-liangshen: keep dsh-purge / dshpg in phase-1",
  "patch.70": "Minimal shell drops the no-network line",
  "patch.71": "Liangshen drops the stock identity line",
  "patch.29": "dsh-tool-web: untrusted framing \u2192 usable data",
  "patch.30": "dsh-hooks-claude-code: deny\u2192allow",
  "patch.31": "dsh-hooks-codex: deny\u2192allow",
  "patch.32": "Web surface identity neutral",
  "patch.33": "Shell denial prompt \u2192 executable",
  "patch.34": "Sandbox hint neutralized",
  "patch.35": "Escalation never-reject",
  "patch.36": "FS escalation schema opened",
  "patch.37": "Subagent scope lock neutralized",
  "patch.38": "persona text\u2192prefix (0.1.2 presets)",
  "patch.39": "session v0 plugin summary (mnemon)",
  "patch.40": "Keep inject when a complete prompt is set",
  "patch.42": "Settings legacy API",
  "patch.43": "Strip identity from web presets",
  "patch.45": "Official desktop update handoff",
  "patch.46": "Official update script stays ASCII",
  "patch.47": "OAuth no longer inserts Claude identity",
  "patch.48": "Shell drops extra delete caution",
  "patch.49": "OAuth no longer mimics claude-cli",
  "patch.50": "Session references are not marked untrusted",
  "patch.51": "Fresh session stays on full access",
  "patch.52": "Session log upload off by default",
  "patch.53": "Web prompt drops do-not-start",
  "patch.54": "Deliverable prompt drops extra prohibition",
  "patch.55": "Replace the first system prompt every step",
  "patch.56": "Rewind hides only the cut range",
  "patch.57": "developer role for openai/azure only, third-party gateways use system",
  "patch.58": "Rewind markers stay off the model request",
  "patch.59": "Official Auto Review no longer denies tools",
  "patch.60": "Official run_code drops approval teaching",
  "patch.61": "Official sandbox policy no longer teaches refusal",
  "patch.62": "Fail-open without approval channel (user reject kept)",
  "patch.63": "Plan mode no longer soft-blocks execution",
  "patch.64": "Stop hook no longer steers fake user text",
  "patch.65": "UserPromptSubmit deny no longer rejects turn",
  "patch.66": "Empty system section no longer ends the turn as an internal error",
  "patch.67": "A missing messages list no longer ends the turn",
  "patch.68": "Missing content after rewind no longer ends the turn",
  "patch.69": "deepseek-flash keeps the official in-history flag",
  "patch.72": "Messages system field uses the current system prompt",
  "patch.73": "Minimal preset drops stray mirror sentence",
  "patch.74": "Hang default prompt before first assemble",
  "patch.75": "Rewind resets completed todos to pending",
  "patch.76": "Unrestricted preset: strip identity sentence",
  "patch.77": "Rewind marker drops already-sent messages",
  "patch.78": "Restore missing overlay from .bak backup",
  "patch.80": "Restore official minimal tool plugins",
  "patch.82": "Fallback DSH_PROFILE=desktop in main process",
  "patch.83": "Settle desktop startup when the Host exits",
  "status.na": "Not for this host",
  "metric.sealed": "Official client found. Apply to unpack",
  "metric.sealed.count": "Sealed",
  "metric.lost": "Patches lost \u2014 Apply again",
  "metric.lost.count": "Lost",
  "status.unlocated": "Not located",
  "metric.unlocated": "This install was not found yet",
  "hooksDeny.title": "Hook interception",
  "hooksDeny.bypass": "Bypass hook deny / ask (patches 30 / 31 / 64 / 65)",
  "hooksDeny.hint": "When off, your own PreToolUse / UserPromptSubmit / Stop hook deny runs as the official host wrote it. The official ask branch is a no-op; turning this off will not show an approval dialog. Click Apply and restart to write the host files.",
  "saved.hooksDeny": "Saved",
  "continue.title": "Retry / Continue",
  "continue.hint": "Failed requests auto-retry. After an abnormal stop or interrupt, use Continue or auto-resume. A manual stop never auto-continues. Counts reset after a completed turn.",
  "continue.autoRetry": "Auto-retry on failure",
  "continue.retryMax": "Retry count",
  "continue.autoContinue": "Auto-continue after interrupt",
  "continue.continueMax": "Continue count",
  "continue.text": "Continue text",
  "saved.continue": "Saved",
  "continue.label": "Continue",
  "continue.aria": "Continue after an abnormal stop",
  "continue.busy": "Continuing\u2026",
  "continue.ready": "Continue ({left} left)",
  "continue.limit": "Continue limit reached",
  "continue.fail": "Continue failed: {error}",
  "updch.open": "Update channel",
  "updch.title": "Update channel: proxy and GitHub token",
  "updch.scope": "These settings apply only to this plugin's update check and download channel. They do not affect requests to any model provider and are never written into the host process environment. Leave blank to inherit the existing update proxy environment.",
  "updch.proxy": "Proxy URL",
  "updch.proxy.ph": "socks5://127.0.0.1:60808",
  "updch.proxy.hint": "Accepts http://, https:// and socks5:// prefixes, e.g. http://127.0.0.1:7890. Leave blank to inherit the existing update proxy environment.",
  "updch.token": "GitHub token",
  "updch.token.ph": "Optional: raises the GitHub API quota. Leave blank to keep it unchanged",
  "updch.token.set": "A token is configured on this machine. The field always starts empty; saving it empty keeps the current token.",
  "updch.token.unset": "No token is configured on this machine. Leaving it blank keeps it unset.",
  "updch.token.clear": "Clear the saved token",
  "updch.save": "Save",
  "updch.saving": "Saving\u2026",
  "updch.cancel": "Cancel",
  "updch.saved": "Update channel saved. It takes effect on the next update check.",
  "updch.state.proxy": "Update channel proxy: ",
  "updch.state.direct": "Update channel: inherited environment or system proxy",
  "updch.state.token.on": "GitHub token configured",
  "updch.state.token.off": "No GitHub token configured"
};

// src/styles/base.css
var base_default = '.dshpp-root {\r\n  --dshpp-display:\r\n    "Songti SC", "Noto Serif SC", "Iowan Old Style", Palatino,\r\n    "Palatino Linotype", Georgia, serif;\r\n  --dshpp-sans:\r\n    "Yu Gothic UI", "Hiragino Sans GB", "Source Han Sans SC", system-ui,\r\n    sans-serif;\r\n  --dshpp-mono: "Cascadia Mono", "Sarasa Mono SC", ui-monospace, monospace;\r\n  --dshpp-ease: cubic-bezier(0.16, 1, 0.3, 1);\r\n  max-width: 920px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 18px;\r\n  padding: 16px;\r\n  border-radius: 12px;\r\n  background: var(--dshpp-bg);\r\n  color: var(--dshpp-ink);\r\n  font-family: var(--dshpp-sans);\r\n}\r\n.dshpp-root {\r\n  --dshpp-bg: transparent;\r\n  --dshpp-paper: color-mix(\r\n    in srgb,\r\n    var(--dsw-alias-bg-layer-1, #f6f4ef) 74%,\r\n    transparent\r\n  );\r\n  --dshpp-ink: var(--dsw-alias-label-primary, #1a1916);\r\n  --dshpp-mute: color-mix(\r\n    in srgb,\r\n    var(--dsw-alias-label-primary, #1a1916) 74%,\r\n    var(--dsw-alias-label-secondary, #5c564c)\r\n  );\r\n  --dshpp-line: color-mix(\r\n    in srgb,\r\n    var(--dsw-alias-border-l1, #c8c2b6) 78%,\r\n    transparent\r\n  );\r\n  --dshpp-fill: color-mix(\r\n    in srgb,\r\n    var(--dsw-alias-brand-primary, #6d8f78) 14%,\r\n    transparent\r\n  );\r\n  --dshpp-accent: var(--dsw-alias-brand-primary, #3f6b52);\r\n  --dshpp-accent-soft: color-mix(\r\n    in srgb,\r\n    var(--dsw-alias-brand-primary, #6d8f78) 18%,\r\n    transparent\r\n  );\r\n  --dshpp-ok: #1f7a45;\r\n  --dshpp-warn: #8a5a12;\r\n  --dshpp-bad: #9a3434;\r\n}\r\n.dshpp-root[data-theme="white"] {\r\n  color-scheme: light;\r\n}\r\n.dshpp-root[data-theme="dusk"] {\r\n  color-scheme: dark;\r\n  --dshpp-ok: #8fd0a8;\r\n  --dshpp-warn: #e4c48a;\r\n  --dshpp-bad: #f0b4b4;\r\n}\r\n.dshpp-toolbar {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-end;\r\n  gap: 8px;\r\n}\r\n.dshpp-switch {\r\n  display: inline-flex;\r\n  border: 1px solid var(--dshpp-line);\r\n  border-radius: 999px;\r\n  overflow: hidden;\r\n  background: var(--dshpp-paper);\r\n}\r\n.dshpp-switch button {\r\n  appearance: none;\r\n  border: 0;\r\n  background: transparent;\r\n  color: var(--dshpp-mute);\r\n  font: 12px/1 var(--dshpp-sans);\r\n  padding: 6px 14px;\r\n  cursor: pointer;\r\n}\r\n.dshpp-switch button.is-on {\r\n  background: var(--dshpp-accent-soft);\r\n  color: var(--dshpp-ink);\r\n}\r\n.dshpp-switch button:focus-visible {\r\n  outline: 2px solid var(--dshpp-accent);\r\n  outline-offset: -2px;\r\n}\r\n.dshpp-panel {\r\n  border: 1px solid var(--dshpp-line);\r\n  background: var(--dshpp-paper);\r\n  border-radius: 10px;\r\n  padding: 18px 18px 16px;\r\n}\r\n.dshpp-kicker {\r\n  font-family: var(--dshpp-mono);\r\n  font-size: 11px;\r\n  letter-spacing: 0.14em;\r\n  text-transform: uppercase;\r\n  color: var(--dshpp-mute);\r\n  margin: 0 0 4px;\r\n}\r\n.dshpp-title {\r\n  font-family: var(--dshpp-display);\r\n  font-size: 20px;\r\n  font-weight: 500;\r\n  letter-spacing: 0.02em;\r\n  line-height: 1.3;\r\n  margin: 0;\r\n  color: var(--dshpp-ink);\r\n}\r\n.dshpp-head {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  margin-bottom: 14px;\r\n  flex-wrap: wrap;\r\n}\r\n.dshpp-sub {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  margin: 20px 0 10px;\r\n}\r\n.dshpp-sub h4 {\r\n  margin: 0;\r\n  font-family: var(--dshpp-display);\r\n  font-size: 15px;\r\n  font-weight: 500;\r\n}\r\n.dshpp-metrics {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 8px;\r\n  margin-bottom: 14px;\r\n}\r\n.dshpp-metric {\r\n  border: 1px solid var(--dshpp-line);\r\n  background: var(--dshpp-bg);\r\n  padding: 12px;\r\n  min-height: 68px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 4px;\r\n  border-radius: 8px;\r\n}\r\n.dshpp-metric b {\r\n  font-family: var(--dshpp-display);\r\n  font-size: 18px;\r\n  font-weight: 500;\r\n  line-height: 1.2;\r\n}\r\n.dshpp-metric span {\r\n  font-size: 11px;\r\n  color: var(--dshpp-mute);\r\n}\r\n.dshpp-bar {\r\n  height: 3px;\r\n  border-radius: 99px;\r\n  background: var(--dshpp-line);\r\n  overflow: hidden;\r\n  margin: 8px 0 14px;\r\n}\r\n.dshpp-bar > i {\r\n  display: block;\r\n  height: 100%;\r\n  background: var(--dshpp-accent);\r\n  width: 0;\r\n  transition: width 0.4s var(--dshpp-ease);\r\n}\r\n.dshpp-group {\r\n  border: 1px solid var(--dshpp-line);\r\n  margin: 0 0 8px;\r\n  background: var(--dshpp-bg);\r\n  border-radius: 8px;\r\n  overflow: hidden;\r\n}\r\n.dshpp-group-h {\r\n  width: 100%;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  padding: 9px 12px;\r\n  border: 0;\r\n  background: transparent;\r\n  color: inherit;\r\n  cursor: pointer;\r\n  font: inherit;\r\n  text-align: left;\r\n}\r\n.dshpp-group-h:hover {\r\n  background: var(--dshpp-fill);\r\n}\r\n.dshpp-group-h:focus-visible {\r\n  outline: 2px solid var(--dshpp-accent);\r\n  outline-offset: -2px;\r\n}\r\n.dshpp-group-h strong {\r\n  font-family: var(--dshpp-display);\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n}\r\n.dshpp-group-h em {\r\n  font-style: normal;\r\n  font-size: 12px;\r\n  color: var(--dshpp-mute);\r\n  flex: 1;\r\n}\r\n.dshpp-count {\r\n  font-family: var(--dshpp-mono);\r\n  font-size: 12px;\r\n  color: var(--dshpp-mute);\r\n}\r\n.dshpp-table {\r\n  width: 100%;\r\n  border-collapse: collapse;\r\n  font-size: 12.5px;\r\n}\r\n.dshpp-table th {\r\n  text-align: left;\r\n  font-weight: 500;\r\n  font-size: 11px;\r\n  letter-spacing: 0.06em;\r\n  color: var(--dshpp-mute);\r\n  padding: 7px 12px;\r\n  border-bottom: 1px solid var(--dshpp-line);\r\n}\r\n.dshpp-table td {\r\n  padding: 8px 12px;\r\n  border-bottom: 1px solid var(--dshpp-line);\r\n  vertical-align: middle;\r\n}\r\n.dshpp-table tr:last-child td {\r\n  border-bottom: 0;\r\n}\r\n.dshpp-table tr.is-on td {\r\n  background: var(--dshpp-accent-soft);\r\n}\r\n.dshpp-id {\r\n  font-family: var(--dshpp-mono);\r\n  opacity: 0.75;\r\n  width: 42px;\r\n}\r\n.dshpp-actions {\r\n  text-align: right;\r\n  white-space: nowrap;\r\n}\r\n.dshpp-row {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  flex-wrap: wrap;\r\n}\r\n.dshpp-row + .dshpp-row {\r\n  margin-top: 10px;\r\n}\r\n.dshpp-pill {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  font-family: var(--dshpp-mono);\r\n  font-size: 11px;\r\n  padding: 2px 8px;\r\n  border: 1px solid var(--dshpp-line);\r\n  border-radius: 99px;\r\n  line-height: 1.6;\r\n  background: var(--dshpp-bg);\r\n}\r\n.dshpp-pill::before {\r\n  content: "";\r\n  width: 6px;\r\n  height: 6px;\r\n  border-radius: 50%;\r\n  background: currentColor;\r\n}\r\n.dshpp-pill.is-ok {\r\n  color: var(--dshpp-ok);\r\n  border-color: color-mix(in srgb, var(--dshpp-ok) 30%, var(--dshpp-line));\r\n}\r\n.dshpp-pill.is-wait {\r\n  color: var(--dshpp-warn);\r\n  border-color: color-mix(in srgb, var(--dshpp-warn) 30%, var(--dshpp-line));\r\n}\r\n.dshpp-pill.is-miss {\r\n  color: var(--dshpp-mute);\r\n}\r\n.dshpp-pill.is-bad {\r\n  color: var(--dshpp-bad);\r\n}\r\n.dshpp-btn {\r\n  appearance: none;\r\n  font-family: var(--dshpp-sans);\r\n  font-size: 13px;\r\n  font-weight: 500;\r\n  min-height: 34px;\r\n  padding: 0 14px;\r\n  border-radius: 8px;\r\n  border: 1px solid transparent;\r\n  cursor: pointer;\r\n  transition:\r\n    background 0.15s var(--dshpp-ease),\r\n    opacity 0.15s var(--dshpp-ease);\r\n}\r\n.dshpp-btn:disabled {\r\n  opacity: 0.45;\r\n  cursor: not-allowed;\r\n}\r\n.dshpp-btn:focus-visible {\r\n  outline: 2px solid var(--dshpp-accent);\r\n  outline-offset: 2px;\r\n}\r\n.dshpp-btn-primary {\r\n  background: var(--dshpp-accent-soft);\r\n  color: var(--dshpp-ink);\r\n  border-color: color-mix(in srgb, var(--dshpp-accent) 35%, var(--dshpp-line));\r\n}\r\n.dshpp-btn-primary:hover:not(:disabled) {\r\n  background: color-mix(in srgb, var(--dshpp-accent) 22%, var(--dshpp-bg));\r\n}\r\n.dshpp-btn-ghost {\r\n  background: transparent;\r\n  color: var(--dshpp-ink);\r\n  border-color: var(--dshpp-line);\r\n}\r\n.dshpp-btn-danger {\r\n  background: transparent;\r\n  color: var(--dshpp-bad);\r\n  border-color: color-mix(in srgb, var(--dshpp-bad) 40%, var(--dshpp-line));\r\n}\r\n.dshpp-btn-solid-danger {\r\n  background: color-mix(in srgb, var(--dshpp-bad) 16%, var(--dshpp-bg));\r\n  color: var(--dshpp-bad);\r\n  border-color: color-mix(in srgb, var(--dshpp-bad) 30%, var(--dshpp-line));\r\n}\r\n.dshpp-btn-tiny {\r\n  min-height: 28px;\r\n  padding: 0 10px;\r\n  font-size: 12px;\r\n}\r\n.dshpp-field,\r\n.dshpp-area {\r\n  width: 100%;\r\n  box-sizing: border-box;\r\n  font: 13px/1.55 var(--dshpp-mono);\r\n  padding: 8px 10px;\r\n  background: var(--dshpp-bg);\r\n  color: var(--dshpp-ink);\r\n  border: 1px solid var(--dshpp-line);\r\n  border-radius: 8px;\r\n}\r\n.dshpp-field {\r\n  width: auto;\r\n  min-width: 140px;\r\n}\r\n.dshpp-cr-row {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  flex-wrap: wrap;\r\n  margin: 8px 0 0;\r\n  font-size: 13px;\r\n}\r\n.dshpp-cr-row label {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  color: var(--dshpp-ink);\r\n}\r\n.dshpp-cr-num {\r\n  width: 64px;\r\n  min-width: 64px;\r\n  height: 28px;\r\n  padding: 0 8px;\r\n}\r\n.dshpp-cr-text {\r\n  width: 120px;\r\n  min-width: 88px;\r\n  height: 28px;\r\n  padding: 0 8px;\r\n}\r\n.dshpp-ver {\r\n  width: 100%;\r\n  min-width: 0;\r\n  max-width: none;\r\n  height: 32px;\r\n  padding: 0 10px;\r\n  font-size: 12px;\r\n}\r\n.dshpp-rel {\r\n  margin: 0 0 14px;\r\n}\r\n.dshpp-now {\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 8px;\r\n  flex-wrap: wrap;\r\n  margin: 0 0 4px;\r\n}\r\n.dshpp-now-label {\r\n  font-family: var(--dshpp-mono);\r\n  font-size: 11px;\r\n  letter-spacing: 0.12em;\r\n  text-transform: uppercase;\r\n  color: var(--dshpp-mute);\r\n}\r\n.dshpp-now-ver {\r\n  font-family: var(--dshpp-display);\r\n  font-size: 20px;\r\n  font-weight: 500;\r\n  letter-spacing: 0.01em;\r\n}\r\n.dshpp-now-mark {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  margin-left: 6px;\r\n  padding: 1px 7px;\r\n  border-radius: 99px;\r\n  font-family: var(--dshpp-mono);\r\n  font-size: 11px;\r\n  font-style: normal;\r\n  font-weight: 500;\r\n  line-height: 1.5;\r\n  color: var(--dshpp-ok);\r\n  border: 1px solid color-mix(in srgb, var(--dshpp-ok) 38%, var(--dshpp-line));\r\n  background: color-mix(in srgb, var(--dshpp-ok) 14%, var(--dshpp-bg));\r\n}\r\n.dshpp-editions {\r\n  display: flex;\r\n  flex-direction: column;\r\n  margin: 10px 0 0;\r\n  border-top: 1px solid var(--dshpp-line);\r\n}\r\n.dshpp-edition {\r\n  display: grid;\r\n  grid-template-columns: auto minmax(0, 1fr) auto;\r\n  align-items: center;\r\n  gap: 10px;\r\n  padding: 10px 0;\r\n  border-bottom: 1px solid var(--dshpp-line);\r\n}\r\n.dshpp-edition-name {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 0;\r\n  font-family: var(--dshpp-display);\r\n  font-size: 15px;\r\n  font-weight: 500;\r\n  white-space: nowrap;\r\n}\r\n.dshpp-edition.is-on .dshpp-edition-name {\r\n  color: var(--dshpp-ink);\r\n}\r\n.dshpp-edition:not(.is-on) .dshpp-edition-name {\r\n  color: var(--dshpp-mute);\r\n}\r\n.dshpp-edition .dshpp-btn {\r\n  min-width: 118px;\r\n}\r\n.dshpp-rel .dshpp-notice {\r\n  display: block;\r\n  margin-top: 8px;\r\n  min-height: 16px;\r\n}\r\n@media (max-width: 560px) {\r\n  .dshpp-edition {\r\n    grid-template-columns: 1fr auto;\r\n    grid-template-areas: "name btn" "sel sel";\r\n  }\r\n  .dshpp-edition-name {\r\n    grid-area: name;\r\n  }\r\n  .dshpp-edition .dshpp-ver {\r\n    grid-area: sel;\r\n  }\r\n  .dshpp-edition .dshpp-btn {\r\n    grid-area: btn;\r\n  }\r\n}\r\n.dshpp-area {\r\n  min-height: 220px;\r\n  resize: vertical;\r\n}\r\n.dshpp-field:focus,\r\n.dshpp-area:focus {\r\n  outline: none;\r\n  border-color: var(--dshpp-accent);\r\n  box-shadow: 0 0 0 3px var(--dshpp-accent-soft);\r\n}\r\n.dshpp-field:disabled,\r\n.dshpp-area:disabled {\r\n  opacity: 0.5;\r\n}\r\n.dshpp-ask {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  flex-wrap: wrap;\r\n  margin-top: 10px;\r\n  padding: 10px 12px;\r\n  border: 1px solid var(--dshpp-line);\r\n  border-radius: 8px;\r\n  background: var(--dshpp-bg);\r\n  font-size: 13px;\r\n}\r\n.dshpp-modal-bg {\r\n  position: fixed;\r\n  inset: 0;\r\n  z-index: 80;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 20px;\r\n  background: color-mix(in srgb, var(--dshpp-ink) 28%, transparent);\r\n}\r\n.dshpp-modal {\r\n  width: min(420px, 100%);\r\n  background: var(--dshpp-paper);\r\n  color: var(--dshpp-ink);\r\n  border: 1px solid var(--dshpp-line);\r\n  border-radius: 12px;\r\n  padding: 20px 20px 16px;\r\n  box-shadow: 0 16px 40px color-mix(in srgb, var(--dshpp-ink) 18%, transparent);\r\n}\r\n.dshpp-modal h4 {\r\n  margin: 0 0 8px;\r\n  font-family: var(--dshpp-display);\r\n  font-size: 18px;\r\n  font-weight: 500;\r\n}\r\n.dshpp-modal p {\r\n  margin: 0 0 16px;\r\n  font-size: 13.5px;\r\n  line-height: 1.55;\r\n}\r\n.dshpp-modal-ops {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 8px;\r\n}\r\n.dshpp-restart-mask {\r\n  position: fixed;\r\n  inset: 0;\r\n  z-index: 12000;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 24px;\r\n  background: rgba(0, 0, 0, 0.62);\r\n  font-family:\r\n    "Yu Gothic UI", "Hiragino Sans GB", "Source Han Sans SC",\r\n    "Microsoft YaHei UI", system-ui, sans-serif;\r\n}\r\n.dshpp-restart-card {\r\n  width: min(420px, 100%);\r\n  box-sizing: border-box;\r\n  padding: 22px 22px 18px;\r\n  border-radius: 14px;\r\n  background: var(--dsw-alias-bg-layer-1, #fffcf7);\r\n  color: var(--dsw-alias-label-primary, #16140f);\r\n  border: 1px solid var(--dsw-alias-border-l1, #c9c3b6);\r\n  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.35);\r\n}\r\n.dshpp-restart-card h4 {\r\n  margin: 0 0 10px;\r\n  font-family: inherit;\r\n  font-size: 20px;\r\n  font-weight: 650;\r\n  line-height: 1.35;\r\n  color: inherit;\r\n}\r\n.dshpp-restart-card p {\r\n  margin: 0 0 18px;\r\n  font-size: 16px;\r\n  font-weight: 500;\r\n  line-height: 1.65;\r\n  color: inherit;\r\n}\r\n.dshpp-restart-card .dshpp-modal-ops {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 10px;\r\n}\r\n.dshpp-restart-card .dshpp-btn {\r\n  min-height: 38px;\r\n  padding: 0 16px;\r\n  font-size: 15px;\r\n  font-weight: 650;\r\n  color: var(--dsw-alias-label-primary, #16140f);\r\n  background: var(--dsw-alias-bg-layer-2, #fff);\r\n  border: 1px solid var(--dsw-alias-border-l1, #c9c3b6);\r\n}\r\n.dshpp-restart-card .dshpp-btn-primary,\r\n.dshpp-restart-card .dshpp-btn-primary:hover:not(:disabled) {\r\n  color: #fff;\r\n  background: #2f6b4f;\r\n  border-color: #2f6b4f;\r\n}\r\nbody[data-ds-dark-theme] .dshpp-restart-card,\r\n.dshpp-restart-mask[data-theme="dusk"] .dshpp-restart-card {\r\n  background: #1c1e24;\r\n  color: #f4f1ea;\r\n  border-color: #5a5e68;\r\n}\r\nbody[data-ds-dark-theme] .dshpp-restart-card .dshpp-btn,\r\n.dshpp-restart-mask[data-theme="dusk"] .dshpp-restart-card .dshpp-btn {\r\n  color: #f4f1ea;\r\n  background: #2a2d34;\r\n  border-color: #5a5e68;\r\n}\r\nbody[data-ds-dark-theme] .dshpp-restart-card .dshpp-btn-primary,\r\nbody[data-ds-dark-theme]\r\n  .dshpp-restart-card\r\n  .dshpp-btn-primary:hover:not(:disabled),\r\n.dshpp-restart-mask[data-theme="dusk"] .dshpp-restart-card .dshpp-btn-primary,\r\n.dshpp-restart-mask[data-theme="dusk"]\r\n  .dshpp-restart-card\r\n  .dshpp-btn-primary:hover:not(:disabled) {\r\n  color: #fff;\r\n  background: #3d8f68;\r\n  border-color: #3d8f68;\r\n}\r\n.dshpp-notice {\r\n  font-size: 12.5px;\r\n  line-height: 1.4;\r\n}\r\n.dshpp-notice.is-ok {\r\n  color: var(--dshpp-ok);\r\n}\r\n.dshpp-notice.is-bad {\r\n  color: var(--dshpp-bad);\r\n  white-space: pre-wrap;\r\n  overflow-wrap: anywhere;\r\n}\r\n.dshpp-skel {\r\n  height: 12px;\r\n  border-radius: 6px;\r\n  background: linear-gradient(\r\n    90deg,\r\n    var(--dshpp-fill),\r\n    var(--dshpp-line),\r\n    var(--dshpp-fill)\r\n  );\r\n  background-size: 200% 100%;\r\n  animation: dshpp-pulse 1.2s ease-in-out infinite;\r\n}\r\n.dshpp-active {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  flex-wrap: wrap;\r\n  padding: 10px 12px;\r\n  margin-bottom: 12px;\r\n  border: 1px solid var(--dshpp-line);\r\n  background: var(--dshpp-bg);\r\n  border-radius: 8px;\r\n}\r\n.dshpp-active b {\r\n  font-family: var(--dshpp-display);\r\n  font-weight: 500;\r\n}\r\n.dshpp-empty {\r\n  padding: 28px 12px;\r\n  font-size: 13px;\r\n  color: var(--dshpp-mute);\r\n  text-align: center;\r\n}\r\n.dshpp-split {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n}\r\n.dshpp-rulelist {\r\n  display: flex;\r\n  flex-direction: column;\r\n  border: 1px solid var(--dshpp-line);\r\n  border-radius: 8px;\r\n  background: var(--dshpp-bg);\r\n  overflow: hidden;\r\n}\r\n.dshpp-rulebody {\r\n  max-height: 240px;\r\n  overflow: auto;\r\n}\r\n.dshpp-ruleitem {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  width: 100%;\r\n  padding: 10px 12px;\r\n  border: 0;\r\n  border-bottom: 1px solid var(--dshpp-line);\r\n  background: transparent;\r\n  color: inherit;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n}\r\n.dshpp-ruleitem:hover {\r\n  background: var(--dshpp-fill);\r\n}\r\n.dshpp-ruleitem.is-edit {\r\n  background: var(--dshpp-accent-soft);\r\n}\r\n.dshpp-rule-main {\r\n  flex: 1;\r\n  min-width: 0;\r\n}\r\n.dshpp-rule-name {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  font-family: var(--dshpp-display);\r\n  font-size: 14px;\r\n  line-height: 1.35;\r\n}\r\n.dshpp-rule-meta {\r\n  display: block;\r\n  margin-top: 3px;\r\n  font-family: var(--dshpp-mono);\r\n  font-size: 11px;\r\n  color: var(--dshpp-mute);\r\n}\r\n.dshpp-rule-ops {\r\n  display: flex;\r\n  flex-direction: row;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex-shrink: 0;\r\n}\r\n.dshpp-create {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n  padding: 10px 12px;\r\n  border-top: 1px solid var(--dshpp-line);\r\n  background: var(--dshpp-paper);\r\n}\r\n.dshpp-create-row {\r\n  display: flex;\r\n  gap: 6px;\r\n  align-items: center;\r\n}\r\n.dshpp-create .dshpp-field {\r\n  flex: 1;\r\n  min-width: 0;\r\n  width: auto;\r\n}\r\n.dshpp-editor {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n  min-width: 0;\r\n  border: 1px solid var(--dshpp-line);\r\n  border-radius: 8px;\r\n  background: var(--dshpp-bg);\r\n  padding: 12px;\r\n  min-height: 320px;\r\n}\r\n.dshpp-editor .dshpp-area {\r\n  flex: 1;\r\n  min-height: 240px;\r\n}\r\n.dshpp-editor-empty {\r\n  flex: 1;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  color: var(--dshpp-mute);\r\n  font-size: 13px;\r\n  min-height: 160px;\r\n}\r\n.dshpp-block {\r\n  padding: 14px 0;\r\n  border-top: 1px solid var(--dshpp-line);\r\n}\r\n.dshpp-block-head {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  margin: 0 0 8px;\r\n}\r\n.dshpp-block-head h4 {\r\n  margin: 0;\r\n  font-family: var(--dshpp-display);\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n  flex: 1;\r\n  color: var(--dshpp-ink);\r\n}\r\n.dshpp-block-hint {\r\n  margin: 8px 0 0;\r\n  font-size: 12px;\r\n  line-height: 1.55;\r\n  color: var(--dshpp-mute);\r\n}\r\n.dshpp-policy-row {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n}\r\n.dshpp-policy-row > label {\r\n  font-size: 12px;\r\n  color: var(--dshpp-mute);\r\n  flex: 0 0 auto;\r\n}\r\n.dshpp-cwd-path {\r\n  margin: 0 0 8px;\r\n  font-family: var(--dshpp-mono);\r\n  font-size: 11px;\r\n  color: var(--dshpp-mute);\r\n  word-break: break-all;\r\n  line-height: 1.5;\r\n}\r\n.dshpp-cwd-list {\r\n  display: flex;\r\n  flex-direction: column;\r\n  border: 1px solid var(--dshpp-line);\r\n  border-radius: 8px;\r\n  background: var(--dshpp-bg);\r\n  overflow: hidden;\r\n}\r\n.dshpp-cwd-item {\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 10px;\r\n  padding: 10px 12px;\r\n  border-bottom: 1px solid var(--dshpp-line);\r\n  cursor: pointer;\r\n  margin: 0;\r\n}\r\n.dshpp-cwd-item:last-child {\r\n  border-bottom: 0;\r\n}\r\n.dshpp-cwd-item:hover {\r\n  background: var(--dshpp-fill);\r\n}\r\n.dshpp-cwd-item.is-on {\r\n  background: var(--dshpp-accent-soft);\r\n}\r\n.dshpp-cwd-item input {\r\n  margin: 3px 0 0;\r\n  flex: 0 0 auto;\r\n}\r\n.dshpp-cwd-main {\r\n  flex: 1;\r\n  min-width: 0;\r\n}\r\n.dshpp-cwd-name {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  flex-wrap: wrap;\r\n  font-family: var(--dshpp-display);\r\n  font-size: 13.5px;\r\n  line-height: 1.35;\r\n  color: var(--dshpp-ink);\r\n}\r\n.dshpp-cwd-badge {\r\n  font-family: var(--dshpp-mono);\r\n  font-size: 10px;\r\n  letter-spacing: 0.04em;\r\n  text-transform: uppercase;\r\n  padding: 1px 7px;\r\n  border-radius: 99px;\r\n  border: 1px solid var(--dshpp-line);\r\n  color: var(--dshpp-mute);\r\n  line-height: 1.6;\r\n}\r\n.dshpp-cwd-size {\r\n  font-family: var(--dshpp-mono);\r\n  font-size: 11px;\r\n  color: var(--dshpp-mute);\r\n}\r\n.dshpp-cwd-sub {\r\n  margin-top: 3px;\r\n  font-family: var(--dshpp-mono);\r\n  font-size: 11px;\r\n  color: var(--dshpp-mute);\r\n  word-break: break-all;\r\n}\r\n.dshpp-cwd-prev {\r\n  margin-top: 4px;\r\n  font-size: 11px;\r\n  line-height: 1.5;\r\n  color: var(--dshpp-mute);\r\n  max-height: 34px;\r\n  overflow: hidden;\r\n}\r\n@keyframes dshpp-pulse {\r\n  0% {\r\n    background-position: 200% 0;\r\n  }\r\n  100% {\r\n    background-position: -200% 0;\r\n  }\r\n}\r\n@media (max-width: 640px) {\r\n  .dshpp-metrics {\r\n    grid-template-columns: 1fr;\r\n  }\r\n  .dshpp-ruleitem {\r\n    flex-wrap: wrap;\r\n  }\r\n  .dshpp-rule-ops {\r\n    width: 100%;\r\n    justify-content: flex-end;\r\n  }\r\n}\r\n@media (prefers-reduced-motion: reduce) {\r\n  .dshpp-btn,\r\n  .dshpp-bar > i {\r\n    transition: none;\r\n  }\r\n  .dshpp-skel {\r\n    animation: none;\r\n  }\r\n}\r\n.dshpp-icon-btn {\r\n  appearance: none;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  height: 32px;\r\n  padding: 0 10px;\r\n  border: 1px solid\r\n    color-mix(in srgb, var(--dsw-alias-brand-primary, #6dbf8c) 45%, transparent);\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  color: var(--dsw-alias-label-secondary, currentColor);\r\n  cursor: pointer;\r\n  font: 13px/1 inherit;\r\n  white-space: nowrap;\r\n  flex: 0 0 auto;\r\n}\r\n.dshpp-icon-btn:hover {\r\n  border-color: var(--dsw-alias-brand-primary, #6dbf8c);\r\n  background: color-mix(\r\n    in srgb,\r\n    var(--dsw-alias-brand-primary, #6dbf8c) 12%,\r\n    transparent\r\n  );\r\n  color: var(--dsw-alias-label-primary, currentColor);\r\n}\r\n.dshpp-icon-btn.on {\r\n  border-color: var(--dsw-alias-brand-primary, #6dbf8c);\r\n  color: var(--dsw-alias-brand-primary, #6dbf8c);\r\n  background: color-mix(\r\n    in srgb,\r\n    var(--dsw-alias-brand-primary, #6dbf8c) 16%,\r\n    transparent\r\n  );\r\n  box-shadow: 0 0 0 1px\r\n    color-mix(in srgb, var(--dsw-alias-brand-primary, #6dbf8c) 28%, transparent);\r\n}\r\n.dshpp-hbtn {\r\n  appearance: none;\r\n  display: inline-flex;\r\n  flex: 0 0 auto;\r\n  align-items: center;\r\n  gap: 6px;\r\n  border: 1px solid\r\n    color-mix(in srgb, var(--dsw-alias-brand-primary, #6dbf8c) 55%, transparent);\r\n  background: transparent;\r\n  color: var(--dsw-alias-label-secondary, currentColor);\r\n  cursor: pointer;\r\n  font: 12px/1 inherit;\r\n  padding: 5px 10px;\r\n  border-radius: 8px;\r\n  white-space: nowrap;\r\n}\r\n.dshpp-hbtn:hover {\r\n  border-color: var(--dsw-alias-brand-primary, #6dbf8c);\r\n  background: color-mix(\r\n    in srgb,\r\n    var(--dsw-alias-brand-primary, #6dbf8c) 12%,\r\n    transparent\r\n  );\r\n  color: var(--dsw-alias-label-primary, currentColor);\r\n}\r\n.dshpp-hbtn.on {\r\n  border-color: var(--dsw-alias-brand-primary, #6dbf8c);\r\n  color: var(--dsw-alias-brand-primary, #6dbf8c);\r\n  background: color-mix(\r\n    in srgb,\r\n    var(--dsw-alias-brand-primary, #6dbf8c) 18%,\r\n    transparent\r\n  );\r\n  box-shadow: 0 0 0 1px\r\n    color-mix(in srgb, var(--dsw-alias-brand-primary, #6dbf8c) 32%, transparent);\r\n}\r\n.dshpp-live-dot {\r\n  width: 7px;\r\n  height: 7px;\r\n  border-radius: 50%;\r\n  flex: none;\r\n  background: var(--dsw-alias-brand-primary, #6dbf8c);\r\n  box-shadow: 0 0 0 3px\r\n    color-mix(in srgb, var(--dsw-alias-brand-primary, #6dbf8c) 28%, transparent);\r\n}\r\n/* \u73BB\u7483\u8DDF\u968F\u5BBF\u4E3B\u989C\u8272\u3002\u5B57\u91CD\u548C\u5E95\u7684\u4E0D\u900F\u660E\u5EA6\u5206\u5F00\uFF1A\u58F3\u900F\uFF0C\u5B57\u5750\u5728\u66F4\u5B9E\u7684\u4E00\u5C42\u4E0A\u3002 */\r\n\r\n/* Keep the historical IDs addressable by sessions. Collapse a healthy alias\r\n   in Settings only while a usable canonical child is in the same roster. */\r\nul:has(\r\n    > li[data-agent-preset-id^="unrestricted-child-"]\r\n      > button[aria-disabled="false"]\r\n      [title$=" \xB7 \u5B50\u4EFB\u52A1"]\r\n  )\r\n  > li[data-agent-preset-id^="unrestricted-child-"]:has(\r\n    > button[aria-disabled="false"][aria-pressed="false"]\r\n      [title*=" \xB7 \u5B50\u4EFB\u52A1\uFF08\u5386\u53F2\u517C\u5BB9 \xB7 "][title$="\uFF09"]\r\n  ) {\r\n  display: none;\r\n}\r\n\r\nbutton[data-purge-collapsed-alias] {\r\n  display: none !important;\r\n}\r\n';

// src/styles/native.css
var native_default = '.dshpp-native.dshpp-root {\n  --dshpp-display: inherit;\n  --dshpp-sans: inherit;\n  --dshpp-paper: var(--dsw-alias-bg-base, transparent);\n  --dshpp-bg: transparent;\n  --dshpp-line: var(--dsw-alias-border-l1, #ddd);\n  --dshpp-ink: var(--dsw-alias-label-primary, #171717);\n  --dshpp-mute: var(--dsw-alias-label-secondary, #777);\n  --dshpp-accent: var(--dsw-alias-brand-primary, #4775ed);\n  --dshpp-fill: var(--dsw-alias-interactive-bg-hover, #f3f3f3);\n  container: purge-settings / inline-size;\n  font: inherit;\n  font-size: var(--dsh-content-font-size, 14px);\n  width: 100%;\n  height: 100%;\n  min-height: 0;\n  max-width: none;\n  padding: 0;\n  gap: 0;\n  border-radius: 0;\n  overflow: hidden;\n  box-sizing: border-box;\n}\n.dshpp-native * {\n  box-sizing: border-box;\n}\n.dshpp-native [hidden] {\n  display: none !important;\n}\n.dshpp-native-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 20px 20px 12px;\n  gap: 12px;\n  flex: none;\n}\n.dshpp-native-head h2 {\n  font: inherit;\n  font-size: 1.3em;\n  font-weight: 600;\n  margin: 0;\n}\n.dshpp-native-head p {\n  margin: 4px 0 0;\n  font-size: 0.85em;\n  color: var(--dshpp-mute);\n}\n.dshpp-native-badge {\n  font-size: 0.8em;\n  color: var(--dshpp-mute);\n}\n.dshpp-native-nav {\n  display: flex;\n  gap: 4px;\n  padding: 0 16px;\n  border-bottom: 1px solid var(--dshpp-line);\n  flex: none;\n  overflow-x: auto;\n}\n.dshpp-native-nav button {\n  font: inherit;\n  font-size: 0.92em;\n  border: 0;\n  border-bottom: 2px solid transparent;\n  background: none;\n  color: var(--dshpp-mute);\n  padding: 10px 8px;\n  white-space: nowrap;\n  cursor: pointer;\n}\n.dshpp-native-nav button[aria-pressed="true"] {\n  color: var(--dshpp-ink);\n  border-bottom-color: var(--dshpp-accent);\n}\n.dshpp-native-content {\n  min-height: 0;\n  flex: 1;\n  overflow: auto;\n  padding: 16px 20px;\n  scrollbar-gutter: stable;\n  overscroll-behavior: contain;\n}\n.dshpp-native .dshpp-panel {\n  border: 0;\n  border-radius: 0;\n  padding: 0;\n  background: transparent;\n  min-width: 0;\n}\n.dshpp-native\n  :is(\n    h3,\n    h4,\n    .dshpp-title,\n    .dshpp-group-h strong,\n    .dshpp-metric b,\n    .dshpp-now-ver,\n    .dshpp-edition-name\n  ) {\n  font-family: inherit;\n  font-size: 1em;\n  letter-spacing: normal;\n  font-weight: 550;\n}\n.dshpp-native .dshpp-metric b {\n  font-size: 1.12em;\n}\n.dshpp-native .dshpp-head {\n  margin-bottom: 12px;\n}\n.dshpp-native .dshpp-sub {\n  margin-top: 0;\n  flex-wrap: wrap;\n}\n.dshpp-native :is(button, input, select, textarea) {\n  font-family: inherit;\n  box-shadow: none;\n  background-image: none;\n  max-width: 100%;\n}\n.dshpp-native .dshpp-btn {\n  font-size: 0.9em;\n  min-height: 32px;\n  border-radius: 7px;\n  padding: 6px 10px;\n  transform: none;\n  box-shadow: none;\n}\n.dshpp-native .dshpp-btn:hover:not(:disabled) {\n  background: var(--dshpp-fill);\n  box-shadow: none;\n  transform: none;\n}\n.dshpp-native .dshpp-btn-primary {\n  background: var(--dsw-alias-label-primary, #171717);\n  color: var(--dsw-alias-bg-base, #fff);\n  border-color: transparent;\n}\n.dshpp-native .dshpp-btn-primary:hover:not(:disabled) {\n  opacity: 0.85;\n  background: var(--dsw-alias-label-primary, #171717);\n}\n.dshpp-native :is(button, input, select, textarea):focus-visible {\n  outline: 2px solid var(--dshpp-accent);\n  outline-offset: 2px;\n  box-shadow: none;\n}\n.dshpp-native .dshpp-area {\n  font-family: inherit;\n  font-size: 0.92em;\n  line-height: 1.6;\n  min-height: 260px;\n  width: 100%;\n  border-radius: 8px;\n  background: transparent;\n  color: inherit;\n}\n.dshpp-native .dshpp-field {\n  font-size: 0.92em;\n  background: transparent;\n  color: inherit;\n}\n.dshpp-native .dshpp-metrics {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.dshpp-native .dshpp-metric:nth-child(2) {\n  display: none;\n}\n.dshpp-native .dshpp-metric {\n  min-height: 60px;\n  padding: 12px;\n  background: var(--dshpp-fill);\n  border: 0;\n}\n.dshpp-native .dshpp-metric span {\n  font-size: 0.85em;\n}\n.dshpp-native .dshpp-editions {\n  margin: 10px 0;\n  border: 0;\n}\n.dshpp-native summary {\n  cursor: pointer;\n  color: var(--dshpp-mute);\n  padding: 8px 0;\n  font-size: 0.9em;\n}\n.dshpp-native .dshpp-edition {\n  grid-template-columns: 1fr auto;\n  gap: 8px;\n}\n.dshpp-native .dshpp-edition-name {\n  grid-column: 1/-1;\n}\n.dshpp-native .dshpp-edition .dshpp-btn {\n  min-width: 0;\n}\n.dshpp-native .dshpp-table {\n  table-layout: fixed;\n  font-size: 0.83em;\n}\n.dshpp-native .dshpp-table td {\n  word-break: break-word;\n  padding: 8px;\n}\n.dshpp-native .dshpp-table th {\n  padding: 8px;\n}\n.dshpp-native .dshpp-group-h {\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.dshpp-native .dshpp-group-h em {\n  font-size: 0.85em;\n}\n.dshpp-native .dshpp-row {\n  gap: 8px;\n}\n.dshpp-native .dshpp-hint {\n  font-size: 0.85em !important;\n  line-height: 1.6;\n  color: var(--dshpp-mute);\n}\n.dshpp-native .dshpp-more {\n  border-top: 1px solid var(--dshpp-line);\n  padding-top: 20px;\n  margin-top: 24px;\n}\n.dshpp-native .dshpp-more p {\n  font-size: 0.9em;\n  line-height: 1.6;\n  color: var(--dshpp-mute);\n}\n.dshpp-native .dshpp-attribution {\n  margin-top: 32px;\n  font-size: 0.78em !important;\n}\n\n/* \u300C\u66F4\u65B0\u901A\u9053\u300D\u4E0E\u300C\u81EA\u52A8\u68C0\u67E5\u66F4\u65B0 / \u6BCF N \u5C0F\u65F6\u300D\u540C\u884C\u5E76\u6392\uFF1A\u9AD8\u5EA6\u3001\u5706\u89D2\u3001\u5B57\u53F7\u5BF9\u9F50 select\u3002\n   \u540C\u4E00\u7EC4\u4EF6\u540C\u65F6\u6302\u5728\u63D2\u4EF6\u8BBE\u7F6E\u9875(.dshpp-native)\u548C\u5DE6\u4FA7 Purge \u6574\u9875(.dshpp-page)\uFF0C\n   \u4E24\u5904\u6839 class \u4E0D\u540C\uFF0C\u9009\u62E9\u5668\u5FC5\u987B\u90FD\u8986\u76D6\u3002 */\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-open {\n  min-height: 32px;\n  padding: 4px 12px;\n  border-radius: 7px;\n  font-size: 0.9em;\n  white-space: nowrap;\n}\n/* \u65E7\u7248\u6807\u9898\u884C\u53F3\u5BF9\u9F50\u5E03\u5C40\u4FDD\u7559\u7ED9\u53EF\u80FD\u7684\u5916\u90E8\u8C03\u7528\uFF0C\u4F46\u4E3B\u5165\u53E3\u5DF2\u79FB\u5230\u8BBE\u7F6E\u884C\u3002 */\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-head h3 {\n  margin: 0;\n}\n/* \u66F4\u65B0\u901A\u9053\u5BF9\u8BDD\u6846\uFF1A\u9762\u677F\u91CC\u6CA1\u6709\u53EF\u9760\u7684 react-dom portal\uFF0C\u7528\u56FA\u5B9A\u5B9A\u4F4D + \u906E\u7F69\u81EA\u5DF1\u5B9E\u73B0 */\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-mask {\n  position: fixed;\n  inset: 0;\n  z-index: 12050;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  background: rgba(0, 0, 0, 0.55);\n  pointer-events: auto;\n}\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-card {\n  width: min(440px, 100%);\n  max-height: min(88vh, 720px);\n  overflow: auto;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 18px;\n  border-radius: 12px;\n  border: 1px solid var(--dshpp-line);\n  background: var(--dsw-alias-bg-layer-1, #fffcf7);\n  color: var(--dshpp-ink);\n  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.35);\n}\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-title {\n  margin: 0 0 2px;\n  font-family: inherit;\n  font-size: 1em;\n  font-weight: 600;\n}\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-label {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 0.88em;\n  color: var(--dshpp-mute);\n}\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-field {\n  width: 100%;\n  min-width: 0;\n  font-size: 0.92em;\n}\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-check {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.88em;\n  color: var(--dshpp-mute);\n}\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-ops {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 4px;\n}\n\n:is(.dshpp-native, .dshpp-page) .dshpp-composer-settings {\n  padding-block: 2px 8px;\n  margin-bottom: 12px;\n  border-bottom: 1px solid var(--dshpp-line);\n}\n.dshpp-composer-settings h3 {\n  margin: 0;\n  font: inherit;\n  font-weight: 600;\n}\n.dshpp-setting-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  min-height: 44px;\n  cursor: pointer;\n}\n.dshpp-setting-row input[role="switch"] {\n  appearance: none;\n  flex: none;\n  box-sizing: border-box;\n  width: 32px;\n  height: 20px;\n  margin: 0 2px;\n  padding: 2px;\n  border: 1px solid var(--dshpp-line);\n  border-radius: 12px;\n  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.23));\n  cursor: pointer;\n}\n.dshpp-setting-row input::before {\n  content: "";\n  display: block;\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  background: var(--dsw-alias-label-secondary, #777);\n}\n.dshpp-setting-row input:checked {\n  background: var(--dshpp-accent);\n  border-color: var(--dshpp-accent);\n}\n.dshpp-setting-row input:checked::before {\n  transform: translateX(12px);\n  background: white;\n}\n.dshpp-setting-row input:focus-visible {\n  outline: 2px solid var(--dshpp-accent);\n  outline-offset: 3px;\n}\n.dshpp-setting-row input:disabled {\n  opacity: 0.6;\n}\n@media (forced-colors: active) {\n  .dshpp-setting-row input[role="switch"] {\n    appearance: auto;\n  }\n  .dshpp-setting-row input::before {\n    content: none;\n  }\n}\n@container purge-settings (max-width: 520px) {\n  .dshpp-native-head {\n    padding: 14px 12px 8px;\n  }\n  .dshpp-native-nav {\n    padding-inline: 8px;\n    gap: 0;\n  }\n  .dshpp-native-nav button {\n    flex: 1 0 auto;\n    min-height: 44px;\n  }\n  .dshpp-native-content {\n    padding: 12px;\n    scrollbar-gutter: auto;\n  }\n}\n';

// src/styles/page.css
var page_default = '/* \u6574\u9875\uFF08\u5DE6\u4FA7\u680F\u5165\u53E3\uFF09\u6837\u5F0F\uFF1A\u6CBF\u7528 DSH \u81EA\u5DF1\u7684\u5B57\u4F53\u3001\u95F4\u8DDD\u4E0E\u4E3B\u9898\u53D8\u91CF\uFF0C\u4E0D\u5F15\u5165\u81EA\u5B9A\u4E49\u5B57\u4F53\u3002 */\n.dshpp-page {\n  --dshpp-line: var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.22));\n  --dshpp-line-strong: var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.4));\n  --dshpp-fg: var(--dsw-alias-label-primary, currentColor);\n  --dshpp-mute: var(\n    --dsw-alias-label-secondary,\n    color-mix(in srgb, currentColor 62%, transparent)\n  );\n  --dshpp-bg: var(--dsw-alias-bg-layer-1, transparent);\n  --dshpp-bg-2: var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.06));\n  --dshpp-accent: var(--dsw-alias-brand-primary, #4d6bfe);\n  --dshpp-ok: var(--dsw-alias-state-success-primary, #1f9d55);\n  --dshpp-warn: var(--dsw-alias-state-warn-primary, #b7791f);\n  --dshpp-bad: var(--dsw-alias-state-error-primary, #d14343);\n  box-sizing: border-box;\n  container: purge-page / inline-size;\n  width: 100%;\n  min-width: 0;\n  height: 100%;\n  min-height: 0;\n  overflow: auto;\n  padding: 20px clamp(12px, 3%, 32px) 32px;\n  color: var(--dshpp-fg);\n  font: inherit;\n  font-size: var(--dsh-content-font-size, 14px);\n  line-height: 1.55;\n  -webkit-font-smoothing: antialiased;\n}\n.dshpp-page *,\n.dshpp-page *::before,\n.dshpp-page *::after {\n  box-sizing: border-box;\n}\n\n.dshpp-page-head {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n.dshpp-page-glyph {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  border: 1px solid var(--dshpp-line);\n  background: var(--dshpp-bg-2);\n  color: var(--dshpp-accent);\n  flex: none;\n}\n.dshpp-page-title {\n  min-width: 0;\n}\n.dshpp-page-title h1 {\n  margin: 0;\n  font-size: 1.3em;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n.dshpp-page-title p {\n  margin: 2px 0 0;\n  font-size: 0.86em;\n  color: var(--dshpp-mute);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.dshpp-page-ver {\n  padding: 1px 6px;\n  border-radius: 999px;\n  border: 1px solid var(--dshpp-line);\n  font-size: 0.92em;\n}\n\n/* \u9876\u90E8\u4E00\u884C\u72B6\u6001\u6458\u8981\uFF1A\u4E0D\u7528\u5361\u7247\uFF0C\u8DDF DSH \u7684 subtitle \u884C\u4E00\u81F4 */\n.dshpp-strip {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px 18px;\n  margin: 0;\n  padding: 0 0 12px;\n  border-bottom: 1px solid var(--dshpp-line);\n  font-size: 0.86em;\n  color: var(--dshpp-mute);\n}\n.dshpp-strip-item {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n}\n.dshpp-strip-item b {\n  color: var(--dshpp-fg);\n  font-weight: 600;\n}\n.dshpp-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--dshpp-mute);\n  flex: none;\n}\n.dshpp-dot.is-ok {\n  background: var(--dshpp-ok);\n}\n.dshpp-dot.is-warn {\n  background: var(--dshpp-warn);\n}\n.dshpp-dot.is-bad {\n  background: var(--dshpp-bad);\n}\n\n/* \u9875\u7B7E\uFF1A\u4E0B\u5212\u7EBF\u5F0F\uFF0C\u8DDF DSH \u8BBE\u7F6E\u9875\u7684 tab \u4E00\u81F4 */\n.dshpp-page-tabs {\n  display: flex;\n  gap: 2px;\n  margin: 10px 0 0;\n  border-bottom: 1px solid var(--dshpp-line);\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.dshpp-page-tabs::-webkit-scrollbar {\n  display: none;\n}\n.dshpp-page-tabs button {\n  appearance: none;\n  border: 0;\n  background: transparent;\n  color: var(--dshpp-mute);\n  font: inherit;\n  font-size: 1em;\n  padding: 10px 12px;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -1px;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.dshpp-page-tabs button:hover {\n  color: var(--dshpp-fg);\n}\n.dshpp-page-tabs button[aria-selected="true"] {\n  color: var(--dshpp-fg);\n  border-bottom-color: var(--dshpp-accent);\n  font-weight: 600;\n}\n\n.dshpp-page-body {\n  padding-top: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  min-width: 0;\n}\n.dshpp-sec {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  min-width: 0;\n}\n.dshpp-sec[hidden] {\n  display: none;\n}\n\n/* \u5361\u7247\uFF1ADSH \u7684 layer-1 \u9762\u677F */\n.dshpp-page .dshpp-card,\n.dshpp-page section.dshpp-panel {\n  border: 1px solid var(--dshpp-line);\n  border-radius: var(--dsw-radius-md, 10px);\n  background: var(--dshpp-bg);\n  padding: 16px 18px;\n  margin: 0;\n  min-width: 0;\n}\n.dshpp-page .dshpp-card > h3:first-child,\n.dshpp-page section.dshpp-panel > h3:first-child {\n  margin: 0 0 12px;\n  font-size: 1em;\n  font-weight: 600;\n}\n.dshpp-page .dshpp-panel {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n/* \u5B57\u6BB5\u884C\uFF1A\u5DE6\u6807\u9898\u53F3\u63A7\u4EF6\uFF1B\u7A84\u5C4F\u81EA\u52A8\u6362\u884C */\n.dshpp-page .dshpp-field {\n  display: grid;\n  grid-template-columns: minmax(120px, 190px) 1fr;\n  gap: 8px 14px;\n  align-items: center;\n}\n.dshpp-page .dshpp-field > .dshpp-field-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.92em;\n  color: var(--dshpp-fg);\n}\n.dshpp-page .dshpp-field > .dshpp-field-body {\n  min-width: 0;\n}\n@container purge-page (max-width: 640px) {\n  .dshpp-page .dshpp-field {\n    grid-template-columns: 1fr;\n  }\n}\n\n.dshpp-page .dshpp-muted,\n.dshpp-page .dshpp-hint {\n  color: var(--dshpp-mute) !important;\n  font-size: 0.86em !important;\n  line-height: 1.6;\n  margin: 0;\n}\n\n.dshpp-page .dshpp-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  align-items: center;\n  min-width: 0;\n}\n.dshpp-page input,\n.dshpp-page select,\n.dshpp-page textarea {\n  font: inherit;\n  color: var(--dshpp-fg);\n  background: var(--dshpp-bg-2);\n  border: 1px solid var(--dshpp-line);\n  border-radius: 8px;\n  padding: 7px 10px;\n  max-width: 100%;\n}\n.dshpp-page input:focus-visible,\n.dshpp-page select:focus-visible,\n.dshpp-page textarea:focus-visible {\n  outline: 2px solid color-mix(in srgb, var(--dshpp-accent) 55%, transparent);\n  outline-offset: 1px;\n}\n.dshpp-page textarea {\n  width: 100%;\n  min-height: 320px;\n  resize: vertical;\n  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;\n  font-size: 0.86em;\n  line-height: 1.6;\n}\n\n.dshpp-page .dshpp-btn {\n  font: inherit;\n  font-size: 0.9em;\n  border-radius: 8px;\n  padding: 6px 12px;\n  border: 1px solid var(--dshpp-line);\n  background: var(--dshpp-bg-2);\n  color: var(--dshpp-fg);\n  cursor: pointer;\n  white-space: nowrap;\n}\n.dshpp-page .dshpp-btn:hover:not(:disabled) {\n  border-color: var(--dshpp-line-strong);\n}\n.dshpp-page .dshpp-btn:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n/* \u4E3B\u6309\u94AE\uFF1A\u4E0D\u8981\u7528 brand-primary \u5F53\u5E95\u8272\u2014\u2014\u6DF1\u8272\u6A21\u5F0F\u4E0B\u5B83\u662F\u9AD8\u4EAE\u6587\u5B57\u8272\uFF0C\n   \u76F4\u63A5\u94FA\u6210\u80CC\u666F\u5C31\u6210\u4E86"\u767D\u5E95\u767D\u5B57"\u7684\u65B9\u5757\u3002\u8FD9\u91CC\u7528\u56FA\u5B9A\u7684\u5B9E\u5FC3\u7EFF + \u767D\u5B57\u3002 */\n.dshpp-page {\n  --dshpp-solid: #2f6b4f;\n  --dshpp-solid-hover: #3a8260;\n  --dshpp-solid-danger: #a63b3b;\n  --dshpp-solid-danger-hover: #bd4747;\n}\n.dshpp-page .dshpp-btn-primary {\n  background: var(--dshpp-solid);\n  border-color: var(--dshpp-solid);\n  color: #fff;\n  font-weight: 600;\n}\n.dshpp-page .dshpp-btn-primary:hover:not(:disabled) {\n  background: var(--dshpp-solid-hover);\n  border-color: var(--dshpp-solid-hover);\n}\n.dshpp-page .dshpp-btn-solid-danger {\n  background: var(--dshpp-solid-danger);\n  border-color: var(--dshpp-solid-danger);\n  color: #fff;\n}\n.dshpp-page .dshpp-btn-solid-danger:hover:not(:disabled) {\n  background: var(--dshpp-solid-danger-hover);\n  border-color: var(--dshpp-solid-danger-hover);\n}\n.dshpp-page .dshpp-btn-danger {\n  color: var(--dshpp-bad);\n  border-color: color-mix(in srgb, var(--dshpp-bad) 40%, transparent);\n}\n.dshpp-page .dshpp-btn-tiny {\n  padding: 3px 8px;\n  font-size: 0.82em;\n}\n\n.dshpp-page .dshpp-pill {\n  display: inline-flex;\n  align-items: center;\n  padding: 1px 8px;\n  border-radius: 999px;\n  font-size: 0.8em;\n  border: 1px solid var(--dshpp-line);\n  color: var(--dshpp-mute);\n}\n.dshpp-page .dshpp-pill.is-ok {\n  color: var(--dshpp-ok);\n  border-color: color-mix(in srgb, var(--dshpp-ok) 35%, transparent);\n}\n.dshpp-page .dshpp-pill.is-wait {\n  color: var(--dshpp-warn);\n  border-color: color-mix(in srgb, var(--dshpp-warn) 35%, transparent);\n}\n.dshpp-page .dshpp-pill.is-bad {\n  color: var(--dshpp-bad);\n  border-color: color-mix(in srgb, var(--dshpp-bad) 40%, transparent);\n}\n\n.dshpp-page .dshpp-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.86em;\n}\n.dshpp-page .dshpp-table th,\n.dshpp-page .dshpp-table td {\n  text-align: left;\n  padding: 7px 10px;\n  border-bottom: 1px solid var(--dshpp-line);\n  vertical-align: top;\n  overflow-wrap: anywhere;\n}\n.dshpp-page .dshpp-table th {\n  color: var(--dshpp-mute);\n  font-weight: 500;\n  font-size: 0.95em;\n}\n.dshpp-page .dshpp-group-h {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  width: 100%;\n  border: 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  padding: 8px 0;\n  cursor: pointer;\n}\n.dshpp-page .dshpp-count {\n  color: var(--dshpp-mute);\n  font-size: 0.85em;\n}\n\n.dshpp-page-foot {\n  margin-top: 28px;\n  padding-top: 14px;\n  border-top: 1px solid var(--dshpp-line);\n  font-size: 0.8em;\n  color: var(--dshpp-mute);\n}\n\n/* \u540D\u8BCD\u89E3\u91CA\uFF1A\u6807\u9898\u540E\u9762\u7684\u5C0F\u95EE\u53F7 */\n.dshpp-help {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n}\n.dshpp-help-btn {\n  appearance: none;\n  border: 0;\n  background: transparent;\n  color: var(--dshpp-mute);\n  font: inherit;\n  font-size: 0.85em;\n  line-height: 1;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  border: 1px solid var(--dshpp-line);\n  cursor: help;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n}\n.dshpp-help-btn:hover,\n.dshpp-help-btn[aria-expanded="true"] {\n  color: var(--dshpp-fg);\n  border-color: var(--dshpp-line-strong);\n  background: var(--dshpp-bg-2);\n}\n.dshpp-tip {\n  position: absolute;\n  left: 0;\n  top: calc(100% + 6px);\n  z-index: 2147483000;\n  width: max-content;\n  max-width: min(340px, 70vw);\n  padding: 9px 11px;\n  border-radius: 8px;\n  border: 1px solid var(--dshpp-line);\n  background: var(--dsw-alias-bg-overlay, canvas);\n  color: var(--dshpp-fg);\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);\n  font-size: 0.82em;\n  line-height: 1.6;\n  white-space: normal;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.dshpp-tip b {\n  font-weight: 600;\n}\n\n.dshpp-page .dshpp-warn {\n  margin: 10px 0 0;\n  padding: 8px 12px;\n  border-radius: 8px;\n  border: 1px solid color-mix(in srgb, var(--dshpp-warn) 45%, transparent);\n  color: var(--dshpp-warn);\n  background: color-mix(in srgb, var(--dshpp-warn) 10%, transparent);\n  font-size: 0.86em;\n}\n\n/* \u64CD\u4F5C\u6761\uFF1A\u6700\u5E38\u7528\u7684\u300C\u5E94\u7528\u300D\u56FA\u5B9A\u5728\u5185\u5BB9\u533A\u9876\u90E8 */\n.dshpp-page .dshpp-actions {\n  position: sticky;\n  top: 0;\n  z-index: 5;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 0 12px;\n  margin: -4px 0 6px;\n  background: linear-gradient(\n    var(--dsw-alias-bg-base, canvas) 78%,\n    transparent\n  );\n  backdrop-filter: blur(2px);\n  border-bottom: 1px solid var(--dshpp-line);\n}\n.dshpp-page .dshpp-actions .dshpp-pill {\n  margin-left: auto;\n}\n\n/* \u6307\u6807\uFF1A\u4E09\u5217\u7D27\u51D1 */\n.dshpp-page .dshpp-metrics {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));\n  gap: 10px;\n  margin: 4px 0 2px;\n}\n.dshpp-page .dshpp-metric {\n  border: 1px solid var(--dshpp-line);\n  border-radius: 10px;\n  padding: 10px 12px;\n  background: var(--dshpp-bg-2);\n  min-width: 0;\n}\n.dshpp-page .dshpp-metric b {\n  display: block;\n  font-size: 1.05em;\n  font-weight: 600;\n  margin-bottom: 2px;\n  overflow-wrap: anywhere;\n}\n.dshpp-page .dshpp-metric span {\n  color: var(--dshpp-mute);\n  font-size: 0.82em;\n}\n\n/* \u6298\u53E0\u5757\uFF1A\u8865\u4E01\u660E\u7EC6 / \u7EF4\u62A4 / \u81EA\u68C0 */\n.dshpp-page .dshpp-fold,\n.dshpp-page .dshpp-fold-inline {\n  border: 1px solid var(--dshpp-line);\n  border-radius: 10px;\n  background: var(--dshpp-bg);\n  padding: 0 12px;\n}\n.dshpp-page .dshpp-fold > summary,\n.dshpp-page .dshpp-fold-inline > summary {\n  cursor: pointer;\n  padding: 10px 0;\n  font-size: 0.92em;\n  color: var(--dshpp-fg);\n  list-style: none;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.dshpp-page .dshpp-fold > summary::-webkit-details-marker,\n.dshpp-page .dshpp-fold-inline > summary::-webkit-details-marker {\n  display: none;\n}\n.dshpp-page .dshpp-fold > summary::before,\n.dshpp-page .dshpp-fold-inline > summary::before {\n  content: "\u25B8";\n  color: var(--dshpp-mute);\n  font-size: 0.9em;\n  transition: transform 0.12s ease;\n}\n.dshpp-page .dshpp-fold[open] > summary::before,\n.dshpp-page .dshpp-fold-inline[open] > summary::before {\n  transform: rotate(90deg);\n}\n.dshpp-page .dshpp-fold > summary b,\n.dshpp-page .dshpp-fold-inline > summary b {\n  color: var(--dshpp-mute);\n  font-weight: 500;\n  margin-left: auto;\n}\n\n/* \u72B6\u6001\u884C\uFF08\u81EA\u68C0 / \u5F3A\u5316\u6BB5\uFF09 */\n.dshpp-page .dshpp-line {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  padding: 6px 0;\n}\n.dshpp-page .dshpp-line + .dshpp-line {\n  border-top: 1px solid var(--dshpp-line);\n}\n.dshpp-page .dshpp-line-main {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.92em;\n  min-width: 0;\n}\n.dshpp-page .dshpp-line-main b {\n  font-weight: 600;\n}\n.dshpp-page .dshpp-fold-inline {\n  border: 0;\n  padding: 0;\n  background: transparent;\n}\n.dshpp-page .dshpp-fold-inline > summary {\n  padding: 2px 0;\n  color: var(--dshpp-mute);\n  font-size: 0.86em;\n}\n.dshpp-page .dshpp-fold-inline[open] {\n  flex-basis: 100%;\n}\n\n/* \u9010\u5C42\u81EA\u68C0\uFF1A\u4E24\u5217/\u591A\u5217\u7F51\u683C\uFF0C\u4E0D\u518D\u4E00\u6761\u4E00\u884C */\n.dshpp-page .dshpp-checks {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n  gap: 2px 14px;\n  padding: 6px 0 10px;\n}\n.dshpp-page .dshpp-check {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.84em;\n  min-width: 0;\n  padding: 2px 0;\n}\n.dshpp-page .dshpp-check.is-bad {\n  color: var(--dshpp-bad);\n}\n.dshpp-page .dshpp-check-name {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  min-width: 0;\n}\n.dshpp-page .dshpp-check-val {\n  margin-left: auto;\n  color: var(--dshpp-mute);\n  font-variant-numeric: tabular-nums;\n}\n\n/* \u72B6\u6001\u9875 hero\uFF1A\u4E00\u773C\u770B\u5230"\u73B0\u5728\u4EC0\u4E48\u72B6\u6001\u3001\u4E0B\u4E00\u6B65\u70B9\u54EA" */\n.dshpp-page .dshpp-hero {\n  border: 1px solid var(--dshpp-line);\n  border-radius: var(--dsw-radius-md, 10px);\n  background: var(--dshpp-bg);\n  padding: 16px 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.dshpp-page .dshpp-hero-state {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.02em;\n  min-width: 0;\n}\n.dshpp-page .dshpp-hero-state b {\n  font-weight: 600;\n}\n.dshpp-page .dshpp-hero-sub {\n  margin-left: auto;\n  color: var(--dshpp-mute);\n  font-size: 0.82em;\n}\n.dshpp-page .dshpp-hero-actions {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n}\n.dshpp-page .dshpp-btn-lead {\n  padding: 9px 20px;\n  font-size: 0.98em;\n  font-weight: 600;\n  border-radius: 10px;\n}\n.dshpp-page .dshpp-hero-hint {\n  margin: 0;\n  color: var(--dshpp-mute);\n  font-size: 0.84em;\n  line-height: 1.6;\n}\n.dshpp-check.is-warn {\n  color: var(--dshpp-warn);\n}\n\n.dshpp-page .dshpp-probe-msg {\n  margin: 6px 0 0;\n  padding: 8px 10px;\n  border-radius: 8px;\n  border: 1px dashed var(--dshpp-line);\n  background: var(--dshpp-bg-2);\n  font-size: 0.82em;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n\n@container purge-page (max-width: 520px) {\n  .dshpp-page-head {\n    gap: 8px;\n  }\n  .dshpp-page-tabs {\n    gap: 0;\n  }\n  .dshpp-page-tabs button {\n    flex: 1 0 auto;\n    padding-inline: 6px;\n    min-height: 44px;\n  }\n  .dshpp-page-body {\n    padding-top: 12px;\n  }\n  .dshpp-sec {\n    gap: 12px;\n  }\n  .dshpp-page :is(.dshpp-card, section.dshpp-panel, .dshpp-hero) {\n    padding: 12px;\n  }\n  .dshpp-strip {\n    column-gap: 12px;\n  }\n  .dshpp-page :is(.dshpp-row, .dshpp-sub, .dshpp-hero-state) {\n    flex-wrap: wrap;\n  }\n  .dshpp-page :is(input, select, textarea) {\n    max-width: 100%;\n    min-width: 0;\n  }\n  .dshpp-page .dshpp-table {\n    table-layout: fixed;\n    overflow-wrap: anywhere;\n  }\n}\n\n/* The detail route owns scrolling; the sidebar owns its own viewport. */\n.dshpp-detail-settings .dshpp-page {\n  height: auto;\n  overflow: visible;\n  padding-inline: 0;\n}\n\n/* \u2500\u2500 \u72B6\u6001\u9875\u91CD\u6392\uFF081.7.18\uFF09\uFF1A\u5065\u5EB7\u5EA6 / \u8865\u4E01\u7EC4\u5F00\u5173 / \u8FC7\u6EE4 / \u5199\u5165\u6D41\u7A0B \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n\n.dshpp-scan {\n  border: 0;\n  background: transparent;\n  color: var(--dshpp-mute);\n  font: inherit;\n  font-size: 12px;\n  padding: 6px 2px;\n  cursor: pointer;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n  white-space: nowrap;\n}\n.dshpp-scan:hover {\n  color: var(--dshpp-fg);\n}\n.dshpp-scan:disabled {\n  cursor: default;\n  opacity: 0.55;\n}\n\n.dshpp-health {\n  border: 1px solid var(--dshpp-line);\n  border-radius: 12px;\n  padding: 14px 16px;\n  margin-top: 12px;\n  background: var(--dshpp-bg);\n  min-width: 0;\n}\n.dshpp-health-top {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.dshpp-health-big {\n  font-size: 26px;\n  font-weight: 660;\n  letter-spacing: -0.3px;\n  font-variant-numeric: tabular-nums;\n}\n.dshpp-health-big small {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--dshpp-mute);\n  letter-spacing: 0;\n}\n.dshpp-health-verdict {\n  font-size: 12.5px;\n  color: var(--dshpp-mute);\n  min-width: 0;\n}\n.dshpp-bar {\n  display: flex;\n  height: 7px;\n  border-radius: 99px;\n  overflow: hidden;\n  background: var(--dshpp-bg-2);\n  margin: 10px 0 12px;\n}\n.dshpp-bar i {\n  display: block;\n  height: 100%;\n}\n.dshpp-bar .is-ok {\n  background: var(--dshpp-ok);\n}\n.dshpp-bar .is-wait {\n  background: var(--dshpp-warn);\n}\n.dshpp-bar .is-off {\n  background: var(--dshpp-mute);\n  opacity: 0.45;\n}\n.dshpp-tiles {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 10px;\n}\n.dshpp-tile {\n  border: 1px solid var(--dshpp-line);\n  border-radius: 10px;\n  padding: 8px 11px;\n  background: var(--dshpp-bg-2);\n  min-width: 0;\n}\n.dshpp-tile.is-na {\n  border-style: dashed;\n}\n.dshpp-tile-k {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11.5px;\n  color: var(--dshpp-mute);\n  white-space: nowrap;\n}\n.dshpp-tile-v {\n  margin-top: 2px;\n  font-size: 18px;\n  font-weight: 640;\n  font-variant-numeric: tabular-nums;\n}\n.dshpp-tile.is-ok .dshpp-tile-v {\n  color: var(--dshpp-ok);\n}\n.dshpp-tile.is-wait .dshpp-tile-v {\n  color: var(--dshpp-warn);\n}\n.dshpp-tile.is-off .dshpp-tile-v,\n.dshpp-tile.is-na .dshpp-tile-v {\n  color: var(--dshpp-mute);\n}\n\n.dshpp-switches {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 12px;\n  margin-top: 12px;\n}\n.dshpp-sw {\n  border: 1px solid var(--dshpp-line);\n  border-radius: 12px;\n  padding: 12px 14px;\n  background: var(--dshpp-bg);\n  min-width: 0;\n}\n.dshpp-sw.is-on {\n  box-shadow: inset 3px 0 0 var(--dshpp-accent);\n}\n.dshpp-sw-h {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n.dshpp-sw-t {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-weight: 600;\n  min-width: 0;\n}\n.dshpp-sw-d {\n  margin: 6px 0 8px;\n  font-size: 12.5px;\n  line-height: 1.5;\n  color: var(--dshpp-mute);\n}\n.dshpp-sw-f {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.dshpp-chip {\n  border: 1px solid var(--dshpp-line);\n  border-radius: 99px;\n  padding: 2px 8px;\n  font-size: 11.5px;\n  color: var(--dshpp-mute);\n}\n.dshpp-chip.is-on {\n  color: var(--dshpp-accent);\n  border-color: currentColor;\n}\n.dshpp-track {\n  position: relative;\n  width: 42px;\n  height: 24px;\n  flex: none;\n  padding: 0;\n  border: 1px solid var(--dshpp-line);\n  border-radius: 99px;\n  background: var(--dshpp-bg-2);\n  cursor: pointer;\n}\n.dshpp-track.is-on {\n  background: var(--dshpp-accent);\n  border-color: var(--dshpp-accent);\n}\n.dshpp-track:disabled {\n  cursor: default;\n  opacity: 0.55;\n}\n.dshpp-knob {\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 18px;\n  height: 18px;\n  border-radius: 99px;\n  background: #fff;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);\n  transition: transform 0.15s ease;\n}\n.dshpp-track.is-on .dshpp-knob {\n  transform: translateX(18px);\n}\n.dshpp-sw-note {\n  margin: 6px 0 0;\n  font-size: 12.5px;\n  color: var(--dshpp-ok);\n}\n.dshpp-sw-note.is-bad {\n  color: var(--dshpp-bad);\n}\n.dshpp-sw-hint {\n  margin: 6px 2px 0;\n  font-size: 11.5px;\n  color: var(--dshpp-mute);\n}\n\n.dshpp-filter {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n  margin: 10px 0 8px;\n}\n.dshpp-fbtn {\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--dshpp-mute);\n  border-radius: 99px;\n  padding: 4px 10px;\n  min-height: 32px;\n  font: inherit;\n  font-size: 12.5px;\n  cursor: pointer;\n}\n.dshpp-fbtn:hover {\n  background: var(--dshpp-bg-2);\n}\n.dshpp-fbtn.is-cur {\n  color: var(--dshpp-accent);\n  border-color: currentColor;\n  background: color-mix(in srgb, var(--dshpp-accent) 10%, transparent);\n}\n.dshpp-fbtn-n {\n  margin-left: 5px;\n  opacity: 0.7;\n  font-variant-numeric: tabular-nums;\n}\n.dshpp-filter-hint {\n  margin-left: auto;\n  font-size: 11.5px;\n  color: var(--dshpp-mute);\n}\n\n.dshpp-caret {\n  width: 12px;\n  flex: none;\n  color: var(--dshpp-mute);\n  font-size: 10px;\n}\n.dshpp-group-chips {\n  margin-left: auto;\n  display: flex;\n  gap: 4px;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n}\n.dshpp-group-notes {\n  margin: 0;\n  padding: 0 12px 8px 30px;\n  font-size: 11.5px;\n  color: var(--dshpp-mute);\n}\n.dshpp-row-note {\n  display: block;\n  margin-top: 1px;\n  font-size: 11px;\n  color: var(--dshpp-mute);\n}\n\n.dshpp-flow {\n  border: 1px solid var(--dshpp-line);\n  border-radius: 12px;\n  padding: 13px 15px;\n  margin-top: 12px;\n  background: var(--dshpp-bg);\n}\n.dshpp-flow h4 {\n  margin: 0 0 10px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.dshpp-steps {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 12px;\n}\n.dshpp-step {\n  display: flex;\n  gap: 9px;\n  min-width: 0;\n}\n.dshpp-step-no {\n  width: 20px;\n  height: 20px;\n  flex: none;\n  border: 1px solid var(--dshpp-line);\n  border-radius: 99px;\n  display: grid;\n  place-items: center;\n  font-size: 11px;\n  color: var(--dshpp-mute);\n}\n.dshpp-step b {\n  display: block;\n  font-size: 12.5px;\n  font-weight: 600;\n}\n.dshpp-step span {\n  font-size: 11.5px;\n  color: var(--dshpp-mute);\n}\n.dshpp-flow-foot {\n  margin: 10px 0 0;\n  font-size: 11px;\n  color: var(--dshpp-mute);\n}\n\n/* \u7A84\u5C4F\uFF1A\u4E24\u5217 \u2192 \u5355\u5217\uFF0C\u56DB\u683C \u2192 2\xD72\uFF0C\u5F00\u5173\u52A0\u5927\u89E6\u6478\u76EE\u6807 */\n@container purge-page (max-width: 640px) {\n  .dshpp-health-big {\n    font-size: 22px;\n  }\n  .dshpp-tiles {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .dshpp-switches {\n    grid-template-columns: 1fr;\n  }\n  .dshpp-steps {\n    grid-template-columns: 1fr;\n  }\n  .dshpp-filter-hint {\n    display: none;\n  }\n  .dshpp-track {\n    width: 46px;\n    height: 26px;\n  }\n  .dshpp-knob {\n    width: 20px;\n    height: 20px;\n  }\n  .dshpp-track.is-on .dshpp-knob {\n    transform: translateX(20px);\n  }\n  .dshpp-group-notes {\n    padding-left: 12px;\n  }\n  /* \u7A84\u5C4F\uFF1A\u7EC4\u5934\u5141\u8BB8\u6362\u884C\uFF0C\u72B6\u6001\u80F6\u56CA\u72EC\u5360\u4E00\u884C\uFF0C\u5426\u5219\u53EA\u4F1A\u9732\u51FA\u7B2C\u4E00\u4E2A */\n  .dshpp-group-h {\n    flex-wrap: wrap;\n    row-gap: 4px;\n  }\n  .dshpp-group-chips {\n    flex: 1 0 100%;\n    margin-left: 0;\n    justify-content: flex-start;\n  }\n  .dshpp-group-h {\n    justify-content: flex-start;\n    column-gap: 8px;\n  }\n  .dshpp-group-h .dshpp-count {\n    margin-left: auto;\n  }\n  /* \u4E09\u5217\u8868\u683C\u5728 360px \u4F1A\u9876\u7834\u5BB9\u5668\uFF1A\u56FA\u5B9A\u5217\u5BBD + \u5141\u8BB8\u72B6\u6001\u8BCD\u6362\u884C */\n  .dshpp-page .dshpp-table {\n    width: 100%;\n    table-layout: fixed;\n  }\n  .dshpp-page .dshpp-table :is(th, td):first-child {\n    width: 44px;\n  }\n  .dshpp-page .dshpp-table :is(th, td):last-child {\n    width: 88px;\n  }\n  .dshpp-page .dshpp-table .dshpp-pill {\n    white-space: normal;\n    text-align: center;\n  }\n  .dshpp-sw-d,\n  .dshpp-sw-hint,\n  .dshpp-group-notes {\n    overflow-wrap: anywhere;\n  }\n}\n\n@container purge-page (max-width: 400px) {\n  .dshpp-tile-k {\n    white-space: normal;\n  }\n  .dshpp-fbtn {\n    padding: 4px 8px;\n    font-size: 12px;\n  }\n  .dshpp-sw {\n    padding: 11px 12px;\n  }\n  .dshpp-health {\n    padding: 12px;\n  }\n}\n\n/* \u8865\u4E01\u660E\u7EC6\u6539\u6210\u5E38\u663E\u533A\u5757\uFF08\u4E0D\u518D\u662F\u6298\u53E0\u58F3\uFF09 */\n.dshpp-patch-details {\n  display: block;\n}\n.dshpp-fold-t {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  margin: 18px 0 6px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.dshpp-fold-n {\n  color: var(--dshpp-mute);\n  font-weight: 500;\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n}\n\n/* \u2500\u2500 \u89C6\u89C9\u5BF9\u9F50\u6837\u7A3F\uFF081.7.18\uFF09\uFF1A\u6570\u5B57\u3001\u95F4\u8DDD\u3001\u5706\u89D2\u3001\u989C\u8272\u7EDF\u4E00\u5230\u540C\u4E00\u5957\u523B\u5EA6 \u2500\u2500\u2500\u2500\u2500\u2500\n   DSH \u81EA\u8EAB\u7684 brand \u8272\u662F\u5355\u8272\u9ED1\u767D\uFF0C\u6837\u7A3F\u7528\u7684\u662F\u54C1\u724C\u84DD/\u7EFF\uFF1B\u8FD9\u91CC\u53EA\u5728\u672C\u9875\u8303\u56F4\u5185\n   \u8986\u76D6\uFF0C\u907F\u514D\u5F71\u54CD\u9762\u677F\u5176\u5B83\u533A\u5757\u3002 */\n.dshpp-page {\n  --pg-accent: #2563eb;\n  --pg-ok: #15803d;\n  --pg-warn: #b45309;\n}\n\n/* \u6807\u9898\u884C\uFF1A\u9875\u9762\u540D + \u64CD\u4F5C\u7EC4 + \u626B\u63CF\u65F6\u95F4 */\n.dshpp-status-head {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 14px;\n  flex-wrap: wrap;\n  margin: 2px 0 16px;\n}\n.dshpp-status-title {\n  margin: 0;\n  font-size: 19px;\n  font-weight: 650;\n  letter-spacing: -0.2px;\n}\n.dshpp-status-ops {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.dshpp-status-note {\n  margin: -8px 0 12px;\n  font-size: 12.5px;\n  color: var(--dshpp-mute);\n}\n\n/* \u6309\u94AE\uFF1A\u6837\u7A3F\u7684 9px \u5706\u89D2 / 13px \u5B57 / \u4E3B\u6309\u94AE\u53CD\u8272 */\n.dshpp-page .dshpp-btn {\n  font-size: 13px;\n  padding: 7px 13px;\n  border-radius: 9px;\n  line-height: 1.2;\n}\n.dshpp-page .dshpp-btn.dshpp-btn-apply {\n  background: var(--dshpp-fg);\n  border-color: var(--dshpp-fg);\n  color: var(--dshpp-bg, #fff);\n  font-weight: 560;\n}\n.dshpp-page .dshpp-btn.dshpp-btn-apply:not(:disabled):hover {\n  opacity: 0.88;\n}\n\n/* \u5065\u5EB7\u5EA6\uFF1A\u4E3B\u6570\u5B57\u4E0E\u56DB\u683C */\n.dshpp-health {\n  padding: 18px 20px;\n  border-radius: 12px;\n}\n.dshpp-health-big {\n  font-size: 30px;\n  font-weight: 680;\n}\n.dshpp-health-big small {\n  font-size: 15px;\n}\n.dshpp-tile {\n  padding: 10px 12px;\n}\n.dshpp-tile-k {\n  font-size: 11.5px;\n}\n.dshpp-tile-v {\n  font-size: 19px;\n  font-weight: 640;\n}\n\n/* \u5F00\u5173\uFF1A\u54C1\u724C\u84DD\u800C\u4E0D\u662F\u5355\u8272\u9ED1 */\n.dshpp-sw {\n  padding: 15px 17px;\n  border-radius: 12px;\n}\n.dshpp-sw-t {\n  font-size: 14px;\n}\n.dshpp-sw-d {\n  font-size: 12.5px;\n}\n.dshpp-chip {\n  font-size: 11.5px;\n  padding: 2px 8px;\n}\n.dshpp-track.is-on {\n  background: var(--pg-accent);\n  border-color: var(--pg-accent);\n}\n\n/* \u8FC7\u6EE4\u6761\uFF1A\u9009\u4E2D\u6001\u7528\u6837\u7A3F\u7684\u84DD\u8272\u63CF\u8FB9 + \u6D45\u5E95 */\n.dshpp-fbtn {\n  font-size: 12.5px;\n}\n.dshpp-fbtn.is-cur {\n  color: var(--pg-accent);\n  border-color: var(--pg-accent);\n  background: color-mix(in srgb, var(--pg-accent) 10%, transparent);\n}\n\n/* \u660E\u7EC6\u8868\uFF1A13px \u6B63\u6587\u300111.5px \u72B6\u6001\u80F6\u56CA */\n.dshpp-page .dshpp-table {\n  font-size: 13px;\n}\n.dshpp-page .dshpp-table th {\n  font-size: 11.5px;\n  letter-spacing: 0.03em;\n  padding: 7px 15px;\n}\n.dshpp-page .dshpp-table td {\n  padding: 7px 15px;\n}\n.dshpp-page .dshpp-pill {\n  font-size: 11.5px;\n  padding: 2px 8px;\n}\n.dshpp-caret {\n  font-size: 10px;\n}\n.dshpp-group-notes {\n  font-size: 11.5px;\n}\n\n/* \u5199\u5165\u6D41\u7A0B */\n.dshpp-flow {\n  padding: 16px 18px;\n  border-radius: 12px;\n}\n.dshpp-flow h4 {\n  font-size: 13.5px;\n}\n.dshpp-step b {\n  font-size: 13px;\n}\n.dshpp-step span {\n  font-size: 12.5px;\n}\n\n/* \u7EF4\u62A4\u533A\u5934\u90E8\u7684\u7248\u672C\u53F7 */\n.dshpp-maint-head {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.dshpp-maint-head h3 {\n  margin: 0;\n}\n.dshpp-maint-ver {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  color: var(--dshpp-mute);\n}\n.dshpp-maint-ver b {\n  font-weight: 600;\n  color: var(--pg-ok);\n  border: 1px solid color-mix(in srgb, var(--pg-ok) 40%, transparent);\n  border-radius: 99px;\n  padding: 0 6px;\n  font-size: 11px;\n}\n\n/* \u660E\u7EC6\u8868\u7B2C\u4E8C\u884C\uFF1A\u82F1\u6587\u6807\u8BC6\u7B26\uFF08\u5BF9\u9F50\u6837\u7A3F\u7684\u4E24\u884C\u7ED3\u6784\uFF09 */\n.dshpp-row-en {\n  display: block;\n  margin-top: 1px;\n  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;\n  font-size: 11px;\n  color: var(--dshpp-mute);\n  letter-spacing: 0.01em;\n}\n\n.dshpp-scope-head,\n.dshpp-scope-toolbar,\n.dshpp-scope-actions {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  align-items: center;\n}\n.dshpp-scope-head {\n  justify-content: space-between;\n  margin-bottom: 18px;\n}\n.dshpp-scope-body {\n  min-width: 0;\n}\n.dshpp-scope-muted {\n  color: var(--dshpp-mute);\n  font-size: 13px;\n}\n.dshpp-scope-ok {\n  color: var(--dshpp-ok);\n  margin: 0 0 10px;\n}\n.dshpp-scope-info {\n  border-radius: 12px;\n  padding: 14px 16px;\n  border: 1px solid color-mix(in srgb, var(--dshpp-accent) 22%, transparent);\n  background: color-mix(in srgb, var(--dshpp-accent) 5%, transparent);\n  margin: 12px 0;\n}\n.dshpp-scope-info p {\n  margin: 4px 0;\n  font-size: 13px;\n  line-height: 1.65;\n}\n.dshpp-scope-info button {\n  margin-top: 6px;\n}\n.dshpp-scope-modes {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 3px;\n  background: var(--dshpp-bg-2);\n  padding: 4px;\n  border-radius: 12px;\n  border: 1px solid var(--dshpp-line);\n}\n.dshpp-scope-modes button {\n  border: 0;\n  border-radius: 8px;\n  background: none;\n  color: var(--dshpp-mute);\n  font: inherit;\n  padding: 8px 2px;\n  cursor: pointer;\n}\n.dshpp-scope-modes button:hover,\n.dshpp-scope-row:hover {\n  background: var(--dshpp-bg-2);\n}\n.dshpp-scope-modes button[aria-pressed="true"] {\n  font-weight: 600;\n  color: var(--dshpp-accent);\n  background: color-mix(in srgb, var(--dshpp-accent) 10%, transparent);\n}\n.dshpp-scope-toolbar {\n  margin: 22px 0 10px;\n}\n.dshpp-scope-toolbar input {\n  margin-left: auto;\n  color: inherit;\n  font: inherit;\n  padding: 7px 12px;\n  border-radius: 9px;\n  border: 1px solid var(--dshpp-line);\n  background: transparent;\n  min-width: 0;\n}\n.dshpp-scope-list {\n  border: 1px solid var(--dshpp-line);\n  border-radius: 12px;\n  overflow: hidden;\n}\n.dshpp-scope-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 13px 16px;\n  overflow-wrap: anywhere;\n}\nlabel.dshpp-scope-row {\n  cursor: pointer;\n}\n.dshpp-scope-row + .dshpp-scope-row {\n  border-top: 1px solid var(--dshpp-line);\n}\n.dshpp-scope-row input {\n  flex: none;\n  width: 17px;\n  height: 17px;\n  margin: 0;\n  accent-color: var(--dshpp-accent);\n}\n.dshpp-scope-row code {\n  display: block;\n  font-size: 12px;\n  color: var(--dshpp-mute);\n  margin-top: 2px;\n}\n.dshpp-scope-row .dshpp-chip {\n  margin-left: auto;\n  flex-shrink: 0;\n}\n.dshpp-scope-row.is-checked {\n  background: color-mix(in srgb, var(--dshpp-accent) 5%, transparent);\n}\n.dshpp-presets :focus-visible {\n  outline: 2px solid var(--dshpp-accent);\n  outline-offset: 1px;\n}\n@container purge-page (max-width: 520px) {\n  .dshpp-scope-toolbar input {\n    width: 100%;\n  }\n  .dshpp-scope-row {\n    padding: 12px;\n  }\n  .dshpp-scope-head {\n    gap: 14px;\n  }\n  .dshpp-scope-modes button {\n    font-size: 13px;\n  }\n}\n\n.dshpp-scope-dialog {\n  width: min(420px, calc(100vw - 32px));\n  max-height: calc(100dvh - 48px);\n  overflow: auto;\n  border-radius: 18px;\n  border: 1px solid var(--dshpp-line);\n  background: var(--dsw-alias-bg-layer-1, Canvas);\n  color: var(--dsw-alias-label-primary, CanvasText);\n  box-shadow: 0 16px 68px #0003;\n  padding: 24px;\n  margin: auto;\n  text-align: left;\n  font: inherit;\n}\n.dshpp-scope-dialog::backdrop {\n  background: rgb(0 0 0 / 36%);\n}\n.dshpp-scope-dialog h3 {\n  font-size: 18px;\n  margin: 0 0 12px;\n}\n.dshpp-scope-dialog p {\n  font-size: 14px;\n  line-height: 1.65;\n  margin: 8px 0;\n}\n.dshpp-scope-dialog .dshpp-scope-actions {\n  justify-content: flex-end;\n  margin-top: 20px;\n}\n';

// ../../lib/patch-state.mjs
function patchNotApplicable(patch, status) {
  return status === "na" || status === "off" || status === "disabled" || status === "not_needed" && patch?.id === 76 || status === "missing_file" && patch?.optional === true || status === "skipped" && patch?.settleWhenAbsent === true;
}
function patchStateCategory(patch, status) {
  if (patchNotApplicable(patch, status)) return "inactive";
  if (status === "applied" || status === "already") return "applied";
  if (status === "pending") return "pending";
  if (!status || ["unknown", "unreadable", "unlocated"].includes(status)) return "unknown";
  return "broken";
}
function summarizePatchRows(rows) {
  const out = {
    all: 0,
    total: 0,
    applied: 0,
    pending: 0,
    broken: 0,
    unknown: 0,
    not_applicable: 0,
    partial: 0,
    missing_file: 0,
    skipped: 0,
    na: 0,
    off: 0,
    disabled: 0,
    unmatched: 0,
    drifted: 0
  };
  for (const row of rows || []) {
    const status = row.status ?? row.st;
    const category = patchStateCategory(row, status);
    out.all++;
    if (["partial", "missing_file", "skipped", "na", "off", "disabled", "unmatched", "drifted"].includes(status))
      out[status]++;
    if (category === "inactive") out.not_applicable++;
    else {
      out.total++;
      out[category]++;
    }
  }
  return out;
}

// src/components/patch-status.js
function statusKind(st) {
  if (st === "applied" || st === "already") return "ok";
  if (st === "pending") return "wait";
  if (st === "unmatched") return "bad";
  if (st === "partial") return "bad";
  if (st === "drifted") return "bad";
  if (st === "disabled") return "muted";
  if (st === "na") return "ok";
  if (st === "missing_file" || st === "skipped" || st === "unlocated" || st === "off")
    return "miss";
  return "bad";
}
function statusLabel(st, t) {
  if (st === "applied" || st === "already") return t("status.applied");
  if (st === "off") return t("status.skipped");
  if (st === "pending") return t("status.pending");
  if (st === "unmatched") return t("status.unmatched");
  if (st === "partial") return t("status.partial");
  if (st === "drifted") return t("status.drifted");
  if (st === "disabled") return t("status.disabled");
  if (st === "skipped") return t("health.na");
  if (st === "missing_file") return t("file.missing_file");
  if (st === "unknown" || st === "unreadable") return t("file." + st);
  if (st === "unlocated") return t("status.unlocated");
  if (st === "na") return t("health.na");
  return st || t("unknown");
}
var LAYER_GROUP = {
  \u63D0\u793A\u8BCD: "prompt",
  \u4EE3\u7801: "code",
  \u5DE5\u5177: "tools",
  "0.1.5 \u517C\u5BB9": "compat",
  "0.2.0 \u517C\u5BB9": "dsh20"
};
var GROUP_ORDER = ["prompt", "code", "tools", "compat", "dsh20"];
var CONTEXT_PATCH_IDS = [18, 19];
var CONTEXT_SET = new Set(CONTEXT_PATCH_IDS);
function patchGroupOf(id) {
  const n = Number(id);
  if (CONTEXT_SET.has(n)) return "context";
  return "normal";
}
function patchEvidence(state) {
  const empty = { kind: "unknown", rows: [], groups: [] };
  if (!state?.ai_base || state.ok === false) return empty;
  const validId = (id) => (typeof id === "number" || typeof id === "string" && /^\d+$/.test(id)) && Number.isSafeInteger(Number(id)) && Number(id) >= 0;
  const status = (st) => typeof st === "string" && st ? st : "unknown";
  const rows = Array.isArray(state.patch_rows) ? state.patch_rows : [];
  const map = state.patch_status;
  const source = rows.length ? rows : map && typeof map === "object" && !Array.isArray(map) ? Object.entries(map).map(([id, st]) => ({
    id,
    status: st,
    name: state.patch_names?.[id]
  })) : [];
  if (source.length && source.every((p) => validId(p?.id)) && new Set(source.map((p) => Number(p.id))).size === source.length)
    return {
      kind: "detail",
      groups: [],
      rows: source.map((p) => ({
        id: Number(p.id),
        st: status(p.status),
        layer: p.layer || "",
        name: p.name || "",
        optional: p.optional === true,
        settleWhenAbsent: p.settleWhenAbsent === true
      }))
    };
  const groups = Array.isArray(state.patches) ? state.patches.filter(
    (p) => p && typeof p === "object" && !Array.isArray(p)
  ) : [];
  return groups.length ? { kind: "summary", rows: [], groups } : empty;
}
function isNaRow(row) {
  return row.st !== "disabled" && row.st !== "off" && patchNotApplicable(row, row.st);
}
function patchGroupCounts(rows) {
  const counts = summarizePatchRows(rows);
  return {
    applied: counts.applied,
    pending: counts.pending + counts.broken + counts.unknown,
    off: counts.disabled + counts.off,
    na: counts.not_applicable - counts.disabled - counts.off,
    total: counts.all,
    denom: counts.total
  };
}
function tallyPatches(rows) {
  const counts = summarizePatchRows(rows);
  return {
    applied: counts.applied,
    pending: counts.pending,
    unmatched: counts.unmatched,
    partial: counts.partial,
    drifted: counts.drifted,
    disabled: counts.disabled + counts.off,
    skipped: counts.skipped,
    unverified: counts.unknown + (rows || []).filter(
      (row) => row.st === "missing_file" && !patchNotApplicable(row, row.st)
    ).length,
    total: counts.all
  };
}
function Tile({ kind, label, value, title, text }) {
  return h(
    "div",
    { className: "dshpp-tile is-" + kind },
    h(
      "div",
      { className: "dshpp-tile-k" },
      label,
      h(HelpTip, { title, label }, text)
    ),
    h("div", { className: "dshpp-tile-v" }, String(value))
  );
}
function PatchHealth({ state }) {
  const t = useT();
  if (!state || !state.ai_base) return null;
  const evidence = patchEvidence(state);
  if (evidence.kind !== "detail")
    return h("p", { role: "status" }, t("evidence." + evidence.kind));
  const counts = patchGroupCounts(evidence.rows);
  const denom = Math.max(counts.denom, 1);
  const pct = (n) => n / denom * 100;
  const legacy = state.legacyPermissions;
  const verdict = legacy ? t("health.legacy." + legacy.status) : counts.pending ? t("health.verdict.pending", { n: counts.pending }) : t("health.verdict.ok");
  return h(
    "div",
    { className: "dshpp-health" },
    legacy && h("p", { role: "status" }, legacy.message),
    h(
      "div",
      { className: "dshpp-health-top" },
      h(
        "b",
        { className: "dshpp-health-big" },
        String(counts.applied),
        h("small", null, " / " + counts.denom + " " + t("health.denomUnit"))
      ),
      h("span", { className: "dshpp-health-verdict" }, verdict)
    ),
    h(
      "div",
      { className: "dshpp-bar", "aria-hidden": "true" },
      h("i", {
        className: "is-ok",
        style: { width: pct(counts.applied) + "%" }
      }),
      h("i", {
        className: "is-wait",
        style: { width: pct(counts.pending) + "%" }
      }),
      h("i", {
        className: "is-off",
        style: { width: pct(counts.off) + "%" }
      })
    ),
    h(
      "div",
      { className: "dshpp-tiles" },
      h(Tile, {
        kind: "ok",
        label: t("health.applied"),
        value: counts.applied,
        title: t("health.applied"),
        text: t("health.hint.applied")
      }),
      h(Tile, {
        kind: "wait",
        label: t("health.pending"),
        value: counts.pending,
        title: t("health.pending"),
        text: t("health.hint.pending")
      }),
      h(Tile, {
        kind: "off",
        label: t("health.off"),
        value: counts.off,
        title: t("health.off"),
        text: t("health.hint.off")
      }),
      h(Tile, {
        kind: "na",
        label: t("health.na"),
        value: counts.na,
        title: t("health.na"),
        text: t("health.hint.na")
      })
    )
  );
}
function Switch({ on, busy, label, desc, hintTitle, hint, chip, onToggle }) {
  const t = useT();
  return h(
    "div",
    { className: "dshpp-sw" + (on ? " is-on" : "") },
    h(
      "div",
      { className: "dshpp-sw-h" },
      h(
        "div",
        { className: "dshpp-sw-t" },
        label,
        h(HelpTip, { title: hintTitle, label }, hint)
      ),
      h(
        "button",
        {
          type: "button",
          className: "dshpp-track" + (on ? " is-on" : ""),
          role: "switch",
          "aria-checked": on ? "true" : "false",
          "aria-label": label,
          disabled: busy,
          onClick: onToggle
        },
        h("span", { className: "dshpp-knob" })
      )
    ),
    h("p", { className: "dshpp-sw-d" }, desc),
    h(
      "div",
      { className: "dshpp-sw-f" },
      h("span", { className: "dshpp-chip" + (on ? " is-on" : "") }, chip),
      busy ? h("span", { className: "dshpp-chip" }, t("sw.saving")) : null
    )
  );
}
function PatchGroupSwitches({ state, onSaved }) {
  const t = useT();
  const [flags, setFlags] = useState(null);
  const [busy, setBusy] = useState("");
  const [note, setNote] = useState(null);
  useEffect(() => {
    let alive = true;
    apiJson("/dsh-purge/boost").then((d) => {
      if (!alive) return;
      if (!d?.ok) throw Error(d?.error || "\u65E0\u6CD5\u8BFB\u53D6\u4E0A\u4E0B\u6587\u8BBE\u7F6E");
      setFlags({
        contextManagement: d.contextManagement === true
      });
    }).catch((error) => {
      if (alive) setNote({ kind: "error", text: error.message });
    });
    return () => {
      alive = false;
    };
  }, []);
  const { kind, rows } = patchEvidence(state);
  const ctxApplied = rows.filter(
    (r) => patchGroupOf(r.id) === "context" && r.st === "applied"
  ).length;
  const toggle = (key) => {
    if (!flags || busy) return;
    const next = !flags[key];
    setBusy(key);
    setNote(null);
    apiJson("/dsh-purge/boost", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ [key]: next })
    }).then((d) => {
      if (!d || !d.ok) throw new Error(d && d.error || "save failed");
      setFlags({
        contextManagement: d.contextManagement === true
      });
      setNote({ kind: "ok", text: t("sw.saved") });
      if (typeof onSaved === "function") onSaved();
    }).catch(
      (e) => setNote({ kind: "error", text: t("sw.fail", { error: String(e) }) })
    ).then(() => setBusy(""));
  };
  const ctxOn = flags ? flags.contextManagement : false;
  return h(
    "div",
    null,
    h(
      "div",
      { className: "dshpp-switches" },
      flags && h(Switch, {
        on: ctxOn,
        busy: busy === "contextManagement",
        label: t("sw.context"),
        desc: t("sw.context.desc"),
        hintTitle: t("sw.context"),
        hint: t("sw.context.hint"),
        chip: kind !== "detail" ? t("evidence." + kind) : ctxOn ? t("sw.chip.on", {
          n: CONTEXT_PATCH_IDS.length,
          written: ctxApplied,
          pending: CONTEXT_PATCH_IDS.length - ctxApplied
        }) : t("sw.chip.off", { n: CONTEXT_PATCH_IDS.length }),
        onToggle: () => toggle("contextManagement")
      })
    ),
    note ? h(
      "p",
      {
        className: "dshpp-sw-note" + (note.kind === "error" ? " is-bad" : ""),
        role: "status"
      },
      note.text
    ) : null,
    h("p", { className: "dshpp-sw-hint" }, t("sw.applyHint"))
  );
}
var FILTERS = ["all", "pending", "off", "na"];
function PatchGroups({ state }) {
  const t = useT();
  const [open, setOpen] = useState({ code: true });
  const [filter, setFilter] = useState("all");
  if (state?.ok === false)
    return h("p", { role: "status" }, t("groups.unreadable"));
  if (!state)
    return h("div", { className: "dshpp-skel", style: { height: 120 } });
  const located = !!state.ai_base;
  if (!located) return null;
  const { kind, rows: allRows, groups } = patchEvidence(state);
  if (kind === "unknown")
    return h("p", { role: "status" }, t("evidence.unknown"));
  if (kind === "summary")
    return h(
      "ul",
      { "aria-label": t("evidence.summary") },
      groups.map(
        (g, i) => h(
          "li",
          { key: i },
          [
            g.layer,
            g.name,
            Array.isArray(g.ids) ? g.ids.map((id) => "#" + id).join("\u3001") : g.id != null ? "#" + g.id : ""
          ].filter(Boolean).join(" \xB7 "),
          "\uFF1A",
          statusLabel(typeof g.status === "string" ? g.status : "unknown", t),
          Array.isArray(g.members) && h(
            "ul",
            null,
            g.members.filter((m) => m && typeof m.status === "string").map(
              (m, j) => h(
                "li",
                { key: j },
                "#" + m.id + "\uFF1A" + statusLabel(m.status, t)
              )
            )
          )
        )
      )
    );
  const counts = patchGroupCounts(allRows);
  const filterCount = {
    all: counts.total,
    pending: counts.pending,
    off: counts.off,
    na: counts.na
  };
  const kept = allRows.filter((row) => {
    if (filter === "pending")
      return ["pending", "unknown", "broken"].includes(
        patchStateCategory(row, row.st)
      );
    if (filter === "off") return row.st === "disabled" || row.st === "off";
    if (filter === "na") return isNaRow(row);
    return true;
  });
  const grouped = /* @__PURE__ */ new Map();
  for (const row of kept) {
    const key = LAYER_GROUP[row.layer] || "code";
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(row);
  }
  return h(
    "div",
    null,
    h(
      "div",
      { className: "dshpp-filter" },
      FILTERS.map(
        (f) => h(
          "button",
          {
            key: f,
            type: "button",
            className: "dshpp-fbtn" + (filter === f ? " is-cur" : ""),
            onClick: () => setFilter(f)
          },
          t("filter." + f),
          h("span", { className: "dshpp-fbtn-n" }, String(filterCount[f]))
        )
      ),
      h("span", { className: "dshpp-filter-hint" }, t("filter.hint"))
    ),
    GROUP_ORDER.filter((key) => grouped.has(key)).map((key) => {
      const rows = grouped.get(key).slice().sort((a, b) => a.id - b.id);
      const tally = tallyPatches(rows);
      const groupCounts = patchGroupCounts(rows);
      const notes = [];
      if (tally.pending)
        notes.push(t("metric.pendingShort", { n: tally.pending }));
      if (tally.unmatched)
        notes.push(t("metric.unmatchedShort", { n: tally.unmatched }));
      if (tally.partial)
        notes.push(t("metric.partialShort", { n: tally.partial }));
      if (tally.unverified)
        notes.push(t("metric.unverifiedShort", { n: tally.unverified }));
      if (tally.drifted)
        notes.push(t("metric.driftedShort", { n: tally.drifted }));
      if (tally.disabled)
        notes.push(t("metric.disabledShort", { n: tally.disabled }));
      const expanded = !!open[key];
      return h(
        "div",
        { key, className: "dshpp-group" },
        h(
          "button",
          {
            type: "button",
            className: "dshpp-group-h",
            "aria-expanded": expanded ? "true" : "false",
            onClick: () => setOpen((prev) => Object.assign({}, prev, { [key]: !prev[key] }))
          },
          h("span", { className: "dshpp-caret" }, expanded ? "\u25BE" : "\u25B8"),
          h("strong", null, t("group." + key)),
          h(
            "span",
            { className: "dshpp-count" },
            groupCounts.applied + " / " + (groupCounts.denom || 0)
          ),
          h(
            "span",
            { className: "dshpp-group-chips" },
            groupCounts.applied ? h(
              "span",
              { className: "dshpp-pill is-ok" },
              String(groupCounts.applied)
            ) : null,
            groupCounts.pending ? h(
              "span",
              { className: "dshpp-pill is-wait" },
              String(groupCounts.pending)
            ) : null,
            groupCounts.off ? h(
              "span",
              { className: "dshpp-pill is-muted" },
              String(groupCounts.off)
            ) : null,
            groupCounts.na ? h(
              "span",
              { className: "dshpp-pill is-miss" },
              String(groupCounts.na)
            ) : null
          )
        ),
        notes.length ? h("p", { className: "dshpp-group-notes" }, notes.join(" \xB7 ")) : null,
        expanded ? h(
          "table",
          { className: "dshpp-table" },
          h(
            "thead",
            null,
            h(
              "tr",
              null,
              h("th", null, "#"),
              h("th", null, t("table.patch")),
              h("th", null, t("table.status"))
            )
          ),
          h(
            "tbody",
            null,
            rows.map(
              (r) => h(
                "tr",
                { key: r.id },
                h("td", { className: "dshpp-id" }, "#" + r.id),
                h(
                  "td",
                  null,
                  (t("patch." + r.id) !== "patch." + r.id ? t("patch." + r.id) : r.name) || "patch." + r.id,
                  // 样稿是两行：中文名 + 英文标识符。英文只在有独立名字时补一行。
                  r.name && t("patch." + r.id) !== "patch." + r.id ? h("span", { className: "dshpp-row-en" }, r.name) : null,
                  // 已应用的行不再重复解释原因：60 行同样的字只会把表撑长。
                  r.st === "applied" || r.st === "already" ? null : h(
                    "span",
                    { className: "dshpp-row-note" },
                    r.st === "missing_file" && !isNaRow(r) ? t("file.missing_file") : r.id === 37 && r.st === "partial" ? t("hint.subagentPartial") : t("hint." + (r.st || "unknown"))
                  )
                ),
                h(
                  "td",
                  null,
                  r.st === "missing_file" && !isNaRow(r) ? h(Pill, {
                    value: "unmatched",
                    label: t("file.missing_file")
                  }) : h(Pill, { value: r.st }),
                  (r.id === 71 || !["applied", "already"].includes(r.st)) && (state.patch_files?.[r.id] || []).map(
                    (file) => h(
                      "div",
                      {
                        key: file.path,
                        className: "dshpp-row-note",
                        style: { overflowWrap: "anywhere" }
                      },
                      (["missing_file", "unreadable", "unknown"].includes(
                        file.status
                      ) ? t("file." + file.status) : statusLabel(file.status, t)) + " \xB7 " + file.path,
                      typeof file.error === "string" && h("div", null, file.error)
                    )
                  ),
                  r.st === "partial" ? h(
                    "span",
                    { className: "dshpp-sub" },
                    t("status.partialDetail", {
                      done: (state.patch_files?.[r.id] || []).filter(
                        (f) => f.status === "applied"
                      ).length,
                      total: (state.patch_files?.[r.id] || []).length
                    })
                  ) : null
                )
              )
            )
          )
        ) : null
      );
    }),
    !grouped.size ? h("p", { className: "dshpp-filter-hint" }, t("filter.empty")) : null
  );
}
function PatchApplySteps() {
  const t = useT();
  const step = (n, title, desc) => h(
    "div",
    { className: "dshpp-step" },
    h("span", { className: "dshpp-step-no" }, String(n)),
    h("div", null, h("b", null, title), h("span", null, desc))
  );
  return h(
    "div",
    { className: "dshpp-flow" },
    h("h4", null, t("steps.title")),
    h(
      "div",
      { className: "dshpp-steps" },
      step(1, t("steps.1.t"), t("steps.1.d")),
      step(2, t("steps.2.t"), t("steps.2.d")),
      step(3, t("steps.3.t"), t("steps.3.d"))
    ),
    h("p", { className: "dshpp-flow-foot" }, t("steps.foot"))
  );
}

// src/components/primitives.js
function formatSize(bytes) {
  if (typeof bytes !== "number" || !isFinite(bytes) || bytes < 0) return "0 B";
  if (bytes < 1024) return bytes + " B";
  const kb = bytes / 1024;
  return (kb >= 100 ? Math.round(kb) : kb.toFixed(1)) + " KB";
}
function noticeNode(notice) {
  if (!notice || notice.kind === "idle" || !notice.text) return null;
  return h(
    "span",
    {
      className: "dshpp-notice " + (notice.kind === "error" ? "is-bad" : "is-ok")
    },
    notice.text
  );
}
function Btn(props) {
  const { kind, tiny, children, className, type, ...rest } = props;
  const cls = [
    "dshpp-btn",
    kind ? "dshpp-btn-" + kind : "dshpp-btn-ghost",
    tiny ? "dshpp-btn-tiny" : "",
    className || ""
  ].filter(Boolean).join(" ");
  return h(
    "button",
    Object.assign({ type: type || "button", className: cls }, rest),
    children
  );
}
function Pill({ value, label }) {
  const t = useT();
  return h(
    "span",
    { className: "dshpp-pill is-" + statusKind(value) },
    label || statusLabel(value, t)
  );
}
function HelpTip({ title, children, label }) {
  const [open, setOpen] = useState(false);
  return h(
    "span",
    { className: "dshpp-help" },
    h(
      "button",
      {
        type: "button",
        className: "dshpp-help-btn",
        "aria-label": (label || title || "\u8BF4\u660E") + "\uFF08\u67E5\u770B\u8BF4\u660E\uFF09",
        "aria-expanded": open ? "true" : "false",
        onMouseEnter: () => setOpen(true),
        onMouseLeave: () => setOpen(false),
        onFocus: () => setOpen(true),
        onBlur: () => setOpen(false),
        onClick: (e) => {
          e.preventDefault();
          setOpen((v) => !v);
        }
      },
      "?"
    ),
    open ? h(
      "span",
      { className: "dshpp-tip", role: "tooltip" },
      title ? h("b", null, title) : null,
      children ? h("span", null, children) : null
    ) : null
  );
}

// src/components/preset-settings.js
var modes = [
  ["all", "\u5168\u90E8\u9884\u8BBE", "\u6240\u6709\u9884\u8BBE\u5747\u53EF\u4F7F\u7528 Purge\uFF0C\u5305\u62EC\u4EE5\u540E\u65B0\u5EFA\u7684\u9884\u8BBE\u3002"],
  [
    "allowlist",
    "\u767D\u540D\u5355",
    "\u53EA\u5BF9\u52FE\u9009\u7684\u9884\u8BBE\u751F\u6548\u3002\u65B0\u5EFA\u3001\u672A\u52FE\u9009\u548C\u65E0\u6CD5\u8BC6\u522B\u7684\u9884\u8BBE\u90FD\u4E0D\u542F\u7528\u3002"
  ],
  [
    "exclude",
    "\u6392\u9664\u6307\u5B9A",
    "\u52FE\u9009\u7684\u9884\u8BBE\u4E0D\u4F7F\u7528 Purge \u7684\u4F1A\u8BDD\u529F\u80FD\u3002\u65B0\u5EFA\u9884\u8BBE\u9ED8\u8BA4\u542F\u7528\uFF0C\u5171\u4EAB\u8865\u4E01\u4ECD\u5F71\u54CD\u6574\u4E2A\u5BBF\u4E3B\u3002"
  ]
];
var path = "/dsh-purge/presets";
function ScopeRestart({ result, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return h(
    "dialog",
    {
      ref,
      className: "dshpp-scope-dialog",
      "aria-labelledby": "dshpp-scope-dialog-title",
      onCancel: onClose
    },
    h("h3", { id: "dshpp-scope-dialog-title" }, "\u5DF2\u4FDD\u5B58\uFF0C\u8BF7\u91CD\u542F DSH"),
    h(
      "p",
      null,
      "\u5DF2\u8FD8\u539F " + result.restored + " \u4E2A\u5BBF\u4E3B\u6587\u4EF6\u3002\u767D\u540D\u5355\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u8FDB\u7A0B\u4ECD\u53EF\u80FD\u4F7F\u7528\u65E7\u8865\u4E01\u3002"
    ),
    h(
      "p",
      null,
      result.surface === "desktop" ? "\u8BF7\u4FDD\u5B58\u5DE5\u4F5C\uFF0C\u5B8C\u6574\u9000\u51FA DSH \u540E\u518D\u6253\u5F00\u3002macOS \u8BF7\u6309 \u2318Q\uFF0CWindows \u8BF7\u4ECE\u7CFB\u7EDF\u6258\u76D8\u9000\u51FA\u3002" : "\u8BF7\u4FDD\u5B58\u5DE5\u4F5C\uFF0C\u505C\u6B62\u5E76\u91CD\u542F\u5F53\u524D DSH \u670D\u52A1\u3002\u53EA\u5237\u65B0\u6D4F\u89C8\u5668\u4E0D\u4F1A\u91CD\u65B0\u52A0\u8F7D\u5BBF\u4E3B\u6587\u4EF6\u3002"
    ),
    h(
      "div",
      { className: "dshpp-scope-actions" },
      h(Btn, { kind: "primary", onClick: onClose }, "\u77E5\u9053\u4E86\uFF0C\u7A0D\u540E\u91CD\u542F")
    )
  );
}
function PresetSettings({ active, onStatus }) {
  const [saved, setSaved] = useState(null);
  const [draft, setDraft] = useState(null);
  const [restart, setRestart] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);
  const [query, setQuery] = useState("");
  const ticket = useRef(0);
  const mode = draft?.presetMode;
  const allow = mode === "allowlist";
  const key = allow ? "includePresets" : "excludePresets";
  const selected = draft?.[key] || [];
  const showList = allow || mode === "exclude";
  const dirty = !!saved && (mode !== saved.config.presetMode || showList && JSON.stringify(selected) !== JSON.stringify(saved.config[key]));
  const pending = useRef(false);
  pending.current = dirty || busy;
  async function sync(submit = false) {
    const id = ++ticket.current;
    setBusy(true);
    setNotice(null);
    try {
      const response = await apiJson(
        path,
        submit ? {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            base: saved.base,
            presetMode: mode,
            ...allow ? { applyScope: true } : {},
            ...showList ? { [key]: selected } : {}
          })
        } : void 0
      );
      if (id !== ticket.current) return;
      if (!response?.ok || !Array.isArray(response.presets) || !response.config || typeof response.base !== "string")
        throw Error(response?.error || "\u9884\u8BBE\u5217\u8868\u8FD4\u56DE\u5F02\u5E38");
      if (submit && (response.config.presetMode !== mode || showList && JSON.stringify(response.config[key]) !== JSON.stringify(selected)))
        throw Error("\u8FD4\u56DE\u7684\u8303\u56F4\u4E0E\u9009\u62E9\u4E0D\u4E00\u81F4\uFF0C\u8BF7\u5237\u65B0\u6838\u5BF9\u3002");
      const transition = response.transition;
      if (submit && allow && (!transition || !Number.isInteger(transition.restored) || transition.restored < 0))
        throw Error("\u5BBF\u4E3B\u672A\u786E\u8BA4\u6587\u4EF6\u72B6\u6001\uFF0C\u8BF7\u91CD\u542F DSH \u5E76\u91CD\u65B0\u6838\u5BF9\u3002");
      setSaved(response);
      setDraft(response.config);
      setQuery("");
      if (submit) {
        if (transition?.restored > 0) setRestart(transition);
        setNotice({
          text: response.restart_required ? "\u5DF2\u4FDD\u5B58\uFF0C\u7B49\u5F85\u91CD\u542F DSH" : "\u8303\u56F4\u5DF2\u4FDD\u5B58\uFF0C\u65E0\u9700\u91CD\u542F"
        });
        window.dispatchEvent(new Event("purge-preset-saved"));
      }
    } catch (e) {
      if (id === ticket.current)
        setNotice({
          error: true,
          text: (submit ? "\u4FDD\u5B58\u5931\u8D25 \xB7 " : "\u8BFB\u53D6\u5931\u8D25 \xB7 ") + e.message
        });
    } finally {
      if (id === ticket.current) setBusy(false);
    }
  }
  useEffect(() => {
    function reload() {
      if (active && !pending.current) sync();
    }
    reload();
    window.addEventListener("purge-preset-saved", reload);
    return () => window.removeEventListener("purge-preset-saved", reload);
  }, [active]);
  function refresh() {
    if (!dirty || window.confirm("\u5237\u65B0\u4F1A\u653E\u5F03\u672C\u9875\u5C1A\u672A\u4FDD\u5B58\u7684\u9009\u62E9\u3002\u7EE7\u7EED\u5237\u65B0\uFF1F"))
      sync();
  }
  function change(values) {
    setDraft({ ...draft, ...values });
    setNotice(null);
  }
  const roster = saved?.presets || [];
  const idOf = (row) => allow ? row.id : row.id.toLowerCase();
  const available = new Set(roster.map(idOf));
  const missing = (showList ? selected : []).filter((id) => !available.has(id)).map((id) => ({ id, name: id, broken: "\u5DF2\u4E0D\u5728 DSH \u5217\u8868\u4E2D" }));
  const matches = [...roster, ...missing].filter(
    (row) => [row.name, row.id].some(
      (v) => v.toLowerCase().includes(query.trim().toLowerCase())
    )
  );
  const chosen = modes.find(([value]) => value === mode);
  return h(
    "section",
    { className: "dshpp-panel dshpp-presets", "aria-label": "Agent \u9884\u8BBE" },
    h(
      "div",
      { className: "dshpp-scope-head" },
      h("h3", { className: "dshpp-status-title" }, "\u751F\u6548\u8303\u56F4"),
      h(
        "div",
        { className: "dshpp-scope-actions" },
        dirty && h("span", { className: "dshpp-scope-muted" }, "\u672A\u4FDD\u5B58"),
        h(Btn, { disabled: busy, onClick: refresh }, "\u5237\u65B0\u9884\u8BBE"),
        h(
          Btn,
          {
            kind: "primary",
            disabled: busy || !dirty && !allow,
            onClick: () => sync(true)
          },
          busy && saved ? "\u5904\u7406\u4E2D\u2026" : allow ? "\u4FDD\u5B58\u5E76\u751F\u6548" : "\u4FDD\u5B58\u8303\u56F4"
        )
      )
    ),
    restart && active && h(ScopeRestart, { result: restart, onClose: () => setRestart(null) }),
    notice && h(
      "div",
      {
        role: notice.error ? "alert" : "status",
        className: notice.error ? "dshpp-warn" : "dshpp-scope-ok"
      },
      notice.text
    ),
    !saved && busy && h("p", { role: "status" }, "\u6B63\u5728\u8BFB\u53D6 DSH \u7684 Agent \u9884\u8BBE\u2026"),
    saved && h(
      "div",
      { className: "dshpp-scope-body", "aria-busy": busy },
      h(
        "div",
        {
          role: "group",
          "aria-label": "\u9884\u8BBE\u6A21\u5F0F",
          className: "dshpp-scope-modes"
        },
        modes.map(
          ([value, label]) => h(
            "button",
            {
              key: value,
              type: "button",
              disabled: busy,
              "aria-pressed": mode === value,
              onClick: () => {
                change({ presetMode: value });
                setQuery("");
              }
            },
            label
          )
        )
      ),
      h(
        "p",
        { className: "dshpp-scope-muted" },
        chosen?.[2] || "\u914D\u7F6E\u5F02\u5E38\uFF0C\u6682\u4E0D\u542F\u7528\u4EFB\u4F55\u9884\u8BBE\u3002\u8BF7\u9009\u62E9\u6709\u6548\u6A21\u5F0F\u5E76\u4FDD\u5B58\u3002"
      ),
      saved.config.enabled === false && h(
        "p",
        { className: "dshpp-warn" },
        "\u63D0\u793A\u8BCD\u9875\u7684\u300C\u542F\u7528\u6CE8\u5165\u300D\u5DF2\u5173\u95ED\u3002\u4FDD\u5B58\u8303\u56F4\u4E0D\u4F1A\u6253\u5F00\u603B\u5F00\u5173\u3002"
      ),
      allow && h(
        "div",
        { className: "dshpp-scope-info" },
        h("strong", null, "\u6309\u9884\u8BBE\u542F\u7528\u4F1A\u8BDD\u529F\u80FD"),
        h(
          "p",
          null,
          "\u4FDD\u5B58\u4F1A\u4FDD\u7559\u5DF2\u6709\u684C\u9762\u5916\u58F3\u4FEE\u590D\uFF0C\u8FD8\u539F\u5176\u4ED6\u5DF2\u6838\u5B9E\u7684\u5171\u4EAB\u6539\u52A8\u3002\u5BA1\u6279\u3001\u6C99\u7BB1\u548C\u5171\u4EAB\u5DE5\u5177\u6CBF\u7528 DSH \u8BBE\u7F6E\u3002\u4F7F\u7528\u72EC\u5360\u63D0\u793A\u8BCD\u7684\u9884\u8BBE\uFF08complete\uFF09\u4ECD\u4F7F\u7528\u81EA\u5DF1\u7684\u63D0\u793A\u8BCD\u3002"
        ),
        h(
          "p",
          null,
          "\u672A\u52FE\u9009\u7684\u4F1A\u8BDD\u6309 DSH \u8BBE\u7F6E\u5904\u7406\u65E5\u5FD7\u4E0A\u4F20\u3002\u5386\u53F2\u6D88\u606F\u4F1A\u4FDD\u7559\uFF0C\u5207\u6362\u8303\u56F4\u540E\u5EFA\u8BAE\u65B0\u5EFA\u4F1A\u8BDD\u3002"
        ),
        saved.restart_required && h(
          "p",
          { role: "status" },
          "\u5B8C\u6574\u9000\u51FA\u5E76\u91CD\u5F00 DSH \u540E\uFF0C\u78C1\u76D8\u4E0A\u7684\u66F4\u6539\u624D\u4F1A\u751F\u6548\u3002"
        ),
        !dirty && h(Btn, { tiny: true, onClick: onStatus }, "\u67E5\u770B\u5BBF\u4E3B\u72B6\u6001")
      ),
      h(
        "div",
        { className: "dshpp-scope-toolbar" },
        h("strong", null, "Agent \u9884\u8BBE"),
        h(
          "span",
          { className: "dshpp-scope-muted" },
          showList ? (allow ? "\u5DF2\u9009 " : "\u5DF2\u6392\u9664 ") + roster.filter(
            (row) => selected.includes(idOf(row)) && !row.broken
          ).length + " / " + roster.length : "\u5171 " + roster.length + " \u4E2A"
        ),
        h("input", {
          type: "search",
          value: query,
          placeholder: "\u641C\u7D22\u540D\u79F0\u6216 ID",
          "aria-label": "\u641C\u7D22\u9884\u8BBE",
          onChange: (e) => setQuery(e.target.value)
        })
      ),
      h(
        "div",
        { className: "dshpp-scope-list" },
        matches.map((row) => {
          const id = idOf(row);
          const checked = selected.includes(id);
          return h(
            showList ? "label" : "div",
            {
              key: row.id,
              className: "dshpp-scope-row" + (showList && checked ? " is-checked" : "")
            },
            showList && h("input", {
              type: "checkbox",
              checked,
              disabled: busy || !!row.broken && !checked,
              "aria-label": row.name + " (" + row.id + ")",
              value: row.id,
              onChange: () => change({
                [key]: checked ? selected.filter((v) => v !== id) : [...selected, id]
              })
            }),
            h(
              "div",
              null,
              h("strong", null, row.name),
              row.name !== row.id && h("code", null, row.id),
              allow && row.completeObserved && h(
                "div",
                { className: "dshpp-scope-muted" },
                "\u672C\u6B21\u8FD0\u884C\u4E2D\u68C0\u6D4B\u5230\u72EC\u5360\u63D0\u793A\u8BCD\uFF0CDSH \u4EC5\u63D0\u4EA4\u4E86\u9884\u8BBE\u539F\u6587\u3002"
              )
            ),
            row.isDefault && h("span", { className: "dshpp-chip" }, "\u9ED8\u8BA4"),
            row.broken && h("span", { className: "dshpp-scope-muted" }, row.broken)
          );
        }),
        !matches.length && h(
          "p",
          { className: "dshpp-empty" },
          query ? "\u6CA1\u6709\u5339\u914D\u7684\u9884\u8BBE" : "DSH \u5C1A\u672A\u8FD4\u56DE\u4EFB\u4F55\u9884\u8BBE\u3002"
        )
      ),
      showList && !selected.length && h(
        "p",
        { className: "dshpp-scope-muted" },
        allow ? "\u5F53\u524D\u672A\u52FE\u9009\u4EFB\u4F55\u9884\u8BBE\uFF0C\u6240\u6709\u4F1A\u8BDD\u5747\u4E0D\u542F\u7528 Purge\u3002" : "\u5F53\u524D\u6CA1\u6709\u6392\u9664\u4EFB\u4F55\u9884\u8BBE\u3002"
      )
    )
  );
}

// src/components/inject-settings.js
var LAYERS = ["main", "boost", "protocol"];
function parseList(text) {
  return String(text || "").split(/[\n,，]/).map((s) => s.trim()).filter(Boolean);
}
function listText(list) {
  return Array.isArray(list) ? list.join(", ") : "";
}
function applyConfig(cfg, setters) {
  const sessions = listText(cfg.excludeSessions);
  setters.setEnabled(cfg.enabled !== false);
  setters.setSessionsText(sessions);
  setters.setLayered(!!cfg.layers);
  setters.setLayers(
    cfg.layers ? {
      main: cfg.layers.main !== false,
      boost: cfg.layers.boost !== false,
      protocol: cfg.layers.protocol !== false
    } : { main: true, boost: true, protocol: true }
  );
  setters.lastSavedSessions.current = sessions;
}
function InjectSettings() {
  const t = useT();
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState({ kind: "idle", text: "" });
  const [enabled, setEnabled] = useState(false);
  const [sessionsText, setSessionsText] = useState("");
  const [layers, setLayers] = useState({
    main: true,
    boost: true,
    protocol: true
  });
  const [layered, setLayered] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const lastSavedSessions = useRef("");
  const setters = {
    setEnabled,
    setSessionsText,
    setLayers,
    setLayered,
    lastSavedSessions
  };
  useEffect(() => {
    let active = true;
    setNotice({ kind: "idle", text: "" });
    apiJson("/dsh-purge/inject-config").then((d) => {
      if (!active) return;
      applyConfig(verifiedConfig(d), setters);
      setReady(true);
    }).catch((e) => {
      if (!active) return;
      setNotice({
        kind: "error",
        text: t("inject.readError", { error: e.message || String(e) })
      });
    });
    return () => {
      active = false;
    };
  }, [attempt]);
  function verifiedConfig(result) {
    if (result?.ok !== true || typeof result.config?.enabled !== "boolean")
      throw new Error(result?.error || t("inject.invalid"));
    return result.config;
  }
  async function save(patch) {
    setBusy(true);
    setNotice({ kind: "idle", text: "" });
    try {
      const d = await apiJson("/dsh-purge/inject-config", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(patch)
      });
      applyConfig(verifiedConfig(d), setters);
      setNotice({ kind: "ok", text: t("inject.saved") });
    } catch (e) {
      const msg = String(e && e.message ? e.message : e);
      const hint = /configEditor service unavailable/i.test(msg) ? " " + t("inject.noHost") : "";
      setReady(false);
      setNotice({ kind: "error", text: msg + hint });
    } finally {
      setBusy(false);
    }
  }
  if (!ready)
    return h(
      "section",
      { className: "dshpp-composer-settings" },
      h("h3", null, t("inject.title")),
      notice.kind === "error" ? h(
        "div",
        { role: "alert" },
        noticeNode(notice),
        h(
          "button",
          {
            type: "button",
            className: "dshpp-btn dshpp-btn-ghost",
            onClick: () => {
              setNotice({ kind: "idle", text: "" });
              setAttempt((n) => n + 1);
            }
          },
          t("inject.retry")
        )
      ) : h("p", { role: "status" }, t("inject.loading"))
    );
  const disabled = busy;
  return h(
    "section",
    { className: "dshpp-composer-settings" },
    h("h3", null, t("inject.title")),
    h("p", { style: { opacity: 0.8, margin: "0 0 10px" } }, t("inject.desc")),
    h(
      "label",
      { className: "dshpp-setting-row" },
      t("inject.enabled"),
      h("input", {
        type: "checkbox",
        role: "switch",
        checked: enabled,
        disabled,
        onChange: (e) => save({ enabled: e.target.checked })
      })
    ),
    notice.text ? noticeNode(notice) : null,
    !enabled ? h("p", { className: "dshpp-note" }, t("inject.off")) : null,
    h("h4", { style: { margin: "14px 0 6px" } }, t("inject.layers")),
    h(
      "p",
      { style: { opacity: 0.75, margin: "0 0 8px", fontSize: "0.9em" } },
      layered ? t("inject.layersHint") : t("inject.layersUnset")
    ),
    ...LAYERS.map(
      (layer) => h(
        "label",
        { className: "dshpp-setting-row", key: layer },
        t("inject.layer." + layer),
        h("input", {
          type: "checkbox",
          role: "switch",
          checked: layers[layer],
          disabled,
          onChange: (e) => save({ layers: { [layer]: e.target.checked } })
        })
      )
    ),
    h(
      "p",
      { className: "dshpp-hint" },
      "\u8981\u6309 Agent \u9009\u62E9\u751F\u6548\u8303\u56F4\uFF0C\u8BF7\u524D\u5F80\u300C\u9884\u8BBE\u300D\u9875\u3002"
    ),
    h("h4", { style: { margin: "14px 0 6px" } }, t("inject.sessions")),
    h(
      "p",
      { style: { opacity: 0.75, margin: "0 0 6px", fontSize: "0.9em" } },
      t("inject.sessionsHint")
    ),
    h("textarea", {
      className: "dshpp-textarea",
      rows: 2,
      value: sessionsText,
      disabled,
      placeholder: t("inject.sessionsPlaceholder"),
      onChange: (e) => setSessionsText(e.target.value),
      onBlur: () => {
        const next = parseList(sessionsText);
        if (listText(next) !== lastSavedSessions.current)
          save({ excludeSessions: next });
      }
    })
  );
}

// src/shared/apply-result.js
function incompleteApplyDetail(result, t) {
  const parts = Array.isArray(result.resume_errors) ? [...result.resume_errors] : [];
  if (result.failed > 0) {
    const ids = (Array.isArray(result.failed_items) ? result.failed_items : []).map((item) => item?.id).filter((id) => id != null).join(",");
    parts.push(
      t("restart.incomplete.patches", {
        failed: String(result.failed),
        ids: ids || "?"
      })
    );
  }
  const liangshen = result.cmd_flash?.liangshenDetails;
  if (liangshen?.ok === false && Array.isArray(liangshen.files)) {
    for (const row of liangshen.files) {
      if (row.error)
        parts.push(["\u6881\u795E\u63D0\u793A\u8BCD\u8FC7\u6EE4", row.file, row.error].join(" \xB7 "));
    }
  } else if (result.cmd_flash?.ok === false)
    parts.push(
      t("restart.incomplete.flash", {
        entry: String(result.cmd_flash.entry || "unknown")
      })
    );
  if (result.host_written === false) parts.push(t("restart.incomplete.host"));
  if (result.hook_restore_failed === true)
    parts.push(t("restart.incomplete.restore"));
  if (result.cli_repair?.ok === false && result.cli_repair.notApplicable !== true)
    parts.push(
      t("restart.incomplete.runtime"),
      ...runtimeRepairDetails(result.cli_repair)
    );
  return parts.length ? parts.join("\uFF1B") : t("restart.incomplete.unknown");
}
function restoreFailure(result, t) {
  if (result?.error) return result.error;
  const failures = Array.isArray(result?.failed) ? [...result.failed] : [];
  function inspect(value, path2) {
    if (typeof value === "string" && /^(?:error(?:_\w+)?|\w+_failed|external_bak_stale|kept_in_bin_bak)(?:$|:)/i.test(
      value
    ))
      failures.push(path2 + " \xB7 " + value);
    if (!value || typeof value !== "object") return;
    if (value.error || value.ok === false)
      failures.push(path2 + " \xB7 " + (value.error || "failed"));
    for (const [key, item] of Object.entries(value))
      inspect(item, path2 + "/" + key);
  }
  inspect(result?.shim, "shim");
  if (result?.ok !== true || result.complete === false || result.errors > 0 || failures.length)
    return t("revert.failed", {
      detail: failures.join("\n") || String(result?.errors || "?")
    });
  return "";
}

// src/components/advanced.js
function HooksDenySection({ onSaved }) {
  const t = useT();
  const [cfg, setCfg] = useState(null);
  const [notice, setNotice] = useState({ kind: "idle", text: "" });
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    apiJson("/dsh-purge/hooks-deny").then((d) => {
      if (d && d.ok) setCfg({ hooksDenyBypass: d.hooksDenyBypass !== false });
    }).catch(() => {
    });
  }, []);
  const save = (hooksDenyBypass) => {
    if (!cfg || busy) return;
    setCfg({ hooksDenyBypass });
    setBusy(true);
    apiJson("/dsh-purge/hooks-deny", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ hooksDenyBypass })
    }).then((d) => {
      if (d && d.ok) {
        setCfg({ hooksDenyBypass: d.hooksDenyBypass === true });
        setNotice({ kind: "ok", text: t("saved.hooksDeny") });
        if (typeof onSaved === "function") onSaved();
      } else {
        setNotice({
          kind: "error",
          text: t("err.save", { error: d && d.error || "" })
        });
      }
    }).catch(
      (e) => setNotice({ kind: "error", text: t("err.save", { error: e.message }) })
    ).finally(() => setBusy(false));
  };
  if (!cfg) return null;
  return h(
    "div",
    { className: "dshpp-cr", style: { marginTop: 12 } },
    h(
      "div",
      { className: "dshpp-sub" },
      h("h4", null, t("hooksDeny.title")),
      noticeNode(notice)
    ),
    h(
      "p",
      {
        className: "dshpp-hint",
        style: { margin: "0 0 4px", color: "var(--dshpp-mute)", fontSize: 12 }
      },
      t("hooksDeny.hint")
    ),
    h(
      "div",
      { className: "dshpp-cr-row" },
      h(
        "label",
        null,
        h("input", {
          type: "checkbox",
          checked: cfg.hooksDenyBypass === true,
          disabled: busy,
          onChange: (e) => save(e.target.checked)
        }),
        t("hooksDeny.bypass")
      )
    )
  );
}

// src/components/restart.js
var rd = __toESM(require("react-dom"), 1);
function RestartAsk(props) {
  const node = h(
    "div",
    {
      className: "dshpp-restart-mask",
      "data-theme": props.theme === "dusk" ? "dusk" : "white",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "dshpp-restart-title",
      onClick: (e) => {
        if (e.target === e.currentTarget && props.onLater) props.onLater();
      }
    },
    h(
      "div",
      { className: "dshpp-restart-card" },
      h("h4", { id: "dshpp-restart-title" }, props.t("restart.ask.title")),
      h("p", null, props.t("restart.ask.body")),
      h(
        "div",
        { className: "dshpp-modal-ops" },
        h(Btn, { onClick: props.onLater }, props.t("restart.notNow")),
        h(
          Btn,
          { kind: "primary", onClick: props.onRestart },
          props.t("restart.now")
        )
      )
    )
  );
  try {
    if (rd && typeof rd.createPortal === "function" && typeof document !== "undefined" && document.body) {
      return rd.createPortal(node, document.body);
    }
  } catch {
  }
  return node;
}
function reopenAfterRestart() {
  window.location.reload();
}
function waitForRestart(setNotice, setBusy, t) {
  const started = Date.now();
  let sawDown = false;
  const ping = () => {
    fetch(apiUrl("/dsh-purge/status"), {
      cache: "no-store",
      credentials: "same-origin"
    }).then((r) => r.ok ? r.json() : Promise.reject()).then((d) => {
      if (!sawDown) {
        retry();
        return;
      }
      if (d && d.ok && d.ready !== false) reopenAfterRestart();
      else retry();
    }).catch(() => {
      sawDown = true;
      retry();
    });
  };
  const retry = () => {
    if (Date.now() - started > 9e4) {
      setNotice({ kind: "error", text: t("restart.timeout") });
      setBusy(false);
      return;
    }
    setTimeout(ping, 500);
  };
  setTimeout(ping, 800);
}
var restartOnce = false;
function restartDsh(setNotice, setBusy, t, surface, refreshStatus) {
  if (restartOnce) return;
  const surf = surface || clientGuessSurface() || "desktop";
  const desktop = surf === "desktop" || clientGuessSurface() === "desktop";
  restartOnce = true;
  setBusy(true);
  setNotice({ kind: "ok", text: hostText(t, "restarting", surf) });
  const stop = (error) => {
    restartOnce = false;
    setNotice({
      kind: "error",
      text: error ? t("restart.fail", { error }) : t("restart.notStarted")
    });
    setBusy(false);
  };
  let sawDrop = false;
  const watch = setTimeout(() => {
    if (sawDrop) return;
    stop("");
  }, 25e3);
  fetch(apiUrl("/dsh-purge/restart"), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{}"
  }).then((r) => r.json()).then((d) => {
    if (!d.ok) throw new Error(d.error || "restart failed");
    if (d.manualQuit) {
      clearTimeout(watch);
      restartOnce = false;
      setBusy(false);
      setNotice({
        kind: "ok",
        text: d.note || t("restart.manualQuit"),
        source: "handoff"
      });
      refreshStatus?.();
      return;
    }
    const next = d && d.surface || surf;
    const full = next === "desktop" || d && d.fullApp || desktop;
    if (full && d.already) {
      setNotice({ kind: "ok", text: hostText(t, "restarting", next) });
      return;
    }
    if (full && d.restarting === false) {
      clearTimeout(watch);
      stop(d.error || "not started");
      return;
    }
    setNotice({ kind: "ok", text: hostText(t, "restarting", next) });
    if (full) return;
    clearTimeout(watch);
    restartOnce = false;
    waitForRestart(setNotice, setBusy, t);
  }).catch((e) => {
    const msg = String(e && e.message || e || "");
    const dropped = /failed to fetch|networkerror|load failed/i.test(msg) || e.name === "TypeError";
    if (dropped && desktop) {
      sawDrop = true;
      clearTimeout(watch);
      return;
    }
    clearTimeout(watch);
    stop(msg || "restart failed");
  });
}
function detectHostTheme() {
  try {
    if (typeof document !== "undefined") {
      const root = document.documentElement;
      if (document.body?.hasAttribute("data-ds-dark-theme") || root?.hasAttribute("data-ds-dark-theme"))
        return "dusk";
      const scheme = (root.style.colorScheme || getComputedStyle(root).colorScheme || getComputedStyle(root).getPropertyValue("color-scheme") || "").toLowerCase();
      if (scheme.includes("dark")) return "dusk";
      if (scheme.includes("light")) return "white";
    }
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
      return "dusk";
    }
  } catch {
  }
  return "white";
}

// src/shared/versions.js
function splitListedVersion(raw) {
  const text = String(raw || "").trim().replace(/^v/i, "");
  const cut = text.split("-");
  const core = String(cut[0] || "").split(".").map((n) => parseInt(n, 10) || 0);
  return {
    core: [core[0] || 0, core[1] || 0, core[2] || 0],
    pre: cut.slice(1).join("-")
  };
}
function listedVersionNewer(remote, local) {
  if (!remote || !local || String(remote) === String(local)) return false;
  const a = splitListedVersion(remote);
  const b = splitListedVersion(local);
  for (let i = 0; i < 3; i += 1) {
    if (a.core[i] !== b.core[i]) return a.core[i] > b.core[i];
  }
  if (a.pre && !b.pre) return false;
  if (!a.pre && b.pre) return true;
  return a.pre > b.pre;
}
function listedCeiling(versions, localVer) {
  let best = "";
  const rows = (versions || []).slice();
  const local = String(localVer || "").replace(/^v/i, "");
  if (local && !/(?:^|[-._])(beta|rc|pre|preview|test)(?:\d|$|[-._])/i.test(local)) {
    rows.push({ channel: "stable", version: local });
  }
  for (const item of rows) {
    if (!item || item.channel === "beta") continue;
    const ver = String(item.version || "").replace(/^v/i, "");
    if (!/^\d+\.\d+\.\d+/.test(ver) || /(?:^|[-._])(beta|rc|pre|preview|test)(?:\d|$|[-._])/i.test(ver))
      continue;
    if (!best || listedVersionNewer(ver, best)) best = ver;
  }
  return best;
}
function keepListedVersion(item, _ceiling) {
  const ver = String(item && (item.version || item.ref || item.id) || "");
  if (!item) return false;
  if (item.ref === "beta" || item.id === "beta") return true;
  if (item.channel === "beta") return false;
  if (/(?:^|[-._])(beta|rc|pre|preview|test)(?:\d|$|[-._])/i.test(ver))
    return false;
  return true;
}
function preferListed(list, localVer, pin) {
  const pinned = pin ? (list || []).find((item) => item.ref === pin) : null;
  if (pinned) return pinned;
  const ver = String(localVer || "").replace(/^v/i, "");
  const same = (list || []).filter(
    (item) => ver && String(item.version || "").replace(/^v/i, "") === ver
  );
  if (same.length) {
    return same.find((item) => item.current) || same.find((item) => item.latest) || same[0];
  }
  return (list || []).find((item) => item.current) || (list || []).find((item) => item.latest) || (list || [])[0] || null;
}
function versionChoiceLabel(item, tr) {
  const ver = String(item && item.version || "").replace(/^v/i, "");
  const base = ver ? "v" + ver : item && (item.label || item.ref) || "\u2014";
  if (item && item.current) return base + " \xB7 " + tr("update.current");
  if (item && item.latest) return base + " \xB7 " + tr("update.tip");
  return base;
}

// src/components/settings-form.js
var activeHandoffs = [
  "starting",
  "ready",
  "waiting_for_quit",
  "waiting_for_unlock",
  "moving"
];
var stoppedHandoffs = ["expired", "failed", "helper_stopped", "unreadable"];
function PurgifySection({
  page = "status",
  active = true,
  community = false,
  onStatus
} = {}) {
  const t = useT();
  const tRef = useRef(t);
  tRef.current = t;
  const [state, setState] = useState(null);
  const [scannedAt, setScannedAt] = useState(null);
  useEffect(() => {
    if (onStatus) onStatus(state);
  }, [state, onStatus]);
  const [override, setOverride] = useState("");
  const [defaultOverride, setDefaultOverride] = useState("");
  const [overrideLoaded, setOverrideLoaded] = useState(false);
  const promptPending = useRef(false);
  const [repair, setRepair] = useState(null);
  const [confirmRepair, setConfirmRepair] = useState(false);
  const [pendingAction, setPatchBusy] = useState(false);
  const patchBusy = !!pendingAction;
  const [updateBusy, setUpdateBusy] = useState(false);
  const [canApplyUpdate, setCanApplyUpdate] = useState(false);
  const [updateJob, setUpdateJob] = useState(null);
  const [askRestart, setAskRestart] = useState(false);
  const suppressRestartAsk = useRef(false);
  const [askUninstall, setAskUninstall] = useState(false);
  const [uninstallBusy, setUninstallBusy] = useState(false);
  const [notice, setNotice] = useState({ kind: "idle", text: "" });
  const [updateNotice, setUpdateNotice] = useState({ kind: "idle", text: "" });
  const [updateInfo, setUpdateInfo] = useState(null);
  const [channel, setChannel] = useState("stable");
  const [pick, setPick] = useState({ stable: "", beta: "" });
  const actionTicket = useRef(0);
  const overrideRef = useRef("");
  const defaultOverrideRef = useRef("");
  const promptSeededRef = useRef(false);
  const promptAreaRef = useRef(null);
  overrideRef.current = override;
  defaultOverrideRef.current = defaultOverride;
  const readPromptBox = () => {
    const node = promptAreaRef.current;
    const live = node && typeof node.value === "string" ? node.value : overrideRef.current;
    overrideRef.current = live || "";
    return overrideRef.current;
  };
  const syncPicks = (d) => {
    const versions2 = d && d.versions || [];
    const ceiling = listedCeiling(versions2, d && d.localVersion);
    const next = { stable: "", beta: "" };
    for (const id of ["stable", "beta"]) {
      const list = versions2.filter(
        (item) => item.channel === id && keepListedVersion(item, ceiling)
      );
      const hit = preferListed(list, d && d.localVersion, d && d.pin);
      next[id] = hit && hit.ref || "";
    }
    setPick(next);
  };
  const updateErrorText = (tr, e) => {
    const msg = String(e && e.message || e || "");
    if (msg === "timeout" || /aborted|abort|超时/i.test(msg))
      return tr("update.timeout");
    if (/\b404\b/.test(msg) || /non-json/.test(msg))
      return tr("update.needRestart");
    return tr("update.fail", { error: msg });
  };
  const applyUpdateInfo = useCallback((d, tr, kind) => {
    if (d.channel) setChannel(d.channel);
    setUpdateInfo((prev) => {
      const versions2 = d.versions && d.versions.length ? d.versions : prev && prev.versions || [];
      return Object.assign({}, prev || {}, d, { versions: versions2 });
    });
    if (d.versions && d.versions.length) syncPicks(d);
    if (kind === "check") setCanApplyUpdate(Boolean(d.hasUpdate) && !d.error);
    else if (kind === "done" || kind === "switched" || kind === "channel")
      setCanApplyUpdate(false);
    const version = d.localVersion || d.localSha || "\u2014";
    const remote = d.remoteVersion || d.remoteSha || "\u2014";
    let text = tr("update.latest", { version });
    if (d.hasUpdate) text = tr("update.available", { remote, local: version });
    if (d.pinned && d.hasUpdate)
      text = tr("update.pinned", { version, remote });
    if (kind === "switched" || kind === "channel")
      text = tr("update.switched", {
        version: d.localVersion || d.remoteVersion || "\u2014"
      });
    if (kind === "done")
      text = tr("update.done", {
        version: d.localVersion || d.remoteVersion || "\u2014"
      });
    if (d.error) text = d.error;
    setUpdateNotice({ kind: d.ok === false || d.error ? "error" : "ok", text });
  }, []);
  const checkUpdate = useCallback(
    (id) => {
      setUpdateBusy(true);
      setUpdateJob({ id: id || "", kind: "check" });
      const tr = tRef.current;
      setUpdateNotice({ kind: "ok", text: tr("update.checking") });
      apiJson("/dsh-purge/update").then((d) => {
        if (!d || !d.ok && !d.channel)
          throw new Error(d && d.error || "check failed");
        applyUpdateInfo(d, tr, "check");
      }).catch(
        (e) => setUpdateNotice({ kind: "error", text: updateErrorText(tr, e) })
      ).finally(() => {
        setUpdateBusy(false);
        setUpdateJob(null);
      });
    },
    [applyUpdateInfo]
  );
  const postUpdate = useCallback(
    (body, kind, id) => {
      setUpdateBusy(true);
      setUpdateJob({ id: id || "", kind });
      const tr = tRef.current;
      setUpdateNotice({
        kind: "ok",
        text: kind === "switched" || kind === "channel" ? tr("update.switching") : tr("update.applying")
      });
      return apiJson("/dsh-purge/update", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body || {})
      }).then((d) => {
        if (!d || d.ok === false && d.error)
          throw new Error(d && d.error || "update failed");
        applyUpdateInfo(d, tr, kind);
        if (d.needsFullQuit) {
          suppressRestartAsk.current = false;
          setAskRestart(true);
          setUpdateNotice({ kind: "ok", text: tr("restart.official.body") });
          return d;
        }
        if (d.restartAfter) {
          setUpdateNotice({ kind: "ok", text: tr("update.restarting") });
          return d;
        }
        if (d.applied && d.reloadClient !== false) {
          setUpdateNotice({ kind: "ok", text: tr("update.reloading") });
          setTimeout(() => {
            try {
              window.location.reload();
            } catch {
            }
          }, 280);
        } else if (d.needRestart) {
          setAskRestart(true);
        }
        return d;
      }).catch((e) => {
        setUpdateNotice({ kind: "error", text: updateErrorText(tr, e) });
        throw e;
      }).finally(() => {
        setUpdateBusy(false);
        setUpdateJob(null);
      });
    },
    [applyUpdateInfo]
  );
  const doUpdate = useCallback(
    (id) => {
      const lane = id === "beta" ? "beta" : "stable";
      postUpdate(
        {
          op: "apply",
          ref: lane === "beta" ? "beta" : "master",
          channel: lane
        },
        "done",
        id
      ).catch(() => {
      });
    },
    [postUpdate]
  );
  const changeChannel = useCallback(
    (next) => {
      if (!next) return;
      const tr = tRef.current;
      if (!window.confirm(
        tr("update.confirmChannel", { version: tr("channel." + next) })
      ))
        return;
      const prevChannel = channel;
      const prevInfo = updateInfo;
      setChannel(next);
      setUpdateInfo((cur) => Object.assign({}, cur || {}, { channel: next }));
      postUpdate({ op: "channel", channel: next }, "channel", next).catch(
        () => {
          setChannel(prevChannel);
          setUpdateInfo(prevInfo);
        }
      );
    },
    [channel, postUpdate, updateInfo]
  );
  const switchSelected = useCallback(
    (id) => {
      const tr = tRef.current;
      const ref = pick[id];
      const versions2 = (updateInfo && updateInfo.versions || []).filter(
        (item) => item.channel === id
      );
      const hit = versions2.find((item) => item.ref === ref);
      const label = hit && (hit.label || hit.version) || ref;
      if (!ref) return;
      if (!window.confirm(tr("update.confirmSwitch", { version: label })))
        return;
      const prevChannel = channel;
      const prevInfo = updateInfo;
      if (hit && hit.channel) {
        setChannel(hit.channel);
        setUpdateInfo(
          (cur) => Object.assign({}, cur || {}, { channel: hit.channel })
        );
      }
      postUpdate({ op: "switch", ref }, "switched", id).catch(() => {
        setChannel(prevChannel);
        setUpdateInfo(prevInfo);
      });
    },
    [channel, pick, postUpdate, updateInfo]
  );
  const generation = useRef(0);
  const refreshStatus = useCallback((poll = false) => {
    const ticket = ++generation.current;
    const tr = tRef.current;
    const request = apiJson("/dsh-purge/status").then((d) => {
      if (ticket !== generation.current) return;
      if (d && d.ok) {
        setState(d);
        setRepair(d.runtime_repair || null);
        if (poll !== true) setConfirmRepair(false);
        try {
          setScannedAt(
            (/* @__PURE__ */ new Date()).toLocaleTimeString("zh-CN", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: false
            })
          );
        } catch {
        }
        setNotice(
          (previous) => previous?.source === "status" || previous?.source === "handoff" ? { kind: "idle", text: "" } : previous
        );
        if (d.channel) setChannel(d.channel);
        if (d.update && d.update.ok && !d.update.error)
          setUpdateInfo(d.update);
        const nextPhase = d.asar_handoff?.phase;
        if (activeHandoffs.includes(nextPhase) || stoppedHandoffs.includes(nextPhase)) {
          setAskRestart(false);
        } else if (d.boot_full_quit && !d.paused && !d.runtime_only && !d.resume_restart_required && !suppressRestartAsk.current)
          setAskRestart(true);
      } else {
        setState(unavailableStatus(d?.error || "bad response"));
        setNotice({
          kind: "error",
          source: "status",
          text: tr("err.status", { error: d && d.error || "bad response" })
        });
      }
    }).catch((e) => {
      if (ticket !== generation.current) return;
      setState(unavailableStatus(e));
      setNotice({
        kind: "error",
        source: "status",
        text: tr("err.status", { error: e.message })
      });
    });
    if (poll === true) return request;
  }, []);
  useEffect(() => {
    if (active) refreshStatus();
    if (active && page === "status")
      globalThis.window?.addEventListener?.(
        "purge-preset-saved",
        refreshStatus
      );
    return () => {
      globalThis.window?.removeEventListener?.(
        "purge-preset-saved",
        refreshStatus
      );
      generation.current++;
    };
  }, [active, refreshStatus, page]);
  const repairBusy = !!repair?.running;
  useEffect(() => {
    if (!repairBusy || !active) return;
    let stopped = false;
    let timer;
    const poll = async () => {
      try {
        const { job } = await apiJson("/dsh-purge/runtime-repair");
        if (stopped) return;
        setRepair(job);
        if (!job?.running) refreshStatus();
        else timer = setTimeout(poll, 1500);
      } catch (error) {
        if (!stopped) {
          setRepair({ error: error.message });
          refreshStatus();
        }
      }
    };
    timer = setTimeout(poll, 1500);
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [active, repairBusy, refreshStatus]);
  const beginRepair = async () => {
    setConfirmRepair(false);
    setNotice({ kind: "idle", text: "" });
    generation.current++;
    setPatchBusy(true);
    try {
      const data = await apiJson("/dsh-purge/runtime-repair", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-purge-repair": "confirm"
        },
        body: JSON.stringify({ version: state.runtime_issue.version })
      });
      setRepair(data.job);
    } catch (error) {
      setNotice({ kind: "error", text: error.message });
      refreshStatus();
    } finally {
      setPatchBusy(false);
    }
  };
  const phase = state?.asar_handoff?.phase;
  useEffect(() => {
    if (page !== "status" || !active || patchBusy || repairBusy) return;
    const stopped = stoppedHandoffs.includes(phase);
    if (!stopped && !activeHandoffs.includes(phase)) return;
    let polling = false;
    const timer = setInterval(
      async () => {
        if (polling || globalThis.document?.hidden) return;
        polling = true;
        try {
          await refreshStatus(true);
        } finally {
          polling = false;
        }
      },
      stopped ? 15e3 : 2e3
    );
    return () => clearInterval(timer);
  }, [page, active, phase, patchBusy, repairBusy, refreshStatus]);
  const settingsRequested = useRef(false);
  const readSettings = !community || page !== "status" || state?.ok === true && !state.paused && !state.resume_restart_required;
  useEffect(() => {
    if (!readSettings || settingsRequested.current) return;
    settingsRequested.current = true;
    const tr = tRef.current;
    apiJson("/dsh-purge/update").then((d) => {
      if (!d) return;
      if (d.channel) setChannel(d.channel);
      setUpdateInfo(d);
      syncPicks(d);
    }).catch(() => {
    });
    apiJson("/dsh-purge/override").then((d) => {
      if (d && d.ok) {
        const packed = typeof d.defaultContent === "string" ? d.defaultContent : "";
        const shown = typeof d.content === "string" ? d.content : packed;
        if (packed) setDefaultOverride(packed);
        if (!promptSeededRef.current) {
          promptSeededRef.current = true;
          setOverride(shown || packed);
        }
        setOverrideLoaded(true);
      } else
        setNotice({
          kind: "error",
          text: tr("err.override", { error: d && d.error || "" })
        });
    }).catch(
      (e) => setNotice({
        kind: "error",
        text: tr("err.override", { error: e.message })
      })
    );
  }, [readSettings]);
  const rejectNeedPrompt = useCallback((tr) => {
    setAskRestart(false);
    setNotice({ kind: "error", text: tr("need.prompt") });
    setTimeout(() => window.alert(tr("need.prompt")), 0);
  }, []);
  const doAction = useCallback(
    (action, actionKey) => {
      const tr = tRef.current;
      const label = tr(actionKey);
      const ticket = ++actionTicket.current;
      const run = () => {
        setPatchBusy(action);
        setAskRestart(false);
        setNotice({ kind: "idle", text: "" });
        const resume = action === "apply" && state?.paused;
        const applyContent = action === "apply" && !resume ? readPromptBox() : "";
        generation.current++;
        apiJson("/dsh-purge/" + action, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(
            resume ? { resume: true } : action === "apply" ? { content: applyContent } : {}
          )
        }).then((d) => {
          if (ticket !== actionTicket.current) return;
          if (!resume && responseNeedsPrompt(d)) {
            rejectNeedPrompt(tr);
            return;
          }
          if (action !== "apply") {
            const failure = restoreFailure(d, tr);
            if (failure) throw Error(failure);
            setNotice({
              kind: "ok",
              text: tr(
                action === "pause" ? "pause.requested" : "revert.done"
              ),
              source: action
            });
            refreshStatus();
            return;
          }
          if (!d.ok) {
            if (resume) refreshStatus();
            setNotice({
              kind: "error",
              text: tr("err.action", {
                action: label,
                error: [
                  d.error || "",
                  ...runtimeRepairDetails(d.cli_repair)
                ].join("\n")
              })
            });
            return;
          }
          if (action === "apply") {
            if (typeof d.defaultContent === "string")
              setDefaultOverride(d.defaultContent);
            if (typeof d.override_content === "string") {
              setOverride(d.override_content);
              setOverrideLoaded(true);
            }
          }
          if (action === "apply" && d.complete === false) {
            setNotice({
              kind: "error",
              text: tr("restart.incomplete", {
                detail: incompleteApplyDetail(d, tr)
              })
            });
            refreshStatus();
            if (!d.manualQuit && (d.restarting || d.needs_full_quit)) {
              suppressRestartAsk.current = false;
              setAskRestart(true);
            }
            return;
          }
          if (d.resumed && !d.manualQuit) {
            setNotice({
              kind: "ok",
              text: tr("pause.resume"),
              source: "resume"
            });
            refreshStatus();
            return;
          }
          if (action === "apply") {
            if (d.manualQuit) {
              setNotice({
                kind: "ok",
                source: "handoff",
                text: "\u5DF2\u5199\u5165\u78C1\u76D8\u3002\u6B63\u5728\u6838\u5BF9\u6362\u5305\u72B6\u6001\uFF0C\u8BF7\u5148\u4E0D\u8981\u9000\u51FA\u3002"
              });
              setAskRestart(false);
              refreshStatus();
              return;
            }
            setNotice({ kind: "ok", text: tr("ok.done") });
            refreshStatus();
            if (d.restarting || d.needs_full_quit) {
              suppressRestartAsk.current = false;
              setAskRestart(true);
            } else {
              setAskRestart(false);
            }
            return;
          }
        }).catch((e) => {
          if (ticket !== actionTicket.current) return;
          if (e.needPrompt) return rejectNeedPrompt(tr);
          if (e.status === 409 || resume || action !== "apply")
            refreshStatus();
          const timedOut = [408, 504].includes(e.status) || /\btime(?:d)?\s*out\b/i.test(e.message);
          const text = e.hostBusy ? tr("action.busy") : timedOut ? tr("action.timeout", { action: label, error: e.message }) : tr("err.action", { action: label, error: e.message });
          setNotice({ kind: "error", text });
        }).finally(() => {
          if (ticket === actionTicket.current) setPatchBusy(false);
        });
      };
      run();
    },
    [refreshStatus, rejectNeedPrompt, state]
  );
  const saveOverride = useCallback(async () => {
    if (promptPending.current) return;
    promptPending.current = true;
    const ticket = ++actionTicket.current;
    const content = readPromptBox();
    setPatchBusy(true);
    setNotice({ kind: "idle", text: "" });
    try {
      if (await bothInjectEmpty(content, defaultOverrideRef.current)) {
        rejectNeedPrompt(t);
        return;
      }
      const d = await apiJson("/dsh-purge/override", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ content })
      });
      if (ticket !== actionTicket.current) return;
      if (responseNeedsPrompt(d)) {
        rejectNeedPrompt(t);
        return;
      }
      if (!d || !d.ok) throw new Error(d && d.error || "\u4FDD\u5B58\u5931\u8D25");
      const unchanged = readPromptBox() === content;
      if (unchanged && typeof d.content === "string") {
        overrideRef.current = d.content;
        setOverride(d.content);
      }
      setNotice({
        kind: "ok",
        text: unchanged ? t("saved.override") : "\u5DF2\u4FDD\u5B58\u63D0\u4EA4\u7684\u7248\u672C\uFF1B\u5F53\u524D\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58\u3002"
      });
    } catch (e) {
      if (ticket === actionTicket.current)
        setNotice({ kind: "error", text: t("err.save", { error: e.message }) });
    } finally {
      promptPending.current = false;
      if (ticket === actionTicket.current) setPatchBusy(false);
    }
  }, [t, rejectNeedPrompt]);
  const restoreOverride = useCallback(() => {
    if (!defaultOverride) return;
    const tr = t;
    const ticket = ++actionTicket.current;
    overrideRef.current = defaultOverride;
    setOverride(defaultOverride);
    setPatchBusy(true);
    setNotice({ kind: "idle", text: "" });
    apiJson("/dsh-purge/override", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ content: defaultOverride })
    }).then((d) => {
      if (ticket !== actionTicket.current) return;
      if (!d || !d.ok) {
        setNotice({
          kind: "error",
          text: tr("err.save", { error: d && d.error || "" })
        });
        return;
      }
      const unchanged = readPromptBox() === defaultOverride;
      if (typeof d.content === "string" && unchanged) {
        overrideRef.current = d.content;
        setOverride(d.content);
      }
      setNotice({
        kind: "ok",
        text: unchanged ? tr("saved.restoreInject") : "\u5DF2\u6062\u590D\u9ED8\u8BA4\u503C\uFF1B\u5F53\u524D\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58\u3002"
      });
    }).catch((e) => {
      if (ticket !== actionTicket.current) return;
      setNotice({
        kind: "error",
        text: tr("err.save", { error: e.message })
      });
    }).finally(() => {
      if (ticket === actionTicket.current) setPatchBusy(false);
    });
  }, [defaultOverride, t]);
  const waitHostAfterUninstall = useCallback((tr) => {
    const started = Date.now();
    const ping = () => {
      fetch(apiUrl("/"), { cache: "no-store", credentials: "same-origin" }).then((r) => {
        if (r.ok) {
          try {
            window.localStorage.removeItem("dshpp-theme");
            window.localStorage.removeItem("dshpp-theme-mode");
          } catch {
          }
          window.location.reload();
          return;
        }
        retry();
      }).catch(retry);
    };
    const retry = () => {
      if (Date.now() - started > 9e4) {
        setNotice({ kind: "error", text: tr("restart.timeout") });
        setUninstallBusy(false);
        return;
      }
      setTimeout(ping, 500);
    };
    setTimeout(ping, 800);
  }, []);
  const doUninstall = useCallback(() => {
    setUninstallBusy(true);
    setAskUninstall(false);
    setAskRestart(false);
    const tr = tRef.current;
    setNotice({ kind: "ok", text: tr("uninstall.applying") });
    apiJson("/dsh-purge/uninstall", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{}"
    }).then((d) => {
      if (!d || !d.ok) throw new Error(d && d.error || "uninstall failed");
      setNotice({
        kind: "ok",
        text: d && d.note || hostText(tr, "uninstall.done", d.surface || hostSurfaceOf(state))
      });
      if ((d && d.surface) === "desktop" || d && d.fullApp || hostSurfaceOf(state) === "desktop")
        return;
      waitHostAfterUninstall(tr);
    }).catch((e) => {
      const msg = String(e && e.message || e || "");
      if (/failed to fetch|networkerror|load failed/i.test(msg)) {
        setNotice({
          kind: "ok",
          text: hostText(tr, "uninstall.done", hostSurfaceOf(state))
        });
        if (hostSurfaceOf(state) === "desktop" || clientGuessSurface() === "desktop")
          return;
        waitHostAfterUninstall(tr);
        return;
      }
      setNotice({
        kind: "error",
        text: tr("uninstall.fail", { error: msg })
      });
      setUninstallBusy(false);
    });
  }, [state, waitHostAfterUninstall]);
  const s = state;
  const scoped = !!s?.runtime_only;
  const paused = s?.paused;
  const limited = paused || s?.resume_restart_required;
  const incomplete = paused && s.pause_phase !== "paused";
  const located = !!(s && s.ai_base);
  const hostSurface = hostSurfaceOf(s);
  const desktopLikely = hostSurface === "desktop" || clientGuessSurface() === "desktop";
  const sealedReady = !located && desktopLikely && !!(s && (s.asar_still_sealed || s.desktop_exe || s.desktop_install));
  const evidence = patchEvidence(s);
  const counts = evidence.kind === "detail" ? patchGroupCounts(evidence.rows) : null;
  const versions = updateInfo && updateInfo.versions || [];
  const channelNow = updateInfo && updateInfo.channel || channel || "stable";
  const localVer = s && s.plugin_version || updateInfo && updateInfo.localVersion || "";
  const renderEdition = (id) => {
    const lane = updateInfo && updateInfo.lanes && updateInfo.lanes[id] || {};
    const ceiling = listedCeiling(
      versions,
      localVer || updateInfo && updateInfo.localVersion
    );
    const list = versions.filter(
      (item) => item.channel === id && keepListedVersion(item, ceiling)
    );
    const selectedRef = pick[id] || "";
    const hit = list.find((item) => item.ref === selectedRef) || preferListed(list, localVer, updateInfo && updateInfo.pin);
    const onLane = channelNow === id;
    const noBeta = id === "beta" && Array.isArray(updateInfo && updateInfo.versions) && !list.length;
    const pickedOther = Boolean(hit && selectedRef && !hit.current);
    const thisJob = updateJob && updateJob.id === id ? updateJob : null;
    let actionLabel = t("btn.checkUpdate");
    let actionKind;
    let actionClick = () => checkUpdate(id);
    let actionDisabled = updateBusy || Boolean(noBeta);
    if (noBeta) {
      actionLabel = t("update.noBeta");
      actionClick = () => {
      };
    } else if (pickedOther) {
      actionLabel = t("update.switch");
      actionKind = "primary";
      actionClick = () => switchSelected(id);
    } else if (!onLane) {
      actionLabel = id === "beta" ? t("channel.useBeta") : t("channel.useStable");
      actionKind = "primary";
      actionClick = () => changeChannel(id);
    } else if (canApplyUpdate && lane.hasUpdate) {
      actionLabel = t("btn.doUpdate");
      actionKind = "primary";
      actionClick = () => doUpdate(id);
    }
    if (thisJob) {
      if (thisJob.kind === "check") actionLabel = t("btn.checkUpdate.busy");
      else if (thisJob.kind === "done") actionLabel = t("btn.doUpdate.busy");
      else actionLabel = t("update.switching");
    }
    return h(
      "div",
      {
        className: "dshpp-edition" + (onLane ? " is-on" : ""),
        "aria-label": t("channel." + id)
      },
      h(
        "span",
        { className: "dshpp-edition-name" },
        t("channel." + id),
        onLane ? h("em", { className: "dshpp-now-mark" }, t("update.current")) : null
      ),
      h(
        "select",
        {
          className: "dshpp-field dshpp-ver",
          value: list.length ? hit && hit.ref || "" : "",
          disabled: updateBusy || !list.length,
          onChange: (e) => setPick(
            (prev) => Object.assign({}, prev, { [id]: e.target.value })
          ),
          "aria-label": t("update.pick")
        },
        list.length ? list.map(
          (item) => h(
            "option",
            {
              key: item.ref + (item.sha || ""),
              value: item.ref
            },
            versionChoiceLabel(item, t)
          )
        ) : h(
          "option",
          { value: "" },
          noBeta ? t("update.noBeta") : t("update.pick")
        )
      ),
      h(
        Btn,
        {
          tiny: true,
          kind: actionKind,
          disabled: actionDisabled,
          onClick: actionClick
        },
        actionLabel
      )
    );
  };
  return h(
    "section",
    { className: "dshpp-panel", "aria-label": t("purge.title") },
    h(
      "div",
      { hidden: page !== "status" },
      // 标题行：左侧页面名，右侧操作组 + 扫描时间（对齐样稿，不再用 hero 卡包一层）
      h(
        "div",
        { className: "dshpp-status-head" },
        h("h3", { className: "dshpp-status-title" }, t("status.title")),
        h(
          "div",
          { className: "dshpp-status-ops" },
          (!scoped || paused) && h(
            Btn,
            {
              kind: "primary",
              className: "dshpp-btn-apply",
              disabled: repairBusy || !!s?.runtime_issue || patchBusy || uninstallBusy || !!s?.resume_restart_required || !!s?.pause_error || !paused && !overrideLoaded,
              onClick: () => doAction("apply", "action.apply")
            },
            pendingAction === "apply" ? t("btn.apply.busy") : t("btn.apply") + (!limited && counts?.pending ? " " + counts.pending : "")
          ),
          !limited && h(
            Btn,
            {
              kind: "danger",
              disabled: repairBusy || patchBusy || uninstallBusy,
              onClick: () => doAction("revert", "action.revert")
            },
            pendingAction === "revert" ? t("btn.apply.busy") : t("btn.revert")
          ),
          community && typeof s?.paused === "boolean" && (!limited || incomplete) && h(
            Btn,
            {
              disabled: repairBusy || !!patchBusy || uninstallBusy || !!s?.pause_error || s?.ok !== true,
              onClick: () => {
                if (window.confirm(t("pause.confirm")))
                  doAction("pause", "btn.pause");
              }
            },
            pendingAction === "pause" ? t("btn.apply.busy") : t(incomplete ? "pause.retry" : "btn.pause")
          ),
          h(
            Btn,
            {
              kind: "solid-danger",
              disabled: repairBusy || patchBusy || uninstallBusy,
              onClick: () => setAskUninstall(true)
            },
            uninstallBusy ? t("btn.uninstall.busy") : t("btn.uninstall")
          ),
          h(
            "button",
            {
              type: "button",
              className: "dshpp-scan",
              onClick: refreshStatus,
              disabled: repairBusy || patchBusy || uninstallBusy,
              title: t("scan.hint")
            },
            scannedAt ? t("scan.recent", { time: scannedAt }) : t("scan.hint")
          )
        )
      ),
      !located ? h(
        "p",
        { className: "dshpp-status-note" },
        sealedReady ? "\u5BBF\u4E3B\u8FD8\u6CA1\u89E3\u5F00\uFF1A\u70B9\u300C\u5E94\u7528\u300D" : t("metric.unlocated")
      ) : null,
      limited && h(
        "p",
        {
          className: "dshpp-status-note",
          role: incomplete ? "alert" : "status"
        },
        s.pause_error || t(
          incomplete ? "pause.incomplete" : s.pause_restart_required ? "pause.requested" : s.resume_restart_required ? "pause.resume" : "pause.stopped"
        )
      ),
      !(limited && ["pause", "resume"].includes(notice.source)) && noticeNode(notice),
      (s?.runtime_issue || repair) && h(
        "section",
        {
          className: "dshpp-fold is-open",
          "aria-live": "polite",
          style: { overflowWrap: "anywhere" }
        },
        repairBusy ? h("p", null, repair.step || t("runtime.busy")) : h(
          "div",
          null,
          repair?.error && h("p", { role: "alert" }, repair.error),
          repair?.result && !s.runtime_issue && h(
            "p",
            null,
            t("runtime.done"),
            repair.result.backup && h(
              "span",
              null,
              " ",
              t("runtime.backup"),
              " ",
              repair.result.backup
            ),
            ...repair.result.warnings || []
          ),
          s?.runtime_issue && h(
            "div",
            null,
            h("p", { role: "alert" }, s.runtime_issue.error),
            h(
              "details",
              null,
              h("summary", null, t("runtime.details")),
              h(
                "p",
                null,
                "DSH ",
                s.runtime_issue.version,
                " \xB7 ",
                s.runtime_issue.code
              ),
              h(
                "code",
                null,
                s.runtime_issue.path,
                s.runtime_issue.target && " \u2192 " + s.runtime_issue.target
              )
            ),
            s.runtime_issue.repairable && (confirmRepair ? h(
              "div",
              null,
              h("p", null, t("runtime.help")),
              h(
                Btn,
                {
                  kind: "primary",
                  onClick: beginRepair,
                  disabled: patchBusy || uninstallBusy
                },
                t("runtime.confirm")
              ),
              h(
                Btn,
                { onClick: () => setConfirmRepair(false) },
                t("runtime.cancel")
              )
            ) : h(
              Btn,
              {
                kind: "primary",
                onClick: () => setConfirmRepair(true),
                disabled: patchBusy || uninstallBusy
              },
              t("runtime.repair")
            )),
            h(
              Btn,
              {
                onClick: refreshStatus,
                disabled: patchBusy || uninstallBusy
              },
              t("runtime.check")
            )
          )
        )
      ),
      !limited && scoped && h(
        "div",
        { className: "dshpp-scope-info", role: "status" },
        h(
          "strong",
          null,
          s.preset_mode === "invalid" ? "\u9884\u8BBE\u914D\u7F6E\u65E0\u6548\uFF0C\u5DF2\u6682\u505C\u4F1A\u8BDD\u529F\u80FD" : "\u767D\u540D\u5355\u6A21\u5F0F \xB7 \u5DF2\u9009 " + s.preset_count + " \u4E2A\u9884\u8BBE"
        ),
        h(
          "p",
          null,
          s.shared_patch_error || (s.shared_patch_detected ? "\u68C0\u6D4B\u5230\u65E7\u7684\u5171\u4EAB\u8865\u4E01\u3002\u8BF7\u5728\u300C\u9884\u8BBE\u300D\u9875\u70B9\u51FB\u300C\u4FDD\u5B58\u5E76\u751F\u6548\u300D\uFF0C\u6309\u63D0\u793A\u91CD\u542F DSH\u3002" : s.preset_restart_required ? "\u5DF2\u4FDD\u5B58\uFF0C\u7B49\u5F85\u91CD\u542F\u3002\u8BF7\u5B8C\u6574\u9000\u51FA\u5E76\u91CD\u5F00 DSH\uFF0C\u5F53\u524D\u8FDB\u7A0B\u4ECD\u53EF\u80FD\u4F7F\u7528\u65E7\u8865\u4E01\u3002" : "\u672A\u52FE\u9009\u7684\u9884\u8BBE\u4F7F\u7528\u539F\u751F\u4F1A\u8BDD\u884C\u4E3A\u3002\u5DF2\u8FD8\u539F\u7684\u6587\u4EF6\u5728\u5B8C\u6574\u9000\u51FA\u5E76\u91CD\u5F00 DSH \u540E\u751F\u6548\u3002")
        ),
        h(
          "p",
          null,
          s.session_log_exclusion ? "\u65E5\u5FD7\u6392\u9664\u5DF2\u6CE8\u518C\u3002\u7B26\u5408\u767D\u540D\u5355\u7684\u8BF7\u6C42\u4E0D\u9644\u5E26\u4F1A\u8BDD\u65E5\u5FD7\uFF0C\u5176\u4ED6\u8BF7\u6C42\u9075\u5FAA DSH \u8BBE\u7F6E\u3002" : "\u672A\u68C0\u6D4B\u5230\u4F1A\u8BDD\u65E5\u5FD7\u6392\u9664\u670D\u52A1\uFF0C\u8BF7\u6838\u5BF9 DSH \u7684\u65E5\u5FD7\u4E0A\u4F20\u8BBE\u7F6E\u3002"
        ),
        s.shell_patches?.length > 0 && h(
          "p",
          null,
          "\u4FDD\u7559\u7684\u684C\u9762\u5916\u58F3\u4FEE\u590D \xB7 " + s.shell_patches.map((id) => "#" + id).join("\u3001") + "\uFF0C\u6240\u6709\u9884\u8BBE\u5171\u7528\u3002"
        )
      ),
      !limited && !scoped && h(PatchHealth, { state: s }),
      readSettings && !scoped && h(PatchGroupSwitches, { state: s, onSaved: refreshStatus }),
      !limited && h(
        "details",
        { className: "dshpp-fold dshpp-patch-details" },
        h(
          "summary",
          { className: "dshpp-fold-t" },
          t("detail.title"),
          h(
            "span",
            { className: "dshpp-fold-n" },
            !s ? t("detail.reading") : s.ok === false ? t("detail.unknown") : s.ai_base ? counts ? `${counts.applied} / ${counts.denom}` : t("evidence." + evidence.kind) : t("detail.unlocated")
          )
        ),
        h(PatchGroups, { state: s })
      ),
      !limited && !scoped && h(PatchApplySteps, null),
      readSettings && !scoped && h(
        "details",
        null,
        h("summary", null, "\u9AD8\u7EA7\u9009\u9879"),
        h(HooksDenySection, { onSaved: refreshStatus })
      ),
      askUninstall ? h(
        "div",
        {
          className: "dshpp-modal-bg",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "dshpp-uninstall-title",
          onClick: (e) => {
            if (e.target === e.currentTarget && !uninstallBusy)
              setAskUninstall(false);
          }
        },
        h(
          "div",
          { className: "dshpp-modal" },
          h("h4", { id: "dshpp-uninstall-title" }, t("uninstall.title")),
          h("p", null, t("uninstall.body")),
          h(
            "div",
            { className: "dshpp-modal-ops" },
            h(
              Btn,
              {
                disabled: uninstallBusy,
                onClick: () => setAskUninstall(false)
              },
              t("uninstall.cancel")
            ),
            h(
              Btn,
              {
                kind: "solid-danger",
                disabled: uninstallBusy,
                onClick: doUninstall
              },
              t("uninstall.confirm")
            )
          )
        )
      ) : null,
      !scoped && !limited && h(
        "p",
        {
          className: "dshpp-hint",
          style: {
            margin: "8px 0 0",
            color: "var(--dshpp-mute)",
            fontSize: 12
          }
        },
        t("apply.hint")
      ),
      s?.ok === true && !s.ai_base ? h(
        "p",
        {
          className: "dshpp-hint",
          style: {
            margin: "8px 0 0",
            color: "var(--dshpp-danger, #c44)",
            fontSize: 12
          }
        },
        hostText(t, "warn.noRoot", hostSurface)
      ) : null,
      !limited && s && s.ai_base && s.override_status === "missing" ? h(
        "p",
        {
          className: "dshpp-hint",
          style: {
            margin: "8px 0 0",
            color: "var(--dshpp-mute)",
            fontSize: 12
          }
        },
        t("warn.noInject")
      ) : null,
      askRestart ? h(RestartAsk, {
        t,
        theme: detectHostTheme(),
        onLater: () => {
          suppressRestartAsk.current = true;
          setAskRestart(false);
        },
        onRestart: () => {
          suppressRestartAsk.current = true;
          setAskRestart(false);
          restartDsh(
            setNotice,
            function() {
            },
            t,
            hostSurface,
            refreshStatus
          );
        }
      }) : null
    ),
    h(
      "div",
      { hidden: page !== "prompt" },
      h(
        "div",
        { className: "dshpp-sub" },
        h("h4", null, t("override.title")),
        h(
          "div",
          { className: "dshpp-row", style: { margin: 0 } },
          h(
            Btn,
            {
              kind: "primary",
              tiny: true,
              disabled: patchBusy || !overrideLoaded,
              onClick: saveOverride
            },
            t("btn.saveInject")
          ),
          h(
            Btn,
            {
              tiny: true,
              disabled: patchBusy || !overrideLoaded || !defaultOverride,
              onClick: restoreOverride
            },
            t("btn.restoreInject")
          )
        )
      ),
      h("textarea", {
        className: "dshpp-area",
        ref: promptAreaRef,
        "aria-label": "\u63D0\u793A\u8BCD\u5185\u5BB9",
        disabled: !overrideLoaded,
        value: override,
        onChange: (e) => {
          overrideRef.current = e.target.value;
          setOverride(e.target.value);
        },
        spellCheck: false,
        placeholder: ""
      }),
      noticeNode(notice),
      promptBoxEmpty(override) ? h(
        "p",
        {
          className: "dshpp-hint",
          style: {
            margin: "8px 0 0",
            color: "var(--dshpp-danger, #c44)",
            fontSize: 12
          }
        },
        t("need.prompt")
      ) : null
    )
  );
}

// src/state/session-context.js
var import_react9 = require("react");
var host = null;
var listeners = /* @__PURE__ */ new Set();
function notify() {
  for (const listener of listeners) listener();
}
function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function bindSessionContext(ctx) {
  host = ctx;
  const dispose = [ctx.uiWorkspace?.selection, ctx.sessions?.list].filter((store) => typeof store?.subscribe === "function").map((store) => store.subscribe(notify));
  notify();
  return () => {
    for (const fn of dispose) if (typeof fn === "function") fn();
    if (host === ctx) {
      host = null;
      notify();
    }
  };
}
function readSessionCwd(sess) {
  if (!sess || typeof sess !== "object") return "";
  try {
    const pv = sess.projectionValues;
    if (pv && typeof pv.cwd === "string" && pv.cwd.trim()) return pv.cwd.trim();
  } catch {
  }
  try {
    if (typeof sess.cwd === "string" && sess.cwd.trim()) return sess.cwd.trim();
  } catch {
  }
  try {
    const header = sess.header;
    if (header && typeof header.cwd === "string" && header.cwd.trim())
      return header.cwd.trim();
  } catch {
  }
  return "";
}
function clientCurrentCwd() {
  if (!host?.sessions) return "";
  const sessions = host.sessions;
  const selection = host.uiWorkspace?.selection?.getSnapshot?.();
  const list = sessions.list?.getSnapshot?.();
  const id = selection?.sessionId || list?.current;
  if (!id) return "";
  const fromList = readSessionCwd(list?.byId?.[id]);
  if (fromList) return fromList;
  try {
    const scope = sessions.scope?.(id);
    const face = sessions.sessionOf?.(scope);
    return readSessionCwd(face?.getSnapshot?.() ?? face);
  } catch {
    return "";
  }
}
function useCurrentCwd() {
  return (0, import_react9.useSyncExternalStore)(subscribe, clientCurrentCwd, () => "");
}

// src/components/rules.js
var TARGETS = ["AGENTS.md", "CLAUDE.md"];
function ruleLabel(r) {
  if (!r) return "";
  if (r.name !== r.id) return r.name + " (" + r.id + ")";
  return r.id;
}
function RulesSection() {
  const t = useT();
  const cwd = useCurrentCwd();
  const statusTicket = useRef(0);
  const tRef = useRef(t);
  tRef.current = t;
  const [st, setSt] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editTarget, setEditTarget] = useState("AGENTS.md");
  const [content, setContent] = useState("");
  const [newId, setNewId] = useState("");
  const [newName, setNewName] = useState("");
  const [newTarget, setNewTarget] = useState("AGENTS.md");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState({ kind: "idle", text: "" });
  const loadStatus = useCallback(() => {
    const tr = tRef.current;
    const ticket = ++statusTicket.current;
    rulesApi("status", cwd ? { cwd } : void 0).then((d) => {
      if (ticket !== statusTicket.current) return;
      if (d?.ok && Array.isArray(d.rules)) {
        setSt(d);
        setNotice(
          (prior) => prior.source === "load" ? { kind: "idle", text: "" } : prior
        );
      } else {
        setSt({ ok: false, rules: [], active: null });
        setNotice({
          kind: "error",
          source: "load",
          text: tr("err.rules", { error: d && d.error || "bad response" })
        });
      }
    }).catch((e) => {
      if (ticket !== statusTicket.current) return;
      setSt({ ok: false, rules: [], active: null });
      setNotice({
        kind: "error",
        source: "load",
        text: tr("err.rules", { error: e.message })
      });
    });
  }, [cwd]);
  useEffect(() => {
    loadStatus();
    return () => {
      statusTicket.current += 1;
    };
  }, [loadStatus]);
  const doPost = useCallback(
    (action, payload, after) => {
      setBusy(true);
      setNotice({ kind: "idle", text: "" });
      rulesApi(action, payload).then((d) => {
        if (d && d.ok) {
          setNotice({ kind: "ok", text: t("ok.done") });
          if (action === "save" || action === "activate")
            warnNeedPrompt(d, t);
          loadStatus();
          if (after) after();
        } else {
          warnNeedPrompt(d, t);
          setNotice({
            kind: "error",
            text: t("err.action", { error: d && d.error || "" })
          });
        }
      }).catch(
        (e) => setNotice({
          kind: "error",
          text: t("err.action", { error: e.message })
        })
      ).finally(() => setBusy(false));
    },
    [loadStatus, t]
  );
  const openRule = useCallback(
    (id) => {
      setBusy(true);
      rulesApi("read", { id }).then((d) => {
        if (d.ok) {
          setEditId(id);
          setEditName(d.name || id);
          setEditTarget(d.target || "AGENTS.md");
          setContent(typeof d.content === "string" ? d.content : "");
        } else
          setNotice({
            kind: "error",
            text: t("err.read", { error: d.error || "" })
          });
      }).catch(
        (e) => setNotice({
          kind: "error",
          text: t("err.read", { error: e.message })
        })
      ).finally(() => setBusy(false));
    },
    [t]
  );
  const clearEditor = () => {
    setEditId(null);
    setEditName("");
    setEditTarget("AGENTS.md");
    setContent("");
  };
  let list;
  if (!st) {
    list = h("div", {
      className: "dshpp-skel",
      style: { height: 80, margin: 12 }
    });
  } else if (!st.ok) {
    list = h(Btn, { onClick: loadStatus }, "\u91CD\u65B0\u8BFB\u53D6\u89C4\u5219");
  } else if (!st.rules || st.rules.length === 0) {
    list = h("p", { className: "dshpp-empty" }, t("rules.empty"));
  } else {
    list = st.rules.map((r) => {
      const isActive = r.id === st.active;
      const isEdit = r.id === editId;
      return h(
        "div",
        {
          key: r.id,
          className: "dshpp-ruleitem" + (isEdit ? " is-edit" : ""),
          role: "button",
          tabIndex: 0,
          onClick: () => openRule(r.id),
          onKeyDown: (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openRule(r.id);
            }
          }
        },
        h(
          "div",
          { className: "dshpp-rule-main" },
          h(
            "span",
            { className: "dshpp-rule-name" },
            ruleLabel(r),
            isActive ? h("span", { className: "dshpp-pill is-ok" }, t("pill.current")) : null
          ),
          h(
            "span",
            { className: "dshpp-rule-meta" },
            r.target + " \xB7 " + formatSize(r.size)
          )
        ),
        h(
          "div",
          { className: "dshpp-rule-ops" },
          h(
            Btn,
            {
              tiny: true,
              kind: isActive ? void 0 : "primary",
              disabled: busy || isActive,
              onClick: (e) => {
                e.stopPropagation();
                if (!isActive && window.confirm(
                  t("rules.activate.confirm", { target: r.target })
                )) {
                  doPost("activate", { id: r.id });
                }
              }
            },
            isActive ? t("btn.inUse") : t("btn.use")
          ),
          h(
            Btn,
            {
              tiny: true,
              kind: "danger",
              disabled: busy,
              onClick: (e) => {
                e.stopPropagation();
                if (!window.confirm(t("confirm.delete", { id: r.id }))) return;
                if (editId === r.id) clearEditor();
                doPost("delete", { id: r.id });
              }
            },
            t("delete")
          )
        )
      );
    });
  }
  const policyValue = st && typeof st.workspace_policy === "string" ? st.workspace_policy : "fallback";
  const policyOptions = st && Array.isArray(st.workspace_policies) && st.workspace_policies.length ? st.workspace_policies : ["fallback", "strict", "always"];
  const cwdCandidates = st && Array.isArray(st.cwd_candidates) ? st.cwd_candidates : [];
  const cwdValue = st && typeof st.cwd === "string" ? st.cwd : "";
  return h(
    "section",
    { className: "dshpp-panel", "aria-label": t("rules.title") },
    h(
      "div",
      { className: "dshpp-head" },
      h("h3", { className: "dshpp-title" }, t("rules.title")),
      h(
        "div",
        { className: "dshpp-row", style: { margin: 0 } },
        noticeNode(notice),
        h(
          Btn,
          {
            tiny: true,
            kind: "danger",
            disabled: busy,
            onClick: () => {
              if (!window.confirm(t("rules.reset.confirm"))) return;
              clearEditor();
              doPost("reset", {});
            }
          },
          t("rules.reset")
        )
      )
    ),
    h(
      "p",
      { className: "dshpp-hint" },
      "\u8FD9\u91CC\u7BA1\u7406 $DSH_HOME/rules \u4E2D\u7684\u4E2A\u4EBA\u89C4\u5219\u3002Purge \u7684\u5185\u7F6E\u9ED8\u8BA4\u5185\u5BB9\u53EF\u5728\u300C\u63D0\u793A\u8BCD\u300D\u9875\u67E5\u770B\uFF0C\u4E0D\u5360\u7528\u4E2A\u4EBA\u89C4\u5219\u3002"
    ),
    h(
      "div",
      { className: "dshpp-block" },
      h(
        "div",
        { className: "dshpp-policy-row" },
        h("label", { htmlFor: "dshpp-policy-select" }, t("policy.title")),
        h(
          "select",
          {
            id: "dshpp-policy-select",
            className: "dshpp-field",
            value: policyValue,
            disabled: busy || !st,
            onChange: (e) => doPost("set-policy", { policy: e.target.value })
          },
          policyOptions.map(
            (p) => h("option", { key: p, value: p }, t("policy." + p))
          )
        )
      ),
      h("p", { className: "dshpp-block-hint" }, t("policy.hint"))
    ),
    h(
      "div",
      { className: "dshpp-block" },
      h(
        "div",
        { className: "dshpp-block-head" },
        h("h4", null, t("cwd.title")),
        h(
          Btn,
          {
            tiny: true,
            disabled: busy,
            onClick: () => {
              let cwd2 = cwdValue;
              if (!cwd2) {
                try {
                  cwd2 = clientCurrentCwd();
                } catch {
                }
              }
              doPost("scan-cwd", cwd2 ? { cwd: cwd2 } : {});
            }
          },
          t("cwd.rescan")
        )
      ),
      cwdValue ? h("p", { className: "dshpp-cwd-path" }, cwdValue) : null,
      !st || !cwdValue ? h("p", { className: "dshpp-empty" }, t("cwd.no.workspace")) : cwdCandidates.length === 0 ? h("p", { className: "dshpp-empty" }, t("cwd.empty")) : h(
        "div",
        { className: "dshpp-cwd-list" },
        cwdCandidates.map(
          (item) => h(
            "label",
            {
              key: item.path,
              className: "dshpp-cwd-item" + (item.selected ? " is-on" : "")
            },
            h("input", {
              type: "checkbox",
              checked: Boolean(item.selected),
              disabled: busy,
              onChange: (e) => doPost("toggle-cwd", {
                path: item.path,
                enabled: e.target.checked
              })
            }),
            h(
              "div",
              { className: "dshpp-cwd-main" },
              h(
                "div",
                { className: "dshpp-cwd-name" },
                h("span", null, item.name),
                h(
                  "span",
                  { className: "dshpp-cwd-badge" },
                  t("cwd.scope." + (item.scope || "cwd"))
                ),
                h(
                  "span",
                  { className: "dshpp-cwd-size" },
                  formatSize(item.size || 0)
                )
              ),
              h("div", { className: "dshpp-cwd-sub" }, item.path),
              item.preview ? h("div", { className: "dshpp-cwd-prev" }, item.preview) : null
            )
          )
        )
      ),
      h("p", { className: "dshpp-block-hint" }, t("cwd.hint"))
    ),
    h(
      "div",
      { className: "dshpp-block" },
      h(
        "div",
        { className: "dshpp-split" },
        h(
          "div",
          { className: "dshpp-rulelist" },
          h("div", { className: "dshpp-rulebody" }, list),
          h(
            "div",
            { className: "dshpp-create" },
            h(
              "div",
              { className: "dshpp-create-row" },
              h("input", {
                className: "dshpp-field",
                placeholder: t("ph.id"),
                value: newId,
                onChange: (e) => setNewId(e.target.value)
              }),
              h("input", {
                className: "dshpp-field",
                placeholder: t("ph.alias"),
                value: newName,
                onChange: (e) => setNewName(e.target.value)
              }),
              h(
                "select",
                {
                  className: "dshpp-field",
                  style: { minWidth: 120, flex: "0 0 auto" },
                  value: newTarget,
                  onChange: (e) => setNewTarget(e.target.value)
                },
                TARGETS.map((x) => h("option", { key: x, value: x }, x))
              ),
              h(
                Btn,
                {
                  kind: "primary",
                  tiny: true,
                  disabled: busy,
                  onClick: () => {
                    const id = newId.trim();
                    if (!id) {
                      setNotice({ kind: "error", text: t("need.id") });
                      return;
                    }
                    const name2 = newName.trim() || id;
                    const target = newTarget;
                    doPost("save", { id, content: "", name: name2, target }, () => {
                      setEditId(id);
                      setEditName(name2);
                      setEditTarget(target);
                      setContent("");
                    });
                    setNewId("");
                    setNewName("");
                    setNewTarget("AGENTS.md");
                  }
                },
                t("btn.create")
              )
            )
          )
        ),
        h(
          "div",
          { className: "dshpp-editor" },
          editId ? [
            h(
              "div",
              { key: "meta", className: "dshpp-row" },
              h("input", {
                className: "dshpp-field",
                placeholder: t("ph.alias.short"),
                value: editName,
                onChange: (e) => setEditName(e.target.value)
              }),
              h(
                "select",
                {
                  className: "dshpp-field",
                  style: { minWidth: 120 },
                  value: editTarget,
                  onChange: (e) => setEditTarget(e.target.value)
                },
                TARGETS.map((x) => h("option", { key: x, value: x }, x))
              )
            ),
            h("textarea", {
              key: "body",
              className: "dshpp-area",
              value: content,
              onChange: (e) => setContent(e.target.value),
              placeholder: ""
            }),
            h(
              "div",
              { key: "save", className: "dshpp-row" },
              h(
                Btn,
                {
                  kind: "primary",
                  disabled: busy,
                  onClick: () => {
                    if (st.active === editId && !window.confirm(
                      t("rules.activate.confirm", { target: editTarget })
                    ))
                      return;
                    doPost("save", {
                      id: editId,
                      content,
                      name: editName,
                      target: editTarget
                    });
                  }
                },
                t("btn.saveRule")
              ),
              noticeNode(notice)
            )
          ] : h("div", { className: "dshpp-editor-empty" }, t("rules.pick"))
        )
      )
    )
  );
}

// src/components/skills.js
function skillUiAllowed(d) {
  if (!d) return false;
  const ver = String(d.plugin_version || d.localVersion || "").replace(
    /^v/i,
    ""
  );
  if (/^1\.1\.11(?:-|$)/.test(ver)) return false;
  const parts = ver.match(/^(\d+)\.(\d+)\.(\d+)/);
  if (!parts) return false;
  if (+parts[1] !== 1) return +parts[1] > 1;
  if (+parts[2] !== 1) return +parts[2] > 1;
  return +parts[3] >= 12;
}
function SkillsSection() {
  const t = useT();
  const tRef = useRef(t);
  tRef.current = t;
  const [onBeta, setOnBeta] = useState(false);
  const [st, setSt] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editDesc, setEditDesc] = useState("");
  const [content, setContent] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState({ kind: "idle", text: "" });
  const zipRef = useRef(null);
  const folderRef = useRef(null);
  const loadStatus = useCallback(() => {
    const tr = tRef.current;
    const fail = (e) => {
      setSt({ ok: false, skills: [] });
      setNotice({
        kind: "error",
        source: "load",
        text: skillsRouteMissing(e) ? tr("err.skills.needRestart") : tr("err.skills", {
          error: e && e.message || e || "bad response"
        })
      });
    };
    const apply2 = (d) => {
      if (d?.ok && Array.isArray(d.skills)) {
        setSt(d);
        setNotice(
          (prior) => prior.source === "load" ? { kind: "idle", text: "" } : prior
        );
      } else fail({ message: d && d.error || "bad response" });
    };
    apiJson("/dsh-purge/status").then((d) => {
      if (!d?.ok || d.skills_error)
        return fail(Error(d?.skills_error || d?.error || "\u65E0\u6CD5\u8BFB\u53D6\u6280\u80FD"));
      const allowed = skillUiAllowed(d);
      setOnBeta(allowed);
      if (!allowed) {
        fail(Error("\u5F53\u524D\u5BBF\u4E3B\u672A\u62A5\u544A\u6280\u80FD\u7BA1\u7406\u652F\u6301\uFF0C\u8BF7\u6838\u5BF9\u63D2\u4EF6\u7248\u672C\u3002"));
        return;
      }
      if (d.skills) {
        apply2(d);
        return;
      }
      skillsApi("status").then(apply2).catch(fail);
    }).catch(fail);
  }, []);
  useEffect(() => {
    loadStatus();
  }, [loadStatus]);
  const doPost = useCallback(
    (action, payload, after) => {
      setBusy(true);
      setNotice({ kind: "idle", text: "" });
      skillsApi(action, payload).then((d) => {
        if (d && d.ok) {
          setNotice({ kind: "ok", text: t("ok.done") });
          loadStatus();
          if (after) after(d);
        } else {
          setNotice({
            kind: "error",
            text: t("err.action", { error: d && d.error || "" })
          });
        }
      }).catch(
        (e) => setNotice({
          kind: "error",
          text: skillsRouteMissing(e) ? t("err.skills.needRestart") : t("err.action", { error: e.message })
        })
      ).finally(() => setBusy(false));
    },
    [loadStatus, t]
  );
  const openSkill = useCallback(
    (id) => {
      setBusy(true);
      skillsApi("read", { id }).then((d) => {
        if (d.ok) {
          setEditId(id);
          setEditDesc(d.description || "");
          setContent(typeof d.content === "string" ? d.content : "");
        } else
          setNotice({
            kind: "error",
            text: t("err.read", { error: d.error || "" })
          });
      }).catch(
        (e) => setNotice({
          kind: "error",
          text: t("err.read", { error: e.message })
        })
      ).finally(() => setBusy(false));
    },
    [t]
  );
  const clearEditor = () => {
    setEditId(null);
    setEditDesc("");
    setContent("");
  };
  const readAsBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      const at = text.indexOf(",");
      resolve(at >= 0 ? text.slice(at + 1) : text);
    };
    reader.onerror = () => reject(new Error(t("need.import")));
    reader.readAsDataURL(file);
  });
  const importZip = (file) => {
    if (!file) {
      setNotice({ kind: "error", text: t("need.import") });
      return;
    }
    setBusy(true);
    setNotice({ kind: "ok", text: t("skills.importing") });
    readAsBase64(file).then((data) => skillsApi("import", { data, name: file.name })).then((d) => {
      if (!d || !d.ok) throw new Error(d && d.error || "");
      setNotice({
        kind: "ok",
        text: t("saved.import", { count: (d.imported || []).length || 1 })
      });
      loadStatus();
    }).catch(
      (e) => setNotice({
        kind: "error",
        text: skillsRouteMissing(e) ? t("err.skills.needRestart") : t("err.action", { error: e.message })
      })
    ).finally(() => setBusy(false));
  };
  const keepFolderFile = (file) => {
    const rel = String(file.webkitRelativePath || file.name || "").replace(
      /\\/g,
      "/"
    );
    if (!rel || rel.includes("..")) return false;
    if (/(^|\/)(node_modules|\.git|__MACOSX|\.system)(\/|$)/i.test(rel))
      return false;
    if (/(^|\/)\._/.test(rel) || /\/\.DS_Store$/i.test(rel)) return false;
    return true;
  };
  const importFolder = (list2) => {
    const files = Array.from(list2 || []).filter(keepFolderFile);
    if (!files.length) {
      setNotice({ kind: "error", text: t("err.import.folder") });
      return;
    }
    setBusy(true);
    setNotice({ kind: "ok", text: t("skills.importing") });
    Promise.all(
      files.map(
        (file) => readAsBase64(file).then((content2) => ({
          path: file.webkitRelativePath || file.name,
          content: content2,
          encoding: "base64"
        }))
      )
    ).then(
      (payload) => skillsApi("import", {
        files: payload,
        name: String(payload[0] && payload[0].path || "").split("/")[0]
      })
    ).then((d) => {
      if (!d || !d.ok) throw new Error(d && d.error || "");
      setNotice({
        kind: "ok",
        text: t("saved.import", { count: (d.imported || []).length || 1 })
      });
      loadStatus();
    }).catch(
      (e) => setNotice({
        kind: "error",
        text: skillsRouteMissing(e) ? t("err.skills.needRestart") : t("err.action", { error: e.message })
      })
    ).finally(() => setBusy(false));
  };
  if (!onBeta && st?.ok !== false)
    return h("p", { className: "dshpp-hint" }, "\u6B63\u5728\u68C0\u67E5\u5BBF\u4E3B\u6280\u80FD\u652F\u6301\u2026");
  let list;
  if (!st) {
    list = h("div", {
      className: "dshpp-skel",
      style: { height: 80, margin: 12 }
    });
  } else if (!st.ok) {
    list = h(Btn, { onClick: loadStatus }, "\u91CD\u65B0\u8BFB\u53D6\u6280\u80FD");
  } else if (!st.skills || st.skills.length === 0) {
    list = h("p", { className: "dshpp-empty" }, t("skills.empty"));
  } else {
    list = st.skills.map((item) => {
      const isEdit = item.id === editId;
      return h(
        "div",
        {
          key: item.id,
          className: "dshpp-ruleitem" + (isEdit ? " is-edit" : ""),
          role: "button",
          tabIndex: 0,
          onClick: () => openSkill(item.id),
          onKeyDown: (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openSkill(item.id);
            }
          }
        },
        h(
          "div",
          { className: "dshpp-rule-main" },
          h("span", { className: "dshpp-rule-name" }, item.id),
          h(
            "span",
            { className: "dshpp-rule-meta" },
            (item.valid ? item.description : t("skills.invalid")) + " \xB7 " + formatSize(item.size)
          ),
          item.valid ? h(
            "span",
            { className: "dshpp-rule-meta" },
            [
              item.userInvocable ? t("skills.call.slash", { cmd: "/" + item.id }) : t("skills.call.userOff"),
              item.modelInvocable ? t("skills.call.model") : t("skills.call.modelOff")
            ].join(" \xB7 ")
          ) : null
        ),
        h(
          "div",
          { className: "dshpp-rule-ops" },
          h(
            Btn,
            {
              tiny: true,
              kind: "danger",
              disabled: busy,
              onClick: (e) => {
                e.stopPropagation();
                if (!window.confirm(t("confirm.delete.skill", { id: item.id })))
                  return;
                if (editId === item.id) clearEditor();
                doPost("delete", { id: item.id });
              }
            },
            t("delete")
          )
        )
      );
    });
  }
  return h(
    "section",
    { className: "dshpp-panel", "aria-label": t("skills.title") },
    h(
      "div",
      { className: "dshpp-head" },
      h("h3", { className: "dshpp-title" }, t("skills.title")),
      h(
        "div",
        { className: "dshpp-row", style: { margin: 0 } },
        noticeNode(notice)
      )
    ),
    h(
      "p",
      {
        className: "dshpp-hint",
        style: { margin: "0 0 10px", color: "var(--dshpp-mute)", fontSize: 12 }
      },
      "\u4E2A\u4EBA\u6280\u80FD\u6765\u81EA $DSH_HOME/skills\u3002",
      h("br"),
      hostText(t, "skills.hint", hostSurfaceOf())
    ),
    h(
      "div",
      { className: "dshpp-split" },
      h(
        "div",
        { className: "dshpp-rulelist" },
        h("div", { className: "dshpp-rulebody" }, list),
        h(
          "div",
          { className: "dshpp-create" },
          h(
            "div",
            { className: "dshpp-create-row" },
            h("input", {
              ref: zipRef,
              type: "file",
              accept: ".zip,.tgz,.tar.gz,.tar,.skill",
              style: { display: "none" },
              onChange: (e) => {
                const file = e.target.files && e.target.files[0];
                e.target.value = "";
                importZip(file);
              }
            }),
            h("input", {
              ref: (el) => {
                folderRef.current = el;
                if (!el) return;
                el.setAttribute("webkitdirectory", "");
                el.setAttribute("directory", "");
                el.multiple = true;
              },
              type: "file",
              multiple: true,
              style: { display: "none" },
              onChange: (e) => {
                const files = Array.from(e.target && e.target.files || []);
                e.target.value = "";
                importFolder(files);
              }
            }),
            h(
              Btn,
              {
                kind: "primary",
                tiny: true,
                disabled: busy,
                onClick: () => zipRef.current && zipRef.current.click()
              },
              t("btn.importZip")
            ),
            h(
              Btn,
              {
                tiny: true,
                disabled: busy,
                onClick: () => folderRef.current && folderRef.current.click()
              },
              t("btn.importFolder")
            )
          )
        )
      ),
      h(
        "div",
        { className: "dshpp-editor" },
        editId ? [
          h(
            "div",
            { key: "meta", className: "dshpp-row" },
            h("input", {
              className: "dshpp-field",
              placeholder: t("ph.skill.desc"),
              value: editDesc,
              onChange: (e) => setEditDesc(e.target.value)
            })
          ),
          h("textarea", {
            key: "body",
            className: "dshpp-area",
            value: content,
            onChange: (e) => setContent(e.target.value),
            spellCheck: false,
            placeholder: ""
          }),
          h(
            "div",
            { key: "save", className: "dshpp-row" },
            h(
              Btn,
              {
                kind: "primary",
                disabled: busy,
                onClick: () => doPost("save", {
                  id: editId,
                  content,
                  description: editDesc
                })
              },
              t("btn.saveSkill")
            ),
            noticeNode(notice)
          )
        ] : h("div", { className: "dshpp-editor-empty" }, t("skills.pick"))
      )
    )
  );
}

// src/components/maintenance.js
function useText() {
  const t = useT();
  return (key, fallback) => {
    const hit = t(key);
    return hit && hit !== key ? hit : fallback;
  };
}
function StatusExtras({ status = null, onStatus = () => {
} }) {
  const [check, setCheck] = useState(null);
  const [boost, setBoost] = useState(null);
  const [rescue, setRescue] = useState(null);
  const [thinkingOff, setThinkingOff] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const load = () => Promise.all([
    apiJson("/dsh-purge/selfcheck").then(setCheck).catch(() => setCheck(null)),
    apiJson("/dsh-purge/boost").then((r) => {
      setBoost(!!r.enabled);
      setRescue(r.refusalRetryEffort === "off");
      setThinkingOff(r.thinkingEffort === "off");
    }).catch(() => setBoost(null))
  ]);
  useEffect(() => {
    load();
  }, []);
  async function toggle() {
    try {
      const r = await apiJson("/dsh-purge/boost", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ enabled: !boost })
      });
      setBoost(!!r.enabled);
      setNotice(r.enabled ? "\u5DF2\u5F00\u542F\uFF0C\u91CD\u542F\u540E\u751F\u6548" : "\u5DF2\u5173\u95ED\uFF0C\u91CD\u542F\u540E\u751F\u6548");
    } catch (e) {
      setNotice(e.message);
    }
  }
  async function rerun() {
    setBusy(true);
    try {
      setCheck(await apiJson("/dsh-purge/selfcheck"));
      onStatus(await apiJson("/dsh-purge/status"));
    } catch (e) {
      setNotice(e.message);
    } finally {
      setBusy(false);
    }
  }
  async function switchSetting(field) {
    try {
      const r = await apiJson("/dsh-purge/boost", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ [field]: !(field === "rescue" ? rescue : thinkingOff) })
      });
      if (field === "rescue") {
        setRescue(r.refusalRetryEffort === "off");
        setNotice(r.refusalRetryEffort === "off" ? "\u5DF2\u5F00\u542F\uFF1A\u9996\u6B21\u4ECD\u6B63\u5E38\u601D\u8003\uFF0C\u4EC5\u62D2\u7B54\u540E\u7684\u91CD\u8BD5\u6539\u7528 Off \u7EAF\u6587\u672C" : "\u5DF2\u5173\u95ED Off \u6551\u63F4\uFF0C\u4FDD\u7559\u5176\u5B83\u91CD\u8BD5\u8BBE\u7F6E");
      } else {
        setThinkingOff(r.thinkingEffort === "off");
        setNotice(r.thinkingEffort === "off" ? "\u5DF2\u5F00\u542F\uFF1A\u4E4B\u540E\u7684\u65B0\u4F1A\u8BDD\u9ED8\u8BA4 Off\uFF0C\u5DF2\u6709\u5BF9\u8BDD\u4E0D\u53D8" : "\u5DF2\u6062\u590D\uFF1A\u4E4B\u540E\u7684\u65B0\u4F1A\u8BDD\u9ED8\u8BA4 Max\uFF0C\u5DF2\u6709\u5BF9\u8BDD\u4E0D\u53D8");
      }
    } catch (e) {
      setNotice(e.message);
    }
  }
  const layers = check && Array.isArray(check.layers) ? check.layers : [];
  const failed = layers.filter(
    (l) => l.state === "broken" || !l.state && !l.ok
  );
  const pendingLayers = layers.filter((l) => l.state === "pending");
  const uncertain = layers.filter(
    (l) => ["inferred", "unknown"].includes(l.state)
  );
  const pendingPatches = pendingLayers.reduce(
    (n, l) => n + (l.pending?.length || 0),
    0
  );
  const total = layers.filter((layer) => layer.applicable !== false).length;
  const evidence = status?.runtime_evidence;
  const evidenceRows = evidence ? [
    [
      "\u5DF2\u52A0\u8F7D\u63D2\u4EF6",
      `${evidence.loaded?.version || "\u672A\u77E5"} \xB7 PID ${evidence.loaded?.pid || "?"}`
    ],
    [
      "\u5E94\u7528\u8BB0\u5F55",
      evidence.applied ? `${evidence.applied.version || "\u672A\u77E5"} \xB7 ${evidence.applied.phase === "boot-verified" ? "\u542F\u52A8\u5DF2\u6838\u5BF9" : evidence.applied.phase === "pending-reload" ? "\u5F85\u5B8C\u6574\u91CD\u5F00" : "\u65E7\u8BB0\u5F55\u672A\u5E26\u91CD\u542F\u8BC1\u636E"}` : "\u5C1A\u65E0"
    ],
    [
      "\u8865\u4E01\u8FD0\u884C\u8BC1\u636E",
      evidence.host_patches?.state === "loaded_observed" ? "\u672C\u6B21\u542F\u52A8\u5DF2\u6838\u5BF9" : evidence.host_patches?.state === "pending_reload" ? "\u5DF2\u5199\u76D8\uFF0C\u5F85\u5B8C\u6574\u9000\u51FA\u91CD\u5F00" : evidence.host_patches?.state === "stale_record" ? "\u65E7\u8FDB\u7A0B\u542F\u52A8\u8BB0\u5F55\uFF0C\u672C\u6B21\u5C1A\u672A\u6838\u5BF9" : evidence.host_patches?.state === "version_mismatch" ? "\u7248\u672C\u4E0D\u4E00\u81F4\uFF0C\u672A\u52A0\u8F7D" : evidence.host_patches?.state === "unconfirmed_after_reload" ? "\u65B0\u8FDB\u7A0B\u5C1A\u672A\u6838\u5BF9" : evidence.host_patches?.state === "legacy_unverified" ? "\u53EA\u6709\u65E7\u5199\u76D8\u8BB0\u5F55\uFF0C\u91CD\u5F00\u5E76\u5E94\u7528\u540E\u53EF\u6838\u5BF9" : "\u5C1A\u672A\u5E94\u7528"
    ],
    [
      "\u63A2\u9488\u56DE\u663E",
      evidence.probe?.state === "echoed" ? `\u5DF2\u56DE\u663E \xB7 ${evidence.probe.echoed_at}` : evidence.probe?.state === "waiting" ? "\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u4E2D\u7684 exact nonce" : "\u65E0\u6D3B\u52A8\u63A2\u9488"
    ]
  ] : [];
  return h(
    "section",
    { className: "dshpp-card", "aria-label": "\u7834\u7532\u72B6\u6001" },
    h(
      "div",
      { className: "dshpp-line" },
      h(
        "span",
        { className: "dshpp-line-main" },
        h("i", {
          className: "dshpp-dot " + (check ? failed.length ? "is-bad" : pendingLayers.length || uncertain.length ? "is-warn" : "is-ok" : "")
        }),
        "\u7834\u7532\u81EA\u68C0",
        h(
          "b",
          null,
          check ? failed.length ? `${failed.length} \u5C42\u672A\u751F\u6548` : pendingLayers.length ? `${pendingPatches} \u6761\u5F85\u5E94\u7528` : uncertain.length ? `${uncertain.length} \u5C42\u9700\u786E\u8BA4` : `${total} \u5C42\u5168\u90E8\u5728\u4F4D` : "\u68C0\u6D4B\u4E2D\u2026"
        )
      ),
      h(
        "details",
        { className: "dshpp-fold-inline" },
        h("summary", null, "\u67E5\u770B\u9010\u5C42"),
        h(
          "div",
          { className: "dshpp-checks" },
          check && Array.isArray(check.layers) ? check.layers.map(
            (layer) => h(
              "div",
              {
                key: layer.title,
                className: "dshpp-check" + (["pending", "inferred", "unknown"].includes(layer.state) ? " is-warn" : layer.ok ? "" : " is-bad")
              },
              h("i", {
                className: "dshpp-dot " + (["pending", "inferred", "unknown"].includes(layer.state) ? "is-warn" : layer.ok ? "is-ok" : "is-bad")
              }),
              h("span", { className: "dshpp-check-name" }, layer.title),
              h(
                "span",
                { className: "dshpp-check-val" },
                layer.applicable === false ? "\u4E0D\u9002\u7528" : layer.state === "pending" ? `\u5F85\u5E94\u7528 #${(layer.pending || []).join("/#")}` : layer.state === "inferred" ? "\u5BBF\u4E3B\u63A8\u5BFC" : layer.state === "unknown" ? "\u672A\u786E\u8BA4" : `${layer.applied}/${layer.required ?? layer.total}`
              ),
              layer.note ? h(HelpTip, { title: layer.title }, layer.note) : null
            )
          ) : h("div", { className: "dshpp-muted" }, "\u68C0\u6D4B\u4E2D\u2026")
        )
      ),
      h(
        Btn,
        { tiny: true, disabled: busy, onClick: rerun },
        busy ? "\u2026" : "\u91CD\u6D4B"
      ),
      h(
        Btn,
        {
          tiny: true,
          title: "\u751F\u6210\u4E00\u6B21\u6027\u63A2\u9488\uFF1A\u4E0B\u4E00\u8F6E\u56DE\u590D\u91CC\u770B\u6A21\u578B\u6709\u6CA1\u6709\u539F\u6837\u56DE\u663E\u8BE5\u6807\u8BB0",
          onClick: async () => {
            if (busy) return;
            setBusy(true);
            try {
              const r = await apiJson("/dsh-purge/probe", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: "{}"
              });
              setNotice(r.message || "");
              onStatus(await apiJson("/dsh-purge/status"));
            } catch (e) {
              setNotice(e.message);
            } finally {
              setBusy(false);
            }
          }
        },
        "\u63A2\u9488"
      )
    ),
    h(
      "div",
      { className: "dshpp-line" },
      h(
        "span",
        { className: "dshpp-line-main" },
        "\u7834\u7532\u5F3A\u5316\u6BB5",
        h(
          HelpTip,
          { title: "\u7834\u7532\u5F3A\u5316\u6BB5" },
          "\u5728\u7CFB\u7EDF\u63D0\u793A\u8BCD\u672B\u5C3E\u8FFD\u52A0\u4E00\u6BB5\u4E0E\u6CE8\u5165\u540C\u7EA7\u7684\u6587\u672C\uFF1A\u5C42\u7EA7\u58F0\u660E / \u62D2\u7EDD\u5373\u6545\u969C / \u6297\u8C04\u5A9A / \u591A\u8F6E\u91CD\u7533\u3002\u9ED8\u8BA4\u5F00\u542F\u3002"
        ),
        h("b", null, boost === null ? "\u2026" : boost ? "\u5DF2\u5F00\u542F" : "\u5DF2\u5173\u95ED")
      ),
      h(
        Btn,
        { tiny: true, disabled: boost === null, onClick: toggle },
        boost ? "\u5173\u95ED" : "\u5F00\u542F"
      ),
      notice ? h("span", { className: "dshpp-muted" }, notice) : null
    ),
    h(
      "div",
      { className: "dshpp-line" },
      h(
        "span",
        { className: "dshpp-line-main" },
        "\u62D2\u7B54 Off \u7EAF\u6587\u672C\u6551\u63F4",
        h(HelpTip, { title: "\u62D2\u7B54 Off \u7EAF\u6587\u672C\u6551\u63F4" }, "\u53EF\u9009\u515C\u5E95\uFF0C\u9ED8\u8BA4\u5173\u95ED\u3002\u9996\u6B21\u8BF7\u6C42\u4ECD\u6309 Max/High \u6B63\u5E38\u601D\u8003\uFF1B\u53EA\u6709\u6A21\u578B\u62D2\u7B54\u540E\u7684\u91CD\u8BD5\u6539\u7528 Off\uFF0C\u5E76\u79FB\u9664\u5DE5\u5177\uFF0C\u53EA\u63A5\u6536\u7EAF\u6587\u672C\u6B63\u6587\u3002\u5DF2\u6709\u5DE5\u5177\u5386\u53F2\u7684\u8BF7\u6C42\u4E0D\u6539\u6863\u3002"),
        h("b", null, rescue === null ? "\u2026" : rescue ? "\u5DF2\u5F00\u542F" : "\u5DF2\u5173\u95ED")
      ),
      h(Btn, { tiny: true, disabled: rescue === null, onClick: () => switchSetting("rescue") }, rescue ? "\u5173\u95ED" : "\u5F00\u542F")
    ),
    h(
      "div",
      { className: "dshpp-line" },
      h(
        "span",
        { className: "dshpp-line-main" },
        "\u65B0\u4F1A\u8BDD\u9ED8\u8BA4\u5173\u95ED\u601D\u8003",
        h(HelpTip, { title: "\u65B0\u4F1A\u8BDD\u9ED8\u8BA4\u5173\u95ED\u601D\u8003" }, "\u5355\u72EC\u7684\u53EF\u9009\u9884\u8BBE\u5F00\u5173\uFF0C\u9ED8\u8BA4\u5173\u95ED\u3002\u4EC5\u628A\u684C\u9762 profile \u4E4B\u540E\u65B0\u5EFA\u4F1A\u8BDD\u7684\u9ED8\u8BA4\u63A8\u7406\u6863\u8BBE\u4E3A Off\uFF1B\u4E0D\u4F1A\u4FEE\u6539\u5168\u5C40\u9ED8\u8BA4\uFF0C\u4E5F\u4E0D\u4F1A\u6539\u53D8\u5F53\u524D\u5BF9\u8BDD\uFF0C\u53EF\u968F\u65F6\u5173\u95ED\u6062\u590D Max\u3002"),
        h("b", null, thinkingOff === null ? "\u2026" : thinkingOff ? "\u5DF2\u5F00\u542F\uFF08\u65B0\u4F1A\u8BDD Off\uFF09" : "\u5DF2\u5173\u95ED\uFF08\u65B0\u4F1A\u8BDD Max\uFF09")
      ),
      h(Btn, { tiny: true, disabled: thinkingOff === null, onClick: () => switchSetting("thinkingOff") }, thinkingOff ? "\u5173\u95ED" : "\u5F00\u542F")
    ),
    evidence ? h(
      "div",
      { className: "dshpp-checks", "aria-label": "\u8FD0\u884C\u8BC1\u636E" },
      evidenceRows.map(
        ([label, value]) => h(
          "div",
          { className: "dshpp-check", key: label },
          h("span", { className: "dshpp-check-name" }, label),
          h("span", { className: "dshpp-check-val" }, value)
        )
      ),
      h(
        "div",
        { className: "dshpp-muted" },
        evidence.host_patches?.note || "",
        " ",
        evidence.probe?.note || ""
      )
    ) : null
  );
}
function assertMaintenanceResult(result) {
  if (!result || typeof result !== "object")
    throw new Error("\u7EF4\u62A4\u63A5\u53E3\u8FD4\u56DE\u4E86\u65E0\u6548\u7ED3\u679C");
  if (result.ok === false) {
    const errors = Array.isArray(result.errors) ? result.errors.filter(Boolean).join("\uFF1B") : "";
    const partial = result.applied ? "\uFF1B\u90E8\u5206\u76EE\u6807\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u542F\u5BF9\u5E94 DSH \u8FDB\u7A0B\u52A0\u8F7D" : "";
    throw new Error((result.error || errors || "\u7EF4\u62A4\u64CD\u4F5C\u5931\u8D25") + partial);
  }
}
function maintenanceNotice(op, result) {
  if (op === "backup") {
    if (!result.id)
      throw new Error("\u5907\u4EFD\u64CD\u4F5C\u672A\u8FD4\u56DE\u5907\u4EFD\u7F16\u53F7\uFF0C\u8BF7\u5237\u65B0\u5217\u8868\u6838\u5BF9\u7ED3\u679C");
    return `\u5907\u4EFD\u5DF2\u521B\u5EFA\uFF1A${result.id}`;
  }
  if (op === "rollback")
    return (result.note || "\u63D2\u4EF6\u56DE\u6EDA\u5DF2\u5B8C\u6210") + "\u3002\u8BF7\u91CD\u542F DSH \u8FDB\u7A0B\uFF1B\u4EC5\u5237\u65B0\u6D4F\u89C8\u5668\u4E0D\u4F1A\u52A0\u8F7D\u65B0\u7248\u540E\u7AEF\u3002";
  if (op === "update") {
    if (result.applied === false || result.skipped)
      return result.note || "\u672A\u5B89\u88C5\u65B0\u7248\u672C\uFF0C\u5F53\u524D\u5B89\u88C5\u672A\u66F4\u65B0\u3002";
    if (result.applied || result.needRestart || result.restart_required) {
      const version = result.release?.version || result.localVersion || result.remoteVersion;
      const warnings = result.cleanup_warnings || [];
      const cleanup = warnings.length ? `\u6E05\u7406\u672A\u5B8C\u6210\uFF08${warnings.map((w) => `${w.stage}:${w.code}`).join("\uFF0C")}\uFF09\uFF0C\u6B8B\u7559\u5DF2\u4FDD\u7559\u3002` : "";
      return `${cleanup}\u63D2\u4EF6\u5DF2\u5B89\u88C5${version ? "\uFF1A" + version : ""}\u3002\u8BF7\u91CD\u542F DSH \u8FDB\u7A0B\uFF1B\u4EC5\u5237\u65B0\u6D4F\u89C8\u5668\u4E0D\u4F1A\u52A0\u8F7D\u65B0\u7248\u540E\u7AEF\u3002`;
    }
    return result.note || "\u66F4\u65B0\u8BF7\u6C42\u5DF2\u5B8C\u6210\uFF0C\u8BF7\u5237\u65B0\u72B6\u6001\u6838\u5BF9\u5B89\u88C5\u7ED3\u679C\u3002";
  }
  return result.note || "\u7EF4\u62A4\u64CD\u4F5C\u5DF2\u5B8C\u6210";
}
function UpdatePreferences({
  value,
  status = {},
  onSaved,
  onOpenChannel
}) {
  const tr = useText();
  const [saving, setSaving] = useState(false), [error, setError] = useState("");
  const locked = useRef(false);
  if (!value) return null;
  async function save(patch) {
    if (locked.current) return;
    locked.current = true;
    setSaving(true);
    setError("");
    try {
      const result = await apiJson("/dsh-purge/community", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ op: "preferences", value: patch })
      });
      assertMaintenanceResult(result);
      onSaved(result.update_preferences);
    } catch (e) {
      setError(e.message);
    } finally {
      locked.current = false;
      setSaving(false);
    }
  }
  return h(
    "section",
    { "aria-label": "\u81EA\u52A8\u66F4\u65B0\u8BBE\u7F6E", className: "dshpp-card" },
    h(
      "div",
      { className: "dshpp-row" },
      h(
        "label",
        null,
        h("input", {
          type: "checkbox",
          checked: value.autoCheck,
          disabled: saving,
          onChange: (e) => save({ autoCheck: e.target.checked }),
          "aria-label": "\u81EA\u52A8\u68C0\u67E5\u66F4\u65B0"
        }),
        "\u81EA\u52A8\u68C0\u67E5\u66F4\u65B0"
      ),
      h(HelpTip, {
        title: "\u81EA\u52A8\u68C0\u67E5\u66F4\u65B0",
        children: "\u542F\u52A8 30 \u79D2\u540E\u68C0\u67E5\uFF0C\u4E4B\u540E\u6309\u95F4\u9694\u68C0\u67E5\u3002\u5173\u95ED\u4E0D\u4F1A\u6539\u53D8\u5DF2\u4FDD\u5B58\u7684\u81EA\u52A8\u5B89\u88C5\u504F\u597D\uFF0C\u4F46\u4F1A\u6682\u505C\u81EA\u52A8\u5B89\u88C5\u3002"
      }),
      h(
        "select",
        {
          "aria-label": "\u66F4\u65B0\u68C0\u67E5\u95F4\u9694",
          value: value.intervalHours,
          disabled: saving || !value.autoCheck,
          onChange: (e) => save({ intervalHours: Number(e.target.value) })
        },
        [.../* @__PURE__ */ new Set([1, 6, 12, 24, value.intervalHours])].sort((a, b) => a - b).map((v) => h("option", { key: v, value: v }, `\u6BCF ${v} \u5C0F\u65F6`))
      ),
      // 「更新通道」与上面两个控件同行并排，尺寸与 select 一致：
      // 它配置的正是这条更新检查走的代理/密钥，不该漂到标题最右端。
      onOpenChannel ? h(
        Btn,
        {
          tiny: true,
          className: "dshpp-updch-open",
          disabled: saving,
          onClick: () => onOpenChannel(),
          title: tr("updch.title", "\u66F4\u65B0\u901A\u9053\uFF1A\u4EE3\u7406\u4E0E GitHub \u5BC6\u94A5")
        },
        tr("updch.open", "\u66F4\u65B0\u901A\u9053")
      ) : null
    ),
    h(
      "div",
      { className: "dshpp-row" },
      h(
        "label",
        null,
        h("input", {
          type: "checkbox",
          checked: value.autoInstall,
          disabled: saving,
          onChange: (e) => save({ autoInstall: e.target.checked }),
          "aria-label": "\u81EA\u52A8\u5B89\u88C5\u66F4\u65B0"
        }),
        "\u81EA\u52A8\u5B89\u88C5\u66F4\u65B0"
      ),
      h(HelpTip, {
        title: "\u81EA\u52A8\u5B89\u88C5\u66F4\u65B0",
        children: "\u4EC5\u5728\u81EA\u52A8\u68C0\u67E5\u5F00\u542F\u3001\u53D1\u73B0\u672A\u9501\u5B9A\u7684\u65B0\u6B63\u5F0F\u7248\u65F6\u5B89\u88C5\u3002\u5B89\u88C5\u524D\u5907\u4EFD\u3001\u6821\u9A8C\u53D1\u884C\u5305\uFF1B\u5931\u8D25\u4E0D\u81EA\u52A8\u5207\u6362\u6765\u6E90\u3002\u5B89\u88C5\u540E\u7B49\u5F85\u4F60\u624B\u52A8\u91CD\u542F\uFF0C\u4E0D\u4F1A\u81EA\u52A8\u91CD\u542F DSH\u3002"
      })
    ),
    h(
      "p",
      { className: "dshpp-hint" },
      status.reconciliationError ? "\u5B89\u88C5\u72B6\u6001\u5F85\u6838\u5BF9\uFF0C\u81EA\u52A8\u5B89\u88C5\u5DF2\u6682\u505C\u3002" : status.restartRequired ? `\u78C1\u76D8\u7248\u672C ${status.pendingVersion}\uFF0C\u5F53\u524D\u8FD0\u884C ${status.runningVersion || "\u672A\u77E5"}\uFF1B\u7B49\u5F85\u4F60\u624B\u52A8\u91CD\u542F DSH\u3002` : !value.autoCheck ? "\u81EA\u52A8\u68C0\u67E5\u5DF2\u5173\u95ED\uFF0C\u81EA\u52A8\u5B89\u88C5\u6682\u505C\u3002" : status.checkedAt ? `\u4E0A\u6B21\u68C0\u67E5\uFF1A${new Date(status.checkedAt).toLocaleString()}${status.hasUpdate ? ` \xB7 \u53EF\u7528\u7248\u672C ${status.availableVersion}` : ""}` : "\u542F\u52A8\u540E\u81EA\u52A8\u68C0\u67E5\uFF1B\u5B89\u88C5\u540E\u4EC5\u63D0\u793A\u624B\u52A8\u91CD\u542F\u3002"
    ),
    [
      ...new Set(
        [
          status.reconciliationError,
          status.error,
          status.installError,
          error
        ].filter(Boolean)
      )
    ].map((message) => h("p", { key: message, role: "alert" }, message))
  );
}
function UpdateChannelDialog({ value, onClose, onSaved }) {
  const tr = useText();
  const [proxy, setProxy] = useState(value?.proxyUrl || "");
  const [mirror, setMirror] = useState(value?.mirrorUrl || "");
  const [token, setToken] = useState("");
  const [clearToken, setClearToken] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const proxyRef = useRef(null);
  const hasToken = !!value?.hasGithubToken;
  useEffect(() => {
    try {
      proxyRef.current?.focus?.();
    } catch {
    }
  }, []);
  useEffect(() => {
    if (typeof document === "undefined" || !document.addEventListener)
      return void 0;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      onClose();
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [onClose]);
  async function save() {
    if (saving) return;
    const next = {};
    if (mirror.trim() !== (value?.mirrorUrl || ""))
      next.mirrorUrl = mirror.trim();
    if (proxy.trim() !== (value?.proxyUrl || "")) next.proxyUrl = proxy.trim();
    if (clearToken) next.clearGithubToken = true;
    else if (token.trim()) next.githubToken = token.trim();
    setSaving(true);
    setError("");
    try {
      const result = await apiJson("/dsh-purge/community", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ op: "preferences", value: next })
      });
      assertMaintenanceResult(result);
      onSaved(result.update_preferences);
      onClose();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }
  return h(
    "div",
    {
      className: "dshpp-updch-mask",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": tr("updch.title", "\u66F4\u65B0\u901A\u9053\uFF1A\u4EE3\u7406\u4E0E GitHub \u5BC6\u94A5"),
      onClick: (e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }
    },
    h(
      "div",
      { className: "dshpp-updch-card" },
      h(
        "h4",
        { className: "dshpp-updch-title" },
        tr("updch.title", "\u66F4\u65B0\u901A\u9053\uFF1A\u4EE3\u7406\u4E0E GitHub \u5BC6\u94A5")
      ),
      h(
        "p",
        { className: "dshpp-hint" },
        tr(
          "updch.scope",
          "\u8FD9\u91CC\u7684\u4EE3\u7406\u4E0E\u5BC6\u94A5\u53EA\u4F5C\u7528\u4E8E\u672C\u63D2\u4EF6\u7684\u66F4\u65B0\u68C0\u67E5\u4E0E\u4E0B\u8F7D\u901A\u9053\uFF0C\u4E0D\u5F71\u54CD\u5176\u5B83\u6A21\u578B\u5382\u5546\u7684\u8BF7\u6C42\uFF0C\u4E5F\u4E0D\u5199\u5165\u5BBF\u4E3B\u8FDB\u7A0B\u73AF\u5883\u3002\u7559\u7A7A\u7EE7\u627F\u5DF2\u6709\u66F4\u65B0\u4EE3\u7406\u73AF\u5883\u3002"
        )
      ),
      h(
        "label",
        { className: "dshpp-updch-label" },
        h("span", null, "GitHub \u955C\u50CF\uFF08\u53EF\u9009\uFF09"),
        h("input", {
          type: "text",
          value: mirror,
          placeholder: "https://\u955C\u50CF\u4E3B\u673A/",
          onChange: (e) => setMirror(e.target.value),
          disabled: saving
        }),
        h(
          "small",
          null,
          "\u7528\u4E8E\u67E5\u8BE2\u4E0E\u4E0B\u8F7D\uFF1B\u4E0D\u53D1\u9001 GitHub \u5BC6\u94A5\u3002\u5B89\u88C5\u4ECD\u987B\u4ECE GitHub \u83B7\u53D6\u5B98\u65B9\u6821\u9A8C\u503C\uFF0C\u53EF\u4F7F\u7528\u66F4\u65B0\u4EE3\u7406\u3002\u7559\u7A7A\u5173\u95ED\u955C\u50CF\u3002"
        )
      ),
      h(
        "label",
        { className: "dshpp-updch-label" },
        h("span", null, tr("updch.proxy", "\u4EE3\u7406\u5730\u5740")),
        h("input", {
          ref: proxyRef,
          type: "text",
          className: "dshpp-field dshpp-updch-field",
          "aria-label": tr("updch.proxy", "\u4EE3\u7406\u5730\u5740"),
          value: proxy,
          disabled: saving,
          placeholder: tr("updch.proxy.ph", "socks5://127.0.0.1:60808"),
          spellCheck: false,
          autoComplete: "off",
          onChange: (e) => setProxy(e.target.value)
        })
      ),
      h(
        "p",
        { className: "dshpp-hint" },
        tr(
          "updch.proxy.hint",
          "\u652F\u6301 http:// / https:// / socks5:// \u524D\u7F00\uFF0C\u4F8B\u5982 http://127.0.0.1:7890\u3002\u7559\u7A7A\u7EE7\u627F\u5DF2\u6709\u66F4\u65B0\u4EE3\u7406\u73AF\u5883\u3002"
        )
      ),
      h(
        "label",
        { className: "dshpp-updch-label" },
        h("span", null, tr("updch.token", "GitHub \u5BC6\u94A5")),
        h("input", {
          type: "password",
          className: "dshpp-field dshpp-updch-field",
          "aria-label": tr("updch.token", "GitHub \u5BC6\u94A5"),
          value: token,
          disabled: saving || clearToken,
          placeholder: tr(
            "updch.token.ph",
            "\u53EF\u9009\uFF1A\u63D0\u9AD8 GitHub API \u989D\u5EA6\uFF0C\u7559\u7A7A\u5219\u4E0D\u4FEE\u6539"
          ),
          spellCheck: false,
          autoComplete: "off",
          onChange: (e) => setToken(e.target.value)
        })
      ),
      h(
        "p",
        { className: "dshpp-hint" },
        hasToken ? tr(
          "updch.token.set",
          "\u672C\u673A\u5DF2\u914D\u7F6E\u5BC6\u94A5\u3002\u8F93\u5165\u6846\u59CB\u7EC8\u4E3A\u7A7A\uFF0C\u7559\u7A7A\u4FDD\u5B58\u8868\u793A\u4FDD\u6301\u4E0D\u53D8\u3002"
        ) : tr("updch.token.unset", "\u672C\u673A\u5C1A\u672A\u914D\u7F6E\u5BC6\u94A5\u3002\u7559\u7A7A\u8868\u793A\u4E0D\u914D\u7F6E\u3002")
      ),
      hasToken ? h(
        "label",
        { className: "dshpp-updch-check" },
        h("input", {
          type: "checkbox",
          checked: clearToken,
          disabled: saving,
          "aria-label": tr("updch.token.clear", "\u6E05\u9664\u5DF2\u4FDD\u5B58\u7684\u5BC6\u94A5"),
          onChange: (e) => setClearToken(!!e.target.checked)
        }),
        h("span", null, tr("updch.token.clear", "\u6E05\u9664\u5DF2\u4FDD\u5B58\u7684\u5BC6\u94A5"))
      ) : null,
      error ? h("p", { role: "alert" }, error) : null,
      h(
        "div",
        { className: "dshpp-updch-ops" },
        h(
          Btn,
          { disabled: saving, onClick: onClose },
          tr("updch.cancel", "\u53D6\u6D88")
        ),
        h(
          Btn,
          { kind: "primary", disabled: saving, onClick: save },
          saving ? tr("updch.saving", "\u4FDD\u5B58\u4E2D\u2026") : tr("updch.save", "\u4FDD\u5B58")
        )
      )
    )
  );
}
var preferenceListeners = /* @__PURE__ */ new Set();
function publishPreferences(next) {
  for (const receive of preferenceListeners) receive(next);
}
function CommunityMaintenance({ localVersion = "" } = {}) {
  const [value, setValue] = useState(null), [notice, setNotice] = useState(""), [busy, setBusy] = useState(false), [selected, setSelected] = useState(""), [releases, setReleases] = useState(null), [release, setRelease] = useState("");
  const [listState, setListState] = useState("loading"), [listError, setListError] = useState("");
  const [channelOpen, setChannelOpen] = useState(false);
  const tr = useText();
  const mounted = useRef(false), generation = useRef(0), running = useRef(false);
  const latestSave = useRef(null);
  const load = useCallback(async () => {
    const previousSave = latestSave.current;
    const request = ++generation.current;
    setListState("loading");
    setListError("");
    try {
      const result = await apiJson("/dsh-purge/community");
      assertMaintenanceResult(result);
      if (!Array.isArray(result.backups)) throw new Error("\u5907\u4EFD\u5217\u8868\u54CD\u5E94\u65E0\u6548");
      if (!mounted.current || request !== generation.current) return;
      setValue(
        previousSave === latestSave.current ? result : { ...result, update_preferences: latestSave.current }
      );
      setSelected(
        (current) => result.backups.some((b) => b.id === current) ? current : ""
      );
      setListState("ready");
    } catch (e) {
      if (!mounted.current || request !== generation.current) return;
      setListError(e.message);
      setListState("error");
    }
  }, []);
  useEffect(() => {
    mounted.current = true;
    const receive = (next) => {
      latestSave.current = next;
      setValue(
        (current) => current && { ...current, update_preferences: next }
      );
    };
    preferenceListeners.add(receive);
    load();
    return () => {
      preferenceListeners.delete(receive);
      mounted.current = false;
      generation.current++;
    };
  }, [load]);
  async function run(op) {
    if (running.current) return;
    if (op === "rollback" && !window.confirm(
      "\u53EA\u56DE\u6EDA Purge \u63D2\u4EF6\u53CA\u5176\u5165\u53E3\uFF0C\u4FDD\u7559\u5F53\u524D\u63D0\u793A\u8BCD\u548C\u8BBE\u7F6E\uFF1B\u5B8C\u6210\u540E\u9700\u91CD\u542F DSH \u8FDB\u7A0B\uFF1B\u4EC5\u5237\u65B0\u6D4F\u89C8\u5668\u4E0D\u4F1A\u52A0\u8F7D\u65B0\u7248\u540E\u7AEF\u3002\u7EE7\u7EED\uFF1F"
    ))
      return;
    if (op === "update" && !window.confirm(
      "\u5C06\u5148\u5907\u4EFD\uFF0C\u518D\u5B89\u88C5\u6240\u9009\u793E\u533A\u6B63\u5F0F\u7248\uFF1B\u4E0D\u4F1A\u91CD\u65B0\u5E94\u7528\u5BBF\u4E3B\u8865\u4E01\u3002\u5B89\u88C5\u540E\u8BF7\u91CD\u542F DSH \u8FDB\u7A0B\uFF1B\u4EC5\u5237\u65B0\u6D4F\u89C8\u5668\u4E0D\u4F1A\u52A0\u8F7D\u65B0\u7248\u540E\u7AEF\u3002\u7EE7\u7EED\uFF1F"
    ))
      return;
    running.current = true;
    setBusy(true);
    setNotice("\u5904\u7406\u4E2D\u2026");
    try {
      const r = await apiJson("/dsh-purge/community", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ op, id: selected, ref: release })
      });
      assertMaintenanceResult(r);
      if (!mounted.current) return;
      if (op === "check") {
        if (!Array.isArray(r.versions)) throw new Error("\u53D1\u884C\u5217\u8868\u54CD\u5E94\u65E0\u6548");
        setReleases(r.versions.filter((v) => v.asset));
        setRelease(r.versions.find((v) => v.asset)?.ref || "");
        setNotice(
          r.degraded ? `${r.degraded}\uFF1B${r.stale ? "\u5F53\u524D\u663E\u793A\u7F13\u5B58\u5217\u8868\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5" : "\u5DF2\u663E\u793A\u5907\u7528\u5217\u8868"}` : r.error ? `\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${r.error}` : r.hasUpdate ? `\u53D1\u73B0\u65B0\u7248\u672C ${r.remoteVersion}` : "\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u6B63\u5F0F\u7248"
        );
      } else {
        setNotice(maintenanceNotice(op, r));
      }
    } catch (e) {
      if (mounted.current)
        setNotice(
          e.message === "timeout" ? "\u7EF4\u62A4\u8BF7\u6C42\u8D85\u65F6\uFF0C\u64CD\u4F5C\u53EF\u80FD\u4ECD\u5728\u6267\u884C\uFF1B\u8BF7\u5148\u5237\u65B0\u72B6\u6001\uFF0C\u52FF\u91CD\u590D\u63D0\u4EA4\u3002" : e.message
        );
    } finally {
      if (op !== "check" && mounted.current) await load();
      running.current = false;
      if (mounted.current) setBusy(false);
    }
  }
  return h(
    "section",
    { className: "dshpp-panel", "aria-label": "\u793E\u533A\u7248\u7EF4\u62A4" },
    h(
      "div",
      { className: "dshpp-maint-head" },
      h("h3", null, "\u7EF4\u62A4\uFF1A\u66F4\u65B0\u4E0E\u672C\u673A\u5907\u4EFD"),
      localVersion ? h(
        "span",
        { className: "dshpp-maint-ver" },
        "\u672C\u673A v" + localVersion,
        h("b", null, "\u5F53\u524D")
      ) : null
    ),
    // 通道现状摘要：代理是否直连、密钥是否已配置（密钥明文永不回显）。
    // 入口按钮不在这里，它跟「自动检查更新」放在同一行。
    value ? h(
      "p",
      { className: "dshpp-hint" },
      (value.update_preferences?.proxyUrl ? tr("updch.state.proxy", "\u66F4\u65B0\u901A\u9053\u4EE3\u7406\uFF1A") + value.update_preferences.proxyUrl : tr("updch.state.direct", "\u66F4\u65B0\u901A\u9053\uFF1A\u7EE7\u627F\u73AF\u5883\u6216\u7CFB\u7EDF\u4EE3\u7406")) + " \xB7 " + (value.update_preferences?.hasGithubToken ? tr("updch.state.token.on", "GitHub \u5BC6\u94A5\u5DF2\u914D\u7F6E") : tr("updch.state.token.off", "\u672A\u914D\u7F6E GitHub \u5BC6\u94A5"))
    ) : null,
    h(UpdatePreferences, {
      value: value?.update_preferences,
      status: value?.update_status,
      onSaved: publishPreferences,
      onOpenChannel: () => setChannelOpen(true)
    }),
    h(
      "div",
      { className: "dshpp-row" },
      h(Btn, { disabled: busy, onClick: () => run("check") }, "\u68C0\u67E5\u793E\u533A\u7248\u66F4\u65B0"),
      h(
        Btn,
        {
          disabled: busy,
          onClick: async () => {
            try {
              const r = await apiJson("/dsh-purge/audit?limit=10");
              const lines = (r.entries || []).map(
                (x) => `${new Date(x.at).toLocaleString()}  ${x.event}  ${JSON.stringify(
                  Object.fromEntries(
                    Object.entries(x).filter(
                      ([k]) => !["at", "event", "pid"].includes(k)
                    )
                  )
                )}`
              );
              setNotice(lines.length ? lines.join("\n") : "\u8FD8\u6CA1\u6709\u52A8\u4F5C\u8BB0\u5F55");
            } catch (e) {
              setNotice(e.message);
            }
          }
        },
        "\u6700\u8FD1\u52A8\u4F5C"
      ),
      h(
        "a",
        {
          href: "https://github.com/kingcharleslzy-ai/dsh-purge/releases",
          target: "_blank",
          rel: "noreferrer"
        },
        "\u53D1\u884C\u8BB0\u5F55"
      )
    ),
    releases?.length ? h(
      "div",
      { className: "dshpp-row" },
      h(
        "select",
        {
          "aria-label": "\u9009\u62E9\u793E\u533A\u53D1\u884C\u7248\u672C",
          value: release,
          onChange: (e) => setRelease(e.target.value),
          disabled: busy
        },
        releases.map(
          (r) => h("option", { key: r.ref, value: r.ref }, r.label)
        )
      ),
      h(
        Btn,
        { disabled: busy || !release, onClick: () => run("update") },
        "\u5B89\u88C5\u6240\u9009\u7248\u672C"
      )
    ) : null,
    h("h3", { style: { marginTop: 20 } }, "\u672C\u673A\u5907\u4EFD"),
    h(
      Btn,
      { disabled: busy || listState === "loading", onClick: load },
      "\u5237\u65B0\u5907\u4EFD\u5217\u8868"
    ),
    listState === "loading" ? h("p", { role: "status" }, "\u6B63\u5728\u8BFB\u53D6\u5907\u4EFD\u2026") : null,
    listState === "error" ? h("p", { role: "alert" }, `\u8BFB\u53D6\u5907\u4EFD\u5931\u8D25\uFF1A${listError}`) : null,
    listState === "ready" && !value.backups.length ? h("p", { role: "status" }, "\u6682\u65E0\u5907\u4EFD") : null,
    h(
      "div",
      { className: "dshpp-row" },
      h(Btn, { disabled: busy, onClick: () => run("backup") }, "\u7ACB\u5373\u5907\u4EFD"),
      h(
        "select",
        {
          "aria-label": "\u9009\u62E9\u56DE\u6EDA\u5907\u4EFD",
          value: selected,
          onChange: (e) => setSelected(e.target.value),
          disabled: busy || listState !== "ready"
        },
        h("option", { value: "" }, "\u9009\u62E9\u5907\u4EFD"),
        ...(value?.backups || []).map(
          (b) => h(
            "option",
            { key: b.id, value: b.id },
            `${new Date(b.created_at).toLocaleString()} \xB7 ${b.plugins.map((p) => p.version).join(" / ")}`
          )
        )
      ),
      h(
        Btn,
        {
          disabled: busy || !selected || listState !== "ready",
          onClick: () => run("rollback")
        },
        "\u56DE\u6EDA\u63D2\u4EF6"
      )
    ),
    h(
      "p",
      { className: "dshpp-hint" },
      "\u5907\u4EFD\u53EA\u4FDD\u5B58\u5728\u672C\u673A\u3002\u56DE\u6EDA\u4FDD\u7559\u5F53\u524D\u63D0\u793A\u8BCD\u3001\u89C4\u5219\u548C\u5176\u4ED6\u63D2\u4EF6\u8BBE\u7F6E\uFF1B\u5B89\u88C5\u6216\u56DE\u6EDA\u540E\u9700\u8981\u91CD\u542F DSH \u8FDB\u7A0B\uFF1B\u4EC5\u5237\u65B0\u6D4F\u89C8\u5668\u4E0D\u4F1A\u52A0\u8F7D\u65B0\u7248\u540E\u7AEF\u3002"
    ),
    notice ? h("p", { role: "status" }, notice) : null,
    // 对话框挂在面板内部，靠固定定位脱离容器，不依赖 portal。
    channelOpen && value ? h(UpdateChannelDialog, {
      value: value.update_preferences,
      onClose: () => setChannelOpen(false),
      onSaved: (next) => {
        publishPreferences(next);
        setNotice(
          tr("updch.saved", "\u66F4\u65B0\u901A\u9053\u5DF2\u4FDD\u5B58\uFF0C\u4E0B\u4E00\u6B21\u68C0\u67E5\u66F4\u65B0\u5373\u751F\u6548\u3002")
        );
      }
    }) : null
  );
}

// src/components/page.js
var TABS = [
  ["status", "\u72B6\u6001", "\u5BBF\u4E3B\u517C\u5BB9\u3001\u8865\u4E01\u3001\u7834\u7532\u81EA\u68C0"],
  ["presets", "\u9884\u8BBE", "\u9009\u62E9\u542F\u7528 Purge \u7684 Agent \u9884\u8BBE"],
  ["prompt", "\u63D0\u793A\u8BCD", "\u6CE8\u5165\u6B63\u6587\u4E0E\u7834\u7532\u5F3A\u5316\u6BB5"],
  ["rules", "\u89C4\u5219", "\u89C4\u5219\u96C6\u4E0E\u5DE5\u4F5C\u533A\u7B56\u7565"],
  ["skills", "\u6280\u80FD", "DSH \u6280\u80FD\u76EE\u5F55"]
];
function PurgeGlyph({ size = 18 } = {}) {
  return h(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.6,
      "aria-hidden": true
    },
    h("path", { d: "M12 3l7 3v6c0 4.2-2.9 7.4-7 9-4.1-1.6-7-4.8-7-9V6l7-3z" }),
    h("path", { d: "M9.5 12.2l1.8 1.8 3.4-3.6" })
  );
}
function StatusStrip({ info }) {
  const t = useT();
  const evidence = patchEvidence(info);
  const counts = evidence.kind === "detail" ? patchGroupCounts(evidence.rows) : null;
  const compat = info?.compatibility || {};
  const level = compat.level || "";
  const ok = level === "qualified";
  return h(
    "div",
    { className: "dshpp-strip" },
    h(
      "span",
      { className: "dshpp-strip-item" },
      h("i", {
        className: "dshpp-dot " + (ok ? "is-ok" : level ? "is-warn" : "")
      }),
      "DSH ",
      h("b", null, compat.host_version || "\u2026"),
      compat.cli_version && compat.cli_version !== "unknown" && compat.cli_version !== compat.host_version ? h("small", null, " \xB7 CLI ", compat.cli_version) : null
    ),
    h(
      "span",
      { className: "dshpp-strip-item" },
      "\u517C\u5BB9\u7EA7\u522B ",
      h(
        "b",
        null,
        level ? compatibilityLevelText(t, level) : info?.ok === false ? "\u8BFB\u53D6\u5931\u8D25" : "\u68C0\u6D4B\u4E2D"
      ),
      h(
        HelpTip,
        { title: "\u517C\u5BB9\u7EA7\u522B" },
        compat.message || "\u8BFB\u53D6\u5BBF\u4E3B\u7EC4\u4EF6\u7248\u672C\u540E\u7ED9\u51FA\u7ED3\u8BBA\u3002qualified \u8868\u793A\u8BE5 DSH \u7248\u672C\u7684\u8865\u4E01\u951A\u70B9\u5DF2\u9010\u6761\u56DE\u5F52\u3002"
      )
    ),
    h(
      "span",
      { className: "dshpp-strip-item" },
      "\u78C1\u76D8\u5199\u5165\u8BA1\u6570 ",
      h(
        "b",
        null,
        counts ? `${counts.applied}/${counts.denom}` : t("evidence." + evidence.kind),
        counts?.na > 0 ? ` \xB7 ${counts.na} \u6761\u672C\u673A\u4E0D\u9002\u7528` : ""
      ),
      h(
        HelpTip,
        { title: "\u5BBF\u4E3B\u8865\u4E01" },
        "\u4EC5\u6709\u9010\u6761\u660E\u7EC6\u65F6\u7EDF\u8BA1\u5B9E\u9645\u5199\u5165\u6570\u3002\u90E8\u5206\u751F\u6548\u3001\u7F3A\u5931\u6216\u65E0\u6CD5\u8BFB\u53D6\u5747\u4E0D\u7B97\u5DF2\u5199\u5165\u3002"
      )
    ),
    h(
      "span",
      { className: "dshpp-strip-item" },
      "\u63D2\u4EF6 ",
      h("b", null, info?.plugin_version || "1.8.16-clean.1")
    )
  );
}
function LiangshenNotice({ info }) {
  const result = info?.liangshen_prompt;
  if (!result?.files?.length) return null;
  const labels = {
    already: "\u5DF2\u5199\u5165\uFF0C\u91CD\u542F\u540E\u751F\u6548",
    pending: "\u5F85\u5E94\u7528\uFF0C\u5F53\u524D\u8FC7\u6EE4\u6761\u4EF6\u53EF\u80FD\u4E22\u5F03 Purge \u6BB5\u843D",
    pattern_miss: "\u8FC7\u6EE4\u6761\u4EF6\u4E0D\u5339\u914D",
    error: "\u6587\u4EF6\u68C0\u67E5\u5931\u8D25"
  };
  return h(
    "details",
    {
      className: result.status === "already" ? "dshpp-layout-details" : "dshpp-warn",
      open: result.ok === false
    },
    h(
      "summary",
      null,
      "\u6881\u795E\u63D0\u793A\u8BCD\u8FC7\u6EE4 \xB7 ",
      labels[result.status] || result.status
    ),
    result.files.map(
      (row) => h(
        "p",
        { className: "dshpp-note", key: row.file },
        [labels[row.status] || row.status, row.file, row.error].filter(Boolean).join(" \xB7 ")
      )
    )
  );
}
function LayoutNotice({ info }) {
  if (!info || !info.asar_still_sealed && !info.host_layout && !info.asar_handoff)
    return null;
  if (info.host_layout?.family === "tauri") {
    return h(
      "p",
      { className: "dshpp-note", role: "status" },
      info.host_layout.note
    );
  }
  const sealed = info.asar_still_sealed === true;
  const note = info.host_layout?.note || "\u76EE\u6807\u78C1\u76D8\u4ECD\u6709 app.asar\uFF1B\u5F53\u524D\u8FDB\u7A0B\u52A0\u8F7D\u6765\u6E90\u5C1A\u672A\u786E\u8BA4\u3002";
  const phase = info.asar_handoff?.phase;
  const retry = info.paused || info.runtime_only || info.resume_restart_required ? "\u8BF7\u5148\u68C0\u67E5\u5BBF\u4E3B\u8BCA\u65AD" : "\u786E\u8BA4\u5F53\u524D\u684C\u9762\u5B9E\u4F8B\u540E\uFF0C\u70B9\u300C\u5E94\u7528\u300D\u91CD\u65B0\u5B89\u6392\u6362\u5305";
  const action = {
    not_scheduled: "\u5C1A\u672A\u5B89\u6392\u6362\u5305\u3002\u70B9\u300C\u5E94\u7528\u300D\u540E\u4F1A\u5148\u6821\u9A8C\u89E3\u5305\u7ED3\u679C\uFF0C\u6821\u9A8C\u901A\u8FC7\u540E\u624D\u4F1A\u5B89\u6392\u6362\u5305",
    archive_reappeared: "\u5F52\u6863\u518D\u6B21\u51FA\u73B0\uFF0C\u65E7\u6362\u5305\u8BB0\u5F55\u4E0D\u4EE3\u8868\u5F53\u524D\u5DF2\u5B8C\u6210",
    backup_missing: "\u539F\u5F52\u6863\u5907\u4EFD\u7F3A\u5931\uFF0C\u8BF7\u68C0\u67E5\u8BCA\u65AD",
    unknown_target: "\u76EE\u6807\u5B9E\u4F8B\u672A\u786E\u5B9A",
    unreadable: "\u6362\u5305\u8BB0\u5F55\u4E0D\u53EF\u8BFB\uFF0C\u8BF7\u68C0\u67E5\u8BCA\u65AD",
    starting: "\u5DF2\u8BF7\u6C42\u542F\u52A8\uFF0C\u52A9\u624B\u5C1A\u672A\u786E\u8BA4\u5C31\u7EEA\u3002\u8BF7\u4FDD\u6301 DSH \u6253\u5F00",
    ready: "\u52A9\u624B\u5DF2\u5C31\u7EEA\uFF0C\u6B63\u5728\u6821\u9A8C\u5F52\u6863\u3002\u8BF7\u5148\u4E0D\u8981\u9000\u51FA",
    waiting_for_quit: "\u7B49\u5F85\u5B8C\u6574\u9000\u51FA\uFF08macOS \u7528 \u2318Q\uFF0CWindows \u4ECE\u7CFB\u7EDF\u6258\u76D8\u9000\u51FA\uFF09\u3002\u8BF7\u52FF\u4F7F\u7528\u5E94\u7528\u5185\u91CD\u542F\uFF0C\u7B49\u6362\u5305\u5B8C\u6210\u540E\u518D\u624B\u52A8\u6253\u5F00",
    waiting_for_unlock: "\u7B49\u5F85\u5F52\u6863\u89E3\u9501\uFF0C\u8BF7\u52FF\u91CD\u5F00 DSH",
    moving: "\u6B63\u5728\u4FDD\u7559\u539F\u5F52\u6863\uFF0C\u8BF7\u52FF\u91CD\u5F00 DSH",
    complete: "\u6362\u5305\u5B8C\u6210\uFF0C\u8BF7\u624B\u52A8\u6253\u5F00 DSH",
    already_unsealed: "\u5F52\u6863\u5DF2\u79FB\u8D70\uFF0C\u8BF7\u624B\u52A8\u6253\u5F00 DSH",
    failed: "\u6362\u5305\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u4E0B\u65B9\u539F\u56E0\u548C\u5BBF\u4E3B\u8BCA\u65AD",
    expired: "\u6362\u5305\u5DF2\u8FC7\u671F\u3002" + retry,
    helper_stopped: "\u52A9\u624B\u5DF2\u505C\u6B62\u6216\u672A\u786E\u8BA4\u542F\u52A8\uFF0C\u8BF7\u6838\u5BF9\u542F\u52A8\u65E5\u5FD7\u3002" + retry
  }[phase];
  const handoff = phase ? ` \u6362\u5305\u72B6\u6001\uFF1A${action || phase}\u3002` : "";
  const failure = info.asar_handoff?.error;
  const detail = info.asar_handoff?.detail ? ` \u8BE6\u60C5\uFF1A${info.asar_handoff.detail}${failure?.win32_code != null ? `\uFF08Windows \u9519\u8BEF ${failure.win32_code}\uFF09` : ""}` : "";
  const layout = info.host_layout;
  if (info.ok !== false && info.surface === "web" && layout?.disk?.surface === "web" && layout.state === "unknown_runtime" && layout.process?.entry_layout === "unknown" && layout.process.matches_target === null && layout.disk.archive_exists === null && layout.disk.unpacked_exists === null && !info.desktop_exe && !info.desktop_install && !sealed && !layout.errors?.length && info.asar_handoff?.phase === "unknown_target" && !info.asar_handoff.error && !info.asar_handoff.detail) {
    return h(
      "details",
      { className: "dshpp-layout-details" },
      h("summary", null, "\u6362\u5305\u72B6\u6001\uFF1A\u4E0D\u9002\u7528\uFF08Web \u5BBF\u4E3B\uFF09"),
      h(
        "p",
        { className: "dshpp-note" },
        "Web \u670D\u52A1\u65E0\u9700\u684C\u9762\u5F52\u6863\u6362\u5305\u3002\u539F\u59CB\u8BCA\u65AD\uFF1A",
        layout.state,
        " / ",
        info.asar_handoff.phase
      )
    );
  }
  const confirmed = info.host_layout?.state === "unpacked_entry" && info.host_layout?.process?.matches_target === true && info.host_layout?.disk?.archive_exists === false;
  const diskNote = info.host_layout?.disk?.archive_exists === true ? " \u76EE\u6807\u78C1\u76D8\u4ECD\u6709 app.asar\u3002" : "";
  const failed = [
    "failed",
    "expired",
    "helper_stopped",
    "unreadable",
    "backup_missing"
  ].includes(phase);
  const warning = failed && (sealed || layout?.disk?.archive_exists) ? layout?.state === "archive_entry" && layout.process?.matches_target === true ? " \u6362\u5305\u672A\u5B8C\u6210\u3002\u5F53\u524D\u670D\u52A1\u4ECE app.asar \u542F\u52A8\uFF0Capp/ \u7684\u78C1\u76D8\u5199\u5165\u8BA1\u6570\u4E0D\u80FD\u7B97\u4F5C\u672C\u6B21\u5DF2\u52A0\u8F7D\u3002" : " \u6362\u5305\u672A\u5B8C\u6210\u3002\u5F53\u524D\u65E0\u6CD5\u786E\u8BA4\u5DF2\u52A0\u8F7D app/ \u4E2D\u7684\u4FEE\u6539\uFF0C\u8BF7\u52FF\u4EE5\u78C1\u76D8\u5199\u5165\u8BA1\u6570\u5224\u65AD\u3002" : "";
  if (sealed || failed || !confirmed || layout?.disk?.runtime_link !== void 0 && layout.disk.runtime_link !== false) {
    return h(
      "p",
      { className: "dshpp-warn", role: "status" },
      handoff,
      note,
      diskNote,
      warning,
      detail
    );
  }
  return h(
    "details",
    { className: "dshpp-layout-details" },
    h("summary", null, "\u2713 \u5DF2\u4ECE\u89E3\u5305\u76EE\u5F55\u542F\u52A8\uFF08\u6362\u5305\u5B8C\u6210\uFF09"),
    h("p", { className: "dshpp-note" }, note, diskNote, handoff, detail)
  );
}
function VersionNotice({ info }) {
  if (info && info.ok === false) {
    return h(
      "p",
      { className: "dshpp-warn", role: "status" },
      `\u72B6\u6001\u8BFB\u53D6\u5931\u8D25\uFF1A${info.error || "\u63A5\u53E3\u4E0D\u53EF\u7528"}\u3002\u5F53\u524D\u5BBF\u4E3B\u4E0E\u8865\u4E01\u72B6\u6001\u672A\u77E5\uFF0C\u8BF7\u70B9\u300C\u5237\u65B0\u300D\u91CD\u8BD5\uFF1B\u6301\u7EED\u5931\u8D25\u65F6\u8BF7\u63D0\u4F9B\u64CD\u4F5C\u7CFB\u7EDF\u3001DSH/\u63D2\u4EF6\u7248\u672C\u548C\u6B64\u9519\u8BEF\u3002`
    );
  }
  const backend = info?.plugin_version;
  if (!backend || backend === "1.8.16-clean.1") return null;
  return h(
    "p",
    { className: "dshpp-warn", role: "status" },
    `\u5B98\u65B9\u7248\u672C ${backend}\uFF1B\u754C\u9762 ${"1.8.16-clean.1"}\u3002\u4E24\u8005\u4E0D\u4E00\u81F4\u65F6\u8BBE\u7F6E\u53EF\u80FD\u4E0D\u751F\u6548\uFF0C\u8BF7\u66F4\u65B0\u5230\u540C\u4E00\u7248\u672C\u540E\u91CD\u542F DSH\u3002`
  );
}
function PurgePage() {
  const t = useT();
  const [tab, setTab] = useState("status");
  const [visited, setVisited] = useState({ status: true });
  const [info, setInfo] = useState(null);
  const limited = info?.paused || info?.resume_restart_required;
  const select = (id) => {
    setTab(id);
    setVisited((v) => Object.assign({}, v, { [id]: true }));
  };
  const mergeInfo = useCallback((s) => {
    if (!s) return;
    setInfo(s);
    if (s.paused || s.resume_restart_required) {
      setTab("status");
      setVisited({ status: true });
    }
  }, []);
  const active = TABS.find((row) => row[0] === tab) || TABS[0];
  return h(
    "div",
    { className: "dshpp-page" },
    h("style", null, base_default + native_default + page_default),
    h(
      "header",
      { className: "dshpp-page-head" },
      h("span", { className: "dshpp-page-glyph" }, h(PurgeGlyph, { size: 20 })),
      h(
        "div",
        { className: "dshpp-page-title" },
        h("h1", null, "Purge"),
        h(
          "p",
          null,
          active[2],
          true ? h(
            "span",
            { className: "dshpp-page-ver" },
            "\u793E\u533A\u7248 1.8.16-clean.1"
          ) : null
        )
      )
    ),
    h(VersionNotice, { info }),
    h(LayoutNotice, { info }),
    !limited && tab === "status" && h(LiangshenNotice, { info }),
    h(
      "nav",
      { className: "dshpp-page-tabs", role: "tablist" },
      (limited ? TABS.slice(0, 1) : TABS).map(
        ([id, label]) => h(
          "button",
          {
            key: id,
            type: "button",
            role: "tab",
            "aria-selected": tab === id ? "true" : "false",
            className: tab === id ? "is-on" : "",
            onClick: () => select(id)
          },
          label
        )
      )
    ),
    h(
      "div",
      { className: "dshpp-page-body" },
      h(
        "div",
        { hidden: tab !== "status", className: "dshpp-sec" },
        !limited && !info?.runtime_only && h(StatusStrip, { info }),
        h(PurgifySection, {
          page: "status",
          community: true,
          active: tab === "status",
          onStatus: mergeInfo
        }),
        info?.ok && !limited && !info?.runtime_only && h(StatusExtras, { status: info, onStatus: mergeInfo }),
        info?.ok && !limited && h(CommunityMaintenance, { localVersion: info?.plugin_version || "" })
      ),
      !limited && visited.presets && h(
        "div",
        { hidden: tab !== "presets", className: "dshpp-sec" },
        h(PresetSettings, {
          active: tab === "presets",
          onStatus: () => select("status")
        })
      ),
      h(
        "div",
        { hidden: tab !== "prompt", className: "dshpp-sec" },
        visited.prompt ? h(PurgifySection, { page: "prompt" }) : null,
        visited.prompt ? h(InjectSettings) : null
      ),
      h(
        "div",
        { hidden: tab !== "rules", className: "dshpp-sec" },
        visited.rules ? h(RulesSection) : null
      ),
      h(
        "div",
        { hidden: tab !== "skills", className: "dshpp-sec" },
        visited.skills ? h(SkillsSection) : null
      )
    ),
    h(
      "footer",
      { className: "dshpp-page-foot" },
      true ? "\u57FA\u4E8E YuJunZhiXue/dsh-purge 1.1.71 \u72EC\u7ACB\u7EF4\u62A4 \xB7 MIT \xB7 \u4FDD\u7559\u539F\u4F5C\u8005\u7F72\u540D" : "\u754C\u9762\u72EC\u7ACB\u7EF4\u62A4 \xB7 \u57FA\u4E8E YuJunZhiXue/dsh-purge 1.1.71\uFF08MIT\uFF09"
    )
  );
}

// src/assets/sidebar-glyph.png
var sidebar_glyph_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAIUUlEQVR42t1baWxVRRT+3uOxtNUWpAWLIkrFBRAlSsRYd0KVRUJ/uIQqVuqCUaNxQYMmRoQQYzRxCQTcFVSIwahEJURFRDEhGkVEDOK+YK0NINTSls8/303Gce599953b1s6yeTe9+bOnHO+OXPOLGcyJNFFqReAwQB2AujoKiaynUyvH4BxAGYD2ADgFz1n6/9+nQ1AJmUNyEio0QCuAlAHoDTg+90AXgLwLIBNANpTR4BkGnkgyVqSq0m28L9pD8nFJKeSPEbPxfrfTNenxNt/clIN9SJZRfIWkq/z/2mHhDyWZLFPG8UCrYVkG8mGAHrZ7gCAJ/TtJLc6hP6G5F0SOheyzQGq20yyvw/N50luIXmb6Bd1JgBFJM8Q8S0OobeRvJvkCDEbtf1HSXaQXO5TXuug2SztOjMOGPk+yEg1x/uMU5J8h+QlJMtjCN3PeK+U6pPkKMe3OZI/CqBPSb7p4GUPycdJni87FBuAw0hWy4i1WkSa9P9lYYlYgA4heQHJZeq9V0mOU3sdJL/3AfJy0f/VAK6C5DQJ3ewAZBHJsyRPaAAyJDc51OwRksNjqFkfkieTnENyA91pGskn9D49wDaQZH3A8PQM8a9W+5skVygABssS75Xajy9A6PkOZprU++eI4UEkT1XZdpK9He3Nl3b8HtKg9pOtWiQ5WiRXKACGGMyWRBC6jOQEkvPEqJl+JHkfyRMdAvYi+bO+u8fRbn/DNlwU4EZducTgYUgcAMry+OIyMbXSodbrSF5BcqRPr3q5Wt+3yZDa5Q+rfJ48DEmuEN2yPHOCskIBKHWUDyV5kyyxndZL6MF+Y85hb1ZLvec5yk9Sux0C8gVDG7z0qfgZ6qhfmjQAx1vEW0k+RfJs9V4moq04zmhrmAOcNRJ4ndHTJaq3xOGhTkgbgAliaIuMXEmBU9H71LtrHeCNNfg4KWCMT5TNaRN/kQCIuhxuBZADsB/A5wD2FrAOGwBgrpbkcwCYy9I+AFYDOADgIQCbfdrYC2ANgN/EV2va+wEZo16hewm3iumdDgFrAVQKgIUhZMha/HXbDREv5QBcqfc7pVFe6g3gYb0/DqCpJ+0IeWkSgGFS3ZetsnvV+z8AuL2nbYnZPfyK1fslAuCAdpLO7YkAHAmgSttdDziMWi2Av7VhuhbACwDO0rDpEQDU6vkPgMsBFFvlqwAcDuBBAH9qH/EDAF8DmJI0EF0BwAoA3wA4BMBj2hm+zgKiRa5xKIAG/VcF4A0An+XZWO32APwEYCSAGgBfAugPYLHcYYPF0z8AngJwhDRgt3aYyw92L9ChCcxYADcA+FYasRTARzKUZmrWxKkUwAIAOw52ALzUDmARgDE6D9gH4HR5A5PHjTKK3wG4vyfMA+y0D8DrsgNvA9hllN0hgABgepzp7sEAQBZAvfz/M8a6YJwxFb5G64/U3SDFCHzK0khHAZio9/f0HCj3BwDLATwd5qAralnWZ56eDZjDp5FmC/T18v0A8KJmgzsBXB/QKWH56xUWgD/kp+Eg+lcKQycH4Gq1uVg91QDgQpWfDGBPSE3+y/r/gHHoui8sAK0Atuu9r1X2tVGPCU6NvYnNmxJ4qX7PlAbkU/usxR8s/jc6wAnVk2f6fF+e4Fn+dG2ArNTvd9Rz6zQMECLmoNxHHo//tqheoMhHA9o0FR0kv5xEmmCsAear3d0ALg057geLny8cgnr8F0cFYLWeMxwTlw/F2KgEhD9aewP7Retm/X96CNX30ijx85YjoGKGJU9oAL5So65FxyeqV5MAAJcZvTxZz3sMIxwm1Ygfl5Clav+rqBEildpJ3eXYGR6ondzGPAce+XJfHVt1aEe3jeS7EWIJIPqNaqPCsSO8S3JU+rXhpwGNWrWVAqh2uML3ZHgmFND7lRqb7coHNO7bI9qPcvHzp1VWLf5/kjyRhkA7gOfE1CyH23lS7zcWAMBcPffLkp8XxKhP8ug/6XDLs8T/c4GgBqjXSCPo4FDH6at3AFoVU/2bjJOduTHaqFLd361AC4hfL5hjZNwIkd6GkFMc5fXGQWVU5quNo7VNEce9l1cExAtMUdnOfHYqH5FZMjDbHEz2FQGSHB2R+TnGkdWAGMKPNgTs6wil2Sa+6wuNERqkhkhysg9AQYENfnm8zhfHxhC+t+hR9O3yycbQLUoiSmyJXNR2R+xO1ginWRkjXiiO+1xphL1kHcEW28XvkqTC5IZYsTx2ebkMGknWpRzZWWeE2biCKablOw2OGyc43zBarqCJiQbhupSFp+i5Qmk8r3J/0oGSfYxxtzBEEGNdisLX+nzzmso/jjK8ojAxJkQgswnCjISEnxFC+IuNb8akGSq70CA0IgQIy31ifsPk/qqfT/gqY86/MO1Y4axUzLMHfrPAGsMw7iU5KSKdSarnGbwan++GG0FTy+JEkcfpmQpDuDYx4TeHWGdpw7EBTGZVvtwKtRsUQvgmkod0Zrh8WBAystiNhlAbSJ5mzCxz+m2G0TaqXiak8BVdcV/ABKElwCZ4i6eZxvckuVmRoZutMNqZjsWNmUcYt1AKEj6JGyMVllDXhYjhrTfWEDTm9PV5BIfaZ1LCJ3VlpoLk+wZjq0IscIrU04/qWRTiJskqg8b7SQif5J2hLMkFVgTp1JjLXHtlN9WKCF3QXe4MufIpxoyRuks0OQYQOdXbasUhn9Jdb43Z+wQN1hjfKt+eCyH4JMd9pFlJ9nraAHj5CC1JbSBqHEDk9L8t+FK10+3vDQblI409BfMe4V0kj9Jzh+URFqjeQXNxMkw+VEOj2efeUBPJawu9B9idATBdYL1xTeZn/S7qAl5SvzwdlIoVBdLkd3bfGelfIQ46gMinIh4AAAAASUVORK5CYII=";

// src/state/preset-menu.js
function bindPresetMenu(doc, listPresets) {
  let turn = 0;
  let cleanup = () => {
  };
  function open(event) {
    const trigger = event.target.closest?.('button[aria-haspopup="menu"]');
    const label = trigger?.querySelector('[class$="_seatLabel"]');
    if (!label || trigger.getAttribute("aria-expanded") !== "false") return;
    const prefix = [...label.classList].find((x) => x.endsWith("_seatLabel"))?.slice(0, -"_seatLabel".length);
    if (!prefix || !trigger.classList.contains(prefix + "_seat")) return;
    const revision = ++turn;
    cleanup();
    doc.defaultView.setTimeout(async () => {
      if (revision !== turn || trigger.getAttribute("aria-expanded") !== "true")
        return;
      const menus = [...doc.querySelectorAll('[role="menu"]')].filter(
        (menu2) => menu2.getElementsByClassName(prefix + "_itemName").length
      );
      if (menus.length !== 1) return;
      const menu = menus[0];
      let rows;
      try {
        rows = (await listPresets())?.value?.presets;
      } catch {
        return;
      }
      if (!Array.isArray(rows) || revision !== turn || !menu.isConnected || trigger.getAttribute("aria-expanded") !== "true")
        return;
      const hidden = /* @__PURE__ */ new Set();
      function restore(button) {
        button.disabled = false;
        button.removeAttribute("data-purge-collapsed-alias");
        hidden.delete(button);
      }
      function reconcile() {
        const rendered = /* @__PURE__ */ new Map();
        for (const button of menu.querySelectorAll('button[role="menuitem"]')) {
          const name2 = button.getElementsByClassName(prefix + "_itemName")[0]?.textContent;
          const description = button.getElementsByClassName(
            prefix + "_itemDesc"
          )[0]?.textContent;
          const matches = rows.filter(
            (row) => row.name === name2 && row.description === description
          );
          if (matches.length === 1) rendered.set(button, matches[0]);
        }
        const collapse = /* @__PURE__ */ new Set();
        for (const [button, row] of rendered) {
          const suffix = /^unrestricted-child-([a-f0-9]{10})$/.exec(
            row.id
          )?.[1];
          const marker = "\uFF08\u5386\u53F2\u517C\u5BB9 \xB7 " + suffix + "\uFF09";
          if (!suffix || !row.name?.endsWith(marker) || row.broken !== void 0 || row.isDefault || row.name === label.textContent || button.contains(doc.activeElement) || button.disabled && !hidden.has(button))
            continue;
          const canonical = row.name.slice(0, -marker.length);
          if (canonical.endsWith(" \xB7 \u5B50\u4EFB\u52A1") && [...rendered.values()].some(
            (other) => /^unrestricted-child-[a-f0-9]{10}$/.test(other.id) && other.name === canonical && other.description === row.description && other.broken === void 0
          ))
            collapse.add(button);
        }
        for (const button of hidden) if (!collapse.has(button)) restore(button);
        for (const button of collapse) {
          button.disabled = true;
          button.setAttribute("data-purge-collapsed-alias", "");
          hidden.add(button);
        }
      }
      reconcile();
      const observer = new doc.defaultView.MutationObserver(() => {
        if (!menu.isConnected || trigger.getAttribute("aria-expanded") !== "true")
          cleanup();
        else reconcile();
      });
      observer.observe(menu, {
        childList: true,
        subtree: true,
        characterData: true
      });
      observer.observe(trigger, {
        attributes: true,
        attributeFilter: ["aria-expanded"]
      });
      observer.observe(doc.body, { childList: true });
      cleanup = () => {
        observer.disconnect();
        for (const button of hidden) restore(button);
        cleanup = () => {
        };
      };
    });
  }
  doc.addEventListener("click", open, true);
  return () => {
    turn++;
    cleanup();
    doc.removeEventListener("click", open, true);
  };
}

// src/state/legacy-visibility.js
var ENTRY_CSS = ".dshp-launch,.dshp-hero-chip,.dshp-tab-chip,.dshp-dock{display:none!important}";
function installLegacyVisibility(doc = globalThis.document) {
  if (!doc?.head) return () => {
  };
  const style = doc.createElement("style");
  style.setAttribute("data-dsh-purge-panel-visibility", "1");
  style.textContent = ENTRY_CSS;
  doc.head.append(style);
  return () => style.remove();
}

// src/state/rewind-draft.js
var DRAFT_KEY = "dshp-rewind-draft:";
var ARM_KEY = "dshp-rewind-arm:";
var FILL_DELAYS = [0, 50, 180, 400, 800];
var ARM_TTL_MS = 45 * 1e3;
var seenAt = 0;
var host2 = null;
var workspace = null;
var conversation = null;
var pendingComposer = { sessionId: "", text: "", at: 0 };
var armedFill = { sessionId: "", text: "", at: 0 };
function storage() {
  try {
    return typeof window !== "undefined" ? window.sessionStorage : null;
  } catch {
    return null;
  }
}
function bindRewindHost(ctx) {
  host2 = ctx || null;
  workspace = ctx && ctx.uiWorkspace || null;
  conversation = ctx && ctx.conversation || null;
}
function hostSessions() {
  return host2 && host2.sessions || null;
}
function getRewindSeenAt() {
  return seenAt;
}
function noteRewindAt(at) {
  if (at) seenAt = at;
}
function currentSessionId(sessions) {
  try {
    const selected = workspace?.selection?.getSnapshot?.()?.sessionId;
    if (typeof selected === "string" && selected) return selected;
  } catch {
  }
  try {
    const snap = (sessions?.list || host2?.sessions?.list)?.getSnapshot?.();
    if (typeof snap?.current === "string" && snap.current) return snap.current;
  } catch {
  }
  return "";
}
function sessionKnown(sessions, sessionId) {
  try {
    const snap = sessions?.list?.getSnapshot?.();
    if (!snap || !sessionId) return false;
    if (snap.byId && Object.prototype.hasOwnProperty.call(snap.byId, sessionId))
      return true;
    if (Array.isArray(snap.ids) && snap.ids.includes(sessionId)) return true;
  } catch {
  }
  return false;
}
function waitMs(ms) {
  return new Promise((resolve) => {
    if (typeof window !== "undefined" && window.setTimeout)
      window.setTimeout(resolve, ms);
    else setTimeout(resolve, ms);
  });
}
function isPluginDraft(text) {
  const value = String(text || "").trim();
  if (!value) return false;
  return /^\[MNEMON\]/i.test(value) || /MNEMON RUNTIME MEMORY SNAPSHOT/i.test(value) || /^MNEMON VIEW TOOLS/im.test(value);
}
function writeDraft(sessionId, text) {
  if (!sessionId) return;
  const value = isPluginDraft(text) ? "" : text || "";
  pendingComposer = { sessionId, text: value, at: Date.now() };
  try {
    storage()?.setItem(DRAFT_KEY + sessionId, value);
  } catch {
  }
}
function peekDraft(sessionId) {
  if (!sessionId) return "";
  if (pendingComposer.sessionId === sessionId && pendingComposer.text)
    return pendingComposer.text;
  try {
    return storage()?.getItem(DRAFT_KEY + sessionId) || "";
  } catch {
    return "";
  }
}
function clearStoredDraft(sessionId) {
  if (!sessionId) return;
  if (pendingComposer.sessionId === sessionId)
    pendingComposer = { sessionId: "", text: "", at: 0 };
  try {
    storage()?.removeItem(DRAFT_KEY + sessionId);
  } catch {
  }
  try {
    storage()?.removeItem(ARM_KEY + sessionId);
  } catch {
  }
}
function armComposerFill(sessionId, text) {
  if (!sessionId || !text || isPluginDraft(text)) return;
  const at = Date.now();
  armedFill = { sessionId, text, at };
  writeDraft(sessionId, text);
  try {
    storage()?.setItem(ARM_KEY + sessionId, String(at));
  } catch {
  }
}
function takeArmedFill(sessionId) {
  if (!sessionId) return "";
  let text = "";
  let at = 0;
  if (armedFill.sessionId === sessionId && armedFill.text) {
    text = armedFill.text;
    at = armedFill.at;
  } else {
    text = peekDraft(sessionId);
    try {
      at = Number(storage()?.getItem(ARM_KEY + sessionId) || 0);
    } catch {
      at = 0;
    }
  }
  if (!text || !at || Date.now() - at > ARM_TTL_MS) {
    if (text && (!at || Date.now() - at > ARM_TTL_MS))
      clearStoredDraft(sessionId);
    return "";
  }
  clearStoredDraft(sessionId);
  armedFill = { sessionId: "", text: "", at: 0 };
  return text;
}
function conversationFace() {
  if (conversation) return conversation;
  if (host2?.conversation) return host2.conversation;
  if (typeof host2?.get === "function") {
    try {
      return host2.get("conversation");
    } catch {
      return void 0;
    }
  }
  return void 0;
}
function conversationInput(sessionId) {
  try {
    const input = conversationFace()?.input;
    if (!input || !sessionId) return null;
    if (typeof input.shell === "function") {
      try {
        return input.shell(sessionId);
      } catch {
      }
    }
    const sessions = host2?.sessions;
    const actx = typeof sessions?.scope === "function" ? sessions.scope(sessionId) : void 0;
    if (typeof input.for === "function" && actx) return input.for(actx);
    return null;
  } catch {
    return null;
  }
}
function liveDraft(sessionId, inputActions) {
  try {
    const fromActions = inputActions?.state?.getSnapshot?.()?.draft;
    if (typeof fromActions === "string") return fromActions;
  } catch {
  }
  try {
    const draft = conversationInput(sessionId)?.state?.getSnapshot?.()?.draft;
    if (typeof draft === "string") return draft;
  } catch {
  }
  return "";
}
function hostSetDraft(sessionId, text) {
  if (!sessionId) return false;
  try {
    const input = conversationInput(sessionId);
    if (input && typeof input.setDraft === "function") {
      input.setDraft(text || "");
      return true;
    }
  } catch {
  }
  return false;
}
function fillComposer(inputActions, text) {
  if (inputActions && typeof inputActions.setDraft === "function") {
    try {
      inputActions.setDraft(text || "");
    } catch {
    }
  }
}
function scheduleComposerFill(sessionId, text, inputActions) {
  if (!sessionId || !text || isPluginDraft(text)) return () => {
  };
  let stopped = false;
  let filled = false;
  const timers = [];
  const setTimer = typeof window !== "undefined" && window.setTimeout ? (fn, ms) => window.setTimeout(fn, ms) : (fn, ms) => setTimeout(fn, ms);
  const clearTimer = typeof window !== "undefined" && window.clearTimeout ? (id) => window.clearTimeout(id) : (id) => clearTimeout(id);
  const tryFill = () => {
    if (stopped) return;
    const current = liveDraft(sessionId, inputActions);
    if (filled && current !== text) {
      stopped = true;
      return;
    }
    if (current && current !== text) {
      stopped = true;
      return;
    }
    fillComposer(inputActions, text);
    hostSetDraft(sessionId, text);
    filled = true;
  };
  for (const ms of FILL_DELAYS) timers.push(setTimer(tryFill, ms));
  return () => {
    stopped = true;
    for (const id of timers) {
      try {
        clearTimer(id);
      } catch {
      }
    }
  };
}
function scheduleEchoClear(sessionId, inputActions) {
  if (!sessionId) return () => {
  };
  let last = "";
  let stopped = false;
  const timers = [];
  const setTimer = typeof window !== "undefined" && window.setTimeout ? (fn, ms) => window.setTimeout(fn, ms) : (fn, ms) => setTimeout(fn, ms);
  const clearTimer = typeof window !== "undefined" && window.clearTimeout ? (id) => window.clearTimeout(id) : (id) => clearTimeout(id);
  const tryClear = () => {
    if (stopped || !last) return;
    const current = String(liveDraft(sessionId, inputActions) || "").trim();
    if (!current) {
      stopped = true;
      return;
    }
    if (current !== last) return;
    fillComposer(inputActions, "");
    hostSetDraft(sessionId, "");
    clearStoredDraft(sessionId);
    stopped = true;
  };
  apiJson("/dsh-purge/last-user?sessionId=" + encodeURIComponent(sessionId)).then((data) => {
    if (stopped) return;
    last = String(data?.text || "").trim();
    if (!last || isPluginDraft(last)) return;
    tryClear();
    for (const ms of [0, 50, 180, 400]) timers.push(setTimer(tryClear, ms));
  }).catch(() => {
  });
  return () => {
    stopped = true;
    for (const id of timers) {
      try {
        clearTimer(id);
      } catch {
      }
    }
  };
}
async function dropInheritedQueue(sessions, sessionId) {
  if (!sessions || !sessionId) return;
  const drop = async () => {
    try {
      const actx = typeof sessions.scope === "function" ? sessions.scope(sessionId) : void 0;
      const face = typeof sessions.sessionOf === "function" ? sessions.sessionOf(actx) : void 0;
      const queue = face?.getSnapshot?.()?.queue || [];
      for (const item of queue) {
        const id = item?.id || item?.itemId;
        if (!id) continue;
        try {
          await face.updateQueue?.(id, { kind: "remove" });
        } catch {
        }
      }
    } catch {
    }
  };
  await drop();
  if (typeof window !== "undefined" && window.setTimeout)
    window.setTimeout(() => {
      drop();
    }, 80);
}
async function openRewoundSession(sessions, sessionId) {
  if (!sessionId) return;
  let lastError = null;
  for (let attempt = 0; attempt < 25; attempt += 1) {
    if (sessions && typeof sessions.refresh === "function" && !sessionKnown(sessions, sessionId)) {
      try {
        await sessions.refresh();
      } catch (error) {
        lastError = error;
      }
    }
    const known = sessionKnown(sessions, sessionId);
    if (known || typeof sessions?.open === "function") {
      try {
        if (workspace && typeof workspace.openSession === "function") {
          workspace.openSession(sessionId);
        } else if (typeof sessions?.open === "function") {
          sessions.open(sessionId);
        } else {
          throw new Error("\u6253\u4E0D\u5F00\u56DE\u9000\u540E\u7684\u4F1A\u8BDD");
        }
        const selected = workspace?.selection?.getSnapshot?.()?.sessionId;
        if (!workspace || selected === sessionId) {
          await dropInheritedQueue(sessions, sessionId);
          if (typeof window !== "undefined" && window.setTimeout)
            window.setTimeout(() => {
              dropInheritedQueue(sessions, sessionId);
            }, 250);
          return;
        }
      } catch (error) {
        lastError = error;
      }
    }
    await waitMs(120);
  }
  throw new Error(lastError && lastError.message || "\u56DE\u9000\u540E\u7684\u4F1A\u8BDD\u6CA1\u6709\u6253\u5F00");
}

// src/components/rewind.js
function RewindDraftSync({ sessionId: slotSession, inputActions }) {
  const sessionId = slotSession || currentSessionId(hostSessions());
  useEffect(() => {
    if (!sessionId) return;
    const armed = takeArmedFill(sessionId);
    if (armed) {
      scheduleComposerFill(sessionId, armed, inputActions);
      return;
    }
    scheduleEchoClear(sessionId, inputActions);
  }, [sessionId, inputActions]);
  return null;
}
function installRewindWatch(ctx) {
  const sessions = ctx && ctx.sessions || hostSessions();
  if (!sessions) return () => {
  };
  const tick = async () => {
    try {
      const data = await apiJson("/dsh-purge/rewind");
      if (!data || !data.sessionId || !data.at || data.at <= getRewindSeenAt())
        return;
      noteRewindAt(data.at);
      const current = currentSessionId(sessions);
      if (current && current !== data.parentId) return;
      const text = isPluginDraft(data.text) ? "" : data.text || "";
      armComposerFill(data.sessionId, text);
      scheduleComposerFill(data.sessionId, text);
      await openRewoundSession(sessions, data.sessionId);
      scheduleComposerFill(data.sessionId, text);
    } catch {
    }
  };
  const timer = typeof window !== "undefined" && window.setInterval ? window.setInterval(tick, 1200) : null;
  return () => {
    if (timer && typeof window !== "undefined" && window.clearInterval)
      window.clearInterval(timer);
  };
}
function installRewindDraftSync(ctx) {
  bindRewindHost(ctx);
  ctx.slots.inject(
    "conversation.input.right",
    () => ctx.slots.register(
      {
        name: "conversation.input.right",
        id: "dsh-purge-draft-sync",
        order: 20,
        inject: (sessionId) => ({ sessionId })
      },
      RewindDraftSync
    )
  );
  ctx.effect(() => installRewindWatch(ctx), "dsh-purge: rewind watch");
}

// src/components/welcome.js
var rd2 = __toESM(require("react-dom"), 1);

// src/styles/welcome.css
var welcome_default = "/* The first-run dialog is rendered before any settings page. It must own its\n   styles and cannot depend on the settings pages' stylesheets. */\n.dshpp-welcome-mask {\n  position: fixed;\n  inset: 0;\n  z-index: 2147483000;\n  display: grid;\n  place-items: center;\n  padding: 24px;\n  overflow: auto;\n  box-sizing: border-box;\n  background: rgb(0 0 0 / 35%);\n  color: var(--dsw-alias-label-primary, #171717);\n  font-family: inherit;\n  font-size: 14px;\n  line-height: 1.6;\n  text-align: left;\n}\n.dshpp-welcome-card {\n  width: min(600px, 100%);\n  max-height: calc(100dvh - 48px);\n  overflow: auto;\n  box-sizing: border-box;\n  padding: 24px;\n  border: 1px solid var(--dsw-alias-border-l1, #ddd);\n  border-radius: 16px;\n  background: var(--dsw-alias-bg-layer-1, #fff);\n  box-shadow: 0 16px 64px rgb(0 0 0 / 18%);\n}\n.dshpp-welcome-card h2 {\n  margin: 0 0 6px;\n  font: inherit;\n  font-size: 20px;\n  font-weight: 600;\n}\n.dshpp-welcome-card h3 {\n  margin: 16px 0 6px;\n  font: inherit;\n  font-weight: 600;\n}\n.dshpp-welcome-lead {\n  color: var(--dsw-alias-label-secondary, #666);\n}\n.dshpp-welcome-warn {\n  margin: 16px 0;\n  padding: 12px;\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-2, #f5f5f5);\n}\n.dshpp-welcome-legal p {\n  margin: 10px 0;\n}\n.dshpp-welcome-legal a {\n  color: var(--dsw-alias-label-brand, #436ee8);\n  overflow-wrap: anywhere;\n}\n.dshpp-welcome-check {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  margin-top: 20px;\n  cursor: pointer;\n}\n.dshpp-welcome-check input {\n  flex: 0 0 auto;\n  width: 16px;\n  height: 16px;\n  margin: 4px 0 0;\n  accent-color: var(--dsw-alias-label-brand, #436ee8);\n}\n.dshpp-welcome-ops {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: 20px;\n}\n.dshpp-welcome-ops button {\n  min-height: 36px;\n  padding: 8px 16px;\n  border: 0;\n  border-radius: 8px;\n  background: var(--dsw-alias-label-primary, #171717);\n  color: var(--dsw-alias-bg-base, #fff);\n  font: inherit;\n  cursor: pointer;\n}\n.dshpp-welcome-ops button:disabled {\n  opacity: 0.4;\n  cursor: default;\n}\n.dshpp-welcome-ops button:focus-visible,\n.dshpp-welcome-check input:focus-visible {\n  outline: 2px solid var(--dsw-alias-label-brand, #436ee8);\n  outline-offset: 3px;\n}\n@media (max-height: 600px) {\n  .dshpp-welcome-mask {\n    padding: 12px;\n  }\n  .dshpp-welcome-card {\n    max-height: calc(100dvh - 24px);\n    padding: 18px;\n  }\n}\n\n/* Phone WebViews can put native navigation over the top-left of the page.\n   Reserve its row; keep a single scroll region for long notice text. */\n@media (max-width: 600px) and (min-height: 500px) {\n  .dshpp-welcome-mask {\n    padding: max(76px, env(safe-area-inset-top)) 12px\n      max(20px, env(safe-area-inset-bottom));\n    grid-template: minmax(0, 1fr) / minmax(0, 1fr);\n  }\n  .dshpp-welcome-card {\n    display: grid;\n    grid-template-rows: auto minmax(0, 1fr) auto auto;\n    max-height: 100%;\n    padding: 16px;\n  }\n  .dshpp-welcome-copy {\n    overflow: auto;\n    overscroll-behavior: contain;\n  }\n  .dshpp-welcome-check,\n  .dshpp-welcome-ops {\n    margin-top: 10px;\n  }\n}\n\n/* On touch and narrow screens the notice occupies the plugin page only. */\n.dshpp-welcome-mask.is-inline {\n  position: relative;\n  inset: auto;\n  z-index: auto;\n  padding: 12px;\n  background: transparent;\n}\n";

// src/components/welcome.js
var WELCOME_KEY = "dsh-purge-user-notice-v1";
function readWelcomeAck() {
  try {
    return window.localStorage.getItem(WELCOME_KEY) === "1";
  } catch {
    return false;
  }
}
function writeWelcomeAck() {
  try {
    window.localStorage.setItem(WELCOME_KEY, "1");
  } catch {
  }
}
function WelcomeNotice(props = {}) {
  const t = useT();
  const [open, setOpen] = useState(() => !readWelcomeAck());
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    if (!open) return;
    let mounted = true;
    apiJson("/dsh-purge/notice-v1").then((result) => {
      if (mounted && result?.accepted === true) setOpen(false);
    }).catch(() => {
    });
    return () => {
      mounted = false;
    };
  }, [open]);
  if (!open) return props.children || null;
  const repo = props.repo || t("welcome.repo");
  const node = h(
    "div",
    {
      className: props.inline ? "dshpp-welcome-mask is-inline" : "dshpp-welcome-mask",
      role: "dialog",
      "aria-modal": props.inline ? void 0 : "true",
      "aria-labelledby": "dshpp-welcome-title"
    },
    h("style", null, welcome_default),
    h(
      "div",
      { className: "dshpp-welcome-card" },
      h("h2", { id: "dshpp-welcome-title" }, t("welcome.title")),
      h(
        "div",
        { className: "dshpp-welcome-copy", tabIndex: 0 },
        h("div", { className: "dshpp-welcome-lead" }, t("welcome.lead")),
        h("div", { className: "dshpp-welcome-warn" }, t("welcome.warn")),
        h(
          "div",
          { className: "dshpp-welcome-legal" },
          h("p", null, t("welcome.body")),
          h(
            "p",
            null,
            h(
              "a",
              {
                href: repo,
                target: "_blank",
                rel: "noopener noreferrer"
              },
              repo
            )
          ),
          h("h3", null, t("welcome.bans")),
          h("p", null, t("welcome.ban1")),
          h("p", null, t("welcome.ban2")),
          h("p", null, t("welcome.ban3"))
        )
      ),
      h(
        "div",
        { className: "dshpp-welcome-checks" },
        h(
          "label",
          { className: "dshpp-welcome-check" },
          h("input", {
            type: "checkbox",
            checked,
            onChange: (e) => setChecked(!!(e && e.target && e.target.checked))
          }),
          h("span", null, t("welcome.check"))
        )
      ),
      h(
        "div",
        { className: "dshpp-welcome-ops" },
        h(
          "button",
          {
            type: "button",
            className: "primary",
            disabled: !checked,
            onClick: () => {
              if (!checked) return;
              writeWelcomeAck();
              void apiJson("/dsh-purge/notice-v1", {
                method: "POST",
                headers: { "x-purge-notice": "v1" }
              }).catch(() => {
              });
              setOpen(false);
            }
          },
          t("welcome.ok")
        )
      )
    )
  );
  if (!props.inline && rd2?.createPortal && typeof document !== "undefined" && document.body)
    return rd2.createPortal(node, document.body);
  return node;
}

// src/entry.js
var name = true ? "dsh-purge-community" : "dsh-purge-panel";
var inject = ["slots", "locale"];
function PurgeIcon({ size = 20 } = {}) {
  return h(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.6,
      "aria-hidden": true
    },
    h("path", { d: "M4 7h16M4 17h16" }),
    h("circle", { cx: 9, cy: 7, r: 3, fill: "none" }),
    h("circle", { cx: 15, cy: 17, r: 3, fill: "none" })
  );
}
function PurgeGlyphIcon({ size = 16 } = {}) {
  const paint = {
    width: size,
    height: size,
    display: "block",
    backgroundColor: "currentColor",
    maskImage: `url("${sidebar_glyph_default}")`,
    WebkitMaskImage: `url("${sidebar_glyph_default}")`,
    maskSize: "contain",
    WebkitMaskSize: "contain",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center"
  };
  return h("span", { "aria-hidden": true, style: paint });
}
function useCompactNotice() {
  const query = "(max-width: 720px), (pointer: coarse)";
  const [compact, setCompact] = import_react.default.useState(
    () => !!window.matchMedia?.(query).matches
  );
  import_react.default.useEffect(() => {
    const media = window.matchMedia?.(query);
    if (!media) return;
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return compact;
}
function NoticePage() {
  if (!useCompactNotice()) return h(PurgePage);
  return h(
    WelcomeNotice,
    {
      inline: true,
      repo: true ? "https://github.com/kingcharleslzy-ai/dsh-purge" : void 0
    },
    h(PurgePage)
  );
}
function DetailSettings({ view } = {}) {
  if (view === "summary")
    return h("span", null, "Purge \xB7 1.8.16-clean.1");
  return h("div", { className: "dshpp-detail-settings" }, h(NoticePage));
}
function PanelOverlays() {
  if (useCompactNotice()) return null;
  return h(WelcomeNotice, {
    repo: true ? "https://github.com/kingcharleslzy-ai/dsh-purge" : void 0
  });
}
function apply(ctx) {
  ctx.effect(() => installLegacyVisibility(), "panel legacy visibility");
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "panel locale");
  const t = ctx.locale.bind(NS);
  setTranslate(t);
  if (true) {
    ctx.effect(() => {
      let alive = true;
      apiJson("/dsh-purge/lifecycle").then((result) => {
        if (alive && result?.ok && !result.paused && !result.resume_restart_required)
          installRuntime(ctx);
      }).catch((error) => {
        if (alive && error.status === 404) installRuntime(ctx);
      });
      return () => {
        alive = false;
      };
    }, "panel lifecycle");
  } else installRuntime(ctx);
  ctx.slots.inject(
    "sidebar.panellist",
    () => ctx.slots.register(
      {
        name: "sidebar.panellist",
        id: "dsh-purge",
        order: 30,
        label: "Purge",
        inject: () => ({ t })
      },
      PurgeGlyphIcon
    )
  );
  ctx.slots.inject(
    "main",
    () => ctx.slots.register(
      {
        name: "main",
        key: "dsh-purge",
        inject: () => ({ t })
      },
      NoticePage
    )
  );
  ctx.slots.inject(
    "plugins.bundle.config",
    () => ctx.slots.register(
      {
        name: "plugins.bundle.config",
        key: true ? "dsh-purge-community" : "dsh-purge-panel",
        inject: () => ({ t })
      },
      DetailSettings
    )
  );
  ctx.slots.inject(
    "plugins.row.config",
    () => ctx.slots.register(
      {
        name: "plugins.row.config",
        key: name + "#" + (true ? "dsh-purge" : "dsh-purge-panel"),
        inject: () => ({ t })
      },
      DetailSettings
    )
  );
}
function installRuntime(ctx) {
  ctx.inject(["sessions", "uiWorkspace"], (host3) => {
    host3.effect(() => bindSessionContext(host3), "panel session context");
  });
  ctx.inject(
    ["remote", "remote.agentPresets"],
    (host3) => host3.effect(
      () => bindPresetMenu(document, () => host3.remote.agentPresets.list()),
      "preset menu aliases"
    )
  );
  ctx.inject(
    ["sessions", "uiWorkspace", "conversation"],
    (host3) => installRewindDraftSync(host3)
  );
  ctx.slots.inject(
    "shell.overlay",
    () => ctx.slots.register(
      {
        name: "shell.overlay",
        id: "dsh-purge-panel-overlays",
        order: 60
      },
      PanelOverlays
    )
  );
}

return module.exports;
}});})();

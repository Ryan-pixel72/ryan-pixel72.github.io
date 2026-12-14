const S = 'script[type="application/json"][data-project-preview-warm]', b = 'a.portfolio-project-tile[href^="/projects/"]', T = "/runtime/media/project-previews/";
const Q = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAFwAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAQAAAAEAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAH21kYXQSAAoFGAAGBCAyDBQAAwwwxAAAeUzThg==";
let E, l, v;
const y = /* @__PURE__ */ new Set();
function G() {
  const t = navigator.connection;
  return navigator.onLine !== !1 && !(t != null && t.saveData) && !["slow-2g", "2g"].includes(t == null ? void 0 : t.effectiveType);
}
function L() {
  return v ?? (v = new Promise((t) => {
    var r;
    if (!((r = window.CSS) != null && r.supports("background-image", 'image-set(url("data:,") type("image/avif"))'))) {
      t(!1);
      return;
    }
    const A = new Image();
    A.onload = () => t(!0), A.onerror = () => t(!1), A.src = Q;
  })), v;
}
function B(t) {
  var o, u;
  const A = (u = (o = window.HTMLScriptElement) == null ? void 0 : o.supports) == null ? void 0 : u.call(o, "speculationrules"), r = document.createElement(A ? "script" : "link");
  return A ? (r.type = "speculationrules", r.textContent = JSON.stringify({ prefetch: [{ source: "list", urls: [t], eagerness: "immediate" }] })) : (r.rel = "prefetch", r.href = t), document.head.append(r), r;
}
function j(t) {
  if (typeof t != "string" || !t.startsWith(T)) return;
  const A = new Image();
  A.fetchPriority = "low", A.onload = A.onerror = () => y.delete(A), y.add(A), A.src = t;
}
function C(t = document) {
  const A = t.querySelector(S);
  if (A === E || (l == null || l(), l = void 0, E = A, !A || !G())) return;
  let r;
  try {
    r = JSON.parse(A.textContent);
  } catch {
    return;
  }
  const o = [...t.querySelectorAll(b)].filter((e) => e.origin === window.location.origin && Array.isArray(r == null ? void 0 : r[e.pathname]));
  if (!o.length) return;
  const u = L(), h = new AbortController(), { signal: a } = h, p = /* @__PURE__ */ new Set(), g = [], s = /* @__PURE__ */ new Map();
  let d = 0, c, f;
  function m(e) {
    const i = e.pathname;
    return a.aborted || !e.isConnected || !G() || p.has(i) || p.size >= 4 ? !1 : (p.add(i), g.push(B(i)), u.then((n) => {
      if (a.aborted) return;
      new Set(r[i].map((w) => n && w.avif ? w.avif : w.src)).forEach(j);
    }), !0);
  }
  for (const e of o)
    e.addEventListener("pointerenter", (i) => {
      i.pointerType !== "touch" && (window.clearTimeout(f), f = window.setTimeout(() => m(e), 100));
    }, { signal: a, passive: !0 }), e.addEventListener("pointerleave", () => window.clearTimeout(f), { signal: a, passive: !0 }), e.addEventListener("focusin", () => m(e), { signal: a }), e.addEventListener("pointerdown", (i) => {
      i.button === 0 && m(e);
    }, { signal: a, passive: !0 });
  window.IntersectionObserver && window.matchMedia("(hover: none), (pointer: coarse)").matches && (c = new IntersectionObserver((e) => {
    for (const i of e) {
      const n = i.target;
      if (!i.isIntersecting || i.intersectionRatio < 0.6) {
        window.clearTimeout(s.get(n)), s.delete(n);
        continue;
      }
      s.has(n) || p.has(n.pathname) || d >= 2 || s.set(n, window.setTimeout(() => {
        s.delete(n), d < 2 && m(n) && (d += 1), d >= 2 && c.disconnect();
      }, 550));
    }
  }, { threshold: 0.6 }), o.forEach((e) => c.observe(e))), l = () => {
    h.abort(), c == null || c.disconnect(), window.clearTimeout(f), s.forEach((e) => window.clearTimeout(e)), g.forEach((e) => e.remove());
  };
}
export {
  C as i
};

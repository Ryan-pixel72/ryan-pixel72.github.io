function A({ hero: t, unique: n, cards: r }, i, d) {
  if (t) return [t];
  const o = Math.max(166, Math.min(i * 0.215, 440)) * 1.3, c = i < 600 ? 12 : 18, a = Math.max(1, Math.round(i / (2 * (o + c)))), u = d * (n ? Math.min(o, i * 0.96 / (a * 2) - c) : o);
  return r.slice(0, i < 600 ? 1 : 3).flatMap(([s, ...l]) => {
    const f = (v) => {
      var C;
      return (C = l.find(([j]) => j >= v)) == null ? void 0 : C[1];
    }, h = f(u * (i < 600 ? 0.91 : 0.87));
    return h !== f(u * 1.12) ? [] : [h ? "/runtime/media/project-hd/" + h : s];
  });
}
const m = window.location.origin, D = "/hmi/?mode=single&capture&preview&v=vehicle-speed-15";
let e, w, y;
const S = /* @__PURE__ */ new WeakSet();
function L(t) {
  var n;
  t.inert = !0, t.hidden = !0, t.classList.remove("is-ready"), (n = t.contentWindow) == null || n.postMessage("hmi:dispose", m), setTimeout(() => t.remove(), 200);
}
function T(t) {
  if ((e == null ? void 0 : e.hero) === t && e.frame.isConnected) return e;
  e && L(e.frame);
  const n = t.querySelector(".project-laser-surface"), r = document.createElement("iframe");
  return r.title = "智能座舱 · 实时 3D 体验", r.className = "project-cockpit-frame", r.setAttribute("aria-hidden", "true"), r.inert = !0, r.src = D, e = { hero: t, screen: n, frame: r, opened: !1, intending: !1, runtimeReady: !1, transferReady: !1, ready: !1 }, n.append(r), e;
}
function R() {
  var r;
  if (!(e != null && e.opened) || !e.ready || !e.frame.isConnected) return;
  const { frame: t, screen: n } = e;
  t.classList.add("is-ready"), t.removeAttribute("aria-hidden"), t.inert = !1, n.removeAttribute("aria-busy"), (r = n.querySelector("img")) == null || r.setAttribute("aria-hidden", "true");
}
function p(t) {
  var n, r;
  t.rendering || t.opened || !t.runtimeReady || !t.warmHead || document.hidden || !t.frame.isConnected || (n = navigator.connection) != null && n.saveData || !t.cached && !(t.fastLink && (t.inspecting || t.intending)) || (t.rendering = !0, t.intending = !1, (r = t.frame.contentWindow) == null || r.postMessage("hmi:activate-vehicle", m));
}
window.addEventListener("message", ({ origin: t, source: n, data: r }) => {
  t !== m || n !== (e == null ? void 0 : e.frame.contentWindow) || (r === "hmi:runtime-ready" && (e.runtimeReady = !0, e.opened ? n.postMessage("hmi:activate-vehicle", m) : p(e)), r === "hmi:vehicle-cached" && (e.cached = !0, p(e)), r === "hmi:fast-vehicle-link" && (e.fastLink = !0, p(e)), r === "hmi:transfer-ready" && (e.transferReady = !0, e.opened ? n.postMessage("hmi:start-vehicle-download", m) : e.intending ? n.postMessage("hmi:preload-vehicle", m) : e.warmHead && !document.hidden && n.postMessage("hmi:warm-head", m)), r === "hmi:interface-ready" && (e.ready = !0, R()));
});
function x(t) {
  var d, o, c;
  const n = (o = (d = t.target).closest) == null ? void 0 : o.call(d, "[data-cockpit-start]"), r = navigator.connection;
  if (!n || r != null && r.saveData || (c = r == null ? void 0 : r.effectiveType) != null && c.endsWith("2g") || t.type === "pointerover" && (t.pointerType === "touch" || n.contains(t.relatedTarget)) || (window.clearTimeout(w), window.clearTimeout(y), t.type === "focusin" && !n.matches(":focus-visible"))) return;
  const i = () => n.isConnected && n.matches(":hover, :focus-within");
  w = window.setTimeout(() => {
    i() && T(n.closest(".personal-project-hero"));
  }, 100), y = window.setTimeout(() => {
    var u;
    if (!i() || document.hidden) return;
    const a = T(n.closest(".personal-project-hero"));
    a.rendering || a.opened || (a.intending = !0, p(a), !a.rendering && a.transferReady && ((u = a.frame.contentWindow) == null || u.postMessage("hmi:preload-vehicle", m)));
  }, 240);
}
function q(t) {
  var r, i;
  const n = (i = (r = t.target).closest) == null ? void 0 : i.call(r, "[data-cockpit-start]");
  !n || n.contains(t.relatedTarget) || queueMicrotask(() => {
    var d;
    n.matches(":hover, :focus-within") || e != null && e.opened || (window.clearTimeout(w), window.clearTimeout(y), !((e == null ? void 0 : e.hero) !== n.closest(".personal-project-hero") || !e.intending) && (e.intending = !1, e.transferReady && ((d = e.frame.contentWindow) == null || d.postMessage("hmi:cancel-vehicle-preload", m))));
  });
}
function b() {
  var n;
  const t = navigator.connection;
  if (!(!window.IntersectionObserver || t != null && t.saveData || (n = t == null ? void 0 : t.effectiveType) != null && n.endsWith("2g")))
    for (const r of document.querySelectorAll(".personal-project-hero")) {
      if (S.has(r)) continue;
      S.add(r);
      let i;
      const d = new IntersectionObserver(([s]) => {
        if (window.clearTimeout(i), !r.isConnected) {
          d.disconnect();
          return;
        }
        if (!s.isIntersecting) {
          i = window.setTimeout(() => {
            (e == null ? void 0 : e.hero) !== r || e.opened || r.matches(":focus-within") || (L(e.frame), e = void 0);
          }, 400);
          return;
        }
        i = window.setTimeout(() => {
          document.hidden || r.isConnected && T(r);
        }, 50);
      }, { rootMargin: "240px 0px" }), o = r.querySelector(".project-laser-surface");
      if (d.observe(o), !matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const s = r.querySelector("[data-cockpit-start]");
        if (!s) continue;
        let l;
        const f = new IntersectionObserver(([h]) => {
          clearTimeout(l), !(h.intersectionRatio < 0.9) && (l = setTimeout(() => {
            var v;
            document.hidden || (e == null ? void 0 : e.hero) !== r || e.opened || !s.isConnected || t != null && t.effectiveType && t.effectiveType !== "4g" || ((v = e.frame.contentWindow) == null || v.postMessage("hmi:warm-renderer", m), f.disconnect());
          }, 1400));
        }, { threshold: 0.9 });
        f.observe(s);
        continue;
      }
      if (!matchMedia("(min-width: 992px)").matches) continue;
      let c, a;
      o.addEventListener("pointerenter", (s) => {
        s.pointerType === "mouse" && (clearTimeout(a), a = setTimeout(() => {
          (e == null ? void 0 : e.hero) !== r || !o.matches(":hover") || (e.inspecting = !0, p(e));
        }, 800));
      }), o.addEventListener("pointerleave", () => {
        clearTimeout(a), (e == null ? void 0 : e.hero) === r && (e.inspecting = !1);
      });
      const u = new IntersectionObserver(([s]) => {
        var f;
        if (clearTimeout(c), !r.isConnected) {
          u.disconnect();
          return;
        }
        if (s.intersectionRect.height / Math.max(1, Math.min(s.boundingClientRect.height, innerHeight)) < 0.6) {
          (e == null ? void 0 : e.hero) === r && (e.warmHead = !1), (e == null ? void 0 : e.hero) === r && !e.opened && !e.intending && !e.rendering && ((f = e.frame.contentWindow) == null || f.postMessage("hmi:cancel-vehicle-preload", m));
          return;
        }
        c = setTimeout(() => {
          var h;
          document.hidden || !o.isConnected || (e == null ? void 0 : e.hero) !== r || e.opened || e.intending || e.rendering || (e.warmHead = !0, e.cached || e.fastLink ? p(e) : e.transferReady && ((h = e.frame.contentWindow) == null || h.postMessage("hmi:warm-head", m)));
        }, 240);
      }, { threshold: [0, 0.15, 0.25, 0.4, 0.5, 0.6, 0.65, 0.8, 1] });
      u.observe(o);
    }
}
if (document.readyState === "loading" && !document.querySelector("[data-cockpit-start]")) {
  const t = () => {
    n.disconnect(), document.removeEventListener("DOMContentLoaded", t), b();
  }, n = new MutationObserver(() => {
    document.querySelector("[data-cockpit-start]") && t();
  });
  n.observe(document.documentElement, { childList: !0, subtree: !0 }), document.addEventListener("DOMContentLoaded", t, { once: !0 });
} else
  b();
document.addEventListener("enterPlay", b, !0);
document.addEventListener("pointerover", x, { passive: !0 });
document.addEventListener("focusin", x);
document.addEventListener("pointerout", q, { passive: !0 });
document.addEventListener("focusout", q);
document.addEventListener("click", (t) => {
  var c, a, u, s, l;
  if (t.button !== 0 || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.defaultPrevented) return;
  const n = (a = (c = t.target).closest) == null ? void 0 : a.call(c, "[data-cockpit-start], [data-cockpit-close]"), r = n == null ? void 0 : n.closest(".personal-project-hero");
  if (!r) return;
  t.preventDefault(), window.clearTimeout(w), window.clearTimeout(y);
  const i = r.querySelector("[data-cockpit-start]"), d = r.querySelector("[data-cockpit-close]"), o = r.querySelector("[data-cockpit-expand]");
  if (n === i) {
    const f = T(r);
    f.opened = !0, f.rendering || (f.transferReady && ((u = f.frame.contentWindow) == null || u.postMessage("hmi:start-vehicle-download", m)), f.runtimeReady && ((s = f.frame.contentWindow) == null || s.postMessage("hmi:activate-vehicle", m))), f.screen.setAttribute("aria-busy", "true"), i.hidden = !0, d.hidden = !1, o.hidden = !1, d.focus({ preventScroll: !0 }), R();
  } else
    (e == null ? void 0 : e.hero) === r && ((l = e.screen.querySelector("img")) == null || l.removeAttribute("aria-hidden"), e.screen.removeAttribute("aria-busy"), L(e.frame), e = void 0), i.hidden = !1, d.hidden = !0, o.hidden = !0, i.focus({ preventScroll: !0 });
});
const M = /* @__PURE__ */ new WeakMap(), g = /* @__PURE__ */ new Set();
let W;
function E(t) {
  var i, d;
  if (t.type === "pointerdown" && t.button !== 0) return;
  const n = (d = (i = t.target).closest) == null ? void 0 : d.call(i, 'a.portfolio-project-tile[href^="/projects/"]');
  if (!n || n.origin !== m || t.type === "pointerover" && (t.pointerType === "touch" || n.contains(t.relatedTarget))) return;
  clearTimeout(W);
  const r = () => {
    const o = navigator.connection;
    if (document.hidden || !n.isConnected || navigator.onLine === !1 || o != null && o.saveData || o != null && o.effectiveType && o.effectiveType !== "4g") return;
    const c = document.querySelector("[data-project-lead-artwork]");
    if (!c) return;
    M.has(c) || M.set(c, JSON.parse(c.textContent));
    const a = M.get(c)[n.pathname];
    if (a)
      for (const u of A(a, innerWidth, devicePixelRatio)) {
        if (g.size >= 6 || g.has(u) || !u.startsWith("/runtime/media/")) continue;
        g.add(u);
        const s = new Image();
        s.fetchPriority = "low", s.onerror = () => g.delete(u), s.src = u;
      }
  };
  t.type === "pointerover" ? W = setTimeout(() => {
    n.matches(":hover") && r();
  }, 220) : r();
}
document.addEventListener("pointerdown", (t) => {
  var n, r, i;
  t.button !== 0 || !((r = (n = t.target).closest) != null && r.call(n, "[data-cockpit-start]")) || !(e != null && e.transferReady) || (i = e.frame.contentWindow) == null || i.postMessage("hmi:warm-renderer", m);
}, { passive: !0 });
document.addEventListener("pointerover", E, { passive: !0 });
document.addEventListener("focusin", E);
document.addEventListener("pointerdown", E, { passive: !0 });

function A({ hero: t, unique: n, cards: r }, i, d) {
  if (t) return [t];
  const a = Math.max(166, Math.min(i * 0.215, 440)) * 1.3, c = i < 600 ? 12 : 18, o = Math.max(1, Math.round(i / (2 * (a + c)))), u = d * (n ? Math.min(a, i * 0.96 / (o * 2) - c) : a);
  return r.slice(0, i < 600 ? 1 : 3).flatMap(([s, ...m]) => {
    const f = (g) => {
      var C;
      return (C = m.find(([q]) => q >= g)) == null ? void 0 : C[1];
    }, h = f(u * (i < 600 ? 0.91 : 0.87));
    return h !== f(u * 1.12) ? [] : [h ? "/runtime/media/project-hd/" + h : s];
  });
}
const l = window.location.origin, D = "/hmi/?mode=single&capture&preview&v=vehicle-speed-13";
let e, w, y;
const E = /* @__PURE__ */ new WeakSet();
function L(t) {
  var n;
  t.inert = !0, t.hidden = !0, t.classList.remove("is-ready"), (n = t.contentWindow) == null || n.postMessage("hmi:dispose", l), setTimeout(() => t.remove(), 200);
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
  t.rendering || t.opened || !t.runtimeReady || !t.warmHead || document.hidden || !t.frame.isConnected || (n = navigator.connection) != null && n.saveData || !t.cached && !(t.fastLink && (t.inspecting || t.intending)) || (t.rendering = !0, t.intending = !1, (r = t.frame.contentWindow) == null || r.postMessage("hmi:activate-vehicle", l));
}
window.addEventListener("message", ({ origin: t, source: n, data: r }) => {
  t !== l || n !== (e == null ? void 0 : e.frame.contentWindow) || (r === "hmi:runtime-ready" && (e.runtimeReady = !0, e.opened ? n.postMessage("hmi:activate-vehicle", l) : p(e)), r === "hmi:vehicle-cached" && (e.cached = !0, p(e)), r === "hmi:fast-vehicle-link" && (e.fastLink = !0, p(e)), r === "hmi:transfer-ready" && (e.transferReady = !0, e.opened ? n.postMessage("hmi:start-vehicle-download", l) : e.intending ? n.postMessage("hmi:preload-vehicle", l) : e.warmHead && !document.hidden && n.postMessage("hmi:warm-head", l)), r === "hmi:interface-ready" && (e.ready = !0, R()));
});
function x(t) {
  var d, a, c;
  const n = (a = (d = t.target).closest) == null ? void 0 : a.call(d, "[data-cockpit-start]"), r = navigator.connection;
  if (!n || r != null && r.saveData || (c = r == null ? void 0 : r.effectiveType) != null && c.endsWith("2g") || t.type === "pointerover" && (t.pointerType === "touch" || n.contains(t.relatedTarget)) || (window.clearTimeout(w), window.clearTimeout(y), t.type === "focusin" && !n.matches(":focus-visible"))) return;
  const i = () => n.isConnected && n.matches(":hover, :focus-within");
  w = window.setTimeout(() => {
    i() && T(n.closest(".personal-project-hero"));
  }, 100), y = window.setTimeout(() => {
    var u;
    if (!i() || document.hidden) return;
    const o = T(n.closest(".personal-project-hero"));
    o.rendering || o.opened || (o.intending = !0, p(o), !o.rendering && o.transferReady && ((u = o.frame.contentWindow) == null || u.postMessage("hmi:preload-vehicle", l)));
  }, 240);
}
function j(t) {
  var r, i;
  const n = (i = (r = t.target).closest) == null ? void 0 : i.call(r, "[data-cockpit-start]");
  !n || n.contains(t.relatedTarget) || queueMicrotask(() => {
    var d;
    n.matches(":hover, :focus-within") || e != null && e.opened || (window.clearTimeout(w), window.clearTimeout(y), !((e == null ? void 0 : e.hero) !== n.closest(".personal-project-hero") || !e.intending) && (e.intending = !1, e.transferReady && ((d = e.frame.contentWindow) == null || d.postMessage("hmi:cancel-vehicle-preload", l))));
  });
}
function b() {
  var n;
  const t = navigator.connection;
  if (!(!window.IntersectionObserver || t != null && t.saveData || (n = t == null ? void 0 : t.effectiveType) != null && n.endsWith("2g")))
    for (const r of document.querySelectorAll(".personal-project-hero")) {
      if (E.has(r)) continue;
      E.add(r);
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
      }, { rootMargin: "240px 0px" }), a = r.querySelector(".project-laser-surface");
      if (d.observe(a), !matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const s = r.querySelector("[data-cockpit-start]");
        if (!s) continue;
        let m;
        const f = new IntersectionObserver(([h]) => {
          clearTimeout(m), !(h.intersectionRatio < 0.9) && (m = setTimeout(() => {
            var g;
            document.hidden || (e == null ? void 0 : e.hero) !== r || e.opened || !s.isConnected || t != null && t.effectiveType && t.effectiveType !== "4g" || ((g = e.frame.contentWindow) == null || g.postMessage("hmi:warm-renderer", l), f.disconnect());
          }, 1400));
        }, { threshold: 0.9 });
        f.observe(s);
        continue;
      }
      if (!matchMedia("(min-width: 992px)").matches) continue;
      let c, o;
      a.addEventListener("pointerenter", (s) => {
        s.pointerType === "mouse" && (clearTimeout(o), o = setTimeout(() => {
          (e == null ? void 0 : e.hero) !== r || !a.matches(":hover") || (e.inspecting = !0, p(e));
        }, 800));
      }), a.addEventListener("pointerleave", () => {
        clearTimeout(o), (e == null ? void 0 : e.hero) === r && (e.inspecting = !1);
      });
      const u = new IntersectionObserver(([s]) => {
        var f;
        if (clearTimeout(c), !r.isConnected) {
          u.disconnect();
          return;
        }
        if (s.intersectionRect.height / Math.max(1, Math.min(s.boundingClientRect.height, innerHeight)) < 0.6) {
          (e == null ? void 0 : e.hero) === r && (e.warmHead = !1), (e == null ? void 0 : e.hero) === r && !e.opened && !e.intending && !e.rendering && ((f = e.frame.contentWindow) == null || f.postMessage("hmi:cancel-vehicle-preload", l));
          return;
        }
        c = setTimeout(() => {
          var h;
          document.hidden || !a.isConnected || (e == null ? void 0 : e.hero) !== r || e.opened || e.intending || e.rendering || (e.warmHead = !0, e.cached || e.fastLink ? p(e) : e.transferReady && ((h = e.frame.contentWindow) == null || h.postMessage("hmi:warm-head", l)));
        }, 240);
      }, { threshold: [0, 0.15, 0.25, 0.4, 0.5, 0.6, 0.65, 0.8, 1] });
      u.observe(a);
    }
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", b, { once: !0 }) : b();
document.addEventListener("enterPlay", b, !0);
document.addEventListener("pointerover", x, { passive: !0 });
document.addEventListener("focusin", x);
document.addEventListener("pointerout", j, { passive: !0 });
document.addEventListener("focusout", j);
document.addEventListener("click", (t) => {
  var c, o, u, s, m;
  if (t.button !== 0 || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.defaultPrevented) return;
  const n = (o = (c = t.target).closest) == null ? void 0 : o.call(c, "[data-cockpit-start], [data-cockpit-close]"), r = n == null ? void 0 : n.closest(".personal-project-hero");
  if (!r) return;
  t.preventDefault(), window.clearTimeout(w), window.clearTimeout(y);
  const i = r.querySelector("[data-cockpit-start]"), d = r.querySelector("[data-cockpit-close]"), a = r.querySelector("[data-cockpit-expand]");
  if (n === i) {
    const f = T(r);
    f.opened = !0, f.rendering || (f.transferReady && ((u = f.frame.contentWindow) == null || u.postMessage("hmi:start-vehicle-download", l)), f.runtimeReady && ((s = f.frame.contentWindow) == null || s.postMessage("hmi:activate-vehicle", l))), f.screen.setAttribute("aria-busy", "true"), i.hidden = !0, d.hidden = !1, a.hidden = !1, d.focus({ preventScroll: !0 }), R();
  } else
    (e == null ? void 0 : e.hero) === r && ((m = e.screen.querySelector("img")) == null || m.removeAttribute("aria-hidden"), e.screen.removeAttribute("aria-busy"), L(e.frame), e = void 0), i.hidden = !1, d.hidden = !0, a.hidden = !0, i.focus({ preventScroll: !0 });
});
const M = /* @__PURE__ */ new WeakMap(), v = /* @__PURE__ */ new Set();
let S;
function W(t) {
  var i, d;
  if (t.type === "pointerdown" && t.button !== 0) return;
  const n = (d = (i = t.target).closest) == null ? void 0 : d.call(i, 'a.portfolio-project-tile[href^="/projects/"]');
  if (!n || n.origin !== l || t.type === "pointerover" && (t.pointerType === "touch" || n.contains(t.relatedTarget))) return;
  clearTimeout(S);
  const r = () => {
    const a = navigator.connection;
    if (document.hidden || !n.isConnected || navigator.onLine === !1 || a != null && a.saveData || a != null && a.effectiveType && a.effectiveType !== "4g") return;
    const c = document.querySelector("[data-project-lead-artwork]");
    if (!c) return;
    M.has(c) || M.set(c, JSON.parse(c.textContent));
    const o = M.get(c)[n.pathname];
    if (o)
      for (const u of A(o, innerWidth, devicePixelRatio)) {
        if (v.size >= 6 || v.has(u) || !u.startsWith("/runtime/media/")) continue;
        v.add(u);
        const s = new Image();
        s.fetchPriority = "low", s.onerror = () => v.delete(u), s.src = u;
      }
  };
  t.type === "pointerover" ? S = setTimeout(() => {
    n.matches(":hover") && r();
  }, 220) : r();
}
document.addEventListener("pointerdown", (t) => {
  var n, r, i;
  t.button !== 0 || !((r = (n = t.target).closest) != null && r.call(n, "[data-cockpit-start]")) || !(e != null && e.transferReady) || (i = e.frame.contentWindow) == null || i.postMessage("hmi:warm-renderer", l);
}, { passive: !0 });
document.addEventListener("pointerover", W, { passive: !0 });
document.addEventListener("focusin", W);
document.addEventListener("pointerdown", W, { passive: !0 });

const s = window.location.origin, M = "/hmi/?mode=single&capture&preview&v=vehicle-speed-7";
let e, p, v;
const y = /* @__PURE__ */ new WeakSet();
function w(r) {
  if ((e == null ? void 0 : e.hero) === r && e.frame.isConnected) return e;
  e == null || e.frame.remove();
  const n = r.querySelector(".project-laser-surface"), t = document.createElement("iframe");
  return t.title = "智能座舱 · 实时 3D 体验", t.className = "project-cockpit-frame", t.setAttribute("aria-hidden", "true"), t.inert = !0, t.src = M, e = { hero: r, screen: n, frame: t, opened: !1, intending: !1, runtimeReady: !1, transferReady: !1, ready: !1 }, n.append(t), e;
}
function T() {
  var t;
  if (!(e != null && e.opened) || !e.ready || !e.frame.isConnected) return;
  const { frame: r, screen: n } = e;
  r.classList.add("is-ready"), r.removeAttribute("aria-hidden"), r.inert = !1, n.removeAttribute("aria-busy"), (t = n.querySelector("img")) == null || t.setAttribute("aria-hidden", "true");
}
function m(r) {
  var n, t;
  r.rendering || r.opened || !r.runtimeReady || !r.warmHead || document.hidden || !r.frame.isConnected || (n = navigator.connection) != null && n.saveData || !r.cached && !(r.fastLink && (r.inspecting || r.intending)) || (r.rendering = !0, r.intending = !1, (t = r.frame.contentWindow) == null || t.postMessage("hmi:activate-vehicle", s));
}
window.addEventListener("message", ({ origin: r, source: n, data: t }) => {
  r !== s || n !== (e == null ? void 0 : e.frame.contentWindow) || (t === "hmi:runtime-ready" && (e.runtimeReady = !0, e.opened ? n.postMessage("hmi:activate-vehicle", s) : m(e)), t === "hmi:vehicle-cached" && (e.cached = !0, m(e)), t === "hmi:fast-vehicle-link" && (e.fastLink = !0, m(e)), t === "hmi:transfer-ready" && (e.transferReady = !0, e.opened ? n.postMessage("hmi:start-vehicle-download", s) : e.intending ? n.postMessage("hmi:preload-vehicle", s) : e.warmHead && !document.hidden && n.postMessage("hmi:warm-head", s)), t === "hmi:interface-ready" && (e.ready = !0, T()));
});
function b(r) {
  var o, d, u;
  const n = (d = (o = r.target).closest) == null ? void 0 : d.call(o, "[data-cockpit-start]"), t = navigator.connection;
  if (!n || t != null && t.saveData || (u = t == null ? void 0 : t.effectiveType) != null && u.endsWith("2g") || r.type === "pointerover" && (r.pointerType === "touch" || n.contains(r.relatedTarget))) return;
  window.clearTimeout(p), window.clearTimeout(v);
  const i = () => n.isConnected && n.matches(":hover, :focus-within");
  p = window.setTimeout(() => {
    i() && w(n.closest(".personal-project-hero"));
  }, 100), v = window.setTimeout(() => {
    var f;
    if (!i() || document.hidden) return;
    const a = w(n.closest(".personal-project-hero"));
    a.rendering || a.opened || (a.intending = !0, m(a), !a.rendering && a.transferReady && ((f = a.frame.contentWindow) == null || f.postMessage("hmi:preload-vehicle", s)));
  }, 420);
}
function L(r) {
  var t, i;
  const n = (i = (t = r.target).closest) == null ? void 0 : i.call(t, "[data-cockpit-start]");
  !n || n.contains(r.relatedTarget) || queueMicrotask(() => {
    var o;
    n.matches(":hover, :focus-within") || e != null && e.opened || (window.clearTimeout(p), window.clearTimeout(v), !((e == null ? void 0 : e.hero) !== n.closest(".personal-project-hero") || !e.intending) && (e.intending = !1, e.transferReady && ((o = e.frame.contentWindow) == null || o.postMessage("hmi:cancel-vehicle-preload", s))));
  });
}
function g() {
  var n;
  const r = navigator.connection;
  if (!(!window.IntersectionObserver || r != null && r.saveData || (n = r == null ? void 0 : r.effectiveType) != null && n.endsWith("2g")))
    for (const t of document.querySelectorAll(".personal-project-hero")) {
      if (y.has(t)) continue;
      y.add(t);
      let i;
      const o = new IntersectionObserver(([l]) => {
        if (window.clearTimeout(i), !t.isConnected) {
          o.disconnect();
          return;
        }
        if (!l.isIntersecting) {
          i = window.setTimeout(() => {
            (e == null ? void 0 : e.hero) !== t || e.opened || t.matches(":focus-within") || (e.frame.remove(), e = void 0);
          }, 400);
          return;
        }
        i = window.setTimeout(() => {
          document.hidden || t.isConnected && w(t);
        }, 120);
      }, { rootMargin: "240px 0px" }), d = t.querySelector(".project-laser-surface");
      if (o.observe(d), !matchMedia("(hover: hover) and (pointer: fine) and (min-width: 992px)").matches || r != null && r.effectiveType && r.effectiveType !== "4g") continue;
      let u, a;
      d.addEventListener("pointerenter", (l) => {
        l.pointerType === "mouse" && (clearTimeout(a), a = setTimeout(() => {
          (e == null ? void 0 : e.hero) !== t || !d.matches(":hover") || (e.inspecting = !0, m(e));
        }, 800));
      }), d.addEventListener("pointerleave", () => {
        clearTimeout(a), (e == null ? void 0 : e.hero) === t && (e.inspecting = !1);
      });
      const f = new IntersectionObserver(([l]) => {
        var h;
        if (clearTimeout(u), !t.isConnected) {
          f.disconnect();
          return;
        }
        if (l.intersectionRatio < 0.65) {
          (e == null ? void 0 : e.hero) === t && (e.warmHead = !1), (e == null ? void 0 : e.hero) === t && !e.opened && !e.intending && !e.rendering && ((h = e.frame.contentWindow) == null || h.postMessage("hmi:cancel-vehicle-preload", s));
          return;
        }
        u = setTimeout(() => {
          var c;
          document.hidden || !d.isConnected || (e == null ? void 0 : e.hero) !== t || e.opened || e.intending || e.rendering || (e.warmHead = !0, e.cached || e.fastLink ? m(e) : e.transferReady && ((c = e.frame.contentWindow) == null || c.postMessage("hmi:warm-head", s)));
        }, 300);
      }, { threshold: 0.65 });
      f.observe(d);
    }
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", g, { once: !0 }) : g();
document.addEventListener("enterPlay", g, !0);
document.addEventListener("pointerover", b, { passive: !0 });
document.addEventListener("focusin", b);
document.addEventListener("pointerout", L, { passive: !0 });
document.addEventListener("focusout", L);
document.addEventListener("click", (r) => {
  var u, a, f, l, h;
  if (r.button !== 0 || r.metaKey || r.ctrlKey || r.shiftKey || r.altKey || r.defaultPrevented) return;
  const n = (a = (u = r.target).closest) == null ? void 0 : a.call(u, "[data-cockpit-start], [data-cockpit-close]"), t = n == null ? void 0 : n.closest(".personal-project-hero");
  if (!t) return;
  r.preventDefault(), window.clearTimeout(p), window.clearTimeout(v);
  const i = t.querySelector("[data-cockpit-start]"), o = t.querySelector("[data-cockpit-close]"), d = t.querySelector("[data-cockpit-expand]");
  if (n === i) {
    const c = w(t);
    c.opened = !0, c.rendering || (c.transferReady && ((f = c.frame.contentWindow) == null || f.postMessage("hmi:start-vehicle-download", s)), c.runtimeReady && ((l = c.frame.contentWindow) == null || l.postMessage("hmi:activate-vehicle", s))), c.screen.setAttribute("aria-busy", "true"), i.hidden = !0, o.hidden = !1, d.hidden = !1, o.focus({ preventScroll: !0 }), T();
  } else
    (e == null ? void 0 : e.hero) === t && ((h = e.screen.querySelector("img")) == null || h.removeAttribute("aria-hidden"), e.screen.removeAttribute("aria-busy"), e.frame.remove(), e = void 0), i.hidden = !1, o.hidden = !0, d.hidden = !0, i.focus({ preventScroll: !0 });
});

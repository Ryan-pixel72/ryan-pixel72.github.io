const o = window.location.origin, M = "/hmi/?mode=single&capture&preview&v=vehicle-speed-6";
let e, h, p;
const g = /* @__PURE__ */ new WeakSet();
function w(r) {
  if ((e == null ? void 0 : e.hero) === r && e.frame.isConnected) return e;
  e == null || e.frame.remove();
  const n = r.querySelector(".project-laser-surface"), t = document.createElement("iframe");
  return t.title = "智能座舱 · 实时 3D 体验", t.className = "project-cockpit-frame", t.setAttribute("aria-hidden", "true"), t.inert = !0, t.src = M, e = { hero: r, screen: n, frame: t, opened: !1, intending: !1, runtimeReady: !1, transferReady: !1, ready: !1 }, n.append(t), e;
}
function y() {
  var t;
  if (!(e != null && e.opened) || !e.ready || !e.frame.isConnected) return;
  const { frame: r, screen: n } = e;
  r.classList.add("is-ready"), r.removeAttribute("aria-hidden"), r.inert = !1, n.removeAttribute("aria-busy"), (t = n.querySelector("img")) == null || t.setAttribute("aria-hidden", "true");
}
window.addEventListener("message", ({ origin: r, source: n, data: t }) => {
  r !== o || n !== (e == null ? void 0 : e.frame.contentWindow) || (t === "hmi:runtime-ready" && (e.runtimeReady = !0, e.opened && n.postMessage("hmi:activate-vehicle", o)), t === "hmi:transfer-ready" && (e.transferReady = !0, e.opened ? n.postMessage("hmi:start-vehicle-download", o) : e.intending ? n.postMessage("hmi:preload-vehicle", o) : e.warmHead && !document.hidden && n.postMessage("hmi:warm-head", o)), t === "hmi:interface-ready" && (e.ready = !0, y()));
});
function T(r) {
  var a, s, u;
  const n = (s = (a = r.target).closest) == null ? void 0 : s.call(a, "[data-cockpit-start]"), t = navigator.connection;
  if (!n || t != null && t.saveData || (u = t == null ? void 0 : t.effectiveType) != null && u.endsWith("2g") || r.type === "pointerover" && (r.pointerType === "touch" || n.contains(r.relatedTarget))) return;
  window.clearTimeout(h), window.clearTimeout(p);
  const i = () => n.isConnected && n.matches(":hover, :focus-within");
  h = window.setTimeout(() => {
    i() && w(n.closest(".personal-project-hero"));
  }, 100), p = window.setTimeout(() => {
    var c;
    if (!i() || document.hidden) return;
    const d = w(n.closest(".personal-project-hero"));
    d.intending = !0, d.transferReady && ((c = d.frame.contentWindow) == null || c.postMessage("hmi:preload-vehicle", o));
  }, 420);
}
function b(r) {
  var t, i;
  const n = (i = (t = r.target).closest) == null ? void 0 : i.call(t, "[data-cockpit-start]");
  !n || n.contains(r.relatedTarget) || queueMicrotask(() => {
    var a;
    n.matches(":hover, :focus-within") || e != null && e.opened || (window.clearTimeout(h), window.clearTimeout(p), !((e == null ? void 0 : e.hero) !== n.closest(".personal-project-hero") || !e.intending) && (e.intending = !1, e.transferReady && ((a = e.frame.contentWindow) == null || a.postMessage("hmi:cancel-vehicle-preload", o))));
  });
}
function v() {
  var n;
  const r = navigator.connection;
  if (!(!window.IntersectionObserver || r != null && r.saveData || (n = r == null ? void 0 : r.effectiveType) != null && n.endsWith("2g")))
    for (const t of document.querySelectorAll(".personal-project-hero")) {
      if (g.has(t)) continue;
      g.add(t);
      let i;
      const a = new IntersectionObserver(([c]) => {
        if (window.clearTimeout(i), !t.isConnected) {
          a.disconnect();
          return;
        }
        if (!c.isIntersecting) {
          i = window.setTimeout(() => {
            (e == null ? void 0 : e.hero) !== t || e.opened || t.matches(":focus-within, :hover") || (e.frame.remove(), e = void 0);
          }, 400);
          return;
        }
        i = window.setTimeout(() => {
          document.hidden || t.isConnected && w(t);
        }, 120);
      }, { rootMargin: "240px 0px" }), s = t.querySelector(".project-laser-surface");
      if (a.observe(s), !matchMedia("(hover: hover) and (pointer: fine) and (min-width: 992px)").matches || r != null && r.effectiveType && r.effectiveType !== "4g") continue;
      let u;
      const d = new IntersectionObserver(([c]) => {
        var l;
        if (clearTimeout(u), !t.isConnected) {
          d.disconnect();
          return;
        }
        if (c.intersectionRatio < 0.65) {
          (e == null ? void 0 : e.hero) === t && (e.warmHead = !1), (e == null ? void 0 : e.hero) === t && !e.opened && !e.intending && ((l = e.frame.contentWindow) == null || l.postMessage("hmi:cancel-vehicle-preload", o));
          return;
        }
        u = setTimeout(() => {
          var m;
          document.hidden || !s.isConnected || (e == null ? void 0 : e.hero) !== t || e.opened || e.intending || (e.warmHead = !0, e.transferReady && ((m = e.frame.contentWindow) == null || m.postMessage("hmi:warm-head", o)));
        }, 850);
      }, { threshold: 0.65 });
      d.observe(s);
    }
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", v, { once: !0 }) : v();
document.addEventListener("enterPlay", v, !0);
document.addEventListener("pointerover", T, { passive: !0 });
document.addEventListener("focusin", T);
document.addEventListener("pointerout", b, { passive: !0 });
document.addEventListener("focusout", b);
document.addEventListener("click", (r) => {
  var u, d, c, l, m;
  if (r.button !== 0 || r.metaKey || r.ctrlKey || r.shiftKey || r.altKey || r.defaultPrevented) return;
  const n = (d = (u = r.target).closest) == null ? void 0 : d.call(u, "[data-cockpit-start], [data-cockpit-close]"), t = n == null ? void 0 : n.closest(".personal-project-hero");
  if (!t) return;
  r.preventDefault(), window.clearTimeout(h), window.clearTimeout(p);
  const i = t.querySelector("[data-cockpit-start]"), a = t.querySelector("[data-cockpit-close]"), s = t.querySelector("[data-cockpit-expand]");
  if (n === i) {
    const f = w(t);
    f.opened = !0, f.transferReady && ((c = f.frame.contentWindow) == null || c.postMessage("hmi:start-vehicle-download", o)), f.runtimeReady && ((l = f.frame.contentWindow) == null || l.postMessage("hmi:activate-vehicle", o)), f.screen.setAttribute("aria-busy", "true"), i.hidden = !0, a.hidden = !1, s.hidden = !1, a.focus({ preventScroll: !0 }), y();
  } else
    (e == null ? void 0 : e.hero) === t && ((m = e.screen.querySelector("img")) == null || m.removeAttribute("aria-hidden"), e.screen.removeAttribute("aria-busy"), e.frame.remove(), e = void 0), i.hidden = !1, a.hidden = !0, s.hidden = !0, i.focus({ preventScroll: !0 });
});

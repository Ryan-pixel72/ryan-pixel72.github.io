const a = window.location.origin, M = "/hmi/?mode=single&capture&preview&v=vehicle-speed-5";
let e, h, p;
const y = /* @__PURE__ */ new WeakSet();
function w(r) {
  if ((e == null ? void 0 : e.hero) === r && e.frame.isConnected) return e;
  e == null || e.frame.remove();
  const n = r.querySelector(".project-laser-surface"), t = document.createElement("iframe");
  return t.title = "智能座舱 · 实时 3D 体验", t.className = "project-cockpit-frame", t.setAttribute("aria-hidden", "true"), t.inert = !0, t.src = M, e = { hero: r, screen: n, frame: t, opened: !1, intending: !1, runtimeReady: !1, transferReady: !1, ready: !1 }, n.append(t), e;
}
function g() {
  var t;
  if (!(e != null && e.opened) || !e.ready || !e.frame.isConnected) return;
  const { frame: r, screen: n } = e;
  r.classList.add("is-ready"), r.removeAttribute("aria-hidden"), r.inert = !1, n.removeAttribute("aria-busy"), (t = n.querySelector("img")) == null || t.setAttribute("aria-hidden", "true");
}
window.addEventListener("message", ({ origin: r, source: n, data: t }) => {
  r !== a || n !== (e == null ? void 0 : e.frame.contentWindow) || (t === "hmi:runtime-ready" && (e.runtimeReady = !0, e.opened && n.postMessage("hmi:activate-vehicle", a)), t === "hmi:transfer-ready" && (e.transferReady = !0, e.opened ? n.postMessage("hmi:start-vehicle-download", a) : e.intending && n.postMessage("hmi:preload-vehicle", a)), t === "hmi:interface-ready" && (e.ready = !0, g()));
});
function T(r) {
  var o, s, c;
  const n = (s = (o = r.target).closest) == null ? void 0 : s.call(o, "[data-cockpit-start]"), t = navigator.connection;
  if (!n || t != null && t.saveData || (c = t == null ? void 0 : t.effectiveType) != null && c.endsWith("2g") || r.type === "pointerover" && (r.pointerType === "touch" || n.contains(r.relatedTarget))) return;
  window.clearTimeout(h), window.clearTimeout(p);
  const i = () => n.isConnected && n.matches(":hover, :focus-within");
  h = window.setTimeout(() => {
    i() && w(n.closest(".personal-project-hero"));
  }, 100), p = window.setTimeout(() => {
    var d;
    if (!i() || document.hidden) return;
    const u = w(n.closest(".personal-project-hero"));
    u.intending = !0, u.transferReady && ((d = u.frame.contentWindow) == null || d.postMessage("hmi:preload-vehicle", a));
  }, 420);
}
function b(r) {
  var t, i;
  const n = (i = (t = r.target).closest) == null ? void 0 : i.call(t, "[data-cockpit-start]");
  !n || n.contains(r.relatedTarget) || queueMicrotask(() => {
    var o;
    n.matches(":hover, :focus-within") || e != null && e.opened || (window.clearTimeout(h), window.clearTimeout(p), !((e == null ? void 0 : e.hero) !== n.closest(".personal-project-hero") || !e.intending) && (e.intending = !1, e.transferReady && ((o = e.frame.contentWindow) == null || o.postMessage("hmi:cancel-vehicle-preload", a))));
  });
}
function v() {
  var n;
  const r = navigator.connection;
  if (!(!window.IntersectionObserver || r != null && r.saveData || (n = r == null ? void 0 : r.effectiveType) != null && n.endsWith("2g")))
    for (const t of document.querySelectorAll(".personal-project-hero")) {
      if (y.has(t)) continue;
      y.add(t);
      let i;
      const o = new IntersectionObserver(([d]) => {
        if (window.clearTimeout(i), !t.isConnected) {
          o.disconnect();
          return;
        }
        if (!d.isIntersecting) {
          i = window.setTimeout(() => {
            (e == null ? void 0 : e.hero) !== t || e.opened || t.matches(":focus-within, :hover") || (e.frame.remove(), e = void 0);
          }, 400);
          return;
        }
        i = window.setTimeout(() => {
          document.hidden || t.isConnected && w(t);
        }, 120);
      }, { rootMargin: "240px 0px" }), s = t.querySelector(".project-laser-surface");
      if (o.observe(s), !matchMedia("(hover: hover) and (pointer: fine) and (min-width: 992px)").matches || r != null && r.effectiveType && r.effectiveType !== "4g") continue;
      let c;
      new IntersectionObserver(([d]) => {
        var l;
        if (clearTimeout(c), d.intersectionRatio < 0.65) {
          (e == null ? void 0 : e.hero) === t && !e.opened && !e.intending && ((l = e.frame.contentWindow) == null || l.postMessage("hmi:cancel-vehicle-preload", a));
          return;
        }
        c = setTimeout(() => {
          var m;
          document.hidden || !s.isConnected || (e == null ? void 0 : e.hero) !== t || e.opened || e.intending || !e.transferReady || (m = e.frame.contentWindow) == null || m.postMessage("hmi:warm-head", a);
        }, 850);
      }, { threshold: 0.65 }).observe(s);
    }
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", v, { once: !0 }) : v();
document.addEventListener("enterPlay", v, !0);
document.addEventListener("pointerover", T, { passive: !0 });
document.addEventListener("focusin", T);
document.addEventListener("pointerout", b, { passive: !0 });
document.addEventListener("focusout", b);
document.addEventListener("click", (r) => {
  var c, u, d, l, m;
  if (r.button !== 0 || r.metaKey || r.ctrlKey || r.shiftKey || r.altKey || r.defaultPrevented) return;
  const n = (u = (c = r.target).closest) == null ? void 0 : u.call(c, "[data-cockpit-start], [data-cockpit-close]"), t = n == null ? void 0 : n.closest(".personal-project-hero");
  if (!t) return;
  r.preventDefault(), window.clearTimeout(h), window.clearTimeout(p);
  const i = t.querySelector("[data-cockpit-start]"), o = t.querySelector("[data-cockpit-close]"), s = t.querySelector("[data-cockpit-expand]");
  if (n === i) {
    const f = w(t);
    f.opened = !0, f.transferReady && ((d = f.frame.contentWindow) == null || d.postMessage("hmi:start-vehicle-download", a)), f.runtimeReady && ((l = f.frame.contentWindow) == null || l.postMessage("hmi:activate-vehicle", a)), f.screen.setAttribute("aria-busy", "true"), i.hidden = !0, o.hidden = !1, s.hidden = !1, o.focus({ preventScroll: !0 }), g();
  } else
    (e == null ? void 0 : e.hero) === t && ((m = e.screen.querySelector("img")) == null || m.removeAttribute("aria-hidden"), e.screen.removeAttribute("aria-busy"), e.frame.remove(), e = void 0), i.hidden = !1, o.hidden = !0, s.hidden = !0, i.focus({ preventScroll: !0 });
});

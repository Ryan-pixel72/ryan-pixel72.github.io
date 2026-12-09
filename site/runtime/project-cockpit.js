const d = window.location.origin, g = "/hmi/?mode=single&capture&preview&v=vehicle-quality-1";
let e, c;
const v = /* @__PURE__ */ new WeakSet();
function f(r, n = !1) {
  var a;
  if ((e == null ? void 0 : e.hero) === r && e.frame.isConnected)
    return n && !e.intent && (e.intent = !0, e.runtimeReady && !e.opened && ((a = e.frame.contentWindow) == null || a.postMessage("hmi:prepare-vehicle", d))), e;
  e == null || e.frame.remove();
  const t = r.querySelector(".project-laser-surface"), i = document.createElement("iframe");
  return i.title = "智能座舱 · 实时 3D 体验", i.className = "project-cockpit-frame", i.setAttribute("aria-hidden", "true"), i.inert = !0, i.src = g, e = { hero: r, screen: t, frame: i, intent: n, opened: !1, runtimeReady: !1, ready: !1 }, t.append(i), e;
}
function y() {
  var t;
  if (!(e != null && e.opened) || !e.ready || !e.frame.isConnected) return;
  const { frame: r, screen: n } = e;
  r.classList.add("is-ready"), r.removeAttribute("aria-hidden"), r.inert = !1, n.removeAttribute("aria-busy"), (t = n.querySelector("img")) == null || t.setAttribute("aria-hidden", "true");
}
window.addEventListener("message", ({ origin: r, source: n, data: t }) => {
  r !== d || n !== (e == null ? void 0 : e.frame.contentWindow) || (t === "hmi:runtime-ready" && (e.runtimeReady = !0, (e.opened || e.intent) && n.postMessage(e.opened ? "hmi:activate-vehicle" : "hmi:prepare-vehicle", d)), t === "hmi:interface-ready" && (e.ready = !0, y()));
});
function w(r) {
  var i, a, o;
  const n = (a = (i = r.target).closest) == null ? void 0 : a.call(i, "[data-cockpit-start]"), t = navigator.connection;
  !n || t != null && t.saveData || (o = t == null ? void 0 : t.effectiveType) != null && o.endsWith("2g") || r.type === "pointerover" && (r.pointerType === "touch" || n.contains(r.relatedTarget)) || (window.clearTimeout(c), c = window.setTimeout(() => {
    n.isConnected && n.matches(":hover, :focus-within") && f(n.closest(".personal-project-hero"), !0);
  }, 100));
}
function u() {
  var n;
  const r = navigator.connection;
  if (!(!window.IntersectionObserver || r != null && r.saveData || (n = r == null ? void 0 : r.effectiveType) != null && n.endsWith("2g")))
    for (const t of document.querySelectorAll(".personal-project-hero")) {
      if (v.has(t)) continue;
      v.add(t);
      let i;
      const a = new IntersectionObserver(([o]) => {
        if (window.clearTimeout(i), !t.isConnected) {
          a.disconnect();
          return;
        }
        if (!o.isIntersecting) {
          i = window.setTimeout(() => {
            (e == null ? void 0 : e.hero) !== t || e.opened || t.matches(":focus-within, :hover") || (e.frame.remove(), e = void 0);
          }, 400);
          return;
        }
        i = window.setTimeout(() => {
          document.hidden || t.isConnected && f(t);
        }, 120);
      }, { rootMargin: "240px 0px" });
      a.observe(t.querySelector(".project-laser-surface"));
    }
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", u, { once: !0 }) : u();
document.addEventListener("enterPlay", u, !0);
document.addEventListener("pointerover", w, { passive: !0 });
document.addEventListener("focusin", w);
document.addEventListener("click", (r) => {
  var l, m, p, h;
  if (r.button !== 0 || r.metaKey || r.ctrlKey || r.shiftKey || r.altKey || r.defaultPrevented) return;
  const n = (m = (l = r.target).closest) == null ? void 0 : m.call(l, "[data-cockpit-start], [data-cockpit-close]"), t = n == null ? void 0 : n.closest(".personal-project-hero");
  if (!t) return;
  r.preventDefault(), window.clearTimeout(c);
  const i = t.querySelector("[data-cockpit-start]"), a = t.querySelector("[data-cockpit-close]"), o = t.querySelector("[data-cockpit-expand]");
  if (n === i) {
    const s = f(t);
    s.opened = !0, s.runtimeReady && ((p = s.frame.contentWindow) == null || p.postMessage("hmi:activate-vehicle", d)), s.screen.setAttribute("aria-busy", "true"), i.hidden = !0, a.hidden = !1, o.hidden = !1, a.focus({ preventScroll: !0 }), y();
  } else
    (e == null ? void 0 : e.hero) === t && ((h = e.screen.querySelector("img")) == null || h.removeAttribute("aria-hidden"), e.screen.removeAttribute("aria-busy"), e.frame.remove(), e = void 0), i.hidden = !1, a.hidden = !0, o.hidden = !0, i.focus({ preventScroll: !0 });
});

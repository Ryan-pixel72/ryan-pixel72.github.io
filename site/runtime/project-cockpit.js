const d = window.location.origin, b = "/hmi/?mode=single&capture&preview&v=vehicle-speed-2";
let t, c;
const v = /* @__PURE__ */ new WeakSet();
function f(r) {
  if ((t == null ? void 0 : t.hero) === r && t.frame.isConnected) return t;
  t == null || t.frame.remove();
  const n = r.querySelector(".project-laser-surface"), e = document.createElement("iframe");
  return e.title = "智能座舱 · 实时 3D 体验", e.className = "project-cockpit-frame", e.setAttribute("aria-hidden", "true"), e.inert = !0, e.src = b, t = { hero: r, screen: n, frame: e, opened: !1, runtimeReady: !1, transferReady: !1, ready: !1 }, n.append(e), t;
}
function w() {
  var e;
  if (!(t != null && t.opened) || !t.ready || !t.frame.isConnected) return;
  const { frame: r, screen: n } = t;
  r.classList.add("is-ready"), r.removeAttribute("aria-hidden"), r.inert = !1, n.removeAttribute("aria-busy"), (e = n.querySelector("img")) == null || e.setAttribute("aria-hidden", "true");
}
window.addEventListener("message", ({ origin: r, source: n, data: e }) => {
  r !== d || n !== (t == null ? void 0 : t.frame.contentWindow) || (e === "hmi:runtime-ready" && (t.runtimeReady = !0, t.opened && n.postMessage("hmi:activate-vehicle", d)), e === "hmi:transfer-ready" && (t.transferReady = !0, t.opened && n.postMessage("hmi:preload-vehicle", d)), e === "hmi:interface-ready" && (t.ready = !0, w()));
});
function g(r) {
  var i, a, o;
  const n = (a = (i = r.target).closest) == null ? void 0 : a.call(i, "[data-cockpit-start]"), e = navigator.connection;
  !n || e != null && e.saveData || (o = e == null ? void 0 : e.effectiveType) != null && o.endsWith("2g") || r.type === "pointerover" && (r.pointerType === "touch" || n.contains(r.relatedTarget)) || (window.clearTimeout(c), c = window.setTimeout(() => {
    n.isConnected && n.matches(":hover, :focus-within") && f(n.closest(".personal-project-hero"));
  }, 100));
}
function u() {
  var n;
  const r = navigator.connection;
  if (!(!window.IntersectionObserver || r != null && r.saveData || (n = r == null ? void 0 : r.effectiveType) != null && n.endsWith("2g")))
    for (const e of document.querySelectorAll(".personal-project-hero")) {
      if (v.has(e)) continue;
      v.add(e);
      let i;
      const a = new IntersectionObserver(([o]) => {
        if (window.clearTimeout(i), !e.isConnected) {
          a.disconnect();
          return;
        }
        if (!o.isIntersecting) {
          i = window.setTimeout(() => {
            (t == null ? void 0 : t.hero) !== e || t.opened || e.matches(":focus-within, :hover") || (t.frame.remove(), t = void 0);
          }, 400);
          return;
        }
        i = window.setTimeout(() => {
          document.hidden || e.isConnected && f(e);
        }, 120);
      }, { rootMargin: "240px 0px" });
      a.observe(e.querySelector(".project-laser-surface"));
    }
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", u, { once: !0 }) : u();
document.addEventListener("enterPlay", u, !0);
document.addEventListener("pointerover", g, { passive: !0 });
document.addEventListener("focusin", g);
document.addEventListener("click", (r) => {
  var l, m, h, p, y;
  if (r.button !== 0 || r.metaKey || r.ctrlKey || r.shiftKey || r.altKey || r.defaultPrevented) return;
  const n = (m = (l = r.target).closest) == null ? void 0 : m.call(l, "[data-cockpit-start], [data-cockpit-close]"), e = n == null ? void 0 : n.closest(".personal-project-hero");
  if (!e) return;
  r.preventDefault(), window.clearTimeout(c);
  const i = e.querySelector("[data-cockpit-start]"), a = e.querySelector("[data-cockpit-close]"), o = e.querySelector("[data-cockpit-expand]");
  if (n === i) {
    const s = f(e);
    s.opened = !0, s.transferReady && ((h = s.frame.contentWindow) == null || h.postMessage("hmi:preload-vehicle", d)), s.runtimeReady && ((p = s.frame.contentWindow) == null || p.postMessage("hmi:activate-vehicle", d)), s.screen.setAttribute("aria-busy", "true"), i.hidden = !0, a.hidden = !1, o.hidden = !1, a.focus({ preventScroll: !0 }), w();
  } else
    (t == null ? void 0 : t.hero) === e && ((y = t.screen.querySelector("img")) == null || y.removeAttribute("aria-hidden"), t.screen.removeAttribute("aria-busy"), t.frame.remove(), t = void 0), i.hidden = !1, a.hidden = !0, o.hidden = !0, i.focus({ preventScroll: !0 });
});

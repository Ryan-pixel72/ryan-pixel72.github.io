const h = window.location.origin, y = "/hmi/?mode=single&capture&preview&v=startup-2";
let r, s;
const p = /* @__PURE__ */ new WeakSet();
function d(e) {
  if ((r == null ? void 0 : r.hero) === e && r.frame.isConnected) return r;
  r == null || r.frame.remove();
  const n = e.querySelector(".project-laser-surface"), t = document.createElement("iframe");
  return t.title = "智能座舱 · 实时 3D 体验", t.className = "project-cockpit-frame", t.setAttribute("aria-hidden", "true"), t.inert = !0, t.src = y, r = { hero: e, screen: n, frame: t, opened: !1, ready: !1 }, n.append(t), r;
}
function w() {
  var t, o;
  if (!(r != null && r.opened) || !r.ready || !r.frame.isConnected) return;
  const { frame: e, screen: n } = r;
  e.classList.add("is-ready"), e.removeAttribute("aria-hidden"), e.inert = !1, n.removeAttribute("aria-busy"), (t = n.querySelector("img")) == null || t.setAttribute("aria-hidden", "true"), (o = e.contentWindow) == null || o.postMessage("hmi:activate-vehicle", h);
}
window.addEventListener("message", ({ origin: e, source: n, data: t }) => {
  e !== h || n !== (r == null ? void 0 : r.frame.contentWindow) || t !== "hmi:interface-ready" || (r.ready = !0, w());
});
function v(e) {
  var t, o, i;
  const n = (o = (t = e.target).closest) == null ? void 0 : o.call(t, "[data-cockpit-start]");
  !n || (i = navigator.connection) != null && i.saveData || e.type === "pointerover" && (e.pointerType === "touch" || n.contains(e.relatedTarget)) || (window.clearTimeout(s), s = window.setTimeout(() => {
    n.isConnected && n.matches(":hover, :focus-within") && d(n.closest(".personal-project-hero"));
  }, 150));
}
function c() {
  var n;
  const e = navigator.connection;
  if (!(!window.IntersectionObserver || e != null && e.saveData || (n = e == null ? void 0 : e.effectiveType) != null && n.endsWith("2g")))
    for (const t of document.querySelectorAll(".personal-project-hero")) {
      if (p.has(t)) continue;
      p.add(t);
      let o;
      const i = new IntersectionObserver(([a]) => {
        if (window.clearTimeout(o), !t.isConnected) {
          i.disconnect();
          return;
        }
        a.intersectionRatio < 0.45 || (o = window.setTimeout(() => {
          document.hidden || (t.isConnected && d(t), i.disconnect());
        }, 400));
      }, { threshold: 0.45 });
      i.observe(t.querySelector(".project-laser-surface"));
    }
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", c, { once: !0 }) : c();
document.addEventListener("enterPlay", c, !0);
document.addEventListener("pointerover", v, { passive: !0 });
document.addEventListener("focusin", v);
document.addEventListener("click", (e) => {
  var u, l, f;
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.defaultPrevented) return;
  const n = (l = (u = e.target).closest) == null ? void 0 : l.call(u, "[data-cockpit-start], [data-cockpit-close]"), t = n == null ? void 0 : n.closest(".personal-project-hero");
  if (!t) return;
  e.preventDefault(), window.clearTimeout(s);
  const o = t.querySelector("[data-cockpit-start]"), i = t.querySelector("[data-cockpit-close]"), a = t.querySelector("[data-cockpit-expand]");
  if (n === o) {
    const m = d(t);
    m.opened = !0, m.screen.setAttribute("aria-busy", "true"), o.hidden = !0, i.hidden = !1, a.hidden = !1, i.focus({ preventScroll: !0 }), w();
  } else
    (r == null ? void 0 : r.hero) === t && ((f = r.screen.querySelector("img")) == null || f.removeAttribute("aria-hidden"), r.screen.removeAttribute("aria-busy"), r.frame.remove(), r = void 0), o.hidden = !1, i.hidden = !0, a.hidden = !0, o.focus({ preventScroll: !0 });
});

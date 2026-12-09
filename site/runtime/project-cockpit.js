const s = window.location.origin, y = "/hmi/?mode=single&capture&preview&v=startup-3";
let r, d;
const h = /* @__PURE__ */ new WeakSet();
function u(t) {
  if ((r == null ? void 0 : r.hero) === t && r.frame.isConnected) return r;
  r == null || r.frame.remove();
  const n = t.querySelector(".project-laser-surface"), e = document.createElement("iframe");
  return e.title = "智能座舱 · 实时 3D 体验", e.className = "project-cockpit-frame", e.setAttribute("aria-hidden", "true"), e.inert = !0, e.src = y, r = { hero: t, screen: n, frame: e, opened: !1, ready: !1 }, n.append(e), r;
}
function v() {
  var e, i;
  if (!(r != null && r.opened) || !r.ready || !r.frame.isConnected) return;
  const { frame: t, screen: n } = r;
  t.classList.add("is-ready"), t.removeAttribute("aria-hidden"), t.inert = !1, n.removeAttribute("aria-busy"), (e = n.querySelector("img")) == null || e.setAttribute("aria-hidden", "true"), (i = t.contentWindow) == null || i.postMessage("hmi:activate-vehicle", s);
}
window.addEventListener("message", ({ origin: t, source: n, data: e }) => {
  var i;
  t !== s || n !== (r == null ? void 0 : r.frame.contentWindow) || e !== "hmi:interface-ready" || (r.ready = !0, r.opened ? v() : (i = r.frame.contentWindow) == null || i.postMessage("hmi:prepare-vehicle", s));
});
function w(t) {
  var i, o, a;
  const n = (o = (i = t.target).closest) == null ? void 0 : o.call(i, "[data-cockpit-start]"), e = navigator.connection;
  !n || e != null && e.saveData || (a = e == null ? void 0 : e.effectiveType) != null && a.endsWith("2g") || t.type === "pointerover" && (t.pointerType === "touch" || n.contains(t.relatedTarget)) || (window.clearTimeout(d), d = window.setTimeout(() => {
    n.isConnected && n.matches(":hover, :focus-within") && u(n.closest(".personal-project-hero"));
  }, 100));
}
function c() {
  var n;
  const t = navigator.connection;
  if (!(!window.IntersectionObserver || t != null && t.saveData || (n = t == null ? void 0 : t.effectiveType) != null && n.endsWith("2g")))
    for (const e of document.querySelectorAll(".personal-project-hero")) {
      if (h.has(e)) continue;
      h.add(e);
      let i;
      const o = new IntersectionObserver(([a]) => {
        if (window.clearTimeout(i), !e.isConnected) {
          o.disconnect();
          return;
        }
        a.intersectionRatio < 0.45 || (i = window.setTimeout(() => {
          document.hidden || (e.isConnected && u(e), o.disconnect());
        }, 180));
      }, { threshold: 0.45 });
      o.observe(e.querySelector(".project-laser-surface"));
    }
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", c, { once: !0 }) : c();
document.addEventListener("enterPlay", c, !0);
document.addEventListener("pointerover", w, { passive: !0 });
document.addEventListener("focusin", w);
document.addEventListener("click", (t) => {
  var l, f, m;
  if (t.button !== 0 || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.defaultPrevented) return;
  const n = (f = (l = t.target).closest) == null ? void 0 : f.call(l, "[data-cockpit-start], [data-cockpit-close]"), e = n == null ? void 0 : n.closest(".personal-project-hero");
  if (!e) return;
  t.preventDefault(), window.clearTimeout(d);
  const i = e.querySelector("[data-cockpit-start]"), o = e.querySelector("[data-cockpit-close]"), a = e.querySelector("[data-cockpit-expand]");
  if (n === i) {
    const p = u(e);
    p.opened = !0, p.screen.setAttribute("aria-busy", "true"), i.hidden = !0, o.hidden = !1, a.hidden = !1, o.focus({ preventScroll: !0 }), v();
  } else
    (r == null ? void 0 : r.hero) === e && ((m = r.screen.querySelector("img")) == null || m.removeAttribute("aria-hidden"), r.screen.removeAttribute("aria-busy"), r.frame.remove(), r = void 0), i.hidden = !1, o.hidden = !0, a.hidden = !0, i.focus({ preventScroll: !0 });
});

const f = window.location.origin, y = "/hmi/?mode=single&capture&preview&v=startup-2";
let e, o;
function m(t) {
  if ((e == null ? void 0 : e.hero) === t && e.frame.isConnected) return e;
  e == null || e.frame.remove();
  const n = t.querySelector(".project-laser-surface"), r = document.createElement("iframe");
  return r.title = "智能座舱 · 实时 3D 体验", r.className = "project-cockpit-frame", r.setAttribute("aria-hidden", "true"), r.inert = !0, r.src = y, e = { hero: t, screen: n, frame: r, opened: !1, ready: !1 }, n.append(r), e;
}
function p() {
  var r, a;
  if (!(e != null && e.opened) || !e.ready || !e.frame.isConnected) return;
  const { frame: t, screen: n } = e;
  t.classList.add("is-ready"), t.removeAttribute("aria-hidden"), t.inert = !1, n.removeAttribute("aria-busy"), (r = n.querySelector("img")) == null || r.setAttribute("aria-hidden", "true"), (a = t.contentWindow) == null || a.postMessage("hmi:activate-vehicle", f);
}
window.addEventListener("message", ({ origin: t, source: n, data: r }) => {
  t !== f || n !== (e == null ? void 0 : e.frame.contentWindow) || r !== "hmi:interface-ready" || (e.ready = !0, p());
});
function h(t) {
  var r, a, i;
  const n = (a = (r = t.target).closest) == null ? void 0 : a.call(r, "[data-cockpit-start]");
  !n || (i = navigator.connection) != null && i.saveData || t.type === "pointerover" && (t.pointerType === "touch" || n.contains(t.relatedTarget)) || (window.clearTimeout(o), o = window.setTimeout(() => {
    n.isConnected && n.matches(":hover, :focus-within") && m(n.closest(".personal-project-hero"));
  }, 150));
}
document.addEventListener("pointerover", h, { passive: !0 });
document.addEventListener("focusin", h);
document.addEventListener("click", (t) => {
  var c, d, u;
  if (t.button !== 0 || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.defaultPrevented) return;
  const n = (d = (c = t.target).closest) == null ? void 0 : d.call(c, "[data-cockpit-start], [data-cockpit-close]"), r = n == null ? void 0 : n.closest(".personal-project-hero");
  if (!r) return;
  t.preventDefault(), window.clearTimeout(o);
  const a = r.querySelector("[data-cockpit-start]"), i = r.querySelector("[data-cockpit-close]"), s = r.querySelector("[data-cockpit-expand]");
  if (n === a) {
    const l = m(r);
    l.opened = !0, l.screen.setAttribute("aria-busy", "true"), a.hidden = !0, i.hidden = !1, s.hidden = !1, i.focus({ preventScroll: !0 }), p();
  } else
    (e == null ? void 0 : e.hero) === r && ((u = e.screen.querySelector("img")) == null || u.removeAttribute("aria-hidden"), e.screen.removeAttribute("aria-busy"), e.frame.remove(), e = void 0), a.hidden = !1, i.hidden = !0, s.hidden = !0, a.focus({ preventScroll: !0 });
});

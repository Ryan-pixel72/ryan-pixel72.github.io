const a = window.location.origin, S = "/hmi/?mode=single&capture&preview&v=vehicle-speed-4";
let e, f, m;
const y = /* @__PURE__ */ new WeakSet();
function h(r) {
  if ((e == null ? void 0 : e.hero) === r && e.frame.isConnected) return e;
  e == null || e.frame.remove();
  const n = r.querySelector(".project-laser-surface"), t = document.createElement("iframe");
  return t.title = "智能座舱 · 实时 3D 体验", t.className = "project-cockpit-frame", t.setAttribute("aria-hidden", "true"), t.inert = !0, t.src = S, e = { hero: r, screen: n, frame: t, opened: !1, intending: !1, runtimeReady: !1, transferReady: !1, ready: !1 }, n.append(t), e;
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
  var o, s, u;
  const n = (s = (o = r.target).closest) == null ? void 0 : s.call(o, "[data-cockpit-start]"), t = navigator.connection;
  if (!n || t != null && t.saveData || (u = t == null ? void 0 : t.effectiveType) != null && u.endsWith("2g") || r.type === "pointerover" && (r.pointerType === "touch" || n.contains(r.relatedTarget))) return;
  window.clearTimeout(f), window.clearTimeout(m);
  const i = () => n.isConnected && n.matches(":hover, :focus-within");
  f = window.setTimeout(() => {
    i() && h(n.closest(".personal-project-hero"));
  }, 100), m = window.setTimeout(() => {
    var l;
    if (!i() || document.hidden) return;
    const d = h(n.closest(".personal-project-hero"));
    d.intending = !0, d.transferReady && ((l = d.frame.contentWindow) == null || l.postMessage("hmi:preload-vehicle", a));
  }, 420);
}
function b(r) {
  var t, i;
  const n = (i = (t = r.target).closest) == null ? void 0 : i.call(t, "[data-cockpit-start]");
  !n || n.contains(r.relatedTarget) || queueMicrotask(() => {
    var o;
    n.matches(":hover, :focus-within") || e != null && e.opened || (window.clearTimeout(f), window.clearTimeout(m), !((e == null ? void 0 : e.hero) !== n.closest(".personal-project-hero") || !e.intending) && (e.intending = !1, e.transferReady && ((o = e.frame.contentWindow) == null || o.postMessage("hmi:cancel-vehicle-preload", a))));
  });
}
function p() {
  var n;
  const r = navigator.connection;
  if (!(!window.IntersectionObserver || r != null && r.saveData || (n = r == null ? void 0 : r.effectiveType) != null && n.endsWith("2g")))
    for (const t of document.querySelectorAll(".personal-project-hero")) {
      if (y.has(t)) continue;
      y.add(t);
      let i;
      const o = new IntersectionObserver(([s]) => {
        if (window.clearTimeout(i), !t.isConnected) {
          o.disconnect();
          return;
        }
        if (!s.isIntersecting) {
          i = window.setTimeout(() => {
            (e == null ? void 0 : e.hero) !== t || e.opened || t.matches(":focus-within, :hover") || (e.frame.remove(), e = void 0);
          }, 400);
          return;
        }
        i = window.setTimeout(() => {
          document.hidden || t.isConnected && h(t);
        }, 120);
      }, { rootMargin: "240px 0px" });
      o.observe(t.querySelector(".project-laser-surface"));
    }
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", p, { once: !0 }) : p();
document.addEventListener("enterPlay", p, !0);
document.addEventListener("pointerover", T, { passive: !0 });
document.addEventListener("focusin", T);
document.addEventListener("pointerout", b, { passive: !0 });
document.addEventListener("focusout", b);
document.addEventListener("click", (r) => {
  var u, d, l, w, v;
  if (r.button !== 0 || r.metaKey || r.ctrlKey || r.shiftKey || r.altKey || r.defaultPrevented) return;
  const n = (d = (u = r.target).closest) == null ? void 0 : d.call(u, "[data-cockpit-start], [data-cockpit-close]"), t = n == null ? void 0 : n.closest(".personal-project-hero");
  if (!t) return;
  r.preventDefault(), window.clearTimeout(f), window.clearTimeout(m);
  const i = t.querySelector("[data-cockpit-start]"), o = t.querySelector("[data-cockpit-close]"), s = t.querySelector("[data-cockpit-expand]");
  if (n === i) {
    const c = h(t);
    c.opened = !0, c.transferReady && ((l = c.frame.contentWindow) == null || l.postMessage("hmi:start-vehicle-download", a)), c.runtimeReady && ((w = c.frame.contentWindow) == null || w.postMessage("hmi:activate-vehicle", a)), c.screen.setAttribute("aria-busy", "true"), i.hidden = !0, o.hidden = !1, s.hidden = !1, o.focus({ preventScroll: !0 }), g();
  } else
    (e == null ? void 0 : e.hero) === t && ((v = e.screen.querySelector("img")) == null || v.removeAttribute("aria-hidden"), e.screen.removeAttribute("aria-busy"), e.frame.remove(), e = void 0), i.hidden = !1, o.hidden = !0, s.hidden = !0, i.focus({ preventScroll: !0 });
});

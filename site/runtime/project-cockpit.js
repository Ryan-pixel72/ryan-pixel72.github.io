function j({ hero: t, unique: n, cards: r }, i, d) {
  if (t) return [t];
  const o = Math.max(166, Math.min(i * 0.215, 440)) * 1.3, s = i < 600 ? 12 : 18, a = Math.max(1, Math.round(i / (2 * (o + s)))), c = d * (n ? Math.min(o, i * 0.96 / (a * 2) - s) : o);
  return r.slice(0, i < 600 ? 1 : 3).flatMap(([u, ...m]) => {
    const f = (v) => {
      var C;
      return (C = m.find(([A]) => A >= v)) == null ? void 0 : C[1];
    }, h = f(c * (i < 600 ? 0.91 : 0.87));
    return h !== f(c * 1.12) ? [] : [h ? "/runtime/media/project-hd/" + h : u];
  });
}
const l = window.location.origin, H = "/hmi/?mode=single&capture&preview&v=vehicle-speed-16";
let e, w, y;
const E = /* @__PURE__ */ new WeakSet();
function L(t) {
  var n, r;
  for (const { controller: i } of ((n = t.hmiOrbitHead) == null ? void 0 : n.values()) ?? []) i.abort();
  delete t.hmiOrbitHead, t.inert = !0, t.hidden = !0, t.classList.remove("is-ready"), (r = t.contentWindow) == null || r.postMessage("hmi:dispose", l), setTimeout(() => t.remove(), 200);
}
function O(t, n) {
  var d;
  const r = navigator.connection;
  if (!t.hmiOrbitHead || r != null && r.saveData || (d = r == null ? void 0 : r.effectiveType) != null && d.endsWith("2g")) return;
  const i = t.clientWidth * Math.min(devicePixelRatio || 1, 1.5) > 1440 ? 2880 : 1440;
  for (const o of n) {
    const s = "/hmi-assets/orbit-v1/" + i + "/" + o;
    if (t.hmiOrbitHead.has(s)) continue;
    const a = new AbortController(), c = fetch(s, { priority: "high", signal: a.signal });
    c.catch(() => {
    }), t.hmiOrbitHead.set(s, { controller: a, request: c });
  }
}
function b(t) {
  if ((e == null ? void 0 : e.hero) === t && e.frame.isConnected) return e;
  e && L(e.frame);
  const n = t.querySelector(".project-laser-surface"), r = document.createElement("iframe");
  return r.title = "智能座舱 · 实时 3D 体验", r.className = "project-cockpit-frame", r.setAttribute("aria-hidden", "true"), r.inert = !0, r.src = H, e = { hero: t, screen: n, frame: r, opened: !1, intending: !1, runtimeReady: !1, transferReady: !1, ready: !1 }, r.hmiOrbitHead = /* @__PURE__ */ new Map(), n.append(r), O(r, ["1.webp", "119.webp"]), e;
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
  var d, o, s;
  const n = (o = (d = t.target).closest) == null ? void 0 : o.call(d, "[data-cockpit-start]"), r = navigator.connection;
  if (!n || r != null && r.saveData || (s = r == null ? void 0 : r.effectiveType) != null && s.endsWith("2g") || t.type === "pointerover" && (t.pointerType === "touch" || n.contains(t.relatedTarget)) || (window.clearTimeout(w), window.clearTimeout(y), t.type === "focusin" && !n.matches(":focus-visible"))) return;
  const i = () => n.isConnected && n.matches(":hover, :focus-within");
  w = window.setTimeout(() => {
    i() && b(n.closest(".personal-project-hero"));
  }, 100), y = window.setTimeout(() => {
    var c;
    if (!i() || document.hidden) return;
    const a = b(n.closest(".personal-project-hero"));
    a.rendering || a.opened || (a.intending = !0, p(a), !a.rendering && a.transferReady && ((c = a.frame.contentWindow) == null || c.postMessage("hmi:preload-vehicle", l)));
  }, 240);
}
function q(t) {
  var r, i;
  const n = (i = (r = t.target).closest) == null ? void 0 : i.call(r, "[data-cockpit-start]");
  !n || n.contains(t.relatedTarget) || queueMicrotask(() => {
    var d;
    n.matches(":hover, :focus-within") || e != null && e.opened || (window.clearTimeout(w), window.clearTimeout(y), !((e == null ? void 0 : e.hero) !== n.closest(".personal-project-hero") || !e.intending) && (e.intending = !1, e.transferReady && ((d = e.frame.contentWindow) == null || d.postMessage("hmi:cancel-vehicle-preload", l))));
  });
}
function M() {
  var n;
  const t = navigator.connection;
  if (!(!window.IntersectionObserver || t != null && t.saveData || (n = t == null ? void 0 : t.effectiveType) != null && n.endsWith("2g")))
    for (const r of document.querySelectorAll(".personal-project-hero")) {
      if (E.has(r)) continue;
      E.add(r);
      let i;
      const d = new IntersectionObserver(([u]) => {
        if (window.clearTimeout(i), !r.isConnected) {
          d.disconnect();
          return;
        }
        if (!u.isIntersecting) {
          i = window.setTimeout(() => {
            (e == null ? void 0 : e.hero) !== r || e.opened || r.matches(":focus-within") || (L(e.frame), e = void 0);
          }, 400);
          return;
        }
        i = window.setTimeout(() => {
          document.hidden || r.isConnected && b(r);
        }, 50);
      }, { rootMargin: "240px 0px" }), o = r.querySelector(".project-laser-surface");
      if (d.observe(o), !matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const u = r.querySelector("[data-cockpit-start]");
        if (!u) continue;
        let m;
        const f = new IntersectionObserver(([h]) => {
          clearTimeout(m), !(h.intersectionRatio < 0.9) && (m = setTimeout(() => {
            var v;
            document.hidden || (e == null ? void 0 : e.hero) !== r || e.opened || !u.isConnected || t != null && t.effectiveType && t.effectiveType !== "4g" || ((v = e.frame.contentWindow) == null || v.postMessage("hmi:warm-renderer", l), f.disconnect());
          }, 1400));
        }, { threshold: 0.9 });
        f.observe(u);
        continue;
      }
      if (!matchMedia("(min-width: 992px)").matches) continue;
      let s, a;
      o.addEventListener("pointerenter", (u) => {
        u.pointerType === "mouse" && (clearTimeout(a), a = setTimeout(() => {
          (e == null ? void 0 : e.hero) !== r || !o.matches(":hover") || (e.inspecting = !0, p(e));
        }, 800));
      }), o.addEventListener("pointerleave", () => {
        clearTimeout(a), (e == null ? void 0 : e.hero) === r && (e.inspecting = !1);
      });
      const c = new IntersectionObserver(([u]) => {
        var f;
        if (clearTimeout(s), !r.isConnected) {
          c.disconnect();
          return;
        }
        if (u.intersectionRect.height / Math.max(1, Math.min(u.boundingClientRect.height, innerHeight)) < 0.6) {
          (e == null ? void 0 : e.hero) === r && (e.warmHead = !1), (e == null ? void 0 : e.hero) === r && !e.opened && !e.intending && !e.rendering && ((f = e.frame.contentWindow) == null || f.postMessage("hmi:cancel-vehicle-preload", l));
          return;
        }
        s = setTimeout(() => {
          var h;
          document.hidden || !o.isConnected || (e == null ? void 0 : e.hero) !== r || e.opened || e.intending || e.rendering || (e.warmHead = !0, e.cached || e.fastLink ? p(e) : e.transferReady && ((h = e.frame.contentWindow) == null || h.postMessage("hmi:warm-head", l)));
        }, 240);
      }, { threshold: [0, 0.15, 0.25, 0.4, 0.5, 0.6, 0.65, 0.8, 1] });
      c.observe(o);
    }
}
if (document.readyState === "loading" && !document.querySelector("[data-cockpit-start]")) {
  const t = () => {
    n.disconnect(), document.removeEventListener("DOMContentLoaded", t), M();
  }, n = new MutationObserver(() => {
    document.querySelector("[data-cockpit-start]") && t();
  });
  n.observe(document.documentElement, { childList: !0, subtree: !0 }), document.addEventListener("DOMContentLoaded", t, { once: !0 });
} else
  M();
document.addEventListener("enterPlay", M, !0);
document.addEventListener("pointerover", x, { passive: !0 });
document.addEventListener("focusin", x);
document.addEventListener("pointerout", q, { passive: !0 });
document.addEventListener("focusout", q);
document.addEventListener("click", (t) => {
  var s, a, c, u, m;
  if (t.button !== 0 || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.defaultPrevented) return;
  const n = (a = (s = t.target).closest) == null ? void 0 : a.call(s, "[data-cockpit-start], [data-cockpit-close]"), r = n == null ? void 0 : n.closest(".personal-project-hero");
  if (!r) return;
  t.preventDefault(), window.clearTimeout(w), window.clearTimeout(y);
  const i = r.querySelector("[data-cockpit-start]"), d = r.querySelector("[data-cockpit-close]"), o = r.querySelector("[data-cockpit-expand]");
  if (n === i) {
    const f = b(r);
    f.opened = !0, O(f.frame, ["orbitA.bin", "orbitB.bin"]), f.rendering || (f.transferReady && ((c = f.frame.contentWindow) == null || c.postMessage("hmi:start-vehicle-download", l)), f.runtimeReady && ((u = f.frame.contentWindow) == null || u.postMessage("hmi:activate-vehicle", l))), f.screen.setAttribute("aria-busy", "true"), i.hidden = !0, d.hidden = !1, o.hidden = !1, d.focus({ preventScroll: !0 }), R();
  } else
    (e == null ? void 0 : e.hero) === r && ((m = e.screen.querySelector("img")) == null || m.removeAttribute("aria-hidden"), e.screen.removeAttribute("aria-busy"), L(e.frame), e = void 0), i.hidden = !1, d.hidden = !0, o.hidden = !0, i.focus({ preventScroll: !0 });
});
const T = /* @__PURE__ */ new WeakMap(), g = /* @__PURE__ */ new Set();
let S;
function W(t) {
  var i, d;
  if (t.type === "pointerdown" && t.button !== 0) return;
  const n = (d = (i = t.target).closest) == null ? void 0 : d.call(i, 'a.portfolio-project-tile[href^="/projects/"]');
  if (!n || n.origin !== l || t.type === "pointerover" && (t.pointerType === "touch" || n.contains(t.relatedTarget))) return;
  clearTimeout(S);
  const r = () => {
    const o = navigator.connection;
    if (document.hidden || !n.isConnected || navigator.onLine === !1 || o != null && o.saveData || o != null && o.effectiveType && o.effectiveType !== "4g") return;
    const s = document.querySelector("[data-project-lead-artwork]");
    if (!s) return;
    T.has(s) || T.set(s, JSON.parse(s.textContent));
    const a = T.get(s)[n.pathname];
    if (a)
      for (const c of j(a, innerWidth, devicePixelRatio)) {
        if (g.size >= 6 || g.has(c) || !c.startsWith("/runtime/media/")) continue;
        g.add(c);
        const u = new Image();
        u.fetchPriority = "low", u.onerror = () => g.delete(c), u.src = c;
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

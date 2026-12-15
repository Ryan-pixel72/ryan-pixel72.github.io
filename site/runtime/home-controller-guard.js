import { r as G } from "/runtime/chunks/vendor-gsap-DVOWuvh0.js";
import { t as P } from "/runtime/chunks/frame-sequence-BlLQ78La.js";
import { HomePage as R } from "/runtime/chunks/Home-CP9IjgzK.js";
import { CareerPage as A } from "/runtime/chunks/Career-BrufBxlm.js";
var j = { crane: { key: "/runtime/media/edebb7af8d8589c0f8fd.avif", files: ["crane-0-1ddaba2cba34.bin", "crane-1-730050396352.bin", "crane-2-df9e5e5c6676.bin", "crane-3-0453ced32a66.bin", "crane-4-f6b5ccfe164d.bin", "crane-5-9f23014f6192.bin", "crane-6-ef1649e07fde.bin", "crane-7-5e861d5d63f6.bin", "crane-8-ddc5b59b615c.bin", "crane-9-f6a6be5d2011.bin"], stride: 8, length: 353, span: 48 }, truck: { key: "/runtime/media/602bf581df7f68583256.avif", files: ["truck-0-66297ab82eab.bin", "truck-1-dfcd56e5c5a4.bin", "truck-2-a39c15d6e833.bin", "truck-3-3d49bd03d761.bin", "truck-4-529092a4b806.bin", "truck-5-7a2645db6cdf.bin", "truck-6-8fece7ad8ce9.bin", "truck-7-b5ade654984a.bin"], stride: 8, length: 89, span: 16 }, mobile: { key: "/runtime/media/f8b759d93d198ac08ea9.avif", files: ["mobile-0-33929be10c22.bin", "mobile-1-d395285d266d.bin", "mobile-2-b380b4182a46.bin", "mobile-3-65a30ddb4895.bin"], stride: 4, length: 63, span: 48 }, rotate: { key: "/runtime/media/172a2c77139b31606778.avif", files: ["rotate-0-2b0bb3fefc7b.bin", "rotate-1-48bf8172cf54.bin", "rotate-2-298310bb7884.bin"], stride: 4, length: 49, span: 48 } };
const u = j, I = "/runtime/media/scroll-v1/", w = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new WeakMap(), q = () => {
  var o, e;
  return ((o = navigator.connection) == null ? void 0 : o.saveData) || /2g/.test(((e = navigator.connection) == null ? void 0 : e.effectiveType) || "");
};
function W(o) {
  return w.has(o) || w.set(o, { files: /* @__PURE__ */ new Map(), blobs: /* @__PURE__ */ new Map(), failed: /* @__PURE__ */ new Set() }), w.get(o);
}
function y(o, e, t = "low") {
  const r = o.files[e], i = W(o);
  if (!r || i.files.has(e) || i.failed.has(e)) return;
  const a = new AbortController();
  i.files.set(e, a);
  const c = setTimeout(() => a.abort(), 15e3);
  fetch(I + r, { priority: t, signal: a.signal }).then(async (d) => {
    var f, b;
    if (!d.ok) throw new Error("Missing motion pack");
    const s = (b = (f = d.body) == null ? void 0 : f.getReader) == null ? void 0 : b.call(f);
    let l = new Uint8Array();
    do {
      const m = s ? await s.read() : { value: new Uint8Array(await d.arrayBuffer()) };
      if (m.done || w.get(o) !== i) break;
      let p = m.value;
      l.length && (p = new Uint8Array(l.length + m.value.length), p.set(l), p.set(m.value, l.length));
      const k = new DataView(p.buffer, p.byteOffset, p.byteLength);
      let n = 0;
      for (; n + 6 <= p.length; ) {
        const h = k.getUint16(n, !0), g = k.getUint32(n + 2, !0);
        if (h >= o.length || !g || g > 4 * 1024 * 1024) throw new Error("Invalid frame");
        if (n + 6 + g > p.length) break;
        n += 6, i.blobs.set(h, new Blob([p.subarray(n, n + g)], { type: "image/avif" })), n += g;
      }
      if (l = p.subarray(n), n)
        for (const h of _) h.plan === o && h.pump();
    } while (s);
    if (l.length || !i.blobs.size) throw new Error("Incomplete motion pack");
  }).catch(() => {
    i.failed.add(e);
  }).finally(() => {
    clearTimeout(c);
    for (const d of _) d.plan === o && d.pump();
  });
}
function v() {
  if (document.readyState !== "complete") {
    window.addEventListener("load", v, { once: !0 });
    return;
  }
  const o = innerWidth <= 767;
  document.hidden || !document.querySelector(".home-service-wrap") || q() || (y(o ? u.mobile : u.crane, 0, "auto"), o && y(u.rotate, 0));
}
function U(o = !1) {
  const e = !o && document.querySelector(".home-service-wrap");
  for (const [t, r] of w)
    if (!(e && innerWidth <= 767 == (t === u.mobile || t === u.rotate))) {
      w.delete(t);
      for (const i of r.files.values()) i.abort();
    }
}
class B {
  constructor(e, t) {
    this.seq = e, this.plan = t, this.store = W(t), this.padding = e.totalFrames - t.length, this.decoded = /* @__PURE__ */ new Map(), this.pending = /* @__PURE__ */ new Set(), this.bad = /* @__PURE__ */ new Set(), this.direction = 1, this.target = 0, this.small = matchMedia("(pointer: coarse)").matches || innerWidth <= 1024, this.mobile = t === u.mobile || t === u.rotate, _.add(this);
  }
  group(e) {
    const { stride: t, length: r, span: i } = this.plan;
    return e === r - 1 || e % t === 0 ? 0 : e % (t / 2) === 0 ? 1 : 2 + Math.floor(e / i);
  }
  // Both phone sequences paint one canvas. Late arrivals from the inactive
  // sequence must never overwrite the frame on the other side of the seam.
  ownsCanvas() {
    if (!this.mobile) return !0;
    const e = [..._].find((i) => i.plan === u.rotate && i.seq.canvas === this.seq.canvas), t = e == null ? void 0 : e.seq._st;
    return t && t.scroll() >= t.start ? this === e : this.plan === u.mobile;
  }
  update(e) {
    const t = Math.max(0, Math.min(this.plan.length - 1, Math.floor(e) - this.padding)), r = t - this.target;
    r && (this.direction = Math.sign(r)), this.speed = 0.65 * (this.speed || 0) + 0.35 * Math.abs(r), this.target = t, this.settled = !1, clearTimeout(this.stop), this.stop = setTimeout(() => {
      this.settled = !0, this.pump(), this.paint();
    }, 130), this.pump();
  }
  pump() {
    var p, k;
    if (this.seq._destroyed || document.hidden) return;
    const { plan: e, target: t, direction: r, store: i } = this, { length: a, stride: c } = e, d = !this.settled && this.speed > 0.7;
    if (e === u.crane && !this.truckWarmed && !q() && t > 0 && t < a - 1) {
      this.truckWarmed = !0;
      for (const n of document.querySelectorAll(".home-service-truck-inner img")) n.loading = "eager";
    }
    e === u.crane && !q() && t > a * 0.3 && t < a - 1 && y(u.truck, 1);
    const s = t > 0 || ((p = this.seq._st) == null ? void 0 : p.start) - (((k = this.seq._st) == null ? void 0 : k.scroll()) ?? scrollY) < innerHeight * 2.5;
    (!q() || s) && y(e, 0, "high");
    const l = e === u.truck && d && this.speed > 2;
    if (s && !q() && t < a - 1 && !l) {
      y(e, 1);
      const n = Math.min(a - 1, Math.max(0, t + r * Math.round(12 + Math.min(this.speed, 4) * 6)));
      (!d || i.blobs.size > 0) && y(e, 2 + Math.floor(t / e.span)), t && (!this.small || d) && y(e, 2 + Math.floor(n / e.span));
    }
    const f = Math.min(c, Math.max(1, Math.round(this.speed || 1))), b = /* @__PURE__ */ new Set([t]), m = this.small ? 5 : 9;
    for (let n = 1; s && n <= c; n++) {
      for (const h of [t + r * n, t - r * n])
        i.blobs.has(h) && b.add(h);
      if (b.size >= 3) break;
    }
    for (let n = 1; s && n <= m && t < a - 1; n++) {
      const h = t + r * n * f;
      for (const g of [f, c / 2, c]) {
        const x = Math.round(h / g) * g;
        if (i.blobs.has(x)) {
          b.add(x);
          break;
        }
      }
    }
    for (const [n, h] of this.decoded)
      n === this.last || b.has(n) || Math.abs(n - t) <= 3 && this.decoded.size <= m + 3 || this.discard(n, h);
    for (const n of b) {
      if (this.pending.size >= (this.small ? 2 : 3)) break;
      if (n < 0 || n >= a || this.decoded.has(n) || this.pending.has(n) || this.bad.has(n)) continue;
      const h = i.blobs.get(n);
      !h && !(n === t && (i.failed.has(this.group(n)) || this.settled && (s || n === 0))) || this.load(n, h);
    }
  }
  load(e, t) {
    const r = new Image(), i = t && URL.createObjectURL(t), a = this.seq.frameURLs[e + this.padding];
    this.pending.add(e), r.decoding = "async", r.onload = async () => {
      var c;
      try {
        await ((c = r.decode) == null ? void 0 : c.call(r));
      } catch {
      }
      if (r.onload = r.onerror = null, this.pending.delete(e), this.seq._destroyed || !r.naturalWidth) {
        i && URL.revokeObjectURL(i);
        return;
      }
      this.decoded.set(e, { image: r, url: i }), this.seq.loadedSet.add(e + this.padding), this.seq.isReady = !0, this.paint(), this.pump();
    }, r.onerror = () => {
      i && URL.revokeObjectURL(i), this.pending.delete(e), !this.seq._destroyed && (t ? this.load(e, null) : (this.bad.add(e), this.pump()));
    }, r.src = i || a;
  }
  paint() {
    if (!this.ownsCanvas() || this.seq._destroyed || !this.decoded.size) return;
    const e = this.seq;
    let t = this.last;
    for (const d of this.decoded.keys())
      (t == null || Math.abs(d - this.target) < Math.abs(t - this.target)) && (t = d);
    const r = this.decoded.get(t).image, i = e._displayWidth, a = e._displayHeight;
    if (!i || !a || this.last === t && e.currentFrame !== -1 && e.canvas.__motionLayer === this) return;
    const c = e._computeDrawParams(r.naturalWidth, r.naturalHeight, i, a);
    e.clear && e.ctx.clearRect(0, 0, i, a), e.canvas.__motionLayer = this, e.ctx.globalAlpha = 1, e.ctx.drawImage(r, c.sx, c.sy, c.sw, c.sh, c.dx, c.dy, c.dw, c.dh), this.last = t, e.currentFrame = t + this.padding;
  }
  discard(e, t) {
    t.url && URL.revokeObjectURL(t.url), this.decoded.delete(e), this.seq.loadedSet.delete(e + this.padding);
  }
  dispose() {
    clearTimeout(this.stop), _.delete(this);
    for (const [e, t] of this.decoded) this.discard(e, t);
    this.seq.canvas.__motionLayer === this && delete this.seq.canvas.__motionLayer, queueMicrotask(U);
  }
}
function D(o, e, t) {
  var s;
  if (!o || !e.lenis) return !1;
  const r = innerWidth <= 767, i = document.querySelector(".body-inner"), a = e.lenis.rootElement === i !== r, c = e.lenis.scroll;
  a && (r || Object.assign(document.body.style, { position: "relative", maxHeight: "none", inset: "auto" }), t.defaults({ scroller: r ? i : window }), t.scrollerProxy(i, null), e.reInit());
  const d = e.lenis;
  d.resize(), d.scrollTo(0, { immediate: !0, force: !0 });
  for (const l of o) (s = l.resize) == null || s.call(l);
  return t.refresh(), d.scrollTo(c, { immediate: !0, force: !0 }), !0;
}
function J(o, e) {
  window.__resizeHomeMotion = D;
  const t = e.prototype.trigger;
  e.prototype.trigger = function(s) {
    const l = t.call(this, s);
    return v(), l;
  };
  const r = e.prototype.resize;
  e.prototype.resize = function() {
    const s = this._truckSequence;
    return s && innerWidth > 767 && s.totalFrames > u.truck.length != innerWidth <= 991 && (s.destroy(), this._truckSequence = null), r.call(this);
  };
  const i = e.prototype.destroy;
  e.prototype.destroy = function(s) {
    i.call(this, s), s || U(!0);
  };
  const a = o.prototype, c = a._updateCanvasSize;
  a._updateCanvasSize = function() {
    c.call(this);
    const s = this.canvas.__motionLayer;
    s && (s.seq.currentFrame = -1, s.paint());
  };
  const d = { ensure: a._ensureFramesAround, render: a._renderFrame, destroy: a.destroy };
  a._ensureFramesAround = function(s) {
    let l = M.get(this);
    if (!l) {
      const f = Object.values(u).find((b) => b.key === this.frameURLs[0]);
      if (!f || typeof URL.createObjectURL != "function") return d.ensure.call(this, s);
      l = new B(this, f), M.set(this, l);
    }
    l.update(s);
  }, a._renderFrame = function(s) {
    const l = M.get(this);
    if (!l) return d.render.call(this, s);
    l.paint();
  }, a.destroy = function() {
    var s;
    (s = M.get(this)) == null || s.dispose(), M.delete(this), d.destroy.call(this);
  }, document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      v();
      for (const s of _) s.pump();
    }
  }), matchMedia("(max-width: 767px)").addEventListener("change", () => {
    U(), v();
  }), v();
}
J(P, R.Service);
const F = R.Service.prototype, K = F.onTrigger;
F.onTrigger = function() {
  K.call(this), document.fonts.ready.then(() => {
    var o;
    if ((o = this.el) != null && o.isConnected)
      for (const e of G.getAll())
        e.enabled && e.end == null && this.el.contains(e.trigger) && e.refresh();
  });
};
var H, z;
const S = (z = (H = A) == null ? void 0 : H.Hero) == null ? void 0 : z.prototype, T = S == null ? void 0 : S.setup;
if (T && !T.__personalCareerHeroGuard) {
  const o = function(e, t) {
    var i, a;
    const r = (a = (i = e == null ? void 0 : e.next) == null ? void 0 : i.container) == null ? void 0 : a.querySelector(".personal-career-hero");
    if (!r) return T.call(this, e, t);
    ["tlOnce", "tlEnter", "tlTriggerEnter", "tlParallax"].forEach((c) => {
      var d;
      (d = this[c]) == null || d.kill(), this[c] = null;
    }), this.el = r;
  };
  o.__personalCareerHeroGuard = !0, S.setup = o;
}
var C, O;
const L = (O = (C = R) == null ? void 0 : C.Hero) == null ? void 0 : O.prototype, E = L == null ? void 0 : L.setupGlobe;
if (E && !E.__personalLightPillarGuard) {
  const o = function() {
    var t;
    const e = (t = this.el) == null ? void 0 : t.querySelector(".home-hero-globe");
    if (!e) return E.call(this);
    e.querySelectorAll("#globe").forEach((r) => {
      r.removeAttribute("id"), r.dataset.replacedBy = "light-pillar";
    }), e.querySelectorAll(".globe-label").forEach((r) => r.remove()), this.canvasEl = null;
  };
  o.__personalLightPillarGuard = !0, L.setupGlobe = o;
}
const N = {
  Partners: ".home-partners-wrap",
  Insight: ".home-ins-wrap",
  Faq: ".home-faq-wrap"
};
Object.entries(N).forEach(([o, e]) => {
  var a, c;
  const t = (a = R) == null ? void 0 : a[o], r = (c = t == null ? void 0 : t.prototype) == null ? void 0 : c.trigger;
  if (!r || r.__personalMissingRootGuard) return;
  const i = function(s) {
    var f;
    const l = (f = s == null ? void 0 : s.next) == null ? void 0 : f.container;
    if (!(l != null && l.querySelector(e))) {
      this.el = null;
      return;
    }
    return r.call(this, s);
  };
  i.__personalMissingRootGuard = !0, t.prototype.trigger = i;
});
const V = {
  Intro: ".career-intro-wrap",
  Ev: ".career-ev-wrap",
  Expect: ".career-expect-wrap",
  Process: ".career-process-wrap",
  Job: ".career-job-wrap",
  Testi: ".career-testi-wrap",
  Cta: ".career-cta-wrap"
};
Object.entries(V).forEach(([o, e]) => {
  var a, c;
  const t = (a = A) == null ? void 0 : a[o], r = (c = t == null ? void 0 : t.prototype) == null ? void 0 : c.trigger;
  if (!r || r.__personalMissingRootGuard) return;
  const i = function(d) {
    var s, l;
    if (!((l = (s = d == null ? void 0 : d.next) == null ? void 0 : s.container) != null && l.querySelector(e))) {
      this.el = null;
      return;
    }
    return r.call(this, d);
  };
  i.__personalMissingRootGuard = !0, t.prototype.trigger = i;
});

import { r as F } from "/runtime/chunks/vendor-gsap-DVOWuvh0.js";
import { t as G } from "/runtime/chunks/frame-sequence-BlLQ78La.js";
import { HomePage as L } from "/runtime/chunks/Home-CP9IjgzK.js";
import { CareerPage as O } from "/runtime/chunks/Career-BrufBxlm.js";
var j = { crane: { key: "/runtime/media/edebb7af8d8589c0f8fd.avif", files: ["crane-0-1ddaba2cba34.bin", "crane-1-730050396352.bin", "crane-2-df9e5e5c6676.bin", "crane-3-0453ced32a66.bin", "crane-4-f6b5ccfe164d.bin", "crane-5-9f23014f6192.bin", "crane-6-ef1649e07fde.bin", "crane-7-5e861d5d63f6.bin", "crane-8-ddc5b59b615c.bin", "crane-9-f6a6be5d2011.bin"], stride: 8, length: 353, span: 48 }, truck: { key: "/runtime/media/602bf581df7f68583256.avif", files: ["truck-0-66297ab82eab.bin", "truck-1-dfcd56e5c5a4.bin", "truck-2-a39c15d6e833.bin", "truck-3-3d49bd03d761.bin", "truck-4-529092a4b806.bin", "truck-5-7a2645db6cdf.bin", "truck-6-8fece7ad8ce9.bin", "truck-7-b5ade654984a.bin"], stride: 8, length: 89, span: 16 }, mobile: { key: "/runtime/media/f8b759d93d198ac08ea9.avif", files: ["mobile-0-33929be10c22.bin", "mobile-1-d395285d266d.bin", "mobile-2-b380b4182a46.bin", "mobile-3-65a30ddb4895.bin"], stride: 4, length: 63, span: 48 }, rotate: { key: "/runtime/media/172a2c77139b31606778.avif", files: ["rotate-0-2b0bb3fefc7b.bin", "rotate-1-48bf8172cf54.bin", "rotate-2-298310bb7884.bin"], stride: 4, length: 49, span: 48 } };
const f = j, I = "/runtime/media/scroll-v1/", w = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new WeakMap(), q = () => {
  var o, e;
  return ((o = navigator.connection) == null ? void 0 : o.saveData) || /2g/.test(((e = navigator.connection) == null ? void 0 : e.effectiveType) || "");
};
function P(o) {
  return w.has(o) || w.set(o, { files: /* @__PURE__ */ new Map(), ready: /* @__PURE__ */ new Set(), blobs: /* @__PURE__ */ new Map(), failed: /* @__PURE__ */ new Set() }), w.get(o);
}
function y(o, e, t = "low") {
  const r = o.files[e], i = P(o);
  if (!r || i.files.has(e) || i.failed.has(e)) return;
  const a = new AbortController();
  i.files.set(e, a);
  const l = setTimeout(() => a.abort(), 15e3);
  fetch(I + r, { priority: t, signal: a.signal }).then(async (c) => {
    var u, m;
    if (!c.ok) throw new Error("Missing motion pack");
    const s = (m = (u = c.body) == null ? void 0 : u.getReader) == null ? void 0 : m.call(u);
    let d = new Uint8Array();
    do {
      const b = s ? await s.read() : { value: new Uint8Array(await c.arrayBuffer()) };
      if (b.done || w.get(o) !== i) break;
      let p = b.value;
      d.length && (p = new Uint8Array(d.length + b.value.length), p.set(d), p.set(b.value, d.length));
      const k = new DataView(p.buffer, p.byteOffset, p.byteLength);
      let n = 0;
      for (; n + 6 <= p.length; ) {
        const h = k.getUint16(n, !0), g = k.getUint32(n + 2, !0);
        if (h >= o.length || !g || g > 4 * 1024 * 1024) throw new Error("Invalid frame");
        if (n + 6 + g > p.length) break;
        n += 6, i.blobs.set(h, new Blob([p.subarray(n, n + g)], { type: "image/avif" })), n += g;
      }
      if (d = p.subarray(n), n)
        for (const h of _) h.plan === o && h.pump();
    } while (s);
    if (d.length || !i.blobs.size) throw new Error("Incomplete motion pack");
    i.ready.add(e);
  }).catch(() => {
    i.failed.add(e);
  }).finally(() => {
    clearTimeout(l);
    for (const c of _) c.plan === o && c.pump();
  });
}
function v() {
  const o = innerWidth <= 767;
  document.hidden || !document.querySelector(".home-service-wrap") || q() || (y(o ? f.mobile : f.crane, 0, "high"), o && y(f.rotate, 0));
}
function E(o = !1) {
  const e = !o && document.querySelector(".home-service-wrap");
  for (const [t, r] of w)
    if (!(e && innerWidth <= 767 == (t === f.mobile || t === f.rotate))) {
      w.delete(t);
      for (const i of r.files.values()) i.abort();
    }
}
class B {
  constructor(e, t) {
    this.seq = e, this.plan = t, this.store = P(t), this.padding = e.totalFrames - t.length, this.decoded = /* @__PURE__ */ new Map(), this.pending = /* @__PURE__ */ new Set(), this.remote = /* @__PURE__ */ new Map(), this.bad = /* @__PURE__ */ new Set(), this.direction = 1, this.target = 0, this.small = matchMedia("(pointer: coarse)").matches || innerWidth <= 1024, this.mobile = t === f.mobile || t === f.rotate, _.add(this);
  }
  group(e) {
    const { stride: t, length: r, span: i } = this.plan;
    return e === r - 1 || e % t === 0 ? 0 : e % (t / 2) === 0 ? 1 : 2 + Math.floor(e / i);
  }
  // Both phone sequences paint one canvas. Late arrivals from the inactive
  // sequence must never overwrite the frame on the other side of the seam.
  ownsCanvas() {
    if (!this.mobile) return !0;
    const e = [..._].find((i) => i.plan === f.rotate && i.seq.canvas === this.seq.canvas), t = e == null ? void 0 : e.seq._st;
    return t && t.scroll() >= t.start ? this === e : this.plan === f.mobile;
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
    const { plan: e, target: t, direction: r, store: i } = this, { length: a, stride: l } = e, c = !this.settled && this.speed > 0.7;
    if (e === f.crane && !this.truckWarmed && !q() && t > 0 && t < a - 1) {
      this.truckWarmed = !0;
      for (const n of document.querySelectorAll(".home-service-truck-inner img")) n.loading = "eager";
    }
    e === f.crane && !q() && t > a * 0.3 && t < a - 1 && y(f.truck, 1);
    const s = t > 0 || ((p = this.seq._st) == null ? void 0 : p.start) - (((k = this.seq._st) == null ? void 0 : k.scroll()) ?? scrollY) < innerHeight * 2.5;
    (!q() || s) && y(e, 0, "high");
    const d = e === f.truck && c && this.speed > 2;
    if (s && i.ready.has(0) && !q() && t < a - 1 && !d) {
      y(e, 1);
      const n = Math.min(a - 1, Math.max(0, t + r * Math.round(12 + Math.min(this.speed, 4) * 6)));
      (i.ready.has(1) || this.settled) && y(e, 2 + Math.floor(t / e.span)), i.ready.has(1) && t && (!this.small || c) && y(e, 2 + Math.floor(n / e.span));
    }
    const u = Math.min(l, Math.max(1, Math.round(this.speed || 1))), m = /* @__PURE__ */ new Set([t]);
    if (this.settled)
      for (const n of this.remote.keys()) n !== t && this.cancelRemote(n);
    const b = this.small ? 5 : 9;
    for (let n = 1; s && n <= l; n++) {
      for (const h of [t + r * n, t - r * n])
        i.blobs.has(h) && m.add(h);
      if (m.size >= 3) break;
    }
    for (let n = 1; s && n <= b && t < a - 1; n++) {
      const h = t + r * n * u;
      for (const g of [u, l / 2, l]) {
        const H = Math.round(h / g) * g;
        if (i.blobs.has(H)) {
          m.add(H);
          break;
        }
      }
    }
    for (const [n, h] of this.decoded)
      n === this.last || m.has(n) || Math.abs(n - t) <= 3 && this.decoded.size <= b + 3 || this.discard(n, h);
    for (const n of m) {
      if (this.pending.size >= (this.small ? 2 : 3)) break;
      if (n < 0 || n >= a || this.decoded.has(n) || this.pending.has(n) || this.bad.has(n)) continue;
      const h = i.blobs.get(n);
      !h && this.remote.size || !h && !(n === t && (i.failed.has(this.group(n)) || this.settled && (s || n === 0))) || this.load(n, h);
    }
  }
  load(e, t) {
    const r = new Image(), i = t && URL.createObjectURL(t), a = this.seq.frameURLs[e + this.padding];
    t ? (this.pending.add(e), this.cancelRemote(e)) : (this.remote.set(e, r), r.fetchPriority = "high");
    const l = () => {
      t ? this.pending.delete(e) : this.remote.delete(e);
    };
    r.decoding = "async", r.onload = async () => {
      var c;
      try {
        await ((c = r.decode) == null ? void 0 : c.call(r));
      } catch {
      }
      if (r.onload = r.onerror = null, l(), this.seq._destroyed || !r.naturalWidth || this.decoded.has(e)) {
        i && URL.revokeObjectURL(i);
        return;
      }
      this.decoded.set(e, { image: r, url: i }), this.seq.loadedSet.add(e + this.padding), this.seq.isReady = !0, this.paint(), this.pump();
    }, r.onerror = () => {
      i && URL.revokeObjectURL(i), l(), !this.seq._destroyed && (t ? this.load(e, null) : (this.bad.add(e), this.pump()));
    }, r.src = i || a;
  }
  paint() {
    if (!this.ownsCanvas() || this.seq._destroyed || !this.decoded.size) return;
    const e = this.seq;
    let t = this.last;
    for (const c of this.decoded.keys())
      (t == null || Math.abs(c - this.target) < Math.abs(t - this.target)) && (t = c);
    const r = this.decoded.get(t).image, i = e._displayWidth, a = e._displayHeight;
    if (!i || !a || this.last === t && e.currentFrame !== -1 && e.canvas.__motionLayer === this) return;
    const l = e._computeDrawParams(r.naturalWidth, r.naturalHeight, i, a);
    e.clear && e.ctx.clearRect(0, 0, i, a), e.canvas.__motionLayer = this, e.ctx.globalAlpha = 1, e.ctx.drawImage(r, l.sx, l.sy, l.sw, l.sh, l.dx, l.dy, l.dw, l.dh), this.last = t, e.currentFrame = t + this.padding;
  }
  discard(e, t) {
    t.url && URL.revokeObjectURL(t.url), this.decoded.delete(e), this.seq.loadedSet.delete(e + this.padding);
  }
  cancelRemote(e) {
    const t = this.remote.get(e);
    t && (t.onload = t.onerror = null, t.removeAttribute("src"), this.remote.delete(e));
  }
  dispose() {
    for (const e of this.remote.keys()) this.cancelRemote(e);
    clearTimeout(this.stop), _.delete(this);
    for (const [e, t] of this.decoded) this.discard(e, t);
    this.seq.canvas.__motionLayer === this && delete this.seq.canvas.__motionLayer, queueMicrotask(E);
  }
}
function D(o, e, t) {
  var s;
  if (!o || !e.lenis) return !1;
  const r = innerWidth <= 767, i = document.querySelector(".body-inner"), a = e.lenis.rootElement === i !== r, l = e.lenis.scroll;
  a && (r || Object.assign(document.body.style, { position: "relative", maxHeight: "none", inset: "auto" }), t.defaults({ scroller: r ? i : window }), t.scrollerProxy(i, null), e.reInit());
  const c = e.lenis;
  c.resize(), c.scrollTo(0, { immediate: !0, force: !0 });
  for (const d of o) (s = d.resize) == null || s.call(d);
  return t.refresh(), c.scrollTo(l, { immediate: !0, force: !0 }), !0;
}
function J(o, e) {
  window.__resizeHomeMotion = D;
  const t = e.prototype.trigger;
  e.prototype.trigger = function(s) {
    const d = t.call(this, s);
    return v(), d;
  };
  const r = e.prototype.resize;
  e.prototype.resize = function() {
    const s = this._truckSequence;
    return s && innerWidth > 767 && s.totalFrames > f.truck.length != innerWidth <= 991 && (s.destroy(), this._truckSequence = null), r.call(this);
  };
  const i = e.prototype.destroy;
  e.prototype.destroy = function(s) {
    i.call(this, s), s || E(!0);
  };
  const a = o.prototype, l = a._updateCanvasSize;
  a._updateCanvasSize = function() {
    l.call(this);
    const s = this.canvas.__motionLayer;
    s && (s.seq.currentFrame = -1, s.paint());
  };
  const c = { ensure: a._ensureFramesAround, render: a._renderFrame, destroy: a.destroy };
  a._ensureFramesAround = function(s) {
    let d = M.get(this);
    if (!d) {
      const u = Object.values(f).find((m) => m.key === this.frameURLs[0]);
      if (!u || typeof URL.createObjectURL != "function") return c.ensure.call(this, s);
      d = new B(this, u), M.set(this, d);
    }
    d.update(s);
  }, a._renderFrame = function(s) {
    const d = M.get(this);
    if (!d) return c.render.call(this, s);
    d.paint();
  }, a.destroy = function() {
    var s;
    (s = M.get(this)) == null || s.dispose(), M.delete(this), c.destroy.call(this);
  }, document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      v();
      for (const s of _) s.pump();
    }
  }), matchMedia("(max-width: 767px)").addEventListener("change", () => {
    E(), v();
  }), v();
}
J(G, L.Service);
const W = L.Service.prototype, K = W.onTrigger;
W.onTrigger = function() {
  K.call(this), document.fonts.ready.then(() => {
    var o;
    if ((o = this.el) != null && o.isConnected)
      for (const e of F.getAll())
        e.enabled && e.end == null && this.el.contains(e.trigger) && e.refresh();
  });
};
var z, x;
const R = (x = (z = O) == null ? void 0 : z.Hero) == null ? void 0 : x.prototype, T = R == null ? void 0 : R.setup;
if (T && !T.__personalCareerHeroGuard) {
  const o = function(e, t) {
    var i, a;
    const r = (a = (i = e == null ? void 0 : e.next) == null ? void 0 : i.container) == null ? void 0 : a.querySelector(".personal-career-hero");
    if (!r) return T.call(this, e, t);
    ["tlOnce", "tlEnter", "tlTriggerEnter", "tlParallax"].forEach((l) => {
      var c;
      (c = this[l]) == null || c.kill(), this[l] = null;
    }), this.el = r;
  };
  o.__personalCareerHeroGuard = !0, R.setup = o;
}
var A, C;
const S = (C = (A = L) == null ? void 0 : A.Hero) == null ? void 0 : C.prototype, U = S == null ? void 0 : S.setupGlobe;
if (U && !U.__personalLightPillarGuard) {
  const o = function() {
    var t;
    const e = (t = this.el) == null ? void 0 : t.querySelector(".home-hero-globe");
    if (!e) return U.call(this);
    e.querySelectorAll("#globe").forEach((r) => {
      r.removeAttribute("id"), r.dataset.replacedBy = "light-pillar";
    }), e.querySelectorAll(".globe-label").forEach((r) => r.remove()), this.canvasEl = null;
  };
  o.__personalLightPillarGuard = !0, S.setupGlobe = o;
}
const N = {
  Partners: ".home-partners-wrap",
  Insight: ".home-ins-wrap",
  Faq: ".home-faq-wrap"
};
Object.entries(N).forEach(([o, e]) => {
  var a, l;
  const t = (a = L) == null ? void 0 : a[o], r = (l = t == null ? void 0 : t.prototype) == null ? void 0 : l.trigger;
  if (!r || r.__personalMissingRootGuard) return;
  const i = function(s) {
    var u;
    const d = (u = s == null ? void 0 : s.next) == null ? void 0 : u.container;
    if (!(d != null && d.querySelector(e))) {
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
  var a, l;
  const t = (a = O) == null ? void 0 : a[o], r = (l = t == null ? void 0 : t.prototype) == null ? void 0 : l.trigger;
  if (!r || r.__personalMissingRootGuard) return;
  const i = function(c) {
    var s, d;
    if (!((d = (s = c == null ? void 0 : c.next) == null ? void 0 : s.container) != null && d.querySelector(e))) {
      this.el = null;
      return;
    }
    return r.call(this, c);
  };
  i.__personalMissingRootGuard = !0, t.prototype.trigger = i;
});

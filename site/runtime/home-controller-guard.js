import { r as F } from "/runtime/chunks/vendor-gsap-DVOWuvh0.js";
import { t as G } from "/runtime/chunks/frame-sequence-BlLQ78La.js";
import { HomePage as T } from "/runtime/chunks/Home-CP9IjgzK.js";
import { CareerPage as P } from "/runtime/chunks/Career-BrufBxlm.js";
var j = { crane: { key: "/runtime/media/edebb7af8d8589c0f8fd.avif", files: ["crane-0-1ddaba2cba34.bin", "crane-1-730050396352.bin", "crane-2-df9e5e5c6676.bin", "crane-3-0453ced32a66.bin", "crane-4-f6b5ccfe164d.bin", "crane-5-9f23014f6192.bin", "crane-6-ef1649e07fde.bin", "crane-7-5e861d5d63f6.bin", "crane-8-ddc5b59b615c.bin", "crane-9-f6a6be5d2011.bin"], stride: 8, length: 353, span: 48 }, truck: { key: "/runtime/media/602bf581df7f68583256.avif", files: ["truck-0-66297ab82eab.bin", "truck-1-dfcd56e5c5a4.bin", "truck-2-a39c15d6e833.bin", "truck-3-3d49bd03d761.bin", "truck-4-529092a4b806.bin", "truck-5-7a2645db6cdf.bin", "truck-6-8fece7ad8ce9.bin", "truck-7-b5ade654984a.bin"], stride: 8, length: 89, span: 16 }, mobile: { key: "/runtime/media/f8b759d93d198ac08ea9.avif", files: ["mobile-0-33929be10c22.bin", "mobile-1-d395285d266d.bin", "mobile-2-b380b4182a46.bin", "mobile-3-65a30ddb4895.bin"], stride: 4, length: 63, span: 48 }, rotate: { key: "/runtime/media/172a2c77139b31606778.avif", files: ["rotate-0-2b0bb3fefc7b.bin", "rotate-1-48bf8172cf54.bin", "rotate-2-298310bb7884.bin"], stride: 4, length: 49, span: 48 } };
const f = j, I = "/runtime/media/scroll-v1/", _ = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Set(), q = /* @__PURE__ */ new WeakMap(), v = () => {
  var n, e;
  return ((n = navigator.connection) == null ? void 0 : n.saveData) || /2g/.test(((e = navigator.connection) == null ? void 0 : e.effectiveType) || "");
};
function E(n) {
  return _.has(n) || _.set(n, { files: /* @__PURE__ */ new Map(), ready: /* @__PURE__ */ new Set(), blobs: /* @__PURE__ */ new Map(), failed: /* @__PURE__ */ new Set() }), _.get(n);
}
function y(n, e, t = "low") {
  const r = n.files[e], i = E(n);
  if (!r || i.files.has(e) || i.failed.has(e)) return;
  const a = new AbortController();
  i.files.set(e, a);
  let c;
  const l = () => {
    clearTimeout(c), c = setTimeout(() => a.abort(), 25e3);
  };
  l(), fetch(I + r, { priority: t, signal: a.signal }).then(async (s) => {
    var p, M;
    if (!s.ok) throw new Error("Missing motion pack");
    l();
    const d = (M = (p = s.body) == null ? void 0 : p.getReader) == null ? void 0 : M.call(p);
    let u = new Uint8Array();
    do {
      const w = d ? await d.read() : { value: new Uint8Array(await s.arrayBuffer()) };
      if (w.done || _.get(n) !== i) break;
      l();
      let m = w.value;
      u.length && (m = new Uint8Array(u.length + w.value.length), m.set(u), m.set(w.value, u.length));
      const o = new DataView(m.buffer, m.byteOffset, m.byteLength);
      let h = 0;
      for (; h + 6 <= m.length; ) {
        const b = o.getUint16(h, !0), g = o.getUint32(h + 2, !0);
        if (b >= n.length || !g || g > 4 * 1024 * 1024) throw new Error("Invalid frame");
        if (h + 6 + g > m.length) break;
        h += 6, i.blobs.set(b, new Blob([m.subarray(h, h + g)], { type: "image/avif" })), h += g;
      }
      if (u = m.subarray(h), h)
        for (const b of k) b.plan === n && b.pump();
    } while (d);
    if (u.length || !i.blobs.size) throw new Error("Incomplete motion pack");
    i.ready.add(e);
  }).catch(() => {
    i.failed.add(e);
  }).finally(() => {
    clearTimeout(c);
    for (const s of k) s.plan === n && s.pump();
  });
}
function R() {
  const n = innerWidth <= 767;
  document.hidden || !document.querySelector(".home-service-wrap") || v() || (y(n ? f.mobile : f.crane, 0, "high"), n && y(f.rotate, 0));
}
function H(n = !1) {
  const e = !n && document.querySelector(".home-service-wrap");
  for (const [t, r] of _)
    if (!(e && innerWidth <= 767 == (t === f.mobile || t === f.rotate))) {
      _.delete(t);
      for (const i of r.files.values()) i.abort();
    }
}
class B {
  constructor(e, t) {
    this.seq = e, this.plan = t, this.store = E(t), this.padding = e.totalFrames - t.length, this.decoded = /* @__PURE__ */ new Map(), this.pending = /* @__PURE__ */ new Set(), this.remote = /* @__PURE__ */ new Map(), this.bad = /* @__PURE__ */ new Set(), this.direction = 1, this.target = 0, this.small = matchMedia("(pointer: coarse)").matches || innerWidth <= 1024, this.mobile = t === f.mobile || t === f.rotate, k.add(this);
  }
  group(e) {
    const { stride: t, length: r, span: i } = this.plan;
    return e === r - 1 || e % t === 0 ? 0 : e % (t / 2) === 0 ? 1 : 2 + Math.floor(e / i);
  }
  // Both phone sequences paint one canvas. Late arrivals from the inactive
  // sequence must never overwrite the frame on the other side of the seam.
  ownsCanvas() {
    if (!this.mobile) return !0;
    const e = [...k].find((i) => i.plan === f.rotate && i.seq.canvas === this.seq.canvas), t = e == null ? void 0 : e.seq._st;
    return t && t.scroll() >= t.start ? this === e : this.plan === f.mobile;
  }
  update(e) {
    const t = Math.max(0, Math.min(this.plan.length - 1, Math.floor(e) - this.padding)), r = t - this.target;
    r && (this.direction = Math.sign(r)), this.speed = 0.65 * (this.speed || 0) + 0.35 * Math.abs(r), this.target = t, this.settled = !1, clearTimeout(this.stop), this.stop = setTimeout(() => {
      this.settled = !0, this.pump(), this.paint();
    }, 130), this.pump();
  }
  pump() {
    var w, m;
    if (this.seq._destroyed || document.hidden) return;
    const { plan: e, target: t, direction: r, store: i } = this, { length: a, stride: c } = e, l = !this.settled && this.speed > 0.7;
    if (e === f.crane && !this.truckWarmed && !v() && t > 0 && t < a - 1) {
      this.truckWarmed = !0, y(f.truck, 0, "auto");
      for (const o of document.querySelectorAll(".home-service-truck-inner img")) o.loading = "eager";
    }
    e === f.crane && !v() && E(f.truck).ready.has(0) && t > a * 0.3 && t < a - 1 && y(f.truck, 1);
    const s = t > 0 || ((w = this.seq._st) == null ? void 0 : w.start) - (((m = this.seq._st) == null ? void 0 : m.scroll()) ?? scrollY) < innerHeight * 2.5;
    (s || !v() && e !== f.truck) && y(e, 0, "high");
    const d = e === f.truck && l && this.speed > 2;
    if (s && i.ready.has(0) && !v() && t < a - 1 && !d) {
      y(e, 1);
      const o = Math.min(a - 1, Math.max(0, t + r * Math.round(12 + Math.min(this.speed, 4) * 6)));
      (i.ready.has(1) || this.settled) && y(e, 2 + Math.floor(t / e.span)), i.ready.has(1) && t && (!this.small || l) && y(e, 2 + Math.floor(o / e.span));
    }
    const u = Math.min(c, Math.max(1, Math.round(this.speed || 1))), p = /* @__PURE__ */ new Set([t]);
    if (this.settled)
      for (const o of this.remote.keys()) o !== t && this.cancelRemote(o);
    const M = this.small ? 5 : 9;
    for (let o = 1; s && o <= c; o++) {
      for (const h of [t + r * o, t - r * o])
        i.blobs.has(h) && p.add(h);
      if (p.size >= 3) break;
    }
    if (s && p.size === 1 && !i.blobs.has(t) && i.blobs.size) {
      let o = null;
      for (const h of i.blobs.keys())
        (o === null || Math.abs(h - t) < Math.abs(o - t)) && (o = h);
      p.add(o);
    }
    for (let o = 1; s && o <= M && t < a - 1; o++) {
      const h = t + r * o * u;
      for (const b of [u, c / 2, c]) {
        const g = Math.round(h / b) * b;
        if (i.blobs.has(g)) {
          p.add(g);
          break;
        }
      }
    }
    for (const [o, h] of this.decoded)
      o === this.last || p.has(o) || Math.abs(o - t) <= 3 && this.decoded.size <= M + 3 || this.discard(o, h);
    for (const o of p) {
      if (this.pending.size >= (this.small ? 2 : 3)) break;
      if (o < 0 || o >= a || this.decoded.has(o) || this.pending.has(o) || this.bad.has(o)) continue;
      const h = i.blobs.get(o);
      !h && this.remote.size || !h && !(o === t && (i.failed.has(this.group(o)) || this.settled && (s || o === 0))) || this.load(o, h);
    }
  }
  load(e, t) {
    const r = new Image(), i = t && URL.createObjectURL(t), a = this.seq.frameURLs[e + this.padding];
    t ? (this.pending.add(e), this.cancelRemote(e)) : (this.remote.set(e, r), r.fetchPriority = "high");
    const c = () => {
      t ? this.pending.delete(e) : this.remote.delete(e);
    };
    r.decoding = "async", r.onload = async () => {
      var l;
      try {
        await ((l = r.decode) == null ? void 0 : l.call(r));
      } catch {
      }
      if (r.onload = r.onerror = null, c(), this.seq._destroyed || !r.naturalWidth || this.decoded.has(e)) {
        i && URL.revokeObjectURL(i);
        return;
      }
      this.decoded.set(e, { image: r, url: i }), this.seq.loadedSet.add(e + this.padding), this.seq.isReady = !0, this.paint(), this.pump();
    }, r.onerror = () => {
      i && URL.revokeObjectURL(i), c(), !this.seq._destroyed && (t ? this.load(e, null) : (this.bad.add(e), this.pump()));
    }, r.src = i || a;
  }
  paint() {
    if (!this.ownsCanvas() || this.seq._destroyed || !this.decoded.size) return;
    const e = this.seq;
    let t = this.last;
    for (const l of this.decoded.keys())
      (t == null || Math.abs(l - this.target) < Math.abs(t - this.target)) && (t = l);
    const r = this.decoded.get(t).image, i = e._displayWidth, a = e._displayHeight;
    if (!i || !a || this.last === t && e.currentFrame !== -1 && e.canvas.__motionLayer === this) return;
    const c = e._computeDrawParams(r.naturalWidth, r.naturalHeight, i, a);
    e.clear && e.ctx.clearRect(0, 0, i, a), e.canvas.__motionLayer = this, e.ctx.globalAlpha = 1, e.ctx.drawImage(r, c.sx, c.sy, c.sw, c.sh, c.dx, c.dy, c.dw, c.dh), this.last = t, e.currentFrame = t + this.padding;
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
    clearTimeout(this.stop), k.delete(this);
    for (const [e, t] of this.decoded) this.discard(e, t);
    this.seq.canvas.__motionLayer === this && delete this.seq.canvas.__motionLayer, queueMicrotask(H);
  }
}
function D(n, e, t) {
  var s;
  if (!n || !e.lenis) return !1;
  const r = innerWidth <= 767, i = document.querySelector(".body-inner"), a = e.lenis.rootElement === i !== r, c = e.lenis.scroll;
  a && (r || Object.assign(document.body.style, { position: "relative", maxHeight: "none", inset: "auto" }), t.defaults({ scroller: r ? i : window }), t.scrollerProxy(i, null), e.reInit());
  const l = e.lenis;
  l.resize(), l.scrollTo(0, { immediate: !0, force: !0 });
  for (const d of n) (s = d.resize) == null || s.call(d);
  return t.refresh(), l.scrollTo(c, { immediate: !0, force: !0 }), !0;
}
function J(n, e) {
  window.__resizeHomeMotion = D;
  const t = e.prototype.trigger;
  e.prototype.trigger = function(s) {
    const d = t.call(this, s);
    return R(), d;
  };
  const r = e.prototype.resize;
  e.prototype.resize = function() {
    const s = this._truckSequence;
    return s && innerWidth > 767 && s.totalFrames > f.truck.length != innerWidth <= 991 && (s.destroy(), this._truckSequence = null), r.call(this);
  };
  const i = e.prototype.destroy;
  e.prototype.destroy = function(s) {
    i.call(this, s), s || H(!0);
  };
  const a = n.prototype, c = a._updateCanvasSize;
  a._updateCanvasSize = function() {
    c.call(this);
    const s = this.canvas.__motionLayer;
    s && (s.seq.currentFrame = -1, s.paint());
  };
  const l = { ensure: a._ensureFramesAround, render: a._renderFrame, destroy: a.destroy };
  a._ensureFramesAround = function(s) {
    let d = q.get(this);
    if (!d) {
      const u = Object.values(f).find((p) => p.key === this.frameURLs[0]);
      if (!u || typeof URL.createObjectURL != "function") return l.ensure.call(this, s);
      d = new B(this, u), q.set(this, d);
    }
    d.update(s);
  }, a._renderFrame = function(s) {
    const d = q.get(this);
    if (!d) return l.render.call(this, s);
    d.paint();
  }, a.destroy = function() {
    var s;
    (s = q.get(this)) == null || s.dispose(), q.delete(this), l.destroy.call(this);
  }, document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      R();
      for (const s of k) s.pump();
    }
  }), matchMedia("(max-width: 767px)").addEventListener("change", () => {
    H(), R();
  }), R();
}
J(G, T.Service);
const W = T.Service.prototype, K = W.onTrigger;
W.onTrigger = function() {
  K.call(this), document.fonts.ready.then(() => {
    var n;
    if ((n = this.el) != null && n.isConnected)
      for (const e of F.getAll())
        e.enabled && e.end == null && this.el.contains(e.trigger) && e.refresh();
  });
};
var x, A;
const S = (A = (x = P) == null ? void 0 : x.Hero) == null ? void 0 : A.prototype, U = S == null ? void 0 : S.setup;
if (U && !U.__personalCareerHeroGuard) {
  const n = function(e, t) {
    var i, a;
    const r = (a = (i = e == null ? void 0 : e.next) == null ? void 0 : i.container) == null ? void 0 : a.querySelector(".personal-career-hero");
    if (!r) return U.call(this, e, t);
    ["tlOnce", "tlEnter", "tlTriggerEnter", "tlParallax"].forEach((c) => {
      var l;
      (l = this[c]) == null || l.kill(), this[c] = null;
    }), this.el = r;
  };
  n.__personalCareerHeroGuard = !0, S.setup = n;
}
var C, O;
const L = (O = (C = T) == null ? void 0 : C.Hero) == null ? void 0 : O.prototype, z = L == null ? void 0 : L.setupGlobe;
if (z && !z.__personalLightPillarGuard) {
  const n = function() {
    var t;
    const e = (t = this.el) == null ? void 0 : t.querySelector(".home-hero-globe");
    if (!e) return z.call(this);
    e.querySelectorAll("#globe").forEach((r) => {
      r.removeAttribute("id"), r.dataset.replacedBy = "light-pillar";
    }), e.querySelectorAll(".globe-label").forEach((r) => r.remove()), this.canvasEl = null;
  };
  n.__personalLightPillarGuard = !0, L.setupGlobe = n;
}
const N = {
  Partners: ".home-partners-wrap",
  Insight: ".home-ins-wrap",
  Faq: ".home-faq-wrap"
};
Object.entries(N).forEach(([n, e]) => {
  var a, c;
  const t = (a = T) == null ? void 0 : a[n], r = (c = t == null ? void 0 : t.prototype) == null ? void 0 : c.trigger;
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
Object.entries(V).forEach(([n, e]) => {
  var a, c;
  const t = (a = P) == null ? void 0 : a[n], r = (c = t == null ? void 0 : t.prototype) == null ? void 0 : c.trigger;
  if (!r || r.__personalMissingRootGuard) return;
  const i = function(l) {
    var s, d;
    if (!((d = (s = l == null ? void 0 : l.next) == null ? void 0 : s.container) != null && d.querySelector(e))) {
      this.el = null;
      return;
    }
    return r.call(this, l);
  };
  i.__personalMissingRootGuard = !0, t.prototype.trigger = i;
});

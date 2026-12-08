import { HomePage as G } from "/runtime/chunks/Home-CP9IjgzK.js";
import { CareerPage as w } from "/runtime/chunks/Career-BrufBxlm.js";
var f, _;
const u = (_ = (f = w) == null ? void 0 : f.Hero) == null ? void 0 : _.prototype, g = u == null ? void 0 : u.setup;
if (g && !g.__personalCareerHeroGuard) {
  const t = function(o, e) {
    var a, l;
    const r = (l = (a = o == null ? void 0 : o.next) == null ? void 0 : a.container) == null ? void 0 : l.querySelector(".personal-career-hero");
    if (!r) return g.call(this, o, e);
    ["tlOnce", "tlEnter", "tlTriggerEnter", "tlParallax"].forEach((i) => {
      var s;
      (s = this[i]) == null || s.kill(), this[i] = null;
    }), this.el = r;
  };
  t.__personalCareerHeroGuard = !0, u.setup = t;
}
var m, b;
const p = (b = (m = G) == null ? void 0 : m.Hero) == null ? void 0 : b.prototype, h = p == null ? void 0 : p.setupGlobe;
if (h && !h.__personalLightPillarGuard) {
  const t = function() {
    var e;
    const o = (e = this.el) == null ? void 0 : e.querySelector(".home-hero-globe");
    if (!o) return h.call(this);
    o.querySelectorAll("#globe").forEach((r) => {
      r.removeAttribute("id"), r.dataset.replacedBy = "light-pillar";
    }), o.querySelectorAll(".globe-label").forEach((r) => r.remove()), this.canvasEl = null;
  };
  t.__personalLightPillarGuard = !0, p.setupGlobe = t;
}
const y = {
  Partners: ".home-partners-wrap",
  Insight: ".home-ins-wrap",
  Faq: ".home-faq-wrap"
};
Object.entries(y).forEach(([t, o]) => {
  var l, i;
  const e = (l = G) == null ? void 0 : l[t], r = (i = e == null ? void 0 : e.prototype) == null ? void 0 : i.trigger;
  if (!r || r.__personalMissingRootGuard) return;
  const a = function(n) {
    var d;
    const c = (d = n == null ? void 0 : n.next) == null ? void 0 : d.container;
    if (!(c != null && c.querySelector(o))) {
      this.el = null;
      return;
    }
    return r.call(this, n);
  };
  a.__personalMissingRootGuard = !0, e.prototype.trigger = a;
});
const E = {
  Intro: ".career-intro-wrap",
  Ev: ".career-ev-wrap",
  Expect: ".career-expect-wrap",
  Process: ".career-process-wrap",
  Job: ".career-job-wrap",
  Testi: ".career-testi-wrap",
  Cta: ".career-cta-wrap"
};
Object.entries(E).forEach(([t, o]) => {
  var l, i;
  const e = (l = w) == null ? void 0 : l[t], r = (i = e == null ? void 0 : e.prototype) == null ? void 0 : i.trigger;
  if (!r || r.__personalMissingRootGuard) return;
  const a = function(s) {
    var n, c;
    if (!((c = (n = s == null ? void 0 : s.next) == null ? void 0 : n.container) != null && c.querySelector(o))) {
      this.el = null;
      return;
    }
    return r.call(this, s);
  };
  a.__personalMissingRootGuard = !0, e.prototype.trigger = a;
});

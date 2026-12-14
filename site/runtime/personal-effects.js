import { r as re, j as je, c as $t } from "./client-DqHMEzeO.js";
import { a as Xo, o as $o, m as Yo } from "/runtime/chunks/layout-bxqS8zEp.js";
import { t as Ke } from "/runtime/chunks/lenis-6J_bP97L.js";
import { g as Jt } from "./career-curve-BU26AP7s.js";
import { i as Ko } from "./project-preview-warm-C_NDkhSr.js";
import { r as Zo } from "/runtime/chunks/scroll-aLXrmE61.js";
const Jo = "", Ue = "srgb", Qt = "srgb-linear", eo = "linear", Rt = "srgb", to = {};
function Qo(t) {
  const e = t[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    const o = t[1];
    o && o.isStackTrace ? t[0] += " " + o.getLocation() : t[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return t;
}
function gt(...t) {
  t = Qo(t);
  const e = "THREE." + t.shift();
  {
    const o = t[0];
    o && o.isStackTrace ? console.warn(o.getError(e)) : console.warn(e, ...t);
  }
}
function vt(...t) {
  const e = t.join(" ");
  e in to || (to[e] = !0, gt(...t));
}
function Ge(t, e, o) {
  return Math.max(e, Math.min(o, t));
}
function er(t, e) {
  return (t % e + e) % e;
}
function Mt(t, e, o) {
  return (1 - o) * t + o * e;
}
const Do = class {
  constructor(e, o, r, n, u, i, l, h, c) {
    this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, o, r, n, u, i, l, h, c);
  }
  set(e, o, r, n, u, i, l, h, c) {
    const p = this.elements;
    return p[0] = e, p[1] = n, p[2] = l, p[3] = o, p[4] = u, p[5] = h, p[6] = r, p[7] = i, p[8] = c, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(e) {
    const o = this.elements, r = e.elements;
    return o[0] = r[0], o[1] = r[1], o[2] = r[2], o[3] = r[3], o[4] = r[4], o[5] = r[5], o[6] = r[6], o[7] = r[7], o[8] = r[8], this;
  }
  extractBasis(e, o, r) {
    return e.setFromMatrix3Column(this, 0), o.setFromMatrix3Column(this, 1), r.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(e) {
    const o = e.elements;
    return this.set(o[0], o[4], o[8], o[1], o[5], o[9], o[2], o[6], o[10]), this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, o) {
    const r = e.elements, n = o.elements, u = this.elements, i = r[0], l = r[3], h = r[6], c = r[1], p = r[4], d = r[7], f = r[2], x = r[5], b = r[8], B = n[0], C = n[3], L = n[6], J = n[1], q = n[4], O = n[7], g = n[2], M = n[5], F = n[8];
    return u[0] = i * B + l * J + h * g, u[3] = i * C + l * q + h * M, u[6] = i * L + l * O + h * F, u[1] = c * B + p * J + d * g, u[4] = c * C + p * q + d * M, u[7] = c * L + p * O + d * F, u[2] = f * B + x * J + b * g, u[5] = f * C + x * q + b * M, u[8] = f * L + x * O + b * F, this;
  }
  multiplyScalar(e) {
    const o = this.elements;
    return o[0] *= e, o[3] *= e, o[6] *= e, o[1] *= e, o[4] *= e, o[7] *= e, o[2] *= e, o[5] *= e, o[8] *= e, this;
  }
  determinant() {
    const e = this.elements, o = e[0], r = e[1], n = e[2], u = e[3], i = e[4], l = e[5], h = e[6], c = e[7], p = e[8];
    return o * i * p - o * l * c - r * u * p + r * l * h + n * u * c - n * i * h;
  }
  invert() {
    const e = this.elements, o = e[0], r = e[1], n = e[2], u = e[3], i = e[4], l = e[5], h = e[6], c = e[7], p = e[8], d = p * i - l * c, f = l * h - p * u, x = c * u - i * h, b = o * d + r * f + n * x;
    if (b === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const B = 1 / b;
    return e[0] = d * B, e[1] = (n * c - p * r) * B, e[2] = (l * r - n * i) * B, e[3] = f * B, e[4] = (p * o - n * h) * B, e[5] = (n * u - l * o) * B, e[6] = x * B, e[7] = (r * h - c * o) * B, e[8] = (i * o - r * u) * B, this;
  }
  transpose() {
    let e;
    const o = this.elements;
    return e = o[1], o[1] = o[3], o[3] = e, e = o[2], o[2] = o[6], o[6] = e, e = o[5], o[5] = o[7], o[7] = e, this;
  }
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  transposeIntoArray(e) {
    const o = this.elements;
    return e[0] = o[0], e[1] = o[3], e[2] = o[6], e[3] = o[1], e[4] = o[4], e[5] = o[7], e[6] = o[2], e[7] = o[5], e[8] = o[8], this;
  }
  setUvTransform(e, o, r, n, u, i, l) {
    const h = Math.cos(u), c = Math.sin(u);
    return this.set(r * h, r * c, -r * (h * i + c * l) + i + e, -n * c, n * h, -n * (-c * i + h * l) + l + o, 0, 0, 1), this;
  }
  scale(e, o) {
    return vt("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(Lt.makeScale(e, o)), this;
  }
  rotate(e) {
    return vt("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(Lt.makeRotation(-e)), this;
  }
  translate(e, o) {
    return vt("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(Lt.makeTranslation(e, o)), this;
  }
  makeTranslation(e, o) {
    return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, o, 0, 0, 1), this;
  }
  makeRotation(e) {
    const o = Math.cos(e), r = Math.sin(e);
    return this.set(o, -r, 0, r, o, 0, 0, 0, 1), this;
  }
  makeScale(e, o) {
    return this.set(e, 0, 0, 0, o, 0, 0, 0, 1), this;
  }
  equals(e) {
    const o = this.elements, r = e.elements;
    for (let n = 0; n < 9; n++)
      if (o[n] !== r[n]) return !1;
    return !0;
  }
  fromArray(e, o = 0) {
    for (let r = 0; r < 9; r++)
      this.elements[r] = e[r + o];
    return this;
  }
  toArray(e = [], o = 0) {
    const r = this.elements;
    return e[o] = r[0], e[o + 1] = r[1], e[o + 2] = r[2], e[o + 3] = r[3], e[o + 4] = r[4], e[o + 5] = r[5], e[o + 6] = r[6], e[o + 7] = r[7], e[o + 8] = r[8], e;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
};
Do.prototype.isMatrix3 = !0;
let Yt = Do;
const Lt = new Yt(), oo = new Yt().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), ro = new Yt().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function tr() {
  const t = { enabled: !0, workingColorSpace: Qt, spaces: {}, convert: function(n, u, i) {
    return this.enabled === !1 || u === i || !u || !i || (this.spaces[u].transfer === Rt && (n.r = ft(n.r), n.g = ft(n.g), n.b = ft(n.b)), this.spaces[u].primaries !== this.spaces[i].primaries && (n.applyMatrix3(this.spaces[u].toXYZ), n.applyMatrix3(this.spaces[i].fromXYZ)), this.spaces[i].transfer === Rt && (n.r = pt(n.r), n.g = pt(n.g), n.b = pt(n.b))), n;
  }, workingToColorSpace: function(n, u) {
    return this.convert(n, this.workingColorSpace, u);
  }, colorSpaceToWorking: function(n, u) {
    return this.convert(n, u, this.workingColorSpace);
  }, getPrimaries: function(n) {
    return this.spaces[n].primaries;
  }, getTransfer: function(n) {
    return n === Jo ? eo : this.spaces[n].transfer;
  }, getToneMappingMode: function(n) {
    return this.spaces[n].outputColorSpaceConfig.toneMappingMode || "standard";
  }, getLuminanceCoefficients: function(n, u = this.workingColorSpace) {
    return n.fromArray(this.spaces[u].luminanceCoefficients);
  }, define: function(n) {
    Object.assign(this.spaces, n);
  }, _getMatrix: function(n, u, i) {
    return n.copy(this.spaces[u].toXYZ).multiply(this.spaces[i].fromXYZ);
  }, _getDrawingBufferColorSpace: function(n) {
    return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(n = this.workingColorSpace) {
    return this.spaces[n].workingColorSpaceConfig.unpackColorSpace;
  }, fromWorkingColorSpace: function(n, u) {
    return vt("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), t.workingToColorSpace(n, u);
  }, toWorkingColorSpace: function(n, u) {
    return vt("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), t.colorSpaceToWorking(n, u);
  } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], o = [0.2126, 0.7152, 0.0722], r = [0.3127, 0.329];
  return t.define({ [Qt]: { primaries: e, whitePoint: r, transfer: eo, toXYZ: oo, fromXYZ: ro, luminanceCoefficients: o, workingColorSpaceConfig: { unpackColorSpace: Ue }, outputColorSpaceConfig: { drawingBufferColorSpace: Ue } }, [Ue]: { primaries: e, whitePoint: r, transfer: Rt, toXYZ: oo, fromXYZ: ro, luminanceCoefficients: o, outputColorSpaceConfig: { drawingBufferColorSpace: Ue } } }), t;
}
const Oe = tr();
function ft(t) {
  return t < 0.04045 ? t * 0.0773993808 : Math.pow(t * 0.9478672986 + 0.0521327014, 2.4);
}
function pt(t) {
  return t < 31308e-7 ? t * 12.92 : 1.055 * Math.pow(t, 0.41666) - 0.055;
}
const To = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, Je = { h: 0, s: 0, l: 0 }, yt = { h: 0, s: 0, l: 0 };
function qt(t, e, o) {
  return o < 0 && (o += 1), o > 1 && (o -= 1), o < 1 / 6 ? t + (e - t) * 6 * o : o < 1 / 2 ? e : o < 2 / 3 ? t + (e - t) * 6 * (2 / 3 - o) : t;
}
class Bt {
  constructor(e, o, r) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, o, r);
  }
  set(e, o, r) {
    if (o === void 0 && r === void 0) {
      const n = e;
      n && n.isColor ? this.copy(n) : typeof n == "number" ? this.setHex(n) : typeof n == "string" && this.setStyle(n);
    } else
      this.setRGB(e, o, r);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, o = Ue) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, Oe.colorSpaceToWorking(this, o), this;
  }
  setRGB(e, o, r, n = Oe.workingColorSpace) {
    return this.r = e, this.g = o, this.b = r, Oe.colorSpaceToWorking(this, n), this;
  }
  setHSL(e, o, r, n = Oe.workingColorSpace) {
    if (e = er(e, 1), o = Ge(o, 0, 1), r = Ge(r, 0, 1), o === 0)
      this.r = this.g = this.b = r;
    else {
      const u = r <= 0.5 ? r * (1 + o) : r + o - r * o, i = 2 * r - u;
      this.r = qt(i, u, e + 1 / 3), this.g = qt(i, u, e), this.b = qt(i, u, e - 1 / 3);
    }
    return Oe.colorSpaceToWorking(this, n), this;
  }
  setStyle(e, o = Ue) {
    function r(u) {
      u !== void 0 && parseFloat(u) < 1 && gt("Color: Alpha component of " + e + " will be ignored.");
    }
    let n;
    if (n = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let u;
      const i = n[1], l = n[2];
      switch (i) {
        case "rgb":
        case "rgba":
          if (u = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))
            return r(u[4]), this.setRGB(Math.min(255, parseInt(u[1], 10)) / 255, Math.min(255, parseInt(u[2], 10)) / 255, Math.min(255, parseInt(u[3], 10)) / 255, o);
          if (u = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))
            return r(u[4]), this.setRGB(Math.min(100, parseInt(u[1], 10)) / 100, Math.min(100, parseInt(u[2], 10)) / 100, Math.min(100, parseInt(u[3], 10)) / 100, o);
          break;
        case "hsl":
        case "hsla":
          if (u = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))
            return r(u[4]), this.setHSL(parseFloat(u[1]) / 360, parseFloat(u[2]) / 100, parseFloat(u[3]) / 100, o);
          break;
        default:
          gt("Color: Unknown color model " + e);
      }
    } else if (n = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      const u = n[1], i = u.length;
      if (i === 3)
        return this.setRGB(parseInt(u.charAt(0), 16) / 15, parseInt(u.charAt(1), 16) / 15, parseInt(u.charAt(2), 16) / 15, o);
      if (i === 6)
        return this.setHex(parseInt(u, 16), o);
      gt("Color: Invalid hex color " + e);
    } else if (e && e.length > 0)
      return this.setColorName(e, o);
    return this;
  }
  setColorName(e, o = Ue) {
    const r = To[e.toLowerCase()];
    return r !== void 0 ? this.setHex(r, o) : gt("Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = ft(e.r), this.g = ft(e.g), this.b = ft(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = pt(e.r), this.g = pt(e.g), this.b = pt(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = Ue) {
    return Oe.workingToColorSpace(Ae.copy(this), e), Math.round(Ge(Ae.r * 255, 0, 255)) * 65536 + Math.round(Ge(Ae.g * 255, 0, 255)) * 256 + Math.round(Ge(Ae.b * 255, 0, 255));
  }
  getHexString(e = Ue) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, o = Oe.workingColorSpace) {
    Oe.workingToColorSpace(Ae.copy(this), o);
    const r = Ae.r, n = Ae.g, u = Ae.b, i = Math.max(r, n, u), l = Math.min(r, n, u);
    let h, c;
    const p = (l + i) / 2;
    if (l === i)
      h = 0, c = 0;
    else {
      const d = i - l;
      switch (c = p <= 0.5 ? d / (i + l) : d / (2 - i - l), i) {
        case r:
          h = (n - u) / d + (n < u ? 6 : 0);
          break;
        case n:
          h = (u - r) / d + 2;
          break;
        case u:
          h = (r - n) / d + 4;
          break;
      }
      h /= 6;
    }
    return e.h = h, e.s = c, e.l = p, e;
  }
  getRGB(e, o = Oe.workingColorSpace) {
    return Oe.workingToColorSpace(Ae.copy(this), o), e.r = Ae.r, e.g = Ae.g, e.b = Ae.b, e;
  }
  getStyle(e = Ue) {
    Oe.workingToColorSpace(Ae.copy(this), e);
    const o = Ae.r, r = Ae.g, n = Ae.b;
    return e !== Ue ? `color(${e} ${o.toFixed(3)} ${r.toFixed(3)} ${n.toFixed(3)})` : `rgb(${Math.round(o * 255)},${Math.round(r * 255)},${Math.round(n * 255)})`;
  }
  offsetHSL(e, o, r) {
    return this.getHSL(Je), this.setHSL(Je.h + e, Je.s + o, Je.l + r);
  }
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  addColors(e, o) {
    return this.r = e.r + o.r, this.g = e.g + o.g, this.b = e.b + o.b, this;
  }
  addScalar(e) {
    return this.r += e, this.g += e, this.b += e, this;
  }
  sub(e) {
    return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
  }
  multiply(e) {
    return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
  }
  multiplyScalar(e) {
    return this.r *= e, this.g *= e, this.b *= e, this;
  }
  lerp(e, o) {
    return this.r += (e.r - this.r) * o, this.g += (e.g - this.g) * o, this.b += (e.b - this.b) * o, this;
  }
  lerpColors(e, o, r) {
    return this.r = e.r + (o.r - e.r) * r, this.g = e.g + (o.g - e.g) * r, this.b = e.b + (o.b - e.b) * r, this;
  }
  lerpHSL(e, o) {
    this.getHSL(Je), e.getHSL(yt);
    const r = Mt(Je.h, yt.h, o), n = Mt(Je.s, yt.s, o), u = Mt(Je.l, yt.l, o);
    return this.setHSL(r, n, u), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    const o = this.r, r = this.g, n = this.b, u = e.elements;
    return this.r = u[0] * o + u[3] * r + u[6] * n, this.g = u[1] * o + u[4] * r + u[7] * n, this.b = u[2] * o + u[5] * r + u[8] * n, this;
  }
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  fromArray(e, o = 0) {
    return this.r = e[o], this.g = e[o + 1], this.b = e[o + 2], this;
  }
  toArray(e = [], o = 0) {
    return e[o] = this.r, e[o + 1] = this.g, e[o + 2] = this.b, e;
  }
  fromBufferAttribute(e, o) {
    return this.r = e.getX(o), this.g = e.getY(o), this.b = e.getZ(o), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const Ae = new Bt();
Bt.NAMES = To;
const Ro = class {
  constructor(e = 0, o = 0) {
    this.x = e, this.y = o;
  }
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  set(e, o) {
    return this.x = e, this.y = o, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setComponent(e, o) {
    switch (e) {
      case 0:
        this.x = o;
        break;
      case 1:
        this.y = o;
        break;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this;
  }
  addVectors(e, o) {
    return this.x = e.x + o.x, this.y = e.y + o.y, this;
  }
  addScaledVector(e, o) {
    return this.x += e.x * o, this.y += e.y * o, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  subVectors(e, o) {
    return this.x = e.x - o.x, this.y = e.y - o.y, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  applyMatrix3(e) {
    const o = this.x, r = this.y, n = e.elements;
    return this.x = n[0] * o + n[3] * r + n[6], this.y = n[1] * o + n[4] * r + n[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, o) {
    return this.x = Ge(this.x, e.x, o.x), this.y = Ge(this.y, e.y, o.y), this;
  }
  clampScalar(e, o) {
    return this.x = Ge(this.x, e, o), this.y = Ge(this.y, e, o), this;
  }
  clampLength(e, o) {
    const r = this.length();
    return this.divideScalar(r || 1).multiplyScalar(Ge(r, e, o));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(e) {
    const o = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (o === 0) return Math.PI / 2;
    const r = this.dot(e) / o;
    return Math.acos(Ge(r, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const o = this.x - e.x, r = this.y - e.y;
    return o * o + r * r;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, o) {
    return this.x += (e.x - this.x) * o, this.y += (e.y - this.y) * o, this;
  }
  lerpVectors(e, o, r) {
    return this.x = e.x + (o.x - e.x) * r, this.y = e.y + (o.y - e.y) * r, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  fromArray(e, o = 0) {
    return this.x = e[o], this.y = e[o + 1], this;
  }
  toArray(e = [], o = 0) {
    return e[o] = this.x, e[o + 1] = this.y, e;
  }
  fromBufferAttribute(e, o) {
    return this.x = e.getX(o), this.y = e.getY(o), this;
  }
  rotateAround(e, o) {
    const r = Math.cos(o), n = Math.sin(o), u = this.x - e.x, i = this.y - e.y;
    return this.x = u * r - i * n + e.x, this.y = u * n + i * r + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
};
Ro.prototype.isVector2 = !0;
let no = Ro;
const or = ({ topColor: t = "#5227FF", bottomColor: e = "#FF9FFC", intensity: o = 1, rotationSpeed: r = 0.3, interactive: n = !1, className: u = "", glowAmount: i = 5e-3, pillarWidth: l = 3, pillarHeight: h = 0.4, noiseIntensity: c = 0.5, mixBlendMode: p = "screen", pillarRotation: d = 0, quality: f = "high" }) => {
  const x = re.useRef(null), b = re.useRef(null), B = re.useRef(new no(0, 0)), C = re.useRef(new no(0, 0)), L = re.useRef(0), J = re.useRef(0), q = re.useRef(0), O = re.useRef(r), [g, M] = re.useState(!0), [F, S] = re.useState(0);
  return re.useEffect(() => {
    if (!x.current || !g) return;
    const N = x.current, ye = N.clientWidth, pe = N.clientHeight, Pe = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.matchMedia("(max-width: 767px)").matches, j = Pe || navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
    let Y = f;
    j && f === "high" && (Y = "medium"), Pe && f !== "low" && (Y = "low");
    const ne = { low: { iterations: 24, waveIterations: 1, pixelRatio: 0.5, precision: "mediump", stepMultiplier: 1.5 }, medium: { iterations: 40, waveIterations: 3, pixelRatio: 0.65, precision: "mediump", stepMultiplier: 1.2 }, high: { iterations: 80, waveIterations: 4, pixelRatio: Math.min(window.devicePixelRatio, 2), precision: "highp", stepMultiplier: 1 } }, V = ne[Y] || ne.medium, U = document.createElement("canvas"), a = U.getContext("webgl2", { antialias: !1, alpha: !0, depth: !1, stencil: !1, powerPreference: Y === "high" ? "high-performance" : "low-power" });
    if (!a) {
      M(!1);
      return;
    }
    const de = `#version 300 es
      precision ${V.precision} float;
      in vec2 position;
      out vec2 vUv;
      void main() {
        vUv = position * 0.5 + 0.5;
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `, G = `#version 300 es
      precision ${V.precision} float;

      uniform float uTime;
      uniform vec2 uResolution;
      uniform vec2 uMouse;
      uniform vec3 uTopColor;
      uniform vec3 uBottomColor;
      uniform float uIntensity;
      uniform bool uInteractive;
      uniform float uGlowAmount;
      uniform float uPillarWidth;
      uniform float uPillarHeight;
      uniform float uNoiseIntensity;
      uniform float uRotCos;
      uniform float uRotSin;
      uniform float uPillarRotCos;
      uniform float uPillarRotSin;
      uniform float uWaveSin;
      uniform float uWaveCos;
      in vec2 vUv;
      out highp vec4 outputColor;

      const float STEP_MULT = ${V.stepMultiplier.toFixed(1)};
      const int MAX_ITER = ${V.iterations};
      const int WAVE_ITER = ${V.waveIterations};

      void main() {
        vec2 uv = (vUv * 2.0 - 1.0) * vec2(uResolution.x / uResolution.y, 1.0);
        uv = vec2(
          uPillarRotCos * uv.x - uPillarRotSin * uv.y,
          uPillarRotSin * uv.x + uPillarRotCos * uv.y
        );

        vec3 ro = vec3(0.0, 0.0, -10.0);
        vec3 rd = normalize(vec3(uv, 1.0));

        float rotC = uRotCos;
        float rotS = uRotSin;
        if(uInteractive && (uMouse.x != 0.0 || uMouse.y != 0.0)) {
          float a = uMouse.x * 6.283185;
          rotC = cos(a);
          rotS = sin(a);
        }

        vec3 col = vec3(0.0);
        float t = 0.1;

        for(int i = 0; i < MAX_ITER; i++) {
          vec3 p = ro + rd * t;
          p.xz = vec2(
            rotC * p.x - rotS * p.z,
            rotS * p.x + rotC * p.z
          );

          vec3 q = p;
          q.y = p.y * uPillarHeight + uTime;

          float freq = 1.0;
          float amp = 1.0;
          for(int j = 0; j < WAVE_ITER; j++) {
            q.xz = vec2(
              uWaveCos * q.x - uWaveSin * q.z,
              uWaveSin * q.x + uWaveCos * q.z
            );
            q += cos(q.zxy * freq - uTime * float(j) * 2.0) * amp;
            freq *= 2.0;
            amp *= 0.5;
          }

          float d = length(cos(q.xz)) - 0.2;
          float bound = length(p.xz) - uPillarWidth;
          float k = 4.0;
          float h = max(k - abs(d - bound), 0.0);
          d = max(d, bound) + h * h * 0.0625 / k;
          d = abs(d) * 0.15 + 0.01;

          float grad = clamp((15.0 - p.y) / 30.0, 0.0, 1.0);
          col += mix(uBottomColor, uTopColor, grad) / d;

          t += d * STEP_MULT;
          if(t > 50.0) break;
        }

        float widthNorm = uPillarWidth / 3.0;
        col = tanh(col * uGlowAmount / widthNorm);

        col -= fract(
          sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453
        ) / 15.0 * uNoiseIntensity;

        outputColor = vec4(col * uIntensity, 1.0);
      }
    `, Se = d * Math.PI / 180, ie = Math.sin(0.4), we = Math.cos(0.4), X = a.createProgram();
    for (const [v, A] of [[a.VERTEX_SHADER, de], [a.FRAGMENT_SHADER, G]]) {
      const k = a.createShader(v);
      a.shaderSource(k, A), a.compileShader(k), a.attachShader(X, k), a.deleteShader(k);
    }
    if (a.linkProgram(X), !a.getProgramParameter(X, a.LINK_STATUS)) {
      a.deleteProgram(X), M(!1);
      return;
    }
    a.useProgram(X);
    const le = a.createBuffer();
    a.bindBuffer(a.ARRAY_BUFFER, le), a.bufferData(a.ARRAY_BUFFER, new Float32Array([-1, 1, -1, -1, 1, 1, -1, -1, 1, -1, 1, 1]), a.STATIC_DRAW);
    const ee = a.getAttribLocation(X, "position");
    a.vertexAttribPointer(ee, 2, a.FLOAT, !1, 0, 0), a.enableVertexAttribArray(ee);
    const Q = (v) => a.getUniformLocation(X, v), W = Q("uTime"), ue = Q("uMouse"), $ = Q("uRotCos"), s = Q("uRotSin");
    a.uniform3fv(Q("uTopColor"), new Bt(t).toArray()), a.uniform3fv(Q("uBottomColor"), new Bt(e).toArray()), a.uniform1i(Q("uInteractive"), n ? 1 : 0), a.uniform1f(Q("uIntensity"), o), a.uniform1f(Q("uGlowAmount"), i), a.uniform1f(Q("uPillarWidth"), l), a.uniform1f(Q("uPillarHeight"), h), a.uniform1f(Q("uNoiseIntensity"), c), a.uniform1f(Q("uPillarRotCos"), Math.cos(Se)), a.uniform1f(Q("uPillarRotSin"), Math.sin(Se)), a.uniform1f(Q("uWaveSin"), ie), a.uniform1f(Q("uWaveCos"), we);
    const De = (v, A) => {
      U.width = Math.floor(v * V.pixelRatio), U.height = Math.floor(A * V.pixelRatio), a.viewport(0, 0, U.width, U.height), a.uniform2f(Q("uResolution"), v, A);
    };
    De(ye, pe), U.setAttribute("aria-hidden", "true");
    const _e = (v) => v.preventDefault(), Te = () => S((v) => v + 1);
    U.addEventListener("webglcontextlost", _e), U.addEventListener("webglcontextrestored", Te), N.appendChild(U);
    let xe = null;
    const Ve = () => {
      n && (J.current = 1, N.classList.add("is-light-pillar-hovered"));
    }, be = () => {
      n && (J.current = 0, C.current.set(0, 0), N.classList.remove("is-light-pillar-hovered"));
    }, Re = (v) => {
      if (!n || xe) return;
      J.current = 1, N.classList.add("is-light-pillar-hovered"), xe = window.setTimeout(() => {
        xe = null;
      }, 16);
      const A = N.getBoundingClientRect(), k = (v.clientX - A.left) / A.width * 2 - 1, K = -((v.clientY - A.top) / A.height) * 2 + 1;
      C.current.set(k, K);
    }, Xe = (v) => {
      if (!n) return;
      const A = N.getBoundingClientRect();
      v.clientX >= A.left && v.clientX <= A.right && v.clientY >= A.top && v.clientY <= A.bottom || be();
    };
    n && (N.addEventListener("mouseenter", Ve, { passive: !0 }), N.addEventListener("mouseleave", be, { passive: !0 }), N.addEventListener("mousemove", Re, { passive: !0 }), window.addEventListener("mousemove", Xe, { passive: !0 }));
    let Ce = performance.now();
    const Ee = 1e3 / (Y === "low" ? 30 : 60);
    let se = !0;
    const Me = (v) => {
      b.current = null;
      const A = v - Ce;
      if (A >= Ee) {
        L.current += (J.current - L.current) * 0.075, B.current.lerp(C.current, 0.085);
        const k = L.current, K = 1 + k * 1.45;
        q.current += 0.016 * O.current * K;
        const P = q.current, te = (B.current.x * 0.58 + B.current.y * 0.12) * k, he = P * 0.3 + te;
        a.uniform1f(W, P), a.uniform2f(ue, B.current.x, B.current.y), a.uniform1f($, Math.cos(he)), a.uniform1f(s, Math.sin(he)), a.drawArrays(a.TRIANGLES, 0, 6), Ce = v - A % Ee;
      }
      b.current = requestAnimationFrame(Me);
    }, Le = () => {
      !se || document.hidden ? (b.current !== null && cancelAnimationFrame(b.current), b.current = null, be()) : b.current === null && (Ce = performance.now() - Ee, b.current = requestAnimationFrame(Me));
    }, ge = window.IntersectionObserver && new IntersectionObserver(([v]) => {
      se = v.isIntersecting, Le();
    });
    ge == null || ge.observe(N), document.addEventListener("visibilitychange", Le), Le();
    let D = null;
    const m = () => {
      D && clearTimeout(D), D = window.setTimeout(() => De(N.clientWidth, N.clientHeight), 150);
    };
    return window.addEventListener("resize", m, { passive: !0 }), () => {
      var v;
      ge == null || ge.disconnect(), document.removeEventListener("visibilitychange", Le), window.removeEventListener("resize", m), n && (N.removeEventListener("mouseenter", Ve), N.removeEventListener("mouseleave", be), N.removeEventListener("mousemove", Re), window.removeEventListener("mousemove", Xe)), N.classList.remove("is-light-pillar-hovered"), L.current = 0, J.current = 0, B.current.set(0, 0), C.current.set(0, 0), D && clearTimeout(D), xe && clearTimeout(xe), b.current !== null && cancelAnimationFrame(b.current), U.removeEventListener("webglcontextlost", _e), U.removeEventListener("webglcontextrestored", Te), a.deleteBuffer(le), a.deleteProgram(X), (v = a.getExtension("WEBGL_lose_context")) == null || v.loseContext(), U.remove(), b.current = null;
    };
  }, [e, F, i, o, n, c, h, d, l, f, t, g]), re.useEffect(() => {
    O.current = r;
  }, [r]), g ? je.jsx("div", { ref: x, className: `light-pillar-container ${u}`, style: { mixBlendMode: p } }) : je.jsx("div", { className: `light-pillar-fallback ${u}`, style: { mixBlendMode: p }, children: "WebGL not supported" });
}, rr = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`, nr = `#version 300 es
precision highp float;
out vec4 outColor;
uniform vec2 uResolution;
uniform float uDpr;
uniform float uScale;
uniform float uTime;
uniform float uBeamX;
uniform vec4 uSurface;
uniform float uRadius;
uniform vec3 uIntro;
uniform vec4 uPour;
uniform vec2 uRun;
uniform vec4 uLens;
uniform sampler2D uReveal;
uniform vec4 uRevealMap;
uniform vec2 uRevealInfo;
uniform float uAtmosphere;
uniform vec4 uAmount;
uniform vec4 uShape;
uniform vec4 uExtra;
uniform float uTheme;
uniform vec3 uTint[16];

#define BEAM uTint[0]
#define LEFT uTint[1]
#define RIGHT uTint[2]
#define CYAN uTint[3]
#define PINK uTint[4]
#define LILAC uTint[5]
#define SKY uTint[6]
#define PURPLE uTint[7]
#define DEEP uTint[8]
#define MIST uTint[9]
#define NAVY uTint[10]
#define WARM uTint[11]
#define EMBER uTint[12]
#define WHITE uTint[13]
#define HAZE uTint[14]
#define LAVENDER uTint[15]

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

float sq(float x) {
  return x * x;
}

float roundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec3 spill(float e, float fall, float strength, float front, float t, out vec3 glow) {
  glow = vec3(0.0);
  if (strength < 0.0005) return vec3(0.0);
  float f = max(fall, 0.0);
  float d = max(e, 0.0);
  float u = d / (6.0 + 0.28 * f);
  float start = smoothstep(-6.0, 12.0, fall);
  float fade = exp(-sq(max(f - 125.0, 0.0) / 40.0));
  float streak = 0.88 + 0.24 * noise(vec2(u * 6.0, f / 22.0 - t * 1.7));
  float bright = pow(strength, 1.5);
  float soft = sqrt(strength);
  float warmth = smoothstep(90.0, 130.0, f);
  vec3 coreK = mix(WHITE, WARM, warmth * exp(-d / 9.0));
  float core = mix(9.0, 2.6, warmth) * exp(-sq(d / (3.5 + 0.04 * f))) * exp(-sq(max(f - 130.0, 0.0) / 38.0));
  float wall = 24.0 * exp(-sq(d / 1.1)) * exp(-sq(max(f - 100.0, 0.0) / 30.0));
  float bandCenter = 0.7 - 0.3 * smoothstep(30.0, 110.0, f);
  float offset = u - bandCenter;
  float decay = (1.05 - bandCenter) / 1.31;
  float profile = offset < 0.0 ? exp(-sq(offset / 0.3)) : exp(-offset / decay);
  profile *= 1.0 - smoothstep(1.0, 1.4, u);
  vec3 bandA = mix(CYAN, PINK, smoothstep(50.0, 75.0, f));
  bandA = mix(bandA, LILAC, smoothstep(100.0, 125.0, f));
  vec3 bandB = mix(SKY, PURPLE, smoothstep(50.0, 75.0, f));
  vec3 fanK = mix(bandA, bandB, smoothstep(0.06, 0.18, offset));
  fanK = mix(fanK, DEEP, smoothstep(0.22, 0.42, offset));
  vec3 thread = WHITE * wall * bright + coreK * core * streak * bright;
  glow += fanK * 4.5 * profile * fade * streak * bright;
  glow += MIST * 0.7 * exp(-max(u - 1.0, 0.0) / 0.9) * smoothstep(0.7, 1.2, u) * fade * soft;
  glow += EMBER * 0.35 * exp(-sq((f - 165.0) / 22.0)) * exp(-d / 25.0) * bright;
  float lag = u * (6.0 + 0.28 * f) * 0.35;
  float reveal = 1.0 - smoothstep(front - 70.0, front + 8.0, f + lag);
  glow *= start * reveal;
  return thread * start * reveal;
}

vec3 easeLight(vec3 light, float amount) {
  return -log(max(1.0 - amount * (1.0 - exp(-light)), vec3(0.0001)));
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uResolution.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 p = frag / uScale;
  float t = uTime;
  float bx = uBeamX / uScale;
  float sl = uSurface.x / uScale;
  float sy = uSurface.y / uScale;
  float sr = uSurface.z / uScale;
  float sb = uSurface.w / uScale;
  float radius = uRadius / uScale;
  float dx = p.x - bx;
  float adx = abs(dx);
  float h = sy - p.y;
  float hp = max(h, 0.0);
  float above = smoothstep(-0.5, 0.5, h);
  float side = smoothstep(-24.0, 24.0, dx);
  vec3 sideK = mix(mix(LAVENDER, LEFT, smoothstep(40.0, 140.0, adx)), RIGHT, side);
  float beamWidth = uShape.x;
  float flare = uShape.y;
  float spread = 250.0 * uShape.z;
  float reachL = max(bx - sl, 1.0);
  float reachR = max(sr - bx, 1.0);
  float reach = dx < 0.0 ? reachL : reachR;
  float layerLen = clamp(0.29 * reach, 20.0, 100.0) * sqrt(uShape.z);
  float run = uRun.x;
  float runMask = 1.0 - smoothstep(run - 34.0, run + 6.0, adx);
  float bead = exp(-sq((adx - run + 16.0) / (18.0 + 0.04 * run))) * uRun.y;
  float flowMask = (1.0 - smoothstep(0.75 * spread, 1.1 * spread, adx)) * runMask;
  float edgeMask = (1.0 - smoothstep(0.8 * spread, 1.25 * spread, adx)) * runMask;
  float bloom = uIntro.y;
  vec2 center = vec2((sl + sr) * 0.5, (sy + sb) * 0.5);
  vec2 halfSize = vec2((sr - sl) * 0.5, (sb - sy) * 0.5);
  float sd = roundBox(p - center, halfSize, radius);
  float outline = max(sd, 0.0);
  float below = max(p.y - sy - radius, 0.0);
  float hug = smoothstep(-0.5, 0.5, sd) * exp(-sq(below / 14.0));
  float hugWide = smoothstep(-0.5, 0.5, sd) * exp(-sq(below / 40.0));

  vec3 col = vec3(0.0);

  float breathe = 1.0 + uExtra.x * (0.12 * sin(t * 1.5708) + 0.08 * (noise(vec2(t * 0.5, 3.0)) - 0.5));

  float front = uIntro.x / uScale;
  float drop = smoothstep(front + 10.0, front - 110.0, p.y);
  float falling = 1.0 - smoothstep(sy - 24.0, sy, front);
  float top = mix(0.3, 1.0, smoothstep(0.0, 0.3 * sy, p.y));
  float beamCore = 24.0 * exp(-adx / (2.0 * beamWidth));
  float beamHalo = 1.3 * exp(-adx / (6.0 * beamWidth)) + 0.3 * exp(-adx / (22.0 * beamWidth));
  vec3 haloK = mix(BEAM, sideK, exp(-hp / 80.0));
  col += (BEAM * beamCore + haloK * beamHalo) * top * above * drop;
  float head = exp(-sq((p.y - front) / 24.0)) * falling;
  col += mix(WHITE, BEAM, 0.35) * head * (7.0 * exp(-adx / (2.6 * beamWidth)) + 1.0 * exp(-adx / (14.0 * beamWidth)));

  float psi = adx * (outline + 1.0);
  float rise = max(hp - 17.9 * flare, 0.0);
  float skirtAmp = 16.6 * (exp(-sq(rise / (11.8 * flare))) + 0.3 * exp(-rise / (60.0 * flare)));
  float skirtSpread = mix(134.0, 155.0, side) * breathe * flare * flare * mix(0.35, 1.0, min(bloom, 1.0)) * max(bloom, 1.0);
  float skirt = skirtAmp * exp(-psi / skirtSpread) * exp(-sq(adx / (max(layerLen, 60.0 * sqrt(uShape.z)) * 1.48))) * hug;
  col += sideK * skirt * flowMask * min(bloom, 1.0);

  float layer = 12.0 * exp(-adx / layerLen) * exp(-outline / (0.19 * layerLen)) * (1.0 + 0.4 * bead);
  col += sideK * layer * hug * flowMask * min(bloom, 1.0);
  float washMask = smoothstep(sl - 60.0, sl + 6.0, p.x) * (1.0 - smoothstep(sr - 6.0, sr + 45.0, p.x));
  float wash = 1.4 * exp(-adx / 100.0) * exp(-outline / 30.0);
  col += mix(BEAM, sideK, 0.25) * wash * hugWide * washMask * flowMask * min(bloom, 1.0);
  float highWash = 0.7 * exp(-adx / 140.0) * exp(-outline / 60.0);
  col += mix(BEAM, NAVY, 0.5) * highWash * hugWide * washMask * runMask * min(bloom, 1.0);

  float sideSign = dx < 0.0 ? 0.0 : 1.0;
  float along = 0.5 * log((hp + 1.0) / (adx + 1.0));
  float lineScale = 6.0;
  float lp = log(max(psi, 1.0) / (120.0 * flare * flare)) * lineScale;
  float lineIndex = floor(lp) + sideSign * 97.0;
  float wobble = 0.22 * (noise(vec2(lineIndex * 3.7, t * 0.4 + along)) - 0.5);
  float lf = fract(lp + wobble) - 0.5;
  float gradient = lineScale * length(vec2(hp + 1.0, adx)) / max(psi, 1.0) / uScale;
  float halfWidth = max(0.35 * gradient, 0.0001);
  float drawWidth = max(halfWidth, 0.6 * gradient);
  float lineShape = exp(-lf * lf / (drawWidth * drawWidth)) * (halfWidth / drawWidth);
  float lineOn = step(0.3, hash(vec2(lineIndex, 1.3)));
  float lineFlow = smoothstep(0.25, 0.85, noise(vec2(lineIndex * 5.3 + 2.0, along * 3.0 + t * 1.1)));
  float flareArea = 120.0 * flare * flare;
  float lineEnvelope = smoothstep(0.85 * flareArea, 1.4 * flareArea, psi) * (1.0 - smoothstep(3.2 * flareArea, 7.5 * flareArea, psi));
  lineEnvelope *= exp(-adx / (layerLen * 1.5)) * hug * flowMask * (1.0 - smoothstep(35.0 * flare, 80.0 * flare, hp));
  float lineBright = mix(0.35, 1.0, hash(vec2(lineIndex, 4.0)));
  col += mix(sideK, WHITE, 0.6) * lineShape * lineOn * lineFlow * lineEnvelope * lineBright * 2.6 * uAmount.w * min(bloom, 1.0);

  float edgeGlow = 22.8 * exp(-sq(adx / (150.0 * uShape.z))) * edgeMask * (1.0 + 0.9 * bead);
  float onTop = 1.0 - smoothstep(sy + radius, sy + radius + 10.0, p.y);
  float edgeLine = (exp(-sq(max(sd, 0.0) / 0.9)) + 0.12 * exp(-max(sd, 0.0) / 3.0)) * edgeGlow * onTop;
  col += mix(sideK, WHITE, 0.6) * edgeLine * min(bloom, 1.0);

  float pour = uShape.w;
  float baseline = exp(-sq(130.0 / 150.0));
  float strengthR = exp(-sq(reachR / (150.0 * uShape.z))) * (1.0 - smoothstep(0.8 * spread, 1.25 * spread, reachR)) / baseline * pour;
  float strengthL = exp(-sq(reachL / (150.0 * uShape.z))) * (1.0 - smoothstep(0.8 * spread, 1.25 * spread, reachL)) / baseline * pour;
  float fallY = p.y - sy - 0.3 * radius;
  float rightHalf = smoothstep(center.x - 4.0, center.x + 4.0, p.x);
  float haloR = exp(-length(p - vec2(sr - 0.3 * radius, sy + 0.3 * radius)) / 40.0) * sqrt(strengthR);
  float haloL = exp(-length(p - vec2(sl + 0.3 * radius, sy + 0.3 * radius)) / 40.0) * sqrt(strengthL);
  vec3 glowR;
  vec3 glowL;
  col += spill(sd, fallY, strengthR, uPour.y, t, glowR) * rightHalf;
  col += spill(sd, fallY, strengthL, uPour.x, t, glowL) * (1.0 - rightHalf);
  col += easeLight(glowR * rightHalf + NAVY * 0.9 * haloR, uPour.w);
  col += easeLight(glowL * (1.0 - rightHalf) + NAVY * 0.9 * haloL, uPour.z);

  vec2 toLens = frag - uLens.xy;
  float lens = exp(-dot(toLens, toLens) / sq(uLens.z)) * uLens.w;
  col *= 1.0 + 0.35 * lens * hug;
  float fogAmount = uAmount.y * uAtmosphere;
  float near = exp(-adx / 150.0);
  float envelope = near * (0.3 + 0.4 * exp(-hp / 50.0) + 1.2 * exp(-p.y / 120.0));
  if (fogAmount > 0.001 && h > -2.0 && envelope * max(0.25, 6.0 * exp(-adx / 50.0)) > 0.002) {
    vec2 fq = vec2(dx / 1.7, h) / 85.0 + vec2(t * 0.012, -t * 0.03) + uExtra.zw;
    vec2 fw = vec2(fbm(fq * 1.3 + vec2(1.7, 9.2) + t * 0.03), fbm(fq * 1.3 + vec2(8.3, 2.8) - t * 0.025));
    float cloud = fbm(fq + 1.4 * fw);
    float density = smoothstep(0.5, 0.78, cloud);
    float lit = exp(-adx / 50.0);
    float fogMask = smoothstep(-2.0, 20.0, h);
    float reached = smoothstep(front + 80.0, front - 40.0, p.y);
    vec3 fog = (HAZE * 0.45 + BEAM * 6.0 * lit * reached) * density * envelope * fogMask;
    float surfaceLit = exp(-adx / (layerLen * 1.3)) * exp(-outline / 28.0) * hugWide * flowMask * washMask * min(bloom, 1.0);
    fog += sideK * 2.2 * surfaceLit * (smoothstep(0.38, 0.72, cloud) - 0.35) * fogMask;
    float smoke = smoothstep(0.3, 0.75, cloud);
    fog += BEAM * 0.35 * exp(-adx / (22.0 * beamWidth)) * (0.35 + 0.9 * smoke) * fogMask * top * drop;
    col += fog * fogAmount * (1.0 + 1.2 * lens) * mix(1.0, 0.45, uTheme);
  }

  if (uRevealInfo.y > 0.001 && uLens.w > 0.002) {
    vec2 toReveal = frag - uLens.xy;
    float reveal = exp(-dot(toReveal, toReveal) / sq(uRevealInfo.x)) * uLens.w;
    vec2 uv = frag * uRevealMap.xy + uRevealMap.zw;
    float onImage = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
    vec4 ui = texture(uReveal, uv);
    float ink = max(ui.r, max(ui.g, ui.b)) * onImage;
    float lit = clamp(col.b * 0.9, 0.0, 1.0) * (1.0 - smoothstep(0.9, 2.2, col.b));
    float clearance = smoothstep(60.0 * sqrt(beamWidth), 150.0 * sqrt(beamWidth), adx);
    col += mix(BEAM, WHITE, 0.4) * ink * reveal * lit * clearance * uRevealInfo.y * 2.2;
  }

  float haze = col.b;
  float dotGrid = 1.0 - smoothstep(0.16, 0.32, length(fract(frag / 3.0) - 0.5));
  col += BEAM * dotGrid * clamp(haze, 0.0, 1.5) * (1.0 - smoothstep(1.5, 4.0, haze)) * (0.18 + 0.3 * lens) * uExtra.y;
  if (lens > 0.002) {
    vec2 drift = frag - vec2(0.0, t * 14.0);
    vec2 sparkCell = floor(drift / 7.0);
    vec2 sparkPos = (sparkCell + 0.2 + 0.6 * vec2(hash(sparkCell + 5.1), hash(sparkCell + 2.3))) * 7.0;
    float sparkDist = length(drift - sparkPos);
    float sparkOn = step(0.8, hash(sparkCell + 8.8));
    float sparkTwinkle = 0.5 + 0.5 * sin(t * 5.0 + hash(sparkCell + 3.7) * 6.283);
    col += WHITE * exp(-sparkDist * sparkDist / 0.35) * sparkOn * sparkTwinkle * lens * clamp(haze * 1.5, 0.0, 1.0) * 1.6 * uAmount.z;
  }

  float dustAmount = uAmount.z;
  if (dustAmount > 0.001) {
    float dustLp = log(max(psi, 1.0) / (120.0 * flare * flare)) * 2.2;
    vec2 flowCell = vec2(dustLp / 1.1, (along + t * 0.22) / 0.06);
    vec2 cellId = floor(flowCell) + vec2(sideSign * 131.0, 0.0);
    vec2 cellJitter = vec2(hash(cellId + 1.7), hash(cellId + 8.3));
    vec2 particleFlow = (floor(flowCell) + 0.1 + cellJitter * 0.8) * vec2(1.1, 0.06);
    float particlePsi = 120.0 * flare * flare * exp(particleFlow.x / 2.2);
    float particleAlong = particleFlow.y - t * 0.22;
    float particleX = sqrt(particlePsi * exp(-2.0 * particleAlong)) - 1.0;
    float particleH = sqrt(particlePsi * exp(2.0 * particleAlong)) - 1.0;
    float particleDist = length(vec2(adx - particleX, hp - particleH)) * uScale;
    float particleOn = step(0.62, hash(cellId + 3.1));
    float particleTwinkle = 0.5 + 0.5 * sin(t * 5.0 + hash(cellId + 9.2) * 6.283);
    float dustZone = exp(-sq(log(max(psi, 1.0) / (200.0 * flare * flare)) / 0.55)) * hug * flowMask * smoothstep(0.0, 6.0, outline);
    col += WHITE * exp(-particleDist * particleDist / 0.3) * particleOn * particleTwinkle * dustZone * 3.0 * dustAmount * min(bloom, 1.0);

    vec2 glitterCell = vec2(dx / 3.0, (p.y - t * 26.0) / 9.0);
    vec2 glitterId = floor(glitterCell);
    vec2 glitterJitter = vec2(hash(glitterId + 4.4), hash(glitterId + 2.9));
    vec2 glitterPos = (glitterId + 0.15 + glitterJitter * 0.7) * vec2(3.0, 9.0);
    float glitterDist = length(vec2(dx, p.y - t * 26.0) - glitterPos) * uScale;
    float glitterOn = step(0.7, hash(glitterId + 6.6));
    float glitterTwinkle = 0.5 + 0.5 * sin(t * 6.0 + hash(glitterId + 1.1) * 6.283);
    float glitterZone = exp(-adx / (5.0 * beamWidth)) * smoothstep(1.5, 4.0, adx / beamWidth) * above * smoothstep(25.0, 70.0, hp) * top * drop;
    col += WHITE * exp(-glitterDist * glitterDist / 0.25) * glitterOn * glitterTwinkle * glitterZone * 2.2 * dustAmount * uAtmosphere;
  }

  col *= uAmount.x * (1.0 + uIntro.z * 0.9 * exp(-length(vec2(dx, h * 1.6)) / 70.0));
  col *= smoothstep(-0.75, 0.25, sd * uScale);

  vec3 emit = 1.0 - exp(-col * mix(1.0, 0.6, uTheme));
  float peak = max(emit.r, max(emit.g, emit.b));
  if (uTheme > 0.5) {
    float low = min(emit.r, min(emit.g, emit.b));
    float chroma = peak - low;
    vec3 hue = (emit - low) / max(chroma, 0.0001);
    float alpha = clamp(pow(chroma, 1.35) * 1.3, 0.0, 1.0) * 0.9;
    outColor = vec4((hue * 0.82 + 0.06) * alpha, alpha);
  } else {
    outColor = vec4(emit, peak);
  }
}`, uo = [[0, 1], [-11.5, 0.77], [9.5, 0.95], [-53.5, 0.79], [39.5, 0.77], [16, 0.81], [-16.3, 0.92], [13.3, 0.96], [3, 1.01], [1, 0.68], [1, 1.15], [142.5, 0.51], [113.6, 0.28], [-7.5, 0.13], [-2.7, 0.32], [7.5, 0.81]], io = 0.78, so = 2048, Pt = 1.25, xt = 5, He = (t, e, o) => Math.min(o, Math.max(e, t)), ur = (t) => 1 - Math.pow(1 - He(t, 0, 1), 3), ir = (t) => {
  const r = 8 * Math.sqrt(0.6155999999999999);
  return 1 - Math.exp(-0.62 * 8 * t) * (Math.cos(r * t) + 0.62 * 8 / r * Math.sin(r * t));
}, sr = ([t, e, o]) => {
  const r = Math.max(t, e, o), n = Math.min(t, e, o), u = r - n;
  let i = 0;
  return u > 0 && (r === t ? i = (e - o) / u % 6 : r === e ? i = (o - t) / u + 2 : i = (t - e) / u + 4), [(i * 60 + 360) % 360, r > 0 ? u / r : 0];
}, ar = (t, e) => {
  const o = (t % 360 + 360) % 360 / 60, r = e, n = r * (1 - Math.abs(o % 2 - 1)), u = 1 - r, [i, l, h] = o < 1 ? [r, n, 0] : o < 2 ? [n, r, 0] : o < 3 ? [0, r, n] : o < 4 ? [0, n, r] : o < 5 ? [n, 0, r] : [r, 0, n];
  return [i + u, l + u, h + u];
}, ao = (t) => {
  const [e, o] = sr(t), r = o / io, n = new Float32Array(uo.length * 3);
  return uo.forEach(([u, i], l) => {
    n.set(ar(e + u, He(io * i * r, 0, 1)), l * 3);
  }), n;
}, lo = (t, e, o) => {
  const r = t.createShader(e);
  return r ? (t.shaderSource(r, o), t.compileShader(r), t.getShaderParameter(r, t.COMPILE_STATUS) ? r : (t.deleteShader(r), null)) : null;
}, lr = (t, e, o) => {
  const r = lo(t, t.VERTEX_SHADER, e), n = lo(t, t.FRAGMENT_SHADER, o), u = t.createProgram();
  return !r || !n || !u ? null : (t.attachShader(u, r), t.attachShader(u, n), t.linkProgram(u), t.deleteShader(r), t.deleteShader(n), t.getProgramParameter(u, t.LINK_STATUS) ? u : (t.deleteProgram(u), null));
}, cr = (t, e, o) => {
  const r = {};
  for (const n of o) r[n] = t.getUniformLocation(e, n);
  return r;
}, dr = ({ surfaceRef: t, beamPosition: e = 0.6, surfaceLevel: o = 1, color: r = "#3847ff", intensity: n = 1.8, beamWidth: u = 1.5, flare: i = 1.5, spread: l = 1.5, spill: h = 1, fog: c = 0.2, dust: p = 1.6, streaks: d = 1.5, dots: f = 1, pulse: x = 1.5, speed: b = 1.5, seed: B = 3, mouseInteraction: C = !0, revealImage: L, revealRadius: J = 220, revealOpacity: q = 0.6, intro: O = !0, theme: g = "dark", paused: M = !1, dpr: F, ...S }) => {
  const N = re.useRef(null), ye = re.useRef(null), pe = re.useRef(null), Pe = { surfaceRef: t, beamPosition: He(e, 0, 1), surfaceLevel: He(o, 0, 1), color: String(r), intensity: Math.max(0, n), beamWidth: He(u, 0.2, 5), flare: He(i, 0.2, 4), spread: He(l, 0.1, 4), spill: Math.max(0, h), fog: Math.max(0, c), dust: Math.max(0, p), streaks: Math.max(0, d), dots: Math.max(0, f), pulse: Math.max(0, x), speed: b, seed: B, mouseInteraction: C, revealImage: L, revealRadius: Math.max(1, J), revealOpacity: He(q, 0, 1), intro: O, theme: g, paused: M, dpr: F }, j = re.useRef(Pe);
  j.current = Pe, re.useEffect(() => {
    var ge;
    const V = N.current, U = ye.current, a = U == null ? void 0 : U.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1, depth: !1, stencil: !1 });
    if (!V || !U || !a) return;
    const de = lr(a, rr, nr);
    if (!de) return;
    const G = cr(a, de, ["uResolution", "uDpr", "uScale", "uTime", "uBeamX", "uSurface", "uRadius", "uIntro", "uPour", "uRun", "uLens", "uReveal", "uRevealMap", "uRevealInfo", "uAtmosphere", "uAmount", "uShape", "uExtra", "uTheme", "uTint"]), Se = a.createVertexArray(), ie = a.createBuffer();
    a.bindVertexArray(Se), a.bindBuffer(a.ARRAY_BUFFER, ie), a.bufferData(a.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), a.STATIC_DRAW);
    const we = a.getAttribLocation(de, "aPosition");
    a.enableVertexAttribArray(we), a.vertexAttribPointer(we, 2, a.FLOAT, !1, 0, 0), a.bindVertexArray(null);
    const X = a.createTexture();
    a.bindTexture(a.TEXTURE_2D, X), a.texImage2D(a.TEXTURE_2D, 0, a.RGBA, 1, 1, 0, a.RGBA, a.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0])), a.texParameteri(a.TEXTURE_2D, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(a.TEXTURE_2D, a.TEXTURE_MAG_FILTER, a.LINEAR), a.texParameteri(a.TEXTURE_2D, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(a.TEXTURE_2D, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE);
    const le = document.createElement("canvas");
    le.width = 1, le.height = 1;
    const ee = le.getContext("2d", { willReadFrequently: !0 }), Q = ((ge = window.matchMedia) == null ? void 0 : ge.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, W = { time: 0, introTime: j.current.intro && !Q ? 0 : xt, width: 1, height: 1, ratio: 1, colorKey: "", tints: ao([0.22, 0.28, 1]), observed: null, pointer: { x: 0, y: 0, inside: !1 }, lens: { x: 0, y: 0, vx: 0, vy: 0, strength: 0, placed: !1 }, reveal: { src: "", ready: !1, width: 1, height: 1, image: null } };
    let ue = 0, $ = 0, s = !0, De = !0;
    const _e = (D) => {
      if (!ee) return [0.22, 0.28, 1];
      ee.clearRect(0, 0, 1, 1), ee.fillStyle = "#3847ff", ee.fillStyle = D, ee.fillRect(0, 0, 1, 1);
      const [m, v, A] = ee.getImageData(0, 0, 1, 1).data;
      return [m / 255, v / 255, A / 255];
    }, Te = (D) => {
      D.color !== W.colorKey && (W.colorKey = D.color, W.tints = ao(_e(D.color)));
    }, xe = (D) => {
      const m = D.revealImage ? String(D.revealImage) : "", v = W.reveal;
      if (m === v.src || (v.src = m, v.ready = !1, v.image && (v.image.onload = null), !m)) return;
      const A = new Image();
      A.crossOrigin = "anonymous", A.decoding = "async", A.onload = () => {
        var he, ve;
        if (!De || v.src !== m) return;
        const k = A.naturalWidth || A.width || 1, K = A.naturalHeight || A.height || 1, P = Math.min(1, 2048 / Math.max(k, K)), te = document.createElement("canvas");
        te.width = Math.max(1, Math.round(k * P)), te.height = Math.max(1, Math.round(K * P)), (he = te.getContext("2d")) == null || he.drawImage(A, 0, 0, te.width, te.height), a.bindTexture(a.TEXTURE_2D, X), a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), a.texImage2D(a.TEXTURE_2D, 0, a.RGBA, a.RGBA, a.UNSIGNED_BYTE, te), a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), v.width = te.width, v.height = te.height, v.ready = !0, (ve = pe.current) == null || ve.call(pe);
      }, A.src = m, v.image = A;
    }, Ve = (D, m, v) => {
      var k;
      const A = ((k = D.surfaceRef) == null ? void 0 : k.current) ?? null;
      if (A !== W.observed && (W.observed && Me.unobserve(W.observed), A && Me.observe(A), W.observed = A), A) {
        const K = V.getBoundingClientRect(), P = A.getBoundingClientRect();
        if (P.width > 0) {
          const te = getComputedStyle(A), he = Math.max(parseFloat(te.borderTopLeftRadius) || 0, parseFloat(te.borderTopRightRadius) || 0);
          return { left: P.left - K.left, top: P.top - K.top, right: P.right - K.left, bottom: P.bottom - K.top, radius: Math.min(he, P.width / 2, P.height / 2), real: !0 };
        }
      }
      return { left: -m * 2, top: D.surfaceLevel * v, right: m * 3, bottom: v * 3, radius: 0, real: !1 };
    }, be = () => {
      const D = Math.max(1, V.clientWidth), m = Math.max(1, V.clientHeight), v = j.current, A = Math.min(v.dpr || window.devicePixelRatio || 1, 2), k = Math.max(D, m) * A, K = k > so ? A * so / k : A, P = Math.max(1, Math.round(D * K)), te = Math.max(1, Math.round(m * K));
      (U.width !== P || U.height !== te) && (U.width = P, U.height = te), W.width = D, W.height = m, W.ratio = U.width / D, Re();
    }, Re = () => {
      const D = j.current;
      Te(D);
      const { width: m, height: v } = W, A = Math.max(0.2, Math.min(m / 585, v / 507));
      let k = Ve(D, m, v), K = D.beamPosition * m;
      if (k.real) {
        const z = k.radius + 6;
        K >= k.left && K <= k.right ? K = He(K, k.left + z, k.right - z) : k = { left: -m * 2, top: v, right: m * 3, bottom: v * 3, radius: 0, real: !1 };
      }
      const P = -0.15 * v, te = k.top - P + 0.3 * v, he = W.introTime, ve = he >= xt, Ne = ve ? k.top + 0.3 * v : P + te * Math.pow(He(he / Pt, 0, 1), 1.3), Ze = Pt * Math.pow(Math.max(0, k.top - P) / te, 1 / 1.3), ce = he - Ze, nt = ve ? 1 : ce <= 0 ? 0 : ir(ce), ut = ve || ce <= 0 ? 0 : Math.exp(-ce / 0.35) * (1 - Math.exp(-ce / 0.05)), $e = D.spread * 250 * 1.3 + 80, ke = ve ? 1e5 : ce <= 0 ? -40 : $e * (1 - Math.exp(-1.15 * ce)), it = ve || ce <= 0 ? 0 : Math.exp(-1.15 * ce) * (1 - Math.exp(-ce / 0.08)), Ye = (z) => {
        if (ve) return [1e3, 1];
        if (ce <= 0) return [-z, 0];
        const H = Math.min(z, $e * 0.97), oe = -Math.log(1 - H / $e) / 1.15, ae = ce - oe, R = He((ae + 0.15) / 0.8, 0, 1), Fe = R * R * R * (R * (R * 6 - 15) + 10);
        return ae <= 0 ? [ke - H, Fe] : [1.15 * ($e - H) * ae + 260 * ae * ae, Fe];
      }, [st, at] = Ye((K - k.left) / A), [lt, ct] = Ye((k.right - K) / A), dt = ve ? 1 : ce <= 0 ? 0.3 * ur(he / Pt) : 0.3 + 0.7 * (1 - Math.exp(-1.3 * ce)), E = Number(D.seed) || 0;
      a.viewport(0, 0, U.width, U.height), a.clearColor(0, 0, 0, 0), a.clear(a.COLOR_BUFFER_BIT), a.useProgram(de), a.uniform2f(G.uResolution, m, v), a.uniform1f(G.uDpr, W.ratio), a.uniform1f(G.uScale, A), a.uniform1f(G.uTime, W.time), a.uniform1f(G.uBeamX, K), a.uniform4f(G.uSurface, k.left, k.top, k.right, k.bottom), a.uniform1f(G.uRadius, k.radius), a.uniform3f(G.uIntro, Ne, nt, ut), a.uniform4f(G.uPour, st, lt, at, ct), a.uniform2f(G.uRun, ke, it), a.uniform4f(G.uLens, W.lens.x, W.lens.y, 95 * A, W.lens.strength), xe(D);
      const { reveal: y } = W, w = Math.max(m / y.width, v / y.height), T = y.width * w, Z = y.height * w;
      a.activeTexture(a.TEXTURE0), a.bindTexture(a.TEXTURE_2D, X), a.uniform1i(G.uReveal, 0), a.uniform4f(G.uRevealMap, 1 / T, 1 / Z, (T - m) / 2 / T, (Z - v) / 2 / Z), a.uniform2f(G.uRevealInfo, D.revealRadius, y.ready ? D.revealOpacity : 0), a.uniform1f(G.uAtmosphere, dt), a.uniform4f(G.uAmount, D.intensity, D.fog, D.dust, D.streaks), a.uniform4f(G.uShape, D.beamWidth, D.flare, D.spread, D.spill), a.uniform4f(G.uExtra, D.pulse, D.dots, 34.34 + E * 7.31, 11.58 + E * 3.17), a.uniform1f(G.uTheme, D.theme === "light" ? 1 : 0), a.uniform3fv(G.uTint, W.tints), a.bindVertexArray(Se), a.drawArrays(a.TRIANGLES, 0, 3), a.bindVertexArray(null);
    }, Xe = (D) => {
      if (ue = 0, !De || !s || document.hidden) return;
      const m = j.current, v = $ ? Math.min(0.05, (D - $) / 1e3) : 1 / 60;
      $ = D;
      const A = !m.paused && !Q;
      A && (W.time += v * m.speed);
      const k = W.introTime < xt;
      k && (W.introTime = Math.min(xt, W.introTime + v));
      const { pointer: K, lens: P } = W, te = m.mouseInteraction && K.inside && !Q;
      te && !P.placed && (P.x = K.x, P.y = K.y, P.vx = 0, P.vy = 0, P.placed = !0);
      const he = 120 * (K.x - P.x) - 19 * P.vx, ve = 120 * (K.y - P.y) - 19 * P.vy;
      P.vx += he * v, P.vy += ve * v, P.x += P.vx * v, P.y += P.vy * v;
      const Ne = te ? 1 : 0;
      P.strength += (Ne - P.strength) * (1 - Math.exp(-v / (Ne > P.strength ? 0.3 : 0.55))), P.strength < 1e-3 && !te && (P.placed = !1), Re();
      const Ze = Math.abs(W.lens.strength - (m.mouseInteraction && W.pointer.inside ? 1 : 0)) > 2e-3 || Math.hypot(W.lens.vx, W.lens.vy) > 0.5;
      A || k || Ze ? ue = requestAnimationFrame(Xe) : $ = 0;
    }, Ce = () => {
      !ue && De && s && !document.hidden && (ue = requestAnimationFrame(Xe));
    }, rt = (D) => {
      const m = V.getBoundingClientRect(), v = D.clientX - m.left, A = D.clientY - m.top;
      W.pointer.x = v, W.pointer.y = A, W.pointer.inside = v >= 0 && A >= 0 && v <= m.width && A <= m.height, Ce();
    }, Ee = () => {
      W.pointer.inside = !1, Ce();
    }, se = () => {
      $ = 0, Ce();
    }, Me = new ResizeObserver(be);
    Me.observe(V);
    const Le = new IntersectionObserver((D) => {
      s = D.some((m) => m.isIntersecting), s && ($ = 0, Ce());
    });
    return Le.observe(V), window.addEventListener("pointermove", rt, { passive: !0 }), document.documentElement.addEventListener("pointerleave", Ee), document.addEventListener("visibilitychange", se), be(), Ce(), pe.current = () => {
      ue || Re(), Ce();
    }, () => {
      De = !1, cancelAnimationFrame(ue), pe.current = null, Me.disconnect(), Le.disconnect(), window.removeEventListener("pointermove", rt), document.documentElement.removeEventListener("pointerleave", Ee), document.removeEventListener("visibilitychange", se), a.deleteTexture(X), a.deleteBuffer(ie), a.deleteVertexArray(Se), a.deleteProgram(de);
    };
  }, []), re.useEffect(() => {
    var V;
    (V = pe.current) == null || V.call(pe);
  });
  const { className: Y = "", ...ne } = S;
  return je.jsx("div", { ref: N, className: `laser-flow-container${Y ? ` ${Y}` : ""}`, ...ne, children: je.jsx("canvas", { ref: ye, className: "laser-flow-canvas", "aria-hidden": "true" }) });
};
function hr({ page: t }) {
  const e = re.useRef(t.querySelector(".project-laser-surface"));
  return je.jsx("div", { className: "project-laser-stage", children: je.jsx(dr, { surfaceRef: e, beamPosition: 0.6, color: "#193ee8", intensity: 1.8, flare: 1.5, spread: 1.5, spill: 1, fog: 0.2, dust: 1.6, revealRadius: 260, revealOpacity: 0, pulse: 1.4 }) });
}
const co = 2400, kt = 5, bt = 2.6, Et = 7.5, Mo = 0.56, jt = 24, mr = { focus: 0, part: 1, none: 2 }, fr = { dots: 0, dashes: 0.45, lines: 1 }, pr = { depth: 0, along: 1, across: 2 }, Er = [0, 0.75, 0.35], ho = [[0, 0, 0, 0], [1.9, -4.6, -0.08, 2.4], [-1.05, 2, 0.12, 4.1]], gr = [1, 0.5, 0.55], vr = Math.PI / 180, yr = 1 / (2 * Math.tan(Mo / 2)), ot = `#version 300 es
precision highp float;
`, xr = `
uniform float uTime;
uniform float uTwist;
uniform float uRoll;
uniform float uWaves;
uniform float uWidth;
uniform float uRibbon;
uniform mat3 uOrient;
uniform float uScale;
uniform vec4 uPlace;
uniform float uVolume;

float hash11(float n) {
  return fract(sin(n * 91.3458) * 47453.5453);
}

vec3 centerLocal(float s) {
  float t = uTime;
  float ph = uPlace.w;
  float x = s * ${jt.toFixed(1)};
  float y = uWaves * (0.52 * sin(x * 0.43 + t * 0.31 + ph) + 0.26 * sin(x * 0.79 - t * 0.23 + 1.3 + ph * 0.7)) + uPlace.x + x * uPlace.z;
  float z = uWaves * 0.65 * sin(x * 0.33 + t * 0.19 + 0.7 + ph * 1.3) + uPlace.y;
  return vec3(x, y, z);
}

float twistAt(float s, float layer) {
  float x = s * ${jt.toFixed(1)};
  return uTwist * 0.483 * x + uRoll + uPlace.w * 0.6 + layer * uVolume * 0.42 + 0.5 * sin(x * 0.26 + uTime * 0.27 + uPlace.w);
}

vec3 ribbonPoint(float s, float v, float n, float layer, out vec3 normal) {
  vec3 c0 = centerLocal(s);
  vec3 c1 = centerLocal(s + 0.004);
  vec3 tangent = normalize(c1 - c0);
  vec3 up = vec3(0.0, 1.0, 0.0);
  vec3 n0 = normalize(up - tangent * dot(up, tangent));
  vec3 b0 = cross(tangent, n0);
  float th = twistAt(s, layer);
  vec3 across = cos(th) * n0 + sin(th) * b0;
  vec3 sheet = -sin(th) * n0 + cos(th) * b0;
  float halfWidth = uWidth * (0.78 + 0.22 * cos(s * 3.14159));
  vec3 local = c0 + across * v * halfWidth + sheet * (n + layer * uVolume * 0.16) * halfWidth;
  normal = uOrient * sheet;
  return uOrient * (local * uScale);
}
`, br = `${ot}
${xr}
uniform mat4 uViewProj;
uniform vec3 uEye;
uniform vec2 uViewport;
uniform float uDpr;
uniform float uFibers;
uniform float uDots;
uniform float uFlow;
uniform float uSize;
uniform float uFocus;
uniform float uDof;
uniform float uMaxCoc;
uniform float uFocal;
uniform float uIntro;
uniform vec4 uPulse;
uniform vec4 uHover;
uniform float uPart;
uniform float uDotLength;
uniform float uSparkle;
uniform float uDepthSpread;
uniform float uGain;
uniform float uTips;
uniform float uTint;
uniform float uGradient;
uniform float uFold;

out vec2 vLocal;
out float vRadius;
out float vSegment;
out vec3 vLight;
out float vTint;

vec3 project(vec3 world, out float depth) {
  vec4 clip = uViewProj * vec4(world, 1.0);
  depth = clip.w;
  vec2 ndc = clip.xy / clip.w;
  return vec3((ndc * 0.5 + 0.5) * uViewport, clip.w);
}

vec2 part(vec2 px) {
  if (uPart <= 0.0 || uHover.w <= 0.0) return px;
  vec2 away = px - uHover.xy;
  float dist = length(away);
  float radius = uHover.z;
  float push = uPart * uHover.w * radius * 0.55 * exp(-dist * dist / (radius * radius));
  return px + away / max(dist, 1e-3) * push * smoothstep(0.0, radius * 0.25, dist);
}

void main() {
  int perFiber = int(uDots);
  int fiber = gl_InstanceID / perFiber;
  int bead = gl_InstanceID - fiber * perFiber;
  float fi = float(fiber);
  float fk = float(bead);

  float seed = hash11(fi * 1.731 + uRibbon * 17.0);
  float s = fract((fk + uFlow + seed * uDots) / uDots) - 0.5;
  float sNext = s + 1.0 / uDots;
  float layer = mod(fi, 3.0) - 1.0;
  float slot = floor(fi / 3.0);
  float perLayer = max(floor(uFibers / 3.0), 1.0);
  float v = ((slot + 0.5) / perLayer) * 2.0 - 1.0 + (hash11(fi * 3.113 + 4.0) - 0.5) * (1.6 / perLayer) + layer * 0.12 / perLayer;
  float depthOffset = (hash11(fi * 7.919 + 2.0) - 0.5) * uDepthSpread * (0.35 + 6.0 * s * s);

  vec3 normal;
  vec3 world = ribbonPoint(s, v, depthOffset, layer, normal);
  vec3 nextNormal;
  vec3 nextWorld = ribbonPoint(sNext, v, depthOffset, layer, nextNormal);

  float depth;
  vec3 p0 = project(world, depth);
  float nextDepth;
  vec3 p1 = project(nextWorld, nextDepth);
  vec2 px = part(p0.xy);
  vec2 pxNext = part(p1.xy);

  float baseRadius = max(0.5 * uSize * uDpr * uFocal / max(depth, 0.1), 0.45);
  float coc = min(uDof * abs(1.0 - uFocus / max(depth, 0.1)) * uViewport.y * 0.035, uMaxCoc * uDpr);
  float radius = baseRadius + coc;
  float spill = max(10.0 * uDpr, baseRadius);
  float energy = pow(baseRadius / min(radius, spill), 1.25) * pow(min(1.0, spill / radius), 2.0);

  vec3 toEye = normalize(uEye - world);
  float facing = abs(dot(normalize(normal), toEye));
  float focalPx = uViewport.y * ${yr.toFixed(5)} / max(depth, 0.1);
  float widthPx = 2.0 * uWidth * uScale * focalPx;
  float stack = (widthPx * facing + 2.0 * baseRadius) / (widthPx + 2.0 * baseRadius);
  float spacingFace = length(nextWorld - world) * focalPx;
  float trail = (length(p1.xy - p0.xy) + 2.0 * baseRadius) / (spacingFace + 2.0 * baseRadius);
  float crowd = sqrt(clamp(stack * trail, 0.002, 1.0));
  float fold = pow(1.0 - facing, 6.0) * uFold;
  float endFade = smoothstep(0.5, 0.4, abs(s)) * smoothstep(1.6, 4.2, depth);
  float tipEnd = mix(0.6, 0.06 + 0.26 * hash11(fi * 9.137 + uPlace.w * 3.0), uTips);
  float tip = exp(-pow((s - tipEnd) / 0.0065, 2.0)) * uTips;
  endFade *= smoothstep(tipEnd + 0.003, tipEnd - 0.001, s);
  float appear = smoothstep(0.0, 0.12, uIntro * 1.3 - (s + 0.5) - seed * 0.12);
  float twinklePhase = hash11(fi * 13.7 + fk * 0.917 + uRibbon * 3.0);
  float twinkle = pow(max(sin(uTime * (1.2 + 2.6 * twinklePhase) * 3.0 + twinklePhase * 61.0), 0.0), 36.0) * uSparkle * (1.0 - 0.85 * uDotLength);
  float pulseGap = abs(s - uPulse.x) - uPulse.y * 0.42;
  float pulse = uPulse.z * exp(-pulseGap * pulseGap / 0.0018) * (abs(uPulse.w - uRibbon) < 0.5 ? 1.0 : 0.35);
  float strength = mix(0.45, 1.0, hash11(fi * 5.37 + 1.0)) * mix(1.0, 0.72, abs(layer) * uVolume);
  float intensity = energy * crowd * strength * endFade * appear * 0.8 * uGain * (1.0 + fold * 7.0 + twinkle * 5.0 + pulse * 4.0 + tip * 7.0);
  float highlight = clamp(fold * 0.55 + twinkle + pulse + tip, 0.0, 1.0);

  vec2 segment = (pxNext - px) * uDotLength;
  float segmentLength = length(segment);
  intensity *= mix(1.0, (2.0 * radius) / (segmentLength + 2.0 * radius) * 1.6, uDotLength);
  vec2 axis = segmentLength > 1e-3 ? segment / segmentLength : vec2(1.0, 0.0);
  vec2 perp = vec2(-axis.y, axis.x);
  vec2 corner = vec2(gl_VertexID == 1 || gl_VertexID == 3 ? 1.0 : 0.0, gl_VertexID >= 2 ? 1.0 : 0.0);
  float along = mix(-radius, segmentLength + radius, corner.x);
  float across = mix(-radius, radius, corner.y);
  vec2 position = px + axis * along + perp * across;

  vLocal = vec2(along, across);
  vRadius = radius;
  vSegment = segmentLength;
  vLight = vec3(intensity, highlight, coc / max(radius, 1e-3));
  float depthTint = clamp(uTint + smoothstep(uFocus, uFocus + 5.0, depth) * 0.5, 0.0, 1.0);
  vTint = uGradient < 0.5 ? depthTint : uGradient < 1.5 ? smoothstep(-0.42, 0.42, s) : clamp(v * 0.5 + 0.5, 0.0, 1.0);
  if (intensity < 0.0005) position = vec2(-1e4);
  gl_Position = vec4(position / uViewport * 2.0 - 1.0, 0.0, 1.0);
}`, Ar = `${ot}
uniform mat4 uViewProj;
uniform vec2 uViewport;
uniform float uDpr;
uniform float uTime;
uniform float uSize;
uniform float uFocus;
uniform float uDof;
uniform float uMaxCoc;
uniform float uFocal;
uniform float uIntro;
uniform float uSparkle;
uniform float uScale;
uniform float uGradient;
uniform float uGain;

out vec2 vLocal;
out float vRadius;
out float vSegment;
out vec3 vLight;
out float vTint;

float hash11(float n) {
  return fract(sin(n * 91.3458) * 47453.5453);
}

void main() {
  float id = float(gl_InstanceID);
  vec3 seed = vec3(hash11(id * 1.37 + 0.3), hash11(id * 2.91 + 1.7), hash11(id * 4.17 + 2.9));
  vec3 box = vec3(9.0, 5.4, 6.0);
  vec3 p = (seed - 0.5) * box;
  p.z -= 0.6;
  p += 0.18 * vec3(sin(uTime * 0.21 + seed.x * 40.0), sin(uTime * 0.17 + seed.y * 40.0), sin(uTime * 0.13 + seed.z * 40.0));
  p *= mix(1.0, uScale, 0.5);
  vec4 clip = uViewProj * vec4(p, 1.0);
  float depth = clip.w;
  vec2 px = (clip.xy / clip.w * 0.5 + 0.5) * uViewport;
  float size = uSize * mix(0.5, 1.4, hash11(id * 7.7));
  float baseRadius = max(0.5 * size * uDpr * uFocal / max(depth, 0.1), 0.45);
  float coc = min(uDof * abs(1.0 - uFocus / max(depth, 0.1)) * uViewport.y * 0.035, uMaxCoc * uDpr * 1.6);
  float radius = baseRadius + coc;
  float spill = max(10.0 * uDpr, baseRadius);
  float energy = pow(baseRadius / min(radius, spill), 0.9) * pow(min(1.0, spill / radius), 2.0);
  float twinkle = pow(max(sin(uTime * (0.8 + 1.6 * seed.y) * 2.0 + seed.z * 50.0), 0.0), 8.0);
  float intensity = energy * (0.35 + 0.65 * twinkle) * mix(0.4, 1.0, seed.x) * smoothstep(0.3, 1.0, uIntro) * (depth > 0.2 ? 1.0 : 0.0);
  vec2 corner = vec2(gl_VertexID == 1 || gl_VertexID == 3 ? 1.0 : 0.0, gl_VertexID >= 2 ? 1.0 : 0.0) * 2.0 - 1.0;
  vec2 position = px + corner * radius;
  vLocal = corner * radius;
  vRadius = radius;
  vSegment = 0.0;
  vLight = vec3(intensity * 0.8 * uGain, 0.3 + 0.6 * twinkle * uSparkle, coc / max(radius, 1e-3));
  vTint = uGradient < 0.5 ? 0.45 + 0.55 * seed.y : seed.y;
  gl_Position = vec4(position / uViewport * 2.0 - 1.0, 0.0, 1.0);
}`, mo = `${ot}
uniform vec3 uGlowColor;
uniform vec3 uLineColor;
uniform vec3 uSecondaryColor;
in vec2 vLocal;
in float vRadius;
in float vSegment;
in vec3 vLight;
in float vTint;
out vec4 outColor;
void main() {
  float along = clamp(vLocal.x, 0.0, vSegment);
  float d = length(vec2(vLocal.x - along, vLocal.y));
  float rho = d / max(vRadius, 1e-3);
  if (rho > 1.0) discard;
  float soft = clamp(2.6 / max(vRadius, 1e-3), 0.14, 1.0);
  float disk = 1.0 - smoothstep(1.0 - soft, 1.0, rho);
  float bokeh = disk * (0.94 + 0.08 * smoothstep(0.55, 0.95, rho));
  float core = exp(-rho * rho * 3.2);
  float shape = mix(core, bokeh, smoothstep(0.25, 0.7, vLight.z));
  vec3 color = mix(mix(uGlowColor, uSecondaryColor, vTint), uLineColor, vLight.y);
  outColor = vec4(color * shape * vLight.x, shape * vLight.x);
}`, At = `${ot}
out vec2 vUv;
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}`, wr = `${ot}
uniform sampler2D uSource;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 outColor;
vec3 pick(vec2 uv) {
  vec3 c = texture(uSource, uv).rgb;
  float peak = max(max(c.r, c.g), c.b);
  return c * smoothstep(0.35, 1.2, peak);
}
void main() {
  vec2 o = uTexel;
  vec3 c = pick(vUv + vec2(-o.x, -o.y)) + pick(vUv + vec2(o.x, -o.y)) + pick(vUv + vec2(-o.x, o.y)) + pick(vUv + vec2(o.x, o.y));
  outColor = vec4(c * 0.25, 1.0);
}`, Cr = `${ot}
uniform sampler2D uSource;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec2 o = uTexel;
  vec3 c = texture(uSource, vUv).rgb * 4.0;
  c += texture(uSource, vUv + vec2(-o.x, -o.y)).rgb;
  c += texture(uSource, vUv + vec2(o.x, -o.y)).rgb;
  c += texture(uSource, vUv + vec2(-o.x, o.y)).rgb;
  c += texture(uSource, vUv + vec2(o.x, o.y)).rgb;
  outColor = vec4(c / 8.0, 1.0);
}`, Fr = `${ot}
uniform sampler2D uSource;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec2 o = uTexel;
  vec3 c = texture(uSource, vUv + vec2(-o.x * 2.0, 0.0)).rgb;
  c += texture(uSource, vUv + vec2(-o.x, o.y)).rgb * 2.0;
  c += texture(uSource, vUv + vec2(0.0, o.y * 2.0)).rgb;
  c += texture(uSource, vUv + vec2(o.x, o.y)).rgb * 2.0;
  c += texture(uSource, vUv + vec2(o.x * 2.0, 0.0)).rgb;
  c += texture(uSource, vUv + vec2(o.x, -o.y)).rgb * 2.0;
  c += texture(uSource, vUv + vec2(0.0, -o.y * 2.0)).rgb;
  c += texture(uSource, vUv + vec2(-o.x, -o.y)).rgb * 2.0;
  outColor = vec4(c / 12.0, 1.0);
}`, Sr = `${ot}
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uGlow;
uniform float uBrightness;
uniform float uLightMode;
uniform float uGrain;
uniform float uVignette;
uniform float uFrame;
uniform vec2 uView;
uniform float uDpr;
in vec2 vUv;
out vec4 outColor;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float smoother(float x) {
  x = clamp(x, 0.0, 1.0);
  return x * x * x * (x * (x * 6.0 - 15.0) + 10.0);
}

void main() {
  vec4 scene = texture(uScene, vUv);
  vec3 bloom = texture(uBloom, vUv).rgb;
  vec3 light = (scene.rgb + bloom * uGlow) * uBrightness;
  float reach = max(uVignette * 0.3, 1e-4);
  float mask = uVignette > 0.0 ? smoother(vUv.x / reach) * smoother((1.0 - vUv.x) / reach) * smoother(vUv.y / reach) * smoother((1.0 - vUv.y) / reach) : 1.0;
  vec2 cell = floor(vUv * uView / max(uDpr, 1.0));
  float grain = hash(cell + uFrame * 17.31) + hash(cell * 1.31 + uFrame * 3.7 + 9.1) - 1.0;
  if (uLightMode > 0.5) {
    float amount = scene.a * uBrightness;
    float ink = (1.0 - exp(-amount * 1.5)) * mask;
    ink = clamp(ink * (1.0 + grain * uGrain * 2.0), 0.0, 1.0);
    vec3 hue = clamp(scene.rgb / max(scene.a, 1e-4), 0.0, 1.0);
    vec3 tone = hue * mix(1.0, 0.72, clamp(amount * 0.35, 0.0, 1.0));
    outColor = vec4(tone * ink, ink);
    return;
  }
  vec3 color = (1.0 - exp(-light * 1.25)) * mask;
  float peak = max(color.r, max(color.g, color.b));
  color = max(color + grain * uGrain * (0.25 + 0.75 * sqrt(peak)), 0.0);
  outColor = vec4(color, max(color.r, max(color.g, color.b)));
}`, Br = ["uTime", "uTwist", "uRoll", "uWaves", "uWidth", "uRibbon", "uOrient", "uScale", "uPlace", "uVolume"], Dr = [...Br, "uViewProj", "uEye", "uViewport", "uDpr", "uFibers", "uDots", "uFlow", "uSize", "uFocus", "uDof", "uMaxCoc", "uFocal", "uIntro", "uPulse", "uHover", "uPart", "uDotLength", "uSparkle", "uDepthSpread", "uGain", "uTips", "uTint", "uGradient", "uFold", "uGlowColor", "uLineColor", "uSecondaryColor"], Tr = ["uViewProj", "uViewport", "uDpr", "uTime", "uSize", "uFocus", "uDof", "uMaxCoc", "uFocal", "uIntro", "uSparkle", "uScale", "uGradient", "uGain", "uGlowColor", "uLineColor", "uSecondaryColor"], It = ["uSource", "uTexel"], Rr = ["uScene", "uBloom", "uGlow", "uBrightness", "uLightMode", "uGrain", "uVignette", "uFrame", "uView", "uDpr"], fe = (t, e, o) => Math.min(o, Math.max(e, t)), fo = (t, e, o) => {
  const r = t.createShader(e);
  return r ? (t.shaderSource(r, o), t.compileShader(r), t.getShaderParameter(r, t.COMPILE_STATUS) ? r : (t.deleteShader(r), null)) : null;
}, ht = (t, e, o, r) => {
  const n = fo(t, t.VERTEX_SHADER, e), u = fo(t, t.FRAGMENT_SHADER, o), i = t.createProgram();
  if (!n || !u || !i) return null;
  if (t.attachShader(i, n), t.attachShader(i, u), t.linkProgram(i), t.deleteShader(n), t.deleteShader(u), !t.getProgramParameter(i, t.LINK_STATUS))
    return t.deleteProgram(i), null;
  const l = {};
  for (const h of r) l[h] = t.getUniformLocation(i, h);
  return { program: i, uniforms: l };
}, Mr = (t, e, o, r) => {
  const n = 1 / Math.tan(t / 2), u = 1 / (o - r);
  return [n / e, 0, 0, 0, 0, n, 0, 0, 0, 0, (r + o) * u, -1, 0, 0, 2 * r * o * u, 0];
}, Lr = (t, e) => {
  const o = new Array(16);
  for (let r = 0; r < 4; r += 1)
    for (let n = 0; n < 4; n += 1)
      o[r * 4 + n] = t[n] * e[r * 4] + t[4 + n] * e[r * 4 + 1] + t[8 + n] * e[r * 4 + 2] + t[12 + n] * e[r * 4 + 3];
  return o;
}, qr = (t, e, o) => {
  const r = Math.cos(t), n = Math.sin(t), u = Math.cos(e), i = Math.sin(e), l = Math.cos(o), h = Math.sin(o), c = [r, 0, -n, 0, 1, 0, n, 0, r], p = [1, 0, 0, 0, u, i, 0, -i, u], d = [l, h, 0, -h, l, 0, 0, 0, 1], f = (x, b) => {
    const B = new Array(9);
    for (let C = 0; C < 3; C += 1)
      for (let L = 0; L < 3; L += 1)
        B[C * 3 + L] = x[L] * b[C * 3] + x[3 + L] * b[C * 3 + 1] + x[6 + L] * b[C * 3 + 2];
    return B;
  };
  return f(d, f(p, c));
}, Pr = (t, e) => [t[0] * e[0] + t[3] * e[1] + t[6] * e[2], t[1] * e[0] + t[4] * e[1] + t[7] * e[2], t[2] * e[0] + t[5] * e[1] + t[8] * e[2]], kr = ({ glowColor: t = "#8b5cf6", lineColor: e, secondaryColor: o, gradient: r = "depth", speed: n = 0.5, scale: u = 1, rotation: i = 18, rollSpeed: l = 0.15, layers: h = 3, waves: c = 1, twist: p = 1.2, threads: d = 72, volume: f = 0.7, spread: x = 1, density: b = 1, thickness: B = 1, flow: C = 0.4, fiberStyle: L = "dots", tips: J = 0, foldGlow: q = 1, perspective: O = 0.65, depthOfField: g = 0.85, focusDepth: M = 0, particles: F = 0.5, sparkle: S = 0.5, glow: N = 0.8, brightness: ye = 1, vignette: pe = 0.3, grain: Pe = 0.06, mouseInteraction: j = !0, hoverEffect: Y = "focus", mouseStrength: ne = 1, pulseOnClick: V = !0, intro: U = !0, lightMode: a = !1, paused: de = !1, dpr: G, ...Se }) => {
  const ie = re.useRef(null), we = re.useRef(null), X = re.useRef(null), le = { glowColor: String(t), lineColor: e ? String(e) : "", secondaryColor: o ? String(o) : "", gradient: pr[r] ?? 0, speed: Math.max(0, n), scale: fe(u, 0.3, 3), rotation: i * vr, rollSpeed: l, layers: fe(Math.round(h), 1, 3), waves: Math.max(0, c), twist: Math.max(0, p), threads: fe(Math.round(d), 6, 180), volume: fe(f, 0, 2), spread: fe(x, 0.2, 3), density: fe(b, 0.2, 3), thickness: fe(B, 0.2, 4), flow: C, dotLength: fr[L] ?? 0, tips: fe(J, 0, 1), foldGlow: fe(q, 0, 3), perspective: fe(O, 0, 1), depthOfField: fe(g, 0, 2), focusDepth: fe(M, -1, 1), particles: fe(F, 0, 2), sparkle: fe(S, 0, 2), glow: Math.max(0, N), brightness: Math.max(0, ye), vignette: fe(pe, 0, 1), grain: Math.max(0, Pe), mouseInteraction: j, hover: mr[Y] ?? 0, mouseStrength: Math.max(0, ne), pulseOnClick: V, intro: U, lightMode: a, paused: de, dpr: G }, ee = re.useRef(le);
  ee.current = le, re.useEffect(() => {
    var dt;
    const ue = ie.current, $ = we.current, s = $ == null ? void 0 : $.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1, depth: !1, stencil: !1 });
    if (!ue || !$ || !s) return;
    const De = !!s.getExtension("EXT_color_buffer_float"), _e = ht(s, br, mo, Dr), Te = ht(s, Ar, mo, Tr), xe = ht(s, At, wr, It), Ve = ht(s, At, Cr, It), be = ht(s, At, Fr, It), Re = ht(s, At, Sr, Rr);
    if (!_e || !Te || !xe || !Ve || !be || !Re) return;
    const Xe = De ? s.RGBA16F : s.RGBA8, Ce = () => ({ texture: null, framebuffer: s.createFramebuffer(), width: 0, height: 0 }), rt = (E, y, w) => {
      if (E.texture && E.width === y && E.height === w) return;
      E.texture && s.deleteTexture(E.texture);
      const T = s.createTexture();
      s.bindTexture(s.TEXTURE_2D, T), s.texStorage2D(s.TEXTURE_2D, 1, Xe, y, w), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_MIN_FILTER, s.LINEAR), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_MAG_FILTER, s.LINEAR), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_WRAP_S, s.CLAMP_TO_EDGE), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_WRAP_T, s.CLAMP_TO_EDGE), s.bindFramebuffer(s.FRAMEBUFFER, E.framebuffer), s.framebufferTexture2D(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, T, 0), E.texture = T, E.width = y, E.height = w;
    }, Ee = Ce(), se = Array.from({ length: kt }, Ce), Me = s.createVertexArray(), Le = document.createElement("canvas");
    Le.width = 1, Le.height = 1;
    const ge = Le.getContext("2d", { willReadFrequently: !0 }), D = ((dt = window.matchMedia) == null ? void 0 : dt.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, m = { time: 0, roll: 0, flow: 0, frame: 0, intro: ee.current.intro && !D ? 0 : bt, width: 1, height: 1, fit: 1, colorKey: "", glow: [0.55, 0.36, 0.96], line: [1, 0.85, 0.98], secondary: [0.44, 0.29, 0.77], pointer: { x: 0, y: 0, inside: !1 }, hover: { x: 0, y: 0, presence: 0, placed: !1 }, look: { x: 0, y: 0, vx: 0, vy: 0 }, focus: Et + ee.current.focusDepth * 3, pulse: { s: 0, age: 9, strength: 0, ribbon: 0 }, camera: null };
    let v = 0, A = 0, k = !0, K = !0;
    const P = (E, y) => {
      if (!ge || !E) return y;
      const w = /^[0-9a-f]{3,8}$/i.test(E) ? `#${E}` : E;
      ge.clearRect(0, 0, 1, 1), ge.fillStyle = "#000000", ge.fillStyle = w, ge.fillRect(0, 0, 1, 1);
      const [T, Z, z] = ge.getImageData(0, 0, 1, 1).data;
      return [T / 255, Z / 255, z / 255];
    }, te = (E) => {
      const y = `${E.glowColor}|${E.lineColor}|${E.secondaryColor}|${E.lightMode}`;
      y !== m.colorKey && (m.colorKey = y, m.glow = P(E.glowColor, [0.55, 0.36, 0.96]), m.secondary = E.secondaryColor ? P(E.secondaryColor, m.glow) : m.glow.map((w) => w * 0.8), E.lineColor ? m.line = P(E.lineColor, m.glow) : m.line = E.lightMode ? m.glow : m.glow.map((w) => w + (1 - w) * 0.72));
    }, he = (E, y, w, T) => {
      const Z = ho[w], z = Z[3], H = E * jt, oe = T * (0.52 * Math.sin(H * 0.43 + y * 0.31 + z) + 0.26 * Math.sin(H * 0.79 - y * 0.23 + 1.3 + z * 0.7)) + Z[0] + H * Z[2], ae = T * 0.65 * Math.sin(H * 0.33 + y * 0.19 + 0.7 + z * 1.3) + Z[1];
      return [H, oe, ae];
    }, ve = (E) => {
      const y = m.width / Math.max(m.height, 1), w = [0, 0, Et], T = Mr(Mo, y, 0.1, 60), Z = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -w[0], -w[1], -w[2], 1], z = qr(E.perspective * 0.85 + m.look.x * 0.22, 0.12 - m.look.y * 0.14, E.rotation);
      return { eye: w, viewProj: Lr(T, Z), orient: z };
    }, Ne = (E, y) => {
      const w = E.viewProj, T = w[0] * y[0] + w[4] * y[1] + w[8] * y[2] + w[12], Z = w[1] * y[0] + w[5] * y[1] + w[9] * y[2] + w[13], z = w[3] * y[0] + w[7] * y[1] + w[11] * y[2] + w[15];
      return { x: (T / z * 0.5 + 0.5) * m.width, y: (0.5 - Z / z * 0.5) * m.height, depth: z };
    }, Ze = (E, y, w) => {
      const T = m.camera;
      if (!T) return null;
      let Z = null;
      for (let z = 0; z < E.layers; z += 1)
        for (let H = 0; H <= 96; H += 1) {
          const oe = H / 96 - 0.5, ae = he(oe, m.time, z, E.waves).map((me) => me * E.scale * m.fit), R = Pr(T.orient, ae), Fe = Ne(T, R), Ie = Math.hypot(Fe.x - y, Fe.y - w);
          (!Z || Ie < Z.gap) && (Z = { gap: Ie, s: oe, ribbon: z, depth: Fe.depth });
        }
      return Z;
    }, ce = () => {
      const E = ee.current, y = Math.max(1, ue.clientWidth), w = Math.max(1, ue.clientHeight), T = Math.min(E.dpr || window.devicePixelRatio || 1, 2), Z = Math.max(y, w) * T, z = Z > co ? T * co / Z : T, H = Math.max(1, Math.round(y * z)), oe = Math.max(1, Math.round(w * z));
      ($.width !== H || $.height !== oe) && ($.width = H, $.height = oe), m.width = y, m.height = w, m.fit = fe(y / w / 1.5, 0.6, 1), ut();
    }, nt = (E, y, w, T) => {
      s.bindFramebuffer(s.FRAMEBUFFER, y.framebuffer), s.viewport(0, 0, y.width, y.height), s.useProgram(E.program), s.activeTexture(s.TEXTURE0), s.bindTexture(s.TEXTURE_2D, w.texture), s.uniform1i(E.uniforms.uSource, 0), s.uniform2f(E.uniforms.uTexel, T[0], T[1]), s.drawArrays(s.TRIANGLES, 0, 3);
    }, ut = () => {
      const E = ee.current;
      te(E);
      const y = ve(E);
      m.camera = y;
      const w = $.height / Math.max(m.height, 1), T = E.paused || D ? 1 : fe(m.intro / bt, 0, 1), Z = 1 - (1 - T) * (1 - T) * (1 - T);
      rt(Ee, $.width, $.height), s.bindVertexArray(Me), s.bindFramebuffer(s.FRAMEBUFFER, Ee.framebuffer), s.viewport(0, 0, $.width, $.height), s.clearColor(0, 0, 0, 0), s.clear(s.COLOR_BUFFER_BIT), s.enable(s.BLEND), s.blendFunc(s.ONE, s.ONE);
      const z = Math.round(260 * E.density), H = 22 * fe(Math.sqrt(56e3 / (E.threads * z * E.layers)), 0.45, 1), oe = Math.max(0.8 * E.thickness, 0.45) ** 2 / 0.64, ae = Math.pow(E.threads / 72 * E.density * oe, -0.75);
      s.useProgram(_e.program);
      const R = _e.uniforms;
      s.uniform1f(R.uTime, m.time), s.uniform1f(R.uTwist, E.twist), s.uniform1f(R.uRoll, m.roll), s.uniform1f(R.uWaves, E.waves), s.uniform1f(R.uWidth, 0.62 * E.spread), s.uniformMatrix3fv(R.uOrient, !1, y.orient), s.uniform1f(R.uScale, E.scale * m.fit), s.uniformMatrix4fv(R.uViewProj, !1, y.viewProj), s.uniform3f(R.uEye, y.eye[0], y.eye[1], y.eye[2]), s.uniform2f(R.uViewport, $.width, $.height), s.uniform1f(R.uDpr, w), s.uniform1f(R.uFibers, E.threads), s.uniform1f(R.uDots, z), s.uniform1f(R.uFlow, m.flow), s.uniform1f(R.uSize, 1.6 * E.thickness), s.uniform1f(R.uFocus, m.focus), s.uniform1f(R.uDof, E.depthOfField), s.uniform1f(R.uMaxCoc, H), s.uniform1f(R.uFocal, Et), s.uniform1f(R.uIntro, Z), s.uniform4f(R.uPulse, m.pulse.s, m.pulse.age, m.pulse.strength, m.pulse.ribbon), s.uniform4f(R.uHover, m.hover.x * w, (m.height - m.hover.y) * w, 140 * w, m.hover.presence * E.mouseStrength), s.uniform1f(R.uPart, E.hover === 1 ? 1 : 0), s.uniform1f(R.uDotLength, E.dotLength), s.uniform1f(R.uSparkle, E.sparkle), s.uniform1f(R.uDepthSpread, 0.12), s.uniform1f(R.uVolume, E.volume), s.uniform3f(R.uGlowColor, m.glow[0], m.glow[1], m.glow[2]), s.uniform3f(R.uLineColor, m.line[0], m.line[1], m.line[2]), s.uniform3f(R.uSecondaryColor, m.secondary[0], m.secondary[1], m.secondary[2]), s.uniform1f(R.uTips, E.tips), s.uniform1f(R.uGradient, E.gradient), s.uniform1f(R.uFold, E.foldGlow);
      for (let I = 0; I < E.layers; I += 1) {
        const ze = ho[I];
        s.uniform1f(R.uRibbon, I), s.uniform4f(R.uPlace, ze[0], ze[1], ze[2], ze[3]), s.uniform1f(R.uGain, gr[I] * ae), s.uniform1f(R.uTint, Er[I]), s.drawArraysInstanced(s.TRIANGLE_STRIP, 0, 4, E.threads * z);
      }
      const Fe = Math.round(420 * E.particles);
      if (Fe > 0) {
        s.useProgram(Te.program);
        const I = Te.uniforms;
        s.uniformMatrix4fv(I.uViewProj, !1, y.viewProj), s.uniform2f(I.uViewport, $.width, $.height), s.uniform1f(I.uDpr, w), s.uniform1f(I.uTime, m.time), s.uniform1f(I.uSize, 2.2 * E.thickness), s.uniform1f(I.uFocus, m.focus), s.uniform1f(I.uDof, E.depthOfField), s.uniform1f(I.uMaxCoc, 22), s.uniform1f(I.uFocal, Et), s.uniform1f(I.uIntro, Z), s.uniform1f(I.uSparkle, E.sparkle), s.uniform1f(I.uScale, E.scale * m.fit), s.uniform1f(I.uGradient, E.gradient), s.uniform1f(I.uGain, 1 / E.thickness), s.uniform3f(I.uGlowColor, m.glow[0], m.glow[1], m.glow[2]), s.uniform3f(I.uLineColor, m.line[0], m.line[1], m.line[2]), s.uniform3f(I.uSecondaryColor, m.secondary[0], m.secondary[1], m.secondary[2]), s.drawArraysInstanced(s.TRIANGLE_STRIP, 0, 4, Fe);
      }
      s.disable(s.BLEND);
      const Ie = E.glow > 1e-3 && !E.lightMode;
      if (s.bindVertexArray(Me), Ie) {
        se.forEach((I, ze) => {
          rt(I, Math.max(1, Math.round($.width / 2 ** (ze + 1))), Math.max(1, Math.round($.height / 2 ** (ze + 1))));
        }), nt(xe, se[0], Ee, [0.5 / Ee.width, 0.5 / Ee.height]);
        for (let I = 1; I < kt; I += 1)
          nt(Ve, se[I], se[I - 1], [1 / se[I - 1].width, 1 / se[I - 1].height]);
        s.enable(s.BLEND), s.blendFunc(s.ONE, s.ONE);
        for (let I = kt - 1; I > 0; I -= 1)
          nt(be, se[I - 1], se[I], [0.5 / se[I].width, 0.5 / se[I].height]);
        s.disable(s.BLEND);
      }
      s.bindFramebuffer(s.FRAMEBUFFER, null), s.viewport(0, 0, $.width, $.height), s.clearColor(0, 0, 0, 0), s.clear(s.COLOR_BUFFER_BIT), s.useProgram(Re.program);
      const me = Re.uniforms;
      s.activeTexture(s.TEXTURE0), s.bindTexture(s.TEXTURE_2D, Ee.texture), s.activeTexture(s.TEXTURE1), s.bindTexture(s.TEXTURE_2D, Ie ? se[0].texture : Ee.texture), s.uniform1i(me.uScene, 0), s.uniform1i(me.uBloom, 1), s.uniform1f(me.uGlow, Ie ? E.glow : 0), s.uniform1f(me.uBrightness, E.brightness), s.uniform1f(me.uLightMode, E.lightMode ? 1 : 0), s.uniform1f(me.uGrain, E.grain), s.uniform1f(me.uVignette, E.vignette), s.uniform1f(me.uFrame, m.frame % 977), s.uniform2f(me.uView, $.width, $.height), s.uniform1f(me.uDpr, w), s.drawArrays(s.TRIANGLES, 0, 3), s.activeTexture(s.TEXTURE1), s.bindTexture(s.TEXTURE_2D, null), s.activeTexture(s.TEXTURE0), s.bindTexture(s.TEXTURE_2D, null), s.bindVertexArray(null);
    }, $e = (E) => {
      if (v = 0, !K || !k || document.hidden) return;
      const y = ee.current, w = A ? (E - A) / 1e3 : 1 / 60, T = Math.min(0.05, w);
      A = E;
      const Z = !y.paused && !D;
      Z ? (m.frame += 1, m.time += T * y.speed, m.roll += T * y.speed * y.rollSpeed, m.flow += T * y.flow * 12, m.intro += Math.min(w, 1)) : m.intro < bt && (m.intro = bt), m.pulse.age += T, m.pulse.strength = Math.max(0, 1 - m.pulse.age / 1.8) ** 2;
      const { pointer: z, hover: H, look: oe } = m, ae = y.mouseInteraction && z.inside && !D;
      ae && !H.placed && (H.x = z.x, H.y = z.y, H.placed = !0), H.x += (z.x - H.x) * (1 - Math.exp(-T / 0.08)), H.y += (z.y - H.y) * (1 - Math.exp(-T / 0.08));
      const R = ae ? 1 : 0;
      H.presence += (R - H.presence) * (1 - Math.exp(-T / (R > H.presence ? 0.3 : 0.6))), !ae && H.presence < 1e-3 && (H.placed = !1);
      const Fe = ae ? (z.x / m.width - 0.5) * 0.5 : 0, Ie = ae ? (0.5 - z.y / m.height) * 0.5 : 0;
      oe.vx += (30 * (Fe - oe.x) - 11 * oe.vx) * T, oe.vy += (30 * (Ie - oe.y) - 11 * oe.vy) * T, oe.x += oe.vx * T, oe.y += oe.vy * T;
      const me = Et + y.focusDepth * 3;
      let I = me;
      if (ae && y.hover === 0) {
        const Zt = Ze(y, H.x, H.y);
        Zt && (I = me + (Zt.depth - me) * H.presence * Math.min(1, y.mouseStrength));
      }
      m.focus += (I - m.focus) * (1 - Math.exp(-T / 0.35)), ut();
      const ze = Math.abs(R - H.presence) > 2e-3 || Math.abs(Fe - oe.x) > 2e-4 || Math.abs(Ie - oe.y) > 2e-4 || Math.abs(I - m.focus) > 1e-3 || m.pulse.strength > 1e-3;
      Z || ze ? v = requestAnimationFrame($e) : A = 0;
    }, ke = () => {
      !v && K && k && !document.hidden && (v = requestAnimationFrame($e));
    }, it = (E) => {
      const y = ue.getBoundingClientRect(), w = E.clientX - y.left, T = E.clientY - y.top;
      m.pointer.x = w, m.pointer.y = T, m.pointer.inside = w >= 0 && T >= 0 && w <= y.width && T <= y.height, ke();
    }, Ye = (E) => {
      const y = ee.current;
      if (!y.mouseInteraction || !y.pulseOnClick || E.button !== 0 || D || E.target instanceof Element && E.target.closest('a, button, input, textarea, select, label, [role="button"]')) return;
      const w = ue.getBoundingClientRect(), T = E.clientX - w.left, Z = E.clientY - w.top;
      if (T < 0 || Z < 0 || T > w.width || Z > w.height) return;
      const z = Ze(y, T, Z);
      z && (m.pulse = { s: z.s, age: 0, strength: 1, ribbon: z.ribbon }), ke();
    }, st = () => {
      m.pointer.inside = !1, ke();
    }, at = () => {
      A = 0, ke();
    }, lt = new ResizeObserver(ce);
    lt.observe(ue);
    const ct = new IntersectionObserver((E) => {
      k = E.some((y) => y.isIntersecting), k && (A = 0, ke());
    });
    return ct.observe(ue), window.addEventListener("pointermove", it, { passive: !0 }), window.addEventListener("pointerdown", Ye), document.documentElement.addEventListener("pointerleave", st), document.addEventListener("visibilitychange", at), ce(), ke(), X.current = () => {
      v || ut(), ke();
    }, () => {
      K = !1, cancelAnimationFrame(v), X.current = null, lt.disconnect(), ct.disconnect(), window.removeEventListener("pointermove", it), window.removeEventListener("pointerdown", Ye), document.documentElement.removeEventListener("pointerleave", st), document.removeEventListener("visibilitychange", at), s.deleteVertexArray(Me), [Ee, ...se].forEach((E) => {
        E.texture && s.deleteTexture(E.texture), s.deleteFramebuffer(E.framebuffer);
      }), [_e, Te, xe, Ve, be, Re].forEach((E) => s.deleteProgram(E.program));
    };
  }, []), re.useEffect(() => {
    var ue;
    (ue = X.current) == null || ue.call(X);
  });
  const { className: Q = "", ...W } = Se;
  return je.jsx("div", { ref: ie, className: `ghost-fibers-container${Q ? ` ${Q}` : ""}`, ...W, children: je.jsx("canvas", { ref: we, className: "ghost-fibers-canvas", "aria-hidden": "true" }) });
};
let We = null;
const po = ["a[href]", "button:not([disabled])", "input:not([disabled])", "select:not([disabled])", "textarea:not([disabled])", '[tabindex]:not([tabindex="-1"])'].join(","), Qe = (t, e, o) => {
  t.getAttribute(e) !== o && t.setAttribute(e, o);
}, wt = (t) => {
  if (t.tabIndex < 0 || t.closest("[inert]") || t.getAttribute("aria-disabled") === "true") return !1;
  const e = window.getComputedStyle(t);
  return e.display !== "none" && e.visibility !== "hidden" && t.getClientRects().length > 0;
};
function Ir() {
  const t = document.querySelector(".header");
  if ((We == null ? void 0 : We.header) === t && (t != null && t.isConnected))
    return We.sync(), We.destroy;
  if (We == null || We.destroy(), !t) return () => {
  };
  const e = t.querySelector(".header-dropdown"), o = t.querySelector(".header-menu"), r = t.querySelector(".header-menu-list"), n = Array.from(t.querySelectorAll(".header-menu-toggle"));
  if (!e || !o || !n.length) return () => {
  };
  e.id || (e.id = "personal-navigation-dropdown"), Qe(e, "aria-label", "网站导航");
  const u = window.matchMedia("(max-width: 767px)");
  let i = !1, l = !1, h = !1, c = !1, p = null, d = n[0];
  const f = () => t.classList.contains("on-open-nav") || o.classList.contains("active") || n.some((q) => q.classList.contains("active")), x = () => {
    const q = d != null && d.isConnected && wt(d) ? d : n.find(wt);
    q == null || q.focus({ preventScroll: !0 });
  }, b = () => {
    const q = f(), O = !u.matches && t.classList.contains("show-menu") && !q;
    n.forEach((g) => {
      Qe(g, "type", "button"), Qe(g, "aria-controls", e.id), Qe(g, "aria-expanded", String(q)), Qe(g, "aria-label", q ? "关闭导航菜单" : "打开导航菜单"), Qe(g, "tabindex", O ? "-1" : "0");
    }), !q && i && !c && (h || e.contains(document.activeElement)) && x(), e.inert = !q, Qe(e, "aria-hidden", String(!q)), r && (r.inert = !O, Qe(r, "aria-hidden", String(!O))), q && !i && l && (p = window.requestAnimationFrame(() => {
      var g;
      p = null, f() && t.isConnected && ((g = Array.from(e.querySelectorAll(po)).find(wt)) == null || g.focus({ preventScroll: !0 }));
    })), q || (h = !1, i && (c = !1)), i = q;
  }, B = (q) => {
    var g, M, F, S;
    const O = (M = (g = q.target).closest) == null ? void 0 : M.call(g, ".header-menu-toggle");
    if (O && t.contains(O))
      d = O, f() || (l = q.detail === 0, c = !1);
    else if (f()) {
      const N = (S = (F = q.target).closest) == null ? void 0 : S.call(F, "a[href]");
      c = !!(N && /^https?:$/.test(N.protocol));
    }
  }, C = (q) => {
    if (!f()) return;
    if (q.key === "Escape") {
      q.preventDefault(), q.stopPropagation(), h = !0, c = !1, (d != null && d.isConnected ? d : n[0]).click();
      return;
    }
    if (q.key !== "Tab" || !u.matches) return;
    const O = [...n, ...e.querySelectorAll(po)].filter(wt);
    if (!O.length) return;
    const g = O.indexOf(document.activeElement);
    (g < 0 || q.shiftKey && g === 0 || !q.shiftKey && g === O.length - 1) && (q.preventDefault(), O[q.shiftKey ? O.length - 1 : 0].focus({ preventScroll: !0 }));
  }, L = new MutationObserver(b);
  L.observe(t, { attributes: !0, attributeFilter: ["class"], childList: !0, subtree: !0 }), t.addEventListener("click", B, !0), document.addEventListener("keydown", C, !0), u.addEventListener("change", b);
  const J = { header: t, sync: b, destroy() {
    L.disconnect(), t.removeEventListener("click", B, !0), document.removeEventListener("keydown", C, !0), u.removeEventListener("change", b), p !== null && window.cancelAnimationFrame(p), We === J && (We = null);
  } };
  return We = J, b(), J.destroy;
}
function _r(t) {
  const e = t.querySelector(".career-hero-description .txt"), o = t.querySelector(".career-hero-button"), r = o == null ? void 0 : o.querySelector(".btn"), n = t.querySelector("#career-history");
  if (!e || !r || !n) return () => {
  };
  const u = e.textContent, i = window.matchMedia("(prefers-reduced-motion: reduce)");
  let l = !1, h, c, p, d = 0, f = 0;
  const x = async (C = !1) => {
    var q, O, g, M;
    const L = ++f;
    if ((q = h == null ? void 0 : h.animation) == null || q.kill(), e.textContent = u, e.removeAttribute("style"), i.matches) return;
    const J = new $o({ el: e, isDisableRevert: !0, paused: !0 });
    if (h = J, await Promise.resolve(), l || L !== f) {
      (O = J.animation) == null || O.kill();
      return;
    }
    C ? (g = J.animation) == null || g.delay(0.1).play() : (M = J.animation) == null || M.progress(1).pause();
  }, b = (C) => {
    if (C.button !== 0 || C.metaKey || C.ctrlKey || C.shiftKey || C.altKey) return;
    C.preventDefault();
    const L = () => n.focus({ preventScroll: !0 });
    Ke.lenis ? Ke.scrollTo(n, { immediate: i.matches, onComplete: L }) : (n.scrollIntoView({ behavior: i.matches ? "instant" : "smooth", block: "start" }), L());
  }, B = () => {
    var C;
    (C = c == null ? void 0 : c.animation) == null || C.progress(1).kill(), x();
  };
  return o.addEventListener("click", b), i.addEventListener("change", B), document.fonts.ready.then(async () => {
    l || !t.isConnected || (await x(!0), !(l || !t.isConnected) && (i.matches || (c = new Xo({ el: r, from: { y: 10 * parseFloat(getComputedStyle(document.documentElement).fontSize) }, paused: !0 }), c.animation.delay(0.2).play()), t.classList.add("career-content-ready"), d = e.getBoundingClientRect().width, p = new ResizeObserver(() => {
      const C = e.getBoundingClientRect().width;
      Math.abs(C - d) < 0.5 || (d = C, x());
    }), p.observe(e)));
  }), () => {
    var C, L;
    l = !0, f++, p == null || p.disconnect(), (C = h == null ? void 0 : h.animation) == null || C.kill(), (L = c == null ? void 0 : c.animation) == null || L.kill(), o.removeEventListener("click", b), i.removeEventListener("change", B);
  };
}
const Lo = (t, e = 0, o = 1) => Math.min(o, Math.max(e, t)), _t = (t) => {
  const e = Lo(t);
  return e * e * (3 - 2 * e);
};
function Nr(t) {
  const e = t.querySelector(".career-timeline"), o = e == null ? void 0 : e.querySelector(".career-timeline-tube");
  if (!o) return () => {
  };
  const r = [...e.querySelectorAll(".career-timeline-entry")], n = matchMedia("(prefers-reduced-motion: reduce)"), u = matchMedia("(pointer: coarse)");
  let i, l = [], h = 0, c = 0, p = !1, d = 0, f = !1, x = !1, b = 0.5, B = 0.58, C = 0, L = 0;
  const J = (j) => {
    let Y = 0, ne = 1;
    for (let V = 0; V < 18; V++) {
      const U = (Y + ne) / 2;
      Jt(U, h, c).y < j ? Y = U : ne = U;
    }
    return (Y + ne) / 2;
  }, q = (j) => {
    if (d = 0, f || !p || document.hidden) return;
    const Y = o.getBoundingClientRect(), ne = innerHeight, V = _t(-e.getBoundingClientRect().top / (ne * 0.35)), U = x && !u.matches ? Lo(B, 0.16, 0.9) * ne : ne * 0.61, a = J(U - Y.top), de = Math.min(j - L || 16.7, 80);
    L = j, C = n.matches ? a : C + (a - C) * (1 - Math.exp(-de / 125)), i == null || i.setProgress(n.matches ? 1 : C, b, B), e.style.setProperty("--timeline-progress", C.toFixed(4)), r.forEach((G, Se) => {
      const ie = l[Se];
      if (!ie) return;
      const we = Y.top + ie.y, X = _t((C - ie.t + 0.075) / 0.12), le = n.matches ? 0 : _t((ne * 0.31 - we) / (ne * 0.4)) * V, ee = G.matches(":hover, :focus-within"), Q = ee || n.matches ? 1 : (0.74 + 0.26 * X) * (1 - le);
      G.style.setProperty("--node-opacity", Q.toFixed(3)), G.style.setProperty("--node-blur", `${ee ? 0 : (le * 8).toFixed(2)}px`), G.style.setProperty("--node-scale", ee ? 1 : (1 - le * 0.16).toFixed(3)), G.style.setProperty("--node-recede", `${ee ? 0 : (-le * 44).toFixed(2)}px`), G.style.setProperty("--node-light", X.toFixed(3)), G.classList.toggle("is-reached", X > 0.5);
    }), Math.abs(C - a) > 1e-4 && O();
  };
  function O() {
    !d && !f && p && !document.hidden && (d = requestAnimationFrame(q));
  }
  const g = () => {
    h = o.clientWidth, c = o.clientHeight;
    const j = h < 992;
    l = r.map((Y) => {
      const ne = Number(Y.dataset.progress), V = Jt(ne, h, c);
      Y.style.setProperty("--node-x", `${V.x}px`), Y.style.setProperty("--node-y", `${V.y}px`);
      const U = !j && Y.dataset.side === "left", a = U ? V.x - h * 0.045 : h * 0.965 - V.x, de = j ? 23 : ne > 0.64 && !U ? h * 0.125 : h * 0.02;
      return Y.style.setProperty("--node-gap", `${de}px`), Y.style.setProperty("--node-width", `${Math.min(j ? h * 0.76 : h * 0.275, a - de)}px`), { ...V, t: ne };
    }), i == null || i.resize(), O();
  }, M = (j) => {
    j.pointerType !== "touch" && (x = !0, b = j.clientX / innerWidth, B = j.clientY / innerHeight, O());
  }, F = () => {
    x = !1, O();
  }, S = () => {
    x = !1, O();
  }, N = () => O(), ye = () => {
    document.hidden ? (cancelAnimationFrame(d), d = 0) : O();
  }, pe = new IntersectionObserver(([j]) => {
    p = j.isIntersecting, p ? (L = 0, O()) : (cancelAnimationFrame(d), d = 0);
  }, { rootMargin: "100px" }), Pe = new ResizeObserver(g);
  return pe.observe(e), Pe.observe(e), document.addEventListener("scroll", S, { passive: !0, capture: !0 }), window.addEventListener("resize", g, { passive: !0 }), e.addEventListener("pointermove", M, { passive: !0 }), e.addEventListener("pointerleave", F), e.addEventListener("focusin", N), e.addEventListener("focusout", N), document.addEventListener("visibilitychange", ye), n.addEventListener("change", g), g(), e.classList.add("timeline-ready"), import("./CareerTimelineTube-C6FRGCNZ.js").then(({ createCareerTimelineTube: j }) => {
    f || !o.isConnected || (i = j(o), g());
  }).catch((j) => console.warn("履历时间线光效未加载", j)), () => {
    f = !0, cancelAnimationFrame(d), pe.disconnect(), Pe.disconnect(), document.removeEventListener("scroll", S, !0), window.removeEventListener("resize", g), e.removeEventListener("pointermove", M), e.removeEventListener("pointerleave", F), e.removeEventListener("focusin", N), e.removeEventListener("focusout", N), document.removeEventListener("visibilitychange", ye), n.removeEventListener("change", g), i == null || i.dispose();
  };
}
let et;
function qo() {
  const t = document.querySelector(".home-hero-title"), e = document.querySelector(".home-hero-desc"), o = e == null ? void 0 : e.querySelector(".personal-hero-summary");
  if ((et == null ? void 0 : et.title) === t && (t != null && t.isConnected) || (et == null || et.dispose(), et = null, !t || !e || !o)) return;
  let r = !1, n, u, i = 0, l = 0;
  const h = () => {
    if (r || !o.isConnected) return;
    const f = [...o.querySelectorAll(".split-line")];
    if (!f.length) return;
    if (f.some((b) => parseFloat(getComputedStyle(b).getPropertyValue("--bg-progress")) < 99.99)) {
      n = window.setTimeout(h, 120);
      return;
    }
    o.textContent = o.getAttribute("aria-label");
    const x = Yo({ selector: o, type: "lines", isMask: !1 });
    x == null || x.elements.forEach((b) => {
      b.classList.add("split-line-p"), b.style.setProperty("--bg-progress", "100"), b.style.setProperty("--color-final", getComputedStyle(o).color);
    });
  }, c = () => {
    if (r || !t.isConnected) return;
    const f = t.getBoundingClientRect().width;
    f > 0 && Math.abs(f - l) >= 0.5 && (l = f, e.style.setProperty("--personal-hero-summary-width", `${f}px`));
    const x = o.getBoundingClientRect().width;
    x <= 0 || Math.abs(x - i) < 0.5 || (i = x, window.clearTimeout(n), n = window.setTimeout(h, 120));
  }, p = () => {
    u || (u = window.requestAnimationFrame(() => {
      u = void 0, c();
    }));
  }, d = typeof ResizeObserver == "function" ? new ResizeObserver(p) : null;
  d == null || d.observe(t), d == null || d.observe(e), d || window.addEventListener("resize", p, { passive: !0 }), c(), document.fonts.ready.then(c), et = { title: t, dispose() {
    r = !0, d == null || d.disconnect(), d || window.removeEventListener("resize", p), u && window.cancelAnimationFrame(u), window.clearTimeout(n);
  } };
}
function Kt() {
  if (window.matchMedia("(max-width: 767px)").matches) {
    const t = document.querySelector(".body-inner");
    if (t) return t;
  }
  return document.scrollingElement ?? document.documentElement;
}
const Ct = /* @__PURE__ */ new Map(), Po = "portfolioProjectScroll";
var So, Bo;
let Eo = ((So = performance.getEntriesByType("navigation")[0]) == null ? void 0 : So.type) === "back_forward" ? (Bo = window.history.state) == null ? void 0 : Bo[Po] : void 0;
document.addEventListener("click", (t) => {
  var r, n, u;
  if (t.button !== 0 || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey) return;
  const e = (n = (r = t.target).closest) == null ? void 0 : n.call(r, ".portfolio-project-tile[href]");
  if (!e || !e.pathname.startsWith("/projects/")) return;
  const o = ((u = Ke.lenis) == null ? void 0 : u.actualScroll) ?? Kt().scrollTop;
  window.history.replaceState({ ...window.history.state, [Po]: o }, "");
}, !0);
function zr(t) {
  const e = window.location.hash.slice(1), o = [...t.querySelectorAll(".portfolio-project-showcase")].find((u) => e && (u.id === e || u.getAttribute("aria-labelledby") === e)), r = Eo;
  Eo = void 0;
  const n = !e && Number.isFinite(r);
  !o && !n || requestAnimationFrame(() => {
    if (!t.isConnected || window.location.hash.slice(1) !== e) return;
    const { lenis: u } = Ke;
    if (n) {
      u ? (u.resize(), Ke.scrollTo(r, { immediate: !0, force: !0 })) : Kt().scrollTop = r;
      return;
    }
    if (!u) {
      o.scrollIntoView({ block: "start" });
      return;
    }
    const i = u.options.wrapper, l = i === window || i === document.documentElement, h = l ? document.scrollingElement : i, c = l ? 0 : h.getBoundingClientRect().top, p = parseFloat(getComputedStyle(o).scrollMarginBlockStart), d = h.scrollTop + o.getBoundingClientRect().top - c - p;
    u.resize(), Ke.scrollTo(d, { immediate: !0, force: !0 });
  });
}
function Or() {
  for (const [t, e] of Ct)
    t.isConnected || (e.disconnect(), Ct.delete(t));
  typeof IntersectionObserver != "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.querySelectorAll(".portfolio-project-showcase").forEach((t) => {
    if (Ct.has(t)) return;
    const e = new IntersectionObserver((o) => {
      const r = o.filter(({ isIntersecting: u }) => u), n = [...t.querySelectorAll("[data-project-reveal]")];
      r.sort((u, i) => n.indexOf(u.target) - n.indexOf(i.target)), r.forEach(({ target: u }, i) => {
        u.style.setProperty("--project-reveal-delay", `${i * 150}ms`), u.classList.replace("project-reveal-pending", "project-reveal-visible"), e.unobserve(u);
      });
    }, { rootMargin: "0px 0px -15% 0px" });
    t.querySelectorAll("[data-project-reveal]").forEach((o) => {
      o.classList.add("project-reveal-pending"), e.observe(o);
    }), Ct.set(t, e);
  });
}
let Nt;
function ko() {
  if (Nt) return Nt.syncProjectGallery();
  document.querySelector("[data-project-gallery]:not([data-project-atlas-wall])") && import("./ProjectGallery-CbuqQmLu.js").then((t) => {
    Nt = t, t.syncProjectGallery();
  });
}
const Vt = "Zhu Yan's Visual Works", Io = "/runtime/media/zhu-yan-visual-works-logo.svg", _o = "/runtime/media/china-loader-map.png", Wr = [[409.4, 199, "Shanghai"], [399.4, 195.2, "Suzhou"], [387.3, 181.3, "Nanjing"]], Hr = [[[377.375, 140.6], [202.665, 134.85], [181.705, 116.56], [356.415, 219.53], [380.375, 114.99]], [[184.195, 212.21], [362.405, 173.53], [231.615, 94.08], [280.535, 113.42], [189.685, 185.03]], [[318.475, 158.9], [441.275, 97.74], [207.155, 101.92], [401.335, 74.22]], [[266.565, 217.44], [397.845, 44.95], [387.855, 237.3], [372.385, 88.33]], [[270.055, 175.1], [225.625, 128.06], [338.445, 261.87], [160.235, 143.74]], [[364.895, 247.23], [149.255, 189.21], [255.575, 150.01], [273.545, 244.62]]], go = (t, { office: e = !1 } = {}) => {
  const o = "http://www.w3.org/2000/svg", r = document.createElementNS(o, "svg");
  return r.setAttribute("width", "100%"), r.setAttribute("viewBox", "0 0 606 311"), r.setAttribute("fill", "none"), r.setAttribute("aria-hidden", "true"), r.classList.add("svg"), t.forEach(([n, u, i]) => {
    const l = document.createElementNS(o, "circle");
    l.setAttribute("cx", String(n)), l.setAttribute("cy", String(u)), l.setAttribute("r", e ? "4.57278" : "5"), l.setAttribute("fill", e ? "#0016CB" : "#111111"), e || l.setAttribute("fill-opacity", "0.16"), i && (l.dataset.location = i), r.append(l);
  }), r;
}, Ur = (t) => {
  const e = t == null ? void 0 : t.querySelector(".footer-main-map"), o = e == null ? void 0 : e.querySelector(".contact-hero-map-img"), r = o == null ? void 0 : o.querySelector("img:not(.personal-footer-map-density-layer)");
  if (!e || !o || !r) return;
  e.classList.add("personal-footer-china-map"), e.dataset.mapRegion = "china", e.setAttribute("aria-label", "中国点阵地图，标注上海、苏州与南京"), o.querySelectorAll(".personal-footer-map-density-layer").forEach((l) => l.remove()), r.removeAttribute("srcset"), r.removeAttribute("sizes"), r.setAttribute("src", _o), r.setAttribute("alt", "中国点阵地图，标注上海、苏州与南京"), r.classList.add("personal-footer-map-base");
  const n = r.cloneNode(!1);
  n.removeAttribute("loading"), n.setAttribute("alt", ""), n.setAttribute("aria-hidden", "true"), n.classList.remove("personal-footer-map-base"), n.classList.add("personal-footer-map-density-layer"), o.append(n);
  const u = e.querySelector(".contact-hero-map-dot.office");
  u == null || u.replaceChildren(go(Wr, { office: !0 })), e.querySelectorAll(".contact-hero-map-dot.world-wide").forEach((l, h) => {
    l.replaceChildren(go(Hr[h] || []));
  });
}, _ = (t, e, { chinese: o = !1 } = {}) => {
  if (!t) return;
  const r = t.querySelectorAll(".txt");
  r.length ? r.forEach((n) => {
    n.textContent = e, n.dataset.originalText = e, n.style.width = "", n.classList.toggle("personal-font-misans", o);
  }) : (t.textContent = e, t.classList.toggle("personal-font-misans", o)), t.setAttribute("aria-label", e);
}, mt = (t, e, o) => {
  if (!t) return null;
  let r = t;
  if (t.tagName !== "A") {
    for (r = document.createElement("a"), [...t.attributes].forEach(({ name: n, value: u }) => {
      ["role", "aria-disabled", "tabindex"].includes(n) || r.setAttribute(n, u);
    }); t.firstChild; ) r.appendChild(t.firstChild);
    t.replaceWith(r);
  }
  return r.setAttribute("href", e), r.setAttribute("aria-label", o), r.removeAttribute("role"), r.removeAttribute("aria-disabled"), r.removeAttribute("tabindex"), r.classList.remove("personal-static-route"), r;
}, Gr = () => {
  document.querySelectorAll(".personal-copy-review-outline, .personal-review-outline").forEach((t) => {
    t.classList.remove("personal-copy-review-outline", "personal-review-outline");
  });
}, jr = () => {
  document.documentElement.lang = "zh-CN", document.body.classList.add("personal-language-zh");
}, vo = (t) => {
  if (!t || t.querySelector(":scope > .personal-brand-wordmark"))
    return;
  const e = document.createElement("span");
  e.className = "personal-brand-wordmark", e.textContent = Vt, e.setAttribute("aria-hidden", "true"), t.append(e);
}, No = () => {
  document.querySelectorAll(".header-logo").forEach((t) => {
    vo(t), t.setAttribute("aria-label", Vt);
  }), document.querySelectorAll(".loader-logo-ic").forEach(vo), document.querySelectorAll(".footer-logo-placeholder img, #source-image-footer").forEach((t) => {
    t.removeAttribute("srcset"), t.removeAttribute("sizes"), t.setAttribute("src", Io), t.setAttribute("alt", Vt), t.id === "source-image-footer" && t.setAttribute("loading", "eager");
  });
};
let yo = !1;
const zt = (t) => {
  var u;
  const e = (u = t == null ? void 0 : t.closest) == null ? void 0 : u.call(t, '[data-cursor="link"]'), o = !!(e && (e.matches('a[href^="mailto:"]') || e.querySelector('a[href^="mailto:"]'))), r = o ? ["EMAIL", "ME"] : ["VIEW", "MY WORK"], n = r.join(" ");
  document.querySelectorAll(".cursor-hover-txt").forEach((i) => {
    i.dataset.originalText !== n && (i.replaceChildren(document.createTextNode(r[0]), document.createElement("br"), document.createTextNode(r[1])), i.dataset.originalText = n, i.setAttribute("aria-label", o ? "发送邮件" : n));
  });
}, Vr = () => {
  zt(document.querySelector('[data-cursor="link"]:hover')), !yo && (document.addEventListener("pointerover", (t) => {
    zt(t.target);
  }, { passive: !0 }), document.addEventListener("pointerout", (t) => {
    zt(t.relatedTarget);
  }, { passive: !0 }), yo = !0);
}, xo = () => {
  const t = document.querySelector(".personal-capability-title-zh"), e = document.querySelector(".personal-capability-description-zh"), o = document.querySelector(".home-testi-title .heading");
  if (!t || !e || !o) return;
  const r = window.getComputedStyle(t), n = window.getComputedStyle(e), u = window.getComputedStyle(o), i = document.documentElement.style;
  i.setProperty("--personal-peer-title-size", r.fontSize), i.setProperty("--personal-peer-title-line-height", r.lineHeight), i.setProperty("--personal-peer-description-size", n.fontSize), i.setProperty("--personal-peer-description-line-height", n.lineHeight), i.setProperty("--personal-upstream-main-title-size", u.fontSize), i.setProperty("--personal-upstream-main-title-line-height", u.lineHeight);
}, Xr = () => {
  if (xo(), window.__personalPeerTypographyResizeHandler) return;
  let t = null;
  const e = () => {
    t && window.cancelAnimationFrame(t), t = window.requestAnimationFrame(() => {
      t = null, xo();
    });
  };
  window.addEventListener("resize", e, { passive: !0 }), window.__personalPeerTypographyResizeHandler = e;
}, $r = (t) => {
  document.querySelectorAll(t).forEach((e) => {
    (e.closest(".header-link-wrap") || e).remove();
  });
}, bo = (t, e) => {
  const o = document.querySelector(t), r = document.querySelector(e), n = (o == null ? void 0 : o.closest(".header-link-wrap")) || o, u = (r == null ? void 0 : r.closest(".header-link-wrap")) || r;
  n && u && n.parentElement === u.parentElement && u.parentElement.insertBefore(n, u);
}, Yr = () => {
  const t = document.querySelector('.related-news-link[href*="carboncare.org"]');
  if (!t) return;
  const e = t.nextElementSibling;
  (e == null ? void 0 : e.textContent.trim()) === "|" && e.remove(), t.remove();
}, Kr = () => {
  const t = document.querySelector('.related-news-link[href*="wisegrid.net"], .personal-date-utility');
  t && (t.removeAttribute("href"), t.removeAttribute("target"), t.removeAttribute("rel"), t.classList.add("personal-date-utility"), t.setAttribute("role", "text"), _(t, "AUGUST 2026"));
}, Zr = () => {
  const t = "LOOKING FOR A ROLE THAT'S A BETTER FIT";
  document.querySelectorAll(".header-linkedin-item").forEach((e) => {
    e.removeAttribute("href"), e.removeAttribute("target"), e.removeAttribute("rel"), e.classList.add("personal-status-utility"), e.setAttribute("role", "text"), _(e, t);
  });
}, Jr = () => {
  const t = document.querySelector(".header-dropdown-bot-label");
  _(t, "My Email Address");
  const e = document.querySelector(".header-dropdown-bot-link");
  e && (e.setAttribute("href", "mailto:www.zhuyan321@qq.com"), _(e, "www.zhuyan321@qq.com"));
}, Qr = () => {
  var l, h;
  const t = document.querySelector(".home-intro");
  if (!t) return;
  const e = t.closest(".home-intro-wrap"), o = e == null ? void 0 : e.querySelector(":scope > .personal-intro-feather");
  o && ((l = o.__personalIntroBoundaryObserver) == null || l.disconnect(), o.remove()), e == null || e.style.removeProperty("--personal-intro-overlap-height");
  const r = t.querySelector(".home-intro-thumb img");
  if (r) {
    const c = "/runtime/media/portfolio-hmi-cockpit-unbranded-v2.png", p = () => {
      r.src = c;
    };
    r.addEventListener("error", p, { once: !0 }), r.complete && !r.naturalWidth && p(), r.removeAttribute("srcset"), r.removeAttribute("sizes"), r.setAttribute("width", "3200"), r.setAttribute("height", "1811"), r.loading = "lazy", r.decoding = "async", r.alt = "智能座舱 HMI 设计系统与驾驶舱体验", (h = r.closest(".home-intro-thumb")) == null || h.classList.add("personal-hmi-cockpit-thumb");
  }
  const n = t.querySelector(".home-intro-title .heading");
  if (n) {
    const c = document.createElement("span");
    c.className = "cl-note personal-font-misans", c.textContent = "构建设计系统。", n.replaceChildren(c, document.createElement("br"), document.createTextNode("塑造"), document.createElement("br"), document.createTextNode("用户体验。")), n.classList.add("personal-font-misans", "personal-intro-title-zh"), n.setAttribute("aria-label", "构建设计系统。塑造用户体验。");
  }
  _(t.querySelector(".home-intro-desc"), "聚焦智能座舱与数字仪表，以下三项数据概括我的专业积累。", { chinese: !0 });
  const u = t.querySelector(".home-intro-btn");
  u && (u.setAttribute("href", "/insights"), _(u, "项目经历", { chinese: !0 })), _(t.querySelector(".home-intro-label"), "从复杂系统中，提炼清晰体验", { chinese: !0 });
  const i = [{ value: "9", suffix: "+", label: "年视觉与产品设计经验" }, { value: "10", suffix: "+", label: "参与的智能座舱与智能终端项目" }, { value: "5", suffix: "+", label: "个 HMI 项目组件库独立搭建" }];
  t.querySelectorAll(".home-intro-stats-item").forEach((c, p) => {
    const d = i[p];
    if (!d) return;
    const f = c.querySelector(".home-intro-stats-item-val .heading");
    if (f) {
      const x = document.createElement("span");
      x.setAttribute("data-count", ""), x.textContent = d.value, f.replaceChildren(x, document.createTextNode(d.suffix)), f.setAttribute("aria-label", `${d.value}${d.suffix}`);
    }
    _(c.querySelector(".home-intro-stats-item-desc"), d.label, { chinese: !0 });
  });
}, en = () => {
  const t = document.querySelector(".home-testi");
  if (!t) return;
  t.classList.add("personal-selected-projects");
  const e = t.querySelector(".home-testi-title .heading");
  if (e) {
    const u = document.createElement("span");
    u.className = "cl-note personal-font-misans", u.textContent = "规模化落地", e.replaceChildren(document.createTextNode("精选项目"), document.createElement("br"), document.createTextNode("智能座舱系统"), document.createElement("br"), u), e.classList.add("personal-font-misans", "personal-projects-title"), e.setAttribute("aria-label", "精选项目，智能座舱系统，规模化落地");
  }
  _(t.querySelector(".home-testi-desc"), "四个代表项目，覆盖系统搭建、多车型交付、从零到一落地与座舱仪表设计。", { chinese: !0 });
  const o = [{ number: "01", category: "系统搭建", icon: "/runtime/media/portfolio-projects/system-foundations-v1.png", iconAlt: "模块组件与规范组成的设计系统点阵图标", name: "岚图", role: "牵头设计系统从 0 到 1", label: "组件库与规范 · 500+ 图标", description: "建立变量、组件、样式与资源库，为后续版本迭代提供统一基础。" }, { number: "02", category: "规模交付", icon: "/runtime/media/portfolio-projects/multi-model-delivery-v1.png", iconAlt: "共享平台连接多车型的协同交付点阵图标", name: "多车型智能座舱", role: "负责设计统筹与质量交付", label: "5 个车型 · 2,000+ 界面", description: "协调约 5 人团队完成深浅色界面、车型适配与量产维护。" }, { number: "03", category: "产品落地", icon: "/runtime/media/portfolio-projects/product-launch-v1.png", iconAlt: "连接提案与上线节点的产品落地点阵图标", name: "广汽丰田", role: "负责视觉方向与系统框架", label: "核心系统应用全覆盖", description: "推进设置、多媒体、互联、智能体、语音与桌面等核心体验从提案走向上线。" }, { number: "04", category: "跨屏体验", icon: "/runtime/media/portfolio-projects/cockpit-cluster-v1.png", iconAlt: "中控与数字仪表相互连接的跨屏体验点阵图标", name: "北汽中控与数字仪表", role: "负责组件库与仪表主设计", label: "中控与仪表 · 深浅色适配", description: "覆盖桌面、车辆设置、车机管家与智能语音，梳理中控与仪表的信息层级和视觉语言。" }], r = t.querySelector(".home-testi-list"), n = r == null ? void 0 : r.querySelector(".home-testi-item");
  if (r && n)
    for (; r.children.length < o.length; ) {
      const u = n.cloneNode(!0);
      u.removeAttribute("style"), u.querySelectorAll("[id]").forEach((i) => i.removeAttribute("id")), r.appendChild(u);
    }
  t.querySelectorAll(".home-testi-item").forEach((u, i) => {
    const l = o[i];
    if (!l) return;
    if (u.classList.add("personal-project-item"), u.setAttribute("data-hover-card", ""), !u.querySelector(".personal-project-decor")) {
      const d = document.createElement("div");
      d.className = "personal-project-decor", d.setAttribute("aria-hidden", "true");
      const f = document.createElement("div");
      f.className = "halftone hover-card", d.appendChild(f), u.appendChild(d);
    }
    const h = u.querySelector(".home-testi-item-thumb");
    if (h) {
      h.classList.add("personal-project-thumb");
      const d = h.querySelector("img");
      d && (d.src = l.icon, d.removeAttribute("srcset"), d.removeAttribute("sizes"), d.alt = l.iconAlt, d.removeAttribute("aria-hidden"));
      let f = h.querySelector(".personal-project-index");
      f || (f = document.createElement("div"), f.className = "personal-project-index personal-font-misans", f.setAttribute("aria-hidden", "true"), h.appendChild(f));
      const x = document.createElement("span");
      x.className = "personal-project-index-number", x.textContent = l.number;
      const b = document.createElement("span");
      b.className = "personal-project-index-label", b.textContent = l.category, f.replaceChildren(b, x);
    }
    _(u.querySelector(".home-testi-item-name"), l.name, { chinese: !0 }), _(u.querySelector(".home-testi-item-pos"), l.role, { chinese: !0 }), u.querySelectorAll(".home-testi-item-company .txt").forEach((d, f) => {
      d.textContent = f === 0 ? l.label : "", d.dataset.originalText = d.textContent, d.classList.add("personal-font-misans");
    });
    const p = u.querySelector(".home-testi-item-content .txt");
    if (p) {
      const d = document.createElement("p");
      d.textContent = l.description, p.replaceChildren(d), p.classList.add("personal-font-misans"), p.setAttribute("aria-label", l.description);
    }
  }), t.dataset.personalProjectHover || (t.dataset.personalProjectHover = "true", t.addEventListener("mousemove", (u) => {
    const i = u.target.closest(".personal-project-item");
    if (!i) return;
    const l = i.getBoundingClientRect(), h = i.querySelector(".halftone");
    h.style.setProperty("--x", `${(u.clientX - l.left) / l.width * 100}%`), h.style.setProperty("--y", `${(u.clientY - l.top) / l.height * 100}%`);
  }), t.addEventListener("mouseover", (u) => {
    const i = u.target.closest(".personal-project-item");
    i && !i.contains(u.relatedTarget) && i.querySelector(".halftone").style.setProperty("--size", "20%");
  }), t.addEventListener("mouseout", (u) => {
    const i = u.target.closest(".personal-project-item");
    i && !i.contains(u.relatedTarget) && i.querySelector(".halftone").style.setProperty("--size", "0%");
  }));
}, tn = () => {
  const t = document.querySelector(".home-service-label");
  if (!t) return;
  let e = t.querySelector(".personal-service-label-text");
  e || (e = document.createElement("div"), e.className = "personal-service-label-text", t.replaceChildren(e)), e.textContent = "HOW I WORK", t.setAttribute("aria-label", "HOW I WORK");
}, on = () => {
  const t = document.querySelector(".home-service-main");
  if (!t) return;
  const e = t.querySelector(".home-service-text-wrap .home-service-title .heading");
  if (e) {
    const c = document.createElement("span");
    c.className = "cl-note", c.textContent = "连接视觉方向、设计系统、原型验证与团队交付。", e.replaceChildren(document.createTextNode("以系统化方法，"), c), e.classList.add("personal-font-misans", "personal-service-title-zh"), e.setAttribute("aria-label", "以系统化方法，连接视觉方向、设计系统、原型验证与团队交付。");
  }
  const o = t.querySelector(".home-service-text-wrap .home-service-sub .txt");
  o && (o.replaceChildren(document.createTextNode("从需求梳理到视觉方向，我先建立清晰的体验原则与产品语言。"), document.createElement("br"), document.createElement("br"), document.createTextNode("再以设计系统、AI 辅助、网页原型与三维工作流完成验证，并协同团队推进交付。")), o.classList.add("personal-font-misans", "personal-service-summary-zh"), o.setAttribute("aria-label", "从需求梳理到视觉方向，我先建立清晰的体验原则与产品语言。再以设计系统、AI 辅助、网页原型与三维工作流完成验证，并协同团队推进交付。"));
  const r = [{ title: ["复杂体验", "系统思维"], description: "梳理目标、场景与约束，明确问题边界。", icon: "/runtime/media/portfolio-capabilities/system-thinking-v2.png", iconAlt: "表达系统化思维的连接节点图标" }, { title: ["视觉语言", "与方向"], description: "定义层级、节奏与风格，统一视觉判断。", icon: "/runtime/media/portfolio-capabilities/visual-direction-v2.png", iconAlt: "表达视觉方向的眼睛图标" }, { title: ["可扩展", "设计系统"], description: "明确复用边界与变化规则，支持后续扩展。", icon: "/runtime/media/portfolio-capabilities/design-systems-v2.png", iconAlt: "表达设计系统的模块化网格图标" }, { title: ["AI辅助", "设计"], description: "快速探索和比较方案，把精力留给关键判断。", icon: "/runtime/media/portfolio-capabilities/ai-assisted-creation-v2.png", iconAlt: "表达人工智能辅助创作的闪光图标" }, { title: ["交互原型", "与验证"], description: "用网页与三维原型，提前验证交互和状态。", icon: "/runtime/media/portfolio-capabilities/rapid-prototyping-v2.png", iconAlt: "表达快速原型的界面窗口图标" }, { title: ["团队协作", "与交付"], description: "对齐产品、研发与客户，推动关键决策落地。", icon: "/runtime/media/portfolio-capabilities/team-delivery-v2.png", iconAlt: "表达团队协作与项目交付的连接图标" }], n = (c) => {
    c == null || c.querySelectorAll(".home-service-item").forEach((p, d) => {
      const f = r[d % r.length];
      if (!f) return;
      const x = p.querySelector(".home-service-item-title h3");
      x && (x.replaceChildren(document.createTextNode(f.title[0]), document.createElement("br"), document.createTextNode(f.title[1])), x.classList.add("personal-font-misans", "personal-capability-title-zh"), x.setAttribute("aria-label", f.title.join(" ")));
      const b = p.querySelector(".home-service-item-desc .txt");
      b && (b.textContent = f.description, b.classList.add("personal-font-misans", "personal-capability-description-zh"), b.classList.toggle("personal-capability-balanced-description", d % r.length === 3 || d % r.length === 5));
      const B = p.querySelector(".home-service-item-ic img");
      B && (B.src = f.icon, B.removeAttribute("srcset"), B.removeAttribute("sizes"), B.alt = f.iconAlt);
    });
  };
  n(t);
  const u = document.querySelector(".home-service-mb-second-screen"), i = u == null ? void 0 : u.querySelector(".home-service-mb-title .heading");
  if (i) {
    const c = document.createElement("span");
    c.className = "cl-note", c.textContent = "连接视觉方向、设计系统、原型验证与团队交付。", i.replaceChildren(document.createTextNode("以系统化方法，"), c), i.classList.add("personal-font-misans", "personal-service-title-zh"), i.setAttribute("aria-label", "以系统化方法，连接视觉方向、设计系统、原型验证与团队交付。");
  }
  const l = u == null ? void 0 : u.querySelector(".home-service-mb-desc .txt");
  l && (l.replaceChildren(document.createTextNode("从需求梳理到视觉方向，我先建立清晰的体验原则与产品语言。"), document.createElement("br"), document.createElement("br"), document.createTextNode("再以设计系统、AI 辅助、网页原型与三维工作流完成验证，并协同团队推进交付。")), l.classList.add("personal-font-misans", "personal-service-summary-zh")), n(u), Xr();
  const h = t.querySelector(".home-service-btn");
  h && (h.setAttribute("href", "/insights"), _(h, "VIEW PROJECTS"));
}, rn = () => {
  const t = document.querySelector(".home-service-sub-content"), e = document.querySelectorAll(".home-service-mb-second-screen .home-service-mb-text-wrap"), o = e[1] || e[0] || null;
  if (!t && !o) return;
  const r = [{ title: ["统一体验", "清晰表达"], description: "让页面、主题与状态保持一致，帮助用户更快理解并完成操作。", icon: "/runtime/media/portfolio-product-values/coherent-product-language-v2.png", iconAlt: "表达统一产品视觉语言的信息框图标" }, { title: ["规模复用", "高效协作"], description: "减少重复设计与适配成本，让多项目协作更高效。", icon: "/runtime/media/portfolio-product-values/scalable-across-programs-v2.png", iconAlt: "表达跨项目规模扩展的共享模块图标" }, { title: ["稳定交付", "持续演进"], description: "降低返工与质量波动，为后续版本保留演进空间。", icon: "/runtime/media/portfolio-product-values/proposal-to-production-v2.png", iconAlt: "表达设计提案走向量产交付的文档图标" }], n = (h, c) => {
    if (!h) return;
    const p = document.createElement("span");
    p.className = "cl-note", p.textContent = "让设计", c ? h.replaceChildren(p, document.createElement("br"), document.createTextNode("成为产品"), document.createElement("br"), document.createTextNode("持续进化的"), document.createElement("br"), document.createTextNode("驱动力。")) : h.replaceChildren(p, document.createTextNode("成为产品持续进化的驱动力。")), h.classList.add("personal-font-misans", "personal-downstream-main-title-zh"), h.setAttribute("aria-label", "让设计成为产品持续进化的驱动力。");
  }, u = (h, c) => {
    h == null || h.querySelectorAll(".home-service-sub-item").forEach((p, d) => {
      const f = r[d];
      if (!f) return;
      const x = p.querySelector(".home-service-sub-title .heading");
      if (x) {
        if (c) {
          const C = [];
          f.title.forEach((L, J) => {
            J && C.push(document.createElement("br")), C.push(document.createTextNode(L));
          }), x.replaceChildren(...C);
        } else
          x.textContent = f.title.join(" ");
        x.classList.add("personal-font-misans", "personal-downstream-card-title-zh"), x.setAttribute("aria-label", f.title.join(" "));
      }
      const b = p.querySelector(".home-service-sub-desc .txt");
      b && (b.textContent = f.description, b.classList.add("personal-font-misans", "personal-downstream-card-description-zh"));
      const B = p.querySelector(".home-service-sub-ic img");
      B && (B.src = f.icon, B.removeAttribute("srcset"), B.removeAttribute("sizes"), B.alt = f.iconAlt);
    });
  };
  n(t == null ? void 0 : t.querySelector(".home-service-title.sub .heading"), !0);
  const i = t == null ? void 0 : t.querySelector(".home-service-desc.sub .txt");
  i && (i.textContent = "设计的价值，不止在完成界面，更在于降低理解、协作与迭代成本。", i.classList.add("personal-font-misans", "personal-downstream-overview-zh")), u(t, !0), n(o == null ? void 0 : o.querySelector(".home-service-mb-title .heading"), !1);
  const l = o == null ? void 0 : o.querySelector(".home-service-mb-desc .txt");
  l && (l.textContent = "设计的价值，不止在完成界面，更在于降低理解、协作与迭代成本。", l.classList.add("personal-font-misans", "personal-downstream-overview-zh")), u(o, !1);
}, nn = () => {
  const t = document.querySelector(".home-why");
  if (!t) return;
  const e = t.querySelector(".home-why-label");
  e && _(e, "我能带来什么", { chinese: !0 });
  const o = t.querySelector(".home-why-title .heading");
  if (o) {
    const u = ["复杂产品交付中", "我能承担的关键职责。"].map((i) => {
      const l = document.createElement("span");
      return l.className = "personal-display-title-line", l.textContent = i, l;
    });
    o.replaceChildren(...u), o.classList.add("personal-font-misans", "personal-downstream-main-title-zh"), o.setAttribute("aria-label", "复杂产品交付中，我能承担的关键职责。");
  }
  const r = [{ title: "设计系统建设维护", description: "负责组件库搭建、规范维护与版本更新，明确团队的复用范围。", icon: "/runtime/media/portfolio-what-i-bring/platform-foundations-v1.png", iconAlt: "表达设计系统建设维护的分层平台图标" }, { title: "多车型交付统筹", description: "协调车型差异与交付节点，跟进并行项目的设计进度。", icon: "/runtime/media/portfolio-what-i-bring/multi-model-delivery-v1.png", iconAlt: "表达多车型交付统筹的连接模块图标" }, { title: "从零到一设计参与", description: "从视觉提案到详细设计，持续参与方案确认与上线支持。", icon: "/runtime/media/portfolio-what-i-bring/zero-to-one-ownership-v1.png", iconAlt: "表达从零到一设计参与的路径图标" }, { title: "中控仪表跨屏设计", description: "负责中控与仪表的视觉衔接，梳理信息层级与关键状态。", icon: "/runtime/media/portfolio-what-i-bring/cockpit-cluster-depth-v1.png", iconAlt: "表达中控仪表跨屏设计的图标" }, { title: "量产质量闭环", description: "核对研发实现与设计方案，跟进偏差修正及验收问题。", icon: "/runtime/media/portfolio-what-i-bring/ai-enabled-execution-v1.png", iconAlt: "表达量产质量闭环的协作网络图标" }];
  t.querySelectorAll(".home-why-main-item").forEach((n, u) => {
    const i = r[u];
    if (!i) return;
    const l = n.querySelector(".home-why-main-item-title .heading");
    l && (l.textContent = i.title, l.classList.add("personal-font-misans", "personal-downstream-card-title-zh"), l.setAttribute("aria-label", i.title));
    const h = n.querySelector(".home-why-main-item-desc .txt");
    h && (h.textContent = i.description, h.classList.add("personal-font-misans", "personal-downstream-card-description-zh"));
    const c = n.querySelector(".home-why-main-item-ic img");
    c && (c.src = i.icon, c.removeAttribute("srcset"), c.removeAttribute("sizes"), c.alt = i.iconAlt);
  });
}, Ao = /* @__PURE__ */ new WeakSet(), un = (t, e, o) => {
  if (!o.length || Ao.has(t)) return;
  Ao.add(t);
  const r = () => {
    const u = Math.max(0, [...e].findIndex((i) => i.classList.contains("active")));
    e.forEach((i, l) => {
      i.setAttribute("aria-pressed", String(l === u));
    }), o.forEach((i, l) => {
      i.setAttribute("aria-hidden", String(l !== u)), i.querySelectorAll('[data-marquee="item"]').forEach((h, c) => {
        c > 0 && h.setAttribute("aria-hidden", "true");
      });
    });
  }, n = new MutationObserver(r);
  if (e.forEach((u) => n.observe(u, { attributes: !0, attributeFilter: ["class"] })), o.forEach((u) => n.observe(u, { childList: !0 })), t.closest('[data-barba-namespace="projects"]')) {
    const u = t.querySelector(".footer-info-active");
    u && u.classList.add("personal-footer-info-indicator"), e.forEach((i, l) => {
      i.addEventListener("click", () => {
        e.forEach((h, c) => h.classList.toggle("active", c === l)), o.forEach((h, c) => h.classList.toggle("active", c === l)), u && (u.style.transform = `translateX(${l * 100}%)`);
      });
    });
  }
  r();
}, sn = () => {
  const t = document.querySelector("footer.footer");
  if (!t) return;
  t.classList.add("personal-portfolio-footer"), _(t.querySelector(".footer-sub"), "一个设计师，贯穿产品全流程。", { chinese: !0 });
  const e = t.querySelector(".footer-socials"), o = e == null ? void 0 : e.querySelector(".footer-label");
  _(o, "邮箱", { chinese: !0 });
  const r = mt(t.querySelector(".footer-socials .footer-link"), "mailto:www.zhuyan321@qq.com", "发送邮件至 www.zhuyan321@qq.com");
  if (r == null || r.removeAttribute("target"), r == null || r.removeAttribute("rel"), r == null || r.classList.add("personal-footer-contact-link"), r == null || r.classList.remove("is-linkedin"), r == null || r.querySelectorAll(".personal-footer-contact-glyph").forEach((g) => g.remove()), r && !r.querySelector(":scope > .link")) {
    const g = t.querySelector(".footer-main-contact .footer-link .link, .footer-menu-list .footer-link .link");
    if (g) {
      const M = g.cloneNode(!0);
      M.querySelectorAll("[id]").forEach((F) => F.removeAttribute("id")), r.replaceChildren(M);
    }
  }
  if (_(r, "www.zhuyan321@qq.com"), r == null || r.querySelectorAll(".txt.fs-14-mb").forEach((g) => g.classList.remove("fs-14-mb")), r == null || r.setAttribute("aria-label", "发送邮件至 www.zhuyan321@qq.com"), e && !e.querySelector(".personal-footer-actions")) {
    const g = document.createElement("div");
    g.className = "personal-footer-actions personal-font-misans";
    const M = document.createElement("a");
    M.href = "mailto:www.zhuyan321@qq.com", M.textContent = "发送邮件 ↗";
    const F = document.createElement("button");
    F.type = "button", F.textContent = "复制邮箱";
    const S = document.createElement("span");
    S.className = "personal-footer-copy-feedback personal-font-misans", S.setAttribute("role", "status"), S.setAttribute("aria-live", "polite"), F.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("www.zhuyan321@qq.com"), S.textContent = "邮箱已复制";
      } catch {
        S.textContent = "未能复制，请选择上方邮箱复制";
      }
    }), g.append(M, F), e.append(g, S);
  }
  if (o && r && !e.querySelector(".personal-footer-phone")) {
    const g = o.parentElement.cloneNode(!1);
    g.classList.add("personal-footer-phone");
    const M = o.cloneNode(!0), F = r.cloneNode(!0), S = "18605175440";
    _(M, "联系电话", { chinese: !0 }), _(F, S), F.href = `tel:${S}`, F.setAttribute("aria-label", `拨打电话 ${S}`), g.append(M, F), g.removeAttribute("id"), g.querySelectorAll("[id]").forEach((N) => N.removeAttribute("id")), e.append(g);
  }
  _(t.querySelector(".footer-menu .footer-label"), "作品集", { chinese: !0 });
  const n = t.querySelector(".footer-menu-list");
  if (n)
    for (; n.querySelectorAll(":scope > .footer-link").length < 9; ) {
      const g = n.querySelector(".footer-link");
      if (!g) break;
      const M = g.cloneNode(!0);
      M.removeAttribute("id"), M.removeAttribute("aria-current"), M.classList.remove("w--current"), M.querySelectorAll("[id]").forEach((F) => F.removeAttribute("id")), n.append(M);
    }
  const u = t.querySelectorAll(".footer-menu-list > .footer-link"), i = [{ label: "首页", href: "/" }, { label: "项目经历", href: "/insights" }, { label: "工作履历", href: "/careers" }, { label: "视觉方向" }, { label: "设计系统" }, { label: "原型验证" }, { label: "AI辅助设计" }, { label: "三维视觉" }, { label: "邮件联系", href: "mailto:www.zhuyan321@qq.com" }];
  u.forEach((g, M) => {
    const F = i[M];
    if (!F) return;
    const S = F.href ? mt(g, F.href, F.label) : g;
    S && (F.href ? F.href.startsWith("/") && (S.removeAttribute("target"), S.removeAttribute("rel")) : (S.removeAttribute("href"), S.removeAttribute("target"), S.removeAttribute("rel"), S.setAttribute("role", "text"), S.setAttribute("aria-disabled", "true"), S.classList.add("personal-static-route")), S.classList.toggle("personal-footer-unused", !F.href), F.href || (S.setAttribute("aria-hidden", "true"), S.setAttribute("tabindex", "-1")), _(S, F.label, { chinese: !0 }));
  });
  const l = t.querySelector(".footer-content-payment");
  l && (l.classList.add("personal-footer-status"), _(l.querySelector(".footer-label"), "关于本站", { chinese: !0 }), _(l.querySelector(".footer-content-payment-desc"), "这里记录我的项目实践、设计思考与视觉探索。", { chinese: !0 }));
  const h = t.querySelectorAll(".footer-info-btn");
  _(h[0], "能力方向", { chinese: !0 }), _(h[1], "工作方式", { chinese: !0 });
  const c = t.querySelectorAll(".footer-info-text-inner");
  un(t, h, c);
  const p = [["智能座舱", "数字仪表", "视觉方向", "设计系统", "组件规范", "多车型适配", "交互原型", "三维视觉", "用户体验", "AI辅助设计", "设计管理", "量产交付"], ["需求梳理", "信息架构", "视觉提案", "方向对齐", "变量定义", "组件搭建", "原型验证", "多端适配", "研发协同", "质量验收", "上线支持", "持续迭代"]];
  c.forEach((g, M) => {
    g.querySelectorAll(".footer-info-text-item").forEach((F, S) => {
      var ye;
      const N = (ye = p[M]) == null ? void 0 : ye[S];
      N && _(F, N, { chinese: !0 });
    });
  });
  const d = t.querySelectorAll(".footer-main-address > .footer-content-item"), f = d[0];
  if (f) {
    _(f.querySelector(".footer-label"), "专业方向", { chinese: !0 }), _(f.querySelector(".w-richtext"), "资深 HMI 视觉设计师", { chinese: !0 });
    const g = mt(f.querySelector(".footer-link"), "/careers", "查看工作履历");
    g == null || g.removeAttribute("target"), g == null || g.removeAttribute("rel"), _(g, "查看工作履历", { chinese: !0 });
  }
  const x = d[1];
  if (x) {
    _(x.querySelector(".footer-label"), "欢迎交流", { chinese: !0 });
    const g = ["岗位职责", "项目目标", "合作范围", "交付计划"];
    x.querySelectorAll(".footer-main-address-item").forEach((M, F) => {
      const S = M.querySelector(".footer-link"), N = g[F];
      !S || !N || (S.removeAttribute("href"), S.removeAttribute("target"), S.removeAttribute("rel"), S.setAttribute("role", "text"), S.setAttribute("aria-disabled", "true"), S.classList.add("personal-static-route"), S.setAttribute("tabindex", "-1"), _(S, N, { chinese: !0 }));
    });
  }
  const b = t.querySelectorAll(".footer-main-contact > .footer-content-item"), B = b[0];
  if (B) {
    _(B.querySelector(".footer-label"), "邮箱", { chinese: !0 });
    const g = mt(B.querySelector(".footer-link"), "mailto:www.zhuyan321@qq.com", "发送邮件至 www.zhuyan321@qq.com");
    _(g, "www.zhuyan321@qq.com");
  }
  const C = b[1];
  if (C) {
    _(C.querySelector(".footer-label"), "求职状态", { chinese: !0 });
    const g = C.querySelector(".footer-link");
    g && (["href", "target", "rel", "aria-label", "aria-disabled"].forEach((M) => g.removeAttribute(M)), g.setAttribute("role", "text"), g.setAttribute("tabindex", "-1"), g.classList.add("personal-static-route", "personal-footer-availability"), _(g, "开放资深 HMI 视觉设计机会", { chinese: !0 }), g.querySelectorAll(".txt").forEach((M) => {
      const F = document.createElement("span");
      F.textContent = "开放资深 HMI";
      const S = document.createElement("span");
      S.textContent = "视觉设计机会", M.replaceChildren(F, document.createTextNode(" "), S);
    }));
  }
  const L = b[2];
  L && (_(L.querySelector(".footer-label"), "合作方式", { chinese: !0 }), _(L.querySelector(".footer-content"), "全职机会 / 项目合作 / 设计交流", { chinese: !0 })), Ur(t);
  const J = t.querySelector(".footer-thumb img");
  J && (J.alt = "连接海洋与天空叙事的飞机视觉"), t.querySelectorAll(".footer-gb-copyright .footer-copyright-text p, .footer-legal-mb .footer-copyright-text p").forEach((g) => {
    _(g, "© 2026 Zhu Yan. All rights reserved.");
  });
  const q = ["视觉设计", "智能座舱", "设计系统", "原型验证", "AI辅助", "项目交付"];
  t.querySelectorAll(".footer-legal-item").forEach((g, M) => {
    const F = g.querySelector("a");
    F && (F.removeAttribute("href"), F.removeAttribute("target"), F.removeAttribute("rel"), F.setAttribute("role", "text"), F.setAttribute("aria-disabled", "true"), g.classList.add("personal-footer-unused"), g.setAttribute("aria-hidden", "true"), F.setAttribute("tabindex", "-1"), _(F, q[M] || "作品集", { chinese: !0 }));
  }), t.querySelectorAll(".footer-legal-payment").forEach((g) => {
    _(g, "设计实践与项目记录", { chinese: !0 });
  });
  const O = t.querySelector(".footer-legal-mb > .txt:not(.footer-copyright-text)");
  O && _(O, "设计实践与项目记录", { chinese: !0 });
}, an = () => {
  const t = document.querySelector(".home-partners-wrap"), e = document.querySelector(".home-ins-wrap"), o = document.querySelector(".home-faq-wrap"), r = document.querySelector(".home-cta-wrap");
  if (!r) return;
  const n = r.querySelector(".cta-title .heading");
  if (n) {
    const c = ["一起把复杂产品", "做得更清晰。"].map((p) => {
      const d = document.createElement("span");
      return d.className = "personal-display-title-line", d.textContent = p, d;
    });
    n.replaceChildren(...c), n.classList.add("personal-font-misans", "personal-downstream-main-title-zh", "personal-home-cta-title-zh"), n.setAttribute("aria-label", "一起把复杂产品做得更清晰。");
  }
  const u = r.querySelector(".cta-desc .txt");
  if (u) {
    const h = ["如果你正在寻找一位能够连接", "视觉方向、系统搭建与量产交付的设计师，", "欢迎通过邮件联系我。"], c = [];
    h.forEach((p, d) => {
      d && c.push(document.createElement("br")), c.push(document.createTextNode(p));
    }), u.replaceChildren(...c), u.classList.add("personal-font-misans", "personal-downstream-card-description-zh", "personal-home-cta-description-zh");
  }
  const i = mt(r.querySelector(".cta-btn-wrap"), "mailto:www.zhuyan321@qq.com", "发送邮件至 www.zhuyan321@qq.com");
  i && _(i, "发送邮件", { chinese: !0 }), mt(r.querySelector(".cta-link"), "mailto:www.zhuyan321@qq.com", "发送邮件至 www.zhuyan321@qq.com"), e && e.replaceWith(r);
  let l = document.querySelector(".personal-home-closing-gradient");
  l || (l = document.createElement("div"), l.className = "personal-home-closing-gradient", l.setAttribute("aria-hidden", "true")), r.before(l), t == null || t.remove(), o == null || o.remove();
}, wo = () => {
  document.querySelectorAll(['a[href="/community"]', 'a[href^="/community/"]'].join(",")).forEach((t) => {
    (t.closest(".header-link-wrap") || t).remove();
  });
}, ln = () => {
  if (wo(), window.__personalCommunityObserver) return;
  const t = new MutationObserver(() => {
    wo();
  });
  t.observe(document.documentElement, { childList: !0, subtree: !0 }), window.__personalCommunityObserver = t;
}, Ot = (t, e, o) => {
  document.querySelectorAll(`header .header-link[href="${t}"]`).forEach((r) => {
    r.querySelectorAll(".personal-nav-subtitle").forEach((i) => i.remove());
    const n = r.querySelector(".txt");
    if (!n) return;
    _(r, e, { chinese: !0 }), n.classList.add("personal-nav-title");
    const u = document.createElement("div");
    u.className = "personal-nav-subtitle txt", u.dataset.originalText = o, u.textContent = o, r.appendChild(u), r.setAttribute("aria-label", `${e} — ${o}`);
  });
}, cn = () => {
  document.querySelectorAll(['a[href="/about"]', 'a[href="/services"]', 'a[href="/industries"]', 'a[href="/contact"]', 'a[href^="/about/"]', 'a[href^="/services/"]', 'a[href^="/industries/"]', 'a[href^="/contact/"]', 'a[href^="/articles"]', 'a[href^="/ai-news"]', 'a[href^="/insights/"]', 'a[href="/linkedin"]'].join(",")).forEach((t) => {
    if (t.matches('header .header-link[href="/contact"]')) {
      t.removeAttribute("href"), t.classList.add("personal-hover-only-nav"), t.setAttribute("role", "text"), t.setAttribute("aria-disabled", "true"), t.setAttribute("tabindex", "-1");
      return;
    }
    const e = document.createElement("span");
    for (e.className = `${t.className} personal-static-route`, e.setAttribute("role", "text"), e.setAttribute("aria-disabled", "true"); t.firstChild; )
      e.appendChild(t.firstChild);
    t.replaceWith(e);
  });
}, Wt = "I DESIGN COHERENT COCKPITS.", Ft = "Senior HMI visual designer with 9+ years of experience specializing in visual direction, scalable design systems, and production-ready cockpit experiences.", dn = () => {
  var o, r;
  const t = document.querySelector(".home-hero-title .heading"), e = document.querySelector(".home-hero-desc .txt");
  t && t.getAttribute("aria-label") !== Wt && (t.innerHTML = "I DESIGN<br>COHERENT<br>COCKPITS.", t.setAttribute("aria-label", Wt), t.dataset.originalText = Wt), e && (e.getAttribute("aria-label") !== Ft && (e.textContent = Ft, e.setAttribute("aria-label", Ft), e.dataset.originalText = Ft), e.classList.add("personal-hero-summary")), qo(), (o = document.querySelector(".home-hero-title")) == null || o.classList.remove("personal-review-outline"), (r = document.querySelector(".home-hero-desc")) == null || r.classList.remove("personal-review-outline");
}, hn = () => {
  const t = document.querySelector('.home-hero-btn[href="/contact"], .home-hero-btn[href="/careers"]');
  t && (t.setAttribute("href", "/careers"), _(t, "工作履历", { chinese: !0 }));
  const e = document.querySelector('.home-hero-btn[href="/services"], .home-hero-btn[href="/insights"]');
  e && (e.setAttribute("href", "/insights"), _(e, "项目经历", { chinese: !0 }));
}, zo = /* @__PURE__ */ new WeakSet(), Oo = () => {
  jr(), Gr(), Vr(), Yr(), Kr(), Zr(), Jr(), Qr(), en(), tn(), on(), rn(), nn(), an(), sn(), ln(), dn(), hn(), $r(['header .header-link[href="/about"]', 'header .header-link[href="/services"]', 'header .header-link[href="/industries"]', 'header .header-dropdown-link[href="/about"]', 'header .header-dropdown-link[href="/services"]', 'header .header-dropdown-link[href="/industries"]'].join(",")), bo('header .header-link[href="/careers"]', 'header .header-link[href="/insights"]'), bo('header .header-dropdown-link[href="/careers"]', 'header .header-dropdown-link[href="/insights"]'), Ot("/careers", "工作履历", "WORK EXPERIENCE"), Ot("/insights", "项目经历", "PROJECT EXPERIENCE"), Ot("/contact", "联系我吧", "CONTACT ME");
  const t = { "/": "首页", "/careers": "工作履历", "/insights": "项目经历", "/contact": "联系我吧" };
  document.querySelectorAll("header .header-dropdown-link").forEach((o) => {
    const r = t[o.getAttribute("href")];
    r && _(o, r, { chinese: !0 });
  }), document.querySelectorAll("header .header-btn").forEach((o) => {
    o.remove();
  }), cn(), Ir();
  const e = document.querySelector(".home-hero-globe");
  e && zo.add(e);
}, mn = (t) => {
  const e = document.querySelector(".header"), o = t.querySelector(".personal-career-copy"), r = t.querySelector(".career-title-word:last-child > span");
  if (!e || !o || !r) return () => {
  };
  const n = window.matchMedia("(min-width: 992px)"), u = window.matchMedia("(prefers-reduced-motion: reduce)"), i = o.querySelector(".career-hero-button");
  let l = !1;
  const h = () => {
    const f = l && n.matches && e.classList.contains("on-scroll");
    o.classList.toggle("on-hidden", f), i && (i.tabIndex = f ? -1 : 0, i.setAttribute("aria-hidden", String(f)));
  }, c = (f) => {
    f && (f.target !== r || f.animationName !== "project-title-enter") || (l = !0, r.removeEventListener("animationend", c), h());
  }, p = () => {
    u.matches && c();
  }, d = new MutationObserver(h);
  return d.observe(e, { attributes: !0, attributeFilter: ["class"] }), r.addEventListener("animationend", c), n.addEventListener("change", h), u.addEventListener("change", p), p(), () => {
    d.disconnect(), r.removeEventListener("animationend", c), n.removeEventListener("change", h), u.removeEventListener("change", p), o.classList.remove("on-hidden");
  };
}, St = /* @__PURE__ */ new Map(), Wo = () => {
  St.forEach(({ root: t, cleanup: e }, o) => {
    o.isConnected || (e(), t.unmount(), St.delete(o));
  }), document.querySelectorAll('[data-barba-namespace="career"]').forEach((t) => {
    const e = t.querySelector(".personal-career-fibers");
    if (!e || t.dataset.careerHeroBound) return;
    t.dataset.careerHeroBound = "true";
    const o = () => {
      if (!t.isConnected || St.has(t)) return;
      const r = $t.createRoot(e), n = mn(t), u = _r(t), i = Nr(t);
      St.set(t, { root: r, cleanup: () => {
        n(), u(), i();
      } }), r.render(je.jsx(kr, { glowColor: "#2e60ff", layers: 3, twist: 1.2, threads: 72, fiberStyle: "dots", depthOfField: 0.85, hoverEffect: "focus", intro: !0, mouseInteraction: !0, lineColor: "#54b0ff", secondaryColor: "#0051f2", waves: 1.6, spread: 1.4, scale: 1.35, perspective: 0.7, density: 1.05, thickness: 0.9, foldGlow: 1.5, rollSpeed: 0.58, particles: 1.2, sparkle: 0.7, brightness: 1.85 })), t.classList.add("career-hero-ready");
    };
    t.addEventListener("oncePlay", o, { once: !0 }), t.addEventListener("enterPlay", o, { once: !0 });
  });
}, Dt = /* @__PURE__ */ new Map(), Ho = () => {
  const t = window.location.pathname === "/" ? 1 : 0;
  document.documentElement.classList.toggle("personal-page-scrolled", Kt().scrollTop > t);
}, fn = (t) => {
  const e = t == null ? void 0 : t.querySelector(".header-inner .header-act");
  if (!e || e.querySelector(".personal-back-to-top")) return;
  const o = document.createElement("button");
  o.type = "button", o.className = "personal-back-to-top personal-font-misans", o.textContent = "返回顶部", o.addEventListener("click", () => {
    var r;
    window.location.hash && window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search), (r = t.querySelector(".header-logo")) == null || r.focus({ preventScroll: !0 }), Zo();
  }), e.append(o);
}, Uo = () => {
  const t = window.location.pathname.replace(/\/+$/, "") || "/", e = t === "/careers" || t.startsWith("/projects/"), o = document.querySelector(".header");
  o == null || o.classList.add("personal-glass-header"), o == null || o.classList.toggle("personal-dark-header", e), fn(o), Ho();
}, pn = () => {
  Dt.forEach((t, e) => {
    e.isConnected || (t.unmount(), Dt.delete(e));
  });
}, Go = () => {
  Or(), Ko(), document.querySelectorAll(".personal-project-page").forEach((t) => {
    if (t.dataset.heroBound) return;
    t.dataset.heroBound = "true";
    const e = () => {
      t.classList.add("project-hero-ready"), zr(t);
      const o = t.querySelector(".personal-project-light");
      if (!o || Dt.has(t)) return;
      const r = $t.createRoot(o);
      Dt.set(t, r), r.render(je.jsx(hr, { page: t }));
    };
    t.addEventListener("oncePlay", e, { once: !0 }), t.addEventListener("enterPlay", e, { once: !0 }), t.classList.contains("project-hero-ready") && e();
  });
}, jo = () => {
  var r;
  document.querySelectorAll(".home-hero-globe #globe").forEach((n) => {
    n.removeAttribute("id"), n.dataset.replacedBy = "light-pillar";
  });
  const t = document.querySelector(".home-hero-globe");
  if (!t || t.querySelector("#personal-light-pillar-root")) return;
  window.__personalLightPillarRoot && window.__personalLightPillarElement && !window.__personalLightPillarElement.isConnected && (window.__personalLightPillarRoot.unmount(), window.__personalLightPillarRoot = null, window.__personalLightPillarElement = null), window.__personalLightPillarRoot && ((r = window.__personalLightPillarElement) != null && r.isConnected) && (window.__retiredLightPillars || (window.__retiredLightPillars = [])).push({ root: window.__personalLightPillarRoot, element: window.__personalLightPillarElement });
  const e = document.createElement("div");
  e.id = "personal-light-pillar-root", e.setAttribute("aria-hidden", "true"), t.append(e);
  const o = $t.createRoot(e);
  o.render(je.jsx(or, { topColor: "#0016ff", bottomColor: "#49ddff", intensity: 0.95, rotationSpeed: 0.12, glowAmount: 4e-3, pillarWidth: 2.7, pillarHeight: 0.18, noiseIntensity: 0.5, pillarRotation: 42, interactive: !0, mixBlendMode: "normal", quality: "medium", className: "personal-hero-light-pillar" })), window.__personalLightPillarRoot = o, window.__personalLightPillarElement = e;
}, Tt = (t) => Math.min(1, Math.max(0, t)), Be = (t, e, o) => {
  const r = Tt((t - e) / (o - e));
  return r * r * (3 - 2 * r);
}, qe = (t, e, o) => t + (e - t) * o, En = 177, Xt = 8, gn = 6, Co = Xt * gn, vn = Array.from({ length: 4 }, (t, e) => `/runtime/media/portfolio-tesla/turn-sheets/${String(e).padStart(2, "0")}.webp?v=taillight-red-v33`), yn = (t) => {
  const e = t.getContext("2d", { alpha: !0 }), o = vn.map((c) => {
    const p = new Image();
    return p.decoding = "async", p.src = c, p;
  });
  let r = !1, n = -1, u, i;
  Promise.all(o.map((c) => new Promise((p) => {
    const d = () => {
      typeof c.decode == "function" ? c.decode().catch(() => {
      }).finally(p) : p();
    };
    if (c.complete && c.naturalWidth) {
      d();
      return;
    }
    c.addEventListener("load", d, { once: !0 }), c.addEventListener("error", p, { once: !0 });
  }))).then(() => {
    r = o.every((c) => c.complete && c.naturalWidth);
  });
  const l = (c, p, d) => {
    const f = Math.max(1, Math.round(c * d)), x = Math.max(1, Math.round(p * d));
    (t.width !== f || t.height !== x) && (t.width = f, t.height = x), t.style.width = `${c}px`, t.style.height = `${p}px`, e.setTransform(d, 0, 0, d, 0, 0);
  }, h = (c, p, d, f) => {
    const x = Math.floor(c / Co), b = c % Co, B = b % Xt * 720, C = Math.floor(b / Xt) * 432, L = o[x];
    !(L != null && L.complete) || !L.naturalWidth || (e.globalAlpha = p, e.drawImage(L, B, C, 720, 432, 0, 0, d, f));
  };
  return { isReady() {
    return r;
  }, render(c, p) {
    if (!r) return !1;
    const d = p * 0.6, f = Tt(c), x = Math.round(f * (En - 1)), b = Math.min(window.devicePixelRatio || 1, 2);
    return x === n && p === u && b === i || (l(p, d, b), e.clearRect(0, 0, p, d), e.save(), e.globalCompositeOperation = "source-over", e.imageSmoothingEnabled = !0, e.imageSmoothingQuality = "high", e.filter = "none", h(x, 1, p, d), e.restore(), n = x, u = p, i = b), !0;
  } };
};
let tt, Ht;
function xn() {
  const t = document.querySelector(".home-why-ship-wave video");
  if (t === Ht || (tt == null || tt.disconnect(), Ht = t, !(t != null && t.querySelector("[data-wake-src]")))) return;
  const e = () => {
    tt == null || tt.disconnect();
    for (const o of t.querySelectorAll("[data-wake-src]"))
      o.src = o.dataset.wakeSrc, o.removeAttribute("data-wake-src");
    t.load(), t.autoplay && !matchMedia("(prefers-reduced-motion: reduce)").matches && t.play().catch(() => {
    });
  };
  if (!window.IntersectionObserver) return e();
  tt = new IntersectionObserver((o) => {
    o.some((r) => r.isIntersecting && r.target === Ht) && e();
  }, { rootMargin: "400% 0px" }), tt.observe(t);
}
const Vo = () => {
  var b, B, C, L, J, q, O, g, M;
  xn();
  const t = document.querySelector(".home-service-second-screen"), e = t == null ? void 0 : t.querySelector(".home-service-truck"), o = t == null ? void 0 : t.querySelector(".home-service-truck-inner"), r = document.querySelector(".home-service-third-screen"), n = r == null ? void 0 : r.querySelector(".home-service-new-truck-inner.only-car"), u = r == null ? void 0 : r.closest(".home-service");
  if (!t || !e || !o || !r || !n || (B = (b = window.__personalCarHandoff) == null ? void 0 : b.root) != null && B.isConnected && ((L = (C = window.__personalCarHandoff) == null ? void 0 : C.cameraRoot) != null && L.isConnected) && ((q = (J = window.__personalCarHandoff) == null ? void 0 : J.routeRoot) != null && q.isConnected))
    return;
  (O = window.__personalCarHandoff) != null && O.raf && window.cancelAnimationFrame(window.__personalCarHandoff.raf), (M = (g = window.__personalCarHandoff) == null ? void 0 : g.cameraRoot) == null || M.remove();
  const i = document.createElement("div");
  i.className = "portfolio-car-handoff", i.setAttribute("aria-hidden", "true"), i.innerHTML = `
    <div class="portfolio-car-side-layer">
      <img class="portfolio-car-side-body" src="/runtime/media/portfolio-tesla/side-body.webp?v=taillight-red-v33" alt="" />
      <img class="portfolio-car-wheel portfolio-car-wheel--front" src="/runtime/media/portfolio-tesla/side-wheel-front.webp?v=taillight-red-v33" alt="" />
      <img class="portfolio-car-wheel portfolio-car-wheel--rear" src="/runtime/media/portfolio-tesla/side-wheel-rear.webp?v=taillight-red-v33" alt="" />
    </div>
    <div class="portfolio-loading-ramp">
      <img src="/runtime/media/portfolio-car/loading-ramp-silver.png" alt="" />
    </div>
  `, e.insertBefore(i, o);
  const l = document.createElement("div");
  l.className = "portfolio-car-camera-overlay", l.setAttribute("aria-hidden", "true"), l.innerHTML = `
    <canvas class="portfolio-car-camera-sequence"></canvas>
  `, document.body.append(l);
  const h = l.querySelector(".portfolio-car-camera-sequence");
  let c;
  const p = document.createElement("div");
  p.className = "portfolio-route-car", p.setAttribute("aria-hidden", "true"), p.innerHTML = `
    <div class="portfolio-route-car-entry-layer">
      <div class="portfolio-car-headlight-fx portfolio-car-headlight-fx--route">
        <span class="portfolio-car-headlight-beam portfolio-car-headlight-beam--upper"></span>
        <span class="portfolio-car-headlight-beam portfolio-car-headlight-beam--lower"></span>
        <span class="portfolio-car-headlight-source portfolio-car-headlight-source--upper"></span>
        <span class="portfolio-car-headlight-source portfolio-car-headlight-source--lower"></span>
      </div>
      <img class="portfolio-route-car-body" src="/runtime/media/portfolio-tesla/top-frame.webp?v=taillight-red-v33" alt="" />
    </div>
  `, n.append(p), t.classList.add("portfolio-car-scene"), r.classList.add("portfolio-car-route-scene");
  const d = { root: i, cameraRoot: l, routeRoot: p, cameraSequence: c, raf: null, visualProgress: null, lastFrameTime: null }, f = (F, S) => {
    i.style.setProperty(F, S), l.style.setProperty(F, S);
  }, x = (F) => {
    if (!i.isConnected || !p.isConnected) {
      l.remove(), window.__personalCarHandoff = null;
      return;
    }
    const S = window.innerWidth, N = window.innerHeight;
    if (S <= 767) {
      d.raf = window.requestAnimationFrame(x), d.lastFrameTime = null;
      return;
    }
    const ye = t.getBoundingClientRect();
    !c && window.scrollY > 24 && ye.top < N * 6 && ye.bottom > -N * 2 && (d.cameraSequence = c = yn(h));
    const pe = ye.top + window.scrollY, Pe = Math.max(1, t.offsetHeight - N), j = Tt((window.scrollY - pe) / Pe);
    if (d.visualProgress === null || d.lastFrameTime === null)
      d.visualProgress = j;
    else {
      const me = Math.min(0.05, Math.max(0, (F - d.lastFrameTime) / 1e3)), I = j > 0.87 && j < 0.97 ? 8.5 : 13.5, ze = 1 - Math.exp(-me * I);
      d.visualProgress = qe(d.visualProgress, j, ze), Math.abs(j - d.visualProgress) < 2e-5 && (d.visualProgress = j);
    }
    d.lastFrameTime = F;
    const Y = Tt(d.visualProgress), ne = Be(Y, 0.775, 0.798), V = Be(Y, 0.786, 0.822), U = Be(Y, 0.82, 0.864), a = Be(Y, 0.858, 0.906), de = Be(Y, 0.842, 0.878), G = Be(Y, 0.886, 0.958), Se = Be(Y, 0.952, 0.966), ie = o.getBoundingClientRect(), we = n.getBoundingClientRect(), X = Math.min(S * 0.215, Math.max(S * 0.15, ie.width * 0.42)), le = X * (380 / 1255), ee = ie.left + ie.width * 0.125, Q = ee + Math.max(12, ie.width * 0.012), W = ie.top + ie.height * 0.93, ue = ie.top + ie.height * 0.735, $ = ee + X * 0.02, s = Math.max(12, ee - X * 1.18), De = Math.min(S * 0.46, ee + X * 1.24), _e = qe($, s, U), Te = qe(_e, De, a), xe = Math.max(X * 1.58, ie.width * 0.29), Ve = Math.max(1, W - ue), be = -Math.min(12, Math.max(4, Math.asin(Math.min(0.98, Ve / xe)) * (180 / Math.PI))), Re = Te + X * 0.5, Xe = Math.max(0, Math.min(xe, Q - Re)), Ce = Math.min(W, ue + Xe * Math.tan(Math.abs(be) * (Math.PI / 180))), Ee = xe * (97 / 1534) * 0.335, se = 0.968, Me = Math.abs(be) * (Math.PI / 180), Le = 0.5 + (se - 0.5) * Math.cos(Me), D = Ce - Ee - le * Le - 0, m = Be(a, 0.14, 0.72), v = Math.max(2, le * 0.018), A = qe(D, W - le * se - v, m), k = we.left + we.width * 0.5, K = we.top + we.height * 0.5, P = p.getBoundingClientRect(), te = (u == null ? void 0 : u.getBoundingClientRect().bottom) ?? N, he = Math.max(1, P.height), ve = Math.max(0, Math.min(1, (P.bottom - te) / he)), Ne = Be(ve, 0, 1), Ze = Be(ve, 0.16, 0.96), ce = qe(0, 34, Ne), nt = qe(1, 0.44, Ne), ut = qe(1, 0.74, Ne), $e = qe(0, 0.8, Ne), ke = Te + X * 0.5, it = A + le * 0.52, Ye = Be(Y, 0.902, 0.95), st = qe(ke, k, Ye), at = qe(it, K, Ye), lt = X * 0.92, ct = we.width * 0.46 * 0.96 * 0.92, dt = Be(Y, 0.942, 0.952), y = qe(lt, ct, dt) / 0.92, w = Math.max(1, X * 0.1689), T = (s - $) * U, Z = (De - s) * a, z = (k - (De + X * 0.5)) * Ye, H = (T + Z + z) / (Math.PI * w) * 360, oe = 1 - m, ae = be * oe, R = ne * (1 - Se);
    f("--portfolio-scene-opacity", String(ne));
    const Fe = Be(G, 0, 0.045) * (c != null && c.isReady() ? 1 : 0);
    f("--portfolio-side-opacity", String(R * (1 - Fe))), f("--portfolio-sequence-opacity", String(R * Fe)), f("--portfolio-ramp-opacity", String(ne * (1 - de))), f("--portfolio-ramp-open", String(V)), f("--portfolio-car-x", `${Te}px`), f("--portfolio-car-y", `${A}px`), f("--portfolio-car-width", `${X}px`), f("--portfolio-car-bob", `${Math.sin(a * Math.PI * 3) * 1.25 * (1 - G)}px`), f("--portfolio-car-ramp-tilt", `${ae}deg`), f("--portfolio-wheel-turn", `${-H}deg`), f("--portfolio-side-blur", "0px"), f("--portfolio-transition-blur", "0px"), f("--portfolio-oblique-blur", "0px"), f("--portfolio-low-oblique-blur", "0px"), f("--portfolio-high-oblique-blur", "0px"), f("--portfolio-near-top-blur", "0px"), f("--portfolio-transition-x", `${st}px`), f("--portfolio-transition-y", `${at}px`), f("--portfolio-transition-width", `${y}px`), c == null || c.render(G, y, -H), f("--portfolio-ramp-hinge-x", `${Q}px`), f("--portfolio-ramp-hinge-y", `${ue}px`), f("--portfolio-ramp-width", `${xe}px`), f("--portfolio-ramp-angle", `${qe(90, be, V)}deg`), f("--portfolio-ramp-extension", String(qe(0.34, 1, V))), t.style.setProperty("--portfolio-source-truck-opacity", String(1 - de)), t.classList.toggle("portfolio-truck-fading", de > 1e-3), r.style.setProperty("--portfolio-route-car-entry-opacity", String(1 - Ze)), r.style.setProperty("--portfolio-route-car-entry-advance", `${ce}%`), r.style.setProperty("--portfolio-route-car-entry-scale-x", String(nt)), r.style.setProperty("--portfolio-route-car-entry-scale-y", String(ut)), r.style.setProperty("--portfolio-route-car-entry-blur", `${$e}px`), r.style.setProperty("--portfolio-route-car-opacity", String(Se));
    const Ie = Be(Se, 0.08, 0.72);
    r.style.setProperty("--portfolio-route-headlight-power", String(Ie)), d.raf = window.requestAnimationFrame(x);
  };
  d.raf = window.requestAnimationFrame(x), window.__personalCarHandoff = d;
}, bn = () => {
  const t = document.querySelector(".home-hero-globe");
  return !!(t && !zo.has(t));
}, An = () => {
  window.__retiredLightPillars = (window.__retiredLightPillars || []).filter(({ root: t, element: e }) => e.isConnected ? !0 : (t.unmount(), !1)), !(!window.__personalLightPillarRoot || !window.__personalLightPillarElement || window.__personalLightPillarElement.isConnected) && (window.__personalLightPillarRoot.unmount(), window.__personalLightPillarRoot = null, window.__personalLightPillarElement = null);
}, wn = () => {
  const t = document.querySelector("footer.footer"), e = document.querySelector("#source-image-footer"), o = t == null ? void 0 : t.querySelector(".footer-main-map"), r = o == null ? void 0 : o.querySelector(".contact-hero-map-img img:not(.personal-footer-map-density-layer)"), n = document.querySelector('header .header-link[href="/careers"]'), u = document.querySelector('header .header-link[href="/insights"]'), i = document.querySelector(['a[href="/about"]', 'a[href="/services"]', 'a[href="/industries"]', 'a[href^="/articles"]', 'a[href^="/ai-news"]', 'a[href^="/insights/"]'].join(","));
  return !!([...document.querySelectorAll(".header-logo, .loader-logo-ic")].some((h) => !h.querySelector(":scope > .personal-brand-wordmark")) || e && e.getAttribute("src") !== Io || t && !t.classList.contains("personal-portfolio-footer") || o && o.dataset.mapRegion !== "china" || r && r.getAttribute("src") !== _o || n && !n.querySelector(".personal-nav-subtitle") || u && !u.querySelector(".personal-nav-subtitle") || i);
};
let Ut = null;
const Cn = () => {
  qo(), Uo(), Go(), Wo(), ko(), An(), pn();
  const t = bn();
  (wn() || t) && (No(), Oo()), jo(), document.querySelector(".home-hero-globe") && Vo();
}, Gt = () => {
  Ut === null && (Ut = window.requestAnimationFrame(() => {
    Ut = null, Cn();
  }));
}, Fn = () => {
  if (window.__personalRouteObserver) return;
  const t = new MutationObserver(Gt);
  t.observe(document.documentElement, { childList: !0, subtree: !0 }), window.addEventListener("pageshow", Gt), window.addEventListener("popstate", Gt), window.__personalRouteObserver = t;
}, Sn = (t) => {
  var r, n;
  if (t.defaultPrevented || t.button !== 0 || t.altKey || t.ctrlKey || t.metaKey || t.shiftKey) return;
  const e = (n = (r = t.target).closest) == null ? void 0 : n.call(r, 'a[href="#page-bottom"]'), o = e && document.getElementById("page-bottom");
  o && (t.preventDefault(), t.stopPropagation(), window.location.hash !== e.hash && window.history.pushState(window.history.state, "", e.hash), Ke.lenis ? (Ke.lenis.resize(), Ke.scrollTo("bottom", { immediate: !0, force: !0 })) : o.scrollIntoView({ behavior: "instant", block: "end" }), o.focus({ preventScroll: !0 }));
}, Fo = () => {
  Uo(), document.addEventListener("scroll", Ho, { capture: !0, passive: !0 }), document.addEventListener("click", Sn, !0), Go(), Wo(), ko(), No(), Oo(), jo(), Vo(), Fn();
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Fo, { once: !0 }) : Fo();

import { r as ne, j as Ve, c as Jt } from "./client-DqHMEzeO.js";
import { a as or, o as rr, m as nr } from "/runtime/chunks/layout-bxqS8zEp.js";
import { t as Ke } from "/runtime/chunks/lenis-6J_bP97L.js";
import { g as ro } from "./career-curve-BU26AP7s.js";
import { i as ir } from "./project-preview-warm-C_NDkhSr.js";
import { r as ur } from "/runtime/chunks/scroll-aLXrmE61.js";
const sr = "", Ge = "srgb", no = "srgb-linear", io = "linear", qt = "srgb", uo = {};
function ar(t) {
  const e = t[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    const o = t[1];
    o && o.isStackTrace ? t[0] += " " + o.getLocation() : t[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return t;
}
function vt(...t) {
  t = ar(t);
  const e = "THREE." + t.shift();
  {
    const o = t[0];
    o && o.isStackTrace ? console.warn(o.getError(e)) : console.warn(e, ...t);
  }
}
function yt(...t) {
  const e = t.join(" ");
  e in uo || (uo[e] = !0, vt(...t));
}
function je(t, e, o) {
  return Math.max(e, Math.min(o, t));
}
function lr(t, e) {
  return (t % e + e) % e;
}
function Pt(t, e, o) {
  return (1 - o) * t + o * e;
}
const qo = class {
  constructor(e, o, r, n, i, u, a, d, c) {
    this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, o, r, n, i, u, a, d, c);
  }
  set(e, o, r, n, i, u, a, d, c) {
    const p = this.elements;
    return p[0] = e, p[1] = n, p[2] = a, p[3] = o, p[4] = i, p[5] = d, p[6] = r, p[7] = u, p[8] = c, this;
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
    const r = e.elements, n = o.elements, i = this.elements, u = r[0], a = r[3], d = r[6], c = r[1], p = r[4], h = r[7], g = r[2], A = r[5], v = r[8], y = n[0], w = n[3], P = n[6], B = n[1], M = n[4], z = n[7], E = n[2], L = n[5], F = n[8];
    return i[0] = u * y + a * B + d * E, i[3] = u * w + a * M + d * L, i[6] = u * P + a * z + d * F, i[1] = c * y + p * B + h * E, i[4] = c * w + p * M + h * L, i[7] = c * P + p * z + h * F, i[2] = g * y + A * B + v * E, i[5] = g * w + A * M + v * L, i[8] = g * P + A * z + v * F, this;
  }
  multiplyScalar(e) {
    const o = this.elements;
    return o[0] *= e, o[3] *= e, o[6] *= e, o[1] *= e, o[4] *= e, o[7] *= e, o[2] *= e, o[5] *= e, o[8] *= e, this;
  }
  determinant() {
    const e = this.elements, o = e[0], r = e[1], n = e[2], i = e[3], u = e[4], a = e[5], d = e[6], c = e[7], p = e[8];
    return o * u * p - o * a * c - r * i * p + r * a * d + n * i * c - n * u * d;
  }
  invert() {
    const e = this.elements, o = e[0], r = e[1], n = e[2], i = e[3], u = e[4], a = e[5], d = e[6], c = e[7], p = e[8], h = p * u - a * c, g = a * d - p * i, A = c * i - u * d, v = o * h + r * g + n * A;
    if (v === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const y = 1 / v;
    return e[0] = h * y, e[1] = (n * c - p * r) * y, e[2] = (a * r - n * u) * y, e[3] = g * y, e[4] = (p * o - n * d) * y, e[5] = (n * i - a * o) * y, e[6] = A * y, e[7] = (r * d - c * o) * y, e[8] = (u * o - r * i) * y, this;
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
  setUvTransform(e, o, r, n, i, u, a) {
    const d = Math.cos(i), c = Math.sin(i);
    return this.set(r * d, r * c, -r * (d * u + c * a) + u + e, -n * c, n * d, -n * (-c * u + d * a) + a + o, 0, 0, 1), this;
  }
  scale(e, o) {
    return yt("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(kt.makeScale(e, o)), this;
  }
  rotate(e) {
    return yt("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(kt.makeRotation(-e)), this;
  }
  translate(e, o) {
    return yt("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(kt.makeTranslation(e, o)), this;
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
qo.prototype.isMatrix3 = !0;
let Qt = qo;
const kt = new Qt(), so = new Qt().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), ao = new Qt().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function cr() {
  const t = { enabled: !0, workingColorSpace: no, spaces: {}, convert: function(n, i, u) {
    return this.enabled === !1 || i === u || !i || !u || (this.spaces[i].transfer === qt && (n.r = pt(n.r), n.g = pt(n.g), n.b = pt(n.b)), this.spaces[i].primaries !== this.spaces[u].primaries && (n.applyMatrix3(this.spaces[i].toXYZ), n.applyMatrix3(this.spaces[u].fromXYZ)), this.spaces[u].transfer === qt && (n.r = Et(n.r), n.g = Et(n.g), n.b = Et(n.b))), n;
  }, workingToColorSpace: function(n, i) {
    return this.convert(n, this.workingColorSpace, i);
  }, colorSpaceToWorking: function(n, i) {
    return this.convert(n, i, this.workingColorSpace);
  }, getPrimaries: function(n) {
    return this.spaces[n].primaries;
  }, getTransfer: function(n) {
    return n === sr ? io : this.spaces[n].transfer;
  }, getToneMappingMode: function(n) {
    return this.spaces[n].outputColorSpaceConfig.toneMappingMode || "standard";
  }, getLuminanceCoefficients: function(n, i = this.workingColorSpace) {
    return n.fromArray(this.spaces[i].luminanceCoefficients);
  }, define: function(n) {
    Object.assign(this.spaces, n);
  }, _getMatrix: function(n, i, u) {
    return n.copy(this.spaces[i].toXYZ).multiply(this.spaces[u].fromXYZ);
  }, _getDrawingBufferColorSpace: function(n) {
    return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(n = this.workingColorSpace) {
    return this.spaces[n].workingColorSpaceConfig.unpackColorSpace;
  }, fromWorkingColorSpace: function(n, i) {
    return yt("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), t.workingToColorSpace(n, i);
  }, toWorkingColorSpace: function(n, i) {
    return yt("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), t.colorSpaceToWorking(n, i);
  } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], o = [0.2126, 0.7152, 0.0722], r = [0.3127, 0.329];
  return t.define({ [no]: { primaries: e, whitePoint: r, transfer: io, toXYZ: so, fromXYZ: ao, luminanceCoefficients: o, workingColorSpaceConfig: { unpackColorSpace: Ge }, outputColorSpaceConfig: { drawingBufferColorSpace: Ge } }, [Ge]: { primaries: e, whitePoint: r, transfer: qt, toXYZ: so, fromXYZ: ao, luminanceCoefficients: o, outputColorSpaceConfig: { drawingBufferColorSpace: Ge } } }), t;
}
const We = cr();
function pt(t) {
  return t < 0.04045 ? t * 0.0773993808 : Math.pow(t * 0.9478672986 + 0.0521327014, 2.4);
}
function Et(t) {
  return t < 31308e-7 ? t * 12.92 : 1.055 * Math.pow(t, 0.41666) - 0.055;
}
const Po = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, et = { h: 0, s: 0, l: 0 }, bt = { h: 0, s: 0, l: 0 };
function It(t, e, o) {
  return o < 0 && (o += 1), o > 1 && (o -= 1), o < 1 / 6 ? t + (e - t) * 6 * o : o < 1 / 2 ? e : o < 2 / 3 ? t + (e - t) * 6 * (2 / 3 - o) : t;
}
class Tt {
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
  setHex(e, o = Ge) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, We.colorSpaceToWorking(this, o), this;
  }
  setRGB(e, o, r, n = We.workingColorSpace) {
    return this.r = e, this.g = o, this.b = r, We.colorSpaceToWorking(this, n), this;
  }
  setHSL(e, o, r, n = We.workingColorSpace) {
    if (e = lr(e, 1), o = je(o, 0, 1), r = je(r, 0, 1), o === 0)
      this.r = this.g = this.b = r;
    else {
      const i = r <= 0.5 ? r * (1 + o) : r + o - r * o, u = 2 * r - i;
      this.r = It(u, i, e + 1 / 3), this.g = It(u, i, e), this.b = It(u, i, e - 1 / 3);
    }
    return We.colorSpaceToWorking(this, n), this;
  }
  setStyle(e, o = Ge) {
    function r(i) {
      i !== void 0 && parseFloat(i) < 1 && vt("Color: Alpha component of " + e + " will be ignored.");
    }
    let n;
    if (n = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let i;
      const u = n[1], a = n[2];
      switch (u) {
        case "rgb":
        case "rgba":
          if (i = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return r(i[4]), this.setRGB(Math.min(255, parseInt(i[1], 10)) / 255, Math.min(255, parseInt(i[2], 10)) / 255, Math.min(255, parseInt(i[3], 10)) / 255, o);
          if (i = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return r(i[4]), this.setRGB(Math.min(100, parseInt(i[1], 10)) / 100, Math.min(100, parseInt(i[2], 10)) / 100, Math.min(100, parseInt(i[3], 10)) / 100, o);
          break;
        case "hsl":
        case "hsla":
          if (i = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return r(i[4]), this.setHSL(parseFloat(i[1]) / 360, parseFloat(i[2]) / 100, parseFloat(i[3]) / 100, o);
          break;
        default:
          vt("Color: Unknown color model " + e);
      }
    } else if (n = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      const i = n[1], u = i.length;
      if (u === 3)
        return this.setRGB(parseInt(i.charAt(0), 16) / 15, parseInt(i.charAt(1), 16) / 15, parseInt(i.charAt(2), 16) / 15, o);
      if (u === 6)
        return this.setHex(parseInt(i, 16), o);
      vt("Color: Invalid hex color " + e);
    } else if (e && e.length > 0)
      return this.setColorName(e, o);
    return this;
  }
  setColorName(e, o = Ge) {
    const r = Po[e.toLowerCase()];
    return r !== void 0 ? this.setHex(r, o) : vt("Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = pt(e.r), this.g = pt(e.g), this.b = pt(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = Et(e.r), this.g = Et(e.g), this.b = Et(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = Ge) {
    return We.workingToColorSpace(we.copy(this), e), Math.round(je(we.r * 255, 0, 255)) * 65536 + Math.round(je(we.g * 255, 0, 255)) * 256 + Math.round(je(we.b * 255, 0, 255));
  }
  getHexString(e = Ge) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, o = We.workingColorSpace) {
    We.workingToColorSpace(we.copy(this), o);
    const r = we.r, n = we.g, i = we.b, u = Math.max(r, n, i), a = Math.min(r, n, i);
    let d, c;
    const p = (a + u) / 2;
    if (a === u)
      d = 0, c = 0;
    else {
      const h = u - a;
      switch (c = p <= 0.5 ? h / (u + a) : h / (2 - u - a), u) {
        case r:
          d = (n - i) / h + (n < i ? 6 : 0);
          break;
        case n:
          d = (i - r) / h + 2;
          break;
        case i:
          d = (r - n) / h + 4;
          break;
      }
      d /= 6;
    }
    return e.h = d, e.s = c, e.l = p, e;
  }
  getRGB(e, o = We.workingColorSpace) {
    return We.workingToColorSpace(we.copy(this), o), e.r = we.r, e.g = we.g, e.b = we.b, e;
  }
  getStyle(e = Ge) {
    We.workingToColorSpace(we.copy(this), e);
    const o = we.r, r = we.g, n = we.b;
    return e !== Ge ? `color(${e} ${o.toFixed(3)} ${r.toFixed(3)} ${n.toFixed(3)})` : `rgb(${Math.round(o * 255)},${Math.round(r * 255)},${Math.round(n * 255)})`;
  }
  offsetHSL(e, o, r) {
    return this.getHSL(et), this.setHSL(et.h + e, et.s + o, et.l + r);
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
    this.getHSL(et), e.getHSL(bt);
    const r = Pt(et.h, bt.h, o), n = Pt(et.s, bt.s, o), i = Pt(et.l, bt.l, o);
    return this.setHSL(r, n, i), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    const o = this.r, r = this.g, n = this.b, i = e.elements;
    return this.r = i[0] * o + i[3] * r + i[6] * n, this.g = i[1] * o + i[4] * r + i[7] * n, this.b = i[2] * o + i[5] * r + i[8] * n, this;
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
const we = new Tt();
Tt.NAMES = Po;
const ko = class {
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
    return this.x = je(this.x, e.x, o.x), this.y = je(this.y, e.y, o.y), this;
  }
  clampScalar(e, o) {
    return this.x = je(this.x, e, o), this.y = je(this.y, e, o), this;
  }
  clampLength(e, o) {
    const r = this.length();
    return this.divideScalar(r || 1).multiplyScalar(je(r, e, o));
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
    return Math.acos(je(r, -1, 1));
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
    const r = Math.cos(o), n = Math.sin(o), i = this.x - e.x, u = this.y - e.y;
    return this.x = i * r - u * n + e.x, this.y = i * n + u * r + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
};
ko.prototype.isVector2 = !0;
let lo = ko;
const dr = ({ topColor: t = "#5227FF", bottomColor: e = "#FF9FFC", intensity: o = 1, rotationSpeed: r = 0.3, interactive: n = !1, className: i = "", glowAmount: u = 5e-3, pillarWidth: a = 3, pillarHeight: d = 0.4, noiseIntensity: c = 0.5, mixBlendMode: p = "screen", pillarRotation: h = 0, quality: g = "high" }) => {
  const A = ne.useRef(null), v = ne.useRef(null), y = ne.useRef(new lo(0, 0)), w = ne.useRef(new lo(0, 0)), P = ne.useRef(0), B = ne.useRef(0), M = ne.useRef(0), z = ne.useRef(r), [E, L] = ne.useState(!0), [F, D] = ne.useState(0);
  return ne.useEffect(() => {
    if (!A.current || !E) return;
    const _ = A.current, Ce = _.clientWidth, me = _.clientHeight, Le = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.matchMedia("(max-width: 767px)").matches, K = Le || navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
    let Q = g;
    K && g === "high" && (Q = "medium"), Le && g !== "low" && (Q = "low");
    const Z = { low: { iterations: 24, waveIterations: 1, pixelRatio: 0.5, precision: "mediump", stepMultiplier: 1.5 }, medium: { iterations: 40, waveIterations: 3, pixelRatio: 0.65, precision: "mediump", stepMultiplier: 1.2 }, high: { iterations: 80, waveIterations: 4, pixelRatio: Math.min(window.devicePixelRatio, 2), precision: "highp", stepMultiplier: 1 } }, W = Z[Q] || Z.medium, U = document.createElement("canvas"), l = U.getContext("webgl2", { antialias: !1, alpha: !0, depth: !1, stencil: !1, powerPreference: Q === "high" ? "high-performance" : "low-power" });
    if (!l) {
      L(!1);
      return;
    }
    const be = `#version 300 es
      precision ${W.precision} float;
      in vec2 position;
      out vec2 vUv;
      void main() {
        vUv = position * 0.5 + 0.5;
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `, X = `#version 300 es
      precision ${W.precision} float;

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

      const float STEP_MULT = ${W.stepMultiplier.toFixed(1)};
      const int MAX_ITER = ${W.iterations};
      const int WAVE_ITER = ${W.waveIterations};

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
    `, ce = h * Math.PI / 180, se = Math.sin(0.4), qe = Math.cos(0.4), ee = l.createProgram();
    for (const [x, S] of [[l.VERTEX_SHADER, be], [l.FRAGMENT_SHADER, X]]) {
      const k = l.createShader(x);
      l.shaderSource(k, S), l.compileShader(k), l.attachShader(ee, k), l.deleteShader(k);
    }
    if (l.linkProgram(ee), !l.getProgramParameter(ee, l.LINK_STATUS)) {
      l.deleteProgram(ee), L(!1);
      return;
    }
    l.useProgram(ee);
    const ve = l.createBuffer();
    l.bindBuffer(l.ARRAY_BUFFER, ve), l.bufferData(l.ARRAY_BUFFER, new Float32Array([-1, 1, -1, -1, 1, 1, -1, -1, 1, -1, 1, 1]), l.STATIC_DRAW);
    const te = l.getAttribLocation(ee, "position");
    l.vertexAttribPointer(te, 2, l.FLOAT, !1, 0, 0), l.enableVertexAttribArray(te);
    const J = (x) => l.getUniformLocation(ee, x), G = J("uTime"), ie = J("uMouse"), j = J("uRotCos"), s = J("uRotSin");
    l.uniform3fv(J("uTopColor"), new Tt(t).toArray()), l.uniform3fv(J("uBottomColor"), new Tt(e).toArray()), l.uniform1i(J("uInteractive"), n ? 1 : 0), l.uniform1f(J("uIntensity"), o), l.uniform1f(J("uGlowAmount"), u), l.uniform1f(J("uPillarWidth"), a), l.uniform1f(J("uPillarHeight"), d), l.uniform1f(J("uNoiseIntensity"), c), l.uniform1f(J("uPillarRotCos"), Math.cos(ce)), l.uniform1f(J("uPillarRotSin"), Math.sin(ce)), l.uniform1f(J("uWaveSin"), se), l.uniform1f(J("uWaveCos"), qe);
    const ae = (x, S) => {
      U.width = Math.floor(x * W.pixelRatio), U.height = Math.floor(S * W.pixelRatio), l.viewport(0, 0, U.width, U.height), l.uniform2f(J("uResolution"), x, S);
    };
    ae(Ce, me), U.setAttribute("aria-hidden", "true");
    const Se = (x) => x.preventDefault(), Be = () => D((x) => x + 1);
    U.addEventListener("webglcontextlost", Se), U.addEventListener("webglcontextrestored", Be), _.appendChild(U);
    let De = null;
    const Ie = () => {
      n && (B.current = 1, _.classList.add("is-light-pillar-hovered"));
    }, Fe = () => {
      n && (B.current = 0, w.current.set(0, 0), _.classList.remove("is-light-pillar-hovered"));
    }, Te = (x) => {
      if (!n || De) return;
      B.current = 1, _.classList.add("is-light-pillar-hovered"), De = window.setTimeout(() => {
        De = null;
      }, 16);
      const S = _.getBoundingClientRect(), k = (x.clientX - S.left) / S.width * 2 - 1, $ = -((x.clientY - S.top) / S.height) * 2 + 1;
      w.current.set(k, $);
    }, ze = (x) => {
      if (!n) return;
      const S = _.getBoundingClientRect();
      x.clientX >= S.left && x.clientX <= S.right && x.clientY >= S.top && x.clientY <= S.bottom || Fe();
    };
    n && (_.addEventListener("mouseenter", Ie, { passive: !0 }), _.addEventListener("mouseleave", Fe, { passive: !0 }), _.addEventListener("mousemove", Te, { passive: !0 }), window.addEventListener("mousemove", ze, { passive: !0 }));
    let ye = performance.now();
    const de = 1e3 / (Q === "low" ? 30 : 60);
    let ue = !0;
    const Pe = (x) => {
      v.current = null;
      const S = x - ye;
      if (S >= de) {
        P.current += (B.current - P.current) * 0.075, y.current.lerp(w.current, 0.085);
        const k = P.current, $ = 1 + k * 1.45;
        M.current += 0.016 * z.current * $;
        const I = M.current, oe = (y.current.x * 0.58 + y.current.y * 0.12) * k, pe = I * 0.3 + oe;
        l.uniform1f(G, I), l.uniform2f(ie, y.current.x, y.current.y), l.uniform1f(j, Math.cos(pe)), l.uniform1f(s, Math.sin(pe)), l.drawArrays(l.TRIANGLES, 0, 6), ye = x - S % de;
      }
      v.current = requestAnimationFrame(Pe);
    }, Ae = () => {
      !ue || document.hidden ? (v.current !== null && cancelAnimationFrame(v.current), v.current = null, Fe()) : v.current === null && (ye = performance.now() - de, v.current = requestAnimationFrame(Pe));
    }, fe = window.IntersectionObserver && new IntersectionObserver(([x]) => {
      ue = x.isIntersecting, Ae();
    });
    fe == null || fe.observe(_), document.addEventListener("visibilitychange", Ae), Ae();
    let T = null;
    const m = () => {
      T && clearTimeout(T), T = window.setTimeout(() => ae(_.clientWidth, _.clientHeight), 150);
    };
    return window.addEventListener("resize", m, { passive: !0 }), () => {
      var x;
      fe == null || fe.disconnect(), document.removeEventListener("visibilitychange", Ae), window.removeEventListener("resize", m), n && (_.removeEventListener("mouseenter", Ie), _.removeEventListener("mouseleave", Fe), _.removeEventListener("mousemove", Te), window.removeEventListener("mousemove", ze)), _.classList.remove("is-light-pillar-hovered"), P.current = 0, B.current = 0, y.current.set(0, 0), w.current.set(0, 0), T && clearTimeout(T), De && clearTimeout(De), v.current !== null && cancelAnimationFrame(v.current), U.removeEventListener("webglcontextlost", Se), U.removeEventListener("webglcontextrestored", Be), l.deleteBuffer(ve), l.deleteProgram(ee), (x = l.getExtension("WEBGL_lose_context")) == null || x.loseContext(), U.remove(), v.current = null;
    };
  }, [e, F, u, o, n, c, d, h, a, g, t, E]), ne.useEffect(() => {
    z.current = r;
  }, [r]), E ? Ve.jsx("div", { ref: A, className: `light-pillar-container ${i}`, style: { mixBlendMode: p } }) : Ve.jsx("div", { className: `light-pillar-fallback ${i}`, style: { mixBlendMode: p }, children: "WebGL not supported" });
}, hr = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`, mr = `#version 300 es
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
}`, co = [[0, 1], [-11.5, 0.77], [9.5, 0.95], [-53.5, 0.79], [39.5, 0.77], [16, 0.81], [-16.3, 0.92], [13.3, 0.96], [3, 1.01], [1, 0.68], [1, 1.15], [142.5, 0.51], [113.6, 0.28], [-7.5, 0.13], [-2.7, 0.32], [7.5, 0.81]], ho = 0.78, mo = 2048, _t = 1.25, At = 5, Ue = (t, e, o) => Math.min(o, Math.max(e, t)), fr = (t) => 1 - Math.pow(1 - Ue(t, 0, 1), 3), pr = (t) => {
  const r = 8 * Math.sqrt(0.6155999999999999);
  return 1 - Math.exp(-0.62 * 8 * t) * (Math.cos(r * t) + 0.62 * 8 / r * Math.sin(r * t));
}, Er = ([t, e, o]) => {
  const r = Math.max(t, e, o), n = Math.min(t, e, o), i = r - n;
  let u = 0;
  return i > 0 && (r === t ? u = (e - o) / i % 6 : r === e ? u = (o - t) / i + 2 : u = (t - e) / i + 4), [(u * 60 + 360) % 360, r > 0 ? i / r : 0];
}, gr = (t, e) => {
  const o = (t % 360 + 360) % 360 / 60, r = e, n = r * (1 - Math.abs(o % 2 - 1)), i = 1 - r, [u, a, d] = o < 1 ? [r, n, 0] : o < 2 ? [n, r, 0] : o < 3 ? [0, r, n] : o < 4 ? [0, n, r] : o < 5 ? [n, 0, r] : [r, 0, n];
  return [u + i, a + i, d + i];
}, fo = (t) => {
  const [e, o] = Er(t), r = o / ho, n = new Float32Array(co.length * 3);
  return co.forEach(([i, u], a) => {
    n.set(gr(e + i, Ue(ho * u * r, 0, 1)), a * 3);
  }), n;
}, po = (t, e, o) => {
  const r = t.createShader(e);
  return r ? (t.shaderSource(r, o), t.compileShader(r), t.getShaderParameter(r, t.COMPILE_STATUS) ? r : (t.deleteShader(r), null)) : null;
}, vr = (t, e, o) => {
  const r = po(t, t.VERTEX_SHADER, e), n = po(t, t.FRAGMENT_SHADER, o), i = t.createProgram();
  return !r || !n || !i ? null : (t.attachShader(i, r), t.attachShader(i, n), t.linkProgram(i), t.deleteShader(r), t.deleteShader(n), t.getProgramParameter(i, t.LINK_STATUS) ? i : (t.deleteProgram(i), null));
}, yr = (t, e, o) => {
  const r = {};
  for (const n of o) r[n] = t.getUniformLocation(e, n);
  return r;
}, xr = ({ surfaceRef: t, beamPosition: e = 0.6, surfaceLevel: o = 1, color: r = "#3847ff", intensity: n = 1.8, beamWidth: i = 1.5, flare: u = 1.5, spread: a = 1.5, spill: d = 1, fog: c = 0.2, dust: p = 1.6, streaks: h = 1.5, dots: g = 1, pulse: A = 1.5, speed: v = 1.5, seed: y = 3, mouseInteraction: w = !0, revealImage: P, revealRadius: B = 220, revealOpacity: M = 0.6, intro: z = !0, theme: E = "dark", paused: L = !1, dpr: F, ...D }) => {
  const _ = ne.useRef(null), Ce = ne.useRef(null), me = ne.useRef(null), Le = { surfaceRef: t, beamPosition: Ue(e, 0, 1), surfaceLevel: Ue(o, 0, 1), color: String(r), intensity: Math.max(0, n), beamWidth: Ue(i, 0.2, 5), flare: Ue(u, 0.2, 4), spread: Ue(a, 0.1, 4), spill: Math.max(0, d), fog: Math.max(0, c), dust: Math.max(0, p), streaks: Math.max(0, h), dots: Math.max(0, g), pulse: Math.max(0, A), speed: v, seed: y, mouseInteraction: w, revealImage: P, revealRadius: Math.max(1, B), revealOpacity: Ue(M, 0, 1), intro: z, theme: E, paused: L, dpr: F }, K = ne.useRef(Le);
  K.current = Le, ne.useEffect(() => {
    var fe;
    const W = _.current, U = Ce.current, l = U == null ? void 0 : U.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1, depth: !1, stencil: !1 });
    if (!W || !U || !l) return;
    const be = vr(l, hr, mr);
    if (!be) return;
    const X = yr(l, be, ["uResolution", "uDpr", "uScale", "uTime", "uBeamX", "uSurface", "uRadius", "uIntro", "uPour", "uRun", "uLens", "uReveal", "uRevealMap", "uRevealInfo", "uAtmosphere", "uAmount", "uShape", "uExtra", "uTheme", "uTint"]), ce = l.createVertexArray(), se = l.createBuffer();
    l.bindVertexArray(ce), l.bindBuffer(l.ARRAY_BUFFER, se), l.bufferData(l.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), l.STATIC_DRAW);
    const qe = l.getAttribLocation(be, "aPosition");
    l.enableVertexAttribArray(qe), l.vertexAttribPointer(qe, 2, l.FLOAT, !1, 0, 0), l.bindVertexArray(null);
    const ee = l.createTexture();
    l.bindTexture(l.TEXTURE_2D, ee), l.texImage2D(l.TEXTURE_2D, 0, l.RGBA, 1, 1, 0, l.RGBA, l.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0])), l.texParameteri(l.TEXTURE_2D, l.TEXTURE_MIN_FILTER, l.LINEAR), l.texParameteri(l.TEXTURE_2D, l.TEXTURE_MAG_FILTER, l.LINEAR), l.texParameteri(l.TEXTURE_2D, l.TEXTURE_WRAP_S, l.CLAMP_TO_EDGE), l.texParameteri(l.TEXTURE_2D, l.TEXTURE_WRAP_T, l.CLAMP_TO_EDGE);
    const ve = document.createElement("canvas");
    ve.width = 1, ve.height = 1;
    const te = ve.getContext("2d", { willReadFrequently: !0 }), J = ((fe = window.matchMedia) == null ? void 0 : fe.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, G = { time: 0, introTime: K.current.intro && !J ? 0 : At, width: 1, height: 1, ratio: 1, colorKey: "", tints: fo([0.22, 0.28, 1]), observed: null, pointer: { x: 0, y: 0, inside: !1 }, lens: { x: 0, y: 0, vx: 0, vy: 0, strength: 0, placed: !1 }, reveal: { src: "", ready: !1, width: 1, height: 1, image: null } };
    let ie = 0, j = 0, s = !0, ae = !0;
    const Se = (T) => {
      if (!te) return [0.22, 0.28, 1];
      te.clearRect(0, 0, 1, 1), te.fillStyle = "#3847ff", te.fillStyle = T, te.fillRect(0, 0, 1, 1);
      const [m, x, S] = te.getImageData(0, 0, 1, 1).data;
      return [m / 255, x / 255, S / 255];
    }, Be = (T) => {
      T.color !== G.colorKey && (G.colorKey = T.color, G.tints = fo(Se(T.color)));
    }, De = (T) => {
      const m = T.revealImage ? String(T.revealImage) : "", x = G.reveal;
      if (m === x.src || (x.src = m, x.ready = !1, x.image && (x.image.onload = null), !m)) return;
      const S = new Image();
      S.crossOrigin = "anonymous", S.decoding = "async", S.onload = () => {
        var pe, xe;
        if (!ae || x.src !== m) return;
        const k = S.naturalWidth || S.width || 1, $ = S.naturalHeight || S.height || 1, I = Math.min(1, 2048 / Math.max(k, $)), oe = document.createElement("canvas");
        oe.width = Math.max(1, Math.round(k * I)), oe.height = Math.max(1, Math.round($ * I)), (pe = oe.getContext("2d")) == null || pe.drawImage(S, 0, 0, oe.width, oe.height), l.bindTexture(l.TEXTURE_2D, ee), l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), l.texImage2D(l.TEXTURE_2D, 0, l.RGBA, l.RGBA, l.UNSIGNED_BYTE, oe), l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), x.width = oe.width, x.height = oe.height, x.ready = !0, (xe = me.current) == null || xe.call(me);
      }, S.src = m, x.image = S;
    }, Ie = (T, m, x) => {
      var k;
      const S = ((k = T.surfaceRef) == null ? void 0 : k.current) ?? null;
      if (S !== G.observed && (G.observed && Pe.unobserve(G.observed), S && Pe.observe(S), G.observed = S), S) {
        const $ = W.getBoundingClientRect(), I = S.getBoundingClientRect();
        if (I.width > 0) {
          const oe = getComputedStyle(S), pe = Math.max(parseFloat(oe.borderTopLeftRadius) || 0, parseFloat(oe.borderTopRightRadius) || 0);
          return { left: I.left - $.left, top: I.top - $.top, right: I.right - $.left, bottom: I.bottom - $.top, radius: Math.min(pe, I.width / 2, I.height / 2), real: !0 };
        }
      }
      return { left: -m * 2, top: T.surfaceLevel * x, right: m * 3, bottom: x * 3, radius: 0, real: !1 };
    }, Fe = () => {
      const T = Math.max(1, W.clientWidth), m = Math.max(1, W.clientHeight), x = K.current, S = Math.min(x.dpr || window.devicePixelRatio || 1, 2), k = Math.max(T, m) * S, $ = k > mo ? S * mo / k : S, I = Math.max(1, Math.round(T * $)), oe = Math.max(1, Math.round(m * $));
      (U.width !== I || U.height !== oe) && (U.width = I, U.height = oe), G.width = T, G.height = m, G.ratio = U.width / T, Te();
    }, Te = () => {
      const T = K.current;
      Be(T);
      const { width: m, height: x } = G, S = Math.max(0.2, Math.min(m / 585, x / 507));
      let k = Ie(T, m, x), $ = T.beamPosition * m;
      if (k.real) {
        const H = k.radius + 6;
        $ >= k.left && $ <= k.right ? $ = Ue($, k.left + H, k.right - H) : k = { left: -m * 2, top: x, right: m * 3, bottom: x * 3, radius: 0, real: !1 };
      }
      const I = -0.15 * x, oe = k.top - I + 0.3 * x, pe = G.introTime, xe = pe >= At, Je = xe ? k.top + 0.3 * x : I + oe * Math.pow(Ue(pe / _t, 0, 1), 1.3), $e = _t * Math.pow(Math.max(0, k.top - I) / oe, 1 / 1.3), le = pe - $e, it = xe ? 1 : le <= 0 ? 0 : pr(le), Qe = xe || le <= 0 ? 0 : Math.exp(-le / 0.35) * (1 - Math.exp(-le / 0.05)), Ye = T.spread * 250 * 1.3 + 80, _e = xe ? 1e5 : le <= 0 ? -40 : Ye * (1 - Math.exp(-1.15 * le)), ut = xe || le <= 0 ? 0 : Math.exp(-1.15 * le) * (1 - Math.exp(-le / 0.08)), Xe = (H) => {
        if (xe) return [1e3, 1];
        if (le <= 0) return [-H, 0];
        const V = Math.min(H, Ye * 0.97), re = -Math.log(1 - V / Ye) / 1.15, he = le - re, q = Ue((he + 0.15) / 0.8, 0, 1), Me = q * q * q * (q * (q * 6 - 15) + 10);
        return he <= 0 ? [_e - V, Me] : [1.15 * (Ye - V) * he + 260 * he * he, Me];
      }, [st, at] = Xe(($ - k.left) / S), [lt, ct] = Xe((k.right - $) / S), dt = xe ? 1 : le <= 0 ? 0.3 * fr(pe / _t) : 0.3 + 0.7 * (1 - Math.exp(-1.3 * le)), f = Number(T.seed) || 0;
      l.viewport(0, 0, U.width, U.height), l.clearColor(0, 0, 0, 0), l.clear(l.COLOR_BUFFER_BIT), l.useProgram(be), l.uniform2f(X.uResolution, m, x), l.uniform1f(X.uDpr, G.ratio), l.uniform1f(X.uScale, S), l.uniform1f(X.uTime, G.time), l.uniform1f(X.uBeamX, $), l.uniform4f(X.uSurface, k.left, k.top, k.right, k.bottom), l.uniform1f(X.uRadius, k.radius), l.uniform3f(X.uIntro, Je, it, Qe), l.uniform4f(X.uPour, st, lt, at, ct), l.uniform2f(X.uRun, _e, ut), l.uniform4f(X.uLens, G.lens.x, G.lens.y, 95 * S, G.lens.strength), De(T);
      const { reveal: b } = G, C = Math.max(m / b.width, x / b.height), R = b.width * C, Y = b.height * C;
      l.activeTexture(l.TEXTURE0), l.bindTexture(l.TEXTURE_2D, ee), l.uniform1i(X.uReveal, 0), l.uniform4f(X.uRevealMap, 1 / R, 1 / Y, (R - m) / 2 / R, (Y - x) / 2 / Y), l.uniform2f(X.uRevealInfo, T.revealRadius, b.ready ? T.revealOpacity : 0), l.uniform1f(X.uAtmosphere, dt), l.uniform4f(X.uAmount, T.intensity, T.fog, T.dust, T.streaks), l.uniform4f(X.uShape, T.beamWidth, T.flare, T.spread, T.spill), l.uniform4f(X.uExtra, T.pulse, T.dots, 34.34 + f * 7.31, 11.58 + f * 3.17), l.uniform1f(X.uTheme, T.theme === "light" ? 1 : 0), l.uniform3fv(X.uTint, G.tints), l.bindVertexArray(ce), l.drawArrays(l.TRIANGLES, 0, 3), l.bindVertexArray(null);
    }, ze = (T) => {
      if (ie = 0, !ae || !s || document.hidden) return;
      const m = K.current, x = j ? Math.min(0.05, (T - j) / 1e3) : 1 / 60;
      j = T;
      const S = !m.paused && !J;
      S && (G.time += x * m.speed);
      const k = G.introTime < At;
      k && (G.introTime = Math.min(At, G.introTime + x));
      const { pointer: $, lens: I } = G, oe = m.mouseInteraction && $.inside && !J;
      oe && !I.placed && (I.x = $.x, I.y = $.y, I.vx = 0, I.vy = 0, I.placed = !0);
      const pe = 120 * ($.x - I.x) - 19 * I.vx, xe = 120 * ($.y - I.y) - 19 * I.vy;
      I.vx += pe * x, I.vy += xe * x, I.x += I.vx * x, I.y += I.vy * x;
      const Je = oe ? 1 : 0;
      I.strength += (Je - I.strength) * (1 - Math.exp(-x / (Je > I.strength ? 0.3 : 0.55))), I.strength < 1e-3 && !oe && (I.placed = !1), Te();
      const $e = Math.abs(G.lens.strength - (m.mouseInteraction && G.pointer.inside ? 1 : 0)) > 2e-3 || Math.hypot(G.lens.vx, G.lens.vy) > 0.5;
      S || k || $e ? ie = requestAnimationFrame(ze) : j = 0;
    }, ye = () => {
      !ie && ae && s && !document.hidden && (ie = requestAnimationFrame(ze));
    }, Ze = (T) => {
      const m = W.getBoundingClientRect(), x = T.clientX - m.left, S = T.clientY - m.top;
      G.pointer.x = x, G.pointer.y = S, G.pointer.inside = x >= 0 && S >= 0 && x <= m.width && S <= m.height, ye();
    }, de = () => {
      G.pointer.inside = !1, ye();
    }, ue = () => {
      j = 0, ye();
    }, Pe = new ResizeObserver(Fe);
    Pe.observe(W);
    const Ae = new IntersectionObserver((T) => {
      s = T.some((m) => m.isIntersecting), s && (j = 0, ye());
    });
    return Ae.observe(W), window.addEventListener("pointermove", Ze, { passive: !0 }), document.documentElement.addEventListener("pointerleave", de), document.addEventListener("visibilitychange", ue), Fe(), ye(), me.current = () => {
      ie || Te(), ye();
    }, () => {
      ae = !1, cancelAnimationFrame(ie), me.current = null, Pe.disconnect(), Ae.disconnect(), window.removeEventListener("pointermove", Ze), document.documentElement.removeEventListener("pointerleave", de), document.removeEventListener("visibilitychange", ue), l.deleteTexture(ee), l.deleteBuffer(se), l.deleteVertexArray(ce), l.deleteProgram(be);
    };
  }, []), ne.useEffect(() => {
    var W;
    (W = me.current) == null || W.call(me);
  });
  const { className: Q = "", ...Z } = D;
  return Ve.jsx("div", { ref: _, className: `laser-flow-container${Q ? ` ${Q}` : ""}`, ...Z, children: Ve.jsx("canvas", { ref: Ce, className: "laser-flow-canvas", "aria-hidden": "true" }) });
};
function br({ page: t }) {
  const e = ne.useRef(t.querySelector(".project-laser-surface"));
  return Ve.jsx("div", { className: "project-laser-stage", children: Ve.jsx(xr, { surfaceRef: e, beamPosition: 0.6, color: "#193ee8", intensity: 1.8, flare: 1.5, spread: 1.5, spill: 1, fog: 0.2, dust: 1.6, revealRadius: 260, revealOpacity: 0, pulse: 1.4 }) });
}
const Eo = 2400, Nt = 5, wt = 2.6, gt = 7.5, Io = 0.56, Yt = 24, Ar = { focus: 0, part: 1, none: 2 }, wr = { dots: 0, dashes: 0.45, lines: 1 }, Cr = { depth: 0, along: 1, across: 2 }, Fr = [0, 0.75, 0.35], go = [[0, 0, 0, 0], [1.9, -4.6, -0.08, 2.4], [-1.05, 2, 0.12, 4.1]], Sr = [1, 0.5, 0.55], Br = Math.PI / 180, Dr = 1 / (2 * Math.tan(Io / 2)), nt = `#version 300 es
precision highp float;
`, Tr = `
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
  float x = s * ${Yt.toFixed(1)};
  float y = uWaves * (0.52 * sin(x * 0.43 + t * 0.31 + ph) + 0.26 * sin(x * 0.79 - t * 0.23 + 1.3 + ph * 0.7)) + uPlace.x + x * uPlace.z;
  float z = uWaves * 0.65 * sin(x * 0.33 + t * 0.19 + 0.7 + ph * 1.3) + uPlace.y;
  return vec3(x, y, z);
}

float twistAt(float s, float layer) {
  float x = s * ${Yt.toFixed(1)};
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
`, Mr = `${nt}
${Tr}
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
  float focalPx = uViewport.y * ${Dr.toFixed(5)} / max(depth, 0.1);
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
}`, Rr = `${nt}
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
}`, vo = `${nt}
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
}`, Ct = `${nt}
out vec2 vUv;
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}`, Lr = `${nt}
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
}`, qr = `${nt}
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
}`, Pr = `${nt}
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
}`, kr = `${nt}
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
}`, Ir = ["uTime", "uTwist", "uRoll", "uWaves", "uWidth", "uRibbon", "uOrient", "uScale", "uPlace", "uVolume"], _r = [...Ir, "uViewProj", "uEye", "uViewport", "uDpr", "uFibers", "uDots", "uFlow", "uSize", "uFocus", "uDof", "uMaxCoc", "uFocal", "uIntro", "uPulse", "uHover", "uPart", "uDotLength", "uSparkle", "uDepthSpread", "uGain", "uTips", "uTint", "uGradient", "uFold", "uGlowColor", "uLineColor", "uSecondaryColor"], Nr = ["uViewProj", "uViewport", "uDpr", "uTime", "uSize", "uFocus", "uDof", "uMaxCoc", "uFocal", "uIntro", "uSparkle", "uScale", "uGradient", "uGain", "uGlowColor", "uLineColor", "uSecondaryColor"], zt = ["uSource", "uTexel"], zr = ["uScene", "uBloom", "uGlow", "uBrightness", "uLightMode", "uGrain", "uVignette", "uFrame", "uView", "uDpr"], ge = (t, e, o) => Math.min(o, Math.max(e, t)), yo = (t, e, o) => {
  const r = t.createShader(e);
  return r ? (t.shaderSource(r, o), t.compileShader(r), t.getShaderParameter(r, t.COMPILE_STATUS) ? r : (t.deleteShader(r), null)) : null;
}, ht = (t, e, o, r) => {
  const n = yo(t, t.VERTEX_SHADER, e), i = yo(t, t.FRAGMENT_SHADER, o), u = t.createProgram();
  if (!n || !i || !u) return null;
  if (t.attachShader(u, n), t.attachShader(u, i), t.linkProgram(u), t.deleteShader(n), t.deleteShader(i), !t.getProgramParameter(u, t.LINK_STATUS))
    return t.deleteProgram(u), null;
  const a = {};
  for (const d of r) a[d] = t.getUniformLocation(u, d);
  return { program: u, uniforms: a };
}, Or = (t, e, o, r) => {
  const n = 1 / Math.tan(t / 2), i = 1 / (o - r);
  return [n / e, 0, 0, 0, 0, n, 0, 0, 0, 0, (r + o) * i, -1, 0, 0, 2 * r * o * i, 0];
}, Wr = (t, e) => {
  const o = new Array(16);
  for (let r = 0; r < 4; r += 1)
    for (let n = 0; n < 4; n += 1)
      o[r * 4 + n] = t[n] * e[r * 4] + t[4 + n] * e[r * 4 + 1] + t[8 + n] * e[r * 4 + 2] + t[12 + n] * e[r * 4 + 3];
  return o;
}, Hr = (t, e, o) => {
  const r = Math.cos(t), n = Math.sin(t), i = Math.cos(e), u = Math.sin(e), a = Math.cos(o), d = Math.sin(o), c = [r, 0, -n, 0, 1, 0, n, 0, r], p = [1, 0, 0, 0, i, u, 0, -u, i], h = [a, d, 0, -d, a, 0, 0, 0, 1], g = (A, v) => {
    const y = new Array(9);
    for (let w = 0; w < 3; w += 1)
      for (let P = 0; P < 3; P += 1)
        y[w * 3 + P] = A[P] * v[w * 3] + A[3 + P] * v[w * 3 + 1] + A[6 + P] * v[w * 3 + 2];
    return y;
  };
  return g(h, g(p, c));
}, Ur = (t, e) => [t[0] * e[0] + t[3] * e[1] + t[6] * e[2], t[1] * e[0] + t[4] * e[1] + t[7] * e[2], t[2] * e[0] + t[5] * e[1] + t[8] * e[2]], Gr = ({ glowColor: t = "#8b5cf6", lineColor: e, secondaryColor: o, gradient: r = "depth", speed: n = 0.5, scale: i = 1, rotation: u = 18, rollSpeed: a = 0.15, layers: d = 3, waves: c = 1, twist: p = 1.2, threads: h = 72, volume: g = 0.7, spread: A = 1, density: v = 1, thickness: y = 1, flow: w = 0.4, fiberStyle: P = "dots", tips: B = 0, foldGlow: M = 1, perspective: z = 0.65, depthOfField: E = 0.85, focusDepth: L = 0, particles: F = 0.5, sparkle: D = 0.5, glow: _ = 0.8, brightness: Ce = 1, vignette: me = 0.3, grain: Le = 0.06, mouseInteraction: K = !0, hoverEffect: Q = "focus", mouseStrength: Z = 1, pulseOnClick: W = !0, intro: U = !0, lightMode: l = !1, paused: be = !1, dpr: X, ...ce }) => {
  const se = ne.useRef(null), qe = ne.useRef(null), ee = ne.useRef(null), ve = { glowColor: String(t), lineColor: e ? String(e) : "", secondaryColor: o ? String(o) : "", gradient: Cr[r] ?? 0, speed: Math.max(0, n), scale: ge(i, 0.3, 3), rotation: u * Br, rollSpeed: a, layers: ge(Math.round(d), 1, 3), waves: Math.max(0, c), twist: Math.max(0, p), threads: ge(Math.round(h), 6, 180), volume: ge(g, 0, 2), spread: ge(A, 0.2, 3), density: ge(v, 0.2, 3), thickness: ge(y, 0.2, 4), flow: w, dotLength: wr[P] ?? 0, tips: ge(B, 0, 1), foldGlow: ge(M, 0, 3), perspective: ge(z, 0, 1), depthOfField: ge(E, 0, 2), focusDepth: ge(L, -1, 1), particles: ge(F, 0, 2), sparkle: ge(D, 0, 2), glow: Math.max(0, _), brightness: Math.max(0, Ce), vignette: ge(me, 0, 1), grain: Math.max(0, Le), mouseInteraction: K, hover: Ar[Q] ?? 0, mouseStrength: Math.max(0, Z), pulseOnClick: W, intro: U, lightMode: l, paused: be, dpr: X }, te = ne.useRef(ve);
  te.current = ve, ne.useEffect(() => {
    var dt;
    const ie = se.current, j = qe.current, s = j == null ? void 0 : j.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1, depth: !1, stencil: !1 });
    if (!ie || !j || !s) return;
    const ae = !!s.getExtension("EXT_color_buffer_float"), Se = ht(s, Mr, vo, _r), Be = ht(s, Rr, vo, Nr), De = ht(s, Ct, Lr, zt), Ie = ht(s, Ct, qr, zt), Fe = ht(s, Ct, Pr, zt), Te = ht(s, Ct, kr, zr);
    if (!Se || !Be || !De || !Ie || !Fe || !Te) return;
    const ze = ae ? s.RGBA16F : s.RGBA8, ye = () => ({ texture: null, framebuffer: s.createFramebuffer(), width: 0, height: 0 }), Ze = (f, b, C) => {
      if (f.texture && f.width === b && f.height === C) return;
      f.texture && s.deleteTexture(f.texture);
      const R = s.createTexture();
      s.bindTexture(s.TEXTURE_2D, R), s.texStorage2D(s.TEXTURE_2D, 1, ze, b, C), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_MIN_FILTER, s.LINEAR), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_MAG_FILTER, s.LINEAR), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_WRAP_S, s.CLAMP_TO_EDGE), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_WRAP_T, s.CLAMP_TO_EDGE), s.bindFramebuffer(s.FRAMEBUFFER, f.framebuffer), s.framebufferTexture2D(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, R, 0), f.texture = R, f.width = b, f.height = C;
    }, de = ye(), ue = Array.from({ length: Nt }, ye), Pe = s.createVertexArray(), Ae = document.createElement("canvas");
    Ae.width = 1, Ae.height = 1;
    const fe = Ae.getContext("2d", { willReadFrequently: !0 }), T = ((dt = window.matchMedia) == null ? void 0 : dt.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, m = { time: 0, roll: 0, flow: 0, frame: 0, intro: te.current.intro && !T ? 0 : wt, width: 1, height: 1, fit: 1, colorKey: "", glow: [0.55, 0.36, 0.96], line: [1, 0.85, 0.98], secondary: [0.44, 0.29, 0.77], pointer: { x: 0, y: 0, inside: !1 }, hover: { x: 0, y: 0, presence: 0, placed: !1 }, look: { x: 0, y: 0, vx: 0, vy: 0 }, focus: gt + te.current.focusDepth * 3, pulse: { s: 0, age: 9, strength: 0, ribbon: 0 }, camera: null };
    let x = 0, S = 0, k = !0, $ = !0;
    const I = (f, b) => {
      if (!fe || !f) return b;
      const C = /^[0-9a-f]{3,8}$/i.test(f) ? `#${f}` : f;
      fe.clearRect(0, 0, 1, 1), fe.fillStyle = "#000000", fe.fillStyle = C, fe.fillRect(0, 0, 1, 1);
      const [R, Y, H] = fe.getImageData(0, 0, 1, 1).data;
      return [R / 255, Y / 255, H / 255];
    }, oe = (f) => {
      const b = `${f.glowColor}|${f.lineColor}|${f.secondaryColor}|${f.lightMode}`;
      b !== m.colorKey && (m.colorKey = b, m.glow = I(f.glowColor, [0.55, 0.36, 0.96]), m.secondary = f.secondaryColor ? I(f.secondaryColor, m.glow) : m.glow.map((C) => C * 0.8), f.lineColor ? m.line = I(f.lineColor, m.glow) : m.line = f.lightMode ? m.glow : m.glow.map((C) => C + (1 - C) * 0.72));
    }, pe = (f, b, C, R) => {
      const Y = go[C], H = Y[3], V = f * Yt, re = R * (0.52 * Math.sin(V * 0.43 + b * 0.31 + H) + 0.26 * Math.sin(V * 0.79 - b * 0.23 + 1.3 + H * 0.7)) + Y[0] + V * Y[2], he = R * 0.65 * Math.sin(V * 0.33 + b * 0.19 + 0.7 + H * 1.3) + Y[1];
      return [V, re, he];
    }, xe = (f) => {
      const b = m.width / Math.max(m.height, 1), C = [0, 0, gt], R = Or(Io, b, 0.1, 60), Y = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -C[0], -C[1], -C[2], 1], H = Hr(f.perspective * 0.85 + m.look.x * 0.22, 0.12 - m.look.y * 0.14, f.rotation);
      return { eye: C, viewProj: Wr(R, Y), orient: H };
    }, Je = (f, b) => {
      const C = f.viewProj, R = C[0] * b[0] + C[4] * b[1] + C[8] * b[2] + C[12], Y = C[1] * b[0] + C[5] * b[1] + C[9] * b[2] + C[13], H = C[3] * b[0] + C[7] * b[1] + C[11] * b[2] + C[15];
      return { x: (R / H * 0.5 + 0.5) * m.width, y: (0.5 - Y / H * 0.5) * m.height, depth: H };
    }, $e = (f, b, C) => {
      const R = m.camera;
      if (!R) return null;
      let Y = null;
      for (let H = 0; H < f.layers; H += 1)
        for (let V = 0; V <= 96; V += 1) {
          const re = V / 96 - 0.5, he = pe(re, m.time, H, f.waves).map((Ee) => Ee * f.scale * m.fit), q = Ur(R.orient, he), Me = Je(R, q), Ne = Math.hypot(Me.x - b, Me.y - C);
          (!Y || Ne < Y.gap) && (Y = { gap: Ne, s: re, ribbon: H, depth: Me.depth });
        }
      return Y;
    }, le = () => {
      const f = te.current, b = Math.max(1, ie.clientWidth), C = Math.max(1, ie.clientHeight), R = Math.min(f.dpr || window.devicePixelRatio || 1, 2), Y = Math.max(b, C) * R, H = Y > Eo ? R * Eo / Y : R, V = Math.max(1, Math.round(b * H)), re = Math.max(1, Math.round(C * H));
      (j.width !== V || j.height !== re) && (j.width = V, j.height = re), m.width = b, m.height = C, m.fit = ge(b / C / 1.5, 0.6, 1), Qe();
    }, it = (f, b, C, R) => {
      s.bindFramebuffer(s.FRAMEBUFFER, b.framebuffer), s.viewport(0, 0, b.width, b.height), s.useProgram(f.program), s.activeTexture(s.TEXTURE0), s.bindTexture(s.TEXTURE_2D, C.texture), s.uniform1i(f.uniforms.uSource, 0), s.uniform2f(f.uniforms.uTexel, R[0], R[1]), s.drawArrays(s.TRIANGLES, 0, 3);
    }, Qe = () => {
      const f = te.current;
      oe(f);
      const b = xe(f);
      m.camera = b;
      const C = j.height / Math.max(m.height, 1), R = f.paused || T ? 1 : ge(m.intro / wt, 0, 1), Y = 1 - (1 - R) * (1 - R) * (1 - R);
      Ze(de, j.width, j.height), s.bindVertexArray(Pe), s.bindFramebuffer(s.FRAMEBUFFER, de.framebuffer), s.viewport(0, 0, j.width, j.height), s.clearColor(0, 0, 0, 0), s.clear(s.COLOR_BUFFER_BIT), s.enable(s.BLEND), s.blendFunc(s.ONE, s.ONE);
      const H = Math.round(260 * f.density), V = 22 * ge(Math.sqrt(56e3 / (f.threads * H * f.layers)), 0.45, 1), re = Math.max(0.8 * f.thickness, 0.45) ** 2 / 0.64, he = Math.pow(f.threads / 72 * f.density * re, -0.75);
      s.useProgram(Se.program);
      const q = Se.uniforms;
      s.uniform1f(q.uTime, m.time), s.uniform1f(q.uTwist, f.twist), s.uniform1f(q.uRoll, m.roll), s.uniform1f(q.uWaves, f.waves), s.uniform1f(q.uWidth, 0.62 * f.spread), s.uniformMatrix3fv(q.uOrient, !1, b.orient), s.uniform1f(q.uScale, f.scale * m.fit), s.uniformMatrix4fv(q.uViewProj, !1, b.viewProj), s.uniform3f(q.uEye, b.eye[0], b.eye[1], b.eye[2]), s.uniform2f(q.uViewport, j.width, j.height), s.uniform1f(q.uDpr, C), s.uniform1f(q.uFibers, f.threads), s.uniform1f(q.uDots, H), s.uniform1f(q.uFlow, m.flow), s.uniform1f(q.uSize, 1.6 * f.thickness), s.uniform1f(q.uFocus, m.focus), s.uniform1f(q.uDof, f.depthOfField), s.uniform1f(q.uMaxCoc, V), s.uniform1f(q.uFocal, gt), s.uniform1f(q.uIntro, Y), s.uniform4f(q.uPulse, m.pulse.s, m.pulse.age, m.pulse.strength, m.pulse.ribbon), s.uniform4f(q.uHover, m.hover.x * C, (m.height - m.hover.y) * C, 140 * C, m.hover.presence * f.mouseStrength), s.uniform1f(q.uPart, f.hover === 1 ? 1 : 0), s.uniform1f(q.uDotLength, f.dotLength), s.uniform1f(q.uSparkle, f.sparkle), s.uniform1f(q.uDepthSpread, 0.12), s.uniform1f(q.uVolume, f.volume), s.uniform3f(q.uGlowColor, m.glow[0], m.glow[1], m.glow[2]), s.uniform3f(q.uLineColor, m.line[0], m.line[1], m.line[2]), s.uniform3f(q.uSecondaryColor, m.secondary[0], m.secondary[1], m.secondary[2]), s.uniform1f(q.uTips, f.tips), s.uniform1f(q.uGradient, f.gradient), s.uniform1f(q.uFold, f.foldGlow);
      for (let N = 0; N < f.layers; N += 1) {
        const Oe = go[N];
        s.uniform1f(q.uRibbon, N), s.uniform4f(q.uPlace, Oe[0], Oe[1], Oe[2], Oe[3]), s.uniform1f(q.uGain, Sr[N] * he), s.uniform1f(q.uTint, Fr[N]), s.drawArraysInstanced(s.TRIANGLE_STRIP, 0, 4, f.threads * H);
      }
      const Me = Math.round(420 * f.particles);
      if (Me > 0) {
        s.useProgram(Be.program);
        const N = Be.uniforms;
        s.uniformMatrix4fv(N.uViewProj, !1, b.viewProj), s.uniform2f(N.uViewport, j.width, j.height), s.uniform1f(N.uDpr, C), s.uniform1f(N.uTime, m.time), s.uniform1f(N.uSize, 2.2 * f.thickness), s.uniform1f(N.uFocus, m.focus), s.uniform1f(N.uDof, f.depthOfField), s.uniform1f(N.uMaxCoc, 22), s.uniform1f(N.uFocal, gt), s.uniform1f(N.uIntro, Y), s.uniform1f(N.uSparkle, f.sparkle), s.uniform1f(N.uScale, f.scale * m.fit), s.uniform1f(N.uGradient, f.gradient), s.uniform1f(N.uGain, 1 / f.thickness), s.uniform3f(N.uGlowColor, m.glow[0], m.glow[1], m.glow[2]), s.uniform3f(N.uLineColor, m.line[0], m.line[1], m.line[2]), s.uniform3f(N.uSecondaryColor, m.secondary[0], m.secondary[1], m.secondary[2]), s.drawArraysInstanced(s.TRIANGLE_STRIP, 0, 4, Me);
      }
      s.disable(s.BLEND);
      const Ne = f.glow > 1e-3 && !f.lightMode;
      if (s.bindVertexArray(Pe), Ne) {
        ue.forEach((N, Oe) => {
          Ze(N, Math.max(1, Math.round(j.width / 2 ** (Oe + 1))), Math.max(1, Math.round(j.height / 2 ** (Oe + 1))));
        }), it(De, ue[0], de, [0.5 / de.width, 0.5 / de.height]);
        for (let N = 1; N < Nt; N += 1)
          it(Ie, ue[N], ue[N - 1], [1 / ue[N - 1].width, 1 / ue[N - 1].height]);
        s.enable(s.BLEND), s.blendFunc(s.ONE, s.ONE);
        for (let N = Nt - 1; N > 0; N -= 1)
          it(Fe, ue[N - 1], ue[N], [0.5 / ue[N].width, 0.5 / ue[N].height]);
        s.disable(s.BLEND);
      }
      s.bindFramebuffer(s.FRAMEBUFFER, null), s.viewport(0, 0, j.width, j.height), s.clearColor(0, 0, 0, 0), s.clear(s.COLOR_BUFFER_BIT), s.useProgram(Te.program);
      const Ee = Te.uniforms;
      s.activeTexture(s.TEXTURE0), s.bindTexture(s.TEXTURE_2D, de.texture), s.activeTexture(s.TEXTURE1), s.bindTexture(s.TEXTURE_2D, Ne ? ue[0].texture : de.texture), s.uniform1i(Ee.uScene, 0), s.uniform1i(Ee.uBloom, 1), s.uniform1f(Ee.uGlow, Ne ? f.glow : 0), s.uniform1f(Ee.uBrightness, f.brightness), s.uniform1f(Ee.uLightMode, f.lightMode ? 1 : 0), s.uniform1f(Ee.uGrain, f.grain), s.uniform1f(Ee.uVignette, f.vignette), s.uniform1f(Ee.uFrame, m.frame % 977), s.uniform2f(Ee.uView, j.width, j.height), s.uniform1f(Ee.uDpr, C), s.drawArrays(s.TRIANGLES, 0, 3), s.activeTexture(s.TEXTURE1), s.bindTexture(s.TEXTURE_2D, null), s.activeTexture(s.TEXTURE0), s.bindTexture(s.TEXTURE_2D, null), s.bindVertexArray(null);
    }, Ye = (f) => {
      if (x = 0, !$ || !k || document.hidden) return;
      const b = te.current, C = S ? (f - S) / 1e3 : 1 / 60, R = Math.min(0.05, C);
      S = f;
      const Y = !b.paused && !T;
      Y ? (m.frame += 1, m.time += R * b.speed, m.roll += R * b.speed * b.rollSpeed, m.flow += R * b.flow * 12, m.intro += Math.min(C, 1)) : m.intro < wt && (m.intro = wt), m.pulse.age += R, m.pulse.strength = Math.max(0, 1 - m.pulse.age / 1.8) ** 2;
      const { pointer: H, hover: V, look: re } = m, he = b.mouseInteraction && H.inside && !T;
      he && !V.placed && (V.x = H.x, V.y = H.y, V.placed = !0), V.x += (H.x - V.x) * (1 - Math.exp(-R / 0.08)), V.y += (H.y - V.y) * (1 - Math.exp(-R / 0.08));
      const q = he ? 1 : 0;
      V.presence += (q - V.presence) * (1 - Math.exp(-R / (q > V.presence ? 0.3 : 0.6))), !he && V.presence < 1e-3 && (V.placed = !1);
      const Me = he ? (H.x / m.width - 0.5) * 0.5 : 0, Ne = he ? (0.5 - H.y / m.height) * 0.5 : 0;
      re.vx += (30 * (Me - re.x) - 11 * re.vx) * R, re.vy += (30 * (Ne - re.y) - 11 * re.vy) * R, re.x += re.vx * R, re.y += re.vy * R;
      const Ee = gt + b.focusDepth * 3;
      let N = Ee;
      if (he && b.hover === 0) {
        const xt = $e(b, V.x, V.y);
        xt && (N = Ee + (xt.depth - Ee) * V.presence * Math.min(1, b.mouseStrength));
      }
      m.focus += (N - m.focus) * (1 - Math.exp(-R / 0.35)), Qe();
      const Oe = Math.abs(q - V.presence) > 2e-3 || Math.abs(Me - re.x) > 2e-4 || Math.abs(Ne - re.y) > 2e-4 || Math.abs(N - m.focus) > 1e-3 || m.pulse.strength > 1e-3;
      Y || Oe ? x = requestAnimationFrame(Ye) : S = 0;
    }, _e = () => {
      !x && $ && k && !document.hidden && (x = requestAnimationFrame(Ye));
    }, ut = (f) => {
      const b = ie.getBoundingClientRect(), C = f.clientX - b.left, R = f.clientY - b.top;
      m.pointer.x = C, m.pointer.y = R, m.pointer.inside = C >= 0 && R >= 0 && C <= b.width && R <= b.height, _e();
    }, Xe = (f) => {
      const b = te.current;
      if (!b.mouseInteraction || !b.pulseOnClick || f.button !== 0 || T || f.target instanceof Element && f.target.closest('a, button, input, textarea, select, label, [role="button"]')) return;
      const C = ie.getBoundingClientRect(), R = f.clientX - C.left, Y = f.clientY - C.top;
      if (R < 0 || Y < 0 || R > C.width || Y > C.height) return;
      const H = $e(b, R, Y);
      H && (m.pulse = { s: H.s, age: 0, strength: 1, ribbon: H.ribbon }), _e();
    }, st = () => {
      m.pointer.inside = !1, _e();
    }, at = () => {
      S = 0, _e();
    }, lt = new ResizeObserver(le);
    lt.observe(ie);
    const ct = new IntersectionObserver((f) => {
      k = f.some((b) => b.isIntersecting), k && (S = 0, _e());
    });
    return ct.observe(ie), window.addEventListener("pointermove", ut, { passive: !0 }), window.addEventListener("pointerdown", Xe), document.documentElement.addEventListener("pointerleave", st), document.addEventListener("visibilitychange", at), le(), _e(), ee.current = () => {
      x || Qe(), _e();
    }, () => {
      $ = !1, cancelAnimationFrame(x), ee.current = null, lt.disconnect(), ct.disconnect(), window.removeEventListener("pointermove", ut), window.removeEventListener("pointerdown", Xe), document.documentElement.removeEventListener("pointerleave", st), document.removeEventListener("visibilitychange", at), s.deleteVertexArray(Pe), [de, ...ue].forEach((f) => {
        f.texture && s.deleteTexture(f.texture), s.deleteFramebuffer(f.framebuffer);
      }), [Se, Be, De, Ie, Fe, Te].forEach((f) => s.deleteProgram(f.program));
    };
  }, []), ne.useEffect(() => {
    var ie;
    (ie = ee.current) == null || ie.call(ee);
  });
  const { className: J = "", ...G } = ce;
  return Ve.jsx("div", { ref: se, className: `ghost-fibers-container${J ? ` ${J}` : ""}`, ...G, children: Ve.jsx("canvas", { ref: qe, className: "ghost-fibers-canvas", "aria-hidden": "true" }) });
};
let He = null;
const xo = ["a[href]", "button:not([disabled])", "input:not([disabled])", "select:not([disabled])", "textarea:not([disabled])", '[tabindex]:not([tabindex="-1"])'].join(","), tt = (t, e, o) => {
  t.getAttribute(e) !== o && t.setAttribute(e, o);
}, Ft = (t) => {
  if (t.tabIndex < 0 || t.closest("[inert]") || t.getAttribute("aria-disabled") === "true") return !1;
  const e = window.getComputedStyle(t);
  return e.display !== "none" && e.visibility !== "hidden" && t.getClientRects().length > 0;
};
function jr() {
  const t = document.querySelector(".header");
  if ((He == null ? void 0 : He.header) === t && (t != null && t.isConnected))
    return He.sync(), He.destroy;
  if (He == null || He.destroy(), !t) return () => {
  };
  const e = t.querySelector(".header-dropdown"), o = t.querySelector(".header-menu"), r = t.querySelector(".header-menu-list"), n = Array.from(t.querySelectorAll(".header-menu-toggle"));
  if (!e || !o || !n.length) return () => {
  };
  e.id || (e.id = "personal-navigation-dropdown"), tt(e, "aria-label", "网站导航");
  const i = window.matchMedia("(max-width: 767px)");
  let u = !1, a = !1, d = !1, c = !1, p = null, h = n[0];
  const g = () => t.classList.contains("on-open-nav") || o.classList.contains("active") || n.some((M) => M.classList.contains("active")), A = () => {
    const M = h != null && h.isConnected && Ft(h) ? h : n.find(Ft);
    M == null || M.focus({ preventScroll: !0 });
  }, v = () => {
    const M = g(), z = !i.matches && t.classList.contains("show-menu") && !M;
    n.forEach((E) => {
      tt(E, "type", "button"), tt(E, "aria-controls", e.id), tt(E, "aria-expanded", String(M)), tt(E, "aria-label", M ? "关闭导航菜单" : "打开导航菜单"), tt(E, "tabindex", z ? "-1" : "0");
    }), !M && u && !c && (d || e.contains(document.activeElement)) && A(), e.inert = !M, tt(e, "aria-hidden", String(!M)), r && (r.inert = !z, tt(r, "aria-hidden", String(!z))), M && !u && a && (p = window.requestAnimationFrame(() => {
      var E;
      p = null, g() && t.isConnected && ((E = Array.from(e.querySelectorAll(xo)).find(Ft)) == null || E.focus({ preventScroll: !0 }));
    })), M || (d = !1, u && (c = !1)), u = M;
  }, y = (M) => {
    var E, L, F, D;
    const z = (L = (E = M.target).closest) == null ? void 0 : L.call(E, ".header-menu-toggle");
    if (z && t.contains(z))
      h = z, g() || (a = M.detail === 0, c = !1);
    else if (g()) {
      const _ = (D = (F = M.target).closest) == null ? void 0 : D.call(F, "a[href]");
      c = !!(_ && /^https?:$/.test(_.protocol));
    }
  }, w = (M) => {
    if (!g()) return;
    if (M.key === "Escape") {
      M.preventDefault(), M.stopPropagation(), d = !0, c = !1, (h != null && h.isConnected ? h : n[0]).click();
      return;
    }
    if (M.key !== "Tab" || !i.matches) return;
    const z = [...n, ...e.querySelectorAll(xo)].filter(Ft);
    if (!z.length) return;
    const E = z.indexOf(document.activeElement);
    (E < 0 || M.shiftKey && E === 0 || !M.shiftKey && E === z.length - 1) && (M.preventDefault(), z[M.shiftKey ? z.length - 1 : 0].focus({ preventScroll: !0 }));
  }, P = new MutationObserver(v);
  P.observe(t, { attributes: !0, attributeFilter: ["class"], childList: !0, subtree: !0 }), t.addEventListener("click", y, !0), document.addEventListener("keydown", w, !0), i.addEventListener("change", v);
  const B = { header: t, sync: v, destroy() {
    P.disconnect(), t.removeEventListener("click", y, !0), document.removeEventListener("keydown", w, !0), i.removeEventListener("change", v), p !== null && window.cancelAnimationFrame(p), He === B && (He = null);
  } };
  return He = B, v(), B.destroy;
}
function Vr(t) {
  const e = t.querySelector(".career-hero-description .txt"), o = t.querySelector(".career-hero-button"), r = o == null ? void 0 : o.querySelector(".btn"), n = t.querySelector("#career-history");
  if (!e || !r || !n) return () => {
  };
  const i = e.textContent, u = window.matchMedia("(prefers-reduced-motion: reduce)");
  let a = !1, d, c, p, h = 0, g = 0;
  const A = async (w = !1) => {
    var M, z, E, L;
    const P = ++g;
    if ((M = d == null ? void 0 : d.animation) == null || M.kill(), e.textContent = i, e.removeAttribute("style"), u.matches) return;
    const B = new rr({ el: e, isDisableRevert: !0, paused: !0 });
    if (d = B, await Promise.resolve(), a || P !== g) {
      (z = B.animation) == null || z.kill();
      return;
    }
    w ? (E = B.animation) == null || E.delay(0.1).play() : (L = B.animation) == null || L.progress(1).pause();
  }, v = (w) => {
    if (w.button !== 0 || w.metaKey || w.ctrlKey || w.shiftKey || w.altKey) return;
    w.preventDefault();
    const P = () => n.focus({ preventScroll: !0 });
    Ke.lenis ? Ke.scrollTo(n, { immediate: u.matches, onComplete: P }) : (n.scrollIntoView({ behavior: u.matches ? "instant" : "smooth", block: "start" }), P());
  }, y = () => {
    var w;
    (w = c == null ? void 0 : c.animation) == null || w.progress(1).kill(), A();
  };
  return o.addEventListener("click", v), u.addEventListener("change", y), document.fonts.ready.then(async () => {
    a || !t.isConnected || (await A(!0), !(a || !t.isConnected) && (u.matches || (c = new or({ el: r, from: { y: 10 * parseFloat(getComputedStyle(document.documentElement).fontSize) }, paused: !0 }), c.animation.delay(0.2).play()), t.classList.add("career-content-ready"), h = e.getBoundingClientRect().width, p = new ResizeObserver(() => {
      const w = e.getBoundingClientRect().width;
      Math.abs(w - h) < 0.5 || (h = w, A());
    }), p.observe(e)));
  }), () => {
    var w, P;
    a = !0, g++, p == null || p.disconnect(), (w = d == null ? void 0 : d.animation) == null || w.kill(), (P = c == null ? void 0 : c.animation) == null || P.kill(), o.removeEventListener("click", v), u.removeEventListener("change", y);
  };
}
const _o = (t, e = 0, o = 1) => Math.min(o, Math.max(e, t)), Ot = (t) => {
  const e = _o(t);
  return e * e * (3 - 2 * e);
};
function Xr(t) {
  const e = t.querySelector(".career-timeline"), o = e == null ? void 0 : e.querySelector(".career-timeline-tube");
  if (!o) return () => {
  };
  const r = [...e.querySelectorAll(".career-timeline-entry")], n = matchMedia("(prefers-reduced-motion: reduce)"), i = matchMedia("(pointer: coarse)");
  let u, a = [], d = 0, c = 0, p = !1, h = 0, g = !1, A = !1, v = 0.5, y = 0.58, w = 0, P = 0;
  const B = (K) => {
    let Q = 0, Z = 1;
    for (let W = 0; W < 18; W++) {
      const U = (Q + Z) / 2;
      ro(U, d, c).y < K ? Q = U : Z = U;
    }
    return (Q + Z) / 2;
  }, M = (K) => {
    if (h = 0, g || !p || document.hidden) return;
    const Q = o.getBoundingClientRect(), Z = innerHeight, W = Ot(-e.getBoundingClientRect().top / (Z * 0.35)), U = A && !i.matches ? _o(y, 0.16, 0.9) * Z : Z * 0.61, l = B(U - Q.top), be = Math.min(K - P || 16.7, 80);
    P = K, w = n.matches ? l : w + (l - w) * (1 - Math.exp(-be / 125)), u == null || u.setProgress(n.matches ? 1 : w, v, y), e.style.setProperty("--timeline-progress", w.toFixed(4)), r.forEach((X, ce) => {
      const se = a[ce];
      if (!se) return;
      const qe = Q.top + se.y, ee = Ot((w - se.t + 0.075) / 0.12), ve = n.matches ? 0 : Ot((Z * 0.31 - qe) / (Z * 0.4)) * W, te = X.matches(":hover, :focus-within"), J = te || n.matches ? 1 : (0.74 + 0.26 * ee) * (1 - ve);
      X.style.setProperty("--node-opacity", J.toFixed(3)), X.style.setProperty("--node-blur", `${te ? 0 : (ve * 8).toFixed(2)}px`), X.style.setProperty("--node-scale", te ? 1 : (1 - ve * 0.16).toFixed(3)), X.style.setProperty("--node-recede", `${te ? 0 : (-ve * 44).toFixed(2)}px`), X.style.setProperty("--node-light", ee.toFixed(3)), X.classList.toggle("is-reached", ee > 0.5);
    }), Math.abs(w - l) > 1e-4 && z();
  };
  function z() {
    !h && !g && p && !document.hidden && (h = requestAnimationFrame(M));
  }
  const E = () => {
    d = o.clientWidth, c = o.clientHeight;
    const K = d < 992;
    a = r.map((Q) => {
      const Z = Number(Q.dataset.progress), W = ro(Z, d, c);
      Q.style.setProperty("--node-x", `${W.x}px`), Q.style.setProperty("--node-y", `${W.y}px`);
      const U = !K && Q.dataset.side === "left", l = U ? W.x - d * 0.045 : d * 0.965 - W.x, be = K ? 23 : Z > 0.64 && !U ? d * 0.125 : d * 0.02;
      return Q.style.setProperty("--node-gap", `${be}px`), Q.style.setProperty("--node-width", `${Math.min(K ? d * 0.76 : d * 0.275, l - be)}px`), { ...W, t: Z };
    }), u == null || u.resize(), z();
  }, L = (K) => {
    K.pointerType !== "touch" && (A = !0, v = K.clientX / innerWidth, y = K.clientY / innerHeight, z());
  }, F = () => {
    A = !1, z();
  }, D = () => {
    A = !1, z();
  }, _ = () => z(), Ce = () => {
    document.hidden ? (cancelAnimationFrame(h), h = 0) : z();
  }, me = new IntersectionObserver(([K]) => {
    p = K.isIntersecting, p ? (P = 0, z()) : (cancelAnimationFrame(h), h = 0);
  }, { rootMargin: "100px" }), Le = new ResizeObserver(E);
  return me.observe(e), Le.observe(e), document.addEventListener("scroll", D, { passive: !0, capture: !0 }), window.addEventListener("resize", E, { passive: !0 }), e.addEventListener("pointermove", L, { passive: !0 }), e.addEventListener("pointerleave", F), e.addEventListener("focusin", _), e.addEventListener("focusout", _), document.addEventListener("visibilitychange", Ce), n.addEventListener("change", E), E(), e.classList.add("timeline-ready"), import("./CareerTimelineTube-C6FRGCNZ.js").then(({ createCareerTimelineTube: K }) => {
    g || !o.isConnected || (u = K(o), E());
  }).catch((K) => console.warn("履历时间线光效未加载", K)), () => {
    g = !0, cancelAnimationFrame(h), me.disconnect(), Le.disconnect(), document.removeEventListener("scroll", D, !0), window.removeEventListener("resize", E), e.removeEventListener("pointermove", L), e.removeEventListener("pointerleave", F), e.removeEventListener("focusin", _), e.removeEventListener("focusout", _), document.removeEventListener("visibilitychange", Ce), n.removeEventListener("change", E), u == null || u.dispose();
  };
}
let ot;
function No() {
  const t = document.querySelector(".home-hero-title"), e = document.querySelector(".home-hero-desc"), o = e == null ? void 0 : e.querySelector(".personal-hero-summary");
  if ((ot == null ? void 0 : ot.title) === t && (t != null && t.isConnected) || (ot == null || ot.dispose(), ot = null, !t || !e || !o)) return;
  let r = !1, n, i, u = 0, a = 0;
  const d = () => {
    if (r || !o.isConnected) return;
    const g = [...o.querySelectorAll(".split-line")];
    if (!g.length) return;
    if (g.some((v) => parseFloat(getComputedStyle(v).getPropertyValue("--bg-progress")) < 99.99)) {
      n = window.setTimeout(d, 120);
      return;
    }
    o.textContent = o.getAttribute("aria-label");
    const A = nr({ selector: o, type: "lines", isMask: !1 });
    A == null || A.elements.forEach((v) => {
      v.classList.add("split-line-p"), v.style.setProperty("--bg-progress", "100"), v.style.setProperty("--color-final", getComputedStyle(o).color);
    });
  }, c = () => {
    if (r || !t.isConnected) return;
    const g = t.getBoundingClientRect().width;
    g > 0 && Math.abs(g - a) >= 0.5 && (a = g, e.style.setProperty("--personal-hero-summary-width", `${g}px`));
    const A = o.getBoundingClientRect().width;
    A <= 0 || Math.abs(A - u) < 0.5 || (u = A, window.clearTimeout(n), n = window.setTimeout(d, 120));
  }, p = () => {
    i || (i = window.requestAnimationFrame(() => {
      i = void 0, c();
    }));
  }, h = typeof ResizeObserver == "function" ? new ResizeObserver(p) : null;
  h == null || h.observe(t), h == null || h.observe(e), h || window.addEventListener("resize", p, { passive: !0 }), c(), document.fonts.ready.then(c), ot = { title: t, dispose() {
    r = !0, h == null || h.disconnect(), h || window.removeEventListener("resize", p), i && window.cancelAnimationFrame(i), window.clearTimeout(n);
  } };
}
function eo() {
  if (window.matchMedia("(max-width: 767px)").matches) {
    const t = document.querySelector(".body-inner");
    if (t) return t;
  }
  return document.scrollingElement ?? document.documentElement;
}
const St = /* @__PURE__ */ new Map(), zo = "portfolioProjectScroll";
var Ro, Lo;
let bo = ((Ro = performance.getEntriesByType("navigation")[0]) == null ? void 0 : Ro.type) === "back_forward" ? (Lo = window.history.state) == null ? void 0 : Lo[zo] : void 0;
document.addEventListener("click", (t) => {
  var r, n, i;
  if (t.button !== 0 || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey) return;
  const e = (n = (r = t.target).closest) == null ? void 0 : n.call(r, ".portfolio-project-tile[href]");
  if (!e || !e.pathname.startsWith("/projects/")) return;
  const o = ((i = Ke.lenis) == null ? void 0 : i.actualScroll) ?? eo().scrollTop;
  window.history.replaceState({ ...window.history.state, [zo]: o }, "");
}, !0);
function $r(t) {
  const e = window.location.hash.slice(1), o = [...t.querySelectorAll(".portfolio-project-showcase")].find((i) => e && (i.id === e || i.getAttribute("aria-labelledby") === e)), r = bo;
  bo = void 0;
  const n = !e && Number.isFinite(r);
  !o && !n || requestAnimationFrame(() => {
    if (!t.isConnected || window.location.hash.slice(1) !== e) return;
    const { lenis: i } = Ke;
    if (n) {
      i ? (i.resize(), Ke.scrollTo(r, { immediate: !0, force: !0 })) : eo().scrollTop = r;
      return;
    }
    if (!i) {
      o.scrollIntoView({ block: "start" });
      return;
    }
    const u = i.options.wrapper, a = u === window || u === document.documentElement, d = a ? document.scrollingElement : u, c = a ? 0 : d.getBoundingClientRect().top, p = parseFloat(getComputedStyle(o).scrollMarginBlockStart), h = d.scrollTop + o.getBoundingClientRect().top - c - p;
    i.resize(), Ke.scrollTo(h, { immediate: !0, force: !0 });
  });
}
function Yr() {
  for (const [t, e] of St)
    t.isConnected || (e.disconnect(), St.delete(t));
  typeof IntersectionObserver != "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.querySelectorAll(".portfolio-project-showcase").forEach((t) => {
    if (St.has(t)) return;
    const e = new IntersectionObserver((o) => {
      const r = o.filter(({ isIntersecting: i }) => i), n = [...t.querySelectorAll("[data-project-reveal]")];
      r.sort((i, u) => n.indexOf(i.target) - n.indexOf(u.target)), r.forEach(({ target: i }, u) => {
        i.style.setProperty("--project-reveal-delay", `${u * 150}ms`), i.classList.replace("project-reveal-pending", "project-reveal-visible"), e.unobserve(i);
      });
    }, { rootMargin: "0px 0px -15% 0px" });
    t.querySelectorAll("[data-project-reveal]").forEach((o) => {
      o.classList.add("project-reveal-pending"), e.observe(o);
    }), St.set(t, e);
  });
}
let Wt;
function Oo() {
  if (Wt) return Wt.syncProjectGallery();
  document.querySelector("[data-project-gallery]:not([data-project-atlas-wall])") && import("./ProjectGallery-CbuqQmLu.js").then((t) => {
    Wt = t, t.syncProjectGallery();
  });
}
const Kt = "Zhu Yan's Visual Works", Wo = "/runtime/media/zhu-yan-visual-works-logo.svg", Ho = "/runtime/media/china-loader-map.png", Kr = [[409.4, 199, "Shanghai"], [399.4, 195.2, "Suzhou"], [387.3, 181.3, "Nanjing"]], Zr = [[[377.375, 140.6], [202.665, 134.85], [181.705, 116.56], [356.415, 219.53], [380.375, 114.99]], [[184.195, 212.21], [362.405, 173.53], [231.615, 94.08], [280.535, 113.42], [189.685, 185.03]], [[318.475, 158.9], [441.275, 97.74], [207.155, 101.92], [401.335, 74.22]], [[266.565, 217.44], [397.845, 44.95], [387.855, 237.3], [372.385, 88.33]], [[270.055, 175.1], [225.625, 128.06], [338.445, 261.87], [160.235, 143.74]], [[364.895, 247.23], [149.255, 189.21], [255.575, 150.01], [273.545, 244.62]]], Ao = (t, { office: e = !1 } = {}) => {
  const o = "http://www.w3.org/2000/svg", r = document.createElementNS(o, "svg");
  return r.setAttribute("width", "100%"), r.setAttribute("viewBox", "0 0 606 311"), r.setAttribute("fill", "none"), r.setAttribute("aria-hidden", "true"), r.classList.add("svg"), t.forEach(([n, i, u]) => {
    const a = document.createElementNS(o, "circle");
    a.setAttribute("cx", String(n)), a.setAttribute("cy", String(i)), a.setAttribute("r", e ? "4.57278" : "5"), a.setAttribute("fill", e ? "#0016CB" : "#111111"), e || a.setAttribute("fill-opacity", "0.16"), u && (a.dataset.location = u), r.append(a);
  }), r;
}, Jr = (t) => {
  const e = t == null ? void 0 : t.querySelector(".footer-main-map"), o = e == null ? void 0 : e.querySelector(".contact-hero-map-img"), r = o == null ? void 0 : o.querySelector("img:not(.personal-footer-map-density-layer)");
  if (!e || !o || !r) return;
  e.classList.add("personal-footer-china-map"), e.dataset.mapRegion = "china", e.setAttribute("aria-label", "中国点阵地图，标注上海、苏州与南京"), o.querySelectorAll(".personal-footer-map-density-layer").forEach((a) => a.remove()), r.removeAttribute("srcset"), r.removeAttribute("sizes"), r.setAttribute("src", Ho), r.setAttribute("alt", "中国点阵地图，标注上海、苏州与南京"), r.classList.add("personal-footer-map-base");
  const n = r.cloneNode(!1);
  n.removeAttribute("loading"), n.setAttribute("alt", ""), n.setAttribute("aria-hidden", "true"), n.classList.remove("personal-footer-map-base"), n.classList.add("personal-footer-map-density-layer"), o.append(n);
  const i = e.querySelector(".contact-hero-map-dot.office");
  i == null || i.replaceChildren(Ao(Kr, { office: !0 })), e.querySelectorAll(".contact-hero-map-dot.world-wide").forEach((a, d) => {
    a.replaceChildren(Ao(Zr[d] || []));
  });
}, O = (t, e, { chinese: o = !1 } = {}) => {
  if (!t) return;
  const r = t.querySelectorAll(".txt");
  r.length ? r.forEach((n) => {
    n.textContent = e, n.dataset.originalText = e, n.style.width = "", n.classList.toggle("personal-font-misans", o);
  }) : (t.textContent = e, t.classList.toggle("personal-font-misans", o)), t.setAttribute("aria-label", e);
}, ft = (t, e, o) => {
  if (!t) return null;
  let r = t;
  if (t.tagName !== "A") {
    for (r = document.createElement("a"), [...t.attributes].forEach(({ name: n, value: i }) => {
      ["role", "aria-disabled", "tabindex"].includes(n) || r.setAttribute(n, i);
    }); t.firstChild; ) r.appendChild(t.firstChild);
    t.replaceWith(r);
  }
  return r.setAttribute("href", e), r.setAttribute("aria-label", o), r.removeAttribute("role"), r.removeAttribute("aria-disabled"), r.removeAttribute("tabindex"), r.classList.remove("personal-static-route"), r;
}, Qr = () => {
  document.querySelectorAll(".personal-copy-review-outline, .personal-review-outline").forEach((t) => {
    t.classList.remove("personal-copy-review-outline", "personal-review-outline");
  });
}, en = () => {
  document.documentElement.lang = "zh-CN", document.body.classList.add("personal-language-zh");
}, wo = (t) => {
  if (!t || t.querySelector(":scope > .personal-brand-wordmark"))
    return;
  const e = document.createElement("span");
  e.className = "personal-brand-wordmark", e.textContent = Kt, e.setAttribute("aria-hidden", "true"), t.append(e);
}, Uo = () => {
  document.querySelectorAll(".header-logo").forEach((t) => {
    wo(t), t.setAttribute("aria-label", Kt);
  }), document.querySelectorAll(".loader-logo-ic").forEach(wo), document.querySelectorAll(".footer-logo-placeholder img, #source-image-footer").forEach((t) => {
    t.removeAttribute("srcset"), t.removeAttribute("sizes"), t.setAttribute("src", Wo), t.setAttribute("alt", Kt), t.id === "source-image-footer" && t.setAttribute("loading", "eager");
  });
};
let Co = !1;
const Ht = (t) => {
  var i;
  const e = (i = t == null ? void 0 : t.closest) == null ? void 0 : i.call(t, '[data-cursor="link"]'), o = !!(e && (e.matches('a[href^="mailto:"]') || e.querySelector('a[href^="mailto:"]'))), r = o ? ["EMAIL", "ME"] : ["VIEW", "MY WORK"], n = r.join(" ");
  document.querySelectorAll(".cursor-hover-txt").forEach((u) => {
    u.dataset.originalText !== n && (u.replaceChildren(document.createTextNode(r[0]), document.createElement("br"), document.createTextNode(r[1])), u.dataset.originalText = n, u.setAttribute("aria-label", o ? "发送邮件" : n));
  });
}, tn = () => {
  Ht(document.querySelector('[data-cursor="link"]:hover')), !Co && (document.addEventListener("pointerover", (t) => {
    Ht(t.target);
  }, { passive: !0 }), document.addEventListener("pointerout", (t) => {
    Ht(t.relatedTarget);
  }, { passive: !0 }), Co = !0);
}, Fo = () => {
  const t = document.querySelector(".personal-capability-title-zh"), e = document.querySelector(".personal-capability-description-zh"), o = document.querySelector(".home-testi-title .heading");
  if (!t || !e || !o) return;
  const r = window.getComputedStyle(t), n = window.getComputedStyle(e), i = window.getComputedStyle(o), u = document.documentElement.style;
  u.setProperty("--personal-peer-title-size", r.fontSize), u.setProperty("--personal-peer-title-line-height", r.lineHeight), u.setProperty("--personal-peer-description-size", n.fontSize), u.setProperty("--personal-peer-description-line-height", n.lineHeight), u.setProperty("--personal-upstream-main-title-size", i.fontSize), u.setProperty("--personal-upstream-main-title-line-height", i.lineHeight);
}, on = () => {
  if (Fo(), window.__personalPeerTypographyResizeHandler) return;
  let t = null;
  const e = () => {
    t && window.cancelAnimationFrame(t), t = window.requestAnimationFrame(() => {
      t = null, Fo();
    });
  };
  window.addEventListener("resize", e, { passive: !0 }), window.__personalPeerTypographyResizeHandler = e;
}, rn = (t) => {
  document.querySelectorAll(t).forEach((e) => {
    (e.closest(".header-link-wrap") || e).remove();
  });
}, So = (t, e) => {
  const o = document.querySelector(t), r = document.querySelector(e), n = (o == null ? void 0 : o.closest(".header-link-wrap")) || o, i = (r == null ? void 0 : r.closest(".header-link-wrap")) || r;
  n && i && n.parentElement === i.parentElement && i.parentElement.insertBefore(n, i);
}, nn = () => {
  const t = document.querySelector('.related-news-link[href*="carboncare.org"]');
  if (!t) return;
  const e = t.nextElementSibling;
  (e == null ? void 0 : e.textContent.trim()) === "|" && e.remove(), t.remove();
}, un = () => {
  const t = document.querySelector('.related-news-link[href*="wisegrid.net"], .personal-date-utility');
  t && (t.removeAttribute("href"), t.removeAttribute("target"), t.removeAttribute("rel"), t.classList.add("personal-date-utility"), t.setAttribute("role", "text"), O(t, "AUGUST 2026"));
}, sn = () => {
  const t = "LOOKING FOR A ROLE THAT'S A BETTER FIT";
  document.querySelectorAll(".header-linkedin-item").forEach((e) => {
    e.removeAttribute("href"), e.removeAttribute("target"), e.removeAttribute("rel"), e.classList.add("personal-status-utility"), e.setAttribute("role", "text"), O(e, t);
  });
}, an = () => {
  const t = document.querySelector(".header-dropdown-bot-label");
  O(t, "My Email Address");
  const e = document.querySelector(".header-dropdown-bot-link");
  e && (e.setAttribute("href", "mailto:www.zhuyan321@qq.com"), O(e, "www.zhuyan321@qq.com"));
}, ln = () => {
  var a, d;
  const t = document.querySelector(".home-intro");
  if (!t) return;
  const e = t.closest(".home-intro-wrap"), o = e == null ? void 0 : e.querySelector(":scope > .personal-intro-feather");
  o && ((a = o.__personalIntroBoundaryObserver) == null || a.disconnect(), o.remove()), e == null || e.style.removeProperty("--personal-intro-overlap-height");
  const r = t.querySelector(".home-intro-thumb img");
  if (r) {
    const c = "/runtime/media/portfolio-hmi-cockpit-unbranded-v2.png", p = () => {
      r.removeAttribute("srcset"), r.removeAttribute("sizes"), r.src = c;
    };
    r.addEventListener("error", p, { once: !0 }), r.complete && !r.naturalWidth && p(), r.setAttribute("width", "3200"), r.setAttribute("height", "1811"), r.loading = "eager", r.decoding = "async", r.alt = "智能座舱 HMI 设计系统与驾驶舱体验", (d = r.closest(".home-intro-thumb")) == null || d.classList.add("personal-hmi-cockpit-thumb");
  }
  const n = t.querySelector(".home-intro-title .heading");
  if (n) {
    const c = document.createElement("span");
    c.className = "cl-note personal-font-misans", c.textContent = "构建设计系统。", n.replaceChildren(c, document.createElement("br"), document.createTextNode("塑造"), document.createElement("br"), document.createTextNode("用户体验。")), n.classList.add("personal-font-misans", "personal-intro-title-zh"), n.setAttribute("aria-label", "构建设计系统。塑造用户体验。");
  }
  O(t.querySelector(".home-intro-desc"), "聚焦智能座舱与数字仪表，以下三项数据概括我的专业积累。", { chinese: !0 });
  const i = t.querySelector(".home-intro-btn");
  i && (i.setAttribute("href", "/insights"), O(i, "项目经历", { chinese: !0 })), O(t.querySelector(".home-intro-label"), "从复杂系统中，提炼清晰体验", { chinese: !0 });
  const u = [{ value: "9", suffix: "+", label: "年视觉与产品设计经验" }, { value: "10", suffix: "+", label: "参与的智能座舱与智能终端项目" }, { value: "5", suffix: "+", label: "个 HMI 项目组件库独立搭建" }];
  t.querySelectorAll(".home-intro-stats-item").forEach((c, p) => {
    const h = u[p];
    if (!h) return;
    const g = c.querySelector(".home-intro-stats-item-val .heading");
    if (g) {
      const A = document.createElement("span");
      A.setAttribute("data-count", ""), A.textContent = h.value, g.replaceChildren(A, document.createTextNode(h.suffix)), g.setAttribute("aria-label", `${h.value}${h.suffix}`);
    }
    O(c.querySelector(".home-intro-stats-item-desc"), h.label, { chinese: !0 });
  });
}, cn = () => {
  const t = document.querySelector(".home-testi");
  if (!t) return;
  t.classList.add("personal-selected-projects");
  const e = t.querySelector(".home-testi-title .heading");
  if (e) {
    const i = document.createElement("span");
    i.className = "cl-note personal-font-misans", i.textContent = "规模化落地", e.replaceChildren(document.createTextNode("精选项目"), document.createElement("br"), document.createTextNode("智能座舱系统"), document.createElement("br"), i), e.classList.add("personal-font-misans", "personal-projects-title"), e.setAttribute("aria-label", "精选项目，智能座舱系统，规模化落地");
  }
  O(t.querySelector(".home-testi-desc"), "四个代表项目，覆盖系统搭建、多车型交付、从零到一落地与座舱仪表设计。", { chinese: !0 });
  const o = [{ number: "01", category: "系统搭建", icon: "/runtime/media/portfolio-projects/system-foundations-v1.png", iconAlt: "模块组件与规范组成的设计系统点阵图标", name: "岚图", role: "牵头设计系统从 0 到 1", label: "组件库与规范 · 500+ 图标", description: "建立变量、组件、样式与资源库，为后续版本迭代提供统一基础。" }, { number: "02", category: "规模交付", icon: "/runtime/media/portfolio-projects/multi-model-delivery-v1.png", iconAlt: "共享平台连接多车型的协同交付点阵图标", name: "多车型智能座舱", role: "负责设计统筹与质量交付", label: "5 个车型 · 2,000+ 界面", description: "协调约 5 人团队完成深浅色界面、车型适配与量产维护。" }, { number: "03", category: "产品落地", icon: "/runtime/media/portfolio-projects/product-launch-v1.png", iconAlt: "连接提案与上线节点的产品落地点阵图标", name: "广汽丰田", role: "负责视觉方向与系统框架", label: "核心系统应用全覆盖", description: "推进设置、多媒体、互联、智能体、语音与桌面等核心体验从提案走向上线。" }, { number: "04", category: "跨屏体验", icon: "/runtime/media/portfolio-projects/cockpit-cluster-v1.png", iconAlt: "中控与数字仪表相互连接的跨屏体验点阵图标", name: "北汽中控与数字仪表", role: "负责组件库与仪表主设计", label: "中控与仪表 · 深浅色适配", description: "覆盖桌面、车辆设置、车机管家与智能语音，梳理中控与仪表的信息层级和视觉语言。" }], r = t.querySelector(".home-testi-list"), n = r == null ? void 0 : r.querySelector(".home-testi-item");
  if (r && n)
    for (; r.children.length < o.length; ) {
      const i = n.cloneNode(!0);
      i.removeAttribute("style"), i.querySelectorAll("[id]").forEach((u) => u.removeAttribute("id")), r.appendChild(i);
    }
  t.querySelectorAll(".home-testi-item").forEach((i, u) => {
    const a = o[u];
    if (!a) return;
    if (i.classList.add("personal-project-item"), i.setAttribute("data-hover-card", ""), !i.querySelector(".personal-project-decor")) {
      const h = document.createElement("div");
      h.className = "personal-project-decor", h.setAttribute("aria-hidden", "true");
      const g = document.createElement("div");
      g.className = "halftone hover-card", h.appendChild(g), i.appendChild(h);
    }
    const d = i.querySelector(".home-testi-item-thumb");
    if (d) {
      d.classList.add("personal-project-thumb");
      const h = d.querySelector("img");
      h && (h.src = a.icon, h.removeAttribute("srcset"), h.removeAttribute("sizes"), h.alt = a.iconAlt, h.removeAttribute("aria-hidden"));
      let g = d.querySelector(".personal-project-index");
      g || (g = document.createElement("div"), g.className = "personal-project-index personal-font-misans", g.setAttribute("aria-hidden", "true"), d.appendChild(g));
      const A = document.createElement("span");
      A.className = "personal-project-index-number", A.textContent = a.number;
      const v = document.createElement("span");
      v.className = "personal-project-index-label", v.textContent = a.category, g.replaceChildren(v, A);
    }
    O(i.querySelector(".home-testi-item-name"), a.name, { chinese: !0 }), O(i.querySelector(".home-testi-item-pos"), a.role, { chinese: !0 }), i.querySelectorAll(".home-testi-item-company .txt").forEach((h, g) => {
      h.textContent = g === 0 ? a.label : "", h.dataset.originalText = h.textContent, h.classList.add("personal-font-misans");
    });
    const p = i.querySelector(".home-testi-item-content .txt");
    if (p) {
      const h = document.createElement("p");
      h.textContent = a.description, p.replaceChildren(h), p.classList.add("personal-font-misans"), p.setAttribute("aria-label", a.description);
    }
  }), t.dataset.personalProjectHover || (t.dataset.personalProjectHover = "true", t.addEventListener("mousemove", (i) => {
    const u = i.target.closest(".personal-project-item");
    if (!u) return;
    const a = u.getBoundingClientRect(), d = u.querySelector(".halftone");
    d.style.setProperty("--x", `${(i.clientX - a.left) / a.width * 100}%`), d.style.setProperty("--y", `${(i.clientY - a.top) / a.height * 100}%`);
  }), t.addEventListener("mouseover", (i) => {
    const u = i.target.closest(".personal-project-item");
    u && !u.contains(i.relatedTarget) && u.querySelector(".halftone").style.setProperty("--size", "20%");
  }), t.addEventListener("mouseout", (i) => {
    const u = i.target.closest(".personal-project-item");
    u && !u.contains(i.relatedTarget) && u.querySelector(".halftone").style.setProperty("--size", "0%");
  }));
}, dn = () => {
  const t = document.querySelector(".home-service-label");
  if (!t) return;
  let e = t.querySelector(".personal-service-label-text");
  e || (e = document.createElement("div"), e.className = "personal-service-label-text", t.replaceChildren(e)), e.textContent = "HOW I WORK", t.setAttribute("aria-label", "HOW I WORK");
}, hn = () => {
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
    c == null || c.querySelectorAll(".home-service-item").forEach((p, h) => {
      const g = r[h % r.length];
      if (!g) return;
      const A = p.querySelector(".home-service-item-title h3");
      A && (A.replaceChildren(document.createTextNode(g.title[0]), document.createElement("br"), document.createTextNode(g.title[1])), A.classList.add("personal-font-misans", "personal-capability-title-zh"), A.setAttribute("aria-label", g.title.join(" ")));
      const v = p.querySelector(".home-service-item-desc .txt");
      v && (v.textContent = g.description, v.classList.add("personal-font-misans", "personal-capability-description-zh"), v.classList.toggle("personal-capability-balanced-description", h % r.length === 3 || h % r.length === 5));
      const y = p.querySelector(".home-service-item-ic img");
      y && (y.src = g.icon, y.removeAttribute("srcset"), y.removeAttribute("sizes"), y.alt = g.iconAlt);
    });
  };
  n(t);
  const i = document.querySelector(".home-service-mb-second-screen"), u = i == null ? void 0 : i.querySelector(".home-service-mb-title .heading");
  if (u) {
    const c = document.createElement("span");
    c.className = "cl-note", c.textContent = "连接视觉方向、设计系统、原型验证与团队交付。", u.replaceChildren(document.createTextNode("以系统化方法，"), c), u.classList.add("personal-font-misans", "personal-service-title-zh"), u.setAttribute("aria-label", "以系统化方法，连接视觉方向、设计系统、原型验证与团队交付。");
  }
  const a = i == null ? void 0 : i.querySelector(".home-service-mb-desc .txt");
  a && (a.replaceChildren(document.createTextNode("从需求梳理到视觉方向，我先建立清晰的体验原则与产品语言。"), document.createElement("br"), document.createElement("br"), document.createTextNode("再以设计系统、AI 辅助、网页原型与三维工作流完成验证，并协同团队推进交付。")), a.classList.add("personal-font-misans", "personal-service-summary-zh")), n(i), on();
  const d = t.querySelector(".home-service-btn");
  d && (d.setAttribute("href", "/insights"), O(d, "VIEW PROJECTS"));
}, mn = () => {
  const t = document.querySelector(".home-service-sub-content"), e = document.querySelectorAll(".home-service-mb-second-screen .home-service-mb-text-wrap"), o = e[1] || e[0] || null;
  if (!t && !o) return;
  const r = [{ title: ["统一体验", "清晰表达"], description: "让页面、主题与状态保持一致，帮助用户更快理解并完成操作。", icon: "/runtime/media/portfolio-product-values/coherent-product-language-v2.png", iconAlt: "表达统一产品视觉语言的信息框图标" }, { title: ["规模复用", "高效协作"], description: "减少重复设计与适配成本，让多项目协作更高效。", icon: "/runtime/media/portfolio-product-values/scalable-across-programs-v2.png", iconAlt: "表达跨项目规模扩展的共享模块图标" }, { title: ["稳定交付", "持续演进"], description: "降低返工与质量波动，为后续版本保留演进空间。", icon: "/runtime/media/portfolio-product-values/proposal-to-production-v2.png", iconAlt: "表达设计提案走向量产交付的文档图标" }], n = (d, c) => {
    if (!d) return;
    const p = document.createElement("span");
    p.className = "cl-note", p.textContent = "让设计", c ? d.replaceChildren(p, document.createElement("br"), document.createTextNode("成为产品"), document.createElement("br"), document.createTextNode("持续进化的"), document.createElement("br"), document.createTextNode("驱动力。")) : d.replaceChildren(p, document.createTextNode("成为产品持续进化的驱动力。")), d.classList.add("personal-font-misans", "personal-downstream-main-title-zh"), d.setAttribute("aria-label", "让设计成为产品持续进化的驱动力。");
  }, i = (d, c) => {
    d == null || d.querySelectorAll(".home-service-sub-item").forEach((p, h) => {
      const g = r[h];
      if (!g) return;
      const A = p.querySelector(".home-service-sub-title .heading");
      if (A) {
        if (c) {
          const w = [];
          g.title.forEach((P, B) => {
            B && w.push(document.createElement("br")), w.push(document.createTextNode(P));
          }), A.replaceChildren(...w);
        } else
          A.textContent = g.title.join(" ");
        A.classList.add("personal-font-misans", "personal-downstream-card-title-zh"), A.setAttribute("aria-label", g.title.join(" "));
      }
      const v = p.querySelector(".home-service-sub-desc .txt");
      v && (v.textContent = g.description, v.classList.add("personal-font-misans", "personal-downstream-card-description-zh"));
      const y = p.querySelector(".home-service-sub-ic img");
      y && (y.src = g.icon, y.removeAttribute("srcset"), y.removeAttribute("sizes"), y.alt = g.iconAlt);
    });
  };
  n(t == null ? void 0 : t.querySelector(".home-service-title.sub .heading"), !0);
  const u = t == null ? void 0 : t.querySelector(".home-service-desc.sub .txt");
  u && (u.textContent = "设计的价值，不止在完成界面，更在于降低理解、协作与迭代成本。", u.classList.add("personal-font-misans", "personal-downstream-overview-zh")), i(t, !0), n(o == null ? void 0 : o.querySelector(".home-service-mb-title .heading"), !1);
  const a = o == null ? void 0 : o.querySelector(".home-service-mb-desc .txt");
  a && (a.textContent = "设计的价值，不止在完成界面，更在于降低理解、协作与迭代成本。", a.classList.add("personal-font-misans", "personal-downstream-overview-zh")), i(o, !1);
}, fn = () => {
  const t = document.querySelector(".home-why");
  if (!t) return;
  const e = t.querySelector(".home-why-label");
  e && O(e, "我能带来什么", { chinese: !0 });
  const o = t.querySelector(".home-why-title .heading");
  if (o) {
    const i = ["复杂产品交付中", "我能承担的关键职责。"].map((u) => {
      const a = document.createElement("span");
      return a.className = "personal-display-title-line", a.textContent = u, a;
    });
    o.replaceChildren(...i), o.classList.add("personal-font-misans", "personal-downstream-main-title-zh"), o.setAttribute("aria-label", "复杂产品交付中，我能承担的关键职责。");
  }
  const r = [{ title: "设计系统建设维护", description: "负责组件库搭建、规范维护与版本更新，明确团队的复用范围。", icon: "/runtime/media/portfolio-what-i-bring/platform-foundations-v1.png", iconAlt: "表达设计系统建设维护的分层平台图标" }, { title: "多车型交付统筹", description: "协调车型差异与交付节点，跟进并行项目的设计进度。", icon: "/runtime/media/portfolio-what-i-bring/multi-model-delivery-v1.png", iconAlt: "表达多车型交付统筹的连接模块图标" }, { title: "从零到一设计参与", description: "从视觉提案到详细设计，持续参与方案确认与上线支持。", icon: "/runtime/media/portfolio-what-i-bring/zero-to-one-ownership-v1.png", iconAlt: "表达从零到一设计参与的路径图标" }, { title: "中控仪表跨屏设计", description: "负责中控与仪表的视觉衔接，梳理信息层级与关键状态。", icon: "/runtime/media/portfolio-what-i-bring/cockpit-cluster-depth-v1.png", iconAlt: "表达中控仪表跨屏设计的图标" }, { title: "量产质量闭环", description: "核对研发实现与设计方案，跟进偏差修正及验收问题。", icon: "/runtime/media/portfolio-what-i-bring/ai-enabled-execution-v1.png", iconAlt: "表达量产质量闭环的协作网络图标" }];
  t.querySelectorAll(".home-why-main-item").forEach((n, i) => {
    const u = r[i];
    if (!u) return;
    const a = n.querySelector(".home-why-main-item-title .heading");
    a && (a.textContent = u.title, a.classList.add("personal-font-misans", "personal-downstream-card-title-zh"), a.setAttribute("aria-label", u.title));
    const d = n.querySelector(".home-why-main-item-desc .txt");
    d && (d.textContent = u.description, d.classList.add("personal-font-misans", "personal-downstream-card-description-zh"));
    const c = n.querySelector(".home-why-main-item-ic img");
    c && (c.src = u.icon, c.removeAttribute("srcset"), c.removeAttribute("sizes"), c.alt = u.iconAlt);
  });
}, Bo = /* @__PURE__ */ new WeakSet(), pn = (t, e, o) => {
  if (!o.length || Bo.has(t)) return;
  Bo.add(t);
  const r = () => {
    const i = Math.max(0, [...e].findIndex((u) => u.classList.contains("active")));
    e.forEach((u, a) => {
      u.setAttribute("aria-pressed", String(a === i));
    }), o.forEach((u, a) => {
      u.setAttribute("aria-hidden", String(a !== i)), u.querySelectorAll('[data-marquee="item"]').forEach((d, c) => {
        c > 0 && d.setAttribute("aria-hidden", "true");
      });
    });
  }, n = new MutationObserver(r);
  if (e.forEach((i) => n.observe(i, { attributes: !0, attributeFilter: ["class"] })), o.forEach((i) => n.observe(i, { childList: !0 })), t.closest('[data-barba-namespace="projects"]')) {
    const i = t.querySelector(".footer-info-active");
    i && i.classList.add("personal-footer-info-indicator"), e.forEach((u, a) => {
      u.addEventListener("click", () => {
        e.forEach((d, c) => d.classList.toggle("active", c === a)), o.forEach((d, c) => d.classList.toggle("active", c === a)), i && (i.style.transform = `translateX(${a * 100}%)`);
      });
    });
  }
  r();
}, En = () => {
  const t = document.querySelector("footer.footer");
  if (!t) return;
  t.classList.add("personal-portfolio-footer"), O(t.querySelector(".footer-sub"), "一个设计师，贯穿产品全流程。", { chinese: !0 });
  const e = t.querySelector(".footer-socials"), o = e == null ? void 0 : e.querySelector(".footer-label");
  O(o, "邮箱", { chinese: !0 });
  const r = ft(t.querySelector(".footer-socials .footer-link"), "mailto:www.zhuyan321@qq.com", "发送邮件至 www.zhuyan321@qq.com");
  if (r == null || r.removeAttribute("target"), r == null || r.removeAttribute("rel"), r == null || r.classList.add("personal-footer-contact-link"), r == null || r.classList.remove("is-linkedin"), r == null || r.querySelectorAll(".personal-footer-contact-glyph").forEach((E) => E.remove()), r && !r.querySelector(":scope > .link")) {
    const E = t.querySelector(".footer-main-contact .footer-link .link, .footer-menu-list .footer-link .link");
    if (E) {
      const L = E.cloneNode(!0);
      L.querySelectorAll("[id]").forEach((F) => F.removeAttribute("id")), r.replaceChildren(L);
    }
  }
  if (O(r, "www.zhuyan321@qq.com"), r == null || r.querySelectorAll(".txt.fs-14-mb").forEach((E) => E.classList.remove("fs-14-mb")), r == null || r.setAttribute("aria-label", "发送邮件至 www.zhuyan321@qq.com"), e && !e.querySelector(".personal-footer-actions")) {
    const E = document.createElement("div");
    E.className = "personal-footer-actions personal-font-misans";
    const L = document.createElement("a");
    L.href = "mailto:www.zhuyan321@qq.com", L.textContent = "发送邮件 ↗";
    const F = document.createElement("button");
    F.type = "button", F.textContent = "复制邮箱";
    const D = document.createElement("span");
    D.className = "personal-footer-copy-feedback personal-font-misans", D.setAttribute("role", "status"), D.setAttribute("aria-live", "polite"), F.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("www.zhuyan321@qq.com"), D.textContent = "邮箱已复制";
      } catch {
        D.textContent = "未能复制，请选择上方邮箱复制";
      }
    }), E.append(L, F), e.append(E, D);
  }
  if (o && r && !e.querySelector(".personal-footer-phone")) {
    const E = o.parentElement.cloneNode(!1);
    E.classList.add("personal-footer-phone");
    const L = o.cloneNode(!0), F = r.cloneNode(!0), D = "18605175440";
    O(L, "联系电话", { chinese: !0 }), O(F, D), F.href = `tel:${D}`, F.setAttribute("aria-label", `拨打电话 ${D}`), E.append(L, F), E.removeAttribute("id"), E.querySelectorAll("[id]").forEach((_) => _.removeAttribute("id")), e.append(E);
  }
  O(t.querySelector(".footer-menu .footer-label"), "作品集", { chinese: !0 });
  const n = t.querySelector(".footer-menu-list");
  if (n)
    for (; n.querySelectorAll(":scope > .footer-link").length < 9; ) {
      const E = n.querySelector(".footer-link");
      if (!E) break;
      const L = E.cloneNode(!0);
      L.removeAttribute("id"), L.removeAttribute("aria-current"), L.classList.remove("w--current"), L.querySelectorAll("[id]").forEach((F) => F.removeAttribute("id")), n.append(L);
    }
  const i = t.querySelectorAll(".footer-menu-list > .footer-link"), u = [{ label: "首页", href: "/" }, { label: "项目经历", href: "/insights" }, { label: "工作履历", href: "/careers" }, { label: "视觉方向" }, { label: "设计系统" }, { label: "原型验证" }, { label: "AI辅助设计" }, { label: "三维视觉" }, { label: "邮件联系", href: "mailto:www.zhuyan321@qq.com" }];
  i.forEach((E, L) => {
    const F = u[L];
    if (!F) return;
    const D = F.href ? ft(E, F.href, F.label) : E;
    D && (F.href ? F.href.startsWith("/") && (D.removeAttribute("target"), D.removeAttribute("rel")) : (D.removeAttribute("href"), D.removeAttribute("target"), D.removeAttribute("rel"), D.setAttribute("role", "text"), D.setAttribute("aria-disabled", "true"), D.classList.add("personal-static-route")), D.classList.toggle("personal-footer-unused", !F.href), F.href || (D.setAttribute("aria-hidden", "true"), D.setAttribute("tabindex", "-1")), O(D, F.label, { chinese: !0 }));
  });
  const a = t.querySelector(".footer-content-payment");
  a && (a.classList.add("personal-footer-status"), O(a.querySelector(".footer-label"), "关于本站", { chinese: !0 }), O(a.querySelector(".footer-content-payment-desc"), "这里记录我的项目实践、设计思考与视觉探索。", { chinese: !0 }));
  const d = t.querySelectorAll(".footer-info-btn");
  O(d[0], "能力方向", { chinese: !0 }), O(d[1], "工作方式", { chinese: !0 });
  const c = t.querySelectorAll(".footer-info-text-inner");
  pn(t, d, c);
  const p = [["智能座舱", "数字仪表", "视觉方向", "设计系统", "组件规范", "多车型适配", "交互原型", "三维视觉", "用户体验", "AI辅助设计", "设计管理", "量产交付"], ["需求梳理", "信息架构", "视觉提案", "方向对齐", "变量定义", "组件搭建", "原型验证", "多端适配", "研发协同", "质量验收", "上线支持", "持续迭代"]];
  c.forEach((E, L) => {
    E.querySelectorAll(".footer-info-text-item").forEach((F, D) => {
      var Ce;
      const _ = (Ce = p[L]) == null ? void 0 : Ce[D];
      _ && O(F, _, { chinese: !0 });
    });
  });
  const h = t.querySelectorAll(".footer-main-address > .footer-content-item"), g = h[0];
  if (g) {
    O(g.querySelector(".footer-label"), "专业方向", { chinese: !0 }), O(g.querySelector(".w-richtext"), "资深 HMI 视觉设计师", { chinese: !0 });
    const E = ft(g.querySelector(".footer-link"), "/careers", "查看工作履历");
    E == null || E.removeAttribute("target"), E == null || E.removeAttribute("rel"), O(E, "查看工作履历", { chinese: !0 });
  }
  const A = h[1];
  if (A) {
    O(A.querySelector(".footer-label"), "欢迎交流", { chinese: !0 });
    const E = ["岗位职责", "项目目标", "合作范围", "交付计划"];
    A.querySelectorAll(".footer-main-address-item").forEach((L, F) => {
      const D = L.querySelector(".footer-link"), _ = E[F];
      !D || !_ || (D.removeAttribute("href"), D.removeAttribute("target"), D.removeAttribute("rel"), D.setAttribute("role", "text"), D.setAttribute("aria-disabled", "true"), D.classList.add("personal-static-route"), D.setAttribute("tabindex", "-1"), O(D, _, { chinese: !0 }));
    });
  }
  const v = t.querySelectorAll(".footer-main-contact > .footer-content-item"), y = v[0];
  if (y) {
    O(y.querySelector(".footer-label"), "邮箱", { chinese: !0 });
    const E = ft(y.querySelector(".footer-link"), "mailto:www.zhuyan321@qq.com", "发送邮件至 www.zhuyan321@qq.com");
    O(E, "www.zhuyan321@qq.com");
  }
  const w = v[1];
  if (w) {
    O(w.querySelector(".footer-label"), "求职状态", { chinese: !0 });
    const E = w.querySelector(".footer-link");
    E && (["href", "target", "rel", "aria-label", "aria-disabled"].forEach((L) => E.removeAttribute(L)), E.setAttribute("role", "text"), E.setAttribute("tabindex", "-1"), E.classList.add("personal-static-route", "personal-footer-availability"), O(E, "开放资深 HMI 视觉设计机会", { chinese: !0 }), E.querySelectorAll(".txt").forEach((L) => {
      const F = document.createElement("span");
      F.textContent = "开放资深 HMI";
      const D = document.createElement("span");
      D.textContent = "视觉设计机会", L.replaceChildren(F, document.createTextNode(" "), D);
    }));
  }
  const P = v[2];
  P && (O(P.querySelector(".footer-label"), "合作方式", { chinese: !0 }), O(P.querySelector(".footer-content"), "全职机会 / 项目合作 / 设计交流", { chinese: !0 })), Jr(t);
  const B = t.querySelector(".footer-thumb img");
  B && (B.alt = "连接海洋与天空叙事的飞机视觉"), t.querySelectorAll(".footer-gb-copyright .footer-copyright-text p, .footer-legal-mb .footer-copyright-text p").forEach((E) => {
    O(E, "© 2026 Zhu Yan. All rights reserved.");
  });
  const M = ["视觉设计", "智能座舱", "设计系统", "原型验证", "AI辅助", "项目交付"];
  t.querySelectorAll(".footer-legal-item").forEach((E, L) => {
    const F = E.querySelector("a");
    F && (F.removeAttribute("href"), F.removeAttribute("target"), F.removeAttribute("rel"), F.setAttribute("role", "text"), F.setAttribute("aria-disabled", "true"), E.classList.add("personal-footer-unused"), E.setAttribute("aria-hidden", "true"), F.setAttribute("tabindex", "-1"), O(F, M[L] || "作品集", { chinese: !0 }));
  }), t.querySelectorAll(".footer-legal-payment").forEach((E) => {
    O(E, "设计实践与项目记录", { chinese: !0 });
  });
  const z = t.querySelector(".footer-legal-mb > .txt:not(.footer-copyright-text)");
  z && O(z, "设计实践与项目记录", { chinese: !0 });
}, gn = () => {
  const t = document.querySelector(".home-partners-wrap"), e = document.querySelector(".home-ins-wrap"), o = document.querySelector(".home-faq-wrap"), r = document.querySelector(".home-cta-wrap");
  if (!r) return;
  const n = r.querySelector(".cta-title .heading");
  if (n) {
    const c = ["一起把复杂产品", "做得更清晰。"].map((p) => {
      const h = document.createElement("span");
      return h.className = "personal-display-title-line", h.textContent = p, h;
    });
    n.replaceChildren(...c), n.classList.add("personal-font-misans", "personal-downstream-main-title-zh", "personal-home-cta-title-zh"), n.setAttribute("aria-label", "一起把复杂产品做得更清晰。");
  }
  const i = r.querySelector(".cta-desc .txt");
  if (i) {
    const d = ["如果你正在寻找一位能够连接", "视觉方向、系统搭建与量产交付的设计师，", "欢迎通过邮件联系我。"], c = [];
    d.forEach((p, h) => {
      h && c.push(document.createElement("br")), c.push(document.createTextNode(p));
    }), i.replaceChildren(...c), i.classList.add("personal-font-misans", "personal-downstream-card-description-zh", "personal-home-cta-description-zh");
  }
  const u = ft(r.querySelector(".cta-btn-wrap"), "mailto:www.zhuyan321@qq.com", "发送邮件至 www.zhuyan321@qq.com");
  u && O(u, "发送邮件", { chinese: !0 }), ft(r.querySelector(".cta-link"), "mailto:www.zhuyan321@qq.com", "发送邮件至 www.zhuyan321@qq.com"), e && e.replaceWith(r);
  let a = document.querySelector(".personal-home-closing-gradient");
  a || (a = document.createElement("div"), a.className = "personal-home-closing-gradient", a.setAttribute("aria-hidden", "true")), r.before(a), t == null || t.remove(), o == null || o.remove();
}, Do = () => {
  document.querySelectorAll(['a[href="/community"]', 'a[href^="/community/"]'].join(",")).forEach((t) => {
    (t.closest(".header-link-wrap") || t).remove();
  });
}, vn = () => {
  if (Do(), window.__personalCommunityObserver) return;
  const t = new MutationObserver(() => {
    Do();
  });
  t.observe(document.documentElement, { childList: !0, subtree: !0 }), window.__personalCommunityObserver = t;
}, Ut = (t, e, o) => {
  document.querySelectorAll(`header .header-link[href="${t}"]`).forEach((r) => {
    r.querySelectorAll(".personal-nav-subtitle").forEach((u) => u.remove());
    const n = r.querySelector(".txt");
    if (!n) return;
    O(r, e, { chinese: !0 }), n.classList.add("personal-nav-title");
    const i = document.createElement("div");
    i.className = "personal-nav-subtitle txt", i.dataset.originalText = o, i.textContent = o, r.appendChild(i), r.setAttribute("aria-label", `${e} — ${o}`);
  });
}, yn = () => {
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
}, Gt = "I DESIGN COHERENT COCKPITS.", Bt = "Senior HMI visual designer with 9+ years of experience specializing in visual direction, scalable design systems, and production-ready cockpit experiences.", xn = () => {
  var o, r;
  const t = document.querySelector(".home-hero-title .heading"), e = document.querySelector(".home-hero-desc .txt");
  t && t.getAttribute("aria-label") !== Gt && (t.innerHTML = "I DESIGN<br>COHERENT<br>COCKPITS.", t.setAttribute("aria-label", Gt), t.dataset.originalText = Gt), e && (e.getAttribute("aria-label") !== Bt && (e.textContent = Bt, e.setAttribute("aria-label", Bt), e.dataset.originalText = Bt), e.classList.add("personal-hero-summary")), No(), (o = document.querySelector(".home-hero-title")) == null || o.classList.remove("personal-review-outline"), (r = document.querySelector(".home-hero-desc")) == null || r.classList.remove("personal-review-outline");
}, bn = () => {
  const t = document.querySelector('.home-hero-btn[href="/contact"], .home-hero-btn[href="/careers"]');
  t && (t.setAttribute("href", "/careers"), O(t, "工作履历", { chinese: !0 }));
  const e = document.querySelector('.home-hero-btn[href="/services"], .home-hero-btn[href="/insights"]');
  e && (e.setAttribute("href", "/insights"), O(e, "项目经历", { chinese: !0 }));
}, Go = /* @__PURE__ */ new WeakSet(), jo = () => {
  en(), Qr(), tn(), nn(), un(), sn(), an(), ln(), cn(), dn(), hn(), mn(), fn(), gn(), En(), vn(), xn(), bn(), rn(['header .header-link[href="/about"]', 'header .header-link[href="/services"]', 'header .header-link[href="/industries"]', 'header .header-dropdown-link[href="/about"]', 'header .header-dropdown-link[href="/services"]', 'header .header-dropdown-link[href="/industries"]'].join(",")), So('header .header-link[href="/careers"]', 'header .header-link[href="/insights"]'), So('header .header-dropdown-link[href="/careers"]', 'header .header-dropdown-link[href="/insights"]'), Ut("/careers", "工作履历", "WORK EXPERIENCE"), Ut("/insights", "项目经历", "PROJECT EXPERIENCE"), Ut("/contact", "联系我吧", "CONTACT ME");
  const t = { "/": "首页", "/careers": "工作履历", "/insights": "项目经历", "/contact": "联系我吧" };
  document.querySelectorAll("header .header-dropdown-link").forEach((o) => {
    const r = t[o.getAttribute("href")];
    r && O(o, r, { chinese: !0 });
  }), document.querySelectorAll("header .header-btn").forEach((o) => {
    o.remove();
  }), yn(), jr();
  const e = document.querySelector(".home-hero-globe");
  e && Go.add(e);
}, An = (t) => {
  const e = document.querySelector(".header"), o = t.querySelector(".personal-career-copy"), r = t.querySelector(".career-title-word:last-child > span");
  if (!e || !o || !r) return () => {
  };
  const n = window.matchMedia("(min-width: 992px)"), i = window.matchMedia("(prefers-reduced-motion: reduce)"), u = o.querySelector(".career-hero-button");
  let a = !1;
  const d = () => {
    const g = a && n.matches && e.classList.contains("on-scroll");
    o.classList.toggle("on-hidden", g), u && (u.tabIndex = g ? -1 : 0, u.setAttribute("aria-hidden", String(g)));
  }, c = (g) => {
    g && (g.target !== r || g.animationName !== "project-title-enter") || (a = !0, r.removeEventListener("animationend", c), d());
  }, p = () => {
    i.matches && c();
  }, h = new MutationObserver(d);
  return h.observe(e, { attributes: !0, attributeFilter: ["class"] }), r.addEventListener("animationend", c), n.addEventListener("change", d), i.addEventListener("change", p), p(), () => {
    h.disconnect(), r.removeEventListener("animationend", c), n.removeEventListener("change", d), i.removeEventListener("change", p), o.classList.remove("on-hidden");
  };
}, Dt = /* @__PURE__ */ new Map(), Vo = () => {
  Dt.forEach(({ root: t, cleanup: e }, o) => {
    o.isConnected || (e(), t.unmount(), Dt.delete(o));
  }), document.querySelectorAll('[data-barba-namespace="career"]').forEach((t) => {
    const e = t.querySelector(".personal-career-fibers");
    if (!e || t.dataset.careerHeroBound) return;
    t.dataset.careerHeroBound = "true";
    const o = () => {
      if (!t.isConnected || Dt.has(t)) return;
      const r = Jt.createRoot(e), n = An(t), i = Vr(t), u = Xr(t);
      Dt.set(t, { root: r, cleanup: () => {
        n(), i(), u();
      } }), r.render(Ve.jsx(Gr, { glowColor: "#2e60ff", layers: 3, twist: 1.2, threads: 72, fiberStyle: "dots", depthOfField: 0.85, hoverEffect: "focus", intro: !0, mouseInteraction: !0, lineColor: "#54b0ff", secondaryColor: "#0051f2", waves: 1.6, spread: 1.4, scale: 1.35, perspective: 0.7, density: 1.05, thickness: 0.9, foldGlow: 1.5, rollSpeed: 0.58, particles: 1.2, sparkle: 0.7, brightness: 1.85 })), t.classList.add("career-hero-ready");
    };
    t.addEventListener("oncePlay", o, { once: !0 }), t.addEventListener("enterPlay", o, { once: !0 });
  });
}, Mt = /* @__PURE__ */ new Map(), Xo = () => {
  const t = window.location.pathname === "/" ? 1 : 0;
  document.documentElement.classList.toggle("personal-page-scrolled", eo().scrollTop > t);
}, wn = (t) => {
  const e = t == null ? void 0 : t.querySelector(".header-inner .header-act");
  if (!e || e.querySelector(".personal-back-to-top")) return;
  const o = document.createElement("button");
  o.type = "button", o.className = "personal-back-to-top personal-font-misans", o.textContent = "返回顶部", o.addEventListener("click", () => {
    var r;
    window.location.hash && window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search), (r = t.querySelector(".header-logo")) == null || r.focus({ preventScroll: !0 }), ur();
  }), e.append(o);
}, $o = () => {
  const t = window.location.pathname.replace(/\/+$/, "") || "/", e = t === "/careers" || t.startsWith("/projects/"), o = document.querySelector(".header");
  o == null || o.classList.add("personal-glass-header"), o == null || o.classList.toggle("personal-dark-header", e), wn(o), Xo();
}, Cn = () => {
  Mt.forEach((t, e) => {
    e.isConnected || (t.unmount(), Mt.delete(e));
  });
}, Yo = () => {
  Yr(), ir(), document.querySelectorAll(".personal-project-page").forEach((t) => {
    if (t.dataset.heroBound) return;
    t.dataset.heroBound = "true";
    const e = () => {
      t.classList.add("project-hero-ready"), $r(t);
      const o = t.querySelector(".personal-project-light");
      if (!o || Mt.has(t)) return;
      const r = Jt.createRoot(o);
      Mt.set(t, r), r.render(Ve.jsx(br, { page: t }));
    };
    t.addEventListener("oncePlay", e, { once: !0 }), t.addEventListener("enterPlay", e, { once: !0 }), t.classList.contains("project-hero-ready") && e();
  });
}, Ko = () => {
  var r;
  document.querySelectorAll(".home-hero-globe #globe").forEach((n) => {
    n.removeAttribute("id"), n.dataset.replacedBy = "light-pillar";
  });
  const t = document.querySelector(".home-hero-globe");
  if (!t || t.querySelector("#personal-light-pillar-root")) return;
  window.__personalLightPillarRoot && window.__personalLightPillarElement && !window.__personalLightPillarElement.isConnected && (window.__personalLightPillarRoot.unmount(), window.__personalLightPillarRoot = null, window.__personalLightPillarElement = null), window.__personalLightPillarRoot && ((r = window.__personalLightPillarElement) != null && r.isConnected) && (window.__retiredLightPillars || (window.__retiredLightPillars = [])).push({ root: window.__personalLightPillarRoot, element: window.__personalLightPillarElement });
  const e = document.createElement("div");
  e.id = "personal-light-pillar-root", e.setAttribute("aria-hidden", "true"), t.append(e);
  const o = Jt.createRoot(e);
  o.render(Ve.jsx(dr, { topColor: "#0016ff", bottomColor: "#49ddff", intensity: 0.95, rotationSpeed: 0.12, glowAmount: 4e-3, pillarWidth: 2.7, pillarHeight: 0.18, noiseIntensity: 0.5, pillarRotation: 42, interactive: !0, mixBlendMode: "normal", quality: "medium", className: "personal-hero-light-pillar" })), window.__personalLightPillarRoot = o, window.__personalLightPillarElement = e;
}, Rt = (t) => Math.min(1, Math.max(0, t)), Re = (t, e, o) => {
  const r = Rt((t - e) / (o - e));
  return r * r * (3 - 2 * r);
}, ke = (t, e, o) => t + (e - t) * o, To = 177, Fn = Array.from({ length: 8 }, (t, e) => `/runtime/media/portfolio-tesla/turn-sheets-progressive-v1/${e}.webp`), Sn = (t) => {
  const e = t.getContext("2d", { alpha: !0 }), o = [0, 4, 2, 6, 1, 5, 3, 7], r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set();
  let a = !1, d = 1, c = -1, p, h;
  const g = matchMedia("(pointer: coarse)").matches, A = () => {
    if (!(a || document.hidden || innerWidth <= 767))
      for (const v of o.slice(0, d)) {
        if (n.size >= (g ? 2 : 3)) break;
        if (r.has(v) || n.has(v) || u.has(v)) continue;
        n.add(v);
        const y = new Image();
        y.decoding = "async", y.fetchPriority = v === 0 ? "auto" : "low", y.onload = async () => {
          var w;
          try {
            await ((w = y.decode) == null ? void 0 : w.call(y));
          } catch {
          }
          a || (n.delete(v), y.naturalWidth && r.set(v, y), A());
        }, y.onerror = () => {
          if (!a) {
            if (i.has(v)) {
              n.delete(v), u.add(v), d = Math.min(8, d + 1), A();
              return;
            }
            i.add(v), setTimeout(() => {
              n.delete(v), A();
            }, 900);
          }
        }, y.src = Fn[v];
      }
  };
  return { prepare(v) {
    const y = v < 0.16 ? 1 : v < 0.38 ? 2 : v < 0.56 ? 4 : 8;
    y > d && (d = y), r.size < d && A();
  }, dispose() {
    a = !0, r.clear(), t.width = t.height = 1;
  }, isReady() {
    return r.size > 0;
  }, get revision() {
    return r.size;
  }, render(v, y) {
    if (!r.size) return;
    const w = Math.round(Rt(v) * (To - 1));
    let P = w;
    for (let F = 0; F < 8; F++) {
      const D = w - F, _ = w + F;
      if (D >= 0 && r.has(D % 8)) {
        P = D;
        break;
      }
      if (_ < To && r.has(_ % 8)) {
        P = _;
        break;
      }
    }
    const B = Math.min(window.devicePixelRatio || 1, 2);
    if (P === c && y === p && h === B) return;
    const M = y * 0.6, z = Math.max(1, Math.round(y * B)), E = Math.max(1, Math.round(M * B));
    (t.width !== z || t.height !== E) && (t.width = z, t.height = E), e.setTransform(B, 0, 0, B, 0, 0), e.clearRect(0, 0, y, M), e.imageSmoothingEnabled = !0, e.imageSmoothingQuality = "high";
    const L = Math.floor(P / 8);
    e.drawImage(r.get(P % 8), L % 5 * 720, Math.floor(L / 5) * 432, 720, 432, 0, 0, y, M), c = P, p = y, h = B;
  } };
};
let rt, jt;
function Bn() {
  const t = document.querySelector(".home-why-ship-wave video");
  if (t === jt || (rt == null || rt.disconnect(), jt = t, !(t != null && t.querySelector("[data-wake-src]")))) return;
  const e = () => {
    rt == null || rt.disconnect();
    for (const o of t.querySelectorAll("[data-wake-src]"))
      o.src = o.dataset.wakeSrc, o.removeAttribute("data-wake-src");
    t.load(), t.autoplay && !matchMedia("(prefers-reduced-motion: reduce)").matches && t.play().catch(() => {
    });
  };
  if (!window.IntersectionObserver) return e();
  rt = new IntersectionObserver((o) => {
    o.some((r) => r.isIntersecting && r.target === jt) && e();
  }, { rootMargin: "400% 0px" }), rt.observe(t);
}
let mt, Vt;
function Dn() {
  var e;
  const t = document.querySelector('webflow-3d[scene="OceanScene"]');
  t !== Vt && (mt == null || mt.disconnect(), Vt = t, !(!t || !window.IntersectionObserver || (e = navigator.connection) != null && e.saveData) && (mt = new IntersectionObserver((o) => {
    if (o.some((r) => r.isIntersecting && r.target === Vt) && t.getClientRects().length) {
      mt.disconnect();
      for (const r of ["vendor-three-C1Qcwpnq.js", "WakeSimulation-B8aCyxpg.js", "OceanScene-Gqda9G99.js"]) {
        const n = "/runtime/chunks/" + r;
        if (document.querySelector('link[href="' + n + '"]')) continue;
        const i = document.createElement("link");
        i.rel = "modulepreload", i.href = n, i.fetchPriority = "low", document.head.append(i);
      }
      for (const r of ["water-normal", "ocean-envmap", "ocean-overlay"]) {
        const n = new Image();
        n.crossOrigin = "anonymous", n.fetchPriority = "low", n.src = "/images/ocean/" + r + ".webp";
      }
    }
  }, { rootMargin: "550% 0px" }), mt.observe(t)));
}
const Zt = matchMedia("(min-width: 768px)");
Zt.addEventListener("change", () => {
  Zt.matches && to();
});
const to = () => {
  var z, E, L, F, D, _, Ce, me, Le, K, Q;
  if (Bn(), Dn(), !Zt.matches) return;
  const t = document.querySelector(".home-service-second-screen"), e = t == null ? void 0 : t.querySelector(".home-service-truck"), o = t == null ? void 0 : t.querySelector(".home-service-truck-inner"), r = document.querySelector(".home-service-third-screen"), n = r == null ? void 0 : r.querySelector(".home-service-new-truck-inner.only-car"), i = r == null ? void 0 : r.closest(".home-service");
  if (!t || !e || !o || !r || !n || (E = (z = window.__personalCarHandoff) == null ? void 0 : z.root) != null && E.isConnected && ((F = (L = window.__personalCarHandoff) == null ? void 0 : L.cameraRoot) != null && F.isConnected) && ((_ = (D = window.__personalCarHandoff) == null ? void 0 : D.routeRoot) != null && _.isConnected))
    return;
  (Ce = window.__personalCarHandoff) != null && Ce.raf && window.cancelAnimationFrame(window.__personalCarHandoff.raf), (Le = (me = window.__personalCarHandoff) == null ? void 0 : me.cameraSequence) == null || Le.dispose(), (Q = (K = window.__personalCarHandoff) == null ? void 0 : K.cameraRoot) == null || Q.remove();
  const u = document.createElement("div");
  u.className = "portfolio-car-handoff", u.setAttribute("aria-hidden", "true"), u.innerHTML = `
    <div class="portfolio-car-side-layer">
      <img class="portfolio-car-side-body" src="/runtime/media/portfolio-tesla/side-body.webp?v=taillight-red-v33" alt="" />
      <img class="portfolio-car-wheel portfolio-car-wheel--front" src="/runtime/media/portfolio-tesla/side-wheel-front.webp?v=taillight-red-v33" alt="" />
      <img class="portfolio-car-wheel portfolio-car-wheel--rear" src="/runtime/media/portfolio-tesla/side-wheel-rear.webp?v=taillight-red-v33" alt="" />
    </div>
    <div class="portfolio-loading-ramp">
      <img src="/runtime/media/portfolio-car/loading-ramp-silver.png" alt="" />
    </div>
  `, e.insertBefore(u, o);
  const a = document.createElement("div");
  a.className = "portfolio-car-camera-overlay", a.setAttribute("aria-hidden", "true"), a.innerHTML = `
    <canvas class="portfolio-car-camera-sequence"></canvas>
  `, document.body.append(a);
  const d = a.querySelector(".portfolio-car-camera-sequence");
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
  const h = { root: u, cameraRoot: a, routeRoot: p, cameraSequence: c, raf: null, visualProgress: null, lastFrameTime: null };
  let g, A, v, y, w;
  const P = /* @__PURE__ */ new Map(), B = (Z, W) => {
    P.get(Z) !== W && (P.set(Z, W), u.style.setProperty(Z, W), a.style.setProperty(Z, W));
  }, M = (Z) => {
    if (!u.isConnected || !p.isConnected) {
      c == null || c.dispose(), a.remove(), window.__personalCarHandoff = null;
      return;
    }
    const W = window.innerWidth, U = window.innerHeight;
    if (W <= 767) {
      c == null || c.dispose(), a.remove(), u.remove(), p.remove(), window.__personalCarHandoff = null;
      return;
    }
    if (g !== scrollY || A !== W || v !== U || y !== (c == null ? void 0 : c.revision))
      g = scrollY, A = W, v = U, y = c == null ? void 0 : c.revision, w = Z;
    else if (Z - w > 1100 && h.settled) {
      h.raf = window.requestAnimationFrame(M), h.lastFrameTime = Z;
      return;
    }
    const l = t.getBoundingClientRect();
    !c && window.scrollY > 24 && l.top < U * 2 && l.bottom > -U * 2 && (h.cameraSequence = c = Sn(d));
    const be = l.top + window.scrollY, X = Math.max(1, t.offsetHeight - U), ce = Rt((window.scrollY - be) / X);
    if (c == null || c.prepare(ce), h.visualProgress === null || h.lastFrameTime === null)
      h.visualProgress = ce;
    else {
      const Qo = Math.min(0.05, Math.max(0, (Z - h.lastFrameTime) / 1e3)), er = ce > 0.87 && ce < 0.97 ? 8.5 : 13.5, tr = 1 - Math.exp(-Qo * er);
      h.visualProgress = ke(h.visualProgress, ce, tr), Math.abs(ce - h.visualProgress) < 2e-5 && (h.visualProgress = ce);
    }
    h.lastFrameTime = Z, h.settled = h.visualProgress === ce;
    const se = Rt(h.visualProgress), qe = Re(se, 0.775, 0.798), ee = Re(se, 0.786, 0.822), ve = Re(se, 0.82, 0.864), te = Re(se, 0.858, 0.906), J = Re(se, 0.842, 0.878), G = Re(se, 0.886, 0.958), ie = Re(se, 0.952, 0.966), j = o.getBoundingClientRect(), s = n.getBoundingClientRect(), ae = Math.min(W * 0.215, Math.max(W * 0.15, j.width * 0.42)), Se = ae * (380 / 1255), Be = j.left + j.width * 0.125, De = Be + Math.max(12, j.width * 0.012), Ie = j.top + j.height * 0.93, Fe = j.top + j.height * 0.735, Te = Be + ae * 0.02, ze = Math.max(12, Be - ae * 1.18), ye = Math.min(W * 0.46, Be + ae * 1.24), Ze = ke(Te, ze, ve), de = ke(Ze, ye, te), ue = Math.max(ae * 1.58, j.width * 0.29), Pe = Math.max(1, Ie - Fe), Ae = -Math.min(12, Math.max(4, Math.asin(Math.min(0.98, Pe / ue)) * (180 / Math.PI))), fe = de + ae * 0.5, T = Math.max(0, Math.min(ue, De - fe)), m = Math.min(Ie, Fe + T * Math.tan(Math.abs(Ae) * (Math.PI / 180))), S = ue * (97 / 1534) * 0.335, k = 0.968, $ = Math.abs(Ae) * (Math.PI / 180), I = 0.5 + (k - 0.5) * Math.cos($), pe = m - S - Se * I - 0, xe = Re(te, 0.14, 0.72), Je = Math.max(2, Se * 0.018), $e = ke(pe, Ie - Se * k - Je, xe), le = s.left + s.width * 0.5, it = s.top + s.height * 0.5, Qe = p.getBoundingClientRect(), Ye = (i == null ? void 0 : i.getBoundingClientRect().bottom) ?? U, _e = Math.max(1, Qe.height), ut = Math.max(0, Math.min(1, (Qe.bottom - Ye) / _e)), Xe = Re(ut, 0, 1), st = Re(ut, 0.16, 0.96), at = ke(0, 34, Xe), lt = ke(1, 0.44, Xe), ct = ke(1, 0.74, Xe), dt = ke(0, 0.8, Xe), f = de + ae * 0.5, b = $e + Se * 0.52, C = Re(se, 0.902, 0.95), R = ke(f, le, C), Y = ke(b, it, C), H = ae * 0.92, V = s.width * 0.46 * 0.96 * 0.92, re = Re(se, 0.942, 0.952), q = ke(H, V, re) / 0.92, Me = Math.max(1, ae * 0.1689), Ne = (ze - Te) * ve, Ee = (ye - ze) * te, N = (le - (ye + ae * 0.5)) * C, Oe = (Ne + Ee + N) / (Math.PI * Me) * 360, xt = 1 - xe, Zo = Ae * xt, Lt = qe * (1 - ie);
    B("--portfolio-scene-opacity", String(qe));
    const oo = Re(G, 0, 0.045) * (c != null && c.isReady() ? 1 : 0);
    B("--portfolio-side-opacity", String(Lt * (1 - oo))), B("--portfolio-sequence-opacity", String(Lt * oo)), B("--portfolio-ramp-opacity", String(qe * (1 - J))), B("--portfolio-ramp-open", String(ee)), B("--portfolio-car-x", `${de}px`), B("--portfolio-car-y", `${$e}px`), B("--portfolio-car-width", `${ae}px`), B("--portfolio-car-bob", `${Math.sin(te * Math.PI * 3) * 1.25 * (1 - G)}px`), B("--portfolio-car-ramp-tilt", `${Zo}deg`), B("--portfolio-wheel-turn", `${-Oe}deg`), B("--portfolio-side-blur", "0px"), B("--portfolio-transition-blur", "0px"), B("--portfolio-oblique-blur", "0px"), B("--portfolio-low-oblique-blur", "0px"), B("--portfolio-high-oblique-blur", "0px"), B("--portfolio-near-top-blur", "0px"), B("--portfolio-transition-x", `${R}px`), B("--portfolio-transition-y", `${Y}px`), B("--portfolio-transition-width", `${q}px`), Lt > 0 && G > 0 && (c == null || c.render(G, q)), B("--portfolio-ramp-hinge-x", `${De}px`), B("--portfolio-ramp-hinge-y", `${Fe}px`), B("--portfolio-ramp-width", `${ue}px`), B("--portfolio-ramp-angle", `${ke(90, Ae, ee)}deg`), B("--portfolio-ramp-extension", String(ke(0.34, 1, ee))), t.style.setProperty("--portfolio-source-truck-opacity", String(1 - J)), t.classList.toggle("portfolio-truck-fading", J > 1e-3), r.style.setProperty("--portfolio-route-car-entry-opacity", String(1 - st)), r.style.setProperty("--portfolio-route-car-entry-advance", `${at}%`), r.style.setProperty("--portfolio-route-car-entry-scale-x", String(lt)), r.style.setProperty("--portfolio-route-car-entry-scale-y", String(ct)), r.style.setProperty("--portfolio-route-car-entry-blur", `${dt}px`), r.style.setProperty("--portfolio-route-car-opacity", String(ie));
    const Jo = Re(ie, 0.08, 0.72);
    r.style.setProperty("--portfolio-route-headlight-power", String(Jo)), h.raf = window.requestAnimationFrame(M);
  };
  h.raf = window.requestAnimationFrame(M), window.__personalCarHandoff = h;
}, Tn = () => {
  const t = document.querySelector(".home-hero-globe");
  return !!(t && !Go.has(t));
}, Mn = () => {
  window.__retiredLightPillars = (window.__retiredLightPillars || []).filter(({ root: t, element: e }) => e.isConnected ? !0 : (t.unmount(), !1)), !(!window.__personalLightPillarRoot || !window.__personalLightPillarElement || window.__personalLightPillarElement.isConnected) && (window.__personalLightPillarRoot.unmount(), window.__personalLightPillarRoot = null, window.__personalLightPillarElement = null);
}, Rn = () => {
  const t = document.querySelector("footer.footer"), e = document.querySelector("#source-image-footer"), o = t == null ? void 0 : t.querySelector(".footer-main-map"), r = o == null ? void 0 : o.querySelector(".contact-hero-map-img img:not(.personal-footer-map-density-layer)"), n = document.querySelector('header .header-link[href="/careers"]'), i = document.querySelector('header .header-link[href="/insights"]'), u = document.querySelector(['a[href="/about"]', 'a[href="/services"]', 'a[href="/industries"]', 'a[href^="/articles"]', 'a[href^="/ai-news"]', 'a[href^="/insights/"]'].join(","));
  return !!([...document.querySelectorAll(".header-logo, .loader-logo-ic")].some((d) => !d.querySelector(":scope > .personal-brand-wordmark")) || e && e.getAttribute("src") !== Wo || t && !t.classList.contains("personal-portfolio-footer") || o && o.dataset.mapRegion !== "china" || r && r.getAttribute("src") !== Ho || n && !n.querySelector(".personal-nav-subtitle") || i && !i.querySelector(".personal-nav-subtitle") || u);
};
let Xt = null;
const Ln = () => {
  No(), $o(), Yo(), Vo(), Oo(), Mn(), Cn();
  const t = Tn();
  (Rn() || t) && (Uo(), jo()), Ko(), document.querySelector(".home-hero-globe") && to();
}, $t = () => {
  Xt === null && (Xt = window.requestAnimationFrame(() => {
    Xt = null, Ln();
  }));
}, qn = () => {
  if (window.__personalRouteObserver) return;
  const t = new MutationObserver($t);
  t.observe(document.documentElement, { childList: !0, subtree: !0 }), window.addEventListener("pageshow", $t), window.addEventListener("popstate", $t), window.__personalRouteObserver = t;
}, Pn = (t) => {
  var r, n;
  if (t.defaultPrevented || t.button !== 0 || t.altKey || t.ctrlKey || t.metaKey || t.shiftKey) return;
  const e = (n = (r = t.target).closest) == null ? void 0 : n.call(r, 'a[href="#page-bottom"]'), o = e && document.getElementById("page-bottom");
  o && (t.preventDefault(), t.stopPropagation(), window.location.hash !== e.hash && window.history.pushState(window.history.state, "", e.hash), Ke.lenis ? (Ke.lenis.resize(), Ke.scrollTo("bottom", { immediate: !0, force: !0 })) : o.scrollIntoView({ behavior: "instant", block: "end" }), o.focus({ preventScroll: !0 }));
}, Mo = () => {
  $o(), document.addEventListener("scroll", Xo, { capture: !0, passive: !0 }), document.addEventListener("click", Pn, !0), Yo(), Vo(), Oo(), Uo(), jo(), Ko(), to(), qn();
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Mo, { once: !0 }) : Mo();

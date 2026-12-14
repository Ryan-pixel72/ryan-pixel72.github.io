import { r as tt, j as dn, c as qs } from "./client-DqHMEzeO.js";
import { a as kc, o as Wc, m as qc } from "/runtime/chunks/layout-bxqS8zEp.js";
import { t as Fn } from "/runtime/chunks/lenis-6J_bP97L.js";
import { i as Xc } from "./project-preview-warm-C_NDkhSr.js";
import { r as Yc } from "/runtime/chunks/scroll-aLXrmE61.js";
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
const Xs = "185", Kc = 0, ca = 1, $c = 2, Ur = 1, Zc = 2, $i = 3, Un = 0, qt = 1, Dn = 2, In = 0, ci = 1, $o = 2, ua = 3, ha = 4, Jc = 5, oi = 100, Qc = 101, jc = 102, eu = 103, tu = 104, nu = 200, iu = 201, ru = 202, ou = 203, Zo = 204, Jo = 205, su = 206, au = 207, lu = 208, cu = 209, uu = 210, hu = 211, du = 212, fu = 213, pu = 214, Qo = 0, jo = 1, es = 2, Ii = 3, ts = 4, ns = 5, is = 6, rs = 7, Dl = 0, mu = 1, gu = 2, xn = 0, Ll = 1, Fl = 2, Il = 3, Nl = 4, Ul = 5, Bl = 6, Ol = 7, zl = 300, ui = 301, Ni = 302, to = 303, no = 304, Zr = 306, os = 1e3, Ln = 1001, ss = 1002, It = 1003, vu = 1004, sr = 1005, Vt = 1006, io = 1007, ai = 1008, en = 1009, Vl = 1010, Gl = 1011, ji = 1012, Ys = 1013, yn = 1014, _n = 1015, Bn = 1016, Ks = 1017, $s = 1018, er = 1020, Hl = 35902, kl = 35899, Wl = 1021, ql = 1022, hn = 1023, On = 1026, li = 1027, Xl = 1028, Zs = 1029, hi = 1030, Js = 1031, Qs = 1033, Br = 33776, Or = 33777, zr = 33778, Vr = 33779, as = 35840, ls = 35841, cs = 35842, us = 35843, hs = 36196, ds = 37492, fs = 37496, ps = 37488, ms = 37489, Hr = 37490, gs = 37491, vs = 37808, _s = 37809, Es = 37810, xs = 37811, Ss = 37812, Ms = 37813, ys = 37814, As = 37815, bs = 37816, Ts = 37817, ws = 37818, Cs = 37819, Rs = 37820, Ps = 37821, Ds = 36492, Ls = 36494, Fs = 36495, Is = 36283, Ns = 36284, kr = 36285, Us = 36286, _u = 3200, da = 0, Eu = 1, Jn = "", Zt = "srgb", Wr = "srgb-linear", qr = "linear", mt = "srgb", gi = 7680, fa = 519, xu = 512, Su = 513, Mu = 514, js = 515, yu = 516, Au = 517, ea = 518, bu = 519, pa = 35044, ma = "300 es", En = 2e3, Xr = 2001;
function Tu(n) {
  for (let e = n.length - 1; e >= 0; --e)
    if (n[e] >= 65535) return !0;
  return !1;
}
function Yr(n) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", n);
}
function wu() {
  const n = Yr("canvas");
  return n.style.display = "block", n;
}
const ga = {};
function va(...n) {
  const e = "THREE." + n.shift();
  console.log(e, ...n);
}
function Yl(n) {
  const e = n[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    const t = n[1];
    t && t.isStackTrace ? n[0] += " " + t.getLocation() : n[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return n;
}
function Ge(...n) {
  n = Yl(n);
  const e = "THREE." + n.shift();
  {
    const t = n[0];
    t && t.isStackTrace ? console.warn(t.getError(e)) : console.warn(e, ...n);
  }
}
function at(...n) {
  n = Yl(n);
  const e = "THREE." + n.shift();
  {
    const t = n[0];
    t && t.isStackTrace ? console.error(t.getError(e)) : console.error(e, ...n);
  }
}
function Li(...n) {
  const e = n.join(" ");
  e in ga || (ga[e] = !0, Ge(...n));
}
function Cu(n, e, t) {
  return new Promise(function(i, r) {
    function o() {
      switch (n.clientWaitSync(e, n.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case n.WAIT_FAILED:
          r();
          break;
        case n.TIMEOUT_EXPIRED:
          setTimeout(o, t);
          break;
        default:
          i();
      }
    }
    setTimeout(o, t);
  });
}
const Ru = { [Qo]: jo, [es]: is, [ts]: rs, [Ii]: ns, [jo]: Qo, [is]: es, [rs]: ts, [ns]: Ii };
class fi {
  addEventListener(e, t) {
    this._listeners === void 0 && (this._listeners = {});
    const i = this._listeners;
    i[e] === void 0 && (i[e] = []), i[e].indexOf(t) === -1 && i[e].push(t);
  }
  hasEventListener(e, t) {
    const i = this._listeners;
    return i === void 0 ? !1 : i[e] !== void 0 && i[e].indexOf(t) !== -1;
  }
  removeEventListener(e, t) {
    const i = this._listeners;
    if (i === void 0) return;
    const r = i[e];
    if (r !== void 0) {
      const o = r.indexOf(t);
      o !== -1 && r.splice(o, 1);
    }
  }
  dispatchEvent(e) {
    const t = this._listeners;
    if (t === void 0) return;
    const i = t[e.type];
    if (i !== void 0) {
      e.target = this;
      const r = i.slice(0);
      for (let o = 0, s = r.length; o < s; o++)
        r[o].call(this, e);
      e.target = null;
    }
  }
}
const Ot = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], ro = Math.PI / 180, Bs = 180 / Math.PI;
function tr() {
  const n = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, i = Math.random() * 4294967295 | 0;
  return (Ot[n & 255] + Ot[n >> 8 & 255] + Ot[n >> 16 & 255] + Ot[n >> 24 & 255] + "-" + Ot[e & 255] + Ot[e >> 8 & 255] + "-" + Ot[e >> 16 & 15 | 64] + Ot[e >> 24 & 255] + "-" + Ot[t & 63 | 128] + Ot[t >> 8 & 255] + "-" + Ot[t >> 16 & 255] + Ot[t >> 24 & 255] + Ot[i & 255] + Ot[i >> 8 & 255] + Ot[i >> 16 & 255] + Ot[i >> 24 & 255]).toLowerCase();
}
function nt(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function Pu(n, e) {
  return (n % e + e) % e;
}
function oo(n, e, t) {
  return (1 - t) * n + t * e;
}
function Gi(n, e) {
  switch (e.constructor) {
    case Float32Array:
      return n;
    case Uint32Array:
      return n / 4294967295;
    case Uint16Array:
      return n / 65535;
    case Uint8Array:
      return n / 255;
    case Int32Array:
      return Math.max(n / 2147483647, -1);
    case Int16Array:
      return Math.max(n / 32767, -1);
    case Int8Array:
      return Math.max(n / 127, -1);
    default:
      throw new Error("THREE.MathUtils: Invalid component type.");
  }
}
function kt(n, e) {
  switch (e.constructor) {
    case Float32Array:
      return n;
    case Uint32Array:
      return Math.round(n * 4294967295);
    case Uint16Array:
      return Math.round(n * 65535);
    case Uint8Array:
      return Math.round(n * 255);
    case Int32Array:
      return Math.round(n * 2147483647);
    case Int16Array:
      return Math.round(n * 32767);
    case Int8Array:
      return Math.round(n * 127);
    default:
      throw new Error("THREE.MathUtils: Invalid component type.");
  }
}
const Kl = class {
  constructor(e = 0, t = 0) {
    this.x = e, this.y = t;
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
  set(e, t) {
    return this.x = e, this.y = t, this;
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
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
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
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this;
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
    const t = this.x, i = this.y, r = e.elements;
    return this.x = r[0] * t + r[3] * i + r[6], this.y = r[1] * t + r[4] * i + r[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, t) {
    return this.x = nt(this.x, e.x, t.x), this.y = nt(this.y, e.y, t.y), this;
  }
  clampScalar(e, t) {
    return this.x = nt(this.x, e, t), this.y = nt(this.y, e, t), this;
  }
  clampLength(e, t) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(nt(i, e, t));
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
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const i = this.dot(e) / t;
    return Math.acos(nt(i, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x, i = this.y - e.y;
    return t * t + i * i;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
  }
  lerpVectors(e, t, i) {
    return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this;
  }
  rotateAround(e, t) {
    const i = Math.cos(t), r = Math.sin(t), o = this.x - e.x, s = this.y - e.y;
    return this.x = o * i - s * r + e.x, this.y = o * r + s * i + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
};
Kl.prototype.isVector2 = !0;
let Be = Kl;
class Oi {
  constructor(e = 0, t = 0, i = 0, r = 1) {
    this.isQuaternion = !0, this._x = e, this._y = t, this._z = i, this._w = r;
  }
  static slerpFlat(e, t, i, r, o, s, a) {
    let c = i[r + 0], l = i[r + 1], d = i[r + 2], h = i[r + 3], u = o[s + 0], p = o[s + 1], _ = o[s + 2], M = o[s + 3];
    if (h !== M || c !== u || l !== p || d !== _) {
      let m = c * u + l * p + d * _ + h * M;
      m < 0 && (u = -u, p = -p, _ = -_, M = -M, m = -m);
      let g = 1 - a;
      if (m < 0.9995) {
        const R = Math.acos(m), C = Math.sin(R);
        g = Math.sin(g * R) / C, a = Math.sin(a * R) / C, c = c * g + u * a, l = l * g + p * a, d = d * g + _ * a, h = h * g + M * a;
      } else {
        c = c * g + u * a, l = l * g + p * a, d = d * g + _ * a, h = h * g + M * a;
        const R = 1 / Math.sqrt(c * c + l * l + d * d + h * h);
        c *= R, l *= R, d *= R, h *= R;
      }
    }
    e[t] = c, e[t + 1] = l, e[t + 2] = d, e[t + 3] = h;
  }
  static multiplyQuaternionsFlat(e, t, i, r, o, s) {
    const a = i[r], c = i[r + 1], l = i[r + 2], d = i[r + 3], h = o[s], u = o[s + 1], p = o[s + 2], _ = o[s + 3];
    return e[t] = a * _ + d * h + c * p - l * u, e[t + 1] = c * _ + d * u + l * h - a * p, e[t + 2] = l * _ + d * p + a * u - c * h, e[t + 3] = d * _ - a * h - c * u - l * p, e;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(e) {
    this._w = e, this._onChangeCallback();
  }
  set(e, t, i, r) {
    return this._x = e, this._y = t, this._z = i, this._w = r, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, t = !0) {
    const i = e._x, r = e._y, o = e._z, s = e._order, a = Math.cos, c = Math.sin, l = a(i / 2), d = a(r / 2), h = a(o / 2), u = c(i / 2), p = c(r / 2), _ = c(o / 2);
    switch (s) {
      case "XYZ":
        this._x = u * d * h + l * p * _, this._y = l * p * h - u * d * _, this._z = l * d * _ + u * p * h, this._w = l * d * h - u * p * _;
        break;
      case "YXZ":
        this._x = u * d * h + l * p * _, this._y = l * p * h - u * d * _, this._z = l * d * _ - u * p * h, this._w = l * d * h + u * p * _;
        break;
      case "ZXY":
        this._x = u * d * h - l * p * _, this._y = l * p * h + u * d * _, this._z = l * d * _ + u * p * h, this._w = l * d * h - u * p * _;
        break;
      case "ZYX":
        this._x = u * d * h - l * p * _, this._y = l * p * h + u * d * _, this._z = l * d * _ - u * p * h, this._w = l * d * h + u * p * _;
        break;
      case "YZX":
        this._x = u * d * h + l * p * _, this._y = l * p * h + u * d * _, this._z = l * d * _ - u * p * h, this._w = l * d * h - u * p * _;
        break;
      case "XZY":
        this._x = u * d * h - l * p * _, this._y = l * p * h - u * d * _, this._z = l * d * _ + u * p * h, this._w = l * d * h + u * p * _;
        break;
      default:
        Ge("Quaternion: .setFromEuler() encountered an unknown order: " + s);
    }
    return t === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, t) {
    const i = t / 2, r = Math.sin(i);
    return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(i), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    const t = e.elements, i = t[0], r = t[4], o = t[8], s = t[1], a = t[5], c = t[9], l = t[2], d = t[6], h = t[10], u = i + a + h;
    if (u > 0) {
      const p = 0.5 / Math.sqrt(u + 1);
      this._w = 0.25 / p, this._x = (d - c) * p, this._y = (o - l) * p, this._z = (s - r) * p;
    } else if (i > a && i > h) {
      const p = 2 * Math.sqrt(1 + i - a - h);
      this._w = (d - c) / p, this._x = 0.25 * p, this._y = (r + s) / p, this._z = (o + l) / p;
    } else if (a > h) {
      const p = 2 * Math.sqrt(1 + a - i - h);
      this._w = (o - l) / p, this._x = (r + s) / p, this._y = 0.25 * p, this._z = (c + d) / p;
    } else {
      const p = 2 * Math.sqrt(1 + h - i - a);
      this._w = (s - r) / p, this._x = (o + l) / p, this._y = (c + d) / p, this._z = 0.25 * p;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e, t) {
    let i = e.dot(t) + 1;
    return i < 1e-8 ? (i = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = i) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = i)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = i), this.normalize();
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(nt(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    const i = this.angleTo(e);
    if (i === 0) return this;
    const r = Math.min(1, t / i);
    return this.slerp(e, r), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let e = this.length();
    return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
  }
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  multiplyQuaternions(e, t) {
    const i = e._x, r = e._y, o = e._z, s = e._w, a = t._x, c = t._y, l = t._z, d = t._w;
    return this._x = i * d + s * a + r * l - o * c, this._y = r * d + s * c + o * a - i * l, this._z = o * d + s * l + i * c - r * a, this._w = s * d - i * a - r * c - o * l, this._onChangeCallback(), this;
  }
  slerp(e, t) {
    let i = e._x, r = e._y, o = e._z, s = e._w, a = this.dot(e);
    a < 0 && (i = -i, r = -r, o = -o, s = -s, a = -a);
    let c = 1 - t;
    if (a < 0.9995) {
      const l = Math.acos(a), d = Math.sin(l);
      c = Math.sin(c * l) / d, t = Math.sin(t * l) / d, this._x = this._x * c + i * t, this._y = this._y * c + r * t, this._z = this._z * c + o * t, this._w = this._w * c + s * t, this._onChangeCallback();
    } else
      this._x = this._x * c + i * t, this._y = this._y * c + r * t, this._z = this._z * c + o * t, this._w = this._w * c + s * t, this.normalize();
    return this;
  }
  slerpQuaternions(e, t, i) {
    return this.copy(e).slerp(t, i);
  }
  random() {
    const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), i = Math.random(), r = Math.sqrt(1 - i), o = Math.sqrt(i);
    return this.set(r * Math.sin(e), r * Math.cos(e), o * Math.sin(t), o * Math.cos(t));
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  fromArray(e, t = 0) {
    return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
  }
  fromBufferAttribute(e, t) {
    return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
const $l = class {
  constructor(e = 0, t = 0, i = 0) {
    this.x = e, this.y = t, this.z = i;
  }
  set(e, t, i) {
    return i === void 0 && (i = this.z), this.x = e, this.y = t, this.z = i, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this;
  }
  multiplyVectors(e, t) {
    return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
  }
  applyEuler(e) {
    return this.applyQuaternion(_a.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(_a.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    const t = this.x, i = this.y, r = this.z, o = e.elements;
    return this.x = o[0] * t + o[3] * i + o[6] * r, this.y = o[1] * t + o[4] * i + o[7] * r, this.z = o[2] * t + o[5] * i + o[8] * r, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    const t = this.x, i = this.y, r = this.z, o = e.elements, s = 1 / (o[3] * t + o[7] * i + o[11] * r + o[15]);
    return this.x = (o[0] * t + o[4] * i + o[8] * r + o[12]) * s, this.y = (o[1] * t + o[5] * i + o[9] * r + o[13]) * s, this.z = (o[2] * t + o[6] * i + o[10] * r + o[14]) * s, this;
  }
  applyQuaternion(e) {
    const t = this.x, i = this.y, r = this.z, o = e.x, s = e.y, a = e.z, c = e.w, l = 2 * (s * r - a * i), d = 2 * (a * t - o * r), h = 2 * (o * i - s * t);
    return this.x = t + c * l + s * h - a * d, this.y = i + c * d + a * l - o * h, this.z = r + c * h + o * d - s * l, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    const t = this.x, i = this.y, r = this.z, o = e.elements;
    return this.x = o[0] * t + o[4] * i + o[8] * r, this.y = o[1] * t + o[5] * i + o[9] * r, this.z = o[2] * t + o[6] * i + o[10] * r, this.normalize();
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
  }
  clamp(e, t) {
    return this.x = nt(this.x, e.x, t.x), this.y = nt(this.y, e.y, t.y), this.z = nt(this.z, e.z, t.z), this;
  }
  clampScalar(e, t) {
    return this.x = nt(this.x, e, t), this.y = nt(this.y, e, t), this.z = nt(this.z, e, t), this;
  }
  clampLength(e, t) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(nt(i, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
  }
  lerpVectors(e, t, i) {
    return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this.z = e.z + (t.z - e.z) * i, this;
  }
  cross(e) {
    return this.crossVectors(this, e);
  }
  crossVectors(e, t) {
    const i = e.x, r = e.y, o = e.z, s = t.x, a = t.y, c = t.z;
    return this.x = r * c - o * a, this.y = o * s - i * c, this.z = i * a - r * s, this;
  }
  projectOnVector(e) {
    const t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    const i = e.dot(this) / t;
    return this.copy(e).multiplyScalar(i);
  }
  projectOnPlane(e) {
    return so.copy(this).projectOnVector(e), this.sub(so);
  }
  reflect(e) {
    return this.sub(so.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const i = this.dot(e) / t;
    return Math.acos(nt(i, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x, i = this.y - e.y, r = this.z - e.z;
    return t * t + i * i + r * r;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, i) {
    const r = Math.sin(t) * e;
    return this.x = r * Math.sin(i), this.y = Math.cos(t) * e, this.z = r * Math.cos(i), this;
  }
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  setFromCylindricalCoords(e, t, i) {
    return this.x = e * Math.sin(t), this.y = i, this.z = e * Math.cos(t), this;
  }
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this;
  }
  setFromMatrixScale(e) {
    const t = this.setFromMatrixColumn(e, 0).length(), i = this.setFromMatrixColumn(e, 1).length(), r = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = i, this.z = r, this;
  }
  setFromMatrixColumn(e, t) {
    return this.fromArray(e.elements, t * 4);
  }
  setFromMatrix3Column(e, t) {
    return this.fromArray(e.elements, t * 3);
  }
  setFromEuler(e) {
    return this.x = e._x, this.y = e._y, this.z = e._z, this;
  }
  setFromColor(e) {
    return this.x = e.r, this.y = e.g, this.z = e.b, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    const e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, i = Math.sqrt(1 - t * t);
    return this.x = i * Math.cos(e), this.y = t, this.z = i * Math.sin(e), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
};
$l.prototype.isVector3 = !0;
let G = $l;
const so = new G(), _a = new Oi(), Zl = class {
  constructor(e, t, i, r, o, s, a, c, l) {
    this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, t, i, r, o, s, a, c, l);
  }
  set(e, t, i, r, o, s, a, c, l) {
    const d = this.elements;
    return d[0] = e, d[1] = r, d[2] = a, d[3] = t, d[4] = o, d[5] = c, d[6] = i, d[7] = s, d[8] = l, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(e) {
    const t = this.elements, i = e.elements;
    return t[0] = i[0], t[1] = i[1], t[2] = i[2], t[3] = i[3], t[4] = i[4], t[5] = i[5], t[6] = i[6], t[7] = i[7], t[8] = i[8], this;
  }
  extractBasis(e, t, i) {
    return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), i.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(e) {
    const t = e.elements;
    return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    const i = e.elements, r = t.elements, o = this.elements, s = i[0], a = i[3], c = i[6], l = i[1], d = i[4], h = i[7], u = i[2], p = i[5], _ = i[8], M = r[0], m = r[3], g = r[6], R = r[1], C = r[4], x = r[7], S = r[2], b = r[5], w = r[8];
    return o[0] = s * M + a * R + c * S, o[3] = s * m + a * C + c * b, o[6] = s * g + a * x + c * w, o[1] = l * M + d * R + h * S, o[4] = l * m + d * C + h * b, o[7] = l * g + d * x + h * w, o[2] = u * M + p * R + _ * S, o[5] = u * m + p * C + _ * b, o[8] = u * g + p * x + _ * w, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], i = e[1], r = e[2], o = e[3], s = e[4], a = e[5], c = e[6], l = e[7], d = e[8];
    return t * s * d - t * a * l - i * o * d + i * a * c + r * o * l - r * s * c;
  }
  invert() {
    const e = this.elements, t = e[0], i = e[1], r = e[2], o = e[3], s = e[4], a = e[5], c = e[6], l = e[7], d = e[8], h = d * s - a * l, u = a * c - d * o, p = l * o - s * c, _ = t * h + i * u + r * p;
    if (_ === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const M = 1 / _;
    return e[0] = h * M, e[1] = (r * l - d * i) * M, e[2] = (a * i - r * s) * M, e[3] = u * M, e[4] = (d * t - r * c) * M, e[5] = (r * o - a * t) * M, e[6] = p * M, e[7] = (i * c - l * t) * M, e[8] = (s * t - i * o) * M, this;
  }
  transpose() {
    let e;
    const t = this.elements;
    return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
  }
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  transposeIntoArray(e) {
    const t = this.elements;
    return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
  }
  setUvTransform(e, t, i, r, o, s, a) {
    const c = Math.cos(o), l = Math.sin(o);
    return this.set(i * c, i * l, -i * (c * s + l * a) + s + e, -r * l, r * c, -r * (-l * s + c * a) + a + t, 0, 0, 1), this;
  }
  scale(e, t) {
    return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(ao.makeScale(e, t)), this;
  }
  rotate(e) {
    return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(ao.makeRotation(-e)), this;
  }
  translate(e, t) {
    return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(ao.makeTranslation(e, t)), this;
  }
  makeTranslation(e, t) {
    return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
  }
  makeRotation(e) {
    const t = Math.cos(e), i = Math.sin(e);
    return this.set(t, -i, 0, i, t, 0, 0, 0, 1), this;
  }
  makeScale(e, t) {
    return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
  }
  equals(e) {
    const t = this.elements, i = e.elements;
    for (let r = 0; r < 9; r++)
      if (t[r] !== i[r]) return !1;
    return !0;
  }
  fromArray(e, t = 0) {
    for (let i = 0; i < 9; i++)
      this.elements[i] = e[i + t];
    return this;
  }
  toArray(e = [], t = 0) {
    const i = this.elements;
    return e[t] = i[0], e[t + 1] = i[1], e[t + 2] = i[2], e[t + 3] = i[3], e[t + 4] = i[4], e[t + 5] = i[5], e[t + 6] = i[6], e[t + 7] = i[7], e[t + 8] = i[8], e;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
};
Zl.prototype.isMatrix3 = !0;
let $e = Zl;
const ao = new $e(), Ea = new $e().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), xa = new $e().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function Du() {
  const n = { enabled: !0, workingColorSpace: Wr, spaces: {}, convert: function(r, o, s) {
    return this.enabled === !1 || o === s || !o || !s || (this.spaces[o].transfer === mt && (r.r = Nn(r.r), r.g = Nn(r.g), r.b = Nn(r.b)), this.spaces[o].primaries !== this.spaces[s].primaries && (r.applyMatrix3(this.spaces[o].toXYZ), r.applyMatrix3(this.spaces[s].fromXYZ)), this.spaces[s].transfer === mt && (r.r = Fi(r.r), r.g = Fi(r.g), r.b = Fi(r.b))), r;
  }, workingToColorSpace: function(r, o) {
    return this.convert(r, this.workingColorSpace, o);
  }, colorSpaceToWorking: function(r, o) {
    return this.convert(r, o, this.workingColorSpace);
  }, getPrimaries: function(r) {
    return this.spaces[r].primaries;
  }, getTransfer: function(r) {
    return r === Jn ? qr : this.spaces[r].transfer;
  }, getToneMappingMode: function(r) {
    return this.spaces[r].outputColorSpaceConfig.toneMappingMode || "standard";
  }, getLuminanceCoefficients: function(r, o = this.workingColorSpace) {
    return r.fromArray(this.spaces[o].luminanceCoefficients);
  }, define: function(r) {
    Object.assign(this.spaces, r);
  }, _getMatrix: function(r, o, s) {
    return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[s].fromXYZ);
  }, _getDrawingBufferColorSpace: function(r) {
    return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(r = this.workingColorSpace) {
    return this.spaces[r].workingColorSpaceConfig.unpackColorSpace;
  }, fromWorkingColorSpace: function(r, o) {
    return Li("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), n.workingToColorSpace(r, o);
  }, toWorkingColorSpace: function(r, o) {
    return Li("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), n.colorSpaceToWorking(r, o);
  } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], i = [0.3127, 0.329];
  return n.define({ [Wr]: { primaries: e, whitePoint: i, transfer: qr, toXYZ: Ea, fromXYZ: xa, luminanceCoefficients: t, workingColorSpaceConfig: { unpackColorSpace: Zt }, outputColorSpaceConfig: { drawingBufferColorSpace: Zt } }, [Zt]: { primaries: e, whitePoint: i, transfer: mt, toXYZ: Ea, fromXYZ: xa, luminanceCoefficients: t, outputColorSpaceConfig: { drawingBufferColorSpace: Zt } } }), n;
}
const ot = Du();
function Nn(n) {
  return n < 0.04045 ? n * 0.0773993808 : Math.pow(n * 0.9478672986 + 0.0521327014, 2.4);
}
function Fi(n) {
  return n < 31308e-7 ? n * 12.92 : 1.055 * Math.pow(n, 0.41666) - 0.055;
}
let vi;
class Lu {
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u")
      return e.src;
    let i;
    if (e instanceof HTMLCanvasElement)
      i = e;
    else {
      vi === void 0 && (vi = Yr("canvas")), vi.width = e.width, vi.height = e.height;
      const r = vi.getContext("2d");
      e instanceof ImageData ? r.putImageData(e, 0, 0) : r.drawImage(e, 0, 0, e.width, e.height), i = vi;
    }
    return i.toDataURL(t);
  }
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
      const t = Yr("canvas");
      t.width = e.width, t.height = e.height;
      const i = t.getContext("2d");
      i.drawImage(e, 0, 0, e.width, e.height);
      const r = i.getImageData(0, 0, e.width, e.height), o = r.data;
      for (let s = 0; s < o.length; s++)
        o[s] = Nn(o[s] / 255) * 255;
      return i.putImageData(r, 0, 0), t;
    } else if (e.data) {
      const t = e.data.slice(0);
      for (let i = 0; i < t.length; i++)
        t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[i] = Math.floor(Nn(t[i] / 255) * 255) : t[i] = Nn(t[i]);
      return { data: t, width: e.width, height: e.height };
    } else
      return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}
let Fu = 0;
class ta {
  constructor(e = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: Fu++ }), this.uuid = tr(), this.data = e, this.dataReady = !0, this.version = 0;
  }
  getSize(e) {
    const t = this.data;
    return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : typeof VideoFrame < "u" && t instanceof VideoFrame ? e.set(t.displayWidth, t.displayHeight, 0) : t !== null ? e.set(t.width, t.height, t.depth || 0) : e.set(0, 0, 0), e;
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.images[this.uuid] !== void 0)
      return e.images[this.uuid];
    const i = { uuid: this.uuid, url: "" }, r = this.data;
    if (r !== null) {
      let o;
      if (Array.isArray(r)) {
        o = [];
        for (let s = 0, a = r.length; s < a; s++)
          r[s].isDataTexture ? o.push(lo(r[s].image)) : o.push(lo(r[s]));
      } else
        o = lo(r);
      i.url = o;
    }
    return t || (e.images[this.uuid] = i), i;
  }
}
function lo(n) {
  return typeof HTMLImageElement < "u" && n instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && n instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && n instanceof ImageBitmap ? Lu.getDataURL(n) : n.data ? { data: Array.from(n.data), width: n.width, height: n.height, type: n.data.constructor.name } : (Ge("Texture: Unable to serialize Texture."), {});
}
let Iu = 0;
const co = new G();
class Ht extends fi {
  constructor(e = Ht.DEFAULT_IMAGE, t = Ht.DEFAULT_MAPPING, i = Ln, r = Ln, o = Vt, s = ai, a = hn, c = en, l = Ht.DEFAULT_ANISOTROPY, d = Jn) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Iu++ }), this.uuid = tr(), this.name = "", this.source = new ta(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = i, this.wrapT = r, this.magFilter = o, this.minFilter = s, this.anisotropy = l, this.format = a, this.internalFormat = null, this.type = c, this.offset = new Be(0, 0), this.repeat = new Be(1, 1), this.center = new Be(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new $e(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = d, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0, this.normalized = !1;
  }
  get width() {
    return this.source.getSize(co).x;
  }
  get height() {
    return this.source.getSize(co).y;
  }
  get depth() {
    return this.source.getSize(co).z;
  }
  get image() {
    return this.source.data;
  }
  set image(e) {
    this.source.data = e;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.normalized = e.normalized, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
  }
  setValues(e) {
    for (const t in e) {
      const i = e[t];
      if (i === void 0) {
        Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);
        continue;
      }
      const r = this[t];
      if (r === void 0) {
        Ge(`Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      r && i && r.isVector2 && i.isVector2 || r && i && r.isVector3 && i.isVector3 || r && i && r.isMatrix3 && i.isMatrix3 ? r.copy(i) : this[t] = i;
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.textures[this.uuid] !== void 0)
      return e.textures[this.uuid];
    const i = { metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(e).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, normalized: this.normalized, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
    return Object.keys(this.userData).length > 0 && (i.userData = this.userData), t || (e.textures[this.uuid] = i), i;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(e) {
    if (this.mapping !== zl) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1)
      switch (this.wrapS) {
        case os:
          e.x = e.x - Math.floor(e.x);
          break;
        case Ln:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case ss:
          Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
          break;
      }
    if (e.y < 0 || e.y > 1)
      switch (this.wrapT) {
        case os:
          e.y = e.y - Math.floor(e.y);
          break;
        case Ln:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case ss:
          Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
          break;
      }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  set needsUpdate(e) {
    e === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  set needsPMREMUpdate(e) {
    e === !0 && this.pmremVersion++;
  }
}
Ht.DEFAULT_IMAGE = null;
Ht.DEFAULT_MAPPING = zl;
Ht.DEFAULT_ANISOTROPY = 1;
const Jl = class {
  constructor(e = 0, t = 0, i = 0, r = 1) {
    this.x = e, this.y = t, this.z = i, this.w = r;
  }
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  set(e, t, i, r) {
    return this.x = e, this.y = t, this.z = i, this.w = r, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this.w = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setW(e) {
    return this.w = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      case 3:
        this.w = t;
        break;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this.w += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
  }
  applyMatrix4(e) {
    const t = this.x, i = this.y, r = this.z, o = this.w, s = e.elements;
    return this.x = s[0] * t + s[4] * i + s[8] * r + s[12] * o, this.y = s[1] * t + s[5] * i + s[9] * r + s[13] * o, this.z = s[2] * t + s[6] * i + s[10] * r + s[14] * o, this.w = s[3] * t + s[7] * i + s[11] * r + s[15] * o, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    const t = Math.sqrt(1 - e.w * e.w);
    return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
  }
  setAxisAngleFromRotationMatrix(e) {
    let t, i, r, o;
    const c = e.elements, l = c[0], d = c[4], h = c[8], u = c[1], p = c[5], _ = c[9], M = c[2], m = c[6], g = c[10];
    if (Math.abs(d - u) < 0.01 && Math.abs(h - M) < 0.01 && Math.abs(_ - m) < 0.01) {
      if (Math.abs(d + u) < 0.1 && Math.abs(h + M) < 0.1 && Math.abs(_ + m) < 0.1 && Math.abs(l + p + g - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      t = Math.PI;
      const C = (l + 1) / 2, x = (p + 1) / 2, S = (g + 1) / 2, b = (d + u) / 4, w = (h + M) / 4, v = (_ + m) / 4;
      return C > x && C > S ? C < 0.01 ? (i = 0, r = 0.707106781, o = 0.707106781) : (i = Math.sqrt(C), r = b / i, o = w / i) : x > S ? x < 0.01 ? (i = 0.707106781, r = 0, o = 0.707106781) : (r = Math.sqrt(x), i = b / r, o = v / r) : S < 0.01 ? (i = 0.707106781, r = 0.707106781, o = 0) : (o = Math.sqrt(S), i = w / o, r = v / o), this.set(i, r, o, t), this;
    }
    let R = Math.sqrt((m - _) * (m - _) + (h - M) * (h - M) + (u - d) * (u - d));
    return Math.abs(R) < 1e-3 && (R = 1), this.x = (m - _) / R, this.y = (h - M) / R, this.z = (u - d) / R, this.w = Math.acos((l + p + g - 1) / 2), this;
  }
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
  }
  clamp(e, t) {
    return this.x = nt(this.x, e.x, t.x), this.y = nt(this.y, e.y, t.y), this.z = nt(this.z, e.z, t.z), this.w = nt(this.w, e.w, t.w), this;
  }
  clampScalar(e, t) {
    return this.x = nt(this.x, e, t), this.y = nt(this.y, e, t), this.z = nt(this.z, e, t), this.w = nt(this.w, e, t), this;
  }
  clampLength(e, t) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(nt(i, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
  }
  lerpVectors(e, t, i) {
    return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this.z = e.z + (t.z - e.z) * i, this.w = e.w + (t.w - e.w) * i, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
};
Jl.prototype.isVector4 = !0;
let Ct = Jl;
class Nu extends fi {
  constructor(e = 1, t = 1, i = {}) {
    super(), i = Object.assign({ generateMipmaps: !1, internalFormat: null, minFilter: Vt, depthBuffer: !0, stencilBuffer: !1, resolveDepthBuffer: !0, resolveStencilBuffer: !0, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: !1, useArrayDepthTexture: !1 }, i), this.isRenderTarget = !0, this.width = e, this.height = t, this.depth = i.depth, this.scissor = new Ct(0, 0, e, t), this.scissorTest = !1, this.viewport = new Ct(0, 0, e, t), this.textures = [];
    const r = { width: e, height: t, depth: i.depth }, o = new Ht(r), s = i.count;
    for (let a = 0; a < s; a++)
      this.textures[a] = o.clone(), this.textures[a].isRenderTargetTexture = !0, this.textures[a].renderTarget = this;
    this._setTextureOptions(i), this.depthBuffer = i.depthBuffer, this.stencilBuffer = i.stencilBuffer, this.resolveDepthBuffer = i.resolveDepthBuffer, this.resolveStencilBuffer = i.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = i.depthTexture, this.samples = i.samples, this.multiview = i.multiview, this.useArrayDepthTexture = i.useArrayDepthTexture;
  }
  _setTextureOptions(e = {}) {
    const t = { minFilter: Vt, generateMipmaps: !1, flipY: !1, internalFormat: null };
    e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR), e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format), e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace), e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
    for (let i = 0; i < this.textures.length; i++)
      this.textures[i].setValues(t);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  set depthTexture(e) {
    this._depthTexture !== null && (this._depthTexture.renderTarget = null), e !== null && (e.renderTarget = this), this._depthTexture = e;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(e, t, i = 1) {
    if (this.width !== e || this.height !== t || this.depth !== i) {
      this.width = e, this.height = t, this.depth = i;
      for (let r = 0, o = this.textures.length; r < o; r++)
        this.textures[r].image.width = e, this.textures[r].image.height = t, this.textures[r].image.depth = i, this.textures[r].isData3DTexture !== !0 && (this.textures[r].isArrayTexture = this.textures[r].image.depth > 1);
      this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
    for (let t = 0, i = e.textures.length; t < i; t++) {
      this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = !0, this.textures[t].renderTarget = this;
      const r = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new ta(r);
    }
    return this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this.multiview = e.multiview, this.useArrayDepthTexture = e.useArrayDepthTexture, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Sn extends Nu {
  constructor(e = 1, t = 1, i = {}) {
    super(e, t, i), this.isWebGLRenderTarget = !0;
  }
}
class Ql extends Ht {
  constructor(e = null, t = 1, i = 1, r = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: e, width: t, height: i, depth: r }, this.magFilter = It, this.minFilter = It, this.wrapR = Ln, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class Uu extends Ht {
  constructor(e = null, t = 1, i = 1, r = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: e, width: t, height: i, depth: r }, this.magFilter = It, this.minFilter = It, this.wrapR = Ln, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
const jl = class ec {
  constructor(e, t, i, r, o, s, a, c, l, d, h, u, p, _, M, m) {
    this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, t, i, r, o, s, a, c, l, d, h, u, p, _, M, m);
  }
  set(e, t, i, r, o, s, a, c, l, d, h, u, p, _, M, m) {
    const g = this.elements;
    return g[0] = e, g[4] = t, g[8] = i, g[12] = r, g[1] = o, g[5] = s, g[9] = a, g[13] = c, g[2] = l, g[6] = d, g[10] = h, g[14] = u, g[3] = p, g[7] = _, g[11] = M, g[15] = m, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new ec().fromArray(this.elements);
  }
  copy(e) {
    const t = this.elements, i = e.elements;
    return t[0] = i[0], t[1] = i[1], t[2] = i[2], t[3] = i[3], t[4] = i[4], t[5] = i[5], t[6] = i[6], t[7] = i[7], t[8] = i[8], t[9] = i[9], t[10] = i[10], t[11] = i[11], t[12] = i[12], t[13] = i[13], t[14] = i[14], t[15] = i[15], this;
  }
  copyPosition(e) {
    const t = this.elements, i = e.elements;
    return t[12] = i[12], t[13] = i[13], t[14] = i[14], this;
  }
  setFromMatrix3(e) {
    const t = e.elements;
    return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(e, t, i) {
    return this.determinantAffine() === 0 ? (e.set(1, 0, 0), t.set(0, 1, 0), i.set(0, 0, 1), this) : (e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), i.setFromMatrixColumn(this, 2), this);
  }
  makeBasis(e, t, i) {
    return this.set(e.x, t.x, i.x, 0, e.y, t.y, i.y, 0, e.z, t.z, i.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(e) {
    if (e.determinantAffine() === 0)
      return this.identity();
    const t = this.elements, i = e.elements, r = 1 / _i.setFromMatrixColumn(e, 0).length(), o = 1 / _i.setFromMatrixColumn(e, 1).length(), s = 1 / _i.setFromMatrixColumn(e, 2).length();
    return t[0] = i[0] * r, t[1] = i[1] * r, t[2] = i[2] * r, t[3] = 0, t[4] = i[4] * o, t[5] = i[5] * o, t[6] = i[6] * o, t[7] = 0, t[8] = i[8] * s, t[9] = i[9] * s, t[10] = i[10] * s, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    const t = this.elements, i = e.x, r = e.y, o = e.z, s = Math.cos(i), a = Math.sin(i), c = Math.cos(r), l = Math.sin(r), d = Math.cos(o), h = Math.sin(o);
    if (e.order === "XYZ") {
      const u = s * d, p = s * h, _ = a * d, M = a * h;
      t[0] = c * d, t[4] = -c * h, t[8] = l, t[1] = p + _ * l, t[5] = u - M * l, t[9] = -a * c, t[2] = M - u * l, t[6] = _ + p * l, t[10] = s * c;
    } else if (e.order === "YXZ") {
      const u = c * d, p = c * h, _ = l * d, M = l * h;
      t[0] = u + M * a, t[4] = _ * a - p, t[8] = s * l, t[1] = s * h, t[5] = s * d, t[9] = -a, t[2] = p * a - _, t[6] = M + u * a, t[10] = s * c;
    } else if (e.order === "ZXY") {
      const u = c * d, p = c * h, _ = l * d, M = l * h;
      t[0] = u - M * a, t[4] = -s * h, t[8] = _ + p * a, t[1] = p + _ * a, t[5] = s * d, t[9] = M - u * a, t[2] = -s * l, t[6] = a, t[10] = s * c;
    } else if (e.order === "ZYX") {
      const u = s * d, p = s * h, _ = a * d, M = a * h;
      t[0] = c * d, t[4] = _ * l - p, t[8] = u * l + M, t[1] = c * h, t[5] = M * l + u, t[9] = p * l - _, t[2] = -l, t[6] = a * c, t[10] = s * c;
    } else if (e.order === "YZX") {
      const u = s * c, p = s * l, _ = a * c, M = a * l;
      t[0] = c * d, t[4] = M - u * h, t[8] = _ * h + p, t[1] = h, t[5] = s * d, t[9] = -a * d, t[2] = -l * d, t[6] = p * h + _, t[10] = u - M * h;
    } else if (e.order === "XZY") {
      const u = s * c, p = s * l, _ = a * c, M = a * l;
      t[0] = c * d, t[4] = -h, t[8] = l * d, t[1] = u * h + M, t[5] = s * d, t[9] = p * h - _, t[2] = _ * h - p, t[6] = a * d, t[10] = M * h + u;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(Bu, e, Ou);
  }
  lookAt(e, t, i) {
    const r = this.elements;
    return Yt.subVectors(e, t), Yt.lengthSq() === 0 && (Yt.z = 1), Yt.normalize(), Hn.crossVectors(i, Yt), Hn.lengthSq() === 0 && (Math.abs(i.z) === 1 ? Yt.x += 1e-4 : Yt.z += 1e-4, Yt.normalize(), Hn.crossVectors(i, Yt)), Hn.normalize(), ar.crossVectors(Yt, Hn), r[0] = Hn.x, r[4] = ar.x, r[8] = Yt.x, r[1] = Hn.y, r[5] = ar.y, r[9] = Yt.y, r[2] = Hn.z, r[6] = ar.z, r[10] = Yt.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    const i = e.elements, r = t.elements, o = this.elements, s = i[0], a = i[4], c = i[8], l = i[12], d = i[1], h = i[5], u = i[9], p = i[13], _ = i[2], M = i[6], m = i[10], g = i[14], R = i[3], C = i[7], x = i[11], S = i[15], b = r[0], w = r[4], v = r[8], T = r[12], B = r[1], I = r[5], F = r[9], q = r[13], Y = r[2], O = r[6], W = r[10], k = r[14], D = r[3], ne = r[7], ie = r[11], ae = r[15];
    return o[0] = s * b + a * B + c * Y + l * D, o[4] = s * w + a * I + c * O + l * ne, o[8] = s * v + a * F + c * W + l * ie, o[12] = s * T + a * q + c * k + l * ae, o[1] = d * b + h * B + u * Y + p * D, o[5] = d * w + h * I + u * O + p * ne, o[9] = d * v + h * F + u * W + p * ie, o[13] = d * T + h * q + u * k + p * ae, o[2] = _ * b + M * B + m * Y + g * D, o[6] = _ * w + M * I + m * O + g * ne, o[10] = _ * v + M * F + m * W + g * ie, o[14] = _ * T + M * q + m * k + g * ae, o[3] = R * b + C * B + x * Y + S * D, o[7] = R * w + C * I + x * O + S * ne, o[11] = R * v + C * F + x * W + S * ie, o[15] = R * T + C * q + x * k + S * ae, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], i = e[4], r = e[8], o = e[12], s = e[1], a = e[5], c = e[9], l = e[13], d = e[2], h = e[6], u = e[10], p = e[14], _ = e[3], M = e[7], m = e[11], g = e[15], R = c * p - l * u, C = a * p - l * h, x = a * u - c * h, S = s * p - l * d, b = s * u - c * d, w = s * h - a * d;
    return t * (M * R - m * C + g * x) - i * (_ * R - m * S + g * b) + r * (_ * C - M * S + g * w) - o * (_ * x - M * b + m * w);
  }
  determinantAffine() {
    const e = this.elements, t = e[0], i = e[4], r = e[8], o = e[1], s = e[5], a = e[9], c = e[2], l = e[6], d = e[10];
    return t * (s * d - a * l) - i * (o * d - a * c) + r * (o * l - s * c);
  }
  transpose() {
    const e = this.elements;
    let t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  setPosition(e, t, i) {
    const r = this.elements;
    return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = t, r[14] = i), this;
  }
  invert() {
    const e = this.elements, t = e[0], i = e[1], r = e[2], o = e[3], s = e[4], a = e[5], c = e[6], l = e[7], d = e[8], h = e[9], u = e[10], p = e[11], _ = e[12], M = e[13], m = e[14], g = e[15], R = t * a - i * s, C = t * c - r * s, x = t * l - o * s, S = i * c - r * a, b = i * l - o * a, w = r * l - o * c, v = d * M - h * _, T = d * m - u * _, B = d * g - p * _, I = h * m - u * M, F = h * g - p * M, q = u * g - p * m, Y = R * q - C * F + x * I + S * B - b * T + w * v;
    if (Y === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const O = 1 / Y;
    return e[0] = (a * q - c * F + l * I) * O, e[1] = (r * F - i * q - o * I) * O, e[2] = (M * w - m * b + g * S) * O, e[3] = (u * b - h * w - p * S) * O, e[4] = (c * B - s * q - l * T) * O, e[5] = (t * q - r * B + o * T) * O, e[6] = (m * x - _ * w - g * C) * O, e[7] = (d * w - u * x + p * C) * O, e[8] = (s * F - a * B + l * v) * O, e[9] = (i * B - t * F - o * v) * O, e[10] = (_ * b - M * x + g * R) * O, e[11] = (h * x - d * b - p * R) * O, e[12] = (a * T - s * I - c * v) * O, e[13] = (t * I - i * T + r * v) * O, e[14] = (M * C - _ * S - m * R) * O, e[15] = (d * S - h * C + u * R) * O, this;
  }
  scale(e) {
    const t = this.elements, i = e.x, r = e.y, o = e.z;
    return t[0] *= i, t[4] *= r, t[8] *= o, t[1] *= i, t[5] *= r, t[9] *= o, t[2] *= i, t[6] *= r, t[10] *= o, t[3] *= i, t[7] *= r, t[11] *= o, this;
  }
  getMaxScaleOnAxis() {
    const e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], i = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, i, r));
  }
  makeTranslation(e, t, i) {
    return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, i, 0, 0, 0, 1), this;
  }
  makeRotationX(e) {
    const t = Math.cos(e), i = Math.sin(e);
    return this.set(1, 0, 0, 0, 0, t, -i, 0, 0, i, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(e) {
    const t = Math.cos(e), i = Math.sin(e);
    return this.set(t, 0, i, 0, 0, 1, 0, 0, -i, 0, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(e) {
    const t = Math.cos(e), i = Math.sin(e);
    return this.set(t, -i, 0, 0, i, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(e, t) {
    const i = Math.cos(t), r = Math.sin(t), o = 1 - i, s = e.x, a = e.y, c = e.z, l = o * s, d = o * a;
    return this.set(l * s + i, l * a - r * c, l * c + r * a, 0, l * a + r * c, d * a + i, d * c - r * s, 0, l * c - r * a, d * c + r * s, o * c * c + i, 0, 0, 0, 0, 1), this;
  }
  makeScale(e, t, i) {
    return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, i, 0, 0, 0, 0, 1), this;
  }
  makeShear(e, t, i, r, o, s) {
    return this.set(1, i, o, 0, e, 1, s, 0, t, r, 1, 0, 0, 0, 0, 1), this;
  }
  compose(e, t, i) {
    const r = this.elements, o = t._x, s = t._y, a = t._z, c = t._w, l = o + o, d = s + s, h = a + a, u = o * l, p = o * d, _ = o * h, M = s * d, m = s * h, g = a * h, R = c * l, C = c * d, x = c * h, S = i.x, b = i.y, w = i.z;
    return r[0] = (1 - (M + g)) * S, r[1] = (p + x) * S, r[2] = (_ - C) * S, r[3] = 0, r[4] = (p - x) * b, r[5] = (1 - (u + g)) * b, r[6] = (m + R) * b, r[7] = 0, r[8] = (_ + C) * w, r[9] = (m - R) * w, r[10] = (1 - (u + M)) * w, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
  }
  decompose(e, t, i) {
    const r = this.elements;
    e.x = r[12], e.y = r[13], e.z = r[14];
    const o = this.determinantAffine();
    if (o === 0)
      return i.set(1, 1, 1), t.identity(), this;
    let s = _i.set(r[0], r[1], r[2]).length();
    const a = _i.set(r[4], r[5], r[6]).length(), c = _i.set(r[8], r[9], r[10]).length();
    o < 0 && (s = -s), rn.copy(this);
    const l = 1 / s, d = 1 / a, h = 1 / c;
    return rn.elements[0] *= l, rn.elements[1] *= l, rn.elements[2] *= l, rn.elements[4] *= d, rn.elements[5] *= d, rn.elements[6] *= d, rn.elements[8] *= h, rn.elements[9] *= h, rn.elements[10] *= h, t.setFromRotationMatrix(rn), i.x = s, i.y = a, i.z = c, this;
  }
  makePerspective(e, t, i, r, o, s, a = En, c = !1) {
    const l = this.elements, d = 2 * o / (t - e), h = 2 * o / (i - r), u = (t + e) / (t - e), p = (i + r) / (i - r);
    let _, M;
    if (c)
      _ = o / (s - o), M = s * o / (s - o);
    else if (a === En)
      _ = -(s + o) / (s - o), M = -2 * s * o / (s - o);
    else if (a === Xr)
      _ = -s / (s - o), M = -s * o / (s - o);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return l[0] = d, l[4] = 0, l[8] = u, l[12] = 0, l[1] = 0, l[5] = h, l[9] = p, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = _, l[14] = M, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(e, t, i, r, o, s, a = En, c = !1) {
    const l = this.elements, d = 2 / (t - e), h = 2 / (i - r), u = -(t + e) / (t - e), p = -(i + r) / (i - r);
    let _, M;
    if (c)
      _ = 1 / (s - o), M = s / (s - o);
    else if (a === En)
      _ = -2 / (s - o), M = -(s + o) / (s - o);
    else if (a === Xr)
      _ = -1 / (s - o), M = -o / (s - o);
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return l[0] = d, l[4] = 0, l[8] = 0, l[12] = u, l[1] = 0, l[5] = h, l[9] = 0, l[13] = p, l[2] = 0, l[6] = 0, l[10] = _, l[14] = M, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(e) {
    const t = this.elements, i = e.elements;
    for (let r = 0; r < 16; r++)
      if (t[r] !== i[r]) return !1;
    return !0;
  }
  fromArray(e, t = 0) {
    for (let i = 0; i < 16; i++)
      this.elements[i] = e[i + t];
    return this;
  }
  toArray(e = [], t = 0) {
    const i = this.elements;
    return e[t] = i[0], e[t + 1] = i[1], e[t + 2] = i[2], e[t + 3] = i[3], e[t + 4] = i[4], e[t + 5] = i[5], e[t + 6] = i[6], e[t + 7] = i[7], e[t + 8] = i[8], e[t + 9] = i[9], e[t + 10] = i[10], e[t + 11] = i[11], e[t + 12] = i[12], e[t + 13] = i[13], e[t + 14] = i[14], e[t + 15] = i[15], e;
  }
};
jl.prototype.isMatrix4 = !0;
let Rt = jl;
const _i = new G(), rn = new Rt(), Bu = new G(0, 0, 0), Ou = new G(1, 1, 1), Hn = new G(), ar = new G(), Yt = new G(), Sa = new Rt(), Ma = new Oi();
class di {
  constructor(e = 0, t = 0, i = 0, r = di.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = e, this._y = t, this._z = i, this._order = r;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  set(e, t, i, r = this._order) {
    return this._x = e, this._y = t, this._z = i, this._order = r, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, t = this._order, i = !0) {
    const r = e.elements, o = r[0], s = r[4], a = r[8], c = r[1], l = r[5], d = r[9], h = r[2], u = r[6], p = r[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(nt(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-d, p), this._z = Math.atan2(-s, o)) : (this._x = Math.atan2(u, l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-nt(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(a, p), this._z = Math.atan2(c, l)) : (this._y = Math.atan2(-h, o), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(nt(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(-h, p), this._z = Math.atan2(-s, l)) : (this._y = 0, this._z = Math.atan2(c, o));
        break;
      case "ZYX":
        this._y = Math.asin(-nt(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._x = Math.atan2(u, p), this._z = Math.atan2(c, o)) : (this._x = 0, this._z = Math.atan2(-s, l));
        break;
      case "YZX":
        this._z = Math.asin(nt(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._x = Math.atan2(-d, l), this._y = Math.atan2(-h, o)) : (this._x = 0, this._y = Math.atan2(a, p));
        break;
      case "XZY":
        this._z = Math.asin(-nt(s, -1, 1)), Math.abs(s) < 0.9999999 ? (this._x = Math.atan2(u, l), this._y = Math.atan2(a, o)) : (this._x = Math.atan2(-d, p), this._y = 0);
        break;
      default:
        Ge("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, i === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, t, i) {
    return Sa.makeRotationFromQuaternion(e), this.setFromRotationMatrix(Sa, t, i);
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return Ma.setFromEuler(this), this.setFromQuaternion(Ma, e);
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
di.DEFAULT_ORDER = "XYZ";
class tc {
  constructor() {
    this.mask = 1;
  }
  set(e) {
    this.mask = (1 << e | 0) >>> 0;
  }
  enable(e) {
    this.mask |= 1 << e | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(e) {
    this.mask ^= 1 << e | 0;
  }
  disable(e) {
    this.mask &= ~(1 << e | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  isEnabled(e) {
    return (this.mask & (1 << e | 0)) !== 0;
  }
}
let zu = 0;
const ya = new G(), Ei = new Oi(), Tn = new Rt(), lr = new G(), Hi = new G(), Vu = new G(), Gu = new Oi(), Aa = new G(1, 0, 0), ba = new G(0, 1, 0), Ta = new G(0, 0, 1), wa = { type: "added" }, Hu = { type: "removed" }, xi = { type: "childadded", child: null }, uo = { type: "childremoved", child: null };
class Jt extends fi {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: zu++ }), this.uuid = tr(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Jt.DEFAULT_UP.clone();
    const e = new G(), t = new di(), i = new Oi(), r = new G(1, 1, 1);
    function o() {
      i.setFromEuler(t, !1);
    }
    function s() {
      t.setFromQuaternion(i, void 0, !1);
    }
    t._onChange(o), i._onChange(s), Object.defineProperties(this, { position: { configurable: !0, enumerable: !0, value: e }, rotation: { configurable: !0, enumerable: !0, value: t }, quaternion: { configurable: !0, enumerable: !0, value: i }, scale: { configurable: !0, enumerable: !0, value: r }, modelViewMatrix: { value: new Rt() }, normalMatrix: { value: new $e() } }), this.matrix = new Rt(), this.matrixWorld = new Rt(), this.matrixAutoUpdate = Jt.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new tc(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null;
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  setRotationFromAxisAngle(e, t) {
    this.quaternion.setFromAxisAngle(e, t);
  }
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, !0);
  }
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  rotateOnAxis(e, t) {
    return Ei.setFromAxisAngle(e, t), this.quaternion.multiply(Ei), this;
  }
  rotateOnWorldAxis(e, t) {
    return Ei.setFromAxisAngle(e, t), this.quaternion.premultiply(Ei), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(Aa, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(ba, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(Ta, e);
  }
  translateOnAxis(e, t) {
    return ya.copy(e).applyQuaternion(this.quaternion), this.position.add(ya.multiplyScalar(t)), this;
  }
  translateX(e) {
    return this.translateOnAxis(Aa, e);
  }
  translateY(e) {
    return this.translateOnAxis(ba, e);
  }
  translateZ(e) {
    return this.translateOnAxis(Ta, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(Tn.copy(this.matrixWorld).invert());
  }
  lookAt(e, t, i) {
    e.isVector3 ? lr.copy(e) : lr.set(e, t, i);
    const r = this.parent;
    this.updateWorldMatrix(!0, !1), Hi.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Tn.lookAt(Hi, lr, this.up) : Tn.lookAt(lr, Hi, this.up), this.quaternion.setFromRotationMatrix(Tn), r && (Tn.extractRotation(r.matrixWorld), Ei.setFromRotationMatrix(Tn), this.quaternion.premultiply(Ei.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++)
        this.add(arguments[t]);
      return this;
    }
    return e === this ? (at("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(wa), xi.child = e, this.dispatchEvent(xi), xi.child = null) : at("Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let i = 0; i < arguments.length; i++)
        this.remove(arguments[i]);
      return this;
    }
    const t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(Hu), uo.child = e, this.dispatchEvent(uo), uo.child = null), this;
  }
  removeFromParent() {
    const e = this.parent;
    return e !== null && e.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return this.updateWorldMatrix(!0, !1), Tn.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), Tn.multiply(e.parent.matrixWorld)), e.applyMatrix4(Tn), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(wa), xi.child = e, this.dispatchEvent(xi), xi.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let i = 0, r = this.children.length; i < r; i++) {
      const s = this.children[i].getObjectByProperty(e, t);
      if (s !== void 0)
        return s;
    }
  }
  getObjectsByProperty(e, t, i = []) {
    this[e] === t && i.push(this);
    const r = this.children;
    for (let o = 0, s = r.length; o < s; o++)
      r[o].getObjectsByProperty(e, t, i);
    return i;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Hi, e, Vu), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Hi, Gu, e), e;
  }
  getWorldDirection(e) {
    this.updateWorldMatrix(!0, !1);
    const t = this.matrixWorld.elements;
    return e.set(t[8], t[9], t[10]).normalize();
  }
  raycast() {
  }
  traverse(e) {
    e(this);
    const t = this.children;
    for (let i = 0, r = t.length; i < r; i++)
      t[i].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === !1) return;
    e(this);
    const t = this.children;
    for (let i = 0, r = t.length; i < r; i++)
      t[i].traverseVisible(e);
  }
  traverseAncestors(e) {
    const t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    const e = this.pivot;
    if (e !== null) {
      const t = e.x, i = e.y, r = e.z, o = this.matrix.elements;
      o[12] += t - o[0] * t - o[4] * i - o[8] * r, o[13] += i - o[1] * t - o[5] * i - o[9] * r, o[14] += r - o[2] * t - o[6] * i - o[10] * r;
    }
    this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
    const t = this.children;
    for (let i = 0, r = t.length; i < r; i++)
      t[i].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t, i = !1) {
    const r = this.parent;
    if (e === !0 && r !== null && r.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || i) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, i = !0), t === !0) {
      const o = this.children;
      for (let s = 0, a = o.length; s < a; s++)
        o[s].updateWorldMatrix(!1, !0, i);
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string", i = {};
    t && (e = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, i.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" });
    const r = {};
    r.uuid = this.uuid, r.type = this.type, this.name !== "" && (r.name = this.name), this.castShadow === !0 && (r.castShadow = !0), this.receiveShadow === !0 && (r.receiveShadow = !0), this.visible === !1 && (r.visible = !1), this.frustumCulled === !1 && (r.frustumCulled = !1), this.renderOrder !== 0 && (r.renderOrder = this.renderOrder), this.static !== !1 && (r.static = this.static), Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), this.pivot !== null && (r.pivot = this.pivot.toArray()), this.matrixAutoUpdate === !1 && (r.matrixAutoUpdate = !1), this.morphTargetDictionary !== void 0 && (r.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (r.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (r.type = "InstancedMesh", r.count = this.count, r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.geometryInfo = this._geometryInfo.map((a) => ({ ...a, boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0, boundingSphere: a.boundingSphere ? a.boundingSphere.toJSON() : void 0 })), r.instanceInfo = this._instanceInfo.map((a) => ({ ...a })), r.availableInstanceIds = this._availableInstanceIds.slice(), r.availableGeometryIds = this._availableGeometryIds.slice(), r.nextIndexStart = this._nextIndexStart, r.nextVertexStart = this._nextVertexStart, r.geometryCount = this._geometryCount, r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.matricesTexture = this._matricesTexture.toJSON(e), r.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (r.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (r.boundingBox = this.boundingBox.toJSON()));
    function o(a, c) {
      return a[c.uuid] === void 0 && (a[c.uuid] = c.toJSON(e)), c.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (r.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      r.geometry = o(e.geometries, this.geometry);
      const a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        const c = a.shapes;
        if (Array.isArray(c))
          for (let l = 0, d = c.length; l < d; l++) {
            const h = c[l];
            o(e.shapes, h);
          }
        else
          o(e.shapes, c);
      }
    }
    if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (o(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const a = [];
        for (let c = 0, l = this.material.length; c < l; c++)
          a.push(o(e.materials, this.material[c]));
        r.material = a;
      } else
        r.material = o(e.materials, this.material);
    if (this.children.length > 0) {
      r.children = [];
      for (let a = 0; a < this.children.length; a++)
        r.children.push(this.children[a].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      r.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        const c = this.animations[a];
        r.animations.push(o(e.animations, c));
      }
    }
    if (t) {
      const a = s(e.geometries), c = s(e.materials), l = s(e.textures), d = s(e.images), h = s(e.shapes), u = s(e.skeletons), p = s(e.animations), _ = s(e.nodes);
      a.length > 0 && (i.geometries = a), c.length > 0 && (i.materials = c), l.length > 0 && (i.textures = l), d.length > 0 && (i.images = d), h.length > 0 && (i.shapes = h), u.length > 0 && (i.skeletons = u), p.length > 0 && (i.animations = p), _.length > 0 && (i.nodes = _);
    }
    return i.object = r, i;
    function s(a) {
      const c = [];
      for (const l in a) {
        const d = a[l];
        delete d.metadata, c.push(d);
      }
      return c;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, t = !0) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = e.pivot !== null ? e.pivot.clone() : null, this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === !0)
      for (let i = 0; i < e.children.length; i++) {
        const r = e.children[i];
        this.add(r.clone());
      }
    return this;
  }
}
Jt.DEFAULT_UP = new G(0, 1, 0);
Jt.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
class cr extends Jt {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const ku = { type: "move" };
class ho {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new cr(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new cr(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new G(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new G()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new cr(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new G(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new G(), this._grip.eventsEnabled = !1), this._grip;
  }
  dispatchEvent(e) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
  }
  connect(e) {
    if (e && e.hand) {
      const t = this._hand;
      if (t)
        for (const i of e.hand.values())
          this._getHandJoint(t, i);
    }
    return this.dispatchEvent({ type: "connected", data: e }), this;
  }
  disconnect(e) {
    return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  update(e, t, i) {
    let r = null, o = null, s = null;
    const a = this._targetRay, c = this._grip, l = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (l && e.hand) {
        s = !0;
        for (const M of e.hand.values()) {
          const m = t.getJointPose(M, i), g = this._getHandJoint(l, M);
          m !== null && (g.matrix.fromArray(m.transform.matrix), g.matrix.decompose(g.position, g.rotation, g.scale), g.matrixWorldNeedsUpdate = !0, g.jointRadius = m.radius), g.visible = m !== null;
        }
        const d = l.joints["index-finger-tip"], h = l.joints["thumb-tip"], u = d.position.distanceTo(h.position), p = 0.02, _ = 5e-3;
        l.inputState.pinching && u > p + _ ? (l.inputState.pinching = !1, this.dispatchEvent({ type: "pinchend", handedness: e.handedness, target: this })) : !l.inputState.pinching && u <= p - _ && (l.inputState.pinching = !0, this.dispatchEvent({ type: "pinchstart", handedness: e.handedness, target: this }));
      } else
        c !== null && e.gripSpace && (o = t.getPose(e.gripSpace, i), o !== null && (c.matrix.fromArray(o.transform.matrix), c.matrix.decompose(c.position, c.rotation, c.scale), c.matrixWorldNeedsUpdate = !0, o.linearVelocity ? (c.hasLinearVelocity = !0, c.linearVelocity.copy(o.linearVelocity)) : c.hasLinearVelocity = !1, o.angularVelocity ? (c.hasAngularVelocity = !0, c.angularVelocity.copy(o.angularVelocity)) : c.hasAngularVelocity = !1, c.eventsEnabled && c.dispatchEvent({ type: "gripUpdated", data: e, target: this })));
      a !== null && (r = t.getPose(e.targetRaySpace, i), r === null && o !== null && (r = o), r !== null && (a.matrix.fromArray(r.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (a.hasLinearVelocity = !0, a.linearVelocity.copy(r.linearVelocity)) : a.hasLinearVelocity = !1, r.angularVelocity ? (a.hasAngularVelocity = !0, a.angularVelocity.copy(r.angularVelocity)) : a.hasAngularVelocity = !1, this.dispatchEvent(ku)));
    }
    return a !== null && (a.visible = r !== null), c !== null && (c.visible = o !== null), l !== null && (l.visible = s !== null), this;
  }
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      const i = new cr();
      i.matrixAutoUpdate = !1, i.visible = !1, e.joints[t.jointName] = i, e.add(i);
    }
    return e.joints[t.jointName];
  }
}
const nc = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, kn = { h: 0, s: 0, l: 0 }, ur = { h: 0, s: 0, l: 0 };
function fo(n, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? n + (e - n) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? n + (e - n) * 6 * (2 / 3 - t) : n;
}
class lt {
  constructor(e, t, i) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, i);
  }
  set(e, t, i) {
    if (t === void 0 && i === void 0) {
      const r = e;
      r && r.isColor ? this.copy(r) : typeof r == "number" ? this.setHex(r) : typeof r == "string" && this.setStyle(r);
    } else
      this.setRGB(e, t, i);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, t = Zt) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, ot.colorSpaceToWorking(this, t), this;
  }
  setRGB(e, t, i, r = ot.workingColorSpace) {
    return this.r = e, this.g = t, this.b = i, ot.colorSpaceToWorking(this, r), this;
  }
  setHSL(e, t, i, r = ot.workingColorSpace) {
    if (e = Pu(e, 1), t = nt(t, 0, 1), i = nt(i, 0, 1), t === 0)
      this.r = this.g = this.b = i;
    else {
      const o = i <= 0.5 ? i * (1 + t) : i + t - i * t, s = 2 * i - o;
      this.r = fo(s, o, e + 1 / 3), this.g = fo(s, o, e), this.b = fo(s, o, e - 1 / 3);
    }
    return ot.colorSpaceToWorking(this, r), this;
  }
  setStyle(e, t = Zt) {
    function i(o) {
      o !== void 0 && parseFloat(o) < 1 && Ge("Color: Alpha component of " + e + " will be ignored.");
    }
    let r;
    if (r = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let o;
      const s = r[1], a = r[2];
      switch (s) {
        case "rgb":
        case "rgba":
          if (o = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return i(o[4]), this.setRGB(Math.min(255, parseInt(o[1], 10)) / 255, Math.min(255, parseInt(o[2], 10)) / 255, Math.min(255, parseInt(o[3], 10)) / 255, t);
          if (o = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return i(o[4]), this.setRGB(Math.min(100, parseInt(o[1], 10)) / 100, Math.min(100, parseInt(o[2], 10)) / 100, Math.min(100, parseInt(o[3], 10)) / 100, t);
          break;
        case "hsl":
        case "hsla":
          if (o = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return i(o[4]), this.setHSL(parseFloat(o[1]) / 360, parseFloat(o[2]) / 100, parseFloat(o[3]) / 100, t);
          break;
        default:
          Ge("Color: Unknown color model " + e);
      }
    } else if (r = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      const o = r[1], s = o.length;
      if (s === 3)
        return this.setRGB(parseInt(o.charAt(0), 16) / 15, parseInt(o.charAt(1), 16) / 15, parseInt(o.charAt(2), 16) / 15, t);
      if (s === 6)
        return this.setHex(parseInt(o, 16), t);
      Ge("Color: Invalid hex color " + e);
    } else if (e && e.length > 0)
      return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = Zt) {
    const i = nc[e.toLowerCase()];
    return i !== void 0 ? this.setHex(i, t) : Ge("Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = Nn(e.r), this.g = Nn(e.g), this.b = Nn(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = Fi(e.r), this.g = Fi(e.g), this.b = Fi(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = Zt) {
    return ot.workingToColorSpace(zt.copy(this), e), Math.round(nt(zt.r * 255, 0, 255)) * 65536 + Math.round(nt(zt.g * 255, 0, 255)) * 256 + Math.round(nt(zt.b * 255, 0, 255));
  }
  getHexString(e = Zt) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = ot.workingColorSpace) {
    ot.workingToColorSpace(zt.copy(this), t);
    const i = zt.r, r = zt.g, o = zt.b, s = Math.max(i, r, o), a = Math.min(i, r, o);
    let c, l;
    const d = (a + s) / 2;
    if (a === s)
      c = 0, l = 0;
    else {
      const h = s - a;
      switch (l = d <= 0.5 ? h / (s + a) : h / (2 - s - a), s) {
        case i:
          c = (r - o) / h + (r < o ? 6 : 0);
          break;
        case r:
          c = (o - i) / h + 2;
          break;
        case o:
          c = (i - r) / h + 4;
          break;
      }
      c /= 6;
    }
    return e.h = c, e.s = l, e.l = d, e;
  }
  getRGB(e, t = ot.workingColorSpace) {
    return ot.workingToColorSpace(zt.copy(this), t), e.r = zt.r, e.g = zt.g, e.b = zt.b, e;
  }
  getStyle(e = Zt) {
    ot.workingToColorSpace(zt.copy(this), e);
    const t = zt.r, i = zt.g, r = zt.b;
    return e !== Zt ? `color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(i * 255)},${Math.round(r * 255)})`;
  }
  offsetHSL(e, t, i) {
    return this.getHSL(kn), this.setHSL(kn.h + e, kn.s + t, kn.l + i);
  }
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  addColors(e, t) {
    return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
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
  lerp(e, t) {
    return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
  }
  lerpColors(e, t, i) {
    return this.r = e.r + (t.r - e.r) * i, this.g = e.g + (t.g - e.g) * i, this.b = e.b + (t.b - e.b) * i, this;
  }
  lerpHSL(e, t) {
    this.getHSL(kn), e.getHSL(ur);
    const i = oo(kn.h, ur.h, t), r = oo(kn.s, ur.s, t), o = oo(kn.l, ur.l, t);
    return this.setHSL(i, r, o), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    const t = this.r, i = this.g, r = this.b, o = e.elements;
    return this.r = o[0] * t + o[3] * i + o[6] * r, this.g = o[1] * t + o[4] * i + o[7] * r, this.b = o[2] * t + o[5] * i + o[8] * r, this;
  }
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  fromArray(e, t = 0) {
    return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
  }
  fromBufferAttribute(e, t) {
    return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const zt = new lt();
lt.NAMES = nc;
class ic extends Jt {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new di(), this.environmentIntensity = 1, this.environmentRotation = new di(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(e, t) {
    return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.fog !== null && (t.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (t.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (t.object.backgroundIntensity = this.backgroundIntensity), t.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (t.object.environmentIntensity = this.environmentIntensity), t.object.environmentRotation = this.environmentRotation.toArray(), t;
  }
}
const on = new G(), wn = new G(), po = new G(), Cn = new G(), Si = new G(), Mi = new G(), Ca = new G(), mo = new G(), go = new G(), vo = new G(), _o = new Ct(), Eo = new Ct(), xo = new Ct();
class un {
  constructor(e = new G(), t = new G(), i = new G()) {
    this.a = e, this.b = t, this.c = i;
  }
  static getNormal(e, t, i, r) {
    r.subVectors(i, t), on.subVectors(e, t), r.cross(on);
    const o = r.lengthSq();
    return o > 0 ? r.multiplyScalar(1 / Math.sqrt(o)) : r.set(0, 0, 0);
  }
  static getBarycoord(e, t, i, r, o) {
    on.subVectors(r, t), wn.subVectors(i, t), po.subVectors(e, t);
    const s = on.dot(on), a = on.dot(wn), c = on.dot(po), l = wn.dot(wn), d = wn.dot(po), h = s * l - a * a;
    if (h === 0)
      return o.set(0, 0, 0), null;
    const u = 1 / h, p = (l * c - a * d) * u, _ = (s * d - a * c) * u;
    return o.set(1 - p - _, _, p);
  }
  static containsPoint(e, t, i, r) {
    return this.getBarycoord(e, t, i, r, Cn) === null ? !1 : Cn.x >= 0 && Cn.y >= 0 && Cn.x + Cn.y <= 1;
  }
  static getInterpolation(e, t, i, r, o, s, a, c) {
    return this.getBarycoord(e, t, i, r, Cn) === null ? (c.x = 0, c.y = 0, "z" in c && (c.z = 0), "w" in c && (c.w = 0), null) : (c.setScalar(0), c.addScaledVector(o, Cn.x), c.addScaledVector(s, Cn.y), c.addScaledVector(a, Cn.z), c);
  }
  static getInterpolatedAttribute(e, t, i, r, o, s) {
    return _o.setScalar(0), Eo.setScalar(0), xo.setScalar(0), _o.fromBufferAttribute(e, t), Eo.fromBufferAttribute(e, i), xo.fromBufferAttribute(e, r), s.setScalar(0), s.addScaledVector(_o, o.x), s.addScaledVector(Eo, o.y), s.addScaledVector(xo, o.z), s;
  }
  static isFrontFacing(e, t, i, r) {
    return on.subVectors(i, t), wn.subVectors(e, t), on.cross(wn).dot(r) < 0;
  }
  set(e, t, i) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(i), this;
  }
  setFromPointsAndIndices(e, t, i, r) {
    return this.a.copy(e[t]), this.b.copy(e[i]), this.c.copy(e[r]), this;
  }
  setFromAttributeAndIndices(e, t, i, r) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, i), this.c.fromBufferAttribute(e, r), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return on.subVectors(this.c, this.b), wn.subVectors(this.a, this.b), on.cross(wn).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return un.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return un.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, i, r, o) {
    return un.getInterpolation(e, this.a, this.b, this.c, t, i, r, o);
  }
  containsPoint(e) {
    return un.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return un.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    const i = this.a, r = this.b, o = this.c;
    let s, a;
    Si.subVectors(r, i), Mi.subVectors(o, i), mo.subVectors(e, i);
    const c = Si.dot(mo), l = Mi.dot(mo);
    if (c <= 0 && l <= 0)
      return t.copy(i);
    go.subVectors(e, r);
    const d = Si.dot(go), h = Mi.dot(go);
    if (d >= 0 && h <= d)
      return t.copy(r);
    const u = c * h - d * l;
    if (u <= 0 && c >= 0 && d <= 0)
      return s = c / (c - d), t.copy(i).addScaledVector(Si, s);
    vo.subVectors(e, o);
    const p = Si.dot(vo), _ = Mi.dot(vo);
    if (_ >= 0 && p <= _)
      return t.copy(o);
    const M = p * l - c * _;
    if (M <= 0 && l >= 0 && _ <= 0)
      return a = l / (l - _), t.copy(i).addScaledVector(Mi, a);
    const m = d * _ - p * h;
    if (m <= 0 && h - d >= 0 && p - _ >= 0)
      return Ca.subVectors(o, r), a = (h - d) / (h - d + (p - _)), t.copy(r).addScaledVector(Ca, a);
    const g = 1 / (m + M + u);
    return s = M * g, a = u * g, t.copy(i).addScaledVector(Si, s).addScaledVector(Mi, a);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
class nr {
  constructor(e = new G(1 / 0, 1 / 0, 1 / 0), t = new G(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = e, this.max = t;
  }
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, i = e.length; t < i; t += 3)
      this.expandByPoint(sn.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, i = e.count; t < i; t++)
      this.expandByPoint(sn.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, i = e.length; t < i; t++)
      this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    const i = sn.copy(t).multiplyScalar(0.5);
    return this.min.copy(e).sub(i), this.max.copy(e).add(i), this;
  }
  setFromObject(e, t = !1) {
    return this.makeEmpty(), this.expandByObject(e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.min.copy(e.min), this.max.copy(e.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  expandByPoint(e) {
    return this.min.min(e), this.max.max(e), this;
  }
  expandByVector(e) {
    return this.min.sub(e), this.max.add(e), this;
  }
  expandByScalar(e) {
    return this.min.addScalar(-e), this.max.addScalar(e), this;
  }
  expandByObject(e, t = !1) {
    e.updateWorldMatrix(!1, !1);
    const i = e.geometry;
    if (i !== void 0) {
      const o = i.getAttribute("position");
      if (t === !0 && o !== void 0 && e.isInstancedMesh !== !0)
        for (let s = 0, a = o.count; s < a; s++)
          e.isMesh === !0 ? e.getVertexPosition(s, sn) : sn.fromBufferAttribute(o, s), sn.applyMatrix4(e.matrixWorld), this.expandByPoint(sn);
      else
        e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), hr.copy(e.boundingBox)) : (i.boundingBox === null && i.computeBoundingBox(), hr.copy(i.boundingBox)), hr.applyMatrix4(e.matrixWorld), this.union(hr);
    }
    const r = e.children;
    for (let o = 0, s = r.length; o < s; o++)
      this.expandByObject(r[o], t);
    return this;
  }
  containsPoint(e) {
    return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
  }
  containsBox(e) {
    return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
  }
  getParameter(e, t) {
    return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(e) {
    return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
  }
  intersectsSphere(e) {
    return this.clampPoint(e.center, sn), sn.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  intersectsPlane(e) {
    let t, i;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, i = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, i = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, i += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, i += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, i += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, i += e.normal.z * this.min.z), t <= -e.constant && i >= -e.constant;
  }
  intersectsTriangle(e) {
    if (this.isEmpty())
      return !1;
    this.getCenter(ki), dr.subVectors(this.max, ki), yi.subVectors(e.a, ki), Ai.subVectors(e.b, ki), bi.subVectors(e.c, ki), Wn.subVectors(Ai, yi), qn.subVectors(bi, Ai), ei.subVectors(yi, bi);
    let t = [0, -Wn.z, Wn.y, 0, -qn.z, qn.y, 0, -ei.z, ei.y, Wn.z, 0, -Wn.x, qn.z, 0, -qn.x, ei.z, 0, -ei.x, -Wn.y, Wn.x, 0, -qn.y, qn.x, 0, -ei.y, ei.x, 0];
    return !So(t, yi, Ai, bi, dr) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !So(t, yi, Ai, bi, dr)) ? !1 : (fr.crossVectors(Wn, qn), t = [fr.x, fr.y, fr.z], So(t, yi, Ai, bi, dr));
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, sn).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(sn).length() * 0.5), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() ? this : (Rn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Rn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), Rn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Rn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Rn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), Rn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Rn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), Rn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Rn), this);
  }
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
  toJSON() {
    return { min: this.min.toArray(), max: this.max.toArray() };
  }
  fromJSON(e) {
    return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
  }
}
const Rn = [new G(), new G(), new G(), new G(), new G(), new G(), new G(), new G()], sn = new G(), hr = new nr(), yi = new G(), Ai = new G(), bi = new G(), Wn = new G(), qn = new G(), ei = new G(), ki = new G(), dr = new G(), fr = new G(), ti = new G();
function So(n, e, t, i, r) {
  for (let o = 0, s = n.length - 3; o <= s; o += 3) {
    ti.fromArray(n, o);
    const a = r.x * Math.abs(ti.x) + r.y * Math.abs(ti.y) + r.z * Math.abs(ti.z), c = e.dot(ti), l = t.dot(ti), d = i.dot(ti);
    if (Math.max(-Math.max(c, l, d), Math.min(c, l, d)) > a)
      return !1;
  }
  return !0;
}
const wt = new G(), pr = new Be();
let Wu = 0;
class Mn extends fi {
  constructor(e, t, i = !1) {
    if (super(), Array.isArray(e))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: Wu++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = i, this.usage = pa, this.updateRanges = [], this.gpuType = _n, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this;
  }
  copyAt(e, t, i) {
    e *= this.itemSize, i *= t.itemSize;
    for (let r = 0, o = this.itemSize; r < o; r++)
      this.array[e + r] = t.array[i + r];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (this.itemSize === 2)
      for (let t = 0, i = this.count; t < i; t++)
        pr.fromBufferAttribute(this, t), pr.applyMatrix3(e), this.setXY(t, pr.x, pr.y);
    else if (this.itemSize === 3)
      for (let t = 0, i = this.count; t < i; t++)
        wt.fromBufferAttribute(this, t), wt.applyMatrix3(e), this.setXYZ(t, wt.x, wt.y, wt.z);
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, i = this.count; t < i; t++)
      wt.fromBufferAttribute(this, t), wt.applyMatrix4(e), this.setXYZ(t, wt.x, wt.y, wt.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, i = this.count; t < i; t++)
      wt.fromBufferAttribute(this, t), wt.applyNormalMatrix(e), this.setXYZ(t, wt.x, wt.y, wt.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, i = this.count; t < i; t++)
      wt.fromBufferAttribute(this, t), wt.transformDirection(e), this.setXYZ(t, wt.x, wt.y, wt.z);
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  getComponent(e, t) {
    let i = this.array[e * this.itemSize + t];
    return this.normalized && (i = Gi(i, this.array)), i;
  }
  setComponent(e, t, i) {
    return this.normalized && (i = kt(i, this.array)), this.array[e * this.itemSize + t] = i, this;
  }
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = Gi(t, this.array)), t;
  }
  setX(e, t) {
    return this.normalized && (t = kt(t, this.array)), this.array[e * this.itemSize] = t, this;
  }
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = Gi(t, this.array)), t;
  }
  setY(e, t) {
    return this.normalized && (t = kt(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
  }
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = Gi(t, this.array)), t;
  }
  setZ(e, t) {
    return this.normalized && (t = kt(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
  }
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = Gi(t, this.array)), t;
  }
  setW(e, t) {
    return this.normalized && (t = kt(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
  }
  setXY(e, t, i) {
    return e *= this.itemSize, this.normalized && (t = kt(t, this.array), i = kt(i, this.array)), this.array[e + 0] = t, this.array[e + 1] = i, this;
  }
  setXYZ(e, t, i, r) {
    return e *= this.itemSize, this.normalized && (t = kt(t, this.array), i = kt(i, this.array), r = kt(r, this.array)), this.array[e + 0] = t, this.array[e + 1] = i, this.array[e + 2] = r, this;
  }
  setXYZW(e, t, i, r, o) {
    return e *= this.itemSize, this.normalized && (t = kt(t, this.array), i = kt(i, this.array), r = kt(r, this.array), o = kt(o, this.array)), this.array[e + 0] = t, this.array[e + 1] = i, this.array[e + 2] = r, this.array[e + 3] = o, this;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const e = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return this.name !== "" && (e.name = this.name), this.usage !== pa && (e.usage = this.usage), e;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class rc extends Mn {
  constructor(e, t, i) {
    super(new Uint16Array(e), t, i);
  }
}
class oc extends Mn {
  constructor(e, t, i) {
    super(new Uint32Array(e), t, i);
  }
}
class tn extends Mn {
  constructor(e, t, i) {
    super(new Float32Array(e), t, i);
  }
}
const qu = new nr(), Wi = new G(), Mo = new G();
class na {
  constructor(e = new G(), t = -1) {
    this.isSphere = !0, this.center = e, this.radius = t;
  }
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  setFromPoints(e, t) {
    const i = this.center;
    t !== void 0 ? i.copy(t) : qu.setFromPoints(e).getCenter(i);
    let r = 0;
    for (let o = 0, s = e.length; o < s; o++)
      r = Math.max(r, i.distanceToSquared(e[o]));
    return this.radius = Math.sqrt(r), this;
  }
  copy(e) {
    return this.center.copy(e.center), this.radius = e.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(e) {
    const t = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= t * t;
  }
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(e, t) {
    const i = this.center.distanceToSquared(e);
    return t.copy(e), i > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
  }
  getBoundingBox(e) {
    return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  applyMatrix4(e) {
    return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
  }
  translate(e) {
    return this.center.add(e), this;
  }
  expandByPoint(e) {
    if (this.isEmpty())
      return this.center.copy(e), this.radius = 0, this;
    Wi.subVectors(e, this.center);
    const t = Wi.lengthSq();
    if (t > this.radius * this.radius) {
      const i = Math.sqrt(t), r = (i - this.radius) * 0.5;
      this.center.addScaledVector(Wi, r / i), this.radius += r;
    }
    return this;
  }
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === !0 ? this.radius = Math.max(this.radius, e.radius) : (Mo.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(Wi.copy(e.center).add(Mo)), this.expandByPoint(Wi.copy(e.center).sub(Mo))), this);
  }
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(e) {
    return this.radius = e.radius, this.center.fromArray(e.center), this;
  }
}
let Xu = 0;
const jt = new Rt(), yo = new Jt(), Ti = new G(), Kt = new nr(), qi = new nr(), Lt = new G();
class An extends fi {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Xu++ }), this.uuid = tr(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {}, this._transformed = !1;
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (Tu(e) ? oc : rc)(e, 1) : this.index = e, this;
  }
  setIndirect(e, t = 0) {
    return this.indirect = e, this.indirectOffset = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  setAttribute(e, t) {
    return this.attributes[e] = t, this;
  }
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  addGroup(e, t, i = 0) {
    this.groups.push({ start: e, count: t, materialIndex: i });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e, t) {
    this.drawRange.start = e, this.drawRange.count = t;
  }
  applyMatrix4(e) {
    const t = this.attributes.position;
    t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = !0);
    const i = this.attributes.normal;
    if (i !== void 0) {
      const o = new $e().getNormalMatrix(e);
      i.applyNormalMatrix(o), i.needsUpdate = !0;
    }
    const r = this.attributes.tangent;
    return r !== void 0 && (r.transformDirection(e), r.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = !0, this;
  }
  applyQuaternion(e) {
    return jt.makeRotationFromQuaternion(e), this.applyMatrix4(jt), this;
  }
  rotateX(e) {
    return jt.makeRotationX(e), this.applyMatrix4(jt), this;
  }
  rotateY(e) {
    return jt.makeRotationY(e), this.applyMatrix4(jt), this;
  }
  rotateZ(e) {
    return jt.makeRotationZ(e), this.applyMatrix4(jt), this;
  }
  translate(e, t, i) {
    return jt.makeTranslation(e, t, i), this.applyMatrix4(jt), this;
  }
  scale(e, t, i) {
    return jt.makeScale(e, t, i), this.applyMatrix4(jt), this;
  }
  lookAt(e) {
    return yo.lookAt(e), yo.updateMatrix(), this.applyMatrix4(yo.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Ti).negate(), this.translate(Ti.x, Ti.y, Ti.z), this;
  }
  setFromPoints(e) {
    const t = this.getAttribute("position");
    if (t === void 0) {
      const i = [];
      for (let r = 0, o = e.length; r < o; r++) {
        const s = e[r];
        i.push(s.x, s.y, s.z || 0);
      }
      this.setAttribute("position", new tn(i, 3));
    } else {
      const i = Math.min(e.length, t.count);
      for (let r = 0; r < i; r++) {
        const o = e[r];
        t.setXYZ(r, o.x, o.y, o.z || 0);
      }
      e.length > t.count && Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new nr());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new G(-1 / 0, -1 / 0, -1 / 0), new G(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t)
        for (let i = 0, r = t.length; i < r; i++) {
          const o = t[i];
          Kt.setFromBufferAttribute(o), this.morphTargetsRelative ? (Lt.addVectors(this.boundingBox.min, Kt.min), this.boundingBox.expandByPoint(Lt), Lt.addVectors(this.boundingBox.max, Kt.max), this.boundingBox.expandByPoint(Lt)) : (this.boundingBox.expandByPoint(Kt.min), this.boundingBox.expandByPoint(Kt.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new na());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new G(), 1 / 0);
      return;
    }
    if (e) {
      const i = this.boundingSphere.center;
      if (Kt.setFromBufferAttribute(e), t)
        for (let o = 0, s = t.length; o < s; o++) {
          const a = t[o];
          qi.setFromBufferAttribute(a), this.morphTargetsRelative ? (Lt.addVectors(Kt.min, qi.min), Kt.expandByPoint(Lt), Lt.addVectors(Kt.max, qi.max), Kt.expandByPoint(Lt)) : (Kt.expandByPoint(qi.min), Kt.expandByPoint(qi.max));
        }
      Kt.getCenter(i);
      let r = 0;
      for (let o = 0, s = e.count; o < s; o++)
        Lt.fromBufferAttribute(e, o), r = Math.max(r, i.distanceToSquared(Lt));
      if (t)
        for (let o = 0, s = t.length; o < s; o++) {
          const a = t[o], c = this.morphTargetsRelative;
          for (let l = 0, d = a.count; l < d; l++)
            Lt.fromBufferAttribute(a, l), c && (Ti.fromBufferAttribute(e, l), Lt.add(Ti)), r = Math.max(r, i.distanceToSquared(Lt));
        }
      this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const i = t.position, r = t.normal, o = t.uv;
    let s = this.getAttribute("tangent");
    (s === void 0 || s.count !== i.count) && (s = new Mn(new Float32Array(4 * i.count), 4), this.setAttribute("tangent", s));
    const a = [], c = [];
    for (let v = 0; v < i.count; v++)
      a[v] = new G(), c[v] = new G();
    const l = new G(), d = new G(), h = new G(), u = new Be(), p = new Be(), _ = new Be(), M = new G(), m = new G();
    function g(v, T, B) {
      l.fromBufferAttribute(i, v), d.fromBufferAttribute(i, T), h.fromBufferAttribute(i, B), u.fromBufferAttribute(o, v), p.fromBufferAttribute(o, T), _.fromBufferAttribute(o, B), d.sub(l), h.sub(l), p.sub(u), _.sub(u);
      const I = 1 / (p.x * _.y - _.x * p.y);
      isFinite(I) && (M.copy(d).multiplyScalar(_.y).addScaledVector(h, -p.y).multiplyScalar(I), m.copy(h).multiplyScalar(p.x).addScaledVector(d, -_.x).multiplyScalar(I), a[v].add(M), a[T].add(M), a[B].add(M), c[v].add(m), c[T].add(m), c[B].add(m));
    }
    let R = this.groups;
    R.length === 0 && (R = [{ start: 0, count: e.count }]);
    for (let v = 0, T = R.length; v < T; ++v) {
      const B = R[v], I = B.start, F = B.count;
      for (let q = I, Y = I + F; q < Y; q += 3)
        g(e.getX(q + 0), e.getX(q + 1), e.getX(q + 2));
    }
    const C = new G(), x = new G(), S = new G(), b = new G();
    function w(v) {
      S.fromBufferAttribute(r, v), b.copy(S);
      const T = a[v];
      C.copy(T), C.sub(S.multiplyScalar(S.dot(T))).normalize(), x.crossVectors(b, T);
      const I = x.dot(c[v]) < 0 ? -1 : 1;
      s.setXYZW(v, C.x, C.y, C.z, I);
    }
    for (let v = 0, T = R.length; v < T; ++v) {
      const B = R[v], I = B.start, F = B.count;
      for (let q = I, Y = I + F; q < Y; q += 3)
        w(e.getX(q + 0)), w(e.getX(q + 1)), w(e.getX(q + 2));
    }
    this._transformed = !0;
  }
  computeVertexNormals() {
    const e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let i = this.getAttribute("normal");
      if (i === void 0 || i.count !== t.count)
        i = new Mn(new Float32Array(t.count * 3), 3), this.setAttribute("normal", i);
      else
        for (let u = 0, p = i.count; u < p; u++)
          i.setXYZ(u, 0, 0, 0);
      const r = new G(), o = new G(), s = new G(), a = new G(), c = new G(), l = new G(), d = new G(), h = new G();
      if (e)
        for (let u = 0, p = e.count; u < p; u += 3) {
          const _ = e.getX(u + 0), M = e.getX(u + 1), m = e.getX(u + 2);
          r.fromBufferAttribute(t, _), o.fromBufferAttribute(t, M), s.fromBufferAttribute(t, m), d.subVectors(s, o), h.subVectors(r, o), d.cross(h), a.fromBufferAttribute(i, _), c.fromBufferAttribute(i, M), l.fromBufferAttribute(i, m), a.add(d), c.add(d), l.add(d), i.setXYZ(_, a.x, a.y, a.z), i.setXYZ(M, c.x, c.y, c.z), i.setXYZ(m, l.x, l.y, l.z);
        }
      else
        for (let u = 0, p = t.count; u < p; u += 3)
          r.fromBufferAttribute(t, u + 0), o.fromBufferAttribute(t, u + 1), s.fromBufferAttribute(t, u + 2), d.subVectors(s, o), h.subVectors(r, o), d.cross(h), i.setXYZ(u + 0, d.x, d.y, d.z), i.setXYZ(u + 1, d.x, d.y, d.z), i.setXYZ(u + 2, d.x, d.y, d.z);
      this.normalizeNormals(), i.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let t = 0, i = e.count; t < i; t++)
      Lt.fromBufferAttribute(e, t), Lt.normalize(), e.setXYZ(t, Lt.x, Lt.y, Lt.z);
  }
  toNonIndexed() {
    function e(a, c) {
      const l = a.array, d = a.itemSize, h = a.normalized, u = new l.constructor(c.length * d);
      let p = 0, _ = 0;
      for (let M = 0, m = c.length; M < m; M++) {
        a.isInterleavedBufferAttribute ? p = c[M] * a.data.stride + a.offset : p = c[M] * d;
        for (let g = 0; g < d; g++)
          u[_++] = l[p++];
      }
      return new Mn(u, d, h);
    }
    if (this.index === null)
      return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const t = new An(), i = this.index.array, r = this.attributes;
    for (const a in r) {
      const c = r[a], l = e(c, i);
      t.setAttribute(a, l);
    }
    const o = this.morphAttributes;
    for (const a in o) {
      const c = [], l = o[a];
      for (let d = 0, h = l.length; d < h; d++) {
        const u = l[d], p = e(u, i);
        c.push(p);
      }
      t.morphAttributes[a] = c;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    const s = this.groups;
    for (let a = 0, c = s.length; a < c; a++) {
      const l = s[a];
      t.addGroup(l.start, l.count, l.materialIndex);
    }
    return t;
  }
  toJSON() {
    const e = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (e.uuid = this.uuid, e.type = this.parameters !== void 0 && this._transformed === !0 ? "BufferGeometry" : this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0 && this._transformed !== !0) {
      const c = this.parameters;
      for (const l in c)
        c[l] !== void 0 && (e[l] = c[l]);
      return e;
    }
    e.data = { attributes: {} };
    const t = this.index;
    t !== null && (e.data.index = { type: t.array.constructor.name, array: Array.prototype.slice.call(t.array) });
    const i = this.attributes;
    for (const c in i) {
      const l = i[c];
      e.data.attributes[c] = l.toJSON(e.data);
    }
    const r = {};
    let o = !1;
    for (const c in this.morphAttributes) {
      const l = this.morphAttributes[c], d = [];
      for (let h = 0, u = l.length; h < u; h++) {
        const p = l[h];
        d.push(p.toJSON(e.data));
      }
      d.length > 0 && (r[c] = d, o = !0);
    }
    o && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
    const s = this.groups;
    s.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(s)));
    const a = this.boundingSphere;
    return a !== null && (e.data.boundingSphere = a.toJSON()), e;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const t = {};
    this.name = e.name;
    const i = e.index;
    i !== null && this.setIndex(i.clone());
    const r = e.attributes;
    for (const l in r) {
      const d = r[l];
      this.setAttribute(l, d.clone(t));
    }
    const o = e.morphAttributes;
    for (const l in o) {
      const d = [], h = o[l];
      for (let u = 0, p = h.length; u < p; u++)
        d.push(h[u].clone(t));
      this.morphAttributes[l] = d;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const s = e.groups;
    for (let l = 0, d = s.length; l < d; l++) {
      const h = s[l];
      this.addGroup(h.start, h.count, h.materialIndex);
    }
    const a = e.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    const c = e.boundingSphere;
    return c !== null && (this.boundingSphere = c.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this._transformed = e._transformed, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
let Yu = 0;
class Jr extends fi {
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: Yu++ }), this.uuid = tr(), this.name = "", this.type = "Material", this.blending = ci, this.side = Un, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = Zo, this.blendDst = Jo, this.blendEquation = oi, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new lt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = Ii, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = fa, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = gi, this.stencilZFail = gi, this.stencilZPass = gi, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(e) {
    if (e !== void 0)
      for (const t in e) {
        const i = e[t];
        if (i === void 0) {
          Ge(`Material: parameter '${t}' has value of undefined.`);
          continue;
        }
        const r = this[t];
        if (r === void 0) {
          Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);
          continue;
        }
        r && r.isColor ? r.set(i) : r && r.isVector2 && i && i.isVector2 || r && r.isEuler && i && i.isEuler || r && r.isVector3 && i && i.isVector3 ? r.copy(i) : this[t] = i;
      }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    t && (e = { textures: {}, images: {} });
    const i = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
    i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.color && this.color.isColor && (i.color = this.color.getHex()), this.roughness !== void 0 && (i.roughness = this.roughness), this.metalness !== void 0 && (i.metalness = this.metalness), this.sheen !== void 0 && (i.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (i.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (i.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (i.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (i.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (i.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (i.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (i.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (i.shininess = this.shininess), this.clearcoat !== void 0 && (i.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (i.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (i.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (i.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (i.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, i.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (i.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (i.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (i.dispersion = this.dispersion), this.iridescence !== void 0 && (i.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (i.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (i.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (i.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (i.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (i.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (i.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (i.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (i.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (i.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (i.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (i.lightMap = this.lightMap.toJSON(e).uuid, i.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (i.aoMap = this.aoMap.toJSON(e).uuid, i.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (i.bumpMap = this.bumpMap.toJSON(e).uuid, i.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (i.normalMap = this.normalMap.toJSON(e).uuid, i.normalMapType = this.normalMapType, i.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (i.displacementMap = this.displacementMap.toJSON(e).uuid, i.displacementScale = this.displacementScale, i.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (i.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (i.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (i.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (i.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (i.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (i.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (i.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (i.combine = this.combine)), this.envMapRotation !== void 0 && (i.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (i.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (i.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (i.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (i.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (i.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (i.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (i.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (i.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (i.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (i.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (i.size = this.size), this.shadowSide !== null && (i.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (i.sizeAttenuation = this.sizeAttenuation), this.blending !== ci && (i.blending = this.blending), this.side !== Un && (i.side = this.side), this.vertexColors === !0 && (i.vertexColors = !0), this.opacity < 1 && (i.opacity = this.opacity), this.transparent === !0 && (i.transparent = !0), this.blendSrc !== Zo && (i.blendSrc = this.blendSrc), this.blendDst !== Jo && (i.blendDst = this.blendDst), this.blendEquation !== oi && (i.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (i.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (i.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (i.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (i.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (i.blendAlpha = this.blendAlpha), this.depthFunc !== Ii && (i.depthFunc = this.depthFunc), this.depthTest === !1 && (i.depthTest = this.depthTest), this.depthWrite === !1 && (i.depthWrite = this.depthWrite), this.colorWrite === !1 && (i.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (i.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== fa && (i.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (i.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (i.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== gi && (i.stencilFail = this.stencilFail), this.stencilZFail !== gi && (i.stencilZFail = this.stencilZFail), this.stencilZPass !== gi && (i.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (i.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (i.rotation = this.rotation), this.polygonOffset === !0 && (i.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (i.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (i.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (i.linewidth = this.linewidth), this.dashSize !== void 0 && (i.dashSize = this.dashSize), this.gapSize !== void 0 && (i.gapSize = this.gapSize), this.scale !== void 0 && (i.scale = this.scale), this.dithering === !0 && (i.dithering = !0), this.alphaTest > 0 && (i.alphaTest = this.alphaTest), this.alphaHash === !0 && (i.alphaHash = !0), this.alphaToCoverage === !0 && (i.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (i.premultipliedAlpha = !0), this.forceSinglePass === !0 && (i.forceSinglePass = !0), this.allowOverride === !1 && (i.allowOverride = !1), this.wireframe === !0 && (i.wireframe = !0), this.wireframeLinewidth > 1 && (i.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (i.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (i.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (i.flatShading = !0), this.visible === !1 && (i.visible = !1), this.toneMapped === !1 && (i.toneMapped = !1), this.fog === !1 && (i.fog = !1), Object.keys(this.userData).length > 0 && (i.userData = this.userData);
    function r(o) {
      const s = [];
      for (const a in o) {
        const c = o[a];
        delete c.metadata, s.push(c);
      }
      return s;
    }
    if (t) {
      const o = r(e.textures), s = r(e.images);
      o.length > 0 && (i.textures = o), s.length > 0 && (i.images = s);
    }
    return i;
  }
  fromJSON(e, t) {
    if (e.uuid !== void 0 && (this.uuid = e.uuid), e.name !== void 0 && (this.name = e.name), e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color), e.roughness !== void 0 && (this.roughness = e.roughness), e.metalness !== void 0 && (this.metalness = e.metalness), e.sheen !== void 0 && (this.sheen = e.sheen), e.sheenColor !== void 0 && (this.sheenColor = new lt().setHex(e.sheenColor)), e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness), e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive), e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular), e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity), e.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e.specularColor), e.shininess !== void 0 && (this.shininess = e.shininess), e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat), e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness), e.dispersion !== void 0 && (this.dispersion = e.dispersion), e.iridescence !== void 0 && (this.iridescence = e.iridescence), e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR), e.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessRange = e.iridescenceThicknessRange), e.transmission !== void 0 && (this.transmission = e.transmission), e.thickness !== void 0 && (this.thickness = e.thickness), e.attenuationDistance !== void 0 && (this.attenuationDistance = e.attenuationDistance), e.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(e.attenuationColor), e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy), e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation), e.fog !== void 0 && (this.fog = e.fog), e.flatShading !== void 0 && (this.flatShading = e.flatShading), e.blending !== void 0 && (this.blending = e.blending), e.combine !== void 0 && (this.combine = e.combine), e.side !== void 0 && (this.side = e.side), e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide), e.opacity !== void 0 && (this.opacity = e.opacity), e.transparent !== void 0 && (this.transparent = e.transparent), e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest), e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash), e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc), e.depthTest !== void 0 && (this.depthTest = e.depthTest), e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite), e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite), e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc), e.blendDst !== void 0 && (this.blendDst = e.blendDst), e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation), e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha), e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha), e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha), e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor), e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha), e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask), e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc), e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef), e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask), e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail), e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail), e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass), e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite), e.wireframe !== void 0 && (this.wireframe = e.wireframe), e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth), e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap), e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin), e.rotation !== void 0 && (this.rotation = e.rotation), e.linewidth !== void 0 && (this.linewidth = e.linewidth), e.dashSize !== void 0 && (this.dashSize = e.dashSize), e.gapSize !== void 0 && (this.gapSize = e.gapSize), e.scale !== void 0 && (this.scale = e.scale), e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset), e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor), e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits), e.dithering !== void 0 && (this.dithering = e.dithering), e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage), e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha), e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass), e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride), e.visible !== void 0 && (this.visible = e.visible), e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped), e.userData !== void 0 && (this.userData = e.userData), e.vertexColors !== void 0 && (typeof e.vertexColors == "number" ? this.vertexColors = e.vertexColors > 0 : this.vertexColors = e.vertexColors), e.size !== void 0 && (this.size = e.size), e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation), e.map !== void 0 && (this.map = t[e.map] || null), e.matcap !== void 0 && (this.matcap = t[e.matcap] || null), e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null), e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null), e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale), e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null), e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType), e.normalScale !== void 0) {
      let i = e.normalScale;
      Array.isArray(i) === !1 && (i = [i, i]), this.normalScale = new Be().fromArray(i);
    }
    return e.displacementMap !== void 0 && (this.displacementMap = t[e.displacementMap] || null), e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale), e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias), e.roughnessMap !== void 0 && (this.roughnessMap = t[e.roughnessMap] || null), e.metalnessMap !== void 0 && (this.metalnessMap = t[e.metalnessMap] || null), e.emissiveMap !== void 0 && (this.emissiveMap = t[e.emissiveMap] || null), e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity), e.specularMap !== void 0 && (this.specularMap = t[e.specularMap] || null), e.specularIntensityMap !== void 0 && (this.specularIntensityMap = t[e.specularIntensityMap] || null), e.specularColorMap !== void 0 && (this.specularColorMap = t[e.specularColorMap] || null), e.envMap !== void 0 && (this.envMap = t[e.envMap] || null), e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation), e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity), e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity), e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio), e.lightMap !== void 0 && (this.lightMap = t[e.lightMap] || null), e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity), e.aoMap !== void 0 && (this.aoMap = t[e.aoMap] || null), e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity), e.gradientMap !== void 0 && (this.gradientMap = t[e.gradientMap] || null), e.clearcoatMap !== void 0 && (this.clearcoatMap = t[e.clearcoatMap] || null), e.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null), e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null), e.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new Be().fromArray(e.clearcoatNormalScale)), e.iridescenceMap !== void 0 && (this.iridescenceMap = t[e.iridescenceMap] || null), e.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null), e.transmissionMap !== void 0 && (this.transmissionMap = t[e.transmissionMap] || null), e.thicknessMap !== void 0 && (this.thicknessMap = t[e.thicknessMap] || null), e.anisotropyMap !== void 0 && (this.anisotropyMap = t[e.anisotropyMap] || null), e.sheenColorMap !== void 0 && (this.sheenColorMap = t[e.sheenColorMap] || null), e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
    const t = e.clippingPlanes;
    let i = null;
    if (t !== null) {
      const r = t.length;
      i = new Array(r);
      for (let o = 0; o !== r; ++o)
        i[o] = t[o].clone();
    }
    return this.clippingPlanes = i, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.allowOverride = e.allowOverride, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
}
const Pn = new G(), Ao = new G(), mr = new G(), Xn = new G(), bo = new G(), gr = new G(), To = new G();
class Ku {
  constructor(e = new G(), t = new G(0, 0, -1)) {
    this.origin = e, this.direction = t;
  }
  set(e, t) {
    return this.origin.copy(e), this.direction.copy(t), this;
  }
  copy(e) {
    return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
  }
  at(e, t) {
    return t.copy(this.origin).addScaledVector(this.direction, e);
  }
  lookAt(e) {
    return this.direction.copy(e).sub(this.origin).normalize(), this;
  }
  recast(e) {
    return this.origin.copy(this.at(e, Pn)), this;
  }
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    const i = t.dot(this.direction);
    return i < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, i);
  }
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  distanceSqToPoint(e) {
    const t = Pn.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (Pn.copy(this.origin).addScaledVector(this.direction, t), Pn.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, i, r) {
    Ao.copy(e).add(t).multiplyScalar(0.5), mr.copy(t).sub(e).normalize(), Xn.copy(this.origin).sub(Ao);
    const o = e.distanceTo(t) * 0.5, s = -this.direction.dot(mr), a = Xn.dot(this.direction), c = -Xn.dot(mr), l = Xn.lengthSq(), d = Math.abs(1 - s * s);
    let h, u, p, _;
    if (d > 0)
      if (h = s * c - a, u = s * a - c, _ = o * d, h >= 0)
        if (u >= -_)
          if (u <= _) {
            const M = 1 / d;
            h *= M, u *= M, p = h * (h + s * u + 2 * a) + u * (s * h + u + 2 * c) + l;
          } else
            u = o, h = Math.max(0, -(s * u + a)), p = -h * h + u * (u + 2 * c) + l;
        else
          u = -o, h = Math.max(0, -(s * u + a)), p = -h * h + u * (u + 2 * c) + l;
      else
        u <= -_ ? (h = Math.max(0, -(-s * o + a)), u = h > 0 ? -o : Math.min(Math.max(-o, -c), o), p = -h * h + u * (u + 2 * c) + l) : u <= _ ? (h = 0, u = Math.min(Math.max(-o, -c), o), p = u * (u + 2 * c) + l) : (h = Math.max(0, -(s * o + a)), u = h > 0 ? o : Math.min(Math.max(-o, -c), o), p = -h * h + u * (u + 2 * c) + l);
    else
      u = s > 0 ? -o : o, h = Math.max(0, -(s * u + a)), p = -h * h + u * (u + 2 * c) + l;
    return i && i.copy(this.origin).addScaledVector(this.direction, h), r && r.copy(Ao).addScaledVector(mr, u), p;
  }
  intersectSphere(e, t) {
    Pn.subVectors(e.center, this.origin);
    const i = Pn.dot(this.direction), r = Pn.dot(Pn) - i * i, o = e.radius * e.radius;
    if (r > o) return null;
    const s = Math.sqrt(o - r), a = i - s, c = i + s;
    return c < 0 ? null : a < 0 ? this.at(c, t) : this.at(a, t);
  }
  intersectsSphere(e) {
    return e.radius < 0 ? !1 : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  distanceToPlane(e) {
    const t = e.normal.dot(this.direction);
    if (t === 0)
      return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    const i = -(this.origin.dot(e.normal) + e.constant) / t;
    return i >= 0 ? i : null;
  }
  intersectPlane(e, t) {
    const i = this.distanceToPlane(e);
    return i === null ? null : this.at(i, t);
  }
  intersectsPlane(e) {
    const t = e.distanceToPoint(this.origin);
    return t === 0 || e.normal.dot(this.direction) * t < 0;
  }
  intersectBox(e, t) {
    let i, r, o, s, a, c;
    const l = 1 / this.direction.x, d = 1 / this.direction.y, h = 1 / this.direction.z, u = this.origin;
    return l >= 0 ? (i = (e.min.x - u.x) * l, r = (e.max.x - u.x) * l) : (i = (e.max.x - u.x) * l, r = (e.min.x - u.x) * l), d >= 0 ? (o = (e.min.y - u.y) * d, s = (e.max.y - u.y) * d) : (o = (e.max.y - u.y) * d, s = (e.min.y - u.y) * d), i > s || o > r || ((o > i || isNaN(i)) && (i = o), (s < r || isNaN(r)) && (r = s), h >= 0 ? (a = (e.min.z - u.z) * h, c = (e.max.z - u.z) * h) : (a = (e.max.z - u.z) * h, c = (e.min.z - u.z) * h), i > c || a > r) || ((a > i || i !== i) && (i = a), (c < r || r !== r) && (r = c), r < 0) ? null : this.at(i >= 0 ? i : r, t);
  }
  intersectsBox(e) {
    return this.intersectBox(e, Pn) !== null;
  }
  intersectTriangle(e, t, i, r, o) {
    bo.subVectors(t, e), gr.subVectors(i, e), To.crossVectors(bo, gr);
    let s = this.direction.dot(To), a;
    if (s > 0) {
      if (r) return null;
      a = 1;
    } else if (s < 0)
      a = -1, s = -s;
    else
      return null;
    Xn.subVectors(this.origin, e);
    const c = a * this.direction.dot(gr.crossVectors(Xn, gr));
    if (c < 0)
      return null;
    const l = a * this.direction.dot(bo.cross(Xn));
    if (l < 0 || c + l > s)
      return null;
    const d = -a * Xn.dot(To);
    return d < 0 ? null : this.at(d / s, o);
  }
  applyMatrix4(e) {
    return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
  }
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class sc extends Jr {
  constructor(e) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new lt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new di(), this.combine = Dl, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}
const Ra = new Rt(), ni = new Ku(), vr = new na(), Pa = new G(), _r = new G(), Er = new G(), xr = new G(), wo = new G(), Sr = new G(), Da = new G(), Mr = new G();
class fn extends Jt {
  constructor(e = new An(), t = new sc()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, i = Object.keys(t);
    if (i.length > 0) {
      const r = t[i[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let o = 0, s = r.length; o < s; o++) {
          const a = r[o].name || String(o);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = o;
        }
      }
    }
  }
  getVertexPosition(e, t) {
    const i = this.geometry, r = i.attributes.position, o = i.morphAttributes.position, s = i.morphTargetsRelative;
    t.fromBufferAttribute(r, e);
    const a = this.morphTargetInfluences;
    if (o && a) {
      Sr.set(0, 0, 0);
      for (let c = 0, l = o.length; c < l; c++) {
        const d = a[c], h = o[c];
        d !== 0 && (wo.fromBufferAttribute(h, e), s ? Sr.addScaledVector(wo, d) : Sr.addScaledVector(wo.sub(t), d));
      }
      t.add(Sr);
    }
    return t;
  }
  raycast(e, t) {
    const i = this.geometry, r = this.material, o = this.matrixWorld;
    r !== void 0 && (i.boundingSphere === null && i.computeBoundingSphere(), vr.copy(i.boundingSphere), vr.applyMatrix4(o), ni.copy(e.ray).recast(e.near), !(vr.containsPoint(ni.origin) === !1 && (ni.intersectSphere(vr, Pa) === null || ni.origin.distanceToSquared(Pa) > (e.far - e.near) ** 2)) && (Ra.copy(o).invert(), ni.copy(e.ray).applyMatrix4(Ra), !(i.boundingBox !== null && ni.intersectsBox(i.boundingBox) === !1) && this._computeIntersections(e, t, ni)));
  }
  _computeIntersections(e, t, i) {
    let r;
    const o = this.geometry, s = this.material, a = o.index, c = o.attributes.position, l = o.attributes.uv, d = o.attributes.uv1, h = o.attributes.normal, u = o.groups, p = o.drawRange;
    if (a !== null)
      if (Array.isArray(s))
        for (let _ = 0, M = u.length; _ < M; _++) {
          const m = u[_], g = s[m.materialIndex], R = Math.max(m.start, p.start), C = Math.min(a.count, Math.min(m.start + m.count, p.start + p.count));
          for (let x = R, S = C; x < S; x += 3) {
            const b = a.getX(x), w = a.getX(x + 1), v = a.getX(x + 2);
            r = yr(this, g, e, i, l, d, h, b, w, v), r && (r.faceIndex = Math.floor(x / 3), r.face.materialIndex = m.materialIndex, t.push(r));
          }
        }
      else {
        const _ = Math.max(0, p.start), M = Math.min(a.count, p.start + p.count);
        for (let m = _, g = M; m < g; m += 3) {
          const R = a.getX(m), C = a.getX(m + 1), x = a.getX(m + 2);
          r = yr(this, s, e, i, l, d, h, R, C, x), r && (r.faceIndex = Math.floor(m / 3), t.push(r));
        }
      }
    else if (c !== void 0)
      if (Array.isArray(s))
        for (let _ = 0, M = u.length; _ < M; _++) {
          const m = u[_], g = s[m.materialIndex], R = Math.max(m.start, p.start), C = Math.min(c.count, Math.min(m.start + m.count, p.start + p.count));
          for (let x = R, S = C; x < S; x += 3) {
            const b = x, w = x + 1, v = x + 2;
            r = yr(this, g, e, i, l, d, h, b, w, v), r && (r.faceIndex = Math.floor(x / 3), r.face.materialIndex = m.materialIndex, t.push(r));
          }
        }
      else {
        const _ = Math.max(0, p.start), M = Math.min(c.count, p.start + p.count);
        for (let m = _, g = M; m < g; m += 3) {
          const R = m, C = m + 1, x = m + 2;
          r = yr(this, s, e, i, l, d, h, R, C, x), r && (r.faceIndex = Math.floor(m / 3), t.push(r));
        }
      }
  }
}
function $u(n, e, t, i, r, o, s, a) {
  let c;
  if (e.side === qt ? c = i.intersectTriangle(s, o, r, !0, a) : c = i.intersectTriangle(r, o, s, e.side === Un, a), c === null) return null;
  Mr.copy(a), Mr.applyMatrix4(n.matrixWorld);
  const l = t.ray.origin.distanceTo(Mr);
  return l < t.near || l > t.far ? null : { distance: l, point: Mr.clone(), object: n };
}
function yr(n, e, t, i, r, o, s, a, c, l) {
  n.getVertexPosition(a, _r), n.getVertexPosition(c, Er), n.getVertexPosition(l, xr);
  const d = $u(n, e, t, i, _r, Er, xr, Da);
  if (d) {
    const h = new G();
    un.getBarycoord(Da, _r, Er, xr, h), r && (d.uv = un.getInterpolatedAttribute(r, a, c, l, h, new Be())), o && (d.uv1 = un.getInterpolatedAttribute(o, a, c, l, h, new Be())), s && (d.normal = un.getInterpolatedAttribute(s, a, c, l, h, new G()), d.normal.dot(i.direction) > 0 && d.normal.multiplyScalar(-1));
    const u = { a, b: c, c: l, normal: new G(), materialIndex: 0 };
    un.getNormal(_r, Er, xr, u.normal), d.face = u, d.barycoord = h;
  }
  return d;
}
class Zu extends Ht {
  constructor(e = null, t = 1, i = 1, r, o, s, a, c, l = It, d = It, h, u) {
    super(null, s, a, c, l, d, r, o, h, u), this.isDataTexture = !0, this.image = { data: e, width: t, height: i }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
const Co = new G(), Ju = new G(), Qu = new $e();
class ri {
  constructor(e = new G(1, 0, 0), t = 0) {
    this.isPlane = !0, this.normal = e, this.constant = t;
  }
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  setComponents(e, t, i, r) {
    return this.normal.set(e, t, i), this.constant = r, this;
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, t, i) {
    const r = Co.subVectors(i, t).cross(Ju.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(r, e), this;
  }
  copy(e) {
    return this.normal.copy(e.normal), this.constant = e.constant, this;
  }
  normalize() {
    const e = 1 / this.normal.length();
    return this.normal.multiplyScalar(e), this.constant *= e, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  projectPoint(e, t) {
    return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  intersectLine(e, t, i = !0) {
    const r = e.delta(Co), o = this.normal.dot(r);
    if (o === 0)
      return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    const s = -(e.start.dot(this.normal) + this.constant) / o;
    return i === !0 && (s < 0 || s > 1) ? null : t.copy(e.start).addScaledVector(r, s);
  }
  intersectsLine(e) {
    const t = this.distanceToPoint(e.start), i = this.distanceToPoint(e.end);
    return t < 0 && i > 0 || i < 0 && t > 0;
  }
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(e, t) {
    const i = t || Qu.getNormalMatrix(e), r = this.coplanarPoint(Co).applyMatrix4(e), o = this.normal.applyMatrix3(i).normalize();
    return this.constant = -r.dot(o), this;
  }
  translate(e) {
    return this.constant -= e.dot(this.normal), this;
  }
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const ii = new na(), ju = new Be(0.5, 0.5), Ar = new G();
class ac {
  constructor(e = new ri(), t = new ri(), i = new ri(), r = new ri(), o = new ri(), s = new ri()) {
    this.planes = [e, t, i, r, o, s];
  }
  set(e, t, i, r, o, s) {
    const a = this.planes;
    return a[0].copy(e), a[1].copy(t), a[2].copy(i), a[3].copy(r), a[4].copy(o), a[5].copy(s), this;
  }
  copy(e) {
    const t = this.planes;
    for (let i = 0; i < 6; i++)
      t[i].copy(e.planes[i]);
    return this;
  }
  setFromProjectionMatrix(e, t = En, i = !1) {
    const r = this.planes, o = e.elements, s = o[0], a = o[1], c = o[2], l = o[3], d = o[4], h = o[5], u = o[6], p = o[7], _ = o[8], M = o[9], m = o[10], g = o[11], R = o[12], C = o[13], x = o[14], S = o[15];
    if (r[0].setComponents(l - s, p - d, g - _, S - R).normalize(), r[1].setComponents(l + s, p + d, g + _, S + R).normalize(), r[2].setComponents(l + a, p + h, g + M, S + C).normalize(), r[3].setComponents(l - a, p - h, g - M, S - C).normalize(), i)
      r[4].setComponents(c, u, m, x).normalize(), r[5].setComponents(l - c, p - u, g - m, S - x).normalize();
    else if (r[4].setComponents(l - c, p - u, g - m, S - x).normalize(), t === En)
      r[5].setComponents(l + c, p + u, g + m, S + x).normalize();
    else if (t === Xr)
      r[5].setComponents(c, u, m, x).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0)
      e.boundingSphere === null && e.computeBoundingSphere(), ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      const t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(ii);
  }
  intersectsSprite(e) {
    ii.center.set(0, 0, 0);
    const t = ju.distanceTo(e.center);
    return ii.radius = 0.7071067811865476 + t, ii.applyMatrix4(e.matrixWorld), this.intersectsSphere(ii);
  }
  intersectsSphere(e) {
    const t = this.planes, i = e.center, r = -e.radius;
    for (let o = 0; o < 6; o++)
      if (t[o].distanceToPoint(i) < r)
        return !1;
    return !0;
  }
  intersectsBox(e) {
    const t = this.planes;
    for (let i = 0; i < 6; i++) {
      const r = t[i];
      if (Ar.x = r.normal.x > 0 ? e.max.x : e.min.x, Ar.y = r.normal.y > 0 ? e.max.y : e.min.y, Ar.z = r.normal.z > 0 ? e.max.z : e.min.z, r.distanceToPoint(Ar) < 0)
        return !1;
    }
    return !0;
  }
  containsPoint(e) {
    const t = this.planes;
    for (let i = 0; i < 6; i++)
      if (t[i].distanceToPoint(e) < 0)
        return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class lc extends Ht {
  constructor(e = [], t = ui, i, r, o, s, a, c, l, d) {
    super(e, t, i, r, o, s, a, c, l, d), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class Ui extends Ht {
  constructor(e, t, i = yn, r, o, s, a = It, c = It, l, d = On, h = 1) {
    if (d !== On && d !== li)
      throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    const u = { width: e, height: t, depth: h };
    super(u, r, o, s, a, c, d, i, l), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new ta(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
  }
}
class eh extends Ui {
  constructor(e, t = yn, i = ui, r, o, s = It, a = It, c, l = On) {
    const d = { width: e, height: e, depth: 1 }, h = [d, d, d, d, d, d];
    super(e, e, t, i, r, o, s, a, c, l), this.image = h, this.isCubeDepthTexture = !0, this.isCubeTexture = !0;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class cc extends Ht {
  constructor(e = null) {
    super(), this.sourceTexture = e, this.isExternalTexture = !0;
  }
  copy(e) {
    return super.copy(e), this.sourceTexture = e.sourceTexture, this;
  }
}
class ir extends An {
  constructor(e = 1, t = 1, i = 1, r = 1, o = 1, s = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: e, height: t, depth: i, widthSegments: r, heightSegments: o, depthSegments: s };
    const a = this;
    r = Math.floor(r), o = Math.floor(o), s = Math.floor(s);
    const c = [], l = [], d = [], h = [];
    let u = 0, p = 0;
    _("z", "y", "x", -1, -1, i, t, e, s, o, 0), _("z", "y", "x", 1, -1, i, t, -e, s, o, 1), _("x", "z", "y", 1, 1, e, i, t, r, s, 2), _("x", "z", "y", 1, -1, e, i, -t, r, s, 3), _("x", "y", "z", 1, -1, e, t, i, r, o, 4), _("x", "y", "z", -1, -1, e, t, -i, r, o, 5), this.setIndex(c), this.setAttribute("position", new tn(l, 3)), this.setAttribute("normal", new tn(d, 3)), this.setAttribute("uv", new tn(h, 2));
    function _(M, m, g, R, C, x, S, b, w, v, T) {
      const B = x / w, I = S / v, F = x / 2, q = S / 2, Y = b / 2, O = w + 1, W = v + 1;
      let k = 0, D = 0;
      const ne = new G();
      for (let ie = 0; ie < W; ie++) {
        const ae = ie * I - q;
        for (let se = 0; se < O; se++) {
          const ze = se * B - F;
          ne[M] = ze * R, ne[m] = ae * C, ne[g] = Y, l.push(ne.x, ne.y, ne.z), ne[M] = 0, ne[m] = 0, ne[g] = b > 0 ? 1 : -1, d.push(ne.x, ne.y, ne.z), h.push(se / w), h.push(1 - ie / v), k += 1;
        }
      }
      for (let ie = 0; ie < v; ie++)
        for (let ae = 0; ae < w; ae++) {
          const se = u + ae + O * ie, ze = u + ae + O * (ie + 1), Ie = u + (ae + 1) + O * (ie + 1), Ne = u + (ae + 1) + O * ie;
          c.push(se, ze, Ne), c.push(ze, Ie, Ne), D += 6;
        }
      a.addGroup(p, D, T), p += D, u += k;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new ir(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}
class bn {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = !1, this.cacheArcLengths = null;
  }
  getPoint() {
    Ge("Curve: .getPoint() not implemented.");
  }
  getPointAt(e, t) {
    const i = this.getUtoTmapping(e);
    return this.getPoint(i, t);
  }
  getPoints(e = 5) {
    const t = [];
    for (let i = 0; i <= e; i++)
      t.push(this.getPoint(i / e));
    return t;
  }
  getSpacedPoints(e = 5) {
    const t = [];
    for (let i = 0; i <= e; i++)
      t.push(this.getPointAt(i / e));
    return t;
  }
  getLength() {
    const e = this.getLengths();
    return e[e.length - 1];
  }
  getLengths(e = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate)
      return this.cacheArcLengths;
    this.needsUpdate = !1;
    const t = [];
    let i, r = this.getPoint(0), o = 0;
    t.push(0);
    for (let s = 1; s <= e; s++)
      i = this.getPoint(s / e), o += i.distanceTo(r), t.push(o), r = i;
    return this.cacheArcLengths = t, t;
  }
  updateArcLengths() {
    this.needsUpdate = !0, this.getLengths();
  }
  getUtoTmapping(e, t = null) {
    const i = this.getLengths();
    let r = 0;
    const o = i.length;
    let s;
    t ? s = t : s = e * i[o - 1];
    let a = 0, c = o - 1, l;
    for (; a <= c; )
      if (r = Math.floor(a + (c - a) / 2), l = i[r] - s, l < 0)
        a = r + 1;
      else if (l > 0)
        c = r - 1;
      else {
        c = r;
        break;
      }
    if (r = c, i[r] === s)
      return r / (o - 1);
    const d = i[r], u = i[r + 1] - d, p = (s - d) / u;
    return (r + p) / (o - 1);
  }
  getTangent(e, t) {
    let r = e - 1e-4, o = e + 1e-4;
    r < 0 && (r = 0), o > 1 && (o = 1);
    const s = this.getPoint(r), a = this.getPoint(o), c = t || (s.isVector2 ? new Be() : new G());
    return c.copy(a).sub(s).normalize(), c;
  }
  getTangentAt(e, t) {
    const i = this.getUtoTmapping(e);
    return this.getTangent(i, t);
  }
  computeFrenetFrames(e, t = !1) {
    const i = new G(), r = [], o = [], s = [], a = new G(), c = new Rt();
    for (let p = 0; p <= e; p++) {
      const _ = p / e;
      r[p] = this.getTangentAt(_, new G());
    }
    o[0] = new G(), s[0] = new G();
    let l = Number.MAX_VALUE;
    const d = Math.abs(r[0].x), h = Math.abs(r[0].y), u = Math.abs(r[0].z);
    d <= l && (l = d, i.set(1, 0, 0)), h <= l && (l = h, i.set(0, 1, 0)), u <= l && i.set(0, 0, 1), a.crossVectors(r[0], i).normalize(), o[0].crossVectors(r[0], a), s[0].crossVectors(r[0], o[0]);
    for (let p = 1; p <= e; p++) {
      if (o[p] = o[p - 1].clone(), s[p] = s[p - 1].clone(), a.crossVectors(r[p - 1], r[p]), a.length() > Number.EPSILON) {
        a.normalize();
        const _ = Math.acos(nt(r[p - 1].dot(r[p]), -1, 1));
        o[p].applyMatrix4(c.makeRotationAxis(a, _));
      }
      s[p].crossVectors(r[p], o[p]);
    }
    if (t === !0) {
      let p = Math.acos(nt(o[0].dot(o[e]), -1, 1));
      p /= e, r[0].dot(a.crossVectors(o[0], o[e])) > 0 && (p = -p);
      for (let _ = 1; _ <= e; _++)
        o[_].applyMatrix4(c.makeRotationAxis(r[_], p * _)), s[_].crossVectors(r[_], o[_]);
    }
    return { tangents: r, normals: o, binormals: s };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this;
  }
  toJSON() {
    const e = { metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" } };
    return e.arcLengthDivisions = this.arcLengthDivisions, e.type = this.type, e;
  }
  fromJSON(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this;
  }
}
class uc extends bn {
  constructor(e = 0, t = 0, i = 1, r = 1, o = 0, s = Math.PI * 2, a = !1, c = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = i, this.yRadius = r, this.aStartAngle = o, this.aEndAngle = s, this.aClockwise = a, this.aRotation = c;
  }
  getPoint(e, t = new Be()) {
    const i = t, r = Math.PI * 2;
    let o = this.aEndAngle - this.aStartAngle;
    const s = Math.abs(o) < Number.EPSILON;
    for (; o < 0; ) o += r;
    for (; o > r; ) o -= r;
    o < Number.EPSILON && (s ? o = 0 : o = r), this.aClockwise === !0 && !s && (o === r ? o = -r : o = o - r);
    const a = this.aStartAngle + e * o;
    let c = this.aX + this.xRadius * Math.cos(a), l = this.aY + this.yRadius * Math.sin(a);
    if (this.aRotation !== 0) {
      const d = Math.cos(this.aRotation), h = Math.sin(this.aRotation), u = c - this.aX, p = l - this.aY;
      c = u * d - p * h + this.aX, l = u * h + p * d + this.aY;
    }
    return i.set(c, l);
  }
  copy(e) {
    return super.copy(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.aX = this.aX, e.aY = this.aY, e.xRadius = this.xRadius, e.yRadius = this.yRadius, e.aStartAngle = this.aStartAngle, e.aEndAngle = this.aEndAngle, e.aClockwise = this.aClockwise, e.aRotation = this.aRotation, e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
}
class th extends uc {
  constructor(e, t, i, r, o, s) {
    super(e, t, i, i, r, o, s), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function ia() {
  let n = 0, e = 0, t = 0, i = 0;
  function r(o, s, a, c) {
    n = o, e = a, t = -3 * o + 3 * s - 2 * a - c, i = 2 * o - 2 * s + a + c;
  }
  return { initCatmullRom: function(o, s, a, c, l) {
    r(s, a, l * (a - o), l * (c - s));
  }, initNonuniformCatmullRom: function(o, s, a, c, l, d, h) {
    let u = (s - o) / l - (a - o) / (l + d) + (a - s) / d, p = (a - s) / d - (c - s) / (d + h) + (c - a) / h;
    u *= d, p *= d, r(s, a, u, p);
  }, calc: function(o) {
    const s = o * o, a = s * o;
    return n + e * o + t * s + i * a;
  } };
}
const La = new G(), Fa = new G(), Ro = new ia(), Po = new ia(), Do = new ia();
class nh extends bn {
  constructor(e = [], t = !1, i = "centripetal", r = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = i, this.tension = r;
  }
  getPoint(e, t = new G()) {
    const i = t, r = this.points, o = r.length, s = (o - (this.closed ? 0 : 1)) * e;
    let a = Math.floor(s), c = s - a;
    this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / o) + 1) * o : c === 0 && a === o - 1 && (a = o - 2, c = 1);
    let l, d;
    this.closed || a > 0 ? l = r[(a - 1) % o] : (Fa.subVectors(r[0], r[1]).add(r[0]), l = Fa);
    const h = r[a % o], u = r[(a + 1) % o];
    if (this.closed || a + 2 < o ? d = r[(a + 2) % o] : (La.subVectors(r[o - 1], r[o - 2]).add(r[o - 1]), d = La), this.curveType === "centripetal" || this.curveType === "chordal") {
      const p = this.curveType === "chordal" ? 0.5 : 0.25;
      let _ = Math.pow(l.distanceToSquared(h), p), M = Math.pow(h.distanceToSquared(u), p), m = Math.pow(u.distanceToSquared(d), p);
      M < 1e-4 && (M = 1), _ < 1e-4 && (_ = M), m < 1e-4 && (m = M), Ro.initNonuniformCatmullRom(l.x, h.x, u.x, d.x, _, M, m), Po.initNonuniformCatmullRom(l.y, h.y, u.y, d.y, _, M, m), Do.initNonuniformCatmullRom(l.z, h.z, u.z, d.z, _, M, m);
    } else this.curveType === "catmullrom" && (Ro.initCatmullRom(l.x, h.x, u.x, d.x, this.tension), Po.initCatmullRom(l.y, h.y, u.y, d.y, this.tension), Do.initCatmullRom(l.z, h.z, u.z, d.z, this.tension));
    return i.set(Ro.calc(c), Po.calc(c), Do.calc(c)), i;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      const r = e.points[t];
      this.points.push(r.clone());
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let t = 0, i = this.points.length; t < i; t++) {
      const r = this.points[t];
      e.points.push(r.toArray());
    }
    return e.closed = this.closed, e.curveType = this.curveType, e.tension = this.tension, e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      const r = e.points[t];
      this.points.push(new G().fromArray(r));
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
}
function Ia(n, e, t, i, r) {
  const o = (i - e) * 0.5, s = (r - t) * 0.5, a = n * n, c = n * a;
  return (2 * t - 2 * i + o + s) * c + (-3 * t + 3 * i - 2 * o - s) * a + o * n + t;
}
function ih(n, e) {
  const t = 1 - n;
  return t * t * e;
}
function rh(n, e) {
  return 2 * (1 - n) * n * e;
}
function oh(n, e) {
  return n * n * e;
}
function Ji(n, e, t, i) {
  return ih(n, e) + rh(n, t) + oh(n, i);
}
function sh(n, e) {
  const t = 1 - n;
  return t * t * t * e;
}
function ah(n, e) {
  const t = 1 - n;
  return 3 * t * t * n * e;
}
function lh(n, e) {
  return 3 * (1 - n) * n * n * e;
}
function ch(n, e) {
  return n * n * n * e;
}
function Qi(n, e, t, i, r) {
  return sh(n, e) + ah(n, t) + lh(n, i) + ch(n, r);
}
class uh extends bn {
  constructor(e = new Be(), t = new Be(), i = new Be(), r = new Be()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = i, this.v3 = r;
  }
  getPoint(e, t = new Be()) {
    const i = t, r = this.v0, o = this.v1, s = this.v2, a = this.v3;
    return i.set(Qi(e, r.x, o.x, s.x, a.x), Qi(e, r.y, o.y, s.y, a.y)), i;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
}
class hh extends bn {
  constructor(e = new G(), t = new G(), i = new G(), r = new G()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = i, this.v3 = r;
  }
  getPoint(e, t = new G()) {
    const i = t, r = this.v0, o = this.v1, s = this.v2, a = this.v3;
    return i.set(Qi(e, r.x, o.x, s.x, a.x), Qi(e, r.y, o.y, s.y, a.y), Qi(e, r.z, o.z, s.z, a.z)), i;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
}
class dh extends bn {
  constructor(e = new Be(), t = new Be()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new Be()) {
    const i = t;
    return e === 1 ? i.copy(this.v2) : (i.copy(this.v2).sub(this.v1), i.multiplyScalar(e).add(this.v1)), i;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new Be()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class fh extends bn {
  constructor(e = new G(), t = new G()) {
    super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new G()) {
    const i = t;
    return e === 1 ? i.copy(this.v2) : (i.copy(this.v2).sub(this.v1), i.multiplyScalar(e).add(this.v1)), i;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new G()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class ph extends bn {
  constructor(e = new Be(), t = new Be(), i = new Be()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = i;
  }
  getPoint(e, t = new Be()) {
    const i = t, r = this.v0, o = this.v1, s = this.v2;
    return i.set(Ji(e, r.x, o.x, s.x), Ji(e, r.y, o.y, s.y)), i;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class hc extends bn {
  constructor(e = new G(), t = new G(), i = new G()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = i;
  }
  getPoint(e, t = new G()) {
    const i = t, r = this.v0, o = this.v1, s = this.v2;
    return i.set(Ji(e, r.x, o.x, s.x), Ji(e, r.y, o.y, s.y), Ji(e, r.z, o.z, s.z)), i;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class mh extends bn {
  constructor(e = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = e;
  }
  getPoint(e, t = new Be()) {
    const i = t, r = this.points, o = (r.length - 1) * e, s = Math.floor(o), a = o - s, c = r[s === 0 ? s : s - 1], l = r[s], d = r[s > r.length - 2 ? r.length - 1 : s + 1], h = r[s > r.length - 3 ? r.length - 1 : s + 2];
    return i.set(Ia(a, c.x, l.x, d.x, h.x), Ia(a, c.y, l.y, d.y, h.y)), i;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      const r = e.points[t];
      this.points.push(r.clone());
    }
    return this;
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let t = 0, i = this.points.length; t < i; t++) {
      const r = this.points[t];
      e.points.push(r.toArray());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      const r = e.points[t];
      this.points.push(new Be().fromArray(r));
    }
    return this;
  }
}
var gh = Object.freeze({ __proto__: null, ArcCurve: th, CatmullRomCurve3: nh, CubicBezierCurve: uh, CubicBezierCurve3: hh, EllipseCurve: uc, LineCurve: dh, LineCurve3: fh, QuadraticBezierCurve: ph, QuadraticBezierCurve3: hc, SplineCurve: mh });
class rr extends An {
  constructor(e = 1, t = 1, i = 1, r = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: e, height: t, widthSegments: i, heightSegments: r };
    const o = e / 2, s = t / 2, a = Math.floor(i), c = Math.floor(r), l = a + 1, d = c + 1, h = e / a, u = t / c, p = [], _ = [], M = [], m = [];
    for (let g = 0; g < d; g++) {
      const R = g * u - s;
      for (let C = 0; C < l; C++) {
        const x = C * h - o;
        _.push(x, -R, 0), M.push(0, 0, 1), m.push(C / a), m.push(1 - g / c);
      }
    }
    for (let g = 0; g < c; g++)
      for (let R = 0; R < a; R++) {
        const C = R + l * g, x = R + l * (g + 1), S = R + 1 + l * (g + 1), b = R + 1 + l * g;
        p.push(C, x, b), p.push(x, S, b);
      }
    this.setIndex(p), this.setAttribute("position", new tn(_, 3)), this.setAttribute("normal", new tn(M, 3)), this.setAttribute("uv", new tn(m, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new rr(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}
class ra extends An {
  constructor(e = new hc(new G(-1, -1, 0), new G(-1, 1, 0), new G(1, 1, 0)), t = 64, i = 1, r = 8, o = !1) {
    super(), this.type = "TubeGeometry", this.parameters = { path: e, tubularSegments: t, radius: i, radialSegments: r, closed: o };
    const s = e.computeFrenetFrames(t, o);
    this.tangents = s.tangents, this.normals = s.normals, this.binormals = s.binormals;
    const a = new G(), c = new G(), l = new Be();
    let d = new G();
    const h = [], u = [], p = [], _ = [];
    M(), this.setIndex(_), this.setAttribute("position", new tn(h, 3)), this.setAttribute("normal", new tn(u, 3)), this.setAttribute("uv", new tn(p, 2));
    function M() {
      for (let C = 0; C < t; C++)
        m(C);
      m(o === !1 ? t : 0), R(), g();
    }
    function m(C) {
      d = e.getPointAt(C / t, d);
      const x = s.normals[C], S = s.binormals[C];
      for (let b = 0; b <= r; b++) {
        const w = b / r * Math.PI * 2, v = Math.sin(w), T = -Math.cos(w);
        c.x = T * x.x + v * S.x, c.y = T * x.y + v * S.y, c.z = T * x.z + v * S.z, c.normalize(), u.push(c.x, c.y, c.z), a.x = d.x + i * c.x, a.y = d.y + i * c.y, a.z = d.z + i * c.z, h.push(a.x, a.y, a.z);
      }
    }
    function g() {
      for (let C = 1; C <= t; C++)
        for (let x = 1; x <= r; x++) {
          const S = (r + 1) * (C - 1) + (x - 1), b = (r + 1) * C + (x - 1), w = (r + 1) * C + x, v = (r + 1) * (C - 1) + x;
          _.push(S, b, v), _.push(b, w, v);
        }
    }
    function R() {
      for (let C = 0; C <= t; C++)
        for (let x = 0; x <= r; x++)
          l.x = C / t, l.y = x / r, p.push(l.x, l.y);
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.path = this.parameters.path.toJSON(), e;
  }
  static fromJSON(e) {
    return new ra(new gh[e.path.type]().fromJSON(e.path), e.tubularSegments, e.radius, e.radialSegments, e.closed);
  }
}
function Bi(n) {
  const e = {};
  for (const t in n) {
    e[t] = {};
    for (const i in n[t]) {
      const r = n[t][i];
      if (Na(r))
        r.isRenderTargetTexture ? (Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][i] = null) : e[t][i] = r.clone();
      else if (Array.isArray(r))
        if (Na(r[0])) {
          const o = [];
          for (let s = 0, a = r.length; s < a; s++)
            o[s] = r[s].clone();
          e[t][i] = o;
        } else
          e[t][i] = r.slice();
      else
        e[t][i] = r;
    }
  }
  return e;
}
function Gt(n) {
  const e = {};
  for (let t = 0; t < n.length; t++) {
    const i = Bi(n[t]);
    for (const r in i)
      e[r] = i[r];
  }
  return e;
}
function Na(n) {
  return n && (n.isColor || n.isMatrix3 || n.isMatrix4 || n.isVector2 || n.isVector3 || n.isVector4 || n.isTexture || n.isQuaternion);
}
function vh(n) {
  const e = [];
  for (let t = 0; t < n.length; t++)
    e.push(n[t].clone());
  return e;
}
function dc(n) {
  const e = n.getRenderTarget();
  return e === null ? n.outputColorSpace : e.isXRRenderTarget === !0 ? e.texture.colorSpace : ot.workingColorSpace;
}
const _h = { clone: Bi, merge: Gt };
var Eh = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, xh = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class nn extends Jr {
  constructor(e) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Eh, this.fragmentShader = xh, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = { clipCullDistance: !1, multiDraw: !1 }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Bi(e.uniforms), this.uniformsGroups = vh(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues), this.index0AttributeName = e.index0AttributeName, this.uniformsNeedUpdate = e.uniformsNeedUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (const r in this.uniforms) {
      const s = this.uniforms[r].value;
      s && s.isTexture ? t.uniforms[r] = { type: "t", value: s.toJSON(e).uuid } : s && s.isColor ? t.uniforms[r] = { type: "c", value: s.getHex() } : s && s.isVector2 ? t.uniforms[r] = { type: "v2", value: s.toArray() } : s && s.isVector3 ? t.uniforms[r] = { type: "v3", value: s.toArray() } : s && s.isVector4 ? t.uniforms[r] = { type: "v4", value: s.toArray() } : s && s.isMatrix3 ? t.uniforms[r] = { type: "m3", value: s.toArray() } : s && s.isMatrix4 ? t.uniforms[r] = { type: "m4", value: s.toArray() } : t.uniforms[r] = { value: s };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
    const i = {};
    for (const r in this.extensions)
      this.extensions[r] === !0 && (i[r] = !0);
    return Object.keys(i).length > 0 && (t.extensions = i), t;
  }
  fromJSON(e, t) {
    if (super.fromJSON(e, t), e.uniforms !== void 0)
      for (const i in e.uniforms) {
        const r = e.uniforms[i];
        switch (this.uniforms[i] = {}, r.type) {
          case "t":
            this.uniforms[i].value = t[r.value] || null;
            break;
          case "c":
            this.uniforms[i].value = new lt().setHex(r.value);
            break;
          case "v2":
            this.uniforms[i].value = new Be().fromArray(r.value);
            break;
          case "v3":
            this.uniforms[i].value = new G().fromArray(r.value);
            break;
          case "v4":
            this.uniforms[i].value = new Ct().fromArray(r.value);
            break;
          case "m3":
            this.uniforms[i].value = new $e().fromArray(r.value);
            break;
          case "m4":
            this.uniforms[i].value = new Rt().fromArray(r.value);
            break;
          default:
            this.uniforms[i].value = r.value;
        }
      }
    if (e.defines !== void 0 && (this.defines = e.defines), e.vertexShader !== void 0 && (this.vertexShader = e.vertexShader), e.fragmentShader !== void 0 && (this.fragmentShader = e.fragmentShader), e.glslVersion !== void 0 && (this.glslVersion = e.glslVersion), e.extensions !== void 0)
      for (const i in e.extensions)
        this.extensions[i] = e.extensions[i];
    return e.lights !== void 0 && (this.lights = e.lights), e.clipping !== void 0 && (this.clipping = e.clipping), this;
  }
}
class Sh extends nn {
  constructor(e) {
    super(e), this.isRawShaderMaterial = !0, this.type = "RawShaderMaterial";
  }
}
class Mh extends Jr {
  constructor(e) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = _u, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
  }
}
class yh extends Jr {
  constructor(e) {
    super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
  }
}
const br = new G(), Tr = new Oi(), mn = new G();
class fc extends Jt {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new Rt(), this.projectionMatrix = new Rt(), this.projectionMatrixInverse = new Rt(), this.coordinateSystem = En, this._reversedDepth = !1;
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(e, t) {
    return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
  }
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.matrixWorld.decompose(br, Tr, mn), mn.x === 1 && mn.y === 1 && mn.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(br, Tr, mn.set(1, 1, 1)).invert();
  }
  updateWorldMatrix(e, t, i = !1) {
    super.updateWorldMatrix(e, t, i), this.matrixWorld.decompose(br, Tr, mn), mn.x === 1 && mn.y === 1 && mn.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(br, Tr, mn.set(1, 1, 1)).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Yn = new G(), Ua = new Be(), Ba = new Be();
class cn extends fc {
  constructor(e = 50, t = 1, i = 0.1, r = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = i, this.far = r, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  setFocalLength(e) {
    const t = 0.5 * this.getFilmHeight() / e;
    this.fov = Bs * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  getFocalLength() {
    const e = Math.tan(ro * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return Bs * 2 * Math.atan(Math.tan(ro * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, t, i) {
    Yn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(Yn.x, Yn.y).multiplyScalar(-e / Yn.z), Yn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), i.set(Yn.x, Yn.y).multiplyScalar(-e / Yn.z);
  }
  getViewSize(e, t) {
    return this.getViewBounds(e, Ua, Ba), t.subVectors(Ba, Ua);
  }
  setViewOffset(e, t, i, r, o, s) {
    this.aspect = e / t, this.view === null && (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = i, this.view.offsetY = r, this.view.width = o, this.view.height = s, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = this.near;
    let t = e * Math.tan(ro * 0.5 * this.fov) / this.zoom, i = 2 * t, r = this.aspect * i, o = -0.5 * r;
    const s = this.view;
    if (this.view !== null && this.view.enabled) {
      const c = s.fullWidth, l = s.fullHeight;
      o += s.offsetX * r / c, t -= s.offsetY * i / l, r *= s.width / c, i *= s.height / l;
    }
    const a = this.filmOffset;
    a !== 0 && (o += e * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(o, o + r, t, t - i, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
  }
}
class Qr extends fc {
  constructor(e = -1, t = 1, i = 1, r = -1, o = 0.1, s = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = i, this.bottom = r, this.near = o, this.far = s, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, t, i, r, o, s) {
    this.view === null && (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = i, this.view.offsetY = r, this.view.width = o, this.view.height = s, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), i = (this.right + this.left) / 2, r = (this.top + this.bottom) / 2;
    let o = i - e, s = i + e, a = r + t, c = r - t;
    if (this.view !== null && this.view.enabled) {
      const l = (this.right - this.left) / this.view.fullWidth / this.zoom, d = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      o += l * this.view.offsetX, s = o + l * this.view.width, a -= d * this.view.offsetY, c = a - d * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(o, s, a, c, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}
const wi = -90, Ci = 1;
class Ah extends Jt {
  constructor(e, t, i) {
    super(), this.type = "CubeCamera", this.renderTarget = i, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const r = new cn(wi, Ci, e, t);
    r.layers = this.layers, this.add(r);
    const o = new cn(wi, Ci, e, t);
    o.layers = this.layers, this.add(o);
    const s = new cn(wi, Ci, e, t);
    s.layers = this.layers, this.add(s);
    const a = new cn(wi, Ci, e, t);
    a.layers = this.layers, this.add(a);
    const c = new cn(wi, Ci, e, t);
    c.layers = this.layers, this.add(c);
    const l = new cn(wi, Ci, e, t);
    l.layers = this.layers, this.add(l);
  }
  updateCoordinateSystem() {
    const e = this.coordinateSystem, t = this.children.concat(), [i, r, o, s, a, c] = t;
    for (const l of t) this.remove(l);
    if (e === En)
      i.up.set(0, 1, 0), i.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), o.up.set(0, 0, -1), o.lookAt(0, 1, 0), s.up.set(0, 0, 1), s.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), c.up.set(0, 1, 0), c.lookAt(0, 0, -1);
    else if (e === Xr)
      i.up.set(0, -1, 0), i.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), o.up.set(0, 0, 1), o.lookAt(0, 1, 0), s.up.set(0, 0, -1), s.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), c.up.set(0, -1, 0), c.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (const l of t)
      this.add(l), l.updateMatrixWorld();
  }
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: i, activeMipmapLevel: r } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    const [o, s, a, c, l, d] = this.children, h = e.getRenderTarget(), u = e.getActiveCubeFace(), p = e.getActiveMipmapLevel(), _ = e.xr.enabled;
    e.xr.enabled = !1;
    const M = i.texture.generateMipmaps;
    i.texture.generateMipmaps = !1;
    let m = !1;
    e.isWebGLRenderer === !0 ? m = e.state.buffers.depth.getReversed() : m = e.reversedDepthBuffer, e.setRenderTarget(i, 0, r), m && e.autoClear === !1 && e.clearDepth(), e.render(t, o), e.setRenderTarget(i, 1, r), m && e.autoClear === !1 && e.clearDepth(), e.render(t, s), e.setRenderTarget(i, 2, r), m && e.autoClear === !1 && e.clearDepth(), e.render(t, a), e.setRenderTarget(i, 3, r), m && e.autoClear === !1 && e.clearDepth(), e.render(t, c), e.setRenderTarget(i, 4, r), m && e.autoClear === !1 && e.clearDepth(), e.render(t, l), i.texture.generateMipmaps = M, e.setRenderTarget(i, 5, r), m && e.autoClear === !1 && e.clearDepth(), e.render(t, d), e.setRenderTarget(h, u, p), e.xr.enabled = _, i.texture.needsPMREMUpdate = !0;
  }
}
class bh extends cn {
  constructor(e = []) {
    super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = e;
  }
}
const Th = class {
  constructor(e, t, i, r) {
    this.elements = [1, 0, 0, 1], e !== void 0 && this.set(e, t, i, r);
  }
  identity() {
    return this.set(1, 0, 0, 1), this;
  }
  fromArray(e, t = 0) {
    for (let i = 0; i < 4; i++)
      this.elements[i] = e[i + t];
    return this;
  }
  set(e, t, i, r) {
    const o = this.elements;
    return o[0] = e, o[2] = t, o[1] = i, o[3] = r, this;
  }
};
Th.prototype.isMatrix2 = !0;
function Oa(n, e, t, i) {
  const r = wh(i);
  switch (t) {
    case Wl:
      return n * e;
    case Xl:
      return n * e / r.components * r.byteLength;
    case Zs:
      return n * e / r.components * r.byteLength;
    case hi:
      return n * e * 2 / r.components * r.byteLength;
    case Js:
      return n * e * 2 / r.components * r.byteLength;
    case ql:
      return n * e * 3 / r.components * r.byteLength;
    case hn:
      return n * e * 4 / r.components * r.byteLength;
    case Qs:
      return n * e * 4 / r.components * r.byteLength;
    case Br:
    case Or:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case zr:
    case Vr:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case ls:
    case us:
      return Math.max(n, 16) * Math.max(e, 8) / 4;
    case as:
    case cs:
      return Math.max(n, 8) * Math.max(e, 8) / 2;
    case hs:
    case ds:
    case ps:
    case ms:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case fs:
    case Hr:
    case gs:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case vs:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case _s:
      return Math.floor((n + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case Es:
      return Math.floor((n + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case xs:
      return Math.floor((n + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case Ss:
      return Math.floor((n + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case Ms:
      return Math.floor((n + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case ys:
      return Math.floor((n + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case As:
      return Math.floor((n + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case bs:
      return Math.floor((n + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case Ts:
      return Math.floor((n + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case ws:
      return Math.floor((n + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Cs:
      return Math.floor((n + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case Rs:
      return Math.floor((n + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case Ps:
      return Math.floor((n + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case Ds:
    case Ls:
    case Fs:
      return Math.ceil(n / 4) * Math.ceil(e / 4) * 16;
    case Is:
    case Ns:
      return Math.ceil(n / 4) * Math.ceil(e / 4) * 8;
    case kr:
    case Us:
      return Math.ceil(n / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${t} format.`);
}
function wh(n) {
  switch (n) {
    case en:
    case Vl:
      return { byteLength: 1, components: 1 };
    case ji:
    case Gl:
    case Bn:
      return { byteLength: 2, components: 1 };
    case Ks:
    case $s:
      return { byteLength: 2, components: 4 };
    case yn:
    case Ys:
    case _n:
      return { byteLength: 4, components: 1 };
    case Hl:
    case kl:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: Xs } }));
typeof window < "u" && (window.__THREE__ ? Ge("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = Xs);
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
function pc() {
  let n = null, e = !1, t = null, i = null;
  function r(o, s) {
    t(o, s), i = n.requestAnimationFrame(r);
  }
  return { start: function() {
    e !== !0 && t !== null && n !== null && (i = n.requestAnimationFrame(r), e = !0);
  }, stop: function() {
    n !== null && n.cancelAnimationFrame(i), e = !1;
  }, setAnimationLoop: function(o) {
    t = o;
  }, setContext: function(o) {
    n = o;
  } };
}
function Ch(n) {
  const e = /* @__PURE__ */ new WeakMap();
  function t(a, c) {
    const l = a.array, d = a.usage, h = l.byteLength, u = n.createBuffer();
    n.bindBuffer(c, u), n.bufferData(c, l, d), a.onUploadCallback();
    let p;
    if (l instanceof Float32Array)
      p = n.FLOAT;
    else if (typeof Float16Array < "u" && l instanceof Float16Array)
      p = n.HALF_FLOAT;
    else if (l instanceof Uint16Array)
      a.isFloat16BufferAttribute ? p = n.HALF_FLOAT : p = n.UNSIGNED_SHORT;
    else if (l instanceof Int16Array)
      p = n.SHORT;
    else if (l instanceof Uint32Array)
      p = n.UNSIGNED_INT;
    else if (l instanceof Int32Array)
      p = n.INT;
    else if (l instanceof Int8Array)
      p = n.BYTE;
    else if (l instanceof Uint8Array)
      p = n.UNSIGNED_BYTE;
    else if (l instanceof Uint8ClampedArray)
      p = n.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + l);
    return { buffer: u, type: p, bytesPerElement: l.BYTES_PER_ELEMENT, version: a.version, size: h };
  }
  function i(a, c, l) {
    const d = c.array, h = c.updateRanges;
    if (n.bindBuffer(l, a), h.length === 0)
      n.bufferSubData(l, 0, d);
    else {
      h.sort((p, _) => p.start - _.start);
      let u = 0;
      for (let p = 1; p < h.length; p++) {
        const _ = h[u], M = h[p];
        M.start <= _.start + _.count + 1 ? _.count = Math.max(_.count, M.start + M.count - _.start) : (++u, h[u] = M);
      }
      h.length = u + 1;
      for (let p = 0, _ = h.length; p < _; p++) {
        const M = h[p];
        n.bufferSubData(l, M.start * d.BYTES_PER_ELEMENT, d, M.start, M.count);
      }
      c.clearUpdateRanges();
    }
    c.onUploadCallback();
  }
  function r(a) {
    return a.isInterleavedBufferAttribute && (a = a.data), e.get(a);
  }
  function o(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    const c = e.get(a);
    c && (n.deleteBuffer(c.buffer), e.delete(a));
  }
  function s(a, c) {
    if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) {
      const d = e.get(a);
      (!d || d.version < a.version) && e.set(a, { buffer: a.buffer, type: a.type, bytesPerElement: a.elementSize, version: a.version });
      return;
    }
    const l = e.get(a);
    if (l === void 0)
      e.set(a, t(a, c));
    else if (l.version < a.version) {
      if (l.size !== a.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      i(l.buffer, a, c), l.version = a.version;
    }
  }
  return { get: r, remove: o, update: s };
}
var Rh = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Ph = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, Dh = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Lh = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Fh = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Ih = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Nh = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, Uh = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Bh = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`, Oh = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, zh = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Vh = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Gh = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, Hh = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, kh = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, Wh = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, qh = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Xh = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Yh = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Kh = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`, $h = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`, Zh = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`, Jh = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`, Qh = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, jh = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, ed = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`, td = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, nd = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, id = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, rd = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, od = "gl_FragColor = linearToOutputTexel( gl_FragColor );", sd = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, ad = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`, ld = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`, cd = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, ud = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, hd = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, dd = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, fd = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, pd = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, md = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, gd = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, vd = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, _d = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Ed = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, xd = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`, Sd = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, Md = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, yd = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, Ad = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, bd = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Td = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, wd = `uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, Cd = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, Rd = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, Pd = `#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Dd = `#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`, Ld = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Fd = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Id = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Nd = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, Ud = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Bd = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Od = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, zd = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Vd = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Gd = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Hd = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, kd = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Wd = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, qd = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, Xd = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Yd = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, Kd = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, $d = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Zd = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Jd = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`, Qd = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, jd = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, ef = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, tf = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, nf = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, rf = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, of = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`, sf = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, af = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, lf = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, cf = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, uf = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, hf = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, df = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`, ff = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, pf = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, mf = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, gf = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, vf = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, _f = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Ef = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, xf = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Sf = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Mf = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, yf = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, Af = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, bf = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, Tf = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, wf = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Cf = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, Rf = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Pf = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Df = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Lf = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Ff = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, If = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Nf = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Uf = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, Bf = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, Of = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, zf = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`, Vf = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Gf = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Hf = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, kf = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Wf = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, qf = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Xf = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Yf = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Kf = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, $f = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Zf = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, Jf = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, Qf = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, jf = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, ep = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, tp = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, np = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, ip = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, rp = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, op = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, sp = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, ap = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, lp = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, cp = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Je = { alphahash_fragment: Rh, alphahash_pars_fragment: Ph, alphamap_fragment: Dh, alphamap_pars_fragment: Lh, alphatest_fragment: Fh, alphatest_pars_fragment: Ih, aomap_fragment: Nh, aomap_pars_fragment: Uh, batching_pars_vertex: Bh, batching_vertex: Oh, begin_vertex: zh, beginnormal_vertex: Vh, bsdfs: Gh, iridescence_fragment: Hh, bumpmap_pars_fragment: kh, clipping_planes_fragment: Wh, clipping_planes_pars_fragment: qh, clipping_planes_pars_vertex: Xh, clipping_planes_vertex: Yh, color_fragment: Kh, color_pars_fragment: $h, color_pars_vertex: Zh, color_vertex: Jh, common: Qh, cube_uv_reflection_fragment: jh, defaultnormal_vertex: ed, displacementmap_pars_vertex: td, displacementmap_vertex: nd, emissivemap_fragment: id, emissivemap_pars_fragment: rd, colorspace_fragment: od, colorspace_pars_fragment: sd, envmap_fragment: ad, envmap_common_pars_fragment: ld, envmap_pars_fragment: cd, envmap_pars_vertex: ud, envmap_physical_pars_fragment: Sd, envmap_vertex: hd, fog_vertex: dd, fog_pars_vertex: fd, fog_fragment: pd, fog_pars_fragment: md, gradientmap_pars_fragment: gd, lightmap_pars_fragment: vd, lights_lambert_fragment: _d, lights_lambert_pars_fragment: Ed, lights_pars_begin: xd, lights_toon_fragment: Md, lights_toon_pars_fragment: yd, lights_phong_fragment: Ad, lights_phong_pars_fragment: bd, lights_physical_fragment: Td, lights_physical_pars_fragment: wd, lights_fragment_begin: Cd, lights_fragment_maps: Rd, lights_fragment_end: Pd, lightprobes_pars_fragment: Dd, logdepthbuf_fragment: Ld, logdepthbuf_pars_fragment: Fd, logdepthbuf_pars_vertex: Id, logdepthbuf_vertex: Nd, map_fragment: Ud, map_pars_fragment: Bd, map_particle_fragment: Od, map_particle_pars_fragment: zd, metalnessmap_fragment: Vd, metalnessmap_pars_fragment: Gd, morphinstance_vertex: Hd, morphcolor_vertex: kd, morphnormal_vertex: Wd, morphtarget_pars_vertex: qd, morphtarget_vertex: Xd, normal_fragment_begin: Yd, normal_fragment_maps: Kd, normal_pars_fragment: $d, normal_pars_vertex: Zd, normal_vertex: Jd, normalmap_pars_fragment: Qd, clearcoat_normal_fragment_begin: jd, clearcoat_normal_fragment_maps: ef, clearcoat_pars_fragment: tf, iridescence_pars_fragment: nf, opaque_fragment: rf, packing: of, premultiplied_alpha_fragment: sf, project_vertex: af, dithering_fragment: lf, dithering_pars_fragment: cf, roughnessmap_fragment: uf, roughnessmap_pars_fragment: hf, shadowmap_pars_fragment: df, shadowmap_pars_vertex: ff, shadowmap_vertex: pf, shadowmask_pars_fragment: mf, skinbase_vertex: gf, skinning_pars_vertex: vf, skinning_vertex: _f, skinnormal_vertex: Ef, specularmap_fragment: xf, specularmap_pars_fragment: Sf, tonemapping_fragment: Mf, tonemapping_pars_fragment: yf, transmission_fragment: Af, transmission_pars_fragment: bf, uv_pars_fragment: Tf, uv_pars_vertex: wf, uv_vertex: Cf, worldpos_vertex: Rf, background_vert: Pf, background_frag: Df, backgroundCube_vert: Lf, backgroundCube_frag: Ff, cube_vert: If, cube_frag: Nf, depth_vert: Uf, depth_frag: Bf, distance_vert: Of, distance_frag: zf, equirect_vert: Vf, equirect_frag: Gf, linedashed_vert: Hf, linedashed_frag: kf, meshbasic_vert: Wf, meshbasic_frag: qf, meshlambert_vert: Xf, meshlambert_frag: Yf, meshmatcap_vert: Kf, meshmatcap_frag: $f, meshnormal_vert: Zf, meshnormal_frag: Jf, meshphong_vert: Qf, meshphong_frag: jf, meshphysical_vert: ep, meshphysical_frag: tp, meshtoon_vert: np, meshtoon_frag: ip, points_vert: rp, points_frag: op, shadow_vert: sp, shadow_frag: ap, sprite_vert: lp, sprite_frag: cp }, _e = { common: { diffuse: { value: new lt(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new $e() }, alphaMap: { value: null }, alphaMapTransform: { value: new $e() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new $e() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new $e() }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 }, dfgLUT: { value: null } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new $e() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new $e() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new $e() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new $e() }, normalScale: { value: new Be(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new $e() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new $e() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new $e() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new $e() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new lt(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null }, probesSH: { value: null }, probesMin: { value: new G() }, probesMax: { value: new G() }, probesResolution: { value: new G() } }, points: { diffuse: { value: new lt(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new $e() }, alphaTest: { value: 0 }, uvTransform: { value: new $e() } }, sprite: { diffuse: { value: new lt(16777215) }, opacity: { value: 1 }, center: { value: new Be(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new $e() }, alphaMap: { value: null }, alphaMapTransform: { value: new $e() }, alphaTest: { value: 0 } } }, vn = { basic: { uniforms: Gt([_e.common, _e.specularmap, _e.envmap, _e.aomap, _e.lightmap, _e.fog]), vertexShader: Je.meshbasic_vert, fragmentShader: Je.meshbasic_frag }, lambert: { uniforms: Gt([_e.common, _e.specularmap, _e.envmap, _e.aomap, _e.lightmap, _e.emissivemap, _e.bumpmap, _e.normalmap, _e.displacementmap, _e.fog, _e.lights, { emissive: { value: new lt(0) }, envMapIntensity: { value: 1 } }]), vertexShader: Je.meshlambert_vert, fragmentShader: Je.meshlambert_frag }, phong: { uniforms: Gt([_e.common, _e.specularmap, _e.envmap, _e.aomap, _e.lightmap, _e.emissivemap, _e.bumpmap, _e.normalmap, _e.displacementmap, _e.fog, _e.lights, { emissive: { value: new lt(0) }, specular: { value: new lt(1118481) }, shininess: { value: 30 }, envMapIntensity: { value: 1 } }]), vertexShader: Je.meshphong_vert, fragmentShader: Je.meshphong_frag }, standard: { uniforms: Gt([_e.common, _e.envmap, _e.aomap, _e.lightmap, _e.emissivemap, _e.bumpmap, _e.normalmap, _e.displacementmap, _e.roughnessmap, _e.metalnessmap, _e.fog, _e.lights, { emissive: { value: new lt(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: Je.meshphysical_vert, fragmentShader: Je.meshphysical_frag }, toon: { uniforms: Gt([_e.common, _e.aomap, _e.lightmap, _e.emissivemap, _e.bumpmap, _e.normalmap, _e.displacementmap, _e.gradientmap, _e.fog, _e.lights, { emissive: { value: new lt(0) } }]), vertexShader: Je.meshtoon_vert, fragmentShader: Je.meshtoon_frag }, matcap: { uniforms: Gt([_e.common, _e.bumpmap, _e.normalmap, _e.displacementmap, _e.fog, { matcap: { value: null } }]), vertexShader: Je.meshmatcap_vert, fragmentShader: Je.meshmatcap_frag }, points: { uniforms: Gt([_e.points, _e.fog]), vertexShader: Je.points_vert, fragmentShader: Je.points_frag }, dashed: { uniforms: Gt([_e.common, _e.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: Je.linedashed_vert, fragmentShader: Je.linedashed_frag }, depth: { uniforms: Gt([_e.common, _e.displacementmap]), vertexShader: Je.depth_vert, fragmentShader: Je.depth_frag }, normal: { uniforms: Gt([_e.common, _e.bumpmap, _e.normalmap, _e.displacementmap, { opacity: { value: 1 } }]), vertexShader: Je.meshnormal_vert, fragmentShader: Je.meshnormal_frag }, sprite: { uniforms: Gt([_e.sprite, _e.fog]), vertexShader: Je.sprite_vert, fragmentShader: Je.sprite_frag }, background: { uniforms: { uvTransform: { value: new $e() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: Je.background_vert, fragmentShader: Je.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new $e() } }, vertexShader: Je.backgroundCube_vert, fragmentShader: Je.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: Je.cube_vert, fragmentShader: Je.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: Je.equirect_vert, fragmentShader: Je.equirect_frag }, distance: { uniforms: Gt([_e.common, _e.displacementmap, { referencePosition: { value: new G() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: Je.distance_vert, fragmentShader: Je.distance_frag }, shadow: { uniforms: Gt([_e.lights, _e.fog, { color: { value: new lt(0) }, opacity: { value: 1 } }]), vertexShader: Je.shadow_vert, fragmentShader: Je.shadow_frag } };
vn.physical = { uniforms: Gt([vn.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new $e() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new $e() }, clearcoatNormalScale: { value: new Be(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new $e() }, dispersion: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new $e() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new $e() }, sheen: { value: 0 }, sheenColor: { value: new lt(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new $e() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new $e() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new $e() }, transmissionSamplerSize: { value: new Be() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new $e() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new lt(0) }, specularColor: { value: new lt(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new $e() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new $e() }, anisotropyVector: { value: new Be() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new $e() } }]), vertexShader: Je.meshphysical_vert, fragmentShader: Je.meshphysical_frag };
const wr = { r: 0, b: 0, g: 0 }, up = new Rt(), mc = new $e();
mc.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function hp(n, e, t, i, r, o) {
  const s = new lt(0);
  let a = r === !0 ? 0 : 1, c, l, d = null, h = 0, u = null;
  function p(R) {
    let C = R.isScene === !0 ? R.background : null;
    if (C && C.isTexture) {
      const x = R.backgroundBlurriness > 0;
      C = e.get(C, x);
    }
    return C;
  }
  function _(R) {
    let C = !1;
    const x = p(R);
    x === null ? m(s, a) : x && x.isColor && (m(x, 1), C = !0);
    const S = n.xr.getEnvironmentBlendMode();
    S === "additive" ? t.buffers.color.setClear(0, 0, 0, 1, o) : S === "alpha-blend" && t.buffers.color.setClear(0, 0, 0, 0, o), (n.autoClear || C) && (t.buffers.depth.setTest(!0), t.buffers.depth.setMask(!0), t.buffers.color.setMask(!0), n.clear(n.autoClearColor, n.autoClearDepth, n.autoClearStencil));
  }
  function M(R, C) {
    const x = p(C);
    x && (x.isCubeTexture || x.mapping === Zr) ? (l === void 0 && (l = new fn(new ir(1, 1, 1), new nn({ name: "BackgroundCubeMaterial", uniforms: Bi(vn.backgroundCube.uniforms), vertexShader: vn.backgroundCube.vertexShader, fragmentShader: vn.backgroundCube.fragmentShader, side: qt, depthTest: !1, depthWrite: !1, fog: !1, allowOverride: !1 })), l.geometry.deleteAttribute("normal"), l.geometry.deleteAttribute("uv"), l.onBeforeRender = function(S, b, w) {
      this.matrixWorld.copyPosition(w.matrixWorld);
    }, Object.defineProperty(l.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), i.update(l)), l.material.uniforms.envMap.value = x, l.material.uniforms.backgroundBlurriness.value = C.backgroundBlurriness, l.material.uniforms.backgroundIntensity.value = C.backgroundIntensity, l.material.uniforms.backgroundRotation.value.setFromMatrix4(up.makeRotationFromEuler(C.backgroundRotation)).transpose(), x.isCubeTexture && x.isRenderTargetTexture === !1 && l.material.uniforms.backgroundRotation.value.premultiply(mc), l.material.toneMapped = ot.getTransfer(x.colorSpace) !== mt, (d !== x || h !== x.version || u !== n.toneMapping) && (l.material.needsUpdate = !0, d = x, h = x.version, u = n.toneMapping), l.layers.enableAll(), R.unshift(l, l.geometry, l.material, 0, 0, null)) : x && x.isTexture && (c === void 0 && (c = new fn(new rr(2, 2), new nn({ name: "BackgroundMaterial", uniforms: Bi(vn.background.uniforms), vertexShader: vn.background.vertexShader, fragmentShader: vn.background.fragmentShader, side: Un, depthTest: !1, depthWrite: !1, fog: !1, allowOverride: !1 })), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function() {
      return this.uniforms.t2D.value;
    } }), i.update(c)), c.material.uniforms.t2D.value = x, c.material.uniforms.backgroundIntensity.value = C.backgroundIntensity, c.material.toneMapped = ot.getTransfer(x.colorSpace) !== mt, x.matrixAutoUpdate === !0 && x.updateMatrix(), c.material.uniforms.uvTransform.value.copy(x.matrix), (d !== x || h !== x.version || u !== n.toneMapping) && (c.material.needsUpdate = !0, d = x, h = x.version, u = n.toneMapping), c.layers.enableAll(), R.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function m(R, C) {
    R.getRGB(wr, dc(n)), t.buffers.color.setClear(wr.r, wr.g, wr.b, C, o);
  }
  function g() {
    l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0);
  }
  return { getClearColor: function() {
    return s;
  }, setClearColor: function(R, C = 1) {
    s.set(R), a = C, m(s, a);
  }, getClearAlpha: function() {
    return a;
  }, setClearAlpha: function(R) {
    a = R, m(s, a);
  }, render: _, addToRenderList: M, dispose: g };
}
function dp(n, e) {
  const t = n.getParameter(n.MAX_VERTEX_ATTRIBS), i = {}, r = u(null);
  let o = r, s = !1;
  function a(I, F, q, Y, O) {
    let W = !1;
    const k = h(I, Y, q, F);
    o !== k && (o = k, l(o.object)), W = p(I, Y, q, O), W && _(I, Y, q, O), O !== null && e.update(O, n.ELEMENT_ARRAY_BUFFER), (W || s) && (s = !1, x(I, F, q, Y), O !== null && n.bindBuffer(n.ELEMENT_ARRAY_BUFFER, e.get(O).buffer));
  }
  function c() {
    return n.createVertexArray();
  }
  function l(I) {
    return n.bindVertexArray(I);
  }
  function d(I) {
    return n.deleteVertexArray(I);
  }
  function h(I, F, q, Y) {
    const O = Y.wireframe === !0;
    let W = i[F.id];
    W === void 0 && (W = {}, i[F.id] = W);
    const k = I.isInstancedMesh === !0 ? I.id : 0;
    let D = W[k];
    D === void 0 && (D = {}, W[k] = D);
    let ne = D[q.id];
    ne === void 0 && (ne = {}, D[q.id] = ne);
    let ie = ne[O];
    return ie === void 0 && (ie = u(c()), ne[O] = ie), ie;
  }
  function u(I) {
    const F = [], q = [], Y = [];
    for (let O = 0; O < t; O++)
      F[O] = 0, q[O] = 0, Y[O] = 0;
    return { geometry: null, program: null, wireframe: !1, newAttributes: F, enabledAttributes: q, attributeDivisors: Y, object: I, attributes: {}, index: null };
  }
  function p(I, F, q, Y) {
    const O = o.attributes, W = F.attributes;
    let k = 0;
    const D = q.getAttributes();
    for (const ne in D)
      if (D[ne].location >= 0) {
        const ae = O[ne];
        let se = W[ne];
        if (se === void 0 && (ne === "instanceMatrix" && I.instanceMatrix && (se = I.instanceMatrix), ne === "instanceColor" && I.instanceColor && (se = I.instanceColor)), ae === void 0 || ae.attribute !== se || se && ae.data !== se.data) return !0;
        k++;
      }
    return o.attributesNum !== k || o.index !== Y;
  }
  function _(I, F, q, Y) {
    const O = {}, W = F.attributes;
    let k = 0;
    const D = q.getAttributes();
    for (const ne in D)
      if (D[ne].location >= 0) {
        let ae = W[ne];
        ae === void 0 && (ne === "instanceMatrix" && I.instanceMatrix && (ae = I.instanceMatrix), ne === "instanceColor" && I.instanceColor && (ae = I.instanceColor));
        const se = {};
        se.attribute = ae, ae && ae.data && (se.data = ae.data), O[ne] = se, k++;
      }
    o.attributes = O, o.attributesNum = k, o.index = Y;
  }
  function M() {
    const I = o.newAttributes;
    for (let F = 0, q = I.length; F < q; F++)
      I[F] = 0;
  }
  function m(I) {
    g(I, 0);
  }
  function g(I, F) {
    const q = o.newAttributes, Y = o.enabledAttributes, O = o.attributeDivisors;
    q[I] = 1, Y[I] === 0 && (n.enableVertexAttribArray(I), Y[I] = 1), O[I] !== F && (n.vertexAttribDivisor(I, F), O[I] = F);
  }
  function R() {
    const I = o.newAttributes, F = o.enabledAttributes;
    for (let q = 0, Y = F.length; q < Y; q++)
      F[q] !== I[q] && (n.disableVertexAttribArray(q), F[q] = 0);
  }
  function C(I, F, q, Y, O, W, k) {
    k === !0 ? n.vertexAttribIPointer(I, F, q, O, W) : n.vertexAttribPointer(I, F, q, Y, O, W);
  }
  function x(I, F, q, Y) {
    M();
    const O = Y.attributes, W = q.getAttributes(), k = F.defaultAttributeValues;
    for (const D in W) {
      const ne = W[D];
      if (ne.location >= 0) {
        let ie = O[D];
        if (ie === void 0 && (D === "instanceMatrix" && I.instanceMatrix && (ie = I.instanceMatrix), D === "instanceColor" && I.instanceColor && (ie = I.instanceColor)), ie !== void 0) {
          const ae = ie.normalized, se = ie.itemSize, ze = e.get(ie);
          if (ze === void 0) continue;
          const Ie = ze.buffer, Ne = ze.type, Z = ze.bytesPerElement, ce = Ne === n.INT || Ne === n.UNSIGNED_INT || ie.gpuType === Ys;
          if (ie.isInterleavedBufferAttribute) {
            const j = ie.data, ye = j.stride, me = ie.offset;
            if (j.isInstancedInterleavedBuffer) {
              for (let P = 0; P < ne.locationSize; P++)
                g(ne.location + P, j.meshPerAttribute);
              I.isInstancedMesh !== !0 && Y._maxInstanceCount === void 0 && (Y._maxInstanceCount = j.meshPerAttribute * j.count);
            } else
              for (let P = 0; P < ne.locationSize; P++)
                m(ne.location + P);
            n.bindBuffer(n.ARRAY_BUFFER, Ie);
            for (let P = 0; P < ne.locationSize; P++)
              C(ne.location + P, se / ne.locationSize, Ne, ae, ye * Z, (me + se / ne.locationSize * P) * Z, ce);
          } else {
            if (ie.isInstancedBufferAttribute) {
              for (let j = 0; j < ne.locationSize; j++)
                g(ne.location + j, ie.meshPerAttribute);
              I.isInstancedMesh !== !0 && Y._maxInstanceCount === void 0 && (Y._maxInstanceCount = ie.meshPerAttribute * ie.count);
            } else
              for (let j = 0; j < ne.locationSize; j++)
                m(ne.location + j);
            n.bindBuffer(n.ARRAY_BUFFER, Ie);
            for (let j = 0; j < ne.locationSize; j++)
              C(ne.location + j, se / ne.locationSize, Ne, ae, se * Z, se / ne.locationSize * j * Z, ce);
          }
        } else if (k !== void 0) {
          const ae = k[D];
          if (ae !== void 0)
            switch (ae.length) {
              case 2:
                n.vertexAttrib2fv(ne.location, ae);
                break;
              case 3:
                n.vertexAttrib3fv(ne.location, ae);
                break;
              case 4:
                n.vertexAttrib4fv(ne.location, ae);
                break;
              default:
                n.vertexAttrib1fv(ne.location, ae);
            }
        }
      }
    }
    R();
  }
  function S() {
    T();
    for (const I in i) {
      const F = i[I];
      for (const q in F) {
        const Y = F[q];
        for (const O in Y) {
          const W = Y[O];
          for (const k in W)
            d(W[k].object), delete W[k];
          delete Y[O];
        }
      }
      delete i[I];
    }
  }
  function b(I) {
    if (i[I.id] === void 0) return;
    const F = i[I.id];
    for (const q in F) {
      const Y = F[q];
      for (const O in Y) {
        const W = Y[O];
        for (const k in W)
          d(W[k].object), delete W[k];
        delete Y[O];
      }
    }
    delete i[I.id];
  }
  function w(I) {
    for (const F in i) {
      const q = i[F];
      for (const Y in q) {
        const O = q[Y];
        if (O[I.id] === void 0) continue;
        const W = O[I.id];
        for (const k in W)
          d(W[k].object), delete W[k];
        delete O[I.id];
      }
    }
  }
  function v(I) {
    for (const F in i) {
      const q = i[F], Y = I.isInstancedMesh === !0 ? I.id : 0, O = q[Y];
      if (O !== void 0) {
        for (const W in O) {
          const k = O[W];
          for (const D in k)
            d(k[D].object), delete k[D];
          delete O[W];
        }
        delete q[Y], Object.keys(q).length === 0 && delete i[F];
      }
    }
  }
  function T() {
    B(), s = !0, o !== r && (o = r, l(o.object));
  }
  function B() {
    r.geometry = null, r.program = null, r.wireframe = !1;
  }
  return { setup: a, reset: T, resetDefaultState: B, dispose: S, releaseStatesOfGeometry: b, releaseStatesOfObject: v, releaseStatesOfProgram: w, initAttributes: M, enableAttribute: m, disableUnusedAttributes: R };
}
function fp(n, e, t) {
  let i;
  function r(c) {
    i = c;
  }
  function o(c, l) {
    n.drawArrays(i, c, l), t.update(l, i, 1);
  }
  function s(c, l, d) {
    d !== 0 && (n.drawArraysInstanced(i, c, l, d), t.update(l, i, d));
  }
  function a(c, l, d) {
    if (d === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i, c, 0, l, 0, d);
    let u = 0;
    for (let p = 0; p < d; p++)
      u += l[p];
    t.update(u, i, 1);
  }
  this.setMode = r, this.render = o, this.renderInstances = s, this.renderMultiDraw = a;
}
function pp(n, e, t, i) {
  let r;
  function o() {
    if (r !== void 0) return r;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      const w = e.get("EXT_texture_filter_anisotropic");
      r = n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      r = 0;
    return r;
  }
  function s(w) {
    return !(w !== hn && i.convert(w) !== n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(w) {
    const v = w === Bn && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(w !== en && i.convert(w) !== n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE) && w !== _n && !v);
  }
  function c(w) {
    if (w === "highp") {
      if (n.getShaderPrecisionFormat(n.VERTEX_SHADER, n.HIGH_FLOAT).precision > 0 && n.getShaderPrecisionFormat(n.FRAGMENT_SHADER, n.HIGH_FLOAT).precision > 0)
        return "highp";
      w = "mediump";
    }
    return w === "mediump" && n.getShaderPrecisionFormat(n.VERTEX_SHADER, n.MEDIUM_FLOAT).precision > 0 && n.getShaderPrecisionFormat(n.FRAGMENT_SHADER, n.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let l = t.precision !== void 0 ? t.precision : "highp";
  const d = c(l);
  d !== l && (Ge("WebGLRenderer:", l, "not supported, using", d, "instead."), l = d);
  const h = t.logarithmicDepthBuffer === !0, u = t.reversedDepthBuffer === !0 && e.has("EXT_clip_control");
  t.reversedDepthBuffer === !0 && u === !1 && Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");
  const p = n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS), _ = n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS), M = n.getParameter(n.MAX_TEXTURE_SIZE), m = n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE), g = n.getParameter(n.MAX_VERTEX_ATTRIBS), R = n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS), C = n.getParameter(n.MAX_VARYING_VECTORS), x = n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS), S = n.getParameter(n.MAX_SAMPLES), b = n.getParameter(n.SAMPLES);
  return { isWebGL2: !0, getMaxAnisotropy: o, getMaxPrecision: c, textureFormatReadable: s, textureTypeReadable: a, precision: l, logarithmicDepthBuffer: h, reversedDepthBuffer: u, maxTextures: p, maxVertexTextures: _, maxTextureSize: M, maxCubemapSize: m, maxAttributes: g, maxVertexUniforms: R, maxVaryings: C, maxFragmentUniforms: x, maxSamples: S, samples: b };
}
function mp(n) {
  const e = this;
  let t = null, i = 0, r = !1, o = !1;
  const s = new ri(), a = new $e(), c = { value: null, needsUpdate: !1 };
  this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(h, u) {
    const p = h.length !== 0 || u || i !== 0 || r;
    return r = u, i = h.length, p;
  }, this.beginShadows = function() {
    o = !0, d(null);
  }, this.endShadows = function() {
    o = !1;
  }, this.setGlobalState = function(h, u) {
    t = d(h, u, 0);
  }, this.setState = function(h, u, p) {
    const _ = h.clippingPlanes, M = h.clipIntersection, m = h.clipShadows, g = n.get(h);
    if (!r || _ === null || _.length === 0 || o && !m)
      o ? d(null) : l();
    else {
      const R = o ? 0 : i, C = R * 4;
      let x = g.clippingState || null;
      c.value = x, x = d(_, u, C, p);
      for (let S = 0; S !== C; ++S)
        x[S] = t[S];
      g.clippingState = x, this.numIntersection = M ? this.numPlanes : 0, this.numPlanes += R;
    }
  };
  function l() {
    c.value !== t && (c.value = t, c.needsUpdate = i > 0), e.numPlanes = i, e.numIntersection = 0;
  }
  function d(h, u, p, _) {
    const M = h !== null ? h.length : 0;
    let m = null;
    if (M !== 0) {
      if (m = c.value, _ !== !0 || m === null) {
        const g = p + M * 4, R = u.matrixWorldInverse;
        a.getNormalMatrix(R), (m === null || m.length < g) && (m = new Float32Array(g));
        for (let C = 0, x = p; C !== M; ++C, x += 4)
          s.copy(h[C]).applyMatrix4(R, a), s.normal.toArray(m, x), m[x + 3] = s.constant;
      }
      c.value = m, c.needsUpdate = !0;
    }
    return e.numPlanes = M, e.numIntersection = 0, m;
  }
}
const Qn = 4, za = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], si = 20, gp = 256, Xi = new Qr(), Va = new lt();
let Lo = null, Fo = 0, Io = 0, No = !1;
const vp = new G();
class Ga {
  constructor(e) {
    this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._sizeLods = [], this._sigmas = [], this._lodMeshes = [], this._backgroundBox = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._blurMaterial = null, this._ggxMaterial = null;
  }
  fromScene(e, t = 0, i = 0.1, r = 100, o = {}) {
    const { size: s = 256, position: a = vp } = o;
    Lo = this._renderer.getRenderTarget(), Fo = this._renderer.getActiveCubeFace(), Io = this._renderer.getActiveMipmapLevel(), No = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(s);
    const c = this._allocateTargets();
    return c.depthBuffer = !0, this._sceneToCubeUV(e, i, r, c, a), t > 0 && this._blur(c, 0, 0, t), this._applyPMREM(c), this._cleanup(c), c;
  }
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Wa(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = ka(), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._backgroundBox !== null && (this._backgroundBox.geometry.dispose(), this._backgroundBox.material.dispose());
  }
  _setSize(e) {
    this._lodMax = Math.floor(Math.log2(e)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let e = 0; e < this._lodMeshes.length; e++)
      this._lodMeshes[e].geometry.dispose();
  }
  _cleanup(e) {
    this._renderer.setRenderTarget(Lo, Fo, Io), this._renderer.xr.enabled = No, e.scissorTest = !1, Ri(e, 0, 0, e.width, e.height);
  }
  _fromTexture(e, t) {
    e.mapping === ui || e.mapping === Ni ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4), Lo = this._renderer.getRenderTarget(), Fo = this._renderer.getActiveCubeFace(), Io = this._renderer.getActiveMipmapLevel(), No = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
    const i = t || this._allocateTargets();
    return this._textureToCubeUV(e, i), this._applyPMREM(i), this._cleanup(i), i;
  }
  _allocateTargets() {
    const e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, i = { magFilter: Vt, minFilter: Vt, generateMipmaps: !1, type: Bn, format: hn, colorSpace: Wr, depthBuffer: !1 }, r = Ha(e, t, i);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Ha(e, t, i);
      const { _lodMax: o } = this;
      ({ lodMeshes: this._lodMeshes, sizeLods: this._sizeLods, sigmas: this._sigmas } = _p(o)), this._blurMaterial = xp(o, e, t), this._ggxMaterial = Ep(o, e, t);
    }
    return r;
  }
  _compileMaterial(e) {
    const t = new fn(new An(), e);
    this._renderer.compile(t, Xi);
  }
  _sceneToCubeUV(e, t, i, r, o) {
    const c = new cn(90, 1, t, i), l = [1, -1, 1, 1, 1, 1], d = [1, 1, 1, -1, -1, -1], h = this._renderer, u = h.autoClear, p = h.toneMapping;
    h.getClearColor(Va), h.toneMapping = xn, h.autoClear = !1, h.state.buffers.depth.getReversed() && (h.setRenderTarget(r), h.clearDepth(), h.setRenderTarget(null)), this._backgroundBox === null && (this._backgroundBox = new fn(new ir(), new sc({ name: "PMREM.Background", side: qt, depthWrite: !1, depthTest: !1 })));
    const M = this._backgroundBox, m = M.material;
    let g = !1;
    const R = e.background;
    R ? R.isColor && (m.color.copy(R), e.background = null, g = !0) : (m.color.copy(Va), g = !0);
    for (let C = 0; C < 6; C++) {
      const x = C % 3;
      x === 0 ? (c.up.set(0, l[C], 0), c.position.set(o.x, o.y, o.z), c.lookAt(o.x + d[C], o.y, o.z)) : x === 1 ? (c.up.set(0, 0, l[C]), c.position.set(o.x, o.y, o.z), c.lookAt(o.x, o.y + d[C], o.z)) : (c.up.set(0, l[C], 0), c.position.set(o.x, o.y, o.z), c.lookAt(o.x, o.y, o.z + d[C]));
      const S = this._cubeSize;
      Ri(r, x * S, C > 2 ? S : 0, S, S), h.setRenderTarget(r), g && h.render(M, c), h.render(e, c);
    }
    h.toneMapping = p, h.autoClear = u, e.background = R;
  }
  _textureToCubeUV(e, t) {
    const i = this._renderer, r = e.mapping === ui || e.mapping === Ni;
    r ? (this._cubemapMaterial === null && (this._cubemapMaterial = Wa()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = ka());
    const o = r ? this._cubemapMaterial : this._equirectMaterial, s = this._lodMeshes[0];
    s.material = o;
    const a = o.uniforms;
    a.envMap.value = e;
    const c = this._cubeSize;
    Ri(t, 0, 0, 3 * c, 2 * c), i.setRenderTarget(t), i.render(s, Xi);
  }
  _applyPMREM(e) {
    const t = this._renderer, i = t.autoClear;
    t.autoClear = !1;
    const r = this._lodMeshes.length;
    for (let o = 1; o < r; o++)
      this._applyGGXFilter(e, o - 1, o);
    t.autoClear = i;
  }
  _applyGGXFilter(e, t, i) {
    const r = this._renderer, o = this._pingPongRenderTarget, s = this._ggxMaterial, a = this._lodMeshes[i];
    a.material = s;
    const c = s.uniforms, l = i / (this._lodMeshes.length - 1), d = t / (this._lodMeshes.length - 1), h = Math.sqrt(l * l - d * d), u = 0 + l * 1.25, p = h * u, { _lodMax: _ } = this, M = this._sizeLods[i], m = 3 * M * (i > _ - Qn ? i - _ + Qn : 0), g = 4 * (this._cubeSize - M);
    c.envMap.value = e.texture, c.roughness.value = p, c.mipInt.value = _ - t, Ri(o, m, g, 3 * M, 2 * M), r.setRenderTarget(o), r.render(a, Xi), c.envMap.value = o.texture, c.roughness.value = 0, c.mipInt.value = _ - i, Ri(e, m, g, 3 * M, 2 * M), r.setRenderTarget(e), r.render(a, Xi);
  }
  _blur(e, t, i, r, o) {
    const s = this._pingPongRenderTarget;
    this._halfBlur(e, s, t, i, r, "latitudinal", o), this._halfBlur(s, e, i, i, r, "longitudinal", o);
  }
  _halfBlur(e, t, i, r, o, s, a) {
    const c = this._renderer, l = this._blurMaterial;
    s !== "latitudinal" && s !== "longitudinal" && at("blur direction must be either latitudinal or longitudinal!");
    const d = 3, h = this._lodMeshes[r];
    h.material = l;
    const u = l.uniforms, p = this._sizeLods[i] - 1, _ = isFinite(o) ? Math.PI / (2 * p) : 2 * Math.PI / (2 * si - 1), M = o / _, m = isFinite(o) ? 1 + Math.floor(d * M) : si;
    m > si && Ge(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${si}`);
    const g = [];
    let R = 0;
    for (let w = 0; w < si; ++w) {
      const v = w / M, T = Math.exp(-v * v / 2);
      g.push(T), w === 0 ? R += T : w < m && (R += 2 * T);
    }
    for (let w = 0; w < g.length; w++)
      g[w] = g[w] / R;
    u.envMap.value = e.texture, u.samples.value = m, u.weights.value = g, u.latitudinal.value = s === "latitudinal", a && (u.poleAxis.value = a);
    const { _lodMax: C } = this;
    u.dTheta.value = _, u.mipInt.value = C - i;
    const x = this._sizeLods[r], S = 3 * x * (r > C - Qn ? r - C + Qn : 0), b = 4 * (this._cubeSize - x);
    Ri(t, S, b, 3 * x, 2 * x), c.setRenderTarget(t), c.render(h, Xi);
  }
}
function _p(n) {
  const e = [], t = [], i = [];
  let r = n;
  const o = n - Qn + 1 + za.length;
  for (let s = 0; s < o; s++) {
    const a = Math.pow(2, r);
    e.push(a);
    let c = 1 / a;
    s > n - Qn ? c = za[s - n + Qn - 1] : s === 0 && (c = 0), t.push(c);
    const l = 1 / (a - 2), d = -l, h = 1 + l, u = [d, d, h, d, h, h, d, d, h, h, d, h], p = 6, _ = 6, M = 3, m = 2, g = 1, R = new Float32Array(M * _ * p), C = new Float32Array(m * _ * p), x = new Float32Array(g * _ * p);
    for (let b = 0; b < p; b++) {
      const w = b % 3 * 2 / 3 - 1, v = b > 2 ? 0 : -1, T = [w, v, 0, w + 2 / 3, v, 0, w + 2 / 3, v + 1, 0, w, v, 0, w + 2 / 3, v + 1, 0, w, v + 1, 0];
      R.set(T, M * _ * b), C.set(u, m * _ * b);
      const B = [b, b, b, b, b, b];
      x.set(B, g * _ * b);
    }
    const S = new An();
    S.setAttribute("position", new Mn(R, M)), S.setAttribute("uv", new Mn(C, m)), S.setAttribute("faceIndex", new Mn(x, g)), i.push(new fn(S, null)), r > Qn && r--;
  }
  return { lodMeshes: i, sizeLods: e, sigmas: t };
}
function Ha(n, e, t) {
  const i = new Sn(n, e, t);
  return i.texture.mapping = Zr, i.texture.name = "PMREM.cubeUv", i.scissorTest = !0, i;
}
function Ri(n, e, t, i, r) {
  n.viewport.set(e, t, i, r), n.scissor.set(e, t, i, r);
}
function Ep(n, e, t) {
  return new nn({ name: "PMREMGGXConvolution", defines: { GGX_SAMPLES: gp, CUBEUV_TEXEL_WIDTH: 1 / e, CUBEUV_TEXEL_HEIGHT: 1 / t, CUBEUV_MAX_MIP: `${n}.0` }, uniforms: { envMap: { value: null }, roughness: { value: 0 }, mipInt: { value: 0 } }, vertexShader: jr(), fragmentShader: `

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`, blending: In, depthTest: !1, depthWrite: !1 });
}
function xp(n, e, t) {
  const i = new Float32Array(si), r = new G(0, 1, 0);
  return new nn({ name: "SphericalGaussianBlur", defines: { n: si, CUBEUV_TEXEL_WIDTH: 1 / e, CUBEUV_TEXEL_HEIGHT: 1 / t, CUBEUV_MAX_MIP: `${n}.0` }, uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: i }, latitudinal: { value: !1 }, dTheta: { value: 0 }, mipInt: { value: 0 }, poleAxis: { value: r } }, vertexShader: jr(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`, blending: In, depthTest: !1, depthWrite: !1 });
}
function ka() {
  return new nn({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: jr(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`, blending: In, depthTest: !1, depthWrite: !1 });
}
function Wa() {
  return new nn({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: jr(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`, blending: In, depthTest: !1, depthWrite: !1 });
}
function jr() {
  return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
}
class gc extends Sn {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = !0;
    const i = { width: e, height: e, depth: 1 }, r = [i, i, i, i, i, i];
    this.texture = new lc(r), this._setTextureOptions(t), this.texture.isRenderTargetTexture = !0;
  }
  fromEquirectangularTexture(e, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
    const i = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, r = new ir(5, 5, 5), o = new nn({ name: "CubemapFromEquirect", uniforms: Bi(i.uniforms), vertexShader: i.vertexShader, fragmentShader: i.fragmentShader, side: qt, blending: In });
    o.uniforms.tEquirect.value = t;
    const s = new fn(r, o), a = t.minFilter;
    return t.minFilter === ai && (t.minFilter = Vt), new Ah(1, 10, this).update(e, s), t.minFilter = a, s.geometry.dispose(), s.material.dispose(), this;
  }
  clear(e, t = !0, i = !0, r = !0) {
    const o = e.getRenderTarget();
    for (let s = 0; s < 6; s++)
      e.setRenderTarget(this, s), e.clear(t, i, r);
    e.setRenderTarget(o);
  }
}
function Sp(n) {
  let e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), i = null;
  function r(u, p = !1) {
    return u == null ? null : p ? s(u) : o(u);
  }
  function o(u) {
    if (u && u.isTexture) {
      const p = u.mapping;
      if (p === to || p === no)
        if (e.has(u)) {
          const _ = e.get(u).texture;
          return a(_, u.mapping);
        } else {
          const _ = u.image;
          if (_ && _.height > 0) {
            const M = new gc(_.height);
            return M.fromEquirectangularTexture(n, u), e.set(u, M), u.addEventListener("dispose", l), a(M.texture, u.mapping);
          } else
            return null;
        }
    }
    return u;
  }
  function s(u) {
    if (u && u.isTexture) {
      const p = u.mapping, _ = p === to || p === no, M = p === ui || p === Ni;
      if (_ || M) {
        let m = t.get(u);
        const g = m !== void 0 ? m.texture.pmremVersion : 0;
        if (u.isRenderTargetTexture && u.pmremVersion !== g)
          return i === null && (i = new Ga(n)), m = _ ? i.fromEquirectangular(u, m) : i.fromCubemap(u, m), m.texture.pmremVersion = u.pmremVersion, t.set(u, m), m.texture;
        if (m !== void 0)
          return m.texture;
        {
          const R = u.image;
          return _ && R && R.height > 0 || M && R && c(R) ? (i === null && (i = new Ga(n)), m = _ ? i.fromEquirectangular(u) : i.fromCubemap(u), m.texture.pmremVersion = u.pmremVersion, t.set(u, m), u.addEventListener("dispose", d), m.texture) : null;
        }
      }
    }
    return u;
  }
  function a(u, p) {
    return p === to ? u.mapping = ui : p === no && (u.mapping = Ni), u;
  }
  function c(u) {
    let p = 0;
    const _ = 6;
    for (let M = 0; M < _; M++)
      u[M] !== void 0 && p++;
    return p === _;
  }
  function l(u) {
    const p = u.target;
    p.removeEventListener("dispose", l);
    const _ = e.get(p);
    _ !== void 0 && (e.delete(p), _.dispose());
  }
  function d(u) {
    const p = u.target;
    p.removeEventListener("dispose", d);
    const _ = t.get(p);
    _ !== void 0 && (t.delete(p), _.dispose());
  }
  function h() {
    e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), i !== null && (i.dispose(), i = null);
  }
  return { get: r, dispose: h };
}
function Mp(n) {
  const e = {};
  function t(i) {
    if (e[i] !== void 0)
      return e[i];
    const r = n.getExtension(i);
    return e[i] = r, r;
  }
  return { has: function(i) {
    return t(i) !== null;
  }, init: function() {
    t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
  }, get: function(i) {
    const r = t(i);
    return r === null && Li("WebGLRenderer: " + i + " extension not supported."), r;
  } };
}
function yp(n, e, t, i) {
  const r = {}, o = /* @__PURE__ */ new WeakMap();
  function s(h) {
    const u = h.target;
    u.index !== null && e.remove(u.index);
    for (const _ in u.attributes)
      e.remove(u.attributes[_]);
    u.removeEventListener("dispose", s), delete r[u.id];
    const p = o.get(u);
    p && (e.remove(p), o.delete(u)), i.releaseStatesOfGeometry(u), u.isInstancedBufferGeometry === !0 && delete u._maxInstanceCount, t.memory.geometries--;
  }
  function a(h, u) {
    return r[u.id] === !0 || (u.addEventListener("dispose", s), r[u.id] = !0, t.memory.geometries++), u;
  }
  function c(h) {
    const u = h.attributes;
    for (const p in u)
      e.update(u[p], n.ARRAY_BUFFER);
  }
  function l(h) {
    const u = [], p = h.index, _ = h.attributes.position;
    let M = 0;
    if (_ === void 0)
      return;
    if (p !== null) {
      const R = p.array;
      M = p.version;
      for (let C = 0, x = R.length; C < x; C += 3) {
        const S = R[C + 0], b = R[C + 1], w = R[C + 2];
        u.push(S, b, b, w, w, S);
      }
    } else {
      const R = _.array;
      M = _.version;
      for (let C = 0, x = R.length / 3 - 1; C < x; C += 3) {
        const S = C + 0, b = C + 1, w = C + 2;
        u.push(S, b, b, w, w, S);
      }
    }
    const m = new (_.count >= 65535 ? oc : rc)(u, 1);
    m.version = M;
    const g = o.get(h);
    g && e.remove(g), o.set(h, m);
  }
  function d(h) {
    const u = o.get(h);
    if (u) {
      const p = h.index;
      p !== null && u.version < p.version && l(h);
    } else
      l(h);
    return o.get(h);
  }
  return { get: a, update: c, getWireframeAttribute: d };
}
function Ap(n, e, t) {
  let i;
  function r(h) {
    i = h;
  }
  let o, s;
  function a(h) {
    o = h.type, s = h.bytesPerElement;
  }
  function c(h, u) {
    n.drawElements(i, u, o, h * s), t.update(u, i, 1);
  }
  function l(h, u, p) {
    p !== 0 && (n.drawElementsInstanced(i, u, o, h * s, p), t.update(u, i, p));
  }
  function d(h, u, p) {
    if (p === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i, u, 0, o, h, 0, p);
    let M = 0;
    for (let m = 0; m < p; m++)
      M += u[m];
    t.update(M, i, 1);
  }
  this.setMode = r, this.setIndex = a, this.render = c, this.renderInstances = l, this.renderMultiDraw = d;
}
function bp(n) {
  const e = { geometries: 0, textures: 0 }, t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function i(o, s, a) {
    switch (t.calls++, s) {
      case n.TRIANGLES:
        t.triangles += a * (o / 3);
        break;
      case n.LINES:
        t.lines += a * (o / 2);
        break;
      case n.LINE_STRIP:
        t.lines += a * (o - 1);
        break;
      case n.LINE_LOOP:
        t.lines += a * o;
        break;
      case n.POINTS:
        t.points += a * o;
        break;
      default:
        at("WebGLInfo: Unknown draw mode:", s);
        break;
    }
  }
  function r() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return { memory: e, render: t, programs: null, autoReset: !0, reset: r, update: i };
}
function Tp(n, e, t) {
  const i = /* @__PURE__ */ new WeakMap(), r = new Ct();
  function o(s, a, c) {
    const l = s.morphTargetInfluences, d = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, h = d !== void 0 ? d.length : 0;
    let u = i.get(a);
    if (u === void 0 || u.count !== h) {
      let p = function() {
        v.dispose(), i.delete(a), a.removeEventListener("dispose", p);
      };
      u !== void 0 && u.texture.dispose();
      const _ = a.morphAttributes.position !== void 0, M = a.morphAttributes.normal !== void 0, m = a.morphAttributes.color !== void 0, g = a.morphAttributes.position || [], R = a.morphAttributes.normal || [], C = a.morphAttributes.color || [];
      let x = 0;
      _ === !0 && (x = 1), M === !0 && (x = 2), m === !0 && (x = 3);
      let S = a.attributes.position.count * x, b = 1;
      S > e.maxTextureSize && (b = Math.ceil(S / e.maxTextureSize), S = e.maxTextureSize);
      const w = new Float32Array(S * b * 4 * h), v = new Ql(w, S, b, h);
      v.type = _n, v.needsUpdate = !0;
      const T = x * 4;
      for (let B = 0; B < h; B++) {
        const I = g[B], F = R[B], q = C[B], Y = S * b * 4 * B;
        for (let O = 0; O < I.count; O++) {
          const W = O * T;
          _ === !0 && (r.fromBufferAttribute(I, O), w[Y + W + 0] = r.x, w[Y + W + 1] = r.y, w[Y + W + 2] = r.z, w[Y + W + 3] = 0), M === !0 && (r.fromBufferAttribute(F, O), w[Y + W + 4] = r.x, w[Y + W + 5] = r.y, w[Y + W + 6] = r.z, w[Y + W + 7] = 0), m === !0 && (r.fromBufferAttribute(q, O), w[Y + W + 8] = r.x, w[Y + W + 9] = r.y, w[Y + W + 10] = r.z, w[Y + W + 11] = q.itemSize === 4 ? r.w : 1);
        }
      }
      u = { count: h, texture: v, size: new Be(S, b) }, i.set(a, u), a.addEventListener("dispose", p);
    }
    if (s.isInstancedMesh === !0 && s.morphTexture !== null)
      c.getUniforms().setValue(n, "morphTexture", s.morphTexture, t);
    else {
      let p = 0;
      for (let M = 0; M < l.length; M++)
        p += l[M];
      const _ = a.morphTargetsRelative ? 1 : 1 - p;
      c.getUniforms().setValue(n, "morphTargetBaseInfluence", _), c.getUniforms().setValue(n, "morphTargetInfluences", l);
    }
    c.getUniforms().setValue(n, "morphTargetsTexture", u.texture, t), c.getUniforms().setValue(n, "morphTargetsTextureSize", u.size);
  }
  return { update: o };
}
function wp(n, e, t, i, r) {
  let o = /* @__PURE__ */ new WeakMap();
  function s(l) {
    const d = r.render.frame, h = l.geometry, u = e.get(l, h);
    if (o.get(u) !== d && (e.update(u), o.set(u, d)), l.isInstancedMesh && (l.hasEventListener("dispose", c) === !1 && l.addEventListener("dispose", c), o.get(l) !== d && (t.update(l.instanceMatrix, n.ARRAY_BUFFER), l.instanceColor !== null && t.update(l.instanceColor, n.ARRAY_BUFFER), o.set(l, d))), l.isSkinnedMesh) {
      const p = l.skeleton;
      o.get(p) !== d && (p.update(), o.set(p, d));
    }
    return u;
  }
  function a() {
    o = /* @__PURE__ */ new WeakMap();
  }
  function c(l) {
    const d = l.target;
    d.removeEventListener("dispose", c), i.releaseStatesOfObject(d), t.remove(d.instanceMatrix), d.instanceColor !== null && t.remove(d.instanceColor);
  }
  return { update: s, dispose: a };
}
const Cp = { [Ll]: "LINEAR_TONE_MAPPING", [Fl]: "REINHARD_TONE_MAPPING", [Il]: "CINEON_TONE_MAPPING", [Nl]: "ACES_FILMIC_TONE_MAPPING", [Bl]: "AGX_TONE_MAPPING", [Ol]: "NEUTRAL_TONE_MAPPING", [Ul]: "CUSTOM_TONE_MAPPING" };
function Rp(n, e, t, i, r, o) {
  const s = new Sn(e, t, { type: n, depthBuffer: r, stencilBuffer: o, samples: i ? 4 : 0, depthTexture: r ? new Ui(e, t) : void 0 }), a = new Sn(e, t, { type: Bn, depthBuffer: !1, stencilBuffer: !1 }), c = new An();
  c.setAttribute("position", new tn([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), c.setAttribute("uv", new tn([0, 2, 0, 0, 2, 0], 2));
  const l = new Sh({ uniforms: { tDiffuse: { value: null } }, vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`, fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`, depthTest: !1, depthWrite: !1 }), d = new fn(c, l), h = new Qr(-1, 1, 1, -1, 0, 1);
  let u = null, p = null, _ = !1, M, m = null, g = [], R = !1;
  this.setSize = function(C, x) {
    s.setSize(C, x), a.setSize(C, x);
    for (let S = 0; S < g.length; S++) {
      const b = g[S];
      b.setSize && b.setSize(C, x);
    }
  }, this.setEffects = function(C) {
    g = C, R = g.length > 0 && g[0].isRenderPass === !0;
    const x = s.width, S = s.height;
    for (let b = 0; b < g.length; b++) {
      const w = g[b];
      w.setSize && w.setSize(x, S);
    }
  }, this.begin = function(C, x) {
    if (_ || C.toneMapping === xn && g.length === 0) return !1;
    if (m = x, x !== null) {
      const S = x.width, b = x.height;
      (s.width !== S || s.height !== b) && this.setSize(S, b);
    }
    return R === !1 && C.setRenderTarget(s), M = C.toneMapping, C.toneMapping = xn, !0;
  }, this.hasRenderPass = function() {
    return R;
  }, this.end = function(C, x) {
    C.toneMapping = M, _ = !0;
    let S = s, b = a;
    for (let w = 0; w < g.length; w++) {
      const v = g[w];
      if (v.enabled !== !1 && (v.render(C, b, S, x), v.needsSwap !== !1)) {
        const T = S;
        S = b, b = T;
      }
    }
    if (u !== C.outputColorSpace || p !== C.toneMapping) {
      u = C.outputColorSpace, p = C.toneMapping, l.defines = {}, ot.getTransfer(u) === mt && (l.defines.SRGB_TRANSFER = "");
      const w = Cp[p];
      w && (l.defines[w] = ""), l.needsUpdate = !0;
    }
    l.uniforms.tDiffuse.value = S.texture, C.setRenderTarget(m), C.render(d, h), m = null, _ = !1;
  }, this.isCompositing = function() {
    return _;
  }, this.dispose = function() {
    s.depthTexture && s.depthTexture.dispose(), s.dispose(), a.dispose(), c.dispose(), l.dispose();
  };
}
const vc = new Ht(), Os = new Ui(1, 1), _c = new Ql(), Ec = new Uu(), xc = new lc(), qa = [], Xa = [], Ya = new Float32Array(16), Ka = new Float32Array(9), $a = new Float32Array(4);
function zi(n, e, t) {
  const i = n[0];
  if (i <= 0 || i > 0) return n;
  const r = e * t;
  let o = qa[r];
  if (o === void 0 && (o = new Float32Array(r), qa[r] = o), e !== 0) {
    i.toArray(o, 0);
    for (let s = 1, a = 0; s !== e; ++s)
      a += t, n[s].toArray(o, a);
  }
  return o;
}
function Pt(n, e) {
  if (n.length !== e.length) return !1;
  for (let t = 0, i = n.length; t < i; t++)
    if (n[t] !== e[t]) return !1;
  return !0;
}
function Dt(n, e) {
  for (let t = 0, i = e.length; t < i; t++)
    n[t] = e[t];
}
function eo(n, e) {
  let t = Xa[e];
  t === void 0 && (t = new Int32Array(e), Xa[e] = t);
  for (let i = 0; i !== e; ++i)
    t[i] = n.allocateTextureUnit();
  return t;
}
function Pp(n, e) {
  const t = this.cache;
  t[0] !== e && (n.uniform1f(this.addr, e), t[0] = e);
}
function Dp(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (n.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Pt(t, e)) return;
    n.uniform2fv(this.addr, e), Dt(t, e);
  }
}
function Lp(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (n.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0)
    (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (n.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
  else {
    if (Pt(t, e)) return;
    n.uniform3fv(this.addr, e), Dt(t, e);
  }
}
function Fp(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (n.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Pt(t, e)) return;
    n.uniform4fv(this.addr, e), Dt(t, e);
  }
}
function Ip(n, e) {
  const t = this.cache, i = e.elements;
  if (i === void 0) {
    if (Pt(t, e)) return;
    n.uniformMatrix2fv(this.addr, !1, e), Dt(t, e);
  } else {
    if (Pt(t, i)) return;
    $a.set(i), n.uniformMatrix2fv(this.addr, !1, $a), Dt(t, i);
  }
}
function Np(n, e) {
  const t = this.cache, i = e.elements;
  if (i === void 0) {
    if (Pt(t, e)) return;
    n.uniformMatrix3fv(this.addr, !1, e), Dt(t, e);
  } else {
    if (Pt(t, i)) return;
    Ka.set(i), n.uniformMatrix3fv(this.addr, !1, Ka), Dt(t, i);
  }
}
function Up(n, e) {
  const t = this.cache, i = e.elements;
  if (i === void 0) {
    if (Pt(t, e)) return;
    n.uniformMatrix4fv(this.addr, !1, e), Dt(t, e);
  } else {
    if (Pt(t, i)) return;
    Ya.set(i), n.uniformMatrix4fv(this.addr, !1, Ya), Dt(t, i);
  }
}
function Bp(n, e) {
  const t = this.cache;
  t[0] !== e && (n.uniform1i(this.addr, e), t[0] = e);
}
function Op(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (n.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Pt(t, e)) return;
    n.uniform2iv(this.addr, e), Dt(t, e);
  }
}
function zp(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (n.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (Pt(t, e)) return;
    n.uniform3iv(this.addr, e), Dt(t, e);
  }
}
function Vp(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (n.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Pt(t, e)) return;
    n.uniform4iv(this.addr, e), Dt(t, e);
  }
}
function Gp(n, e) {
  const t = this.cache;
  t[0] !== e && (n.uniform1ui(this.addr, e), t[0] = e);
}
function Hp(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (n.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Pt(t, e)) return;
    n.uniform2uiv(this.addr, e), Dt(t, e);
  }
}
function kp(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (n.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (Pt(t, e)) return;
    n.uniform3uiv(this.addr, e), Dt(t, e);
  }
}
function Wp(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (n.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Pt(t, e)) return;
    n.uniform4uiv(this.addr, e), Dt(t, e);
  }
}
function qp(n, e, t) {
  const i = this.cache, r = t.allocateTextureUnit();
  i[0] !== r && (n.uniform1i(this.addr, r), i[0] = r);
  let o;
  this.type === n.SAMPLER_2D_SHADOW ? (Os.compareFunction = t.isReversedDepthBuffer() ? ea : js, o = Os) : o = vc, t.setTexture2D(e || o, r);
}
function Xp(n, e, t) {
  const i = this.cache, r = t.allocateTextureUnit();
  i[0] !== r && (n.uniform1i(this.addr, r), i[0] = r), t.setTexture3D(e || Ec, r);
}
function Yp(n, e, t) {
  const i = this.cache, r = t.allocateTextureUnit();
  i[0] !== r && (n.uniform1i(this.addr, r), i[0] = r), t.setTextureCube(e || xc, r);
}
function Kp(n, e, t) {
  const i = this.cache, r = t.allocateTextureUnit();
  i[0] !== r && (n.uniform1i(this.addr, r), i[0] = r), t.setTexture2DArray(e || _c, r);
}
function $p(n) {
  switch (n) {
    case 5126:
      return Pp;
    case 35664:
      return Dp;
    case 35665:
      return Lp;
    case 35666:
      return Fp;
    case 35674:
      return Ip;
    case 35675:
      return Np;
    case 35676:
      return Up;
    case 5124:
    case 35670:
      return Bp;
    case 35667:
    case 35671:
      return Op;
    case 35668:
    case 35672:
      return zp;
    case 35669:
    case 35673:
      return Vp;
    case 5125:
      return Gp;
    case 36294:
      return Hp;
    case 36295:
      return kp;
    case 36296:
      return Wp;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return qp;
    case 35679:
    case 36299:
    case 36307:
      return Xp;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Yp;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Kp;
  }
}
function Zp(n, e) {
  n.uniform1fv(this.addr, e);
}
function Jp(n, e) {
  const t = zi(e, this.size, 2);
  n.uniform2fv(this.addr, t);
}
function Qp(n, e) {
  const t = zi(e, this.size, 3);
  n.uniform3fv(this.addr, t);
}
function jp(n, e) {
  const t = zi(e, this.size, 4);
  n.uniform4fv(this.addr, t);
}
function em(n, e) {
  const t = zi(e, this.size, 4);
  n.uniformMatrix2fv(this.addr, !1, t);
}
function tm(n, e) {
  const t = zi(e, this.size, 9);
  n.uniformMatrix3fv(this.addr, !1, t);
}
function nm(n, e) {
  const t = zi(e, this.size, 16);
  n.uniformMatrix4fv(this.addr, !1, t);
}
function im(n, e) {
  n.uniform1iv(this.addr, e);
}
function rm(n, e) {
  n.uniform2iv(this.addr, e);
}
function om(n, e) {
  n.uniform3iv(this.addr, e);
}
function sm(n, e) {
  n.uniform4iv(this.addr, e);
}
function am(n, e) {
  n.uniform1uiv(this.addr, e);
}
function lm(n, e) {
  n.uniform2uiv(this.addr, e);
}
function cm(n, e) {
  n.uniform3uiv(this.addr, e);
}
function um(n, e) {
  n.uniform4uiv(this.addr, e);
}
function hm(n, e, t) {
  const i = this.cache, r = e.length, o = eo(t, r);
  Pt(i, o) || (n.uniform1iv(this.addr, o), Dt(i, o));
  let s;
  this.type === n.SAMPLER_2D_SHADOW ? s = Os : s = vc;
  for (let a = 0; a !== r; ++a)
    t.setTexture2D(e[a] || s, o[a]);
}
function dm(n, e, t) {
  const i = this.cache, r = e.length, o = eo(t, r);
  Pt(i, o) || (n.uniform1iv(this.addr, o), Dt(i, o));
  for (let s = 0; s !== r; ++s)
    t.setTexture3D(e[s] || Ec, o[s]);
}
function fm(n, e, t) {
  const i = this.cache, r = e.length, o = eo(t, r);
  Pt(i, o) || (n.uniform1iv(this.addr, o), Dt(i, o));
  for (let s = 0; s !== r; ++s)
    t.setTextureCube(e[s] || xc, o[s]);
}
function pm(n, e, t) {
  const i = this.cache, r = e.length, o = eo(t, r);
  Pt(i, o) || (n.uniform1iv(this.addr, o), Dt(i, o));
  for (let s = 0; s !== r; ++s)
    t.setTexture2DArray(e[s] || _c, o[s]);
}
function mm(n) {
  switch (n) {
    case 5126:
      return Zp;
    case 35664:
      return Jp;
    case 35665:
      return Qp;
    case 35666:
      return jp;
    case 35674:
      return em;
    case 35675:
      return tm;
    case 35676:
      return nm;
    case 5124:
    case 35670:
      return im;
    case 35667:
    case 35671:
      return rm;
    case 35668:
    case 35672:
      return om;
    case 35669:
    case 35673:
      return sm;
    case 5125:
      return am;
    case 36294:
      return lm;
    case 36295:
      return cm;
    case 36296:
      return um;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return hm;
    case 35679:
    case 36299:
    case 36307:
      return dm;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return fm;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return pm;
  }
}
class gm {
  constructor(e, t, i) {
    this.id = e, this.addr = i, this.cache = [], this.type = t.type, this.setValue = $p(t.type);
  }
}
class vm {
  constructor(e, t, i) {
    this.id = e, this.addr = i, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = mm(t.type);
  }
}
class _m {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, i) {
    const r = this.seq;
    for (let o = 0, s = r.length; o !== s; ++o) {
      const a = r[o];
      a.setValue(e, t[a.id], i);
    }
  }
}
const Uo = /(\w+)(\])?(\[|\.)?/g;
function Za(n, e) {
  n.seq.push(e), n.map[e.id] = e;
}
function Em(n, e, t) {
  const i = n.name, r = i.length;
  for (Uo.lastIndex = 0; ; ) {
    const o = Uo.exec(i), s = Uo.lastIndex;
    let a = o[1];
    const c = o[2] === "]", l = o[3];
    if (c && (a = a | 0), l === void 0 || l === "[" && s + 2 === r) {
      Za(t, l === void 0 ? new gm(a, n, e) : new vm(a, n, e));
      break;
    } else {
      let h = t.map[a];
      h === void 0 && (h = new _m(a), Za(t, h)), t = h;
    }
  }
}
class Gr {
  constructor(e, t) {
    this.seq = [], this.map = {};
    const i = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let s = 0; s < i; ++s) {
      const a = e.getActiveUniform(t, s), c = e.getUniformLocation(t, a.name);
      Em(a, c, this);
    }
    const r = [], o = [];
    for (const s of this.seq)
      s.type === e.SAMPLER_2D_SHADOW || s.type === e.SAMPLER_CUBE_SHADOW || s.type === e.SAMPLER_2D_ARRAY_SHADOW ? r.push(s) : o.push(s);
    r.length > 0 && (this.seq = r.concat(o));
  }
  setValue(e, t, i, r) {
    const o = this.map[t];
    o !== void 0 && o.setValue(e, i, r);
  }
  setOptional(e, t, i) {
    const r = t[i];
    r !== void 0 && this.setValue(e, i, r);
  }
  static upload(e, t, i, r) {
    for (let o = 0, s = t.length; o !== s; ++o) {
      const a = t[o], c = i[a.id];
      c.needsUpdate !== !1 && a.setValue(e, c.value, r);
    }
  }
  static seqWithValue(e, t) {
    const i = [];
    for (let r = 0, o = e.length; r !== o; ++r) {
      const s = e[r];
      s.id in t && i.push(s);
    }
    return i;
  }
}
function Ja(n, e, t) {
  const i = n.createShader(e);
  return n.shaderSource(i, t), n.compileShader(i), i;
}
const xm = 37297;
let Sm = 0;
function Mm(n, e) {
  const t = n.split(`
`), i = [], r = Math.max(e - 6, 0), o = Math.min(e + 6, t.length);
  for (let s = r; s < o; s++) {
    const a = s + 1;
    i.push(`${a === e ? ">" : " "} ${a}: ${t[s]}`);
  }
  return i.join(`
`);
}
const Qa = new $e();
function ym(n) {
  ot._getMatrix(Qa, ot.workingColorSpace, n);
  const e = `mat3( ${Qa.elements.map((t) => t.toFixed(4))} )`;
  switch (ot.getTransfer(n)) {
    case qr:
      return [e, "LinearTransferOETF"];
    case mt:
      return [e, "sRGBTransferOETF"];
    default:
      return Ge("WebGLProgram: Unsupported color space: ", n), [e, "LinearTransferOETF"];
  }
}
function ja(n, e, t) {
  const i = n.getShaderParameter(e, n.COMPILE_STATUS), o = (n.getShaderInfoLog(e) || "").trim();
  if (i && o === "") return "";
  const s = /ERROR: 0:(\d+)/.exec(o);
  if (s) {
    const a = parseInt(s[1]);
    return t.toUpperCase() + `

` + o + `

` + Mm(n.getShaderSource(e), a);
  } else
    return o;
}
function Am(n, e) {
  const t = ym(e);
  return [`vec4 ${n}( vec4 value ) {`, `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`, "}"].join(`
`);
}
const bm = { [Ll]: "Linear", [Fl]: "Reinhard", [Il]: "Cineon", [Nl]: "ACESFilmic", [Bl]: "AgX", [Ol]: "Neutral", [Ul]: "Custom" };
function Tm(n, e) {
  const t = bm[e];
  return t === void 0 ? (Ge("WebGLProgram: Unsupported toneMapping:", e), "vec3 " + n + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + n + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
const Cr = new G();
function wm() {
  ot.getLuminanceCoefficients(Cr);
  const n = Cr.x.toFixed(4), e = Cr.y.toFixed(4), t = Cr.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${n}, ${e}, ${t} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function Cm(n) {
  return [n.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", n.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(Zi).join(`
`);
}
function Rm(n) {
  const e = [];
  for (const t in n) {
    const i = n[t];
    i !== !1 && e.push("#define " + t + " " + i);
  }
  return e.join(`
`);
}
function Pm(n, e) {
  const t = {}, i = n.getProgramParameter(e, n.ACTIVE_ATTRIBUTES);
  for (let r = 0; r < i; r++) {
    const o = n.getActiveAttrib(e, r), s = o.name;
    let a = 1;
    o.type === n.FLOAT_MAT2 && (a = 2), o.type === n.FLOAT_MAT3 && (a = 3), o.type === n.FLOAT_MAT4 && (a = 4), t[s] = { type: o.type, location: n.getAttribLocation(e, s), locationSize: a };
  }
  return t;
}
function Zi(n) {
  return n !== "";
}
function el(n, e) {
  const t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return n.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
}
function tl(n, e) {
  return n.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
const Dm = /^[ \t]*#include +<([\w\d./]+)>/gm;
function zs(n) {
  return n.replace(Dm, Fm);
}
const Lm = /* @__PURE__ */ new Map();
function Fm(n, e) {
  let t = Je[e];
  if (t === void 0) {
    const i = Lm.get(e);
    if (i !== void 0)
      t = Je[i], Ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, i);
    else
      throw new Error("THREE.WebGLProgram: Can not resolve #include <" + e + ">");
  }
  return zs(t);
}
const Im = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function nl(n) {
  return n.replace(Im, Nm);
}
function Nm(n, e, t, i) {
  let r = "";
  for (let o = parseInt(e); o < parseInt(t); o++)
    r += i.replace(/\[\s*i\s*\]/g, "[ " + o + " ]").replace(/UNROLLED_LOOP_INDEX/g, o);
  return r;
}
function il(n) {
  let e = `precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;
  return n.precision === "highp" ? e += `
#define HIGH_PRECISION` : n.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : n.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
const Um = { [Ur]: "SHADOWMAP_TYPE_PCF", [$i]: "SHADOWMAP_TYPE_VSM" };
function Bm(n) {
  return Um[n.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
const Om = { [ui]: "ENVMAP_TYPE_CUBE", [Ni]: "ENVMAP_TYPE_CUBE", [Zr]: "ENVMAP_TYPE_CUBE_UV" };
function zm(n) {
  return n.envMap === !1 ? "ENVMAP_TYPE_CUBE" : Om[n.envMapMode] || "ENVMAP_TYPE_CUBE";
}
const Vm = { [Ni]: "ENVMAP_MODE_REFRACTION" };
function Gm(n) {
  return n.envMap === !1 ? "ENVMAP_MODE_REFLECTION" : Vm[n.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
const Hm = { [Dl]: "ENVMAP_BLENDING_MULTIPLY", [mu]: "ENVMAP_BLENDING_MIX", [gu]: "ENVMAP_BLENDING_ADD" };
function km(n) {
  return n.envMap === !1 ? "ENVMAP_BLENDING_NONE" : Hm[n.combine] || "ENVMAP_BLENDING_NONE";
}
function Wm(n) {
  const e = n.envMapCubeUVHeight;
  if (e === null) return null;
  const t = Math.log2(e) - 2, i = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 112)), texelHeight: i, maxMip: t };
}
function qm(n, e, t, i) {
  const r = n.getContext(), o = t.defines;
  let s = t.vertexShader, a = t.fragmentShader;
  const c = Bm(t), l = zm(t), d = Gm(t), h = km(t), u = Wm(t), p = Cm(t), _ = Rm(o), M = r.createProgram();
  let m, g, R = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (m = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, _].filter(Zi).join(`
`), m.length > 0 && (m += `
`), g = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, _].filter(Zi).join(`
`), g.length > 0 && (g += `
`)) : (m = [il(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, _, t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", t.batching ? "#define USE_BATCHING" : "", t.batchingColor ? "#define USE_BATCHING_COLOR" : "", t.instancing ? "#define USE_INSTANCING" : "", t.instancingColor ? "#define USE_INSTANCING_COLOR" : "", t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.map ? "#define USE_MAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + d : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.mapUv ? "#define MAP_UV " + t.mapUv : "", t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "", t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "", t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "", t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "", t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "", t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "", t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "", t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "", t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "", t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "", t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "", t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "", t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "", t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "", t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "", t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "", t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "", t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "", t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "", t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "", t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "", t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "", t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "", t.vertexNormals ? "#define HAS_NORMAL" : "", t.vertexColors ? "#define USE_COLOR" : "", t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.skinning ? "#define USE_SKINNING" : "", t.morphTargets ? "#define USE_MORPHTARGETS" : "", t.morphNormals && t.flatShading === !1 ? "#define USE_MORPHNORMALS" : "", t.morphColors ? "#define USE_MORPHCOLORS" : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + c : "", t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(Zi).join(`
`), g = [il(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, _, t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", t.map ? "#define USE_MAP" : "", t.matcap ? "#define USE_MATCAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + l : "", t.envMap ? "#define " + d : "", t.envMap ? "#define " + h : "", u ? "#define CUBEUV_TEXEL_WIDTH " + u.texelWidth : "", u ? "#define CUBEUV_TEXEL_HEIGHT " + u.texelHeight : "", u ? "#define CUBEUV_MAX_MIP " + u.maxMip + ".0" : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoat ? "#define USE_CLEARCOAT" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.dispersion ? "#define USE_DISPERSION" : "", t.iridescence ? "#define USE_IRIDESCENCE" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaTest ? "#define USE_ALPHATEST" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.sheen ? "#define USE_SHEEN" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "", t.vertexColors || t.instancingColor ? "#define USE_COLOR" : "", t.vertexAlphas || t.batchingColor ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.gradientMap ? "#define USE_GRADIENTMAP" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + c : "", t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.numLightProbeGrids > 0 ? "#define USE_LIGHT_PROBES_GRID" : "", t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", t.toneMapping !== xn ? "#define TONE_MAPPING" : "", t.toneMapping !== xn ? Je.tonemapping_pars_fragment : "", t.toneMapping !== xn ? Tm("toneMapping", t.toneMapping) : "", t.dithering ? "#define DITHERING" : "", t.opaque ? "#define OPAQUE" : "", Je.colorspace_pars_fragment, Am("linearToOutputTexel", t.outputColorSpace), wm(), t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "", `
`].filter(Zi).join(`
`)), s = zs(s), s = el(s, t), s = tl(s, t), a = zs(a), a = el(a, t), a = tl(a, t), s = nl(s), a = nl(a), t.isRawShaderMaterial !== !0 && (R = `#version 300 es
`, m = [p, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + m, g = ["#define varying in", t.glslVersion === ma ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", t.glslVersion === ma ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + g);
  const C = R + m + s, x = R + g + a, S = Ja(r, r.VERTEX_SHADER, C), b = Ja(r, r.FRAGMENT_SHADER, x);
  r.attachShader(M, S), r.attachShader(M, b), t.index0AttributeName !== void 0 ? r.bindAttribLocation(M, 0, t.index0AttributeName) : t.hasPositionAttribute === !0 && r.bindAttribLocation(M, 0, "position"), r.linkProgram(M);
  function w(I) {
    if (n.debug.checkShaderErrors) {
      const F = r.getProgramInfoLog(M) || "", q = r.getShaderInfoLog(S) || "", Y = r.getShaderInfoLog(b) || "", O = F.trim(), W = q.trim(), k = Y.trim();
      let D = !0, ne = !0;
      if (r.getProgramParameter(M, r.LINK_STATUS) === !1)
        if (D = !1, typeof n.debug.onShaderError == "function")
          n.debug.onShaderError(r, M, S, b);
        else {
          const ie = ja(r, S, "vertex"), ae = ja(r, b, "fragment");
          at("WebGLProgram: Shader Error " + r.getError() + " - VALIDATE_STATUS " + r.getProgramParameter(M, r.VALIDATE_STATUS) + `

Material Name: ` + I.name + `
Material Type: ` + I.type + `

Program Info Log: ` + O + `
` + ie + `
` + ae);
        }
      else O !== "" ? Ge("WebGLProgram: Program Info Log:", O) : (W === "" || k === "") && (ne = !1);
      ne && (I.diagnostics = { runnable: D, programLog: O, vertexShader: { log: W, prefix: m }, fragmentShader: { log: k, prefix: g } });
    }
    r.deleteShader(S), r.deleteShader(b), v = new Gr(r, M), T = Pm(r, M);
  }
  let v;
  this.getUniforms = function() {
    return v === void 0 && w(this), v;
  };
  let T;
  this.getAttributes = function() {
    return T === void 0 && w(this), T;
  };
  let B = t.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return B === !1 && (B = r.getProgramParameter(M, xm)), B;
  }, this.destroy = function() {
    i.releaseStatesOfProgram(this), r.deleteProgram(M), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = Sm++, this.cacheKey = e, this.usedTimes = 1, this.program = M, this.vertexShader = S, this.fragmentShader = b, this;
}
let Xm = 0;
class Ym {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e, t, i) {
    const r = this._getShaderCacheForMaterial(e);
    return r.has(t) === !1 && (r.add(t), t.usedTimes++), r.has(i) === !1 && (r.add(i), i.usedTimes++), this;
  }
  remove(e) {
    const t = this.materialCache.get(e);
    for (const i of t)
      i.usedTimes--, i.usedTimes === 0 && this.shaderCache.delete(i.code);
    return this.materialCache.delete(e), this;
  }
  getVertexShaderStage(e) {
    return this._getShaderStage(e.vertexShader);
  }
  getFragmentShaderStage(e) {
    return this._getShaderStage(e.fragmentShader);
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(e) {
    const t = this.materialCache;
    let i = t.get(e);
    return i === void 0 && (i = /* @__PURE__ */ new Set(), t.set(e, i)), i;
  }
  _getShaderStage(e) {
    const t = this.shaderCache;
    let i = t.get(e);
    return i === void 0 && (i = new Km(e), t.set(e, i)), i;
  }
}
class Km {
  constructor(e) {
    this.id = Xm++, this.code = e, this.usedTimes = 0;
  }
}
function $m(n) {
  return n === hi || n === Hr || n === kr;
}
function Zm(n, e, t, i, r, o) {
  const s = new tc(), a = new Ym(), c = /* @__PURE__ */ new Set(), l = [], d = /* @__PURE__ */ new Map(), h = i.logarithmicDepthBuffer;
  let u = i.precision;
  const p = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distance", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function _(v) {
    return c.add(v), v === 0 ? "uv" : `uv${v}`;
  }
  function M(v, T, B, I, F, q) {
    const Y = I.fog, O = F.geometry, W = v.isMeshStandardMaterial || v.isMeshLambertMaterial || v.isMeshPhongMaterial ? I.environment : null, k = v.isMeshStandardMaterial || v.isMeshLambertMaterial && !v.envMap || v.isMeshPhongMaterial && !v.envMap, D = e.get(v.envMap || W, k), ne = D && D.mapping === Zr ? D.image.height : null, ie = p[v.type];
    v.precision !== null && (u = i.getMaxPrecision(v.precision), u !== v.precision && Ge("WebGLProgram.getParameters:", v.precision, "not supported, using", u, "instead."));
    const ae = O.morphAttributes.position || O.morphAttributes.normal || O.morphAttributes.color, se = ae !== void 0 ? ae.length : 0;
    let ze = 0;
    O.morphAttributes.position !== void 0 && (ze = 1), O.morphAttributes.normal !== void 0 && (ze = 2), O.morphAttributes.color !== void 0 && (ze = 3);
    let Ie, Ne, Z, ce;
    if (ie) {
      const Ae = vn[ie];
      Ie = Ae.vertexShader, Ne = Ae.fragmentShader;
    } else {
      Ie = v.vertexShader, Ne = v.fragmentShader;
      const Ae = a.getVertexShaderStage(v), pt = a.getFragmentShaderStage(v);
      a.update(v, Ae, pt), Z = Ae.id, ce = pt.id;
    }
    const j = n.getRenderTarget(), ye = n.state.buffers.depth.getReversed(), me = F.isInstancedMesh === !0, P = F.isBatchedMesh === !0, et = !!v.map, Ve = !!v.matcap, Xe = !!D, ke = !!v.aoMap, qe = !!v.lightMap, it = !!v.bumpMap && v.wireframe === !1, ht = !!v.normalMap, ft = !!v.displacementMap, ct = !!v.emissiveMap, ut = !!v.metalnessMap, Qe = !!v.roughnessMap, L = v.anisotropy > 0, dt = v.clearcoat > 0, Ze = v.dispersion > 0, y = v.iridescence > 0, f = v.sheen > 0, A = v.transmission > 0, N = L && !!v.anisotropyMap, V = dt && !!v.clearcoatMap, ee = dt && !!v.clearcoatNormalMap, re = dt && !!v.clearcoatRoughnessMap, H = y && !!v.iridescenceMap, J = y && !!v.iridescenceThicknessMap, le = f && !!v.sheenColorMap, ve = f && !!v.sheenRoughnessMap, he = !!v.specularMap, fe = !!v.specularColorMap, Ee = !!v.specularIntensityMap, Re = A && !!v.transmissionMap, Ue = A && !!v.thicknessMap, U = !!v.gradientMap, ue = !!v.alphaMap, te = v.alphaTest > 0, de = !!v.alphaHash, ge = !!v.extensions;
    let oe = xn;
    v.toneMapped && (j === null || j.isXRRenderTarget === !0) && (oe = n.toneMapping);
    const we = { shaderID: ie, shaderType: v.type, shaderName: v.name, vertexShader: Ie, fragmentShader: Ne, defines: v.defines, customVertexShaderID: Z, customFragmentShaderID: ce, isRawShaderMaterial: v.isRawShaderMaterial === !0, glslVersion: v.glslVersion, precision: u, batching: P, batchingColor: P && F._colorsTexture !== null, instancing: me, instancingColor: me && F.instanceColor !== null, instancingMorph: me && F.morphTexture !== null, outputColorSpace: j === null ? n.outputColorSpace : j.isXRRenderTarget === !0 ? j.texture.colorSpace : ot.workingColorSpace, alphaToCoverage: !!v.alphaToCoverage, map: et, matcap: Ve, envMap: Xe, envMapMode: Xe && D.mapping, envMapCubeUVHeight: ne, aoMap: ke, lightMap: qe, bumpMap: it, normalMap: ht, displacementMap: ft, emissiveMap: ct, normalMapObjectSpace: ht && v.normalMapType === Eu, normalMapTangentSpace: ht && v.normalMapType === da, packedNormalMap: ht && v.normalMapType === da && $m(v.normalMap.format), metalnessMap: ut, roughnessMap: Qe, anisotropy: L, anisotropyMap: N, clearcoat: dt, clearcoatMap: V, clearcoatNormalMap: ee, clearcoatRoughnessMap: re, dispersion: Ze, iridescence: y, iridescenceMap: H, iridescenceThicknessMap: J, sheen: f, sheenColorMap: le, sheenRoughnessMap: ve, specularMap: he, specularColorMap: fe, specularIntensityMap: Ee, transmission: A, transmissionMap: Re, thicknessMap: Ue, gradientMap: U, opaque: v.transparent === !1 && v.blending === ci && v.alphaToCoverage === !1, alphaMap: ue, alphaTest: te, alphaHash: de, combine: v.combine, mapUv: et && _(v.map.channel), aoMapUv: ke && _(v.aoMap.channel), lightMapUv: qe && _(v.lightMap.channel), bumpMapUv: it && _(v.bumpMap.channel), normalMapUv: ht && _(v.normalMap.channel), displacementMapUv: ft && _(v.displacementMap.channel), emissiveMapUv: ct && _(v.emissiveMap.channel), metalnessMapUv: ut && _(v.metalnessMap.channel), roughnessMapUv: Qe && _(v.roughnessMap.channel), anisotropyMapUv: N && _(v.anisotropyMap.channel), clearcoatMapUv: V && _(v.clearcoatMap.channel), clearcoatNormalMapUv: ee && _(v.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: re && _(v.clearcoatRoughnessMap.channel), iridescenceMapUv: H && _(v.iridescenceMap.channel), iridescenceThicknessMapUv: J && _(v.iridescenceThicknessMap.channel), sheenColorMapUv: le && _(v.sheenColorMap.channel), sheenRoughnessMapUv: ve && _(v.sheenRoughnessMap.channel), specularMapUv: he && _(v.specularMap.channel), specularColorMapUv: fe && _(v.specularColorMap.channel), specularIntensityMapUv: Ee && _(v.specularIntensityMap.channel), transmissionMapUv: Re && _(v.transmissionMap.channel), thicknessMapUv: Ue && _(v.thicknessMap.channel), alphaMapUv: ue && _(v.alphaMap.channel), vertexTangents: !!O.attributes.tangent && (ht || L), vertexNormals: !!O.attributes.normal, vertexColors: v.vertexColors, vertexAlphas: v.vertexColors === !0 && !!O.attributes.color && O.attributes.color.itemSize === 4, pointsUvs: F.isPoints === !0 && !!O.attributes.uv && (et || ue), fog: !!Y, useFog: v.fog === !0, fogExp2: !!Y && Y.isFogExp2, flatShading: v.wireframe === !1 && (v.flatShading === !0 || O.attributes.normal === void 0 && ht === !1 && (v.isMeshLambertMaterial || v.isMeshPhongMaterial || v.isMeshStandardMaterial || v.isMeshPhysicalMaterial)), sizeAttenuation: v.sizeAttenuation === !0, logarithmicDepthBuffer: h, reversedDepthBuffer: ye, skinning: F.isSkinnedMesh === !0, hasPositionAttribute: O.attributes.position !== void 0, morphTargets: O.morphAttributes.position !== void 0, morphNormals: O.morphAttributes.normal !== void 0, morphColors: O.morphAttributes.color !== void 0, morphTargetsCount: se, morphTextureStride: ze, numDirLights: T.directional.length, numPointLights: T.point.length, numSpotLights: T.spot.length, numSpotLightMaps: T.spotLightMap.length, numRectAreaLights: T.rectArea.length, numHemiLights: T.hemi.length, numDirLightShadows: T.directionalShadowMap.length, numPointLightShadows: T.pointShadowMap.length, numSpotLightShadows: T.spotShadowMap.length, numSpotLightShadowsWithMaps: T.numSpotLightShadowsWithMaps, numLightProbes: T.numLightProbes, numLightProbeGrids: q.length, numClippingPlanes: o.numPlanes, numClipIntersection: o.numIntersection, dithering: v.dithering, shadowMapEnabled: n.shadowMap.enabled && B.length > 0, shadowMapType: n.shadowMap.type, toneMapping: oe, decodeVideoTexture: et && v.map.isVideoTexture === !0 && ot.getTransfer(v.map.colorSpace) === mt, decodeVideoTextureEmissive: ct && v.emissiveMap.isVideoTexture === !0 && ot.getTransfer(v.emissiveMap.colorSpace) === mt, premultipliedAlpha: v.premultipliedAlpha, doubleSided: v.side === Dn, flipSided: v.side === qt, useDepthPacking: v.depthPacking >= 0, depthPacking: v.depthPacking || 0, index0AttributeName: v.index0AttributeName, extensionClipCullDistance: ge && v.extensions.clipCullDistance === !0 && t.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (ge && v.extensions.multiDraw === !0 || P) && t.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: t.has("KHR_parallel_shader_compile"), customProgramCacheKey: v.customProgramCacheKey() };
    return we.vertexUv1s = c.has(1), we.vertexUv2s = c.has(2), we.vertexUv3s = c.has(3), c.clear(), we;
  }
  function m(v) {
    const T = [];
    if (v.shaderID ? T.push(v.shaderID) : (T.push(v.customVertexShaderID), T.push(v.customFragmentShaderID)), v.defines !== void 0)
      for (const B in v.defines)
        T.push(B), T.push(v.defines[B]);
    return v.isRawShaderMaterial === !1 && (g(T, v), R(T, v), T.push(n.outputColorSpace)), T.push(v.customProgramCacheKey), T.join();
  }
  function g(v, T) {
    v.push(T.precision), v.push(T.outputColorSpace), v.push(T.envMapMode), v.push(T.envMapCubeUVHeight), v.push(T.mapUv), v.push(T.alphaMapUv), v.push(T.lightMapUv), v.push(T.aoMapUv), v.push(T.bumpMapUv), v.push(T.normalMapUv), v.push(T.displacementMapUv), v.push(T.emissiveMapUv), v.push(T.metalnessMapUv), v.push(T.roughnessMapUv), v.push(T.anisotropyMapUv), v.push(T.clearcoatMapUv), v.push(T.clearcoatNormalMapUv), v.push(T.clearcoatRoughnessMapUv), v.push(T.iridescenceMapUv), v.push(T.iridescenceThicknessMapUv), v.push(T.sheenColorMapUv), v.push(T.sheenRoughnessMapUv), v.push(T.specularMapUv), v.push(T.specularColorMapUv), v.push(T.specularIntensityMapUv), v.push(T.transmissionMapUv), v.push(T.thicknessMapUv), v.push(T.combine), v.push(T.fogExp2), v.push(T.sizeAttenuation), v.push(T.morphTargetsCount), v.push(T.morphAttributeCount), v.push(T.numDirLights), v.push(T.numPointLights), v.push(T.numSpotLights), v.push(T.numSpotLightMaps), v.push(T.numHemiLights), v.push(T.numRectAreaLights), v.push(T.numDirLightShadows), v.push(T.numPointLightShadows), v.push(T.numSpotLightShadows), v.push(T.numSpotLightShadowsWithMaps), v.push(T.numLightProbes), v.push(T.shadowMapType), v.push(T.toneMapping), v.push(T.numClippingPlanes), v.push(T.numClipIntersection), v.push(T.depthPacking);
  }
  function R(v, T) {
    s.disableAll(), T.instancing && s.enable(0), T.instancingColor && s.enable(1), T.instancingMorph && s.enable(2), T.matcap && s.enable(3), T.envMap && s.enable(4), T.normalMapObjectSpace && s.enable(5), T.normalMapTangentSpace && s.enable(6), T.clearcoat && s.enable(7), T.iridescence && s.enable(8), T.alphaTest && s.enable(9), T.vertexColors && s.enable(10), T.vertexAlphas && s.enable(11), T.vertexUv1s && s.enable(12), T.vertexUv2s && s.enable(13), T.vertexUv3s && s.enable(14), T.vertexTangents && s.enable(15), T.anisotropy && s.enable(16), T.alphaHash && s.enable(17), T.batching && s.enable(18), T.dispersion && s.enable(19), T.batchingColor && s.enable(20), T.gradientMap && s.enable(21), T.packedNormalMap && s.enable(22), T.vertexNormals && s.enable(23), v.push(s.mask), s.disableAll(), T.fog && s.enable(0), T.useFog && s.enable(1), T.flatShading && s.enable(2), T.logarithmicDepthBuffer && s.enable(3), T.reversedDepthBuffer && s.enable(4), T.skinning && s.enable(5), T.morphTargets && s.enable(6), T.morphNormals && s.enable(7), T.morphColors && s.enable(8), T.premultipliedAlpha && s.enable(9), T.shadowMapEnabled && s.enable(10), T.doubleSided && s.enable(11), T.flipSided && s.enable(12), T.useDepthPacking && s.enable(13), T.dithering && s.enable(14), T.transmission && s.enable(15), T.sheen && s.enable(16), T.opaque && s.enable(17), T.pointsUvs && s.enable(18), T.decodeVideoTexture && s.enable(19), T.decodeVideoTextureEmissive && s.enable(20), T.alphaToCoverage && s.enable(21), T.numLightProbeGrids > 0 && s.enable(22), T.hasPositionAttribute && s.enable(23), v.push(s.mask);
  }
  function C(v) {
    const T = p[v.type];
    let B;
    if (T) {
      const I = vn[T];
      B = _h.clone(I.uniforms);
    } else
      B = v.uniforms;
    return B;
  }
  function x(v, T) {
    let B = d.get(T);
    return B !== void 0 ? ++B.usedTimes : (B = new qm(n, T, v, r), l.push(B), d.set(T, B)), B;
  }
  function S(v) {
    if (--v.usedTimes === 0) {
      const T = l.indexOf(v);
      l[T] = l[l.length - 1], l.pop(), d.delete(v.cacheKey), v.destroy();
    }
  }
  function b(v) {
    a.remove(v);
  }
  function w() {
    a.dispose();
  }
  return { getParameters: M, getProgramCacheKey: m, getUniforms: C, acquireProgram: x, releaseProgram: S, releaseShaderCache: b, programs: l, dispose: w };
}
function Jm() {
  let n = /* @__PURE__ */ new WeakMap();
  function e(s) {
    return n.has(s);
  }
  function t(s) {
    let a = n.get(s);
    return a === void 0 && (a = {}, n.set(s, a)), a;
  }
  function i(s) {
    n.delete(s);
  }
  function r(s, a, c) {
    n.get(s)[a] = c;
  }
  function o() {
    n = /* @__PURE__ */ new WeakMap();
  }
  return { has: e, get: t, remove: i, update: r, dispose: o };
}
function Qm(n, e) {
  return n.groupOrder !== e.groupOrder ? n.groupOrder - e.groupOrder : n.renderOrder !== e.renderOrder ? n.renderOrder - e.renderOrder : n.material.id !== e.material.id ? n.material.id - e.material.id : n.materialVariant !== e.materialVariant ? n.materialVariant - e.materialVariant : n.z !== e.z ? n.z - e.z : n.id - e.id;
}
function rl(n, e) {
  return n.groupOrder !== e.groupOrder ? n.groupOrder - e.groupOrder : n.renderOrder !== e.renderOrder ? n.renderOrder - e.renderOrder : n.z !== e.z ? e.z - n.z : n.id - e.id;
}
function ol() {
  const n = [];
  let e = 0;
  const t = [], i = [], r = [];
  function o() {
    e = 0, t.length = 0, i.length = 0, r.length = 0;
  }
  function s(u) {
    let p = 0;
    return u.isInstancedMesh && (p += 2), u.isSkinnedMesh && (p += 1), p;
  }
  function a(u, p, _, M, m, g) {
    let R = n[e];
    return R === void 0 ? (R = { id: u.id, object: u, geometry: p, material: _, materialVariant: s(u), groupOrder: M, renderOrder: u.renderOrder, z: m, group: g }, n[e] = R) : (R.id = u.id, R.object = u, R.geometry = p, R.material = _, R.materialVariant = s(u), R.groupOrder = M, R.renderOrder = u.renderOrder, R.z = m, R.group = g), e++, R;
  }
  function c(u, p, _, M, m, g) {
    const R = a(u, p, _, M, m, g);
    _.transmission > 0 ? i.push(R) : _.transparent === !0 ? r.push(R) : t.push(R);
  }
  function l(u, p, _, M, m, g) {
    const R = a(u, p, _, M, m, g);
    _.transmission > 0 ? i.unshift(R) : _.transparent === !0 ? r.unshift(R) : t.unshift(R);
  }
  function d(u, p, _) {
    t.length > 1 && t.sort(u || Qm), i.length > 1 && i.sort(p || rl), r.length > 1 && r.sort(p || rl), _ && (t.reverse(), i.reverse(), r.reverse());
  }
  function h() {
    for (let u = e, p = n.length; u < p; u++) {
      const _ = n[u];
      if (_.id === null) break;
      _.id = null, _.object = null, _.geometry = null, _.material = null, _.group = null;
    }
  }
  return { opaque: t, transmissive: i, transparent: r, init: o, push: c, unshift: l, finish: h, sort: d };
}
function jm() {
  let n = /* @__PURE__ */ new WeakMap();
  function e(i, r) {
    const o = n.get(i);
    let s;
    return o === void 0 ? (s = new ol(), n.set(i, [s])) : r >= o.length ? (s = new ol(), o.push(s)) : s = o[r], s;
  }
  function t() {
    n = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: t };
}
function e0() {
  const n = {};
  return { get: function(e) {
    if (n[e.id] !== void 0)
      return n[e.id];
    let t;
    switch (e.type) {
      case "DirectionalLight":
        t = { direction: new G(), color: new lt() };
        break;
      case "SpotLight":
        t = { position: new G(), direction: new G(), color: new lt(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        t = { position: new G(), color: new lt(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        t = { direction: new G(), skyColor: new lt(), groundColor: new lt() };
        break;
      case "RectAreaLight":
        t = { color: new lt(), position: new G(), halfWidth: new G(), halfHeight: new G() };
        break;
    }
    return n[e.id] = t, t;
  } };
}
function t0() {
  const n = {};
  return { get: function(e) {
    if (n[e.id] !== void 0)
      return n[e.id];
    let t;
    switch (e.type) {
      case "DirectionalLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Be() };
        break;
      case "SpotLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Be() };
        break;
      case "PointLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Be(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return n[e.id] = t, t;
  } };
}
let n0 = 0;
function i0(n, e) {
  return (e.castShadow ? 2 : 0) - (n.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (n.map ? 1 : 0);
}
function r0(n) {
  const e = new e0(), t = t0(), i = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let l = 0; l < 9; l++) i.probe.push(new G());
  const r = new G(), o = new Rt(), s = new Rt();
  function a(l) {
    let d = 0, h = 0, u = 0;
    for (let T = 0; T < 9; T++) i.probe[T].set(0, 0, 0);
    let p = 0, _ = 0, M = 0, m = 0, g = 0, R = 0, C = 0, x = 0, S = 0, b = 0, w = 0;
    l.sort(i0);
    for (let T = 0, B = l.length; T < B; T++) {
      const I = l[T], F = I.color, q = I.intensity, Y = I.distance;
      let O = null;
      if (I.shadow && I.shadow.map && (I.shadow.map.texture.format === hi ? O = I.shadow.map.texture : O = I.shadow.map.depthTexture || I.shadow.map.texture), I.isAmbientLight)
        d += F.r * q, h += F.g * q, u += F.b * q;
      else if (I.isLightProbe) {
        for (let W = 0; W < 9; W++)
          i.probe[W].addScaledVector(I.sh.coefficients[W], q);
        w++;
      } else if (I.isDirectionalLight) {
        const W = e.get(I);
        if (W.color.copy(I.color).multiplyScalar(I.intensity), I.castShadow) {
          const k = I.shadow, D = t.get(I);
          D.shadowIntensity = k.intensity, D.shadowBias = k.bias, D.shadowNormalBias = k.normalBias, D.shadowRadius = k.radius, D.shadowMapSize = k.mapSize, i.directionalShadow[p] = D, i.directionalShadowMap[p] = O, i.directionalShadowMatrix[p] = I.shadow.matrix, R++;
        }
        i.directional[p] = W, p++;
      } else if (I.isSpotLight) {
        const W = e.get(I);
        W.position.setFromMatrixPosition(I.matrixWorld), W.color.copy(F).multiplyScalar(q), W.distance = Y, W.coneCos = Math.cos(I.angle), W.penumbraCos = Math.cos(I.angle * (1 - I.penumbra)), W.decay = I.decay, i.spot[M] = W;
        const k = I.shadow;
        if (I.map && (i.spotLightMap[S] = I.map, S++, k.updateMatrices(I), I.castShadow && b++), i.spotLightMatrix[M] = k.matrix, I.castShadow) {
          const D = t.get(I);
          D.shadowIntensity = k.intensity, D.shadowBias = k.bias, D.shadowNormalBias = k.normalBias, D.shadowRadius = k.radius, D.shadowMapSize = k.mapSize, i.spotShadow[M] = D, i.spotShadowMap[M] = O, x++;
        }
        M++;
      } else if (I.isRectAreaLight) {
        const W = e.get(I);
        W.color.copy(F).multiplyScalar(q), W.halfWidth.set(I.width * 0.5, 0, 0), W.halfHeight.set(0, I.height * 0.5, 0), i.rectArea[m] = W, m++;
      } else if (I.isPointLight) {
        const W = e.get(I);
        if (W.color.copy(I.color).multiplyScalar(I.intensity), W.distance = I.distance, W.decay = I.decay, I.castShadow) {
          const k = I.shadow, D = t.get(I);
          D.shadowIntensity = k.intensity, D.shadowBias = k.bias, D.shadowNormalBias = k.normalBias, D.shadowRadius = k.radius, D.shadowMapSize = k.mapSize, D.shadowCameraNear = k.camera.near, D.shadowCameraFar = k.camera.far, i.pointShadow[_] = D, i.pointShadowMap[_] = O, i.pointShadowMatrix[_] = I.shadow.matrix, C++;
        }
        i.point[_] = W, _++;
      } else if (I.isHemisphereLight) {
        const W = e.get(I);
        W.skyColor.copy(I.color).multiplyScalar(q), W.groundColor.copy(I.groundColor).multiplyScalar(q), i.hemi[g] = W, g++;
      }
    }
    m > 0 && (n.has("OES_texture_float_linear") === !0 ? (i.rectAreaLTC1 = _e.LTC_FLOAT_1, i.rectAreaLTC2 = _e.LTC_FLOAT_2) : (i.rectAreaLTC1 = _e.LTC_HALF_1, i.rectAreaLTC2 = _e.LTC_HALF_2)), i.ambient[0] = d, i.ambient[1] = h, i.ambient[2] = u;
    const v = i.hash;
    (v.directionalLength !== p || v.pointLength !== _ || v.spotLength !== M || v.rectAreaLength !== m || v.hemiLength !== g || v.numDirectionalShadows !== R || v.numPointShadows !== C || v.numSpotShadows !== x || v.numSpotMaps !== S || v.numLightProbes !== w) && (i.directional.length = p, i.spot.length = M, i.rectArea.length = m, i.point.length = _, i.hemi.length = g, i.directionalShadow.length = R, i.directionalShadowMap.length = R, i.pointShadow.length = C, i.pointShadowMap.length = C, i.spotShadow.length = x, i.spotShadowMap.length = x, i.directionalShadowMatrix.length = R, i.pointShadowMatrix.length = C, i.spotLightMatrix.length = x + S - b, i.spotLightMap.length = S, i.numSpotLightShadowsWithMaps = b, i.numLightProbes = w, v.directionalLength = p, v.pointLength = _, v.spotLength = M, v.rectAreaLength = m, v.hemiLength = g, v.numDirectionalShadows = R, v.numPointShadows = C, v.numSpotShadows = x, v.numSpotMaps = S, v.numLightProbes = w, i.version = n0++);
  }
  function c(l, d) {
    let h = 0, u = 0, p = 0, _ = 0, M = 0;
    const m = d.matrixWorldInverse;
    for (let g = 0, R = l.length; g < R; g++) {
      const C = l[g];
      if (C.isDirectionalLight) {
        const x = i.directional[h];
        x.direction.setFromMatrixPosition(C.matrixWorld), r.setFromMatrixPosition(C.target.matrixWorld), x.direction.sub(r), x.direction.transformDirection(m), h++;
      } else if (C.isSpotLight) {
        const x = i.spot[p];
        x.position.setFromMatrixPosition(C.matrixWorld), x.position.applyMatrix4(m), x.direction.setFromMatrixPosition(C.matrixWorld), r.setFromMatrixPosition(C.target.matrixWorld), x.direction.sub(r), x.direction.transformDirection(m), p++;
      } else if (C.isRectAreaLight) {
        const x = i.rectArea[_];
        x.position.setFromMatrixPosition(C.matrixWorld), x.position.applyMatrix4(m), s.identity(), o.copy(C.matrixWorld), o.premultiply(m), s.extractRotation(o), x.halfWidth.set(C.width * 0.5, 0, 0), x.halfHeight.set(0, C.height * 0.5, 0), x.halfWidth.applyMatrix4(s), x.halfHeight.applyMatrix4(s), _++;
      } else if (C.isPointLight) {
        const x = i.point[u];
        x.position.setFromMatrixPosition(C.matrixWorld), x.position.applyMatrix4(m), u++;
      } else if (C.isHemisphereLight) {
        const x = i.hemi[M];
        x.direction.setFromMatrixPosition(C.matrixWorld), x.direction.transformDirection(m), M++;
      }
    }
  }
  return { setup: a, setupView: c, state: i };
}
function sl(n) {
  const e = new r0(n), t = [], i = [], r = [];
  function o(u) {
    h.camera = u, t.length = 0, i.length = 0, r.length = 0;
  }
  function s(u) {
    t.push(u);
  }
  function a(u) {
    i.push(u);
  }
  function c(u) {
    r.push(u);
  }
  function l() {
    e.setup(t);
  }
  function d(u) {
    e.setupView(t, u);
  }
  const h = { lightsArray: t, shadowsArray: i, lightProbeGridArray: r, camera: null, lights: e, transmissionRenderTarget: {}, textureUnits: 0 };
  return { init: o, state: h, setupLights: l, setupLightsView: d, pushLight: s, pushShadow: a, pushLightProbeGrid: c };
}
function o0(n) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(r, o = 0) {
    const s = e.get(r);
    let a;
    return s === void 0 ? (a = new sl(n), e.set(r, [a])) : o >= s.length ? (a = new sl(n), s.push(a)) : a = s[o], a;
  }
  function i() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: i };
}
const s0 = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, a0 = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`, l0 = [new G(1, 0, 0), new G(-1, 0, 0), new G(0, 1, 0), new G(0, -1, 0), new G(0, 0, 1), new G(0, 0, -1)], c0 = [new G(0, -1, 0), new G(0, -1, 0), new G(0, 0, 1), new G(0, 0, -1), new G(0, -1, 0), new G(0, -1, 0)], al = new Rt(), Yi = new G(), Bo = new G();
function u0(n, e, t) {
  let i = new ac();
  const r = new Be(), o = new Be(), s = new Ct(), a = new Mh(), c = new yh(), l = {}, d = t.maxTextureSize, h = { [Un]: qt, [qt]: Un, [Dn]: Dn }, u = new nn({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new Be() }, radius: { value: 4 } }, vertexShader: s0, fragmentShader: a0 }), p = u.clone();
  p.defines.HORIZONTAL_PASS = 1;
  const _ = new An();
  _.setAttribute("position", new Mn(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  const M = new fn(_, u), m = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = Ur;
  let g = this.type;
  this.render = function(b, w, v) {
    if (m.enabled === !1 || m.autoUpdate === !1 && m.needsUpdate === !1 || b.length === 0) return;
    this.type === Zc && (Ge("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."), this.type = Ur);
    const T = n.getRenderTarget(), B = n.getActiveCubeFace(), I = n.getActiveMipmapLevel(), F = n.state;
    F.setBlending(In), F.buffers.depth.getReversed() === !0 ? F.buffers.color.setClear(0, 0, 0, 0) : F.buffers.color.setClear(1, 1, 1, 1), F.buffers.depth.setTest(!0), F.setScissorTest(!1);
    const q = g !== this.type;
    q && w.traverse(function(Y) {
      Y.material && (Array.isArray(Y.material) ? Y.material.forEach((O) => O.needsUpdate = !0) : Y.material.needsUpdate = !0);
    });
    for (let Y = 0, O = b.length; Y < O; Y++) {
      const W = b[Y], k = W.shadow;
      if (k === void 0) {
        Ge("WebGLShadowMap:", W, "has no shadow.");
        continue;
      }
      if (k.autoUpdate === !1 && k.needsUpdate === !1) continue;
      r.copy(k.mapSize);
      const D = k.getFrameExtents();
      r.multiply(D), o.copy(k.mapSize), (r.x > d || r.y > d) && (r.x > d && (o.x = Math.floor(d / D.x), r.x = o.x * D.x, k.mapSize.x = o.x), r.y > d && (o.y = Math.floor(d / D.y), r.y = o.y * D.y, k.mapSize.y = o.y));
      const ne = n.state.buffers.depth.getReversed();
      if (k.camera._reversedDepth = ne, k.map === null || q === !0) {
        if (k.map !== null && (k.map.depthTexture !== null && (k.map.depthTexture.dispose(), k.map.depthTexture = null), k.map.dispose()), this.type === $i) {
          if (W.isPointLight) {
            Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
            continue;
          }
          k.map = new Sn(r.x, r.y, { format: hi, type: Bn, minFilter: Vt, magFilter: Vt, generateMipmaps: !1 }), k.map.texture.name = W.name + ".shadowMap", k.map.depthTexture = new Ui(r.x, r.y, _n), k.map.depthTexture.name = W.name + ".shadowMapDepth", k.map.depthTexture.format = On, k.map.depthTexture.compareFunction = null, k.map.depthTexture.minFilter = It, k.map.depthTexture.magFilter = It;
        } else
          W.isPointLight ? (k.map = new gc(r.x), k.map.depthTexture = new eh(r.x, yn)) : (k.map = new Sn(r.x, r.y), k.map.depthTexture = new Ui(r.x, r.y, yn)), k.map.depthTexture.name = W.name + ".shadowMap", k.map.depthTexture.format = On, this.type === Ur ? (k.map.depthTexture.compareFunction = ne ? ea : js, k.map.depthTexture.minFilter = Vt, k.map.depthTexture.magFilter = Vt) : (k.map.depthTexture.compareFunction = null, k.map.depthTexture.minFilter = It, k.map.depthTexture.magFilter = It);
        k.camera.updateProjectionMatrix();
      }
      const ie = k.map.isWebGLCubeRenderTarget ? 6 : 1;
      for (let ae = 0; ae < ie; ae++) {
        if (k.map.isWebGLCubeRenderTarget)
          n.setRenderTarget(k.map, ae), n.clear();
        else {
          ae === 0 && (n.setRenderTarget(k.map), n.clear());
          const se = k.getViewport(ae);
          s.set(o.x * se.x, o.y * se.y, o.x * se.z, o.y * se.w), F.viewport(s);
        }
        if (W.isPointLight) {
          const se = k.camera, ze = k.matrix, Ie = W.distance || se.far;
          Ie !== se.far && (se.far = Ie, se.updateProjectionMatrix()), Yi.setFromMatrixPosition(W.matrixWorld), se.position.copy(Yi), Bo.copy(se.position), Bo.add(l0[ae]), se.up.copy(c0[ae]), se.lookAt(Bo), se.updateMatrixWorld(), ze.makeTranslation(-Yi.x, -Yi.y, -Yi.z), al.multiplyMatrices(se.projectionMatrix, se.matrixWorldInverse), k._frustum.setFromProjectionMatrix(al, se.coordinateSystem, se.reversedDepth);
        } else
          k.updateMatrices(W);
        i = k.getFrustum(), x(w, v, k.camera, W, this.type);
      }
      k.isPointLightShadow !== !0 && this.type === $i && R(k, v), k.needsUpdate = !1;
    }
    g = this.type, m.needsUpdate = !1, n.setRenderTarget(T, B, I);
  };
  function R(b, w) {
    const v = e.update(M);
    u.defines.VSM_SAMPLES !== b.blurSamples && (u.defines.VSM_SAMPLES = b.blurSamples, p.defines.VSM_SAMPLES = b.blurSamples, u.needsUpdate = !0, p.needsUpdate = !0), b.mapPass === null && (b.mapPass = new Sn(r.x, r.y, { format: hi, type: Bn })), u.uniforms.shadow_pass.value = b.map.depthTexture, u.uniforms.resolution.value = b.mapSize, u.uniforms.radius.value = b.radius, n.setRenderTarget(b.mapPass), n.clear(), n.renderBufferDirect(w, null, v, u, M, null), p.uniforms.shadow_pass.value = b.mapPass.texture, p.uniforms.resolution.value = b.mapSize, p.uniforms.radius.value = b.radius, n.setRenderTarget(b.map), n.clear(), n.renderBufferDirect(w, null, v, p, M, null);
  }
  function C(b, w, v, T) {
    let B = null;
    const I = v.isPointLight === !0 ? b.customDistanceMaterial : b.customDepthMaterial;
    if (I !== void 0)
      B = I;
    else if (B = v.isPointLight === !0 ? c : a, n.localClippingEnabled && w.clipShadows === !0 && Array.isArray(w.clippingPlanes) && w.clippingPlanes.length !== 0 || w.displacementMap && w.displacementScale !== 0 || w.alphaMap && w.alphaTest > 0 || w.map && w.alphaTest > 0 || w.alphaToCoverage === !0) {
      const F = B.uuid, q = w.uuid;
      let Y = l[F];
      Y === void 0 && (Y = {}, l[F] = Y);
      let O = Y[q];
      O === void 0 && (O = B.clone(), Y[q] = O, w.addEventListener("dispose", S)), B = O;
    }
    if (B.visible = w.visible, B.wireframe = w.wireframe, T === $i ? B.side = w.shadowSide !== null ? w.shadowSide : w.side : B.side = w.shadowSide !== null ? w.shadowSide : h[w.side], B.alphaMap = w.alphaMap, B.alphaTest = w.alphaToCoverage === !0 ? 0.5 : w.alphaTest, B.map = w.map, B.clipShadows = w.clipShadows, B.clippingPlanes = w.clippingPlanes, B.clipIntersection = w.clipIntersection, B.displacementMap = w.displacementMap, B.displacementScale = w.displacementScale, B.displacementBias = w.displacementBias, B.wireframeLinewidth = w.wireframeLinewidth, B.linewidth = w.linewidth, v.isPointLight === !0 && B.isMeshDistanceMaterial === !0) {
      const F = n.properties.get(B);
      F.light = v;
    }
    return B;
  }
  function x(b, w, v, T, B) {
    if (b.visible === !1) return;
    if (b.layers.test(w.layers) && (b.isMesh || b.isLine || b.isPoints) && (b.castShadow || b.receiveShadow && B === $i) && (!b.frustumCulled || i.intersectsObject(b))) {
      b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse, b.matrixWorld);
      const q = e.update(b), Y = b.material;
      if (Array.isArray(Y)) {
        const O = q.groups;
        for (let W = 0, k = O.length; W < k; W++) {
          const D = O[W], ne = Y[D.materialIndex];
          if (ne && ne.visible) {
            const ie = C(b, ne, T, B);
            b.onBeforeShadow(n, b, w, v, q, ie, D), n.renderBufferDirect(v, null, q, ie, b, D), b.onAfterShadow(n, b, w, v, q, ie, D);
          }
        }
      } else if (Y.visible) {
        const O = C(b, Y, T, B);
        b.onBeforeShadow(n, b, w, v, q, O, null), n.renderBufferDirect(v, null, q, O, b, null), b.onAfterShadow(n, b, w, v, q, O, null);
      }
    }
    const F = b.children;
    for (let q = 0, Y = F.length; q < Y; q++)
      x(F[q], w, v, T, B);
  }
  function S(b) {
    b.target.removeEventListener("dispose", S);
    for (const v in l) {
      const T = l[v], B = b.target.uuid;
      B in T && (T[B].dispose(), delete T[B]);
    }
  }
}
function h0(n, e) {
  function t() {
    let U = !1;
    const ue = new Ct();
    let te = null;
    const de = new Ct(0, 0, 0, 0);
    return { setMask: function(ge) {
      te !== ge && !U && (n.colorMask(ge, ge, ge, ge), te = ge);
    }, setLocked: function(ge) {
      U = ge;
    }, setClear: function(ge, oe, we, Ae, pt) {
      pt === !0 && (ge *= Ae, oe *= Ae, we *= Ae), ue.set(ge, oe, we, Ae), de.equals(ue) === !1 && (n.clearColor(ge, oe, we, Ae), de.copy(ue));
    }, reset: function() {
      U = !1, te = null, de.set(-1, 0, 0, 0);
    } };
  }
  function i() {
    let U = !1, ue = !1, te = null, de = null, ge = null;
    return { setReversed: function(oe) {
      if (ue !== oe) {
        const we = e.get("EXT_clip_control");
        oe ? we.clipControlEXT(we.LOWER_LEFT_EXT, we.ZERO_TO_ONE_EXT) : we.clipControlEXT(we.LOWER_LEFT_EXT, we.NEGATIVE_ONE_TO_ONE_EXT), ue = oe;
        const Ae = ge;
        ge = null, this.setClear(Ae);
      }
    }, getReversed: function() {
      return ue;
    }, setTest: function(oe) {
      oe ? j(n.DEPTH_TEST) : ye(n.DEPTH_TEST);
    }, setMask: function(oe) {
      te !== oe && !U && (n.depthMask(oe), te = oe);
    }, setFunc: function(oe) {
      if (ue && (oe = Ru[oe]), de !== oe) {
        switch (oe) {
          case Qo:
            n.depthFunc(n.NEVER);
            break;
          case jo:
            n.depthFunc(n.ALWAYS);
            break;
          case es:
            n.depthFunc(n.LESS);
            break;
          case Ii:
            n.depthFunc(n.LEQUAL);
            break;
          case ts:
            n.depthFunc(n.EQUAL);
            break;
          case ns:
            n.depthFunc(n.GEQUAL);
            break;
          case is:
            n.depthFunc(n.GREATER);
            break;
          case rs:
            n.depthFunc(n.NOTEQUAL);
            break;
          default:
            n.depthFunc(n.LEQUAL);
        }
        de = oe;
      }
    }, setLocked: function(oe) {
      U = oe;
    }, setClear: function(oe) {
      ge !== oe && (ge = oe, ue && (oe = 1 - oe), n.clearDepth(oe));
    }, reset: function() {
      U = !1, te = null, de = null, ge = null, ue = !1;
    } };
  }
  function r() {
    let U = !1, ue = null, te = null, de = null, ge = null, oe = null, we = null, Ae = null, pt = null;
    return { setTest: function(Q) {
      U || (Q ? j(n.STENCIL_TEST) : ye(n.STENCIL_TEST));
    }, setMask: function(Q) {
      ue !== Q && !U && (n.stencilMask(Q), ue = Q);
    }, setFunc: function(Q, pe, xe) {
      (te !== Q || de !== pe || ge !== xe) && (n.stencilFunc(Q, pe, xe), te = Q, de = pe, ge = xe);
    }, setOp: function(Q, pe, xe) {
      (oe !== Q || we !== pe || Ae !== xe) && (n.stencilOp(Q, pe, xe), oe = Q, we = pe, Ae = xe);
    }, setLocked: function(Q) {
      U = Q;
    }, setClear: function(Q) {
      pt !== Q && (n.clearStencil(Q), pt = Q);
    }, reset: function() {
      U = !1, ue = null, te = null, de = null, ge = null, oe = null, we = null, Ae = null, pt = null;
    } };
  }
  const o = new t(), s = new i(), a = new r(), c = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap();
  let d = {}, h = {}, u = {}, p = /* @__PURE__ */ new WeakMap(), _ = [], M = null, m = !1, g = null, R = null, C = null, x = null, S = null, b = null, w = null, v = new lt(0, 0, 0), T = 0, B = !1, I = null, F = null, q = null, Y = null, O = null;
  const W = n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let k = !1, D = 0;
  const ne = n.getParameter(n.VERSION);
  ne.indexOf("WebGL") !== -1 ? (D = parseFloat(/^WebGL (\d)/.exec(ne)[1]), k = D >= 1) : ne.indexOf("OpenGL ES") !== -1 && (D = parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]), k = D >= 2);
  let ie = null, ae = {};
  const se = n.getParameter(n.SCISSOR_BOX), ze = n.getParameter(n.VIEWPORT), Ie = new Ct().fromArray(se), Ne = new Ct().fromArray(ze);
  function Z(U, ue, te, de) {
    const ge = new Uint8Array(4), oe = n.createTexture();
    n.bindTexture(U, oe), n.texParameteri(U, n.TEXTURE_MIN_FILTER, n.NEAREST), n.texParameteri(U, n.TEXTURE_MAG_FILTER, n.NEAREST);
    for (let we = 0; we < te; we++)
      U === n.TEXTURE_3D || U === n.TEXTURE_2D_ARRAY ? n.texImage3D(ue, 0, n.RGBA, 1, 1, de, 0, n.RGBA, n.UNSIGNED_BYTE, ge) : n.texImage2D(ue + we, 0, n.RGBA, 1, 1, 0, n.RGBA, n.UNSIGNED_BYTE, ge);
    return oe;
  }
  const ce = {};
  ce[n.TEXTURE_2D] = Z(n.TEXTURE_2D, n.TEXTURE_2D, 1), ce[n.TEXTURE_CUBE_MAP] = Z(n.TEXTURE_CUBE_MAP, n.TEXTURE_CUBE_MAP_POSITIVE_X, 6), ce[n.TEXTURE_2D_ARRAY] = Z(n.TEXTURE_2D_ARRAY, n.TEXTURE_2D_ARRAY, 1, 1), ce[n.TEXTURE_3D] = Z(n.TEXTURE_3D, n.TEXTURE_3D, 1, 1), o.setClear(0, 0, 0, 1), s.setClear(1), a.setClear(0), j(n.DEPTH_TEST), s.setFunc(Ii), it(!1), ht(ca), j(n.CULL_FACE), ke(In);
  function j(U) {
    d[U] !== !0 && (n.enable(U), d[U] = !0);
  }
  function ye(U) {
    d[U] !== !1 && (n.disable(U), d[U] = !1);
  }
  function me(U, ue) {
    return u[U] !== ue ? (n.bindFramebuffer(U, ue), u[U] = ue, U === n.DRAW_FRAMEBUFFER && (u[n.FRAMEBUFFER] = ue), U === n.FRAMEBUFFER && (u[n.DRAW_FRAMEBUFFER] = ue), !0) : !1;
  }
  function P(U, ue) {
    let te = _, de = !1;
    if (U) {
      te = p.get(ue), te === void 0 && (te = [], p.set(ue, te));
      const ge = U.textures;
      if (te.length !== ge.length || te[0] !== n.COLOR_ATTACHMENT0) {
        for (let oe = 0, we = ge.length; oe < we; oe++)
          te[oe] = n.COLOR_ATTACHMENT0 + oe;
        te.length = ge.length, de = !0;
      }
    } else
      te[0] !== n.BACK && (te[0] = n.BACK, de = !0);
    de && n.drawBuffers(te);
  }
  function et(U) {
    return M !== U ? (n.useProgram(U), M = U, !0) : !1;
  }
  const Ve = { [oi]: n.FUNC_ADD, [Qc]: n.FUNC_SUBTRACT, [jc]: n.FUNC_REVERSE_SUBTRACT };
  Ve[eu] = n.MIN, Ve[tu] = n.MAX;
  const Xe = { [nu]: n.ZERO, [iu]: n.ONE, [ru]: n.SRC_COLOR, [Zo]: n.SRC_ALPHA, [uu]: n.SRC_ALPHA_SATURATE, [lu]: n.DST_COLOR, [su]: n.DST_ALPHA, [ou]: n.ONE_MINUS_SRC_COLOR, [Jo]: n.ONE_MINUS_SRC_ALPHA, [cu]: n.ONE_MINUS_DST_COLOR, [au]: n.ONE_MINUS_DST_ALPHA, [hu]: n.CONSTANT_COLOR, [du]: n.ONE_MINUS_CONSTANT_COLOR, [fu]: n.CONSTANT_ALPHA, [pu]: n.ONE_MINUS_CONSTANT_ALPHA };
  function ke(U, ue, te, de, ge, oe, we, Ae, pt, Q) {
    if (U === In) {
      m === !0 && (ye(n.BLEND), m = !1);
      return;
    }
    if (m === !1 && (j(n.BLEND), m = !0), U !== Jc) {
      if (U !== g || Q !== B) {
        if ((R !== oi || S !== oi) && (n.blendEquation(n.FUNC_ADD), R = oi, S = oi), Q)
          switch (U) {
            case ci:
              n.blendFuncSeparate(n.ONE, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
              break;
            case $o:
              n.blendFunc(n.ONE, n.ONE);
              break;
            case ua:
              n.blendFuncSeparate(n.ZERO, n.ONE_MINUS_SRC_COLOR, n.ZERO, n.ONE);
              break;
            case ha:
              n.blendFuncSeparate(n.DST_COLOR, n.ONE_MINUS_SRC_ALPHA, n.ZERO, n.ONE);
              break;
            default:
              at("WebGLState: Invalid blending: ", U);
              break;
          }
        else
          switch (U) {
            case ci:
              n.blendFuncSeparate(n.SRC_ALPHA, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
              break;
            case $o:
              n.blendFuncSeparate(n.SRC_ALPHA, n.ONE, n.ONE, n.ONE);
              break;
            case ua:
              at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
              break;
            case ha:
              at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
              break;
            default:
              at("WebGLState: Invalid blending: ", U);
              break;
          }
        C = null, x = null, b = null, w = null, v.set(0, 0, 0), T = 0, g = U, B = Q;
      }
      return;
    }
    ge = ge || ue, oe = oe || te, we = we || de, (ue !== R || ge !== S) && (n.blendEquationSeparate(Ve[ue], Ve[ge]), R = ue, S = ge), (te !== C || de !== x || oe !== b || we !== w) && (n.blendFuncSeparate(Xe[te], Xe[de], Xe[oe], Xe[we]), C = te, x = de, b = oe, w = we), (Ae.equals(v) === !1 || pt !== T) && (n.blendColor(Ae.r, Ae.g, Ae.b, pt), v.copy(Ae), T = pt), g = U, B = !1;
  }
  function qe(U, ue) {
    U.side === Dn ? ye(n.CULL_FACE) : j(n.CULL_FACE);
    let te = U.side === qt;
    ue && (te = !te), it(te), U.blending === ci && U.transparent === !1 ? ke(In) : ke(U.blending, U.blendEquation, U.blendSrc, U.blendDst, U.blendEquationAlpha, U.blendSrcAlpha, U.blendDstAlpha, U.blendColor, U.blendAlpha, U.premultipliedAlpha), s.setFunc(U.depthFunc), s.setTest(U.depthTest), s.setMask(U.depthWrite), o.setMask(U.colorWrite);
    const de = U.stencilWrite;
    a.setTest(de), de && (a.setMask(U.stencilWriteMask), a.setFunc(U.stencilFunc, U.stencilRef, U.stencilFuncMask), a.setOp(U.stencilFail, U.stencilZFail, U.stencilZPass)), ct(U.polygonOffset, U.polygonOffsetFactor, U.polygonOffsetUnits), U.alphaToCoverage === !0 ? j(n.SAMPLE_ALPHA_TO_COVERAGE) : ye(n.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function it(U) {
    I !== U && (U ? n.frontFace(n.CW) : n.frontFace(n.CCW), I = U);
  }
  function ht(U) {
    U !== Kc ? (j(n.CULL_FACE), U !== F && (U === ca ? n.cullFace(n.BACK) : U === $c ? n.cullFace(n.FRONT) : n.cullFace(n.FRONT_AND_BACK))) : ye(n.CULL_FACE), F = U;
  }
  function ft(U) {
    U !== q && (k && n.lineWidth(U), q = U);
  }
  function ct(U, ue, te) {
    U ? (j(n.POLYGON_OFFSET_FILL), (Y !== ue || O !== te) && (Y = ue, O = te, s.getReversed() && (ue = -ue), n.polygonOffset(ue, te))) : ye(n.POLYGON_OFFSET_FILL);
  }
  function ut(U) {
    U ? j(n.SCISSOR_TEST) : ye(n.SCISSOR_TEST);
  }
  function Qe(U) {
    U === void 0 && (U = n.TEXTURE0 + W - 1), ie !== U && (n.activeTexture(U), ie = U);
  }
  function L(U, ue, te) {
    te === void 0 && (ie === null ? te = n.TEXTURE0 + W - 1 : te = ie);
    let de = ae[te];
    de === void 0 && (de = { type: void 0, texture: void 0 }, ae[te] = de), (de.type !== U || de.texture !== ue) && (ie !== te && (n.activeTexture(te), ie = te), n.bindTexture(U, ue || ce[U]), de.type = U, de.texture = ue);
  }
  function dt() {
    const U = ae[ie];
    U !== void 0 && U.type !== void 0 && (n.bindTexture(U.type, null), U.type = void 0, U.texture = void 0);
  }
  function Ze() {
    try {
      n.compressedTexImage2D(...arguments);
    } catch (U) {
      at("WebGLState:", U);
    }
  }
  function y() {
    try {
      n.compressedTexImage3D(...arguments);
    } catch (U) {
      at("WebGLState:", U);
    }
  }
  function f() {
    try {
      n.texSubImage2D(...arguments);
    } catch (U) {
      at("WebGLState:", U);
    }
  }
  function A() {
    try {
      n.texSubImage3D(...arguments);
    } catch (U) {
      at("WebGLState:", U);
    }
  }
  function N() {
    try {
      n.compressedTexSubImage2D(...arguments);
    } catch (U) {
      at("WebGLState:", U);
    }
  }
  function V() {
    try {
      n.compressedTexSubImage3D(...arguments);
    } catch (U) {
      at("WebGLState:", U);
    }
  }
  function ee() {
    try {
      n.texStorage2D(...arguments);
    } catch (U) {
      at("WebGLState:", U);
    }
  }
  function re() {
    try {
      n.texStorage3D(...arguments);
    } catch (U) {
      at("WebGLState:", U);
    }
  }
  function H() {
    try {
      n.texImage2D(...arguments);
    } catch (U) {
      at("WebGLState:", U);
    }
  }
  function J() {
    try {
      n.texImage3D(...arguments);
    } catch (U) {
      at("WebGLState:", U);
    }
  }
  function le(U) {
    return h[U] !== void 0 ? h[U] : n.getParameter(U);
  }
  function ve(U, ue) {
    h[U] !== ue && (n.pixelStorei(U, ue), h[U] = ue);
  }
  function he(U) {
    Ie.equals(U) === !1 && (n.scissor(U.x, U.y, U.z, U.w), Ie.copy(U));
  }
  function fe(U) {
    Ne.equals(U) === !1 && (n.viewport(U.x, U.y, U.z, U.w), Ne.copy(U));
  }
  function Ee(U, ue) {
    let te = l.get(ue);
    te === void 0 && (te = /* @__PURE__ */ new WeakMap(), l.set(ue, te));
    let de = te.get(U);
    de === void 0 && (de = n.getUniformBlockIndex(ue, U.name), te.set(U, de));
  }
  function Re(U, ue) {
    const de = l.get(ue).get(U);
    c.get(ue) !== de && (n.uniformBlockBinding(ue, de, U.__bindingPointIndex), c.set(ue, de));
  }
  function Ue() {
    n.disable(n.BLEND), n.disable(n.CULL_FACE), n.disable(n.DEPTH_TEST), n.disable(n.POLYGON_OFFSET_FILL), n.disable(n.SCISSOR_TEST), n.disable(n.STENCIL_TEST), n.disable(n.SAMPLE_ALPHA_TO_COVERAGE), n.blendEquation(n.FUNC_ADD), n.blendFunc(n.ONE, n.ZERO), n.blendFuncSeparate(n.ONE, n.ZERO, n.ONE, n.ZERO), n.blendColor(0, 0, 0, 0), n.colorMask(!0, !0, !0, !0), n.clearColor(0, 0, 0, 0), n.depthMask(!0), n.depthFunc(n.LESS), s.setReversed(!1), n.clearDepth(1), n.stencilMask(4294967295), n.stencilFunc(n.ALWAYS, 0, 4294967295), n.stencilOp(n.KEEP, n.KEEP, n.KEEP), n.clearStencil(0), n.cullFace(n.BACK), n.frontFace(n.CCW), n.polygonOffset(0, 0), n.activeTexture(n.TEXTURE0), n.bindFramebuffer(n.FRAMEBUFFER, null), n.bindFramebuffer(n.DRAW_FRAMEBUFFER, null), n.bindFramebuffer(n.READ_FRAMEBUFFER, null), n.useProgram(null), n.lineWidth(1), n.scissor(0, 0, n.canvas.width, n.canvas.height), n.viewport(0, 0, n.canvas.width, n.canvas.height), n.pixelStorei(n.PACK_ALIGNMENT, 4), n.pixelStorei(n.UNPACK_ALIGNMENT, 4), n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, !1), n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, n.BROWSER_DEFAULT_WEBGL), n.pixelStorei(n.PACK_ROW_LENGTH, 0), n.pixelStorei(n.PACK_SKIP_PIXELS, 0), n.pixelStorei(n.PACK_SKIP_ROWS, 0), n.pixelStorei(n.UNPACK_ROW_LENGTH, 0), n.pixelStorei(n.UNPACK_IMAGE_HEIGHT, 0), n.pixelStorei(n.UNPACK_SKIP_PIXELS, 0), n.pixelStorei(n.UNPACK_SKIP_ROWS, 0), n.pixelStorei(n.UNPACK_SKIP_IMAGES, 0), d = {}, h = {}, ie = null, ae = {}, u = {}, p = /* @__PURE__ */ new WeakMap(), _ = [], M = null, m = !1, g = null, R = null, C = null, x = null, S = null, b = null, w = null, v = new lt(0, 0, 0), T = 0, B = !1, I = null, F = null, q = null, Y = null, O = null, Ie.set(0, 0, n.canvas.width, n.canvas.height), Ne.set(0, 0, n.canvas.width, n.canvas.height), o.reset(), s.reset(), a.reset();
  }
  return { buffers: { color: o, depth: s, stencil: a }, enable: j, disable: ye, bindFramebuffer: me, drawBuffers: P, useProgram: et, setBlending: ke, setMaterial: qe, setFlipSided: it, setCullFace: ht, setLineWidth: ft, setPolygonOffset: ct, setScissorTest: ut, activeTexture: Qe, bindTexture: L, unbindTexture: dt, compressedTexImage2D: Ze, compressedTexImage3D: y, texImage2D: H, texImage3D: J, pixelStorei: ve, getParameter: le, updateUBOMapping: Ee, uniformBlockBinding: Re, texStorage2D: ee, texStorage3D: re, texSubImage2D: f, texSubImage3D: A, compressedTexSubImage2D: N, compressedTexSubImage3D: V, scissor: he, viewport: fe, reset: Ue };
}
function d0(n, e, t, i, r, o, s) {
  const a = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), l = new Be(), d = /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new Set();
  let u;
  const p = /* @__PURE__ */ new WeakMap();
  let _ = !1;
  try {
    _ = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function M(y, f) {
    return _ ? new OffscreenCanvas(y, f) : Yr("canvas");
  }
  function m(y, f, A) {
    let N = 1;
    const V = Ze(y);
    if ((V.width > A || V.height > A) && (N = A / Math.max(V.width, V.height)), N < 1)
      if (typeof HTMLImageElement < "u" && y instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && y instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && y instanceof ImageBitmap || typeof VideoFrame < "u" && y instanceof VideoFrame) {
        const ee = Math.floor(N * V.width), re = Math.floor(N * V.height);
        u === void 0 && (u = M(ee, re));
        const H = f ? M(ee, re) : u;
        return H.width = ee, H.height = re, H.getContext("2d").drawImage(y, 0, 0, ee, re), Ge("WebGLRenderer: Texture has been resized from (" + V.width + "x" + V.height + ") to (" + ee + "x" + re + ")."), H;
      } else
        return "data" in y && Ge("WebGLRenderer: Image in DataTexture is too big (" + V.width + "x" + V.height + ")."), y;
    return y;
  }
  function g(y) {
    return y.generateMipmaps;
  }
  function R(y) {
    n.generateMipmap(y);
  }
  function C(y) {
    return y.isWebGLCubeRenderTarget ? n.TEXTURE_CUBE_MAP : y.isWebGL3DRenderTarget ? n.TEXTURE_3D : y.isWebGLArrayRenderTarget || y.isCompressedArrayTexture ? n.TEXTURE_2D_ARRAY : n.TEXTURE_2D;
  }
  function x(y, f, A, N, V, ee = !1) {
    if (y !== null) {
      if (n[y] !== void 0) return n[y];
      Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + y + "'");
    }
    let re;
    N && (re = e.get("EXT_texture_norm16"), re || Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
    let H = f;
    if (f === n.RED && (A === n.FLOAT && (H = n.R32F), A === n.HALF_FLOAT && (H = n.R16F), A === n.UNSIGNED_BYTE && (H = n.R8), A === n.UNSIGNED_SHORT && re && (H = re.R16_EXT), A === n.SHORT && re && (H = re.R16_SNORM_EXT)), f === n.RED_INTEGER && (A === n.UNSIGNED_BYTE && (H = n.R8UI), A === n.UNSIGNED_SHORT && (H = n.R16UI), A === n.UNSIGNED_INT && (H = n.R32UI), A === n.BYTE && (H = n.R8I), A === n.SHORT && (H = n.R16I), A === n.INT && (H = n.R32I)), f === n.RG && (A === n.FLOAT && (H = n.RG32F), A === n.HALF_FLOAT && (H = n.RG16F), A === n.UNSIGNED_BYTE && (H = n.RG8), A === n.UNSIGNED_SHORT && re && (H = re.RG16_EXT), A === n.SHORT && re && (H = re.RG16_SNORM_EXT)), f === n.RG_INTEGER && (A === n.UNSIGNED_BYTE && (H = n.RG8UI), A === n.UNSIGNED_SHORT && (H = n.RG16UI), A === n.UNSIGNED_INT && (H = n.RG32UI), A === n.BYTE && (H = n.RG8I), A === n.SHORT && (H = n.RG16I), A === n.INT && (H = n.RG32I)), f === n.RGB_INTEGER && (A === n.UNSIGNED_BYTE && (H = n.RGB8UI), A === n.UNSIGNED_SHORT && (H = n.RGB16UI), A === n.UNSIGNED_INT && (H = n.RGB32UI), A === n.BYTE && (H = n.RGB8I), A === n.SHORT && (H = n.RGB16I), A === n.INT && (H = n.RGB32I)), f === n.RGBA_INTEGER && (A === n.UNSIGNED_BYTE && (H = n.RGBA8UI), A === n.UNSIGNED_SHORT && (H = n.RGBA16UI), A === n.UNSIGNED_INT && (H = n.RGBA32UI), A === n.BYTE && (H = n.RGBA8I), A === n.SHORT && (H = n.RGBA16I), A === n.INT && (H = n.RGBA32I)), f === n.RGB && (A === n.UNSIGNED_SHORT && re && (H = re.RGB16_EXT), A === n.SHORT && re && (H = re.RGB16_SNORM_EXT), A === n.UNSIGNED_INT_5_9_9_9_REV && (H = n.RGB9_E5), A === n.UNSIGNED_INT_10F_11F_11F_REV && (H = n.R11F_G11F_B10F)), f === n.RGBA) {
      const J = ee ? qr : ot.getTransfer(V);
      A === n.FLOAT && (H = n.RGBA32F), A === n.HALF_FLOAT && (H = n.RGBA16F), A === n.UNSIGNED_BYTE && (H = J === mt ? n.SRGB8_ALPHA8 : n.RGBA8), A === n.UNSIGNED_SHORT && re && (H = re.RGBA16_EXT), A === n.SHORT && re && (H = re.RGBA16_SNORM_EXT), A === n.UNSIGNED_SHORT_4_4_4_4 && (H = n.RGBA4), A === n.UNSIGNED_SHORT_5_5_5_1 && (H = n.RGB5_A1);
    }
    return (H === n.R16F || H === n.R32F || H === n.RG16F || H === n.RG32F || H === n.RGBA16F || H === n.RGBA32F) && e.get("EXT_color_buffer_float"), H;
  }
  function S(y, f) {
    let A;
    return y ? f === null || f === yn || f === er ? A = n.DEPTH24_STENCIL8 : f === _n ? A = n.DEPTH32F_STENCIL8 : f === ji && (A = n.DEPTH24_STENCIL8, Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : f === null || f === yn || f === er ? A = n.DEPTH_COMPONENT24 : f === _n ? A = n.DEPTH_COMPONENT32F : f === ji && (A = n.DEPTH_COMPONENT16), A;
  }
  function b(y, f) {
    return g(y) === !0 || y.isFramebufferTexture && y.minFilter !== It && y.minFilter !== Vt ? Math.log2(Math.max(f.width, f.height)) + 1 : y.mipmaps !== void 0 && y.mipmaps.length > 0 ? y.mipmaps.length : y.isCompressedTexture && Array.isArray(y.image) ? f.mipmaps.length : 1;
  }
  function w(y) {
    const f = y.target;
    f.removeEventListener("dispose", w), T(f), f.isVideoTexture && d.delete(f), f.isHTMLTexture && h.delete(f);
  }
  function v(y) {
    const f = y.target;
    f.removeEventListener("dispose", v), I(f);
  }
  function T(y) {
    const f = i.get(y);
    if (f.__webglInit === void 0) return;
    const A = y.source, N = p.get(A);
    if (N) {
      const V = N[f.__cacheKey];
      V.usedTimes--, V.usedTimes === 0 && B(y), Object.keys(N).length === 0 && p.delete(A);
    }
    i.remove(y);
  }
  function B(y) {
    const f = i.get(y);
    n.deleteTexture(f.__webglTexture);
    const A = y.source, N = p.get(A);
    delete N[f.__cacheKey], s.memory.textures--;
  }
  function I(y) {
    const f = i.get(y);
    if (y.depthTexture && (y.depthTexture.dispose(), i.remove(y.depthTexture)), y.isWebGLCubeRenderTarget)
      for (let N = 0; N < 6; N++) {
        if (Array.isArray(f.__webglFramebuffer[N]))
          for (let V = 0; V < f.__webglFramebuffer[N].length; V++) n.deleteFramebuffer(f.__webglFramebuffer[N][V]);
        else
          n.deleteFramebuffer(f.__webglFramebuffer[N]);
        f.__webglDepthbuffer && n.deleteRenderbuffer(f.__webglDepthbuffer[N]);
      }
    else {
      if (Array.isArray(f.__webglFramebuffer))
        for (let N = 0; N < f.__webglFramebuffer.length; N++) n.deleteFramebuffer(f.__webglFramebuffer[N]);
      else
        n.deleteFramebuffer(f.__webglFramebuffer);
      if (f.__webglDepthbuffer && n.deleteRenderbuffer(f.__webglDepthbuffer), f.__webglMultisampledFramebuffer && n.deleteFramebuffer(f.__webglMultisampledFramebuffer), f.__webglColorRenderbuffer)
        for (let N = 0; N < f.__webglColorRenderbuffer.length; N++)
          f.__webglColorRenderbuffer[N] && n.deleteRenderbuffer(f.__webglColorRenderbuffer[N]);
      f.__webglDepthRenderbuffer && n.deleteRenderbuffer(f.__webglDepthRenderbuffer);
    }
    const A = y.textures;
    for (let N = 0, V = A.length; N < V; N++) {
      const ee = i.get(A[N]);
      ee.__webglTexture && (n.deleteTexture(ee.__webglTexture), s.memory.textures--), i.remove(A[N]);
    }
    i.remove(y);
  }
  let F = 0;
  function q() {
    F = 0;
  }
  function Y() {
    return F;
  }
  function O(y) {
    F = y;
  }
  function W() {
    const y = F;
    return y >= r.maxTextures && Ge("WebGLTextures: Trying to use " + y + " texture units while this GPU supports only " + r.maxTextures), F += 1, y;
  }
  function k(y) {
    const f = [];
    return f.push(y.wrapS), f.push(y.wrapT), f.push(y.wrapR || 0), f.push(y.magFilter), f.push(y.minFilter), f.push(y.anisotropy), f.push(y.internalFormat), f.push(y.format), f.push(y.type), f.push(y.generateMipmaps), f.push(y.premultiplyAlpha), f.push(y.flipY), f.push(y.unpackAlignment), f.push(y.colorSpace), f.join();
  }
  function D(y, f) {
    const A = i.get(y);
    if (y.isVideoTexture && L(y), y.isRenderTargetTexture === !1 && y.isExternalTexture !== !0 && y.version > 0 && A.__version !== y.version) {
      const N = y.image;
      if (N === null)
        Ge("WebGLRenderer: Texture marked for update but no image data found.");
      else if (N.complete === !1)
        Ge("WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        ye(A, y, f);
        return;
      }
    } else y.isExternalTexture && (A.__webglTexture = y.sourceTexture ? y.sourceTexture : null);
    t.bindTexture(n.TEXTURE_2D, A.__webglTexture, n.TEXTURE0 + f);
  }
  function ne(y, f) {
    const A = i.get(y);
    if (y.isRenderTargetTexture === !1 && y.version > 0 && A.__version !== y.version) {
      ye(A, y, f);
      return;
    } else y.isExternalTexture && (A.__webglTexture = y.sourceTexture ? y.sourceTexture : null);
    t.bindTexture(n.TEXTURE_2D_ARRAY, A.__webglTexture, n.TEXTURE0 + f);
  }
  function ie(y, f) {
    const A = i.get(y);
    if (y.isRenderTargetTexture === !1 && y.version > 0 && A.__version !== y.version) {
      ye(A, y, f);
      return;
    }
    t.bindTexture(n.TEXTURE_3D, A.__webglTexture, n.TEXTURE0 + f);
  }
  function ae(y, f) {
    const A = i.get(y);
    if (y.isCubeDepthTexture !== !0 && y.version > 0 && A.__version !== y.version) {
      me(A, y, f);
      return;
    }
    t.bindTexture(n.TEXTURE_CUBE_MAP, A.__webglTexture, n.TEXTURE0 + f);
  }
  const se = { [os]: n.REPEAT, [Ln]: n.CLAMP_TO_EDGE, [ss]: n.MIRRORED_REPEAT }, ze = { [It]: n.NEAREST, [vu]: n.NEAREST_MIPMAP_NEAREST, [sr]: n.NEAREST_MIPMAP_LINEAR, [Vt]: n.LINEAR, [io]: n.LINEAR_MIPMAP_NEAREST, [ai]: n.LINEAR_MIPMAP_LINEAR }, Ie = { [xu]: n.NEVER, [bu]: n.ALWAYS, [Su]: n.LESS, [js]: n.LEQUAL, [Mu]: n.EQUAL, [ea]: n.GEQUAL, [yu]: n.GREATER, [Au]: n.NOTEQUAL };
  function Ne(y, f) {
    if (f.type === _n && e.has("OES_texture_float_linear") === !1 && (f.magFilter === Vt || f.magFilter === io || f.magFilter === sr || f.magFilter === ai || f.minFilter === Vt || f.minFilter === io || f.minFilter === sr || f.minFilter === ai) && Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), n.texParameteri(y, n.TEXTURE_WRAP_S, se[f.wrapS]), n.texParameteri(y, n.TEXTURE_WRAP_T, se[f.wrapT]), (y === n.TEXTURE_3D || y === n.TEXTURE_2D_ARRAY) && n.texParameteri(y, n.TEXTURE_WRAP_R, se[f.wrapR]), n.texParameteri(y, n.TEXTURE_MAG_FILTER, ze[f.magFilter]), n.texParameteri(y, n.TEXTURE_MIN_FILTER, ze[f.minFilter]), f.compareFunction && (n.texParameteri(y, n.TEXTURE_COMPARE_MODE, n.COMPARE_REF_TO_TEXTURE), n.texParameteri(y, n.TEXTURE_COMPARE_FUNC, Ie[f.compareFunction])), e.has("EXT_texture_filter_anisotropic") === !0) {
      if (f.magFilter === It || f.minFilter !== sr && f.minFilter !== ai || f.type === _n && e.has("OES_texture_float_linear") === !1) return;
      if (f.anisotropy > 1 || i.get(f).__currentAnisotropy) {
        const A = e.get("EXT_texture_filter_anisotropic");
        n.texParameterf(y, A.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(f.anisotropy, r.getMaxAnisotropy())), i.get(f).__currentAnisotropy = f.anisotropy;
      }
    }
  }
  function Z(y, f) {
    let A = !1;
    y.__webglInit === void 0 && (y.__webglInit = !0, f.addEventListener("dispose", w));
    const N = f.source;
    let V = p.get(N);
    V === void 0 && (V = {}, p.set(N, V));
    const ee = k(f);
    if (ee !== y.__cacheKey) {
      V[ee] === void 0 && (V[ee] = { texture: n.createTexture(), usedTimes: 0 }, s.memory.textures++, A = !0), V[ee].usedTimes++;
      const re = V[y.__cacheKey];
      re !== void 0 && (V[y.__cacheKey].usedTimes--, re.usedTimes === 0 && B(f)), y.__cacheKey = ee, y.__webglTexture = V[ee].texture;
    }
    return A;
  }
  function ce(y, f, A) {
    return Math.floor(Math.floor(y / A) / f);
  }
  function j(y, f, A, N) {
    const ee = y.updateRanges;
    if (ee.length === 0)
      t.texSubImage2D(n.TEXTURE_2D, 0, 0, 0, f.width, f.height, A, N, f.data);
    else {
      ee.sort((ve, he) => ve.start - he.start);
      let re = 0;
      for (let ve = 1; ve < ee.length; ve++) {
        const he = ee[re], fe = ee[ve], Ee = he.start + he.count, Re = ce(fe.start, f.width, 4), Ue = ce(he.start, f.width, 4);
        fe.start <= Ee + 1 && Re === Ue && ce(fe.start + fe.count - 1, f.width, 4) === Re ? he.count = Math.max(he.count, fe.start + fe.count - he.start) : (++re, ee[re] = fe);
      }
      ee.length = re + 1;
      const H = t.getParameter(n.UNPACK_ROW_LENGTH), J = t.getParameter(n.UNPACK_SKIP_PIXELS), le = t.getParameter(n.UNPACK_SKIP_ROWS);
      t.pixelStorei(n.UNPACK_ROW_LENGTH, f.width);
      for (let ve = 0, he = ee.length; ve < he; ve++) {
        const fe = ee[ve], Ee = Math.floor(fe.start / 4), Re = Math.ceil(fe.count / 4), Ue = Ee % f.width, U = Math.floor(Ee / f.width), ue = Re, te = 1;
        t.pixelStorei(n.UNPACK_SKIP_PIXELS, Ue), t.pixelStorei(n.UNPACK_SKIP_ROWS, U), t.texSubImage2D(n.TEXTURE_2D, 0, Ue, U, ue, te, A, N, f.data);
      }
      y.clearUpdateRanges(), t.pixelStorei(n.UNPACK_ROW_LENGTH, H), t.pixelStorei(n.UNPACK_SKIP_PIXELS, J), t.pixelStorei(n.UNPACK_SKIP_ROWS, le);
    }
  }
  function ye(y, f, A) {
    let N = n.TEXTURE_2D;
    (f.isDataArrayTexture || f.isCompressedArrayTexture) && (N = n.TEXTURE_2D_ARRAY), f.isData3DTexture && (N = n.TEXTURE_3D);
    const V = Z(y, f), ee = f.source;
    t.bindTexture(N, y.__webglTexture, n.TEXTURE0 + A);
    const re = i.get(ee);
    if (ee.version !== re.__version || V === !0) {
      if (t.activeTexture(n.TEXTURE0 + A), (typeof ImageBitmap < "u" && f.image instanceof ImageBitmap) === !1) {
        const te = ot.getPrimaries(ot.workingColorSpace), de = f.colorSpace === Jn ? null : ot.getPrimaries(f.colorSpace), ge = f.colorSpace === Jn || te === de ? n.NONE : n.BROWSER_DEFAULT_WEBGL;
        t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, f.flipY), t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, f.premultiplyAlpha), t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, ge);
      }
      t.pixelStorei(n.UNPACK_ALIGNMENT, f.unpackAlignment);
      let J = m(f.image, !1, r.maxTextureSize);
      J = dt(f, J);
      const le = o.convert(f.format, f.colorSpace), ve = o.convert(f.type);
      let he = x(f.internalFormat, le, ve, f.normalized, f.colorSpace, f.isVideoTexture);
      Ne(N, f);
      let fe;
      const Ee = f.mipmaps, Re = f.isVideoTexture !== !0, Ue = re.__version === void 0 || V === !0, U = ee.dataReady, ue = b(f, J);
      if (f.isDepthTexture)
        he = S(f.format === li, f.type), Ue && (Re ? t.texStorage2D(n.TEXTURE_2D, 1, he, J.width, J.height) : t.texImage2D(n.TEXTURE_2D, 0, he, J.width, J.height, 0, le, ve, null));
      else if (f.isDataTexture)
        if (Ee.length > 0) {
          Re && Ue && t.texStorage2D(n.TEXTURE_2D, ue, he, Ee[0].width, Ee[0].height);
          for (let te = 0, de = Ee.length; te < de; te++)
            fe = Ee[te], Re ? U && t.texSubImage2D(n.TEXTURE_2D, te, 0, 0, fe.width, fe.height, le, ve, fe.data) : t.texImage2D(n.TEXTURE_2D, te, he, fe.width, fe.height, 0, le, ve, fe.data);
          f.generateMipmaps = !1;
        } else
          Re ? (Ue && t.texStorage2D(n.TEXTURE_2D, ue, he, J.width, J.height), U && j(f, J, le, ve)) : t.texImage2D(n.TEXTURE_2D, 0, he, J.width, J.height, 0, le, ve, J.data);
      else if (f.isCompressedTexture)
        if (f.isCompressedArrayTexture) {
          Re && Ue && t.texStorage3D(n.TEXTURE_2D_ARRAY, ue, he, Ee[0].width, Ee[0].height, J.depth);
          for (let te = 0, de = Ee.length; te < de; te++)
            if (fe = Ee[te], f.format !== hn)
              if (le !== null)
                if (Re) {
                  if (U)
                    if (f.layerUpdates.size > 0) {
                      const ge = Oa(fe.width, fe.height, f.format, f.type);
                      for (const oe of f.layerUpdates) {
                        const we = fe.data.subarray(oe * ge / fe.data.BYTES_PER_ELEMENT, (oe + 1) * ge / fe.data.BYTES_PER_ELEMENT);
                        t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY, te, 0, 0, oe, fe.width, fe.height, 1, le, we);
                      }
                      f.clearLayerUpdates();
                    } else
                      t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY, te, 0, 0, 0, fe.width, fe.height, J.depth, le, fe.data);
                } else
                  t.compressedTexImage3D(n.TEXTURE_2D_ARRAY, te, he, fe.width, fe.height, J.depth, 0, fe.data, 0, 0);
              else
                Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              Re ? U && t.texSubImage3D(n.TEXTURE_2D_ARRAY, te, 0, 0, 0, fe.width, fe.height, J.depth, le, ve, fe.data) : t.texImage3D(n.TEXTURE_2D_ARRAY, te, he, fe.width, fe.height, J.depth, 0, le, ve, fe.data);
        } else {
          Re && Ue && t.texStorage2D(n.TEXTURE_2D, ue, he, Ee[0].width, Ee[0].height);
          for (let te = 0, de = Ee.length; te < de; te++)
            fe = Ee[te], f.format !== hn ? le !== null ? Re ? U && t.compressedTexSubImage2D(n.TEXTURE_2D, te, 0, 0, fe.width, fe.height, le, fe.data) : t.compressedTexImage2D(n.TEXTURE_2D, te, he, fe.width, fe.height, 0, fe.data) : Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : Re ? U && t.texSubImage2D(n.TEXTURE_2D, te, 0, 0, fe.width, fe.height, le, ve, fe.data) : t.texImage2D(n.TEXTURE_2D, te, he, fe.width, fe.height, 0, le, ve, fe.data);
        }
      else if (f.isDataArrayTexture)
        if (Re) {
          if (Ue && t.texStorage3D(n.TEXTURE_2D_ARRAY, ue, he, J.width, J.height, J.depth), U)
            if (f.layerUpdates.size > 0) {
              const te = Oa(J.width, J.height, f.format, f.type);
              for (const de of f.layerUpdates) {
                const ge = J.data.subarray(de * te / J.data.BYTES_PER_ELEMENT, (de + 1) * te / J.data.BYTES_PER_ELEMENT);
                t.texSubImage3D(n.TEXTURE_2D_ARRAY, 0, 0, 0, de, J.width, J.height, 1, le, ve, ge);
              }
              f.clearLayerUpdates();
            } else
              t.texSubImage3D(n.TEXTURE_2D_ARRAY, 0, 0, 0, 0, J.width, J.height, J.depth, le, ve, J.data);
        } else
          t.texImage3D(n.TEXTURE_2D_ARRAY, 0, he, J.width, J.height, J.depth, 0, le, ve, J.data);
      else if (f.isData3DTexture)
        Re ? (Ue && t.texStorage3D(n.TEXTURE_3D, ue, he, J.width, J.height, J.depth), U && t.texSubImage3D(n.TEXTURE_3D, 0, 0, 0, 0, J.width, J.height, J.depth, le, ve, J.data)) : t.texImage3D(n.TEXTURE_3D, 0, he, J.width, J.height, J.depth, 0, le, ve, J.data);
      else if (f.isFramebufferTexture) {
        if (Ue)
          if (Re)
            t.texStorage2D(n.TEXTURE_2D, ue, he, J.width, J.height);
          else {
            let te = J.width, de = J.height;
            for (let ge = 0; ge < ue; ge++)
              t.texImage2D(n.TEXTURE_2D, ge, he, te, de, 0, le, ve, null), te >>= 1, de >>= 1;
          }
      } else if (f.isHTMLTexture) {
        if ("texElementImage2D" in n) {
          const te = n.canvas;
          if (te.hasAttribute("layoutsubtree") || te.setAttribute("layoutsubtree", "true"), J.parentNode !== te) {
            te.appendChild(J), h.add(f), te.onpaint = (de) => {
              const ge = de.changedElements;
              for (const oe of h)
                ge.includes(oe.image) && (oe.needsUpdate = !0);
            }, te.requestPaint();
            return;
          }
          if (n.texElementImage2D.length === 3)
            n.texElementImage2D(n.TEXTURE_2D, n.RGBA8, J);
          else {
            const ge = n.RGBA, oe = n.RGBA, we = n.UNSIGNED_BYTE;
            n.texElementImage2D(n.TEXTURE_2D, 0, ge, oe, we, J);
          }
          n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
        }
      } else if (Ee.length > 0) {
        if (Re && Ue) {
          const te = Ze(Ee[0]);
          t.texStorage2D(n.TEXTURE_2D, ue, he, te.width, te.height);
        }
        for (let te = 0, de = Ee.length; te < de; te++)
          fe = Ee[te], Re ? U && t.texSubImage2D(n.TEXTURE_2D, te, 0, 0, le, ve, fe) : t.texImage2D(n.TEXTURE_2D, te, he, le, ve, fe);
        f.generateMipmaps = !1;
      } else if (Re) {
        if (Ue) {
          const te = Ze(J);
          t.texStorage2D(n.TEXTURE_2D, ue, he, te.width, te.height);
        }
        U && t.texSubImage2D(n.TEXTURE_2D, 0, 0, 0, le, ve, J);
      } else
        t.texImage2D(n.TEXTURE_2D, 0, he, le, ve, J);
      g(f) && R(N), re.__version = ee.version, f.onUpdate && f.onUpdate(f);
    }
    y.__version = f.version;
  }
  function me(y, f, A) {
    if (f.image.length !== 6) return;
    const N = Z(y, f), V = f.source;
    t.bindTexture(n.TEXTURE_CUBE_MAP, y.__webglTexture, n.TEXTURE0 + A);
    const ee = i.get(V);
    if (V.version !== ee.__version || N === !0) {
      t.activeTexture(n.TEXTURE0 + A);
      const re = ot.getPrimaries(ot.workingColorSpace), H = f.colorSpace === Jn ? null : ot.getPrimaries(f.colorSpace), J = f.colorSpace === Jn || re === H ? n.NONE : n.BROWSER_DEFAULT_WEBGL;
      t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, f.flipY), t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, f.premultiplyAlpha), t.pixelStorei(n.UNPACK_ALIGNMENT, f.unpackAlignment), t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, J);
      const le = f.isCompressedTexture || f.image[0].isCompressedTexture, ve = f.image[0] && f.image[0].isDataTexture, he = [];
      for (let oe = 0; oe < 6; oe++)
        !le && !ve ? he[oe] = m(f.image[oe], !0, r.maxCubemapSize) : he[oe] = ve ? f.image[oe].image : f.image[oe], he[oe] = dt(f, he[oe]);
      const fe = he[0], Ee = o.convert(f.format, f.colorSpace), Re = o.convert(f.type), Ue = x(f.internalFormat, Ee, Re, f.normalized, f.colorSpace), U = f.isVideoTexture !== !0, ue = ee.__version === void 0 || N === !0, te = V.dataReady;
      let de = b(f, fe);
      Ne(n.TEXTURE_CUBE_MAP, f);
      let ge;
      if (le) {
        U && ue && t.texStorage2D(n.TEXTURE_CUBE_MAP, de, Ue, fe.width, fe.height);
        for (let oe = 0; oe < 6; oe++) {
          ge = he[oe].mipmaps;
          for (let we = 0; we < ge.length; we++) {
            const Ae = ge[we];
            f.format !== hn ? Ee !== null ? U ? te && t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + oe, we, 0, 0, Ae.width, Ae.height, Ee, Ae.data) : t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + oe, we, Ue, Ae.width, Ae.height, 0, Ae.data) : Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : U ? te && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + oe, we, 0, 0, Ae.width, Ae.height, Ee, Re, Ae.data) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + oe, we, Ue, Ae.width, Ae.height, 0, Ee, Re, Ae.data);
          }
        }
      } else {
        if (ge = f.mipmaps, U && ue) {
          ge.length > 0 && de++;
          const oe = Ze(he[0]);
          t.texStorage2D(n.TEXTURE_CUBE_MAP, de, Ue, oe.width, oe.height);
        }
        for (let oe = 0; oe < 6; oe++)
          if (ve) {
            U ? te && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + oe, 0, 0, 0, he[oe].width, he[oe].height, Ee, Re, he[oe].data) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + oe, 0, Ue, he[oe].width, he[oe].height, 0, Ee, Re, he[oe].data);
            for (let we = 0; we < ge.length; we++) {
              const pt = ge[we].image[oe].image;
              U ? te && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + oe, we + 1, 0, 0, pt.width, pt.height, Ee, Re, pt.data) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + oe, we + 1, Ue, pt.width, pt.height, 0, Ee, Re, pt.data);
            }
          } else {
            U ? te && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + oe, 0, 0, 0, Ee, Re, he[oe]) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + oe, 0, Ue, Ee, Re, he[oe]);
            for (let we = 0; we < ge.length; we++) {
              const Ae = ge[we];
              U ? te && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + oe, we + 1, 0, 0, Ee, Re, Ae.image[oe]) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + oe, we + 1, Ue, Ee, Re, Ae.image[oe]);
            }
          }
      }
      g(f) && R(n.TEXTURE_CUBE_MAP), ee.__version = V.version, f.onUpdate && f.onUpdate(f);
    }
    y.__version = f.version;
  }
  function P(y, f, A, N, V, ee) {
    const re = o.convert(A.format, A.colorSpace), H = o.convert(A.type), J = x(A.internalFormat, re, H, A.normalized, A.colorSpace), le = i.get(f), ve = i.get(A);
    if (ve.__renderTarget = f, !le.__hasExternalTextures) {
      const he = Math.max(1, f.width >> ee), fe = Math.max(1, f.height >> ee);
      V === n.TEXTURE_3D || V === n.TEXTURE_2D_ARRAY ? t.texImage3D(V, ee, J, he, fe, f.depth, 0, re, H, null) : t.texImage2D(V, ee, J, he, fe, 0, re, H, null);
    }
    t.bindFramebuffer(n.FRAMEBUFFER, y), Qe(f) ? a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, N, V, ve.__webglTexture, 0, ut(f)) : (V === n.TEXTURE_2D || V >= n.TEXTURE_CUBE_MAP_POSITIVE_X && V <= n.TEXTURE_CUBE_MAP_NEGATIVE_Z) && n.framebufferTexture2D(n.FRAMEBUFFER, N, V, ve.__webglTexture, ee), t.bindFramebuffer(n.FRAMEBUFFER, null);
  }
  function et(y, f, A) {
    if (n.bindRenderbuffer(n.RENDERBUFFER, y), f.depthBuffer) {
      const N = f.depthTexture, V = N && N.isDepthTexture ? N.type : null, ee = S(f.stencilBuffer, V), re = f.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT;
      Qe(f) ? a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER, ut(f), ee, f.width, f.height) : A ? n.renderbufferStorageMultisample(n.RENDERBUFFER, ut(f), ee, f.width, f.height) : n.renderbufferStorage(n.RENDERBUFFER, ee, f.width, f.height), n.framebufferRenderbuffer(n.FRAMEBUFFER, re, n.RENDERBUFFER, y);
    } else {
      const N = f.textures;
      for (let V = 0; V < N.length; V++) {
        const ee = N[V], re = o.convert(ee.format, ee.colorSpace), H = o.convert(ee.type), J = x(ee.internalFormat, re, H, ee.normalized, ee.colorSpace);
        Qe(f) ? a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER, ut(f), J, f.width, f.height) : A ? n.renderbufferStorageMultisample(n.RENDERBUFFER, ut(f), J, f.width, f.height) : n.renderbufferStorage(n.RENDERBUFFER, J, f.width, f.height);
      }
    }
    n.bindRenderbuffer(n.RENDERBUFFER, null);
  }
  function Ve(y, f, A) {
    const N = f.isWebGLCubeRenderTarget === !0;
    if (t.bindFramebuffer(n.FRAMEBUFFER, y), !(f.depthTexture && f.depthTexture.isDepthTexture))
      throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
    const V = i.get(f.depthTexture);
    if (V.__renderTarget = f, (!V.__webglTexture || f.depthTexture.image.width !== f.width || f.depthTexture.image.height !== f.height) && (f.depthTexture.image.width = f.width, f.depthTexture.image.height = f.height, f.depthTexture.needsUpdate = !0), N) {
      if (V.__webglInit === void 0 && (V.__webglInit = !0, f.depthTexture.addEventListener("dispose", w)), V.__webglTexture === void 0) {
        V.__webglTexture = n.createTexture(), t.bindTexture(n.TEXTURE_CUBE_MAP, V.__webglTexture), Ne(n.TEXTURE_CUBE_MAP, f.depthTexture);
        const le = o.convert(f.depthTexture.format), ve = o.convert(f.depthTexture.type);
        let he;
        f.depthTexture.format === On ? he = n.DEPTH_COMPONENT24 : f.depthTexture.format === li && (he = n.DEPTH24_STENCIL8);
        for (let fe = 0; fe < 6; fe++)
          n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + fe, 0, he, f.width, f.height, 0, le, ve, null);
      }
    } else
      D(f.depthTexture, 0);
    const ee = V.__webglTexture, re = ut(f), H = N ? n.TEXTURE_CUBE_MAP_POSITIVE_X + A : n.TEXTURE_2D, J = f.depthTexture.format === li ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT;
    if (f.depthTexture.format === On)
      Qe(f) ? a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, J, H, ee, 0, re) : n.framebufferTexture2D(n.FRAMEBUFFER, J, H, ee, 0);
    else if (f.depthTexture.format === li)
      Qe(f) ? a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, J, H, ee, 0, re) : n.framebufferTexture2D(n.FRAMEBUFFER, J, H, ee, 0);
    else
      throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
  }
  function Xe(y) {
    const f = i.get(y), A = y.isWebGLCubeRenderTarget === !0;
    if (f.__boundDepthTexture !== y.depthTexture) {
      const N = y.depthTexture;
      if (f.__depthDisposeCallback && f.__depthDisposeCallback(), N) {
        const V = () => {
          delete f.__boundDepthTexture, delete f.__depthDisposeCallback, N.removeEventListener("dispose", V);
        };
        N.addEventListener("dispose", V), f.__depthDisposeCallback = V;
      }
      f.__boundDepthTexture = N;
    }
    if (y.depthTexture && !f.__autoAllocateDepthBuffer)
      if (A)
        for (let N = 0; N < 6; N++)
          Ve(f.__webglFramebuffer[N], y, N);
      else {
        const N = y.texture.mipmaps;
        N && N.length > 0 ? Ve(f.__webglFramebuffer[0], y, 0) : Ve(f.__webglFramebuffer, y, 0);
      }
    else if (A) {
      f.__webglDepthbuffer = [];
      for (let N = 0; N < 6; N++)
        if (t.bindFramebuffer(n.FRAMEBUFFER, f.__webglFramebuffer[N]), f.__webglDepthbuffer[N] === void 0)
          f.__webglDepthbuffer[N] = n.createRenderbuffer(), et(f.__webglDepthbuffer[N], y, !1);
        else {
          const V = y.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, ee = f.__webglDepthbuffer[N];
          n.bindRenderbuffer(n.RENDERBUFFER, ee), n.framebufferRenderbuffer(n.FRAMEBUFFER, V, n.RENDERBUFFER, ee);
        }
    } else {
      const N = y.texture.mipmaps;
      if (N && N.length > 0 ? t.bindFramebuffer(n.FRAMEBUFFER, f.__webglFramebuffer[0]) : t.bindFramebuffer(n.FRAMEBUFFER, f.__webglFramebuffer), f.__webglDepthbuffer === void 0)
        f.__webglDepthbuffer = n.createRenderbuffer(), et(f.__webglDepthbuffer, y, !1);
      else {
        const V = y.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, ee = f.__webglDepthbuffer;
        n.bindRenderbuffer(n.RENDERBUFFER, ee), n.framebufferRenderbuffer(n.FRAMEBUFFER, V, n.RENDERBUFFER, ee);
      }
    }
    t.bindFramebuffer(n.FRAMEBUFFER, null);
  }
  function ke(y, f, A) {
    const N = i.get(y);
    f !== void 0 && P(N.__webglFramebuffer, y, y.texture, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, 0), A !== void 0 && Xe(y);
  }
  function qe(y) {
    const f = y.texture, A = i.get(y), N = i.get(f);
    y.addEventListener("dispose", v);
    const V = y.textures, ee = y.isWebGLCubeRenderTarget === !0, re = V.length > 1;
    if (re || (N.__webglTexture === void 0 && (N.__webglTexture = n.createTexture()), N.__version = f.version, s.memory.textures++), ee) {
      A.__webglFramebuffer = [];
      for (let H = 0; H < 6; H++)
        if (f.mipmaps && f.mipmaps.length > 0) {
          A.__webglFramebuffer[H] = [];
          for (let J = 0; J < f.mipmaps.length; J++)
            A.__webglFramebuffer[H][J] = n.createFramebuffer();
        } else
          A.__webglFramebuffer[H] = n.createFramebuffer();
    } else {
      if (f.mipmaps && f.mipmaps.length > 0) {
        A.__webglFramebuffer = [];
        for (let H = 0; H < f.mipmaps.length; H++)
          A.__webglFramebuffer[H] = n.createFramebuffer();
      } else
        A.__webglFramebuffer = n.createFramebuffer();
      if (re)
        for (let H = 0, J = V.length; H < J; H++) {
          const le = i.get(V[H]);
          le.__webglTexture === void 0 && (le.__webglTexture = n.createTexture(), s.memory.textures++);
        }
      if (y.samples > 0 && Qe(y) === !1) {
        A.__webglMultisampledFramebuffer = n.createFramebuffer(), A.__webglColorRenderbuffer = [], t.bindFramebuffer(n.FRAMEBUFFER, A.__webglMultisampledFramebuffer);
        for (let H = 0; H < V.length; H++) {
          const J = V[H];
          A.__webglColorRenderbuffer[H] = n.createRenderbuffer(), n.bindRenderbuffer(n.RENDERBUFFER, A.__webglColorRenderbuffer[H]);
          const le = o.convert(J.format, J.colorSpace), ve = o.convert(J.type), he = x(J.internalFormat, le, ve, J.normalized, J.colorSpace, y.isXRRenderTarget === !0), fe = ut(y);
          n.renderbufferStorageMultisample(n.RENDERBUFFER, fe, he, y.width, y.height), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + H, n.RENDERBUFFER, A.__webglColorRenderbuffer[H]);
        }
        n.bindRenderbuffer(n.RENDERBUFFER, null), y.depthBuffer && (A.__webglDepthRenderbuffer = n.createRenderbuffer(), et(A.__webglDepthRenderbuffer, y, !0)), t.bindFramebuffer(n.FRAMEBUFFER, null);
      }
    }
    if (ee) {
      t.bindTexture(n.TEXTURE_CUBE_MAP, N.__webglTexture), Ne(n.TEXTURE_CUBE_MAP, f);
      for (let H = 0; H < 6; H++)
        if (f.mipmaps && f.mipmaps.length > 0)
          for (let J = 0; J < f.mipmaps.length; J++)
            P(A.__webglFramebuffer[H][J], y, f, n.COLOR_ATTACHMENT0, n.TEXTURE_CUBE_MAP_POSITIVE_X + H, J);
        else
          P(A.__webglFramebuffer[H], y, f, n.COLOR_ATTACHMENT0, n.TEXTURE_CUBE_MAP_POSITIVE_X + H, 0);
      g(f) && R(n.TEXTURE_CUBE_MAP), t.unbindTexture();
    } else if (re) {
      for (let H = 0, J = V.length; H < J; H++) {
        const le = V[H], ve = i.get(le);
        let he = n.TEXTURE_2D;
        (y.isWebGL3DRenderTarget || y.isWebGLArrayRenderTarget) && (he = y.isWebGL3DRenderTarget ? n.TEXTURE_3D : n.TEXTURE_2D_ARRAY), t.bindTexture(he, ve.__webglTexture), Ne(he, le), P(A.__webglFramebuffer, y, le, n.COLOR_ATTACHMENT0 + H, he, 0), g(le) && R(he);
      }
      t.unbindTexture();
    } else {
      let H = n.TEXTURE_2D;
      if ((y.isWebGL3DRenderTarget || y.isWebGLArrayRenderTarget) && (H = y.isWebGL3DRenderTarget ? n.TEXTURE_3D : n.TEXTURE_2D_ARRAY), t.bindTexture(H, N.__webglTexture), Ne(H, f), f.mipmaps && f.mipmaps.length > 0)
        for (let J = 0; J < f.mipmaps.length; J++)
          P(A.__webglFramebuffer[J], y, f, n.COLOR_ATTACHMENT0, H, J);
      else
        P(A.__webglFramebuffer, y, f, n.COLOR_ATTACHMENT0, H, 0);
      g(f) && R(H), t.unbindTexture();
    }
    y.depthBuffer && Xe(y);
  }
  function it(y) {
    const f = y.textures;
    for (let A = 0, N = f.length; A < N; A++) {
      const V = f[A];
      if (g(V)) {
        const ee = C(y), re = i.get(V).__webglTexture;
        t.bindTexture(ee, re), R(ee), t.unbindTexture();
      }
    }
  }
  const ht = [], ft = [];
  function ct(y) {
    if (y.samples > 0) {
      if (Qe(y) === !1) {
        const f = y.textures, A = y.width, N = y.height;
        let V = n.COLOR_BUFFER_BIT;
        const ee = y.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, re = i.get(y), H = f.length > 1;
        if (H)
          for (let le = 0; le < f.length; le++)
            t.bindFramebuffer(n.FRAMEBUFFER, re.__webglMultisampledFramebuffer), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + le, n.RENDERBUFFER, null), t.bindFramebuffer(n.FRAMEBUFFER, re.__webglFramebuffer), n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0 + le, n.TEXTURE_2D, null, 0);
        t.bindFramebuffer(n.READ_FRAMEBUFFER, re.__webglMultisampledFramebuffer);
        const J = y.texture.mipmaps;
        J && J.length > 0 ? t.bindFramebuffer(n.DRAW_FRAMEBUFFER, re.__webglFramebuffer[0]) : t.bindFramebuffer(n.DRAW_FRAMEBUFFER, re.__webglFramebuffer);
        for (let le = 0; le < f.length; le++) {
          if (y.resolveDepthBuffer && (y.depthBuffer && (V |= n.DEPTH_BUFFER_BIT), y.stencilBuffer && y.resolveStencilBuffer && (V |= n.STENCIL_BUFFER_BIT)), H) {
            n.framebufferRenderbuffer(n.READ_FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.RENDERBUFFER, re.__webglColorRenderbuffer[le]);
            const ve = i.get(f[le]).__webglTexture;
            n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, ve, 0);
          }
          n.blitFramebuffer(0, 0, A, N, 0, 0, A, N, V, n.NEAREST), c === !0 && (ht.length = 0, ft.length = 0, ht.push(n.COLOR_ATTACHMENT0 + le), y.depthBuffer && y.resolveDepthBuffer === !1 && (ht.push(ee), ft.push(ee), n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER, ft)), n.invalidateFramebuffer(n.READ_FRAMEBUFFER, ht));
        }
        if (t.bindFramebuffer(n.READ_FRAMEBUFFER, null), t.bindFramebuffer(n.DRAW_FRAMEBUFFER, null), H)
          for (let le = 0; le < f.length; le++) {
            t.bindFramebuffer(n.FRAMEBUFFER, re.__webglMultisampledFramebuffer), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + le, n.RENDERBUFFER, re.__webglColorRenderbuffer[le]);
            const ve = i.get(f[le]).__webglTexture;
            t.bindFramebuffer(n.FRAMEBUFFER, re.__webglFramebuffer), n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0 + le, n.TEXTURE_2D, ve, 0);
          }
        t.bindFramebuffer(n.DRAW_FRAMEBUFFER, re.__webglMultisampledFramebuffer);
      } else if (y.depthBuffer && y.resolveDepthBuffer === !1 && c) {
        const f = y.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT;
        n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER, [f]);
      }
    }
  }
  function ut(y) {
    return Math.min(r.maxSamples, y.samples);
  }
  function Qe(y) {
    const f = i.get(y);
    return y.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === !0 && f.__useRenderToTexture !== !1;
  }
  function L(y) {
    const f = s.render.frame;
    d.get(y) !== f && (d.set(y, f), y.update());
  }
  function dt(y, f) {
    const A = y.colorSpace, N = y.format, V = y.type;
    return y.isCompressedTexture === !0 || y.isVideoTexture === !0 || A !== Wr && A !== Jn && (ot.getTransfer(A) === mt ? (N !== hn || V !== en) && Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : at("WebGLTextures: Unsupported texture color space:", A)), f;
  }
  function Ze(y) {
    return typeof HTMLImageElement < "u" && y instanceof HTMLImageElement ? (l.width = y.naturalWidth || y.width, l.height = y.naturalHeight || y.height) : typeof VideoFrame < "u" && y instanceof VideoFrame ? (l.width = y.displayWidth, l.height = y.displayHeight) : (l.width = y.width, l.height = y.height), l;
  }
  this.allocateTextureUnit = W, this.resetTextureUnits = q, this.getTextureUnits = Y, this.setTextureUnits = O, this.setTexture2D = D, this.setTexture2DArray = ne, this.setTexture3D = ie, this.setTextureCube = ae, this.rebindTextures = ke, this.setupRenderTarget = qe, this.updateRenderTargetMipmap = it, this.updateMultisampleRenderTarget = ct, this.setupDepthRenderbuffer = Xe, this.setupFrameBufferTexture = P, this.useMultisampledRTT = Qe, this.isReversedDepthBuffer = function() {
    return t.buffers.depth.getReversed();
  };
}
function f0(n, e) {
  function t(i, r = Jn) {
    let o;
    const s = ot.getTransfer(r);
    if (i === en) return n.UNSIGNED_BYTE;
    if (i === Ks) return n.UNSIGNED_SHORT_4_4_4_4;
    if (i === $s) return n.UNSIGNED_SHORT_5_5_5_1;
    if (i === Hl) return n.UNSIGNED_INT_5_9_9_9_REV;
    if (i === kl) return n.UNSIGNED_INT_10F_11F_11F_REV;
    if (i === Vl) return n.BYTE;
    if (i === Gl) return n.SHORT;
    if (i === ji) return n.UNSIGNED_SHORT;
    if (i === Ys) return n.INT;
    if (i === yn) return n.UNSIGNED_INT;
    if (i === _n) return n.FLOAT;
    if (i === Bn) return n.HALF_FLOAT;
    if (i === Wl) return n.ALPHA;
    if (i === ql) return n.RGB;
    if (i === hn) return n.RGBA;
    if (i === On) return n.DEPTH_COMPONENT;
    if (i === li) return n.DEPTH_STENCIL;
    if (i === Xl) return n.RED;
    if (i === Zs) return n.RED_INTEGER;
    if (i === hi) return n.RG;
    if (i === Js) return n.RG_INTEGER;
    if (i === Qs) return n.RGBA_INTEGER;
    if (i === Br || i === Or || i === zr || i === Vr)
      if (s === mt)
        if (o = e.get("WEBGL_compressed_texture_s3tc_srgb"), o !== null) {
          if (i === Br) return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (i === Or) return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (i === zr) return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (i === Vr) return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else
          return null;
      else if (o = e.get("WEBGL_compressed_texture_s3tc"), o !== null) {
        if (i === Br) return o.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (i === Or) return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (i === zr) return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (i === Vr) return o.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (i === as || i === ls || i === cs || i === us)
      if (o = e.get("WEBGL_compressed_texture_pvrtc"), o !== null) {
        if (i === as) return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (i === ls) return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (i === cs) return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (i === us) return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (i === hs || i === ds || i === fs || i === ps || i === ms || i === Hr || i === gs)
      if (o = e.get("WEBGL_compressed_texture_etc"), o !== null) {
        if (i === hs || i === ds) return s === mt ? o.COMPRESSED_SRGB8_ETC2 : o.COMPRESSED_RGB8_ETC2;
        if (i === fs) return s === mt ? o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : o.COMPRESSED_RGBA8_ETC2_EAC;
        if (i === ps) return o.COMPRESSED_R11_EAC;
        if (i === ms) return o.COMPRESSED_SIGNED_R11_EAC;
        if (i === Hr) return o.COMPRESSED_RG11_EAC;
        if (i === gs) return o.COMPRESSED_SIGNED_RG11_EAC;
      } else
        return null;
    if (i === vs || i === _s || i === Es || i === xs || i === Ss || i === Ms || i === ys || i === As || i === bs || i === Ts || i === ws || i === Cs || i === Rs || i === Ps)
      if (o = e.get("WEBGL_compressed_texture_astc"), o !== null) {
        if (i === vs) return s === mt ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : o.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (i === _s) return s === mt ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : o.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (i === Es) return s === mt ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : o.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (i === xs) return s === mt ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : o.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (i === Ss) return s === mt ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : o.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (i === Ms) return s === mt ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : o.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (i === ys) return s === mt ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : o.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (i === As) return s === mt ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : o.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (i === bs) return s === mt ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : o.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (i === Ts) return s === mt ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : o.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (i === ws) return s === mt ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : o.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (i === Cs) return s === mt ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : o.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (i === Rs) return s === mt ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : o.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (i === Ps) return s === mt ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : o.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (i === Ds || i === Ls || i === Fs)
      if (o = e.get("EXT_texture_compression_bptc"), o !== null) {
        if (i === Ds) return s === mt ? o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : o.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (i === Ls) return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (i === Fs) return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else
        return null;
    if (i === Is || i === Ns || i === kr || i === Us)
      if (o = e.get("EXT_texture_compression_rgtc"), o !== null) {
        if (i === Is) return o.COMPRESSED_RED_RGTC1_EXT;
        if (i === Ns) return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (i === kr) return o.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (i === Us) return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else
        return null;
    return i === er ? n.UNSIGNED_INT_24_8 : n[i] !== void 0 ? n[i] : null;
  }
  return { convert: t };
}
const p0 = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, m0 = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class g0 {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(e, t) {
    if (this.texture === null) {
      const i = new cc(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = i;
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      const t = e.cameras[0].viewport, i = new nn({ vertexShader: p0, fragmentShader: m0, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: t.z }, depthHeight: { value: t.w } } });
      this.mesh = new fn(new rr(20, 20), i);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}
class v0 extends fi {
  constructor(e, t) {
    super();
    const i = this;
    let r = null, o = 1, s = null, a = "local-floor", c = 1, l = null, d = null, h = null, u = null, p = null, _ = null;
    const M = typeof XRWebGLBinding < "u", m = new g0(), g = {}, R = t.getContextAttributes();
    let C = null, x = null;
    const S = [], b = [], w = new Be();
    let v = null;
    const T = new cn();
    T.viewport = new Ct();
    const B = new cn();
    B.viewport = new Ct();
    const I = [T, B], F = new bh();
    let q = null, Y = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(Z) {
      let ce = S[Z];
      return ce === void 0 && (ce = new ho(), S[Z] = ce), ce.getTargetRaySpace();
    }, this.getControllerGrip = function(Z) {
      let ce = S[Z];
      return ce === void 0 && (ce = new ho(), S[Z] = ce), ce.getGripSpace();
    }, this.getHand = function(Z) {
      let ce = S[Z];
      return ce === void 0 && (ce = new ho(), S[Z] = ce), ce.getHandSpace();
    };
    function O(Z) {
      const ce = b.indexOf(Z.inputSource);
      if (ce === -1)
        return;
      const j = S[ce];
      j !== void 0 && (j.update(Z.inputSource, Z.frame, l || s), j.dispatchEvent({ type: Z.type, data: Z.inputSource }));
    }
    function W() {
      r.removeEventListener("select", O), r.removeEventListener("selectstart", O), r.removeEventListener("selectend", O), r.removeEventListener("squeeze", O), r.removeEventListener("squeezestart", O), r.removeEventListener("squeezeend", O), r.removeEventListener("end", W), r.removeEventListener("inputsourceschange", k);
      for (let Z = 0; Z < S.length; Z++) {
        const ce = b[Z];
        ce !== null && (b[Z] = null, S[Z].disconnect(ce));
      }
      q = null, Y = null, m.reset();
      for (const Z in g)
        delete g[Z];
      e.setRenderTarget(C), p = null, u = null, h = null, r = null, x = null, Ne.stop(), i.isPresenting = !1, e.setPixelRatio(v), e.setSize(w.width, w.height, !1), i.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(Z) {
      o = Z, i.isPresenting === !0 && Ge("WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(Z) {
      a = Z, i.isPresenting === !0 && Ge("WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return l || s;
    }, this.setReferenceSpace = function(Z) {
      l = Z;
    }, this.getBaseLayer = function() {
      return u !== null ? u : p;
    }, this.getBinding = function() {
      return h === null && M && (h = new XRWebGLBinding(r, t)), h;
    }, this.getFrame = function() {
      return _;
    }, this.getSession = function() {
      return r;
    }, this.setSession = async function(Z) {
      if (r = Z, r !== null) {
        if (C = e.getRenderTarget(), r.addEventListener("select", O), r.addEventListener("selectstart", O), r.addEventListener("selectend", O), r.addEventListener("squeeze", O), r.addEventListener("squeezestart", O), r.addEventListener("squeezeend", O), r.addEventListener("end", W), r.addEventListener("inputsourceschange", k), R.xrCompatible !== !0 && await t.makeXRCompatible(), v = e.getPixelRatio(), e.getSize(w), M && "createProjectionLayer" in XRWebGLBinding.prototype) {
          let j = null, ye = null, me = null;
          R.depth && (me = R.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, j = R.stencil ? li : On, ye = R.stencil ? er : yn);
          const P = { colorFormat: t.RGBA8, depthFormat: me, scaleFactor: o };
          h = this.getBinding(), u = h.createProjectionLayer(P), r.updateRenderState({ layers: [u] }), e.setPixelRatio(1), e.setSize(u.textureWidth, u.textureHeight, !1), x = new Sn(u.textureWidth, u.textureHeight, { format: hn, type: en, depthTexture: new Ui(u.textureWidth, u.textureHeight, ye, void 0, void 0, void 0, void 0, void 0, void 0, j), stencilBuffer: R.stencil, colorSpace: e.outputColorSpace, samples: R.antialias ? 4 : 0, resolveDepthBuffer: u.ignoreDepthValues === !1, resolveStencilBuffer: u.ignoreDepthValues === !1 });
        } else {
          const j = { antialias: R.antialias, alpha: !0, depth: R.depth, stencil: R.stencil, framebufferScaleFactor: o };
          p = new XRWebGLLayer(r, t, j), r.updateRenderState({ baseLayer: p }), e.setPixelRatio(1), e.setSize(p.framebufferWidth, p.framebufferHeight, !1), x = new Sn(p.framebufferWidth, p.framebufferHeight, { format: hn, type: en, colorSpace: e.outputColorSpace, stencilBuffer: R.stencil, resolveDepthBuffer: p.ignoreDepthValues === !1, resolveStencilBuffer: p.ignoreDepthValues === !1 });
        }
        x.isXRRenderTarget = !0, this.setFoveation(c), l = null, s = await r.requestReferenceSpace(a), Ne.setContext(r), Ne.start(), i.isPresenting = !0, i.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (r !== null)
        return r.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return m.getDepthTexture();
    };
    function k(Z) {
      for (let ce = 0; ce < Z.removed.length; ce++) {
        const j = Z.removed[ce], ye = b.indexOf(j);
        ye >= 0 && (b[ye] = null, S[ye].disconnect(j));
      }
      for (let ce = 0; ce < Z.added.length; ce++) {
        const j = Z.added[ce];
        let ye = b.indexOf(j);
        if (ye === -1) {
          for (let P = 0; P < S.length; P++)
            if (P >= b.length) {
              b.push(j), ye = P;
              break;
            } else if (b[P] === null) {
              b[P] = j, ye = P;
              break;
            }
          if (ye === -1) break;
        }
        const me = S[ye];
        me && me.connect(j);
      }
    }
    const D = new G(), ne = new G();
    function ie(Z, ce, j) {
      D.setFromMatrixPosition(ce.matrixWorld), ne.setFromMatrixPosition(j.matrixWorld);
      const ye = D.distanceTo(ne), me = ce.projectionMatrix.elements, P = j.projectionMatrix.elements, et = me[14] / (me[10] - 1), Ve = me[14] / (me[10] + 1), Xe = (me[9] + 1) / me[5], ke = (me[9] - 1) / me[5], qe = (me[8] - 1) / me[0], it = (P[8] + 1) / P[0], ht = et * qe, ft = et * it, ct = ye / (-qe + it), ut = ct * -qe;
      if (ce.matrixWorld.decompose(Z.position, Z.quaternion, Z.scale), Z.translateX(ut), Z.translateZ(ct), Z.matrixWorld.compose(Z.position, Z.quaternion, Z.scale), Z.matrixWorldInverse.copy(Z.matrixWorld).invert(), me[10] === -1)
        Z.projectionMatrix.copy(ce.projectionMatrix), Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse);
      else {
        const Qe = et + ct, L = Ve + ct, dt = ht - ut, Ze = ft + (ye - ut), y = Xe * Ve / L * Qe, f = ke * Ve / L * Qe;
        Z.projectionMatrix.makePerspective(dt, Ze, y, f, Qe, L), Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert();
      }
    }
    function ae(Z, ce) {
      ce === null ? Z.matrixWorld.copy(Z.matrix) : Z.matrixWorld.multiplyMatrices(ce.matrixWorld, Z.matrix), Z.matrixWorldInverse.copy(Z.matrixWorld).invert();
    }
    this.updateCamera = function(Z) {
      if (r === null) return;
      let ce = Z.near, j = Z.far;
      m.texture !== null && (m.depthNear > 0 && (ce = m.depthNear), m.depthFar > 0 && (j = m.depthFar)), F.near = B.near = T.near = ce, F.far = B.far = T.far = j, (q !== F.near || Y !== F.far) && (r.updateRenderState({ depthNear: F.near, depthFar: F.far }), q = F.near, Y = F.far), F.layers.mask = Z.layers.mask | 6, T.layers.mask = F.layers.mask & -5, B.layers.mask = F.layers.mask & -3;
      const ye = Z.parent, me = F.cameras;
      ae(F, ye);
      for (let P = 0; P < me.length; P++)
        ae(me[P], ye);
      me.length === 2 ? ie(F, T, B) : F.projectionMatrix.copy(T.projectionMatrix), se(Z, F, ye);
    };
    function se(Z, ce, j) {
      j === null ? Z.matrix.copy(ce.matrixWorld) : (Z.matrix.copy(j.matrixWorld), Z.matrix.invert(), Z.matrix.multiply(ce.matrixWorld)), Z.matrix.decompose(Z.position, Z.quaternion, Z.scale), Z.updateMatrixWorld(!0), Z.projectionMatrix.copy(ce.projectionMatrix), Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse), Z.isPerspectiveCamera && (Z.fov = Bs * 2 * Math.atan(1 / Z.projectionMatrix.elements[5]), Z.zoom = 1);
    }
    this.getCamera = function() {
      return F;
    }, this.getFoveation = function() {
      if (!(u === null && p === null))
        return c;
    }, this.setFoveation = function(Z) {
      c = Z, u !== null && (u.fixedFoveation = Z), p !== null && p.fixedFoveation !== void 0 && (p.fixedFoveation = Z);
    }, this.hasDepthSensing = function() {
      return m.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return m.getMesh(F);
    }, this.getCameraTexture = function(Z) {
      return g[Z];
    };
    let ze = null;
    function Ie(Z, ce) {
      if (d = ce.getViewerPose(l || s), _ = ce, d !== null) {
        const j = d.views;
        p !== null && (e.setRenderTargetFramebuffer(x, p.framebuffer), e.setRenderTarget(x));
        let ye = !1;
        j.length !== F.cameras.length && (F.cameras.length = 0, ye = !0);
        for (let Ve = 0; Ve < j.length; Ve++) {
          const Xe = j[Ve];
          let ke = null;
          if (p !== null)
            ke = p.getViewport(Xe);
          else {
            const it = h.getViewSubImage(u, Xe);
            ke = it.viewport, Ve === 0 && (e.setRenderTargetTextures(x, it.colorTexture, it.depthStencilTexture), e.setRenderTarget(x));
          }
          let qe = I[Ve];
          qe === void 0 && (qe = new cn(), qe.layers.enable(Ve), qe.viewport = new Ct(), I[Ve] = qe), qe.matrix.fromArray(Xe.transform.matrix), qe.matrix.decompose(qe.position, qe.quaternion, qe.scale), qe.projectionMatrix.fromArray(Xe.projectionMatrix), qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(), qe.viewport.set(ke.x, ke.y, ke.width, ke.height), Ve === 0 && (F.matrix.copy(qe.matrix), F.matrix.decompose(F.position, F.quaternion, F.scale)), ye === !0 && F.cameras.push(qe);
        }
        const me = r.enabledFeatures;
        if (me && me.includes("depth-sensing") && r.depthUsage == "gpu-optimized" && M) {
          h = i.getBinding();
          const Ve = h.getDepthInformation(j[0]);
          Ve && Ve.isValid && Ve.texture && m.init(Ve, r.renderState);
        }
        if (me && me.includes("camera-access") && M) {
          e.state.unbindTexture(), h = i.getBinding();
          for (let Ve = 0; Ve < j.length; Ve++) {
            const Xe = j[Ve].camera;
            if (Xe) {
              let ke = g[Xe];
              ke || (ke = new cc(), g[Xe] = ke);
              const qe = h.getCameraImage(Xe);
              ke.sourceTexture = qe;
            }
          }
        }
      }
      for (let j = 0; j < S.length; j++) {
        const ye = b[j], me = S[j];
        ye !== null && me !== void 0 && me.update(ye, ce, l || s);
      }
      ze && ze(Z, ce), ce.detectedPlanes && i.dispatchEvent({ type: "planesdetected", data: ce }), _ = null;
    }
    const Ne = new pc();
    Ne.setAnimationLoop(Ie), this.setAnimationLoop = function(Z) {
      ze = Z;
    }, this.dispose = function() {
    };
  }
}
const _0 = new Rt(), Sc = new $e();
Sc.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function E0(n, e) {
  function t(m, g) {
    m.matrixAutoUpdate === !0 && m.updateMatrix(), g.value.copy(m.matrix);
  }
  function i(m, g) {
    g.color.getRGB(m.fogColor.value, dc(n)), g.isFog ? (m.fogNear.value = g.near, m.fogFar.value = g.far) : g.isFogExp2 && (m.fogDensity.value = g.density);
  }
  function r(m, g, R, C, x) {
    g.isNodeMaterial ? g.uniformsNeedUpdate = !1 : g.isMeshBasicMaterial ? o(m, g) : g.isMeshLambertMaterial ? (o(m, g), g.envMap && (m.envMapIntensity.value = g.envMapIntensity)) : g.isMeshToonMaterial ? (o(m, g), h(m, g)) : g.isMeshPhongMaterial ? (o(m, g), d(m, g), g.envMap && (m.envMapIntensity.value = g.envMapIntensity)) : g.isMeshStandardMaterial ? (o(m, g), u(m, g), g.isMeshPhysicalMaterial && p(m, g, x)) : g.isMeshMatcapMaterial ? (o(m, g), _(m, g)) : g.isMeshDepthMaterial ? o(m, g) : g.isMeshDistanceMaterial ? (o(m, g), M(m, g)) : g.isMeshNormalMaterial ? o(m, g) : g.isLineBasicMaterial ? (s(m, g), g.isLineDashedMaterial && a(m, g)) : g.isPointsMaterial ? c(m, g, R, C) : g.isSpriteMaterial ? l(m, g) : g.isShadowMaterial ? (m.color.value.copy(g.color), m.opacity.value = g.opacity) : g.isShaderMaterial && (g.uniformsNeedUpdate = !1);
  }
  function o(m, g) {
    m.opacity.value = g.opacity, g.color && m.diffuse.value.copy(g.color), g.emissive && m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity), g.map && (m.map.value = g.map, t(g.map, m.mapTransform)), g.alphaMap && (m.alphaMap.value = g.alphaMap, t(g.alphaMap, m.alphaMapTransform)), g.bumpMap && (m.bumpMap.value = g.bumpMap, t(g.bumpMap, m.bumpMapTransform), m.bumpScale.value = g.bumpScale, g.side === qt && (m.bumpScale.value *= -1)), g.normalMap && (m.normalMap.value = g.normalMap, t(g.normalMap, m.normalMapTransform), m.normalScale.value.copy(g.normalScale), g.side === qt && m.normalScale.value.negate()), g.displacementMap && (m.displacementMap.value = g.displacementMap, t(g.displacementMap, m.displacementMapTransform), m.displacementScale.value = g.displacementScale, m.displacementBias.value = g.displacementBias), g.emissiveMap && (m.emissiveMap.value = g.emissiveMap, t(g.emissiveMap, m.emissiveMapTransform)), g.specularMap && (m.specularMap.value = g.specularMap, t(g.specularMap, m.specularMapTransform)), g.alphaTest > 0 && (m.alphaTest.value = g.alphaTest);
    const R = e.get(g), C = R.envMap, x = R.envMapRotation;
    C && (m.envMap.value = C, m.envMapRotation.value.setFromMatrix4(_0.makeRotationFromEuler(x)).transpose(), C.isCubeTexture && C.isRenderTargetTexture === !1 && m.envMapRotation.value.premultiply(Sc), m.reflectivity.value = g.reflectivity, m.ior.value = g.ior, m.refractionRatio.value = g.refractionRatio), g.lightMap && (m.lightMap.value = g.lightMap, m.lightMapIntensity.value = g.lightMapIntensity, t(g.lightMap, m.lightMapTransform)), g.aoMap && (m.aoMap.value = g.aoMap, m.aoMapIntensity.value = g.aoMapIntensity, t(g.aoMap, m.aoMapTransform));
  }
  function s(m, g) {
    m.diffuse.value.copy(g.color), m.opacity.value = g.opacity, g.map && (m.map.value = g.map, t(g.map, m.mapTransform));
  }
  function a(m, g) {
    m.dashSize.value = g.dashSize, m.totalSize.value = g.dashSize + g.gapSize, m.scale.value = g.scale;
  }
  function c(m, g, R, C) {
    m.diffuse.value.copy(g.color), m.opacity.value = g.opacity, m.size.value = g.size * R, m.scale.value = C * 0.5, g.map && (m.map.value = g.map, t(g.map, m.uvTransform)), g.alphaMap && (m.alphaMap.value = g.alphaMap, t(g.alphaMap, m.alphaMapTransform)), g.alphaTest > 0 && (m.alphaTest.value = g.alphaTest);
  }
  function l(m, g) {
    m.diffuse.value.copy(g.color), m.opacity.value = g.opacity, m.rotation.value = g.rotation, g.map && (m.map.value = g.map, t(g.map, m.mapTransform)), g.alphaMap && (m.alphaMap.value = g.alphaMap, t(g.alphaMap, m.alphaMapTransform)), g.alphaTest > 0 && (m.alphaTest.value = g.alphaTest);
  }
  function d(m, g) {
    m.specular.value.copy(g.specular), m.shininess.value = Math.max(g.shininess, 1e-4);
  }
  function h(m, g) {
    g.gradientMap && (m.gradientMap.value = g.gradientMap);
  }
  function u(m, g) {
    m.metalness.value = g.metalness, g.metalnessMap && (m.metalnessMap.value = g.metalnessMap, t(g.metalnessMap, m.metalnessMapTransform)), m.roughness.value = g.roughness, g.roughnessMap && (m.roughnessMap.value = g.roughnessMap, t(g.roughnessMap, m.roughnessMapTransform)), g.envMap && (m.envMapIntensity.value = g.envMapIntensity);
  }
  function p(m, g, R) {
    m.ior.value = g.ior, g.sheen > 0 && (m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen), m.sheenRoughness.value = g.sheenRoughness, g.sheenColorMap && (m.sheenColorMap.value = g.sheenColorMap, t(g.sheenColorMap, m.sheenColorMapTransform)), g.sheenRoughnessMap && (m.sheenRoughnessMap.value = g.sheenRoughnessMap, t(g.sheenRoughnessMap, m.sheenRoughnessMapTransform))), g.clearcoat > 0 && (m.clearcoat.value = g.clearcoat, m.clearcoatRoughness.value = g.clearcoatRoughness, g.clearcoatMap && (m.clearcoatMap.value = g.clearcoatMap, t(g.clearcoatMap, m.clearcoatMapTransform)), g.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = g.clearcoatRoughnessMap, t(g.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), g.clearcoatNormalMap && (m.clearcoatNormalMap.value = g.clearcoatNormalMap, t(g.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale), g.side === qt && m.clearcoatNormalScale.value.negate())), g.dispersion > 0 && (m.dispersion.value = g.dispersion), g.iridescence > 0 && (m.iridescence.value = g.iridescence, m.iridescenceIOR.value = g.iridescenceIOR, m.iridescenceThicknessMinimum.value = g.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = g.iridescenceThicknessRange[1], g.iridescenceMap && (m.iridescenceMap.value = g.iridescenceMap, t(g.iridescenceMap, m.iridescenceMapTransform)), g.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = g.iridescenceThicknessMap, t(g.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), g.transmission > 0 && (m.transmission.value = g.transmission, m.transmissionSamplerMap.value = R.texture, m.transmissionSamplerSize.value.set(R.width, R.height), g.transmissionMap && (m.transmissionMap.value = g.transmissionMap, t(g.transmissionMap, m.transmissionMapTransform)), m.thickness.value = g.thickness, g.thicknessMap && (m.thicknessMap.value = g.thicknessMap, t(g.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = g.attenuationDistance, m.attenuationColor.value.copy(g.attenuationColor)), g.anisotropy > 0 && (m.anisotropyVector.value.set(g.anisotropy * Math.cos(g.anisotropyRotation), g.anisotropy * Math.sin(g.anisotropyRotation)), g.anisotropyMap && (m.anisotropyMap.value = g.anisotropyMap, t(g.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = g.specularIntensity, m.specularColor.value.copy(g.specularColor), g.specularColorMap && (m.specularColorMap.value = g.specularColorMap, t(g.specularColorMap, m.specularColorMapTransform)), g.specularIntensityMap && (m.specularIntensityMap.value = g.specularIntensityMap, t(g.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function _(m, g) {
    g.matcap && (m.matcap.value = g.matcap);
  }
  function M(m, g) {
    const R = e.get(g).light;
    m.referencePosition.value.setFromMatrixPosition(R.matrixWorld), m.nearDistance.value = R.shadow.camera.near, m.farDistance.value = R.shadow.camera.far;
  }
  return { refreshFogUniforms: i, refreshMaterialUniforms: r };
}
function x0(n, e, t, i) {
  let r = {}, o = {}, s = [];
  const a = n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);
  function c(x, S) {
    const b = S.program;
    i.uniformBlockBinding(x, b);
  }
  function l(x, S) {
    let b = r[x.id];
    b === void 0 && (m(x), b = d(x), r[x.id] = b, x.addEventListener("dispose", R));
    const w = S.program;
    i.updateUBOMapping(x, w);
    const v = e.render.frame;
    o[x.id] !== v && (u(x), o[x.id] = v);
  }
  function d(x) {
    const S = h();
    x.__bindingPointIndex = S;
    const b = n.createBuffer(), w = x.__size, v = x.usage;
    return n.bindBuffer(n.UNIFORM_BUFFER, b), n.bufferData(n.UNIFORM_BUFFER, w, v), n.bindBuffer(n.UNIFORM_BUFFER, null), n.bindBufferBase(n.UNIFORM_BUFFER, S, b), b;
  }
  function h() {
    for (let x = 0; x < a; x++)
      if (s.indexOf(x) === -1)
        return s.push(x), x;
    return at("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function u(x) {
    const S = r[x.id], b = x.uniforms, w = x.__cache;
    n.bindBuffer(n.UNIFORM_BUFFER, S);
    for (let v = 0, T = b.length; v < T; v++) {
      const B = b[v];
      if (Array.isArray(B))
        for (let I = 0, F = B.length; I < F; I++)
          p(B[I], v, I, w);
      else
        p(B, v, 0, w);
    }
    n.bindBuffer(n.UNIFORM_BUFFER, null);
  }
  function p(x, S, b, w) {
    if (M(x, S, b, w) === !0) {
      const v = x.__offset, T = x.value;
      if (Array.isArray(T)) {
        let B = 0;
        for (let I = 0; I < T.length; I++) {
          const F = T[I], q = g(F);
          _(F, x.__data, B), typeof F != "number" && typeof F != "boolean" && !F.isMatrix3 && !ArrayBuffer.isView(F) && (B += q.storage / Float32Array.BYTES_PER_ELEMENT);
        }
      } else
        _(T, x.__data, 0);
      n.bufferSubData(n.UNIFORM_BUFFER, v, x.__data);
    }
  }
  function _(x, S, b) {
    typeof x == "number" || typeof x == "boolean" ? S[0] = x : x.isMatrix3 ? (S[0] = x.elements[0], S[1] = x.elements[1], S[2] = x.elements[2], S[3] = 0, S[4] = x.elements[3], S[5] = x.elements[4], S[6] = x.elements[5], S[7] = 0, S[8] = x.elements[6], S[9] = x.elements[7], S[10] = x.elements[8], S[11] = 0) : ArrayBuffer.isView(x) ? S.set(new x.constructor(x.buffer, x.byteOffset, S.length)) : x.toArray(S, b);
  }
  function M(x, S, b, w) {
    const v = x.value, T = S + "_" + b;
    if (w[T] === void 0)
      return typeof v == "number" || typeof v == "boolean" ? w[T] = v : ArrayBuffer.isView(v) ? w[T] = v.slice() : w[T] = v.clone(), !0;
    {
      const B = w[T];
      if (typeof v == "number" || typeof v == "boolean") {
        if (B !== v)
          return w[T] = v, !0;
      } else {
        if (ArrayBuffer.isView(v))
          return !0;
        if (B.equals(v) === !1)
          return B.copy(v), !0;
      }
    }
    return !1;
  }
  function m(x) {
    const S = x.uniforms;
    let b = 0;
    const w = 16;
    for (let T = 0, B = S.length; T < B; T++) {
      const I = Array.isArray(S[T]) ? S[T] : [S[T]];
      for (let F = 0, q = I.length; F < q; F++) {
        const Y = I[F], O = Array.isArray(Y.value) ? Y.value : [Y.value];
        for (let W = 0, k = O.length; W < k; W++) {
          const D = O[W], ne = g(D), ie = b % w, ae = ie % ne.boundary, se = ie + ae;
          b += ae, se !== 0 && w - se < ne.storage && (b += w - se), Y.__data = new Float32Array(ne.storage / Float32Array.BYTES_PER_ELEMENT), Y.__offset = b, b += ne.storage;
        }
      }
    }
    const v = b % w;
    return v > 0 && (b += w - v), x.__size = b, x.__cache = {}, this;
  }
  function g(x) {
    const S = { boundary: 0, storage: 0 };
    return typeof x == "number" || typeof x == "boolean" ? (S.boundary = 4, S.storage = 4) : x.isVector2 ? (S.boundary = 8, S.storage = 8) : x.isVector3 || x.isColor ? (S.boundary = 16, S.storage = 12) : x.isVector4 ? (S.boundary = 16, S.storage = 16) : x.isMatrix3 ? (S.boundary = 48, S.storage = 48) : x.isMatrix4 ? (S.boundary = 64, S.storage = 64) : x.isTexture ? Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(x) ? (S.boundary = 16, S.storage = x.byteLength) : Ge("WebGLRenderer: Unsupported uniform value type.", x), S;
  }
  function R(x) {
    const S = x.target;
    S.removeEventListener("dispose", R);
    const b = s.indexOf(S.__bindingPointIndex);
    s.splice(b, 1), n.deleteBuffer(r[S.id]), delete r[S.id], delete o[S.id];
  }
  function C() {
    for (const x in r)
      n.deleteBuffer(r[x]);
    s = [], r = {}, o = {};
  }
  return { bind: c, update: l, dispose: C };
}
const S0 = new Uint16Array([12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428, 14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769, 13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403, 14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401, 14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104, 12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393, 14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871, 9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274, 14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123, 15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094, 14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563, 15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911, 14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122, 15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749, 14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183]);
let gn = null;
function M0() {
  return gn === null && (gn = new Zu(S0, 16, 16, hi, Bn), gn.name = "DFG_LUT", gn.minFilter = Vt, gn.magFilter = Vt, gn.wrapS = Ln, gn.wrapT = Ln, gn.generateMipmaps = !1, gn.needsUpdate = !0), gn;
}
class Mc {
  constructor(e = {}) {
    const { canvas: t = wu(), context: i = null, depth: r = !0, stencil: o = !1, alpha: s = !1, antialias: a = !1, premultipliedAlpha: c = !0, preserveDrawingBuffer: l = !1, powerPreference: d = "default", failIfMajorPerformanceCaveat: h = !1, reversedDepthBuffer: u = !1, outputBufferType: p = en } = e;
    this.isWebGLRenderer = !0;
    let _;
    if (i !== null) {
      if (typeof WebGLRenderingContext < "u" && i instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      _ = i.getContextAttributes().alpha;
    } else
      _ = s;
    const M = p, m = /* @__PURE__ */ new Set([Qs, Js, Zs]), g = /* @__PURE__ */ new Set([en, yn, ji, er, Ks, $s]), R = new Uint32Array(4), C = new Int32Array(4), x = new G();
    let S = null, b = null;
    const w = [], v = [];
    let T = null;
    this.domElement = t, this.debug = { checkShaderErrors: !0, onShaderError: null }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = xn, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    const B = this;
    let I = !1, F = null, q = null, Y = null, O = null;
    this._outputColorSpace = Zt;
    let W = 0, k = 0, D = null, ne = -1, ie = null;
    const ae = new Ct(), se = new Ct();
    let ze = null;
    const Ie = new lt(0);
    let Ne = 0, Z = t.width, ce = t.height, j = 1, ye = null, me = null;
    const P = new Ct(0, 0, Z, ce), et = new Ct(0, 0, Z, ce);
    let Ve = !1;
    const Xe = new ac();
    let ke = !1, qe = !1;
    const it = new Rt(), ht = new G(), ft = new Ct(), ct = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let ut = !1;
    function Qe() {
      return D === null ? j : 1;
    }
    let L = i;
    function dt(E, z) {
      return t.getContext(E, z);
    }
    try {
      const E = { alpha: !0, depth: r, stencil: o, antialias: a, premultipliedAlpha: c, preserveDrawingBuffer: l, powerPreference: d, failIfMajorPerformanceCaveat: h };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${Xs}`), t.addEventListener("webglcontextlost", pt, !1), t.addEventListener("webglcontextrestored", Q, !1), t.addEventListener("webglcontextcreationerror", pe, !1), L === null) {
        const z = "webgl2";
        if (L = dt(z, E), L === null)
          throw dt(z) ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
      }
    } catch (E) {
      throw at("WebGLRenderer: " + E.message), E;
    }
    let Ze, y, f, A, N, V, ee, re, H, J, le, ve, he, fe, Ee, Re, Ue, U, ue, te, de, ge, oe;
    function we() {
      Ze = new Mp(L), Ze.init(), de = new f0(L, Ze), y = new pp(L, Ze, e, de), f = new h0(L, Ze), y.reversedDepthBuffer && u && f.buffers.depth.setReversed(!0), q = L.createFramebuffer(), Y = L.createFramebuffer(), O = L.createFramebuffer(), A = new bp(L), N = new Jm(), V = new d0(L, Ze, f, N, y, de, A), ee = new Sp(B), re = new Ch(L), ge = new dp(L, re), H = new yp(L, re, A, ge), J = new wp(L, H, re, ge, A), U = new Tp(L, y, V), Ee = new mp(N), le = new Zm(B, ee, Ze, y, ge, Ee), ve = new E0(B, N), he = new jm(), fe = new o0(Ze), Ue = new hp(B, ee, f, J, _, c), Re = new u0(B, J, y), oe = new x0(L, A, y, f), ue = new fp(L, Ze, A), te = new Ap(L, Ze, A), A.programs = le.programs, B.capabilities = y, B.extensions = Ze, B.properties = N, B.renderLists = he, B.shadowMap = Re, B.state = f, B.info = A;
    }
    we(), M !== en && (T = new Rp(M, t.width, t.height, a, r, o));
    const Ae = new v0(B, L);
    this.xr = Ae, this.getContext = function() {
      return L;
    }, this.getContextAttributes = function() {
      return L.getContextAttributes();
    }, this.forceContextLoss = function() {
      const E = Ze.get("WEBGL_lose_context");
      E && E.loseContext();
    }, this.forceContextRestore = function() {
      const E = Ze.get("WEBGL_lose_context");
      E && E.restoreContext();
    }, this.getPixelRatio = function() {
      return j;
    }, this.setPixelRatio = function(E) {
      E !== void 0 && (j = E, this.setSize(Z, ce, !1));
    }, this.getSize = function(E) {
      return E.set(Z, ce);
    }, this.setSize = function(E, z, $ = !0) {
      if (Ae.isPresenting) {
        Ge("WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      Z = E, ce = z, t.width = Math.floor(E * j), t.height = Math.floor(z * j), $ === !0 && (t.style.width = E + "px", t.style.height = z + "px"), T !== null && T.setSize(t.width, t.height), this.setViewport(0, 0, E, z);
    }, this.getDrawingBufferSize = function(E) {
      return E.set(Z * j, ce * j).floor();
    }, this.setDrawingBufferSize = function(E, z, $) {
      Z = E, ce = z, j = $, t.width = Math.floor(E * $), t.height = Math.floor(z * $), this.setViewport(0, 0, E, z);
    }, this.setEffects = function(E) {
      if (M === en) {
        at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
        return;
      }
      if (E) {
        for (let z = 0; z < E.length; z++)
          if (E[z].isOutputPass === !0) {
            Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
            break;
          }
      }
      T.setEffects(E || []);
    }, this.getCurrentViewport = function(E) {
      return E.copy(ae);
    }, this.getViewport = function(E) {
      return E.copy(P);
    }, this.setViewport = function(E, z, $, X) {
      E.isVector4 ? P.set(E.x, E.y, E.z, E.w) : P.set(E, z, $, X), f.viewport(ae.copy(P).multiplyScalar(j).round());
    }, this.getScissor = function(E) {
      return E.copy(et);
    }, this.setScissor = function(E, z, $, X) {
      E.isVector4 ? et.set(E.x, E.y, E.z, E.w) : et.set(E, z, $, X), f.scissor(se.copy(et).multiplyScalar(j).round());
    }, this.getScissorTest = function() {
      return Ve;
    }, this.setScissorTest = function(E) {
      f.setScissorTest(Ve = E);
    }, this.setOpaqueSort = function(E) {
      ye = E;
    }, this.setTransparentSort = function(E) {
      me = E;
    }, this.getClearColor = function(E) {
      return E.copy(Ue.getClearColor());
    }, this.setClearColor = function() {
      Ue.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Ue.getClearAlpha();
    }, this.setClearAlpha = function() {
      Ue.setClearAlpha(...arguments);
    }, this.clear = function(E = !0, z = !0, $ = !0) {
      let X = 0;
      if (E) {
        let K = !1;
        if (D !== null) {
          const Me = D.texture.format;
          K = m.has(Me);
        }
        if (K) {
          const Me = D.texture.type, Te = g.has(Me), Se = Ue.getClearColor(), Ce = Ue.getClearAlpha(), Pe = Se.r, Ke = Se.g, je = Se.b;
          Te ? (R[0] = Pe, R[1] = Ke, R[2] = je, R[3] = Ce, L.clearBufferuiv(L.COLOR, 0, R)) : (C[0] = Pe, C[1] = Ke, C[2] = je, C[3] = Ce, L.clearBufferiv(L.COLOR, 0, C));
        } else
          X |= L.COLOR_BUFFER_BIT;
      }
      z && (X |= L.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(!0)), $ && (X |= L.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), X !== 0 && L.clear(X);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.setNodesHandler = function(E) {
      E.setRenderer(this), F = E;
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", pt, !1), t.removeEventListener("webglcontextrestored", Q, !1), t.removeEventListener("webglcontextcreationerror", pe, !1), Ue.dispose(), he.dispose(), fe.dispose(), N.dispose(), ee.dispose(), J.dispose(), ge.dispose(), oe.dispose(), le.dispose(), Ae.dispose(), Ae.removeEventListener("sessionstart", St), Ae.removeEventListener("sessionend", Fe), Mt.stop();
    };
    function pt(E) {
      E.preventDefault(), va("WebGLRenderer: Context Lost."), I = !0;
    }
    function Q() {
      va("WebGLRenderer: Context Restored."), I = !1;
      const E = A.autoReset, z = Re.enabled, $ = Re.autoUpdate, X = Re.needsUpdate, K = Re.type;
      we(), A.autoReset = E, Re.enabled = z, Re.autoUpdate = $, Re.needsUpdate = X, Re.type = K;
    }
    function pe(E) {
      at("WebGLRenderer: A WebGL context could not be created. Reason: ", E.statusMessage);
    }
    function xe(E) {
      const z = E.target;
      z.removeEventListener("dispose", xe), De(z);
    }
    function De(E) {
      rt(E), N.remove(E);
    }
    function rt(E) {
      const z = N.get(E).programs;
      z !== void 0 && (z.forEach(function($) {
        le.releaseProgram($);
      }), E.isShaderMaterial && le.releaseShaderCache(E));
    }
    this.renderBufferDirect = function(E, z, $, X, K, Me) {
      z === null && (z = ct);
      const Te = K.isMesh && K.matrixWorld.determinantAffine() < 0, Se = Vc(E, z, $, X, K);
      f.setMaterial(X, Te);
      let Ce = $.index, Pe = 1;
      if (X.wireframe === !0) {
        if (Ce = H.getWireframeAttribute($), Ce === void 0) return;
        Pe = 2;
      }
      const Ke = $.drawRange, je = $.attributes.position;
      let Le = Ke.start * Pe, vt = (Ke.start + Ke.count) * Pe;
      Me !== null && (Le = Math.max(Le, Me.start * Pe), vt = Math.min(vt, (Me.start + Me.count) * Pe)), Ce !== null ? (Le = Math.max(Le, 0), vt = Math.min(vt, Ce.count)) : je != null && (Le = Math.max(Le, 0), vt = Math.min(vt, je.count));
      const bt = vt - Le;
      if (bt < 0 || bt === 1 / 0) return;
      ge.setup(K, X, Se, $, Ce);
      let yt, _t = ue;
      if (Ce !== null && (yt = re.get(Ce), _t = te, _t.setIndex(yt)), K.isMesh)
        X.wireframe === !0 ? (f.setLineWidth(X.wireframeLinewidth * Qe()), _t.setMode(L.LINES)) : _t.setMode(L.TRIANGLES);
      else if (K.isLine) {
        let Bt = X.linewidth;
        Bt === void 0 && (Bt = 1), f.setLineWidth(Bt * Qe()), K.isLineSegments ? _t.setMode(L.LINES) : K.isLineLoop ? _t.setMode(L.LINE_LOOP) : _t.setMode(L.LINE_STRIP);
      } else K.isPoints ? _t.setMode(L.POINTS) : K.isSprite && _t.setMode(L.TRIANGLES);
      if (K.isBatchedMesh)
        if (Ze.get("WEBGL_multi_draw"))
          _t.renderMultiDraw(K._multiDrawStarts, K._multiDrawCounts, K._multiDrawCount);
        else {
          const Bt = K._multiDrawStarts, be = K._multiDrawCounts, Xt = K._multiDrawCount, st = Ce ? re.get(Ce).bytesPerElement : 1, Qt = N.get(X).currentProgram.getUniforms();
          for (let pn = 0; pn < Xt; pn++)
            Qt.setValue(L, "_gl_DrawID", pn), _t.render(Bt[pn] / st, be[pn]);
        }
      else if (K.isInstancedMesh)
        _t.renderInstances(Le, bt, K.count);
      else if ($.isInstancedBufferGeometry) {
        const Bt = $._maxInstanceCount !== void 0 ? $._maxInstanceCount : 1 / 0, be = Math.min($.instanceCount, Bt);
        _t.renderInstances(Le, bt, be);
      } else
        _t.render(Le, bt);
    };
    function He(E, z, $) {
      E.transparent === !0 && E.side === Dn && E.forceSinglePass === !1 ? (E.side = qt, E.needsUpdate = !0, or(E, z, $), E.side = Un, E.needsUpdate = !0, or(E, z, $), E.side = Dn) : or(E, z, $);
    }
    this.compile = function(E, z, $ = null) {
      $ === null && ($ = E), b = fe.get($), b.init(z), v.push(b), $.traverseVisible(function(K) {
        K.isLight && K.layers.test(z.layers) && (b.pushLight(K), K.castShadow && b.pushShadow(K));
      }), E !== $ && E.traverseVisible(function(K) {
        K.isLight && K.layers.test(z.layers) && (b.pushLight(K), K.castShadow && b.pushShadow(K));
      }), b.setupLights();
      const X = /* @__PURE__ */ new Set();
      return E.traverse(function(K) {
        if (!(K.isMesh || K.isPoints || K.isLine || K.isSprite))
          return;
        const Me = K.material;
        if (Me)
          if (Array.isArray(Me))
            for (let Te = 0; Te < Me.length; Te++) {
              const Se = Me[Te];
              He(Se, $, K), X.add(Se);
            }
          else
            He(Me, $, K), X.add(Me);
      }), b = v.pop(), X;
    }, this.compileAsync = function(E, z, $ = null) {
      const X = this.compile(E, z, $);
      return new Promise((K) => {
        function Me() {
          if (X.forEach(function(Te) {
            N.get(Te).currentProgram.isReady() && X.delete(Te);
          }), X.size === 0) {
            K(E);
            return;
          }
          setTimeout(Me, 10);
        }
        Ze.get("KHR_parallel_shader_compile") !== null ? Me() : setTimeout(Me, 10);
      });
    };
    let Ye = null;
    function gt(E) {
      Ye && Ye(E);
    }
    function St() {
      Mt.stop();
    }
    function Fe() {
      Mt.start();
    }
    const Mt = new pc();
    Mt.setAnimationLoop(gt), typeof self < "u" && Mt.setContext(self), this.setAnimationLoop = function(E) {
      Ye = E, Ae.setAnimationLoop(E), E === null ? Mt.stop() : Mt.start();
    }, Ae.addEventListener("sessionstart", St), Ae.addEventListener("sessionend", Fe), this.render = function(E, z) {
      if (z !== void 0 && z.isCamera !== !0) {
        at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (I === !0) return;
      F !== null && F.renderStart(E, z);
      const $ = Ae.enabled === !0 && Ae.isPresenting === !0, X = T !== null && (D === null || $) && T.begin(B, D);
      if (E.matrixWorldAutoUpdate === !0 && E.updateMatrixWorld(), z.parent === null && z.matrixWorldAutoUpdate === !0 && z.updateMatrixWorld(), Ae.enabled === !0 && Ae.isPresenting === !0 && (T === null || T.isCompositing() === !1) && (Ae.cameraAutoUpdate === !0 && Ae.updateCamera(z), z = Ae.getCamera()), E.isScene === !0 && E.onBeforeRender(B, E, z, D), b = fe.get(E, v.length), b.init(z), b.state.textureUnits = V.getTextureUnits(), v.push(b), it.multiplyMatrices(z.projectionMatrix, z.matrixWorldInverse), Xe.setFromProjectionMatrix(it, En, z.reversedDepth), qe = this.localClippingEnabled, ke = Ee.init(this.clippingPlanes, qe), S = he.get(E, w.length), S.init(), w.push(S), Ae.enabled === !0 && Ae.isPresenting === !0) {
        const Te = B.xr.getDepthSensingMesh();
        Te !== null && Nt(Te, z, -1 / 0, B.sortObjects);
      }
      Nt(E, z, 0, B.sortObjects), S.finish(), B.sortObjects === !0 && S.sort(ye, me, z.reversedDepth), ut = Ae.enabled === !1 || Ae.isPresenting === !1 || Ae.hasDepthSensing() === !1, ut && Ue.addToRenderList(S, E), this.info.render.frame++, this.info.autoReset === !0 && this.info.reset(), ke === !0 && Ee.beginShadows();
      const K = b.state.shadowsArray;
      if (Re.render(K, E, z), ke === !0 && Ee.endShadows(), (X && T.hasRenderPass()) === !1) {
        const Te = S.opaque, Se = S.transmissive;
        if (b.setupLights(), z.isArrayCamera) {
          const Ce = z.cameras;
          if (Se.length > 0)
            for (let Pe = 0, Ke = Ce.length; Pe < Ke; Pe++) {
              const je = Ce[Pe];
              Oe(Te, Se, E, je);
            }
          ut && Ue.render(E);
          for (let Pe = 0, Ke = Ce.length; Pe < Ke; Pe++) {
            const je = Ce[Pe];
            At(S, E, je, je.viewport);
          }
        } else
          Se.length > 0 && Oe(Te, Se, E, z), ut && Ue.render(E), At(S, E, z);
      }
      D !== null && k === 0 && (V.updateMultisampleRenderTarget(D), V.updateRenderTargetMipmap(D)), X && T.end(B), E.isScene === !0 && E.onAfterRender(B, E, z), ge.resetDefaultState(), ne = -1, ie = null, v.pop(), v.length > 0 ? (b = v[v.length - 1], V.setTextureUnits(b.state.textureUnits), ke === !0 && Ee.setGlobalState(B.clippingPlanes, b.state.camera)) : b = null, w.pop(), w.length > 0 ? S = w[w.length - 1] : S = null, F !== null && F.renderEnd();
    };
    function Nt(E, z, $, X) {
      if (E.visible === !1) return;
      if (E.layers.test(z.layers)) {
        if (E.isGroup)
          $ = E.renderOrder;
        else if (E.isLOD)
          E.autoUpdate === !0 && E.update(z);
        else if (E.isLightProbeGrid)
          b.pushLightProbeGrid(E);
        else if (E.isLight)
          b.pushLight(E), E.castShadow && b.pushShadow(E);
        else if (E.isSprite) {
          if (!E.frustumCulled || Xe.intersectsSprite(E)) {
            X && ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(it);
            const Te = J.update(E), Se = E.material;
            Se.visible && S.push(E, Te, Se, $, ft.z, null);
          }
        } else if ((E.isMesh || E.isLine || E.isPoints) && (!E.frustumCulled || Xe.intersectsObject(E))) {
          const Te = J.update(E), Se = E.material;
          if (X && (E.boundingSphere !== void 0 ? (E.boundingSphere === null && E.computeBoundingSphere(), ft.copy(E.boundingSphere.center)) : (Te.boundingSphere === null && Te.computeBoundingSphere(), ft.copy(Te.boundingSphere.center)), ft.applyMatrix4(E.matrixWorld).applyMatrix4(it)), Array.isArray(Se)) {
            const Ce = Te.groups;
            for (let Pe = 0, Ke = Ce.length; Pe < Ke; Pe++) {
              const je = Ce[Pe], Le = Se[je.materialIndex];
              Le && Le.visible && S.push(E, Te, Le, $, ft.z, je);
            }
          } else Se.visible && S.push(E, Te, Se, $, ft.z, null);
        }
      }
      const Me = E.children;
      for (let Te = 0, Se = Me.length; Te < Se; Te++)
        Nt(Me[Te], z, $, X);
    }
    function At(E, z, $, X) {
      const { opaque: K, transmissive: Me, transparent: Te } = E;
      b.setupLightsView($), ke === !0 && Ee.setGlobalState(B.clippingPlanes, $), X && f.viewport(ae.copy(X)), K.length > 0 && Ut(K, z, $), Me.length > 0 && Ut(Me, z, $), Te.length > 0 && Ut(Te, z, $), f.buffers.depth.setTest(!0), f.buffers.depth.setMask(!0), f.buffers.color.setMask(!0), f.setPolygonOffset(!1);
    }
    function Oe(E, z, $, X) {
      if (($.isScene === !0 ? $.overrideMaterial : null) !== null)
        return;
      if (b.state.transmissionRenderTarget[X.id] === void 0) {
        const Le = Ze.has("EXT_color_buffer_half_float") || Ze.has("EXT_color_buffer_float");
        b.state.transmissionRenderTarget[X.id] = new Sn(1, 1, { generateMipmaps: !0, type: Le ? Bn : en, minFilter: ai, samples: Math.max(4, y.samples), stencilBuffer: o, resolveDepthBuffer: !1, resolveStencilBuffer: !1, colorSpace: ot.workingColorSpace });
      }
      const Me = b.state.transmissionRenderTarget[X.id], Te = X.viewport || ae;
      Me.setSize(Te.z * B.transmissionResolutionScale, Te.w * B.transmissionResolutionScale);
      const Se = B.getRenderTarget(), Ce = B.getActiveCubeFace(), Pe = B.getActiveMipmapLevel();
      B.setRenderTarget(Me), B.getClearColor(Ie), Ne = B.getClearAlpha(), Ne < 1 && B.setClearColor(16777215, 0.5), B.clear(), ut && Ue.render($);
      const Ke = B.toneMapping;
      B.toneMapping = xn;
      const je = X.viewport;
      if (X.viewport !== void 0 && (X.viewport = void 0), b.setupLightsView(X), ke === !0 && Ee.setGlobalState(B.clippingPlanes, X), Ut(E, $, X), V.updateMultisampleRenderTarget(Me), V.updateRenderTargetMipmap(Me), Ze.has("WEBGL_multisampled_render_to_texture") === !1) {
        let Le = !1;
        for (let vt = 0, bt = z.length; vt < bt; vt++) {
          const yt = z[vt], { object: _t, geometry: Bt, material: be, group: Xt } = yt;
          if (be.side === Dn && _t.layers.test(X.layers)) {
            const st = be.side;
            be.side = qt, be.needsUpdate = !0, Vi(_t, $, X, Bt, be, Xt), be.side = st, be.needsUpdate = !0, Le = !0;
          }
        }
        Le === !0 && (V.updateMultisampleRenderTarget(Me), V.updateRenderTargetMipmap(Me));
      }
      B.setRenderTarget(Se, Ce, Pe), B.setClearColor(Ie, Ne), je !== void 0 && (X.viewport = je), B.toneMapping = Ke;
    }
    function Ut(E, z, $) {
      const X = z.isScene === !0 ? z.overrideMaterial : null;
      for (let K = 0, Me = E.length; K < Me; K++) {
        const Te = E[K], { object: Se, geometry: Ce, group: Pe } = Te;
        let Ke = Te.material;
        Ke.allowOverride === !0 && X !== null && (Ke = X), Se.layers.test($.layers) && Vi(Se, z, $, Ce, Ke, Pe);
      }
    }
    function Vi(E, z, $, X, K, Me) {
      E.onBeforeRender(B, z, $, X, K, Me), E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse, E.matrixWorld), E.normalMatrix.getNormalMatrix(E.modelViewMatrix), K.onBeforeRender(B, z, $, X, E, Me), K.transparent === !0 && K.side === Dn && K.forceSinglePass === !1 ? (K.side = qt, K.needsUpdate = !0, B.renderBufferDirect($, z, X, K, E, Me), K.side = Un, K.needsUpdate = !0, B.renderBufferDirect($, z, X, K, E, Me), K.side = Dn) : B.renderBufferDirect($, z, X, K, E, Me), E.onAfterRender(B, z, $, X, K, Me);
    }
    function or(E, z, $) {
      z.isScene !== !0 && (z = ct);
      const X = N.get(E), K = b.state.lights, Me = b.state.shadowsArray, Te = K.state.version, Se = le.getParameters(E, K.state, Me, z, $, b.state.lightProbeGridArray), Ce = le.getProgramCacheKey(Se);
      let Pe = X.programs;
      X.environment = E.isMeshStandardMaterial || E.isMeshLambertMaterial || E.isMeshPhongMaterial ? z.environment : null, X.fog = z.fog;
      const Ke = E.isMeshStandardMaterial || E.isMeshLambertMaterial && !E.envMap || E.isMeshPhongMaterial && !E.envMap;
      X.envMap = ee.get(E.envMap || X.environment, Ke), X.envMapRotation = X.environment !== null && E.envMap === null ? z.environmentRotation : E.envMapRotation, Pe === void 0 && (E.addEventListener("dispose", xe), Pe = /* @__PURE__ */ new Map(), X.programs = Pe);
      let je = Pe.get(Ce);
      if (je !== void 0) {
        if (X.currentProgram === je && X.lightsStateVersion === Te)
          return aa(E, Se), je;
      } else
        Se.uniforms = le.getUniforms(E), F !== null && E.isNodeMaterial && F.build(E, $, Se), E.onBeforeCompile(Se, B), je = le.acquireProgram(Se, Ce), Pe.set(Ce, je), X.uniforms = Se.uniforms;
      const Le = X.uniforms;
      return (!E.isShaderMaterial && !E.isRawShaderMaterial || E.clipping === !0) && (Le.clippingPlanes = Ee.uniform), aa(E, Se), X.needsLights = Hc(E), X.lightsStateVersion = Te, X.needsLights && (Le.ambientLightColor.value = K.state.ambient, Le.lightProbe.value = K.state.probe, Le.directionalLights.value = K.state.directional, Le.directionalLightShadows.value = K.state.directionalShadow, Le.spotLights.value = K.state.spot, Le.spotLightShadows.value = K.state.spotShadow, Le.rectAreaLights.value = K.state.rectArea, Le.ltc_1.value = K.state.rectAreaLTC1, Le.ltc_2.value = K.state.rectAreaLTC2, Le.pointLights.value = K.state.point, Le.pointLightShadows.value = K.state.pointShadow, Le.hemisphereLights.value = K.state.hemi, Le.directionalShadowMatrix.value = K.state.directionalShadowMatrix, Le.spotLightMatrix.value = K.state.spotLightMatrix, Le.spotLightMap.value = K.state.spotLightMap, Le.pointShadowMatrix.value = K.state.pointShadowMatrix), X.lightProbeGrid = b.state.lightProbeGridArray.length > 0, X.currentProgram = je, X.uniformsList = null, je;
    }
    function sa(E) {
      if (E.uniformsList === null) {
        const z = E.currentProgram.getUniforms();
        E.uniformsList = Gr.seqWithValue(z.seq, E.uniforms);
      }
      return E.uniformsList;
    }
    function aa(E, z) {
      const $ = N.get(E);
      $.outputColorSpace = z.outputColorSpace, $.batching = z.batching, $.batchingColor = z.batchingColor, $.instancing = z.instancing, $.instancingColor = z.instancingColor, $.instancingMorph = z.instancingMorph, $.skinning = z.skinning, $.morphTargets = z.morphTargets, $.morphNormals = z.morphNormals, $.morphColors = z.morphColors, $.morphTargetsCount = z.morphTargetsCount, $.numClippingPlanes = z.numClippingPlanes, $.numIntersection = z.numClipIntersection, $.vertexAlphas = z.vertexAlphas, $.vertexTangents = z.vertexTangents, $.toneMapping = z.toneMapping;
    }
    function zc(E, z) {
      if (E.length === 0) return null;
      if (E.length === 1)
        return E[0].texture !== null ? E[0] : null;
      x.setFromMatrixPosition(z.matrixWorld);
      for (let $ = 0, X = E.length; $ < X; $++) {
        const K = E[$];
        if (K.texture !== null && K.boundingBox.containsPoint(x)) return K;
      }
      return null;
    }
    function Vc(E, z, $, X, K) {
      z.isScene !== !0 && (z = ct), V.resetTextureUnits();
      const Me = z.fog, Te = X.isMeshStandardMaterial || X.isMeshLambertMaterial || X.isMeshPhongMaterial ? z.environment : null, Se = D === null ? B.outputColorSpace : D.isXRRenderTarget === !0 ? D.texture.colorSpace : ot.workingColorSpace, Ce = X.isMeshStandardMaterial || X.isMeshLambertMaterial && !X.envMap || X.isMeshPhongMaterial && !X.envMap, Pe = ee.get(X.envMap || Te, Ce), Ke = X.vertexColors === !0 && !!$.attributes.color && $.attributes.color.itemSize === 4, je = !!$.attributes.tangent && (!!X.normalMap || X.anisotropy > 0), Le = !!$.morphAttributes.position, vt = !!$.morphAttributes.normal, bt = !!$.morphAttributes.color;
      let yt = xn;
      X.toneMapped && (D === null || D.isXRRenderTarget === !0) && (yt = B.toneMapping);
      const _t = $.morphAttributes.position || $.morphAttributes.normal || $.morphAttributes.color, Bt = _t !== void 0 ? _t.length : 0, be = N.get(X), Xt = b.state.lights;
      if (ke === !0 && (qe === !0 || E !== ie)) {
        const xt = E === ie && X.id === ne;
        Ee.setState(X, E, xt);
      }
      let st = !1;
      X.version === be.__version ? (be.needsLights && be.lightsStateVersion !== Xt.state.version || be.outputColorSpace !== Se || K.isBatchedMesh && be.batching === !1 || !K.isBatchedMesh && be.batching === !0 || K.isBatchedMesh && be.batchingColor === !0 && K.colorTexture === null || K.isBatchedMesh && be.batchingColor === !1 && K.colorTexture !== null || K.isInstancedMesh && be.instancing === !1 || !K.isInstancedMesh && be.instancing === !0 || K.isSkinnedMesh && be.skinning === !1 || !K.isSkinnedMesh && be.skinning === !0 || K.isInstancedMesh && be.instancingColor === !0 && K.instanceColor === null || K.isInstancedMesh && be.instancingColor === !1 && K.instanceColor !== null || K.isInstancedMesh && be.instancingMorph === !0 && K.morphTexture === null || K.isInstancedMesh && be.instancingMorph === !1 && K.morphTexture !== null || be.envMap !== Pe || X.fog === !0 && be.fog !== Me || be.numClippingPlanes !== void 0 && (be.numClippingPlanes !== Ee.numPlanes || be.numIntersection !== Ee.numIntersection) || be.vertexAlphas !== Ke || be.vertexTangents !== je || be.morphTargets !== Le || be.morphNormals !== vt || be.morphColors !== bt || be.toneMapping !== yt || be.morphTargetsCount !== Bt || !!be.lightProbeGrid != b.state.lightProbeGridArray.length > 0) && (st = !0) : (st = !0, be.__version = X.version);
      let Qt = be.currentProgram;
      st === !0 && (Qt = or(X, z, K), F && X.isNodeMaterial && F.onUpdateProgram(X, Qt, be));
      let pn = !1, zn = !1, pi = !1;
      const Et = Qt.getUniforms(), Tt = be.uniforms;
      if (f.useProgram(Qt.program) && (pn = !0, zn = !0, pi = !0), X.id !== ne && (ne = X.id, zn = !0), be.needsLights) {
        const xt = zc(b.state.lightProbeGridArray, K);
        be.lightProbeGrid !== xt && (be.lightProbeGrid = xt, zn = !0);
      }
      if (pn || ie !== E) {
        f.buffers.depth.getReversed() && E.reversedDepth !== !0 && (E._reversedDepth = !0, E.updateProjectionMatrix()), Et.setValue(L, "projectionMatrix", E.projectionMatrix), Et.setValue(L, "viewMatrix", E.matrixWorldInverse);
        const Gn = Et.map.cameraPosition;
        Gn !== void 0 && Gn.setValue(L, ht.setFromMatrixPosition(E.matrixWorld)), y.logarithmicDepthBuffer && Et.setValue(L, "logDepthBufFC", 2 / (Math.log(E.far + 1) / Math.LN2)), (X.isMeshPhongMaterial || X.isMeshToonMaterial || X.isMeshLambertMaterial || X.isMeshBasicMaterial || X.isMeshStandardMaterial || X.isShaderMaterial) && Et.setValue(L, "isOrthographic", E.isOrthographicCamera === !0), ie !== E && (ie = E, zn = !0, pi = !0);
      }
      if (be.needsLights && (Xt.state.directionalShadowMap.length > 0 && Et.setValue(L, "directionalShadowMap", Xt.state.directionalShadowMap, V), Xt.state.spotShadowMap.length > 0 && Et.setValue(L, "spotShadowMap", Xt.state.spotShadowMap, V), Xt.state.pointShadowMap.length > 0 && Et.setValue(L, "pointShadowMap", Xt.state.pointShadowMap, V)), K.isSkinnedMesh) {
        Et.setOptional(L, K, "bindMatrix"), Et.setOptional(L, K, "bindMatrixInverse");
        const xt = K.skeleton;
        xt && (xt.boneTexture === null && xt.computeBoneTexture(), Et.setValue(L, "boneTexture", xt.boneTexture, V));
      }
      K.isBatchedMesh && (Et.setOptional(L, K, "batchingTexture"), Et.setValue(L, "batchingTexture", K._matricesTexture, V), Et.setOptional(L, K, "batchingIdTexture"), Et.setValue(L, "batchingIdTexture", K._indirectTexture, V), Et.setOptional(L, K, "batchingColorTexture"), K._colorsTexture !== null && Et.setValue(L, "batchingColorTexture", K._colorsTexture, V));
      const Vn = $.morphAttributes;
      if ((Vn.position !== void 0 || Vn.normal !== void 0 || Vn.color !== void 0) && U.update(K, $, Qt), (zn || be.receiveShadow !== K.receiveShadow) && (be.receiveShadow = K.receiveShadow, Et.setValue(L, "receiveShadow", K.receiveShadow)), (X.isMeshStandardMaterial || X.isMeshLambertMaterial || X.isMeshPhongMaterial) && X.envMap === null && z.environment !== null && (Tt.envMapIntensity.value = z.environmentIntensity), Tt.dfgLUT !== void 0 && (Tt.dfgLUT.value = M0()), zn) {
        if (Et.setValue(L, "toneMappingExposure", B.toneMappingExposure), be.needsLights && Gc(Tt, pi), Me && X.fog === !0 && ve.refreshFogUniforms(Tt, Me), ve.refreshMaterialUniforms(Tt, X, j, ce, b.state.transmissionRenderTarget[E.id]), be.needsLights && be.lightProbeGrid) {
          const xt = be.lightProbeGrid;
          Tt.probesSH.value = xt.texture, Tt.probesMin.value.copy(xt.boundingBox.min), Tt.probesMax.value.copy(xt.boundingBox.max), Tt.probesResolution.value.copy(xt.resolution);
        }
        Gr.upload(L, sa(be), Tt, V);
      }
      if (X.isShaderMaterial && X.uniformsNeedUpdate === !0 && (Gr.upload(L, sa(be), Tt, V), X.uniformsNeedUpdate = !1), X.isSpriteMaterial && Et.setValue(L, "center", K.center), Et.setValue(L, "modelViewMatrix", K.modelViewMatrix), Et.setValue(L, "normalMatrix", K.normalMatrix), Et.setValue(L, "modelMatrix", K.matrixWorld), X.uniformsGroups !== void 0) {
        const xt = X.uniformsGroups;
        for (let Gn = 0, mi = xt.length; Gn < mi; Gn++) {
          const la = xt[Gn];
          oe.update(la, Qt), oe.bind(la, Qt);
        }
      }
      return Qt;
    }
    function Gc(E, z) {
      E.ambientLightColor.needsUpdate = z, E.lightProbe.needsUpdate = z, E.directionalLights.needsUpdate = z, E.directionalLightShadows.needsUpdate = z, E.pointLights.needsUpdate = z, E.pointLightShadows.needsUpdate = z, E.spotLights.needsUpdate = z, E.spotLightShadows.needsUpdate = z, E.rectAreaLights.needsUpdate = z, E.hemisphereLights.needsUpdate = z;
    }
    function Hc(E) {
      return E.isMeshLambertMaterial || E.isMeshToonMaterial || E.isMeshPhongMaterial || E.isMeshStandardMaterial || E.isShadowMaterial || E.isShaderMaterial && E.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return W;
    }, this.getActiveMipmapLevel = function() {
      return k;
    }, this.getRenderTarget = function() {
      return D;
    }, this.setRenderTargetTextures = function(E, z, $) {
      const X = N.get(E);
      X.__autoAllocateDepthBuffer = E.resolveDepthBuffer === !1, X.__autoAllocateDepthBuffer === !1 && (X.__useRenderToTexture = !1), N.get(E.texture).__webglTexture = z, N.get(E.depthTexture).__webglTexture = X.__autoAllocateDepthBuffer ? void 0 : $, X.__hasExternalTextures = !0;
    }, this.setRenderTargetFramebuffer = function(E, z) {
      const $ = N.get(E);
      $.__webglFramebuffer = z, $.__useDefaultFramebuffer = z === void 0;
    }, this.setRenderTarget = function(E, z = 0, $ = 0) {
      D = E, W = z, k = $;
      let X = null, K = !1, Me = !1;
      if (E) {
        const Se = N.get(E);
        if (Se.__useDefaultFramebuffer !== void 0) {
          f.bindFramebuffer(L.FRAMEBUFFER, Se.__webglFramebuffer), ae.copy(E.viewport), se.copy(E.scissor), ze = E.scissorTest, f.viewport(ae), f.scissor(se), f.setScissorTest(ze), ne = -1;
          return;
        } else if (Se.__webglFramebuffer === void 0)
          V.setupRenderTarget(E);
        else if (Se.__hasExternalTextures)
          V.rebindTextures(E, N.get(E.texture).__webglTexture, N.get(E.depthTexture).__webglTexture);
        else if (E.depthBuffer) {
          const Ke = E.depthTexture;
          if (Se.__boundDepthTexture !== Ke) {
            if (Ke !== null && N.has(Ke) && (E.width !== Ke.image.width || E.height !== Ke.image.height))
              throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
            V.setupDepthRenderbuffer(E);
          }
        }
        const Ce = E.texture;
        (Ce.isData3DTexture || Ce.isDataArrayTexture || Ce.isCompressedArrayTexture) && (Me = !0);
        const Pe = N.get(E).__webglFramebuffer;
        E.isWebGLCubeRenderTarget ? (Array.isArray(Pe[z]) ? X = Pe[z][$] : X = Pe[z], K = !0) : E.samples > 0 && V.useMultisampledRTT(E) === !1 ? X = N.get(E).__webglMultisampledFramebuffer : Array.isArray(Pe) ? X = Pe[$] : X = Pe, ae.copy(E.viewport), se.copy(E.scissor), ze = E.scissorTest;
      } else
        ae.copy(P).multiplyScalar(j).floor(), se.copy(et).multiplyScalar(j).floor(), ze = Ve;
      if ($ !== 0 && (X = q), f.bindFramebuffer(L.FRAMEBUFFER, X) && f.drawBuffers(E, X), f.viewport(ae), f.scissor(se), f.setScissorTest(ze), K) {
        const Se = N.get(E.texture);
        L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_CUBE_MAP_POSITIVE_X + z, Se.__webglTexture, $);
      } else if (Me) {
        const Se = z;
        for (let Ce = 0; Ce < E.textures.length; Ce++) {
          const Pe = N.get(E.textures[Ce]);
          L.framebufferTextureLayer(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0 + Ce, Pe.__webglTexture, $, Se);
        }
      } else if (E !== null && $ !== 0) {
        const Se = N.get(E.texture);
        L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, Se.__webglTexture, $);
      }
      ne = -1;
    }, this.readRenderTargetPixels = function(E, z, $, X, K, Me, Te, Se = 0) {
      if (!(E && E.isWebGLRenderTarget)) {
        at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Ce = N.get(E).__webglFramebuffer;
      if (E.isWebGLCubeRenderTarget && Te !== void 0 && (Ce = Ce[Te]), Ce) {
        f.bindFramebuffer(L.FRAMEBUFFER, Ce);
        try {
          const Pe = E.textures[Se], Ke = Pe.format, je = Pe.type;
          if (E.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + Se), !y.textureFormatReadable(Ke)) {
            at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!y.textureTypeReadable(je)) {
            at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          z >= 0 && z <= E.width - X && $ >= 0 && $ <= E.height - K && L.readPixels(z, $, X, K, de.convert(Ke), de.convert(je), Me);
        } finally {
          const Pe = D !== null ? N.get(D).__webglFramebuffer : null;
          f.bindFramebuffer(L.FRAMEBUFFER, Pe);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(E, z, $, X, K, Me, Te, Se = 0) {
      if (!(E && E.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Ce = N.get(E).__webglFramebuffer;
      if (E.isWebGLCubeRenderTarget && Te !== void 0 && (Ce = Ce[Te]), Ce)
        if (z >= 0 && z <= E.width - X && $ >= 0 && $ <= E.height - K) {
          f.bindFramebuffer(L.FRAMEBUFFER, Ce);
          const Pe = E.textures[Se], Ke = Pe.format, je = Pe.type;
          if (E.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + Se), !y.textureFormatReadable(Ke))
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
          if (!y.textureTypeReadable(je))
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
          const Le = L.createBuffer();
          L.bindBuffer(L.PIXEL_PACK_BUFFER, Le), L.bufferData(L.PIXEL_PACK_BUFFER, Me.byteLength, L.STREAM_READ), L.readPixels(z, $, X, K, de.convert(Ke), de.convert(je), 0);
          const vt = D !== null ? N.get(D).__webglFramebuffer : null;
          f.bindFramebuffer(L.FRAMEBUFFER, vt);
          const bt = L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return L.flush(), await Cu(L, bt, 4), L.bindBuffer(L.PIXEL_PACK_BUFFER, Le), L.getBufferSubData(L.PIXEL_PACK_BUFFER, 0, Me), L.deleteBuffer(Le), L.deleteSync(bt), Me;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(E, z = null, $ = 0) {
      const X = Math.pow(2, -$), K = Math.floor(E.image.width * X), Me = Math.floor(E.image.height * X), Te = z !== null ? z.x : 0, Se = z !== null ? z.y : 0;
      V.setTexture2D(E, 0), L.copyTexSubImage2D(L.TEXTURE_2D, $, 0, 0, Te, Se, K, Me), f.unbindTexture();
    }, this.copyTextureToTexture = function(E, z, $ = null, X = null, K = 0, Me = 0) {
      let Te, Se, Ce, Pe, Ke, je, Le, vt, bt;
      const yt = E.isCompressedTexture ? E.mipmaps[Me] : E.image;
      if ($ !== null)
        Te = $.max.x - $.min.x, Se = $.max.y - $.min.y, Ce = $.isBox3 ? $.max.z - $.min.z : 1, Pe = $.min.x, Ke = $.min.y, je = $.isBox3 ? $.min.z : 0;
      else {
        const Tt = Math.pow(2, -K);
        Te = Math.floor(yt.width * Tt), Se = Math.floor(yt.height * Tt), E.isDataArrayTexture ? Ce = yt.depth : E.isData3DTexture ? Ce = Math.floor(yt.depth * Tt) : Ce = 1, Pe = 0, Ke = 0, je = 0;
      }
      X !== null ? (Le = X.x, vt = X.y, bt = X.z) : (Le = 0, vt = 0, bt = 0);
      const _t = de.convert(z.format), Bt = de.convert(z.type);
      let be;
      z.isData3DTexture ? (V.setTexture3D(z, 0), be = L.TEXTURE_3D) : z.isDataArrayTexture || z.isCompressedArrayTexture ? (V.setTexture2DArray(z, 0), be = L.TEXTURE_2D_ARRAY) : (V.setTexture2D(z, 0), be = L.TEXTURE_2D), f.activeTexture(L.TEXTURE0), f.pixelStorei(L.UNPACK_FLIP_Y_WEBGL, z.flipY), f.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL, z.premultiplyAlpha), f.pixelStorei(L.UNPACK_ALIGNMENT, z.unpackAlignment);
      const Xt = f.getParameter(L.UNPACK_ROW_LENGTH), st = f.getParameter(L.UNPACK_IMAGE_HEIGHT), Qt = f.getParameter(L.UNPACK_SKIP_PIXELS), pn = f.getParameter(L.UNPACK_SKIP_ROWS), zn = f.getParameter(L.UNPACK_SKIP_IMAGES);
      f.pixelStorei(L.UNPACK_ROW_LENGTH, yt.width), f.pixelStorei(L.UNPACK_IMAGE_HEIGHT, yt.height), f.pixelStorei(L.UNPACK_SKIP_PIXELS, Pe), f.pixelStorei(L.UNPACK_SKIP_ROWS, Ke), f.pixelStorei(L.UNPACK_SKIP_IMAGES, je);
      const pi = E.isDataArrayTexture || E.isData3DTexture, Et = z.isDataArrayTexture || z.isData3DTexture;
      if (E.isDepthTexture) {
        const Tt = N.get(E), Vn = N.get(z), xt = N.get(Tt.__renderTarget), Gn = N.get(Vn.__renderTarget);
        f.bindFramebuffer(L.READ_FRAMEBUFFER, xt.__webglFramebuffer), f.bindFramebuffer(L.DRAW_FRAMEBUFFER, Gn.__webglFramebuffer);
        for (let mi = 0; mi < Ce; mi++)
          pi && (L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, N.get(E).__webglTexture, K, je + mi), L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, N.get(z).__webglTexture, Me, bt + mi)), L.blitFramebuffer(Pe, Ke, Te, Se, Le, vt, Te, Se, L.DEPTH_BUFFER_BIT, L.NEAREST);
        f.bindFramebuffer(L.READ_FRAMEBUFFER, null), f.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
      } else if (K !== 0 || E.isRenderTargetTexture || N.has(E)) {
        const Tt = N.get(E), Vn = N.get(z);
        f.bindFramebuffer(L.READ_FRAMEBUFFER, Y), f.bindFramebuffer(L.DRAW_FRAMEBUFFER, O);
        for (let xt = 0; xt < Ce; xt++)
          pi ? L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, Tt.__webglTexture, K, je + xt) : L.framebufferTexture2D(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, Tt.__webglTexture, K), Et ? L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, Vn.__webglTexture, Me, bt + xt) : L.framebufferTexture2D(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, Vn.__webglTexture, Me), K !== 0 ? L.blitFramebuffer(Pe, Ke, Te, Se, Le, vt, Te, Se, L.COLOR_BUFFER_BIT, L.NEAREST) : Et ? L.copyTexSubImage3D(be, Me, Le, vt, bt + xt, Pe, Ke, Te, Se) : L.copyTexSubImage2D(be, Me, Le, vt, Pe, Ke, Te, Se);
        f.bindFramebuffer(L.READ_FRAMEBUFFER, null), f.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
      } else
        Et ? E.isDataTexture || E.isData3DTexture ? L.texSubImage3D(be, Me, Le, vt, bt, Te, Se, Ce, _t, Bt, yt.data) : z.isCompressedArrayTexture ? L.compressedTexSubImage3D(be, Me, Le, vt, bt, Te, Se, Ce, _t, yt.data) : L.texSubImage3D(be, Me, Le, vt, bt, Te, Se, Ce, _t, Bt, yt) : E.isDataTexture ? L.texSubImage2D(L.TEXTURE_2D, Me, Le, vt, Te, Se, _t, Bt, yt.data) : E.isCompressedTexture ? L.compressedTexSubImage2D(L.TEXTURE_2D, Me, Le, vt, yt.width, yt.height, _t, yt.data) : L.texSubImage2D(L.TEXTURE_2D, Me, Le, vt, Te, Se, _t, Bt, yt);
      f.pixelStorei(L.UNPACK_ROW_LENGTH, Xt), f.pixelStorei(L.UNPACK_IMAGE_HEIGHT, st), f.pixelStorei(L.UNPACK_SKIP_PIXELS, Qt), f.pixelStorei(L.UNPACK_SKIP_ROWS, pn), f.pixelStorei(L.UNPACK_SKIP_IMAGES, zn), Me === 0 && z.generateMipmaps && L.generateMipmap(be), f.unbindTexture();
    }, this.initRenderTarget = function(E) {
      N.get(E).__webglFramebuffer === void 0 && V.setupRenderTarget(E);
    }, this.initTexture = function(E) {
      E.isCubeTexture ? V.setTextureCube(E, 0) : E.isData3DTexture ? V.setTexture3D(E, 0) : E.isDataArrayTexture || E.isCompressedArrayTexture ? V.setTexture2DArray(E, 0) : V.setTexture2D(E, 0), f.unbindTexture();
    }, this.resetState = function() {
      W = 0, k = 0, D = null, f.reset(), ge.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return En;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const t = this.getContext();
    t.drawingBufferColorSpace = ot._getDrawingBufferColorSpace(e), t.unpackColorSpace = ot._getUnpackColorSpace();
  }
}
const y0 = ({ topColor: n = "#5227FF", bottomColor: e = "#FF9FFC", intensity: t = 1, rotationSpeed: i = 0.3, interactive: r = !1, className: o = "", glowAmount: s = 5e-3, pillarWidth: a = 3, pillarHeight: c = 0.4, noiseIntensity: l = 0.5, mixBlendMode: d = "screen", pillarRotation: h = 0, quality: u = "high" }) => {
  const p = tt.useRef(null), _ = tt.useRef(null), M = tt.useRef(null), m = tt.useRef(null), g = tt.useRef(null), R = tt.useRef(null), C = tt.useRef(null), x = tt.useRef(new Be(0, 0)), S = tt.useRef(new Be(0, 0)), b = tt.useRef(0), w = tt.useRef(0), v = tt.useRef(0), T = tt.useRef(i), [B, I] = tt.useState(!0);
  return tt.useEffect(() => {
    if (!p.current || !B) return;
    const F = p.current, q = F.clientWidth, Y = F.clientHeight, O = new ic();
    g.current = O;
    const W = new Qr(-1, 1, 1, -1, 0, 1);
    R.current = W;
    const k = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.matchMedia("(max-width: 767px)").matches, D = k || navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
    let ne = u;
    D && u === "high" && (ne = "medium"), k && u !== "low" && (ne = "low");
    const ie = { low: { iterations: 24, waveIterations: 1, pixelRatio: 0.5, precision: "mediump", stepMultiplier: 1.5 }, medium: { iterations: 40, waveIterations: 3, pixelRatio: 0.65, precision: "mediump", stepMultiplier: 1.2 }, high: { iterations: 80, waveIterations: 4, pixelRatio: Math.min(window.devicePixelRatio, 2), precision: "highp", stepMultiplier: 1 } }, ae = ie[ne] || ie.medium;
    let se;
    try {
      se = new Mc({ antialias: !1, alpha: !0, powerPreference: ne === "high" ? "high-performance" : "low-power", precision: ae.precision, stencil: !1, depth: !1 });
    } catch {
      I(!1);
      return;
    }
    se.setSize(q, Y), se.setPixelRatio(ae.pixelRatio), se.domElement.setAttribute("aria-hidden", "true"), F.appendChild(se.domElement), M.current = se;
    const ze = (y) => {
      const f = new lt(y);
      return new G(f.r, f.g, f.b);
    }, Ie = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `, Ne = `
      precision ${ae.precision} float;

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
      varying vec2 vUv;

      const float STEP_MULT = ${ae.stepMultiplier.toFixed(1)};
      const int MAX_ITER = ${ae.iterations};
      const int WAVE_ITER = ${ae.waveIterations};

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

        gl_FragColor = vec4(col * uIntensity, 1.0);
      }
    `, Z = h * Math.PI / 180, ce = Math.sin(0.4), j = Math.cos(0.4), ye = new nn({ vertexShader: Ie, fragmentShader: Ne, uniforms: { uTime: { value: 0 }, uResolution: { value: new Be(q, Y) }, uMouse: { value: x.current }, uTopColor: { value: ze(n) }, uBottomColor: { value: ze(e) }, uIntensity: { value: t }, uInteractive: { value: r }, uGlowAmount: { value: s }, uPillarWidth: { value: a }, uPillarHeight: { value: c }, uNoiseIntensity: { value: l }, uRotCos: { value: 1 }, uRotSin: { value: 0 }, uPillarRotCos: { value: Math.cos(Z) }, uPillarRotSin: { value: Math.sin(Z) }, uWaveSin: { value: ce }, uWaveCos: { value: j } }, transparent: !0, depthWrite: !1, depthTest: !1 });
    m.current = ye;
    const me = new rr(2, 2);
    C.current = me;
    const P = new fn(me, ye);
    O.add(P);
    let et = null;
    const Ve = () => {
      r && (w.current = 1, F.classList.add("is-light-pillar-hovered"));
    }, Xe = () => {
      r && (w.current = 0, S.current.set(0, 0), F.classList.remove("is-light-pillar-hovered"));
    }, ke = (y) => {
      if (!r || et) return;
      w.current = 1, F.classList.add("is-light-pillar-hovered"), et = window.setTimeout(() => {
        et = null;
      }, 16);
      const f = F.getBoundingClientRect(), A = (y.clientX - f.left) / f.width * 2 - 1, N = -((y.clientY - f.top) / f.height) * 2 + 1;
      S.current.set(A, N);
    }, qe = (y) => {
      if (!r) return;
      const f = F.getBoundingClientRect();
      y.clientX >= f.left && y.clientX <= f.right && y.clientY >= f.top && y.clientY <= f.bottom || Xe();
    };
    r && (F.addEventListener("mouseenter", Ve, { passive: !0 }), F.addEventListener("mouseleave", Xe, { passive: !0 }), F.addEventListener("mousemove", ke, { passive: !0 }), window.addEventListener("mousemove", qe, { passive: !0 }));
    let it = performance.now();
    const ft = 1e3 / (ne === "low" ? 30 : 60);
    let ct = !0;
    const ut = (y) => {
      if (_.current = null, !m.current || !M.current || !g.current || !R.current)
        return;
      const f = y - it;
      if (f >= ft) {
        b.current += (w.current - b.current) * 0.075, x.current.lerp(S.current, 0.085);
        const A = b.current, N = 1 + A * 1.45;
        v.current += 0.016 * T.current * N;
        const V = v.current, ee = (x.current.x * 0.58 + x.current.y * 0.12) * A, re = V * 0.3 + ee;
        m.current.uniforms.uTime.value = V, m.current.uniforms.uRotCos.value = Math.cos(re), m.current.uniforms.uRotSin.value = Math.sin(re), M.current.render(g.current, R.current), it = y - f % ft;
      }
      _.current = requestAnimationFrame(ut);
    }, Qe = () => {
      !ct || document.hidden ? (_.current !== null && cancelAnimationFrame(_.current), _.current = null, Xe()) : _.current === null && (it = performance.now() - ft, _.current = requestAnimationFrame(ut));
    }, L = window.IntersectionObserver && new IntersectionObserver(([y]) => {
      ct = y.isIntersecting, Qe();
    });
    L == null || L.observe(F), document.addEventListener("visibilitychange", Qe), Qe();
    let dt = null;
    const Ze = () => {
      dt && clearTimeout(dt), dt = window.setTimeout(() => {
        if (!M.current || !m.current || !p.current)
          return;
        const y = p.current.clientWidth, f = p.current.clientHeight;
        M.current.setSize(y, f), m.current.uniforms.uResolution.value.set(y, f);
      }, 150);
    };
    return window.addEventListener("resize", Ze, { passive: !0 }), () => {
      L == null || L.disconnect(), document.removeEventListener("visibilitychange", Qe), window.removeEventListener("resize", Ze), r && (F.removeEventListener("mouseenter", Ve), F.removeEventListener("mouseleave", Xe), F.removeEventListener("mousemove", ke), window.removeEventListener("mousemove", qe)), F.classList.remove("is-light-pillar-hovered"), b.current = 0, w.current = 0, x.current.set(0, 0), S.current.set(0, 0), dt && clearTimeout(dt), et && clearTimeout(et), _.current !== null && cancelAnimationFrame(_.current), M.current && (M.current.dispose(), M.current.forceContextLoss(), F.contains(M.current.domElement) && F.removeChild(M.current.domElement)), m.current && m.current.dispose(), C.current && C.current.dispose(), M.current = null, m.current = null, g.current = null, R.current = null, C.current = null, _.current = null;
    };
  }, [e, s, t, r, l, c, h, a, u, n, B]), tt.useEffect(() => {
    T.current = i;
  }, [i]), tt.useEffect(() => {
    if (!m.current) return;
    const F = new lt(n);
    m.current.uniforms.uTopColor.value.set(F.r, F.g, F.b);
  }, [n]), tt.useEffect(() => {
    if (!m.current) return;
    const F = new lt(e);
    m.current.uniforms.uBottomColor.value.set(F.r, F.g, F.b);
  }, [e]), tt.useEffect(() => {
    m.current && (m.current.uniforms.uIntensity.value = t);
  }, [t]), tt.useEffect(() => {
    m.current && (m.current.uniforms.uInteractive.value = r);
  }, [r]), tt.useEffect(() => {
    m.current && (m.current.uniforms.uGlowAmount.value = s);
  }, [s]), tt.useEffect(() => {
    m.current && (m.current.uniforms.uPillarWidth.value = a);
  }, [a]), tt.useEffect(() => {
    m.current && (m.current.uniforms.uPillarHeight.value = c);
  }, [c]), tt.useEffect(() => {
    m.current && (m.current.uniforms.uNoiseIntensity.value = l);
  }, [l]), tt.useEffect(() => {
    if (!m.current) return;
    const F = h * Math.PI / 180;
    m.current.uniforms.uPillarRotCos.value = Math.cos(F), m.current.uniforms.uPillarRotSin.value = Math.sin(F);
  }, [h]), B ? dn.jsx("div", { ref: p, className: `light-pillar-container ${o}`, style: { mixBlendMode: d } }) : dn.jsx("div", { className: `light-pillar-fallback ${o}`, style: { mixBlendMode: d }, children: "WebGL not supported" });
}, A0 = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`, b0 = `#version 300 es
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
}`, ll = [[0, 1], [-11.5, 0.77], [9.5, 0.95], [-53.5, 0.79], [39.5, 0.77], [16, 0.81], [-16.3, 0.92], [13.3, 0.96], [3, 1.01], [1, 0.68], [1, 1.15], [142.5, 0.51], [113.6, 0.28], [-7.5, 0.13], [-2.7, 0.32], [7.5, 0.81]], cl = 0.78, ul = 2048, Oo = 1.25, Rr = 5, ln = (n, e, t) => Math.min(t, Math.max(e, n)), T0 = (n) => 1 - Math.pow(1 - ln(n, 0, 1), 3), w0 = (n) => {
  const i = 8 * Math.sqrt(0.6155999999999999);
  return 1 - Math.exp(-0.62 * 8 * n) * (Math.cos(i * n) + 0.62 * 8 / i * Math.sin(i * n));
}, C0 = ([n, e, t]) => {
  const i = Math.max(n, e, t), r = Math.min(n, e, t), o = i - r;
  let s = 0;
  return o > 0 && (i === n ? s = (e - t) / o % 6 : i === e ? s = (t - n) / o + 2 : s = (n - e) / o + 4), [(s * 60 + 360) % 360, i > 0 ? o / i : 0];
}, R0 = (n, e) => {
  const t = (n % 360 + 360) % 360 / 60, i = e, r = i * (1 - Math.abs(t % 2 - 1)), o = 1 - i, [s, a, c] = t < 1 ? [i, r, 0] : t < 2 ? [r, i, 0] : t < 3 ? [0, i, r] : t < 4 ? [0, r, i] : t < 5 ? [r, 0, i] : [i, 0, r];
  return [s + o, a + o, c + o];
}, hl = (n) => {
  const [e, t] = C0(n), i = t / cl, r = new Float32Array(ll.length * 3);
  return ll.forEach(([o, s], a) => {
    r.set(R0(e + o, ln(cl * s * i, 0, 1)), a * 3);
  }), r;
}, dl = (n, e, t) => {
  const i = n.createShader(e);
  return i ? (n.shaderSource(i, t), n.compileShader(i), n.getShaderParameter(i, n.COMPILE_STATUS) ? i : (n.deleteShader(i), null)) : null;
}, P0 = (n, e, t) => {
  const i = dl(n, n.VERTEX_SHADER, e), r = dl(n, n.FRAGMENT_SHADER, t), o = n.createProgram();
  return !i || !r || !o ? null : (n.attachShader(o, i), n.attachShader(o, r), n.linkProgram(o), n.deleteShader(i), n.deleteShader(r), n.getProgramParameter(o, n.LINK_STATUS) ? o : (n.deleteProgram(o), null));
}, D0 = (n, e, t) => {
  const i = {};
  for (const r of t) i[r] = n.getUniformLocation(e, r);
  return i;
}, L0 = ({ surfaceRef: n, beamPosition: e = 0.6, surfaceLevel: t = 1, color: i = "#3847ff", intensity: r = 1.8, beamWidth: o = 1.5, flare: s = 1.5, spread: a = 1.5, spill: c = 1, fog: l = 0.2, dust: d = 1.6, streaks: h = 1.5, dots: u = 1, pulse: p = 1.5, speed: _ = 1.5, seed: M = 3, mouseInteraction: m = !0, revealImage: g, revealRadius: R = 220, revealOpacity: C = 0.6, intro: x = !0, theme: S = "dark", paused: b = !1, dpr: w, ...v }) => {
  const T = tt.useRef(null), B = tt.useRef(null), I = tt.useRef(null), F = { surfaceRef: n, beamPosition: ln(e, 0, 1), surfaceLevel: ln(t, 0, 1), color: String(i), intensity: Math.max(0, r), beamWidth: ln(o, 0.2, 5), flare: ln(s, 0.2, 4), spread: ln(a, 0.1, 4), spill: Math.max(0, c), fog: Math.max(0, l), dust: Math.max(0, d), streaks: Math.max(0, h), dots: Math.max(0, u), pulse: Math.max(0, p), speed: _, seed: M, mouseInteraction: m, revealImage: g, revealRadius: Math.max(1, R), revealOpacity: ln(C, 0, 1), intro: x, theme: S, paused: b, dpr: w }, q = tt.useRef(F);
  q.current = F, tt.useEffect(() => {
    var y;
    const W = T.current, k = B.current, D = k == null ? void 0 : k.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1, depth: !1, stencil: !1 });
    if (!W || !k || !D) return;
    const ne = P0(D, A0, b0);
    if (!ne) return;
    const ie = D0(D, ne, ["uResolution", "uDpr", "uScale", "uTime", "uBeamX", "uSurface", "uRadius", "uIntro", "uPour", "uRun", "uLens", "uReveal", "uRevealMap", "uRevealInfo", "uAtmosphere", "uAmount", "uShape", "uExtra", "uTheme", "uTint"]), ae = D.createVertexArray(), se = D.createBuffer();
    D.bindVertexArray(ae), D.bindBuffer(D.ARRAY_BUFFER, se), D.bufferData(D.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), D.STATIC_DRAW);
    const ze = D.getAttribLocation(ne, "aPosition");
    D.enableVertexAttribArray(ze), D.vertexAttribPointer(ze, 2, D.FLOAT, !1, 0, 0), D.bindVertexArray(null);
    const Ie = D.createTexture();
    D.bindTexture(D.TEXTURE_2D, Ie), D.texImage2D(D.TEXTURE_2D, 0, D.RGBA, 1, 1, 0, D.RGBA, D.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0])), D.texParameteri(D.TEXTURE_2D, D.TEXTURE_MIN_FILTER, D.LINEAR), D.texParameteri(D.TEXTURE_2D, D.TEXTURE_MAG_FILTER, D.LINEAR), D.texParameteri(D.TEXTURE_2D, D.TEXTURE_WRAP_S, D.CLAMP_TO_EDGE), D.texParameteri(D.TEXTURE_2D, D.TEXTURE_WRAP_T, D.CLAMP_TO_EDGE);
    const Ne = document.createElement("canvas");
    Ne.width = 1, Ne.height = 1;
    const Z = Ne.getContext("2d", { willReadFrequently: !0 }), ce = ((y = window.matchMedia) == null ? void 0 : y.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, j = { time: 0, introTime: q.current.intro && !ce ? 0 : Rr, width: 1, height: 1, ratio: 1, colorKey: "", tints: hl([0.22, 0.28, 1]), observed: null, pointer: { x: 0, y: 0, inside: !1 }, lens: { x: 0, y: 0, vx: 0, vy: 0, strength: 0, placed: !1 }, reveal: { src: "", ready: !1, width: 1, height: 1, image: null } };
    let ye = 0, me = 0, P = !0, et = !0;
    const Ve = (f) => {
      if (!Z) return [0.22, 0.28, 1];
      Z.clearRect(0, 0, 1, 1), Z.fillStyle = "#3847ff", Z.fillStyle = f, Z.fillRect(0, 0, 1, 1);
      const [A, N, V] = Z.getImageData(0, 0, 1, 1).data;
      return [A / 255, N / 255, V / 255];
    }, Xe = (f) => {
      f.color !== j.colorKey && (j.colorKey = f.color, j.tints = hl(Ve(f.color)));
    }, ke = (f) => {
      const A = f.revealImage ? String(f.revealImage) : "", N = j.reveal;
      if (A === N.src || (N.src = A, N.ready = !1, N.image && (N.image.onload = null), !A)) return;
      const V = new Image();
      V.crossOrigin = "anonymous", V.decoding = "async", V.onload = () => {
        var le, ve;
        if (!et || N.src !== A) return;
        const ee = V.naturalWidth || V.width || 1, re = V.naturalHeight || V.height || 1, H = Math.min(1, 2048 / Math.max(ee, re)), J = document.createElement("canvas");
        J.width = Math.max(1, Math.round(ee * H)), J.height = Math.max(1, Math.round(re * H)), (le = J.getContext("2d")) == null || le.drawImage(V, 0, 0, J.width, J.height), D.bindTexture(D.TEXTURE_2D, Ie), D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), D.texImage2D(D.TEXTURE_2D, 0, D.RGBA, D.RGBA, D.UNSIGNED_BYTE, J), D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), N.width = J.width, N.height = J.height, N.ready = !0, (ve = I.current) == null || ve.call(I);
      }, V.src = A, N.image = V;
    }, qe = (f, A, N) => {
      var ee;
      const V = ((ee = f.surfaceRef) == null ? void 0 : ee.current) ?? null;
      if (V !== j.observed && (j.observed && dt.unobserve(j.observed), V && dt.observe(V), j.observed = V), V) {
        const re = W.getBoundingClientRect(), H = V.getBoundingClientRect();
        if (H.width > 0) {
          const J = getComputedStyle(V), le = Math.max(parseFloat(J.borderTopLeftRadius) || 0, parseFloat(J.borderTopRightRadius) || 0);
          return { left: H.left - re.left, top: H.top - re.top, right: H.right - re.left, bottom: H.bottom - re.top, radius: Math.min(le, H.width / 2, H.height / 2), real: !0 };
        }
      }
      return { left: -A * 2, top: f.surfaceLevel * N, right: A * 3, bottom: N * 3, radius: 0, real: !1 };
    }, it = () => {
      const f = Math.max(1, W.clientWidth), A = Math.max(1, W.clientHeight), N = q.current, V = Math.min(N.dpr || window.devicePixelRatio || 1, 2), ee = Math.max(f, A) * V, re = ee > ul ? V * ul / ee : V, H = Math.max(1, Math.round(f * re)), J = Math.max(1, Math.round(A * re));
      (k.width !== H || k.height !== J) && (k.width = H, k.height = J), j.width = f, j.height = A, j.ratio = k.width / f, ht();
    }, ht = () => {
      const f = q.current;
      Xe(f);
      const { width: A, height: N } = j, V = Math.max(0.2, Math.min(A / 585, N / 507));
      let ee = qe(f, A, N), re = f.beamPosition * A;
      if (ee.real) {
        const He = ee.radius + 6;
        re >= ee.left && re <= ee.right ? re = ln(re, ee.left + He, ee.right - He) : ee = { left: -A * 2, top: N, right: A * 3, bottom: N * 3, radius: 0, real: !1 };
      }
      const H = -0.15 * N, J = ee.top - H + 0.3 * N, le = j.introTime, ve = le >= Rr, he = ve ? ee.top + 0.3 * N : H + J * Math.pow(ln(le / Oo, 0, 1), 1.3), fe = Oo * Math.pow(Math.max(0, ee.top - H) / J, 1 / 1.3), Ee = le - fe, Re = ve ? 1 : Ee <= 0 ? 0 : w0(Ee), Ue = ve || Ee <= 0 ? 0 : Math.exp(-Ee / 0.35) * (1 - Math.exp(-Ee / 0.05)), U = f.spread * 250 * 1.3 + 80, ue = ve ? 1e5 : Ee <= 0 ? -40 : U * (1 - Math.exp(-1.15 * Ee)), te = ve || Ee <= 0 ? 0 : Math.exp(-1.15 * Ee) * (1 - Math.exp(-Ee / 0.08)), de = (He) => {
        if (ve) return [1e3, 1];
        if (Ee <= 0) return [-He, 0];
        const Ye = Math.min(He, U * 0.97), gt = -Math.log(1 - Ye / U) / 1.15, St = Ee - gt, Fe = ln((St + 0.15) / 0.8, 0, 1), Mt = Fe * Fe * Fe * (Fe * (Fe * 6 - 15) + 10);
        return St <= 0 ? [ue - Ye, Mt] : [1.15 * (U - Ye) * St + 260 * St * St, Mt];
      }, [ge, oe] = de((re - ee.left) / V), [we, Ae] = de((ee.right - re) / V), pt = ve ? 1 : Ee <= 0 ? 0.3 * T0(le / Oo) : 0.3 + 0.7 * (1 - Math.exp(-1.3 * Ee)), Q = Number(f.seed) || 0;
      D.viewport(0, 0, k.width, k.height), D.clearColor(0, 0, 0, 0), D.clear(D.COLOR_BUFFER_BIT), D.useProgram(ne), D.uniform2f(ie.uResolution, A, N), D.uniform1f(ie.uDpr, j.ratio), D.uniform1f(ie.uScale, V), D.uniform1f(ie.uTime, j.time), D.uniform1f(ie.uBeamX, re), D.uniform4f(ie.uSurface, ee.left, ee.top, ee.right, ee.bottom), D.uniform1f(ie.uRadius, ee.radius), D.uniform3f(ie.uIntro, he, Re, Ue), D.uniform4f(ie.uPour, ge, we, oe, Ae), D.uniform2f(ie.uRun, ue, te), D.uniform4f(ie.uLens, j.lens.x, j.lens.y, 95 * V, j.lens.strength), ke(f);
      const { reveal: pe } = j, xe = Math.max(A / pe.width, N / pe.height), De = pe.width * xe, rt = pe.height * xe;
      D.activeTexture(D.TEXTURE0), D.bindTexture(D.TEXTURE_2D, Ie), D.uniform1i(ie.uReveal, 0), D.uniform4f(ie.uRevealMap, 1 / De, 1 / rt, (De - A) / 2 / De, (rt - N) / 2 / rt), D.uniform2f(ie.uRevealInfo, f.revealRadius, pe.ready ? f.revealOpacity : 0), D.uniform1f(ie.uAtmosphere, pt), D.uniform4f(ie.uAmount, f.intensity, f.fog, f.dust, f.streaks), D.uniform4f(ie.uShape, f.beamWidth, f.flare, f.spread, f.spill), D.uniform4f(ie.uExtra, f.pulse, f.dots, 34.34 + Q * 7.31, 11.58 + Q * 3.17), D.uniform1f(ie.uTheme, f.theme === "light" ? 1 : 0), D.uniform3fv(ie.uTint, j.tints), D.bindVertexArray(ae), D.drawArrays(D.TRIANGLES, 0, 3), D.bindVertexArray(null);
    }, ft = (f) => {
      if (ye = 0, !et || !P || document.hidden) return;
      const A = q.current, N = me ? Math.min(0.05, (f - me) / 1e3) : 1 / 60;
      me = f;
      const V = !A.paused && !ce;
      V && (j.time += N * A.speed);
      const ee = j.introTime < Rr;
      ee && (j.introTime = Math.min(Rr, j.introTime + N));
      const { pointer: re, lens: H } = j, J = A.mouseInteraction && re.inside && !ce;
      J && !H.placed && (H.x = re.x, H.y = re.y, H.vx = 0, H.vy = 0, H.placed = !0);
      const le = 120 * (re.x - H.x) - 19 * H.vx, ve = 120 * (re.y - H.y) - 19 * H.vy;
      H.vx += le * N, H.vy += ve * N, H.x += H.vx * N, H.y += H.vy * N;
      const he = J ? 1 : 0;
      H.strength += (he - H.strength) * (1 - Math.exp(-N / (he > H.strength ? 0.3 : 0.55))), H.strength < 1e-3 && !J && (H.placed = !1), ht();
      const fe = Math.abs(j.lens.strength - (A.mouseInteraction && j.pointer.inside ? 1 : 0)) > 2e-3 || Math.hypot(j.lens.vx, j.lens.vy) > 0.5;
      V || ee || fe ? ye = requestAnimationFrame(ft) : me = 0;
    }, ct = () => {
      !ye && et && P && !document.hidden && (ye = requestAnimationFrame(ft));
    }, ut = (f) => {
      const A = W.getBoundingClientRect(), N = f.clientX - A.left, V = f.clientY - A.top;
      j.pointer.x = N, j.pointer.y = V, j.pointer.inside = N >= 0 && V >= 0 && N <= A.width && V <= A.height, ct();
    }, Qe = () => {
      j.pointer.inside = !1, ct();
    }, L = () => {
      me = 0, ct();
    }, dt = new ResizeObserver(it);
    dt.observe(W);
    const Ze = new IntersectionObserver((f) => {
      P = f.some((A) => A.isIntersecting), P && (me = 0, ct());
    });
    return Ze.observe(W), window.addEventListener("pointermove", ut, { passive: !0 }), document.documentElement.addEventListener("pointerleave", Qe), document.addEventListener("visibilitychange", L), it(), ct(), I.current = () => {
      ye || ht(), ct();
    }, () => {
      et = !1, cancelAnimationFrame(ye), I.current = null, dt.disconnect(), Ze.disconnect(), window.removeEventListener("pointermove", ut), document.documentElement.removeEventListener("pointerleave", Qe), document.removeEventListener("visibilitychange", L), D.deleteTexture(Ie), D.deleteBuffer(se), D.deleteVertexArray(ae), D.deleteProgram(ne);
    };
  }, []), tt.useEffect(() => {
    var W;
    (W = I.current) == null || W.call(I);
  });
  const { className: Y = "", ...O } = v;
  return dn.jsx("div", { ref: T, className: `laser-flow-container${Y ? ` ${Y}` : ""}`, ...O, children: dn.jsx("canvas", { ref: B, className: "laser-flow-canvas", "aria-hidden": "true" }) });
};
function F0({ page: n }) {
  const e = tt.useRef(n.querySelector(".project-laser-surface"));
  return dn.jsx("div", { className: "project-laser-stage", children: dn.jsx(L0, { surfaceRef: e, beamPosition: 0.6, color: "#193ee8", intensity: 1.8, flare: 1.5, spread: 1.5, spill: 1, fog: 0.2, dust: 1.6, revealRadius: 260, revealOpacity: 0, pulse: 1.4 }) });
}
const fl = 2400, zo = 5, Pr = 2.6, Ki = 7.5, yc = 0.56, Vs = 24, I0 = { focus: 0, part: 1, none: 2 }, N0 = { dots: 0, dashes: 0.45, lines: 1 }, U0 = { depth: 0, along: 1, across: 2 }, B0 = [0, 0.75, 0.35], pl = [[0, 0, 0, 0], [1.9, -4.6, -0.08, 2.4], [-1.05, 2, 0.12, 4.1]], O0 = [1, 0.5, 0.55], z0 = Math.PI / 180, V0 = 1 / (2 * Math.tan(yc / 2)), jn = `#version 300 es
precision highp float;
`, G0 = `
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
  float x = s * ${Vs.toFixed(1)};
  float y = uWaves * (0.52 * sin(x * 0.43 + t * 0.31 + ph) + 0.26 * sin(x * 0.79 - t * 0.23 + 1.3 + ph * 0.7)) + uPlace.x + x * uPlace.z;
  float z = uWaves * 0.65 * sin(x * 0.33 + t * 0.19 + 0.7 + ph * 1.3) + uPlace.y;
  return vec3(x, y, z);
}

float twistAt(float s, float layer) {
  float x = s * ${Vs.toFixed(1)};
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
`, H0 = `${jn}
${G0}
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
  float focalPx = uViewport.y * ${V0.toFixed(5)} / max(depth, 0.1);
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
}`, k0 = `${jn}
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
}`, ml = `${jn}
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
}`, Dr = `${jn}
out vec2 vUv;
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}`, W0 = `${jn}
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
}`, q0 = `${jn}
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
}`, X0 = `${jn}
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
}`, Y0 = `${jn}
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
}`, K0 = ["uTime", "uTwist", "uRoll", "uWaves", "uWidth", "uRibbon", "uOrient", "uScale", "uPlace", "uVolume"], $0 = [...K0, "uViewProj", "uEye", "uViewport", "uDpr", "uFibers", "uDots", "uFlow", "uSize", "uFocus", "uDof", "uMaxCoc", "uFocal", "uIntro", "uPulse", "uHover", "uPart", "uDotLength", "uSparkle", "uDepthSpread", "uGain", "uTips", "uTint", "uGradient", "uFold", "uGlowColor", "uLineColor", "uSecondaryColor"], Z0 = ["uViewProj", "uViewport", "uDpr", "uTime", "uSize", "uFocus", "uDof", "uMaxCoc", "uFocal", "uIntro", "uSparkle", "uScale", "uGradient", "uGain", "uGlowColor", "uLineColor", "uSecondaryColor"], Vo = ["uSource", "uTexel"], J0 = ["uScene", "uBloom", "uGlow", "uBrightness", "uLightMode", "uGrain", "uVignette", "uFrame", "uView", "uDpr"], Ft = (n, e, t) => Math.min(t, Math.max(e, n)), gl = (n, e, t) => {
  const i = n.createShader(e);
  return i ? (n.shaderSource(i, t), n.compileShader(i), n.getShaderParameter(i, n.COMPILE_STATUS) ? i : (n.deleteShader(i), null)) : null;
}, Pi = (n, e, t, i) => {
  const r = gl(n, n.VERTEX_SHADER, e), o = gl(n, n.FRAGMENT_SHADER, t), s = n.createProgram();
  if (!r || !o || !s) return null;
  if (n.attachShader(s, r), n.attachShader(s, o), n.linkProgram(s), n.deleteShader(r), n.deleteShader(o), !n.getProgramParameter(s, n.LINK_STATUS))
    return n.deleteProgram(s), null;
  const a = {};
  for (const c of i) a[c] = n.getUniformLocation(s, c);
  return { program: s, uniforms: a };
}, Q0 = (n, e, t, i) => {
  const r = 1 / Math.tan(n / 2), o = 1 / (t - i);
  return [r / e, 0, 0, 0, 0, r, 0, 0, 0, 0, (i + t) * o, -1, 0, 0, 2 * i * t * o, 0];
}, j0 = (n, e) => {
  const t = new Array(16);
  for (let i = 0; i < 4; i += 1)
    for (let r = 0; r < 4; r += 1)
      t[i * 4 + r] = n[r] * e[i * 4] + n[4 + r] * e[i * 4 + 1] + n[8 + r] * e[i * 4 + 2] + n[12 + r] * e[i * 4 + 3];
  return t;
}, eg = (n, e, t) => {
  const i = Math.cos(n), r = Math.sin(n), o = Math.cos(e), s = Math.sin(e), a = Math.cos(t), c = Math.sin(t), l = [i, 0, -r, 0, 1, 0, r, 0, i], d = [1, 0, 0, 0, o, s, 0, -s, o], h = [a, c, 0, -c, a, 0, 0, 0, 1], u = (p, _) => {
    const M = new Array(9);
    for (let m = 0; m < 3; m += 1)
      for (let g = 0; g < 3; g += 1)
        M[m * 3 + g] = p[g] * _[m * 3] + p[3 + g] * _[m * 3 + 1] + p[6 + g] * _[m * 3 + 2];
    return M;
  };
  return u(h, u(d, l));
}, tg = (n, e) => [n[0] * e[0] + n[3] * e[1] + n[6] * e[2], n[1] * e[0] + n[4] * e[1] + n[7] * e[2], n[2] * e[0] + n[5] * e[1] + n[8] * e[2]], ng = ({ glowColor: n = "#8b5cf6", lineColor: e, secondaryColor: t, gradient: i = "depth", speed: r = 0.5, scale: o = 1, rotation: s = 18, rollSpeed: a = 0.15, layers: c = 3, waves: l = 1, twist: d = 1.2, threads: h = 72, volume: u = 0.7, spread: p = 1, density: _ = 1, thickness: M = 1, flow: m = 0.4, fiberStyle: g = "dots", tips: R = 0, foldGlow: C = 1, perspective: x = 0.65, depthOfField: S = 0.85, focusDepth: b = 0, particles: w = 0.5, sparkle: v = 0.5, glow: T = 0.8, brightness: B = 1, vignette: I = 0.3, grain: F = 0.06, mouseInteraction: q = !0, hoverEffect: Y = "focus", mouseStrength: O = 1, pulseOnClick: W = !0, intro: k = !0, lightMode: D = !1, paused: ne = !1, dpr: ie, ...ae }) => {
  const se = tt.useRef(null), ze = tt.useRef(null), Ie = tt.useRef(null), Ne = { glowColor: String(n), lineColor: e ? String(e) : "", secondaryColor: t ? String(t) : "", gradient: U0[i] ?? 0, speed: Math.max(0, r), scale: Ft(o, 0.3, 3), rotation: s * z0, rollSpeed: a, layers: Ft(Math.round(c), 1, 3), waves: Math.max(0, l), twist: Math.max(0, d), threads: Ft(Math.round(h), 6, 180), volume: Ft(u, 0, 2), spread: Ft(p, 0.2, 3), density: Ft(_, 0.2, 3), thickness: Ft(M, 0.2, 4), flow: m, dotLength: N0[g] ?? 0, tips: Ft(R, 0, 1), foldGlow: Ft(C, 0, 3), perspective: Ft(x, 0, 1), depthOfField: Ft(S, 0, 2), focusDepth: Ft(b, -1, 1), particles: Ft(w, 0, 2), sparkle: Ft(v, 0, 2), glow: Math.max(0, T), brightness: Math.max(0, B), vignette: Ft(I, 0, 1), grain: Math.max(0, F), mouseInteraction: q, hover: I0[Y] ?? 0, mouseStrength: Math.max(0, O), pulseOnClick: W, intro: k, lightMode: D, paused: ne, dpr: ie }, Z = tt.useRef(Ne);
  Z.current = Ne, tt.useEffect(() => {
    var pt;
    const ye = se.current, me = ze.current, P = me == null ? void 0 : me.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1, depth: !1, stencil: !1 });
    if (!ye || !me || !P) return;
    const et = !!P.getExtension("EXT_color_buffer_float"), Ve = Pi(P, H0, ml, $0), Xe = Pi(P, k0, ml, Z0), ke = Pi(P, Dr, W0, Vo), qe = Pi(P, Dr, q0, Vo), it = Pi(P, Dr, X0, Vo), ht = Pi(P, Dr, Y0, J0);
    if (!Ve || !Xe || !ke || !qe || !it || !ht) return;
    const ft = et ? P.RGBA16F : P.RGBA8, ct = () => ({ texture: null, framebuffer: P.createFramebuffer(), width: 0, height: 0 }), ut = (Q, pe, xe) => {
      if (Q.texture && Q.width === pe && Q.height === xe) return;
      Q.texture && P.deleteTexture(Q.texture);
      const De = P.createTexture();
      P.bindTexture(P.TEXTURE_2D, De), P.texStorage2D(P.TEXTURE_2D, 1, ft, pe, xe), P.texParameteri(P.TEXTURE_2D, P.TEXTURE_MIN_FILTER, P.LINEAR), P.texParameteri(P.TEXTURE_2D, P.TEXTURE_MAG_FILTER, P.LINEAR), P.texParameteri(P.TEXTURE_2D, P.TEXTURE_WRAP_S, P.CLAMP_TO_EDGE), P.texParameteri(P.TEXTURE_2D, P.TEXTURE_WRAP_T, P.CLAMP_TO_EDGE), P.bindFramebuffer(P.FRAMEBUFFER, Q.framebuffer), P.framebufferTexture2D(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, De, 0), Q.texture = De, Q.width = pe, Q.height = xe;
    }, Qe = ct(), L = Array.from({ length: zo }, ct), dt = P.createVertexArray(), Ze = document.createElement("canvas");
    Ze.width = 1, Ze.height = 1;
    const y = Ze.getContext("2d", { willReadFrequently: !0 }), f = ((pt = window.matchMedia) == null ? void 0 : pt.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, A = { time: 0, roll: 0, flow: 0, frame: 0, intro: Z.current.intro && !f ? 0 : Pr, width: 1, height: 1, fit: 1, colorKey: "", glow: [0.55, 0.36, 0.96], line: [1, 0.85, 0.98], secondary: [0.44, 0.29, 0.77], pointer: { x: 0, y: 0, inside: !1 }, hover: { x: 0, y: 0, presence: 0, placed: !1 }, look: { x: 0, y: 0, vx: 0, vy: 0 }, focus: Ki + Z.current.focusDepth * 3, pulse: { s: 0, age: 9, strength: 0, ribbon: 0 }, camera: null };
    let N = 0, V = 0, ee = !0, re = !0;
    const H = (Q, pe) => {
      if (!y || !Q) return pe;
      const xe = /^[0-9a-f]{3,8}$/i.test(Q) ? `#${Q}` : Q;
      y.clearRect(0, 0, 1, 1), y.fillStyle = "#000000", y.fillStyle = xe, y.fillRect(0, 0, 1, 1);
      const [De, rt, He] = y.getImageData(0, 0, 1, 1).data;
      return [De / 255, rt / 255, He / 255];
    }, J = (Q) => {
      const pe = `${Q.glowColor}|${Q.lineColor}|${Q.secondaryColor}|${Q.lightMode}`;
      pe !== A.colorKey && (A.colorKey = pe, A.glow = H(Q.glowColor, [0.55, 0.36, 0.96]), A.secondary = Q.secondaryColor ? H(Q.secondaryColor, A.glow) : A.glow.map((xe) => xe * 0.8), Q.lineColor ? A.line = H(Q.lineColor, A.glow) : A.line = Q.lightMode ? A.glow : A.glow.map((xe) => xe + (1 - xe) * 0.72));
    }, le = (Q, pe, xe, De) => {
      const rt = pl[xe], He = rt[3], Ye = Q * Vs, gt = De * (0.52 * Math.sin(Ye * 0.43 + pe * 0.31 + He) + 0.26 * Math.sin(Ye * 0.79 - pe * 0.23 + 1.3 + He * 0.7)) + rt[0] + Ye * rt[2], St = De * 0.65 * Math.sin(Ye * 0.33 + pe * 0.19 + 0.7 + He * 1.3) + rt[1];
      return [Ye, gt, St];
    }, ve = (Q) => {
      const pe = A.width / Math.max(A.height, 1), xe = [0, 0, Ki], De = Q0(yc, pe, 0.1, 60), rt = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -xe[0], -xe[1], -xe[2], 1], He = eg(Q.perspective * 0.85 + A.look.x * 0.22, 0.12 - A.look.y * 0.14, Q.rotation);
      return { eye: xe, viewProj: j0(De, rt), orient: He };
    }, he = (Q, pe) => {
      const xe = Q.viewProj, De = xe[0] * pe[0] + xe[4] * pe[1] + xe[8] * pe[2] + xe[12], rt = xe[1] * pe[0] + xe[5] * pe[1] + xe[9] * pe[2] + xe[13], He = xe[3] * pe[0] + xe[7] * pe[1] + xe[11] * pe[2] + xe[15];
      return { x: (De / He * 0.5 + 0.5) * A.width, y: (0.5 - rt / He * 0.5) * A.height, depth: He };
    }, fe = (Q, pe, xe) => {
      const De = A.camera;
      if (!De) return null;
      let rt = null;
      for (let He = 0; He < Q.layers; He += 1)
        for (let Ye = 0; Ye <= 96; Ye += 1) {
          const gt = Ye / 96 - 0.5, St = le(gt, A.time, He, Q.waves).map((At) => At * Q.scale * A.fit), Fe = tg(De.orient, St), Mt = he(De, Fe), Nt = Math.hypot(Mt.x - pe, Mt.y - xe);
          (!rt || Nt < rt.gap) && (rt = { gap: Nt, s: gt, ribbon: He, depth: Mt.depth });
        }
      return rt;
    }, Ee = () => {
      const Q = Z.current, pe = Math.max(1, ye.clientWidth), xe = Math.max(1, ye.clientHeight), De = Math.min(Q.dpr || window.devicePixelRatio || 1, 2), rt = Math.max(pe, xe) * De, He = rt > fl ? De * fl / rt : De, Ye = Math.max(1, Math.round(pe * He)), gt = Math.max(1, Math.round(xe * He));
      (me.width !== Ye || me.height !== gt) && (me.width = Ye, me.height = gt), A.width = pe, A.height = xe, A.fit = Ft(pe / xe / 1.5, 0.6, 1), Ue();
    }, Re = (Q, pe, xe, De) => {
      P.bindFramebuffer(P.FRAMEBUFFER, pe.framebuffer), P.viewport(0, 0, pe.width, pe.height), P.useProgram(Q.program), P.activeTexture(P.TEXTURE0), P.bindTexture(P.TEXTURE_2D, xe.texture), P.uniform1i(Q.uniforms.uSource, 0), P.uniform2f(Q.uniforms.uTexel, De[0], De[1]), P.drawArrays(P.TRIANGLES, 0, 3);
    }, Ue = () => {
      const Q = Z.current;
      J(Q);
      const pe = ve(Q);
      A.camera = pe;
      const xe = me.height / Math.max(A.height, 1), De = Q.paused || f ? 1 : Ft(A.intro / Pr, 0, 1), rt = 1 - (1 - De) * (1 - De) * (1 - De);
      ut(Qe, me.width, me.height), P.bindVertexArray(dt), P.bindFramebuffer(P.FRAMEBUFFER, Qe.framebuffer), P.viewport(0, 0, me.width, me.height), P.clearColor(0, 0, 0, 0), P.clear(P.COLOR_BUFFER_BIT), P.enable(P.BLEND), P.blendFunc(P.ONE, P.ONE);
      const He = Math.round(260 * Q.density), Ye = 22 * Ft(Math.sqrt(56e3 / (Q.threads * He * Q.layers)), 0.45, 1), gt = Math.max(0.8 * Q.thickness, 0.45) ** 2 / 0.64, St = Math.pow(Q.threads / 72 * Q.density * gt, -0.75);
      P.useProgram(Ve.program);
      const Fe = Ve.uniforms;
      P.uniform1f(Fe.uTime, A.time), P.uniform1f(Fe.uTwist, Q.twist), P.uniform1f(Fe.uRoll, A.roll), P.uniform1f(Fe.uWaves, Q.waves), P.uniform1f(Fe.uWidth, 0.62 * Q.spread), P.uniformMatrix3fv(Fe.uOrient, !1, pe.orient), P.uniform1f(Fe.uScale, Q.scale * A.fit), P.uniformMatrix4fv(Fe.uViewProj, !1, pe.viewProj), P.uniform3f(Fe.uEye, pe.eye[0], pe.eye[1], pe.eye[2]), P.uniform2f(Fe.uViewport, me.width, me.height), P.uniform1f(Fe.uDpr, xe), P.uniform1f(Fe.uFibers, Q.threads), P.uniform1f(Fe.uDots, He), P.uniform1f(Fe.uFlow, A.flow), P.uniform1f(Fe.uSize, 1.6 * Q.thickness), P.uniform1f(Fe.uFocus, A.focus), P.uniform1f(Fe.uDof, Q.depthOfField), P.uniform1f(Fe.uMaxCoc, Ye), P.uniform1f(Fe.uFocal, Ki), P.uniform1f(Fe.uIntro, rt), P.uniform4f(Fe.uPulse, A.pulse.s, A.pulse.age, A.pulse.strength, A.pulse.ribbon), P.uniform4f(Fe.uHover, A.hover.x * xe, (A.height - A.hover.y) * xe, 140 * xe, A.hover.presence * Q.mouseStrength), P.uniform1f(Fe.uPart, Q.hover === 1 ? 1 : 0), P.uniform1f(Fe.uDotLength, Q.dotLength), P.uniform1f(Fe.uSparkle, Q.sparkle), P.uniform1f(Fe.uDepthSpread, 0.12), P.uniform1f(Fe.uVolume, Q.volume), P.uniform3f(Fe.uGlowColor, A.glow[0], A.glow[1], A.glow[2]), P.uniform3f(Fe.uLineColor, A.line[0], A.line[1], A.line[2]), P.uniform3f(Fe.uSecondaryColor, A.secondary[0], A.secondary[1], A.secondary[2]), P.uniform1f(Fe.uTips, Q.tips), P.uniform1f(Fe.uGradient, Q.gradient), P.uniform1f(Fe.uFold, Q.foldGlow);
      for (let Oe = 0; Oe < Q.layers; Oe += 1) {
        const Ut = pl[Oe];
        P.uniform1f(Fe.uRibbon, Oe), P.uniform4f(Fe.uPlace, Ut[0], Ut[1], Ut[2], Ut[3]), P.uniform1f(Fe.uGain, O0[Oe] * St), P.uniform1f(Fe.uTint, B0[Oe]), P.drawArraysInstanced(P.TRIANGLE_STRIP, 0, 4, Q.threads * He);
      }
      const Mt = Math.round(420 * Q.particles);
      if (Mt > 0) {
        P.useProgram(Xe.program);
        const Oe = Xe.uniforms;
        P.uniformMatrix4fv(Oe.uViewProj, !1, pe.viewProj), P.uniform2f(Oe.uViewport, me.width, me.height), P.uniform1f(Oe.uDpr, xe), P.uniform1f(Oe.uTime, A.time), P.uniform1f(Oe.uSize, 2.2 * Q.thickness), P.uniform1f(Oe.uFocus, A.focus), P.uniform1f(Oe.uDof, Q.depthOfField), P.uniform1f(Oe.uMaxCoc, 22), P.uniform1f(Oe.uFocal, Ki), P.uniform1f(Oe.uIntro, rt), P.uniform1f(Oe.uSparkle, Q.sparkle), P.uniform1f(Oe.uScale, Q.scale * A.fit), P.uniform1f(Oe.uGradient, Q.gradient), P.uniform1f(Oe.uGain, 1 / Q.thickness), P.uniform3f(Oe.uGlowColor, A.glow[0], A.glow[1], A.glow[2]), P.uniform3f(Oe.uLineColor, A.line[0], A.line[1], A.line[2]), P.uniform3f(Oe.uSecondaryColor, A.secondary[0], A.secondary[1], A.secondary[2]), P.drawArraysInstanced(P.TRIANGLE_STRIP, 0, 4, Mt);
      }
      P.disable(P.BLEND);
      const Nt = Q.glow > 1e-3 && !Q.lightMode;
      if (P.bindVertexArray(dt), Nt) {
        L.forEach((Oe, Ut) => {
          ut(Oe, Math.max(1, Math.round(me.width / 2 ** (Ut + 1))), Math.max(1, Math.round(me.height / 2 ** (Ut + 1))));
        }), Re(ke, L[0], Qe, [0.5 / Qe.width, 0.5 / Qe.height]);
        for (let Oe = 1; Oe < zo; Oe += 1)
          Re(qe, L[Oe], L[Oe - 1], [1 / L[Oe - 1].width, 1 / L[Oe - 1].height]);
        P.enable(P.BLEND), P.blendFunc(P.ONE, P.ONE);
        for (let Oe = zo - 1; Oe > 0; Oe -= 1)
          Re(it, L[Oe - 1], L[Oe], [0.5 / L[Oe].width, 0.5 / L[Oe].height]);
        P.disable(P.BLEND);
      }
      P.bindFramebuffer(P.FRAMEBUFFER, null), P.viewport(0, 0, me.width, me.height), P.clearColor(0, 0, 0, 0), P.clear(P.COLOR_BUFFER_BIT), P.useProgram(ht.program);
      const At = ht.uniforms;
      P.activeTexture(P.TEXTURE0), P.bindTexture(P.TEXTURE_2D, Qe.texture), P.activeTexture(P.TEXTURE1), P.bindTexture(P.TEXTURE_2D, Nt ? L[0].texture : Qe.texture), P.uniform1i(At.uScene, 0), P.uniform1i(At.uBloom, 1), P.uniform1f(At.uGlow, Nt ? Q.glow : 0), P.uniform1f(At.uBrightness, Q.brightness), P.uniform1f(At.uLightMode, Q.lightMode ? 1 : 0), P.uniform1f(At.uGrain, Q.grain), P.uniform1f(At.uVignette, Q.vignette), P.uniform1f(At.uFrame, A.frame % 977), P.uniform2f(At.uView, me.width, me.height), P.uniform1f(At.uDpr, xe), P.drawArrays(P.TRIANGLES, 0, 3), P.activeTexture(P.TEXTURE1), P.bindTexture(P.TEXTURE_2D, null), P.activeTexture(P.TEXTURE0), P.bindTexture(P.TEXTURE_2D, null), P.bindVertexArray(null);
    }, U = (Q) => {
      if (N = 0, !re || !ee || document.hidden) return;
      const pe = Z.current, xe = V ? (Q - V) / 1e3 : 1 / 60, De = Math.min(0.05, xe);
      V = Q;
      const rt = !pe.paused && !f;
      rt ? (A.frame += 1, A.time += De * pe.speed, A.roll += De * pe.speed * pe.rollSpeed, A.flow += De * pe.flow * 12, A.intro += Math.min(xe, 1)) : A.intro < Pr && (A.intro = Pr), A.pulse.age += De, A.pulse.strength = Math.max(0, 1 - A.pulse.age / 1.8) ** 2;
      const { pointer: He, hover: Ye, look: gt } = A, St = pe.mouseInteraction && He.inside && !f;
      St && !Ye.placed && (Ye.x = He.x, Ye.y = He.y, Ye.placed = !0), Ye.x += (He.x - Ye.x) * (1 - Math.exp(-De / 0.08)), Ye.y += (He.y - Ye.y) * (1 - Math.exp(-De / 0.08));
      const Fe = St ? 1 : 0;
      Ye.presence += (Fe - Ye.presence) * (1 - Math.exp(-De / (Fe > Ye.presence ? 0.3 : 0.6))), !St && Ye.presence < 1e-3 && (Ye.placed = !1);
      const Mt = St ? (He.x / A.width - 0.5) * 0.5 : 0, Nt = St ? (0.5 - He.y / A.height) * 0.5 : 0;
      gt.vx += (30 * (Mt - gt.x) - 11 * gt.vx) * De, gt.vy += (30 * (Nt - gt.y) - 11 * gt.vy) * De, gt.x += gt.vx * De, gt.y += gt.vy * De;
      const At = Ki + pe.focusDepth * 3;
      let Oe = At;
      if (St && pe.hover === 0) {
        const Vi = fe(pe, Ye.x, Ye.y);
        Vi && (Oe = At + (Vi.depth - At) * Ye.presence * Math.min(1, pe.mouseStrength));
      }
      A.focus += (Oe - A.focus) * (1 - Math.exp(-De / 0.35)), Ue();
      const Ut = Math.abs(Fe - Ye.presence) > 2e-3 || Math.abs(Mt - gt.x) > 2e-4 || Math.abs(Nt - gt.y) > 2e-4 || Math.abs(Oe - A.focus) > 1e-3 || A.pulse.strength > 1e-3;
      rt || Ut ? N = requestAnimationFrame(U) : V = 0;
    }, ue = () => {
      !N && re && ee && !document.hidden && (N = requestAnimationFrame(U));
    }, te = (Q) => {
      const pe = ye.getBoundingClientRect(), xe = Q.clientX - pe.left, De = Q.clientY - pe.top;
      A.pointer.x = xe, A.pointer.y = De, A.pointer.inside = xe >= 0 && De >= 0 && xe <= pe.width && De <= pe.height, ue();
    }, de = (Q) => {
      const pe = Z.current;
      if (!pe.mouseInteraction || !pe.pulseOnClick || Q.button !== 0 || f || Q.target instanceof Element && Q.target.closest('a, button, input, textarea, select, label, [role="button"]')) return;
      const xe = ye.getBoundingClientRect(), De = Q.clientX - xe.left, rt = Q.clientY - xe.top;
      if (De < 0 || rt < 0 || De > xe.width || rt > xe.height) return;
      const He = fe(pe, De, rt);
      He && (A.pulse = { s: He.s, age: 0, strength: 1, ribbon: He.ribbon }), ue();
    }, ge = () => {
      A.pointer.inside = !1, ue();
    }, oe = () => {
      V = 0, ue();
    }, we = new ResizeObserver(Ee);
    we.observe(ye);
    const Ae = new IntersectionObserver((Q) => {
      ee = Q.some((pe) => pe.isIntersecting), ee && (V = 0, ue());
    });
    return Ae.observe(ye), window.addEventListener("pointermove", te, { passive: !0 }), window.addEventListener("pointerdown", de), document.documentElement.addEventListener("pointerleave", ge), document.addEventListener("visibilitychange", oe), Ee(), ue(), Ie.current = () => {
      N || Ue(), ue();
    }, () => {
      re = !1, cancelAnimationFrame(N), Ie.current = null, we.disconnect(), Ae.disconnect(), window.removeEventListener("pointermove", te), window.removeEventListener("pointerdown", de), document.documentElement.removeEventListener("pointerleave", ge), document.removeEventListener("visibilitychange", oe), P.deleteVertexArray(dt), [Qe, ...L].forEach((Q) => {
        Q.texture && P.deleteTexture(Q.texture), P.deleteFramebuffer(Q.framebuffer);
      }), [Ve, Xe, ke, qe, it, ht].forEach((Q) => P.deleteProgram(Q.program));
    };
  }, []), tt.useEffect(() => {
    var ye;
    (ye = Ie.current) == null || ye.call(Ie);
  });
  const { className: ce = "", ...j } = ae;
  return dn.jsx("div", { ref: se, className: `ghost-fibers-container${ce ? ` ${ce}` : ""}`, ...j, children: dn.jsx("canvas", { ref: ze, className: "ghost-fibers-canvas", "aria-hidden": "true" }) });
};
let an = null;
const vl = ["a[href]", "button:not([disabled])", "input:not([disabled])", "select:not([disabled])", "textarea:not([disabled])", '[tabindex]:not([tabindex="-1"])'].join(","), Kn = (n, e, t) => {
  n.getAttribute(e) !== t && n.setAttribute(e, t);
}, Lr = (n) => {
  if (n.tabIndex < 0 || n.closest("[inert]") || n.getAttribute("aria-disabled") === "true") return !1;
  const e = window.getComputedStyle(n);
  return e.display !== "none" && e.visibility !== "hidden" && n.getClientRects().length > 0;
};
function ig() {
  const n = document.querySelector(".header");
  if ((an == null ? void 0 : an.header) === n && (n != null && n.isConnected))
    return an.sync(), an.destroy;
  if (an == null || an.destroy(), !n) return () => {
  };
  const e = n.querySelector(".header-dropdown"), t = n.querySelector(".header-menu"), i = n.querySelector(".header-menu-list"), r = Array.from(n.querySelectorAll(".header-menu-toggle"));
  if (!e || !t || !r.length) return () => {
  };
  e.id || (e.id = "personal-navigation-dropdown"), Kn(e, "aria-label", "网站导航");
  const o = window.matchMedia("(max-width: 767px)");
  let s = !1, a = !1, c = !1, l = !1, d = null, h = r[0];
  const u = () => n.classList.contains("on-open-nav") || t.classList.contains("active") || r.some((C) => C.classList.contains("active")), p = () => {
    const C = h != null && h.isConnected && Lr(h) ? h : r.find(Lr);
    C == null || C.focus({ preventScroll: !0 });
  }, _ = () => {
    const C = u(), x = !o.matches && n.classList.contains("show-menu") && !C;
    r.forEach((S) => {
      Kn(S, "type", "button"), Kn(S, "aria-controls", e.id), Kn(S, "aria-expanded", String(C)), Kn(S, "aria-label", C ? "关闭导航菜单" : "打开导航菜单"), Kn(S, "tabindex", x ? "-1" : "0");
    }), !C && s && !l && (c || e.contains(document.activeElement)) && p(), e.inert = !C, Kn(e, "aria-hidden", String(!C)), i && (i.inert = !x, Kn(i, "aria-hidden", String(!x))), C && !s && a && (d = window.requestAnimationFrame(() => {
      var S;
      d = null, u() && n.isConnected && ((S = Array.from(e.querySelectorAll(vl)).find(Lr)) == null || S.focus({ preventScroll: !0 }));
    })), C || (c = !1, s && (l = !1)), s = C;
  }, M = (C) => {
    var S, b, w, v;
    const x = (b = (S = C.target).closest) == null ? void 0 : b.call(S, ".header-menu-toggle");
    if (x && n.contains(x))
      h = x, u() || (a = C.detail === 0, l = !1);
    else if (u()) {
      const T = (v = (w = C.target).closest) == null ? void 0 : v.call(w, "a[href]");
      l = !!(T && /^https?:$/.test(T.protocol));
    }
  }, m = (C) => {
    if (!u()) return;
    if (C.key === "Escape") {
      C.preventDefault(), C.stopPropagation(), c = !0, l = !1, (h != null && h.isConnected ? h : r[0]).click();
      return;
    }
    if (C.key !== "Tab" || !o.matches) return;
    const x = [...r, ...e.querySelectorAll(vl)].filter(Lr);
    if (!x.length) return;
    const S = x.indexOf(document.activeElement);
    (S < 0 || C.shiftKey && S === 0 || !C.shiftKey && S === x.length - 1) && (C.preventDefault(), x[C.shiftKey ? x.length - 1 : 0].focus({ preventScroll: !0 }));
  }, g = new MutationObserver(_);
  g.observe(n, { attributes: !0, attributeFilter: ["class"], childList: !0, subtree: !0 }), n.addEventListener("click", M, !0), document.addEventListener("keydown", m, !0), o.addEventListener("change", _);
  const R = { header: n, sync: _, destroy() {
    g.disconnect(), n.removeEventListener("click", M, !0), document.removeEventListener("keydown", m, !0), o.removeEventListener("change", _), d !== null && window.cancelAnimationFrame(d), an === R && (an = null);
  } };
  return an = R, _(), R.destroy;
}
function rg(n) {
  const e = n.querySelector(".career-hero-description .txt"), t = n.querySelector(".career-hero-button"), i = t == null ? void 0 : t.querySelector(".btn"), r = n.querySelector("#career-history");
  if (!e || !i || !r) return () => {
  };
  const o = e.textContent, s = window.matchMedia("(prefers-reduced-motion: reduce)");
  let a = !1, c, l, d, h = 0, u = 0;
  const p = async (m = !1) => {
    var C, x, S, b;
    const g = ++u;
    if ((C = c == null ? void 0 : c.animation) == null || C.kill(), e.textContent = o, e.removeAttribute("style"), s.matches) return;
    const R = new Wc({ el: e, isDisableRevert: !0, paused: !0 });
    if (c = R, await Promise.resolve(), a || g !== u) {
      (x = R.animation) == null || x.kill();
      return;
    }
    m ? (S = R.animation) == null || S.delay(0.1).play() : (b = R.animation) == null || b.progress(1).pause();
  }, _ = (m) => {
    if (m.button !== 0 || m.metaKey || m.ctrlKey || m.shiftKey || m.altKey) return;
    m.preventDefault();
    const g = () => r.focus({ preventScroll: !0 });
    Fn.lenis ? Fn.scrollTo(r, { immediate: s.matches, onComplete: g }) : (r.scrollIntoView({ behavior: s.matches ? "instant" : "smooth", block: "start" }), g());
  }, M = () => {
    var m;
    (m = l == null ? void 0 : l.animation) == null || m.progress(1).kill(), p();
  };
  return t.addEventListener("click", _), s.addEventListener("change", M), document.fonts.ready.then(async () => {
    a || !n.isConnected || (await p(!0), !(a || !n.isConnected) && (s.matches || (l = new kc({ el: i, from: { y: 10 * parseFloat(getComputedStyle(document.documentElement).fontSize) }, paused: !0 }), l.animation.delay(0.2).play()), n.classList.add("career-content-ready"), h = e.getBoundingClientRect().width, d = new ResizeObserver(() => {
      const m = e.getBoundingClientRect().width;
      Math.abs(m - h) < 0.5 || (h = m, p());
    }), d.observe(e)));
  }), () => {
    var m, g;
    a = !0, u++, d == null || d.disconnect(), (m = c == null ? void 0 : c.animation) == null || m.kill(), (g = l == null ? void 0 : l.animation) == null || g.kill(), t.removeEventListener("click", _), s.removeEventListener("change", M);
  };
}
const Gs = (n, e = 0, t = 1) => Math.min(t, Math.max(e, n)), _l = (n, e, t, i, r) => {
  const o = 1 - r;
  return o * o * o * n + 3 * o * o * r * e + 3 * o * r * r * t + r * r * r * i;
};
function Hs(n, e, t) {
  const i = Gs(n);
  if (e < 992)
    return { x: e * (0.115 + Math.sin(i * Math.PI * 2 - 0.5) * 0.027 + i * 0.025), y: t * (0.025 + 0.95 * i) };
  const r = [[[0.76, 0.02], [0.85, 0.075], [0.78, 0.17], [0.58, 0.25]], [[0.58, 0.25], [0.34, 0.35], [0.3, 0.48], [0.43, 0.58]], [[0.43, 0.58], [0.55, 0.69], [0.73, 0.82], [0.84, 0.96]]], o = [0, 0.29, 0.64, 1], s = i < o[1] ? 0 : i < o[2] ? 1 : 2, a = (i - o[s]) / (o[s + 1] - o[s]), c = r[s];
  return { x: e * _l(c[0][0], c[1][0], c[2][0], c[3][0], a), y: t * _l(c[0][1], c[1][1], c[2][1], c[3][1], a) };
}
class og extends bn {
  constructor(e, t) {
    super(), this.width = e, this.height = t, this.arcLengthDivisions = 1600;
  }
  getPoint(e, t = new G()) {
    const i = Hs(e, this.width, this.height);
    return t.set(i.x - this.width / 2, this.height / 2 - i.y, Math.sin(e * Math.PI) * 9);
  }
}
const sg = `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vUv = uv;
  float radiusScale = .58 + .42 * sqrt(uv.x);
  vec3 positionScaled = position + normal * (radiusScale - 1.) * RADIUS;
  vec4 viewPosition = modelViewMatrix * vec4(positionScaled, 1.);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-viewPosition.xyz);
  gl_Position = projectionMatrix * viewPosition;
}
`, ag = `
uniform float uTime;
uniform float uProgress;
uniform float uPointer;
uniform float uMotion;
uniform float uLayer;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vView;

void main() {
  float t = vUv.x;
  vec3 normal = normalize(vNormal);
  float face = abs(dot(normal, normalize(vView)));
  float rim = pow(1. - face, 2.2);
  float cappedEnds = smoothstep(0., .012, t) * (1. - smoothstep(.977, 1., t));
  float lit = 1. - smoothstep(uProgress - .018, uProgress + .008, t);
  float front = exp(-pow((t - uProgress) / .019, 2.));
  float flow = pow(max(0., sin(t * 64. - uTime * 1.7)), 18.);
  float longFlow = pow(max(0., sin(t * 17. - uTime * .68)), 8.);
  float current = mix(.7, .7 + .35 * flow + .2 * longFlow, uMotion);
  vec3 blue = mix(vec3(.025, .12, .65), vec3(.12, .56, 1.), current);
  vec3 color;
  float alpha;

  if (uLayer < .5) {
    // Transparent glass wall: two cool studio strips define its round section.
    float stripA = pow(max(0., dot(normal, normalize(vec3(-.55,.7,1.)))), 24.);
    float stripB = pow(max(0., dot(normal, normalize(vec3(.75,-.2,.55)))), 36.);
    color = vec3(.055,.10,.17) + vec3(.36,.46,.58) * rim;
    color += vec3(.64,.76,.89) * stripA * .7;
    color += vec3(.24,.36,.53) * stripB * .48;
    color += blue * lit * (.1 + .16 * rim);
    alpha = (.16 + .35 * rim + stripA * .32 + stripB * .16) * cappedEnds;
  } else if (uLayer < 1.5) {
    // Luminous current is entirely inside the transparent outer tube.
    float strand = .7 + .3 * pow(max(0., sin(vUv.y * 18.85 + t * 110. - uTime * 1.3)), 4.);
    color = blue * current * 1.6 + vec3(.55,.86,1.) * front * 1.1;
    color += vec3(.18,.38,.58) * face * .35;
    alpha = lit * (.66 + .18 * strand + front * .14) * cappedEnds;
  } else {
    // Low-opacity glow accompanies the current without obscuring the glass edge.
    color = vec3(.035,.24,.95);
    alpha = pow(face, 3.5) * (.07 + .09 * front + .015 * uPointer) * lit * cappedEnds;
  }
  gl_FragColor = vec4(color, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
function lg(n, { onReady: e } = {}) {
  let t;
  try {
    t = new Mc({ alpha: !0, antialias: !0, powerPreference: "low-power" });
  } catch {
    return n.dataset.renderer = "unavailable", { setProgress() {
    }, resize() {
    }, dispose() {
    } };
  }
  t.setClearColor(0, 0), t.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)), t.outputColorSpace = Zt, t.domElement.setAttribute("aria-hidden", "true"), t.domElement.style.cssText = "display:block;width:100%;height:100%;pointer-events:none", n.appendChild(t.domElement);
  const i = new ic(), r = new Qr(-1, 1, 1, -1, 0.1, 2e3);
  r.position.z = 1e3;
  const o = window.matchMedia("(prefers-reduced-motion: reduce)"), s = [];
  let a = 0, c = 0, l = 0, d = 0, h = !1, u = !1, p = !1, _ = 0, M = 0, m = 0, g = !0;
  const R = () => {
    for (const F of s)
      i.remove(F), F.geometry.dispose(), F.material.dispose();
    s.length = 0;
  }, C = () => {
    if (u || !n.isConnected) return;
    const F = Math.max(1, n.clientWidth), q = Math.max(1, n.clientHeight);
    if (F === a && q === c) return;
    a = F, c = q, t.setSize(a, c, !1), r.left = -a / 2, r.right = a / 2, r.top = c / 2, r.bottom = -c / 2, r.updateProjectionMatrix(), R();
    const Y = new og(a, c), O = a < 992 ? 3.15 : Math.min(6.4, Math.max(4.4, a * 325e-5));
    for (const [W, k] of [[2, 3.8], [1, 0.39], [0, 1]]) {
      const D = new ra(Y, 640, O * k, W === 2 ? 12 : 16, !1), ne = D.getAttribute("uv");
      for (let se = 0; se < ne.count; se++) ne.setX(se, Y.getUtoTmapping(ne.getX(se)));
      const ie = new nn({ vertexShader: sg.replace("RADIUS", (O * k).toFixed(6)), fragmentShader: ag, transparent: !0, depthWrite: !1, side: Un, blending: W === 2 ? $o : ci, uniforms: { uTime: { value: m }, uProgress: { value: l }, uPointer: { value: d }, uMotion: { value: o.matches ? 0 : 1 }, uLayer: { value: W } } }), ae = new fn(D, ie);
      ae.renderOrder = 3 - W, s.push(ae), i.add(ae);
    }
    g = !0, S();
  }, x = (F) => {
    if (_ = 0, u || p || !h || document.hidden) return;
    const q = F - M;
    if (q >= 24 || g) {
      m += Math.min(q || 24, 50) / 1e3, M = F;
      for (const Y of s) {
        const O = Y.material.uniforms;
        O.uTime.value = o.matches ? 0 : m, O.uProgress.value = l, O.uPointer.value = d, O.uMotion.value = o.matches ? 0 : 1;
      }
      t.render(i, r), g = !1;
    }
    o.matches || S();
  };
  function S() {
    !_ && !u && !p && h && !document.hidden && (_ = requestAnimationFrame(x));
  }
  const b = () => {
    document.hidden ? (cancelAnimationFrame(_), _ = 0) : (g = !0, S());
  }, w = () => {
    g = !0, S();
  }, v = (F) => {
    F.preventDefault(), p = !0, cancelAnimationFrame(_), _ = 0;
  }, T = () => {
    p = !1, g = !0, S();
  }, B = new IntersectionObserver(([F]) => {
    h = F.isIntersecting, h ? (g = !0, S()) : (cancelAnimationFrame(_), _ = 0);
  }, { rootMargin: "160px" });
  B.observe(n);
  const I = new ResizeObserver(C);
  return I.observe(n), document.addEventListener("visibilitychange", b), o.addEventListener("change", w), t.domElement.addEventListener("webglcontextlost", v), t.domElement.addEventListener("webglcontextrestored", T), C(), n.dataset.renderer = "webgl", e == null || e(), { setProgress(F, q = 0.5, Y = 0.5) {
    const O = Gs(F), W = Gs(Math.hypot(q - 0.5, Y - 0.5) * 1.4);
    Math.abs(l - O) < 3e-5 && Math.abs(d - W) < 1e-3 || (l = O, d = W, g = !0, S());
  }, resize: C, dispose() {
    u = !0, cancelAnimationFrame(_), B.disconnect(), I.disconnect(), document.removeEventListener("visibilitychange", b), o.removeEventListener("change", w), t.domElement.removeEventListener("webglcontextlost", v), t.domElement.removeEventListener("webglcontextrestored", T), R(), t.dispose(), t.forceContextLoss(), t.domElement.remove();
  } };
}
const Ac = (n, e = 0, t = 1) => Math.min(t, Math.max(e, n)), Go = (n) => {
  const e = Ac(n);
  return e * e * (3 - 2 * e);
};
function cg(n) {
  const e = n.querySelector(".career-timeline"), t = e == null ? void 0 : e.querySelector(".career-timeline-tube");
  if (!t) return () => {
  };
  const i = [...e.querySelectorAll(".career-timeline-entry")], r = matchMedia("(prefers-reduced-motion: reduce)"), o = matchMedia("(pointer: coarse)"), s = lg(t);
  let a = [], c = 0, l = 0, d = !1, h = 0, u = !1, p = !1, _ = 0.5, M = 0.58, m = 0, g = 0;
  const R = (q) => {
    let Y = 0, O = 1;
    for (let W = 0; W < 18; W++) {
      const k = (Y + O) / 2;
      Hs(k, c, l).y < q ? Y = k : O = k;
    }
    return (Y + O) / 2;
  }, C = (q) => {
    if (h = 0, u || !d || document.hidden) return;
    const Y = t.getBoundingClientRect(), O = innerHeight, W = Go(-e.getBoundingClientRect().top / (O * 0.35)), k = p && !o.matches ? Ac(M, 0.16, 0.9) * O : O * 0.61, D = R(k - Y.top), ne = Math.min(q - g || 16.7, 80);
    g = q, m = r.matches ? D : m + (D - m) * (1 - Math.exp(-ne / 125)), s.setProgress(r.matches ? 1 : m, _, M), e.style.setProperty("--timeline-progress", m.toFixed(4)), i.forEach((ie, ae) => {
      const se = a[ae];
      if (!se) return;
      const ze = Y.top + se.y, Ie = Go((m - se.t + 0.075) / 0.12), Ne = r.matches ? 0 : Go((O * 0.31 - ze) / (O * 0.4)) * W, Z = ie.matches(":hover, :focus-within"), ce = Z || r.matches ? 1 : (0.74 + 0.26 * Ie) * (1 - Ne);
      ie.style.setProperty("--node-opacity", ce.toFixed(3)), ie.style.setProperty("--node-blur", `${Z ? 0 : (Ne * 8).toFixed(2)}px`), ie.style.setProperty("--node-scale", Z ? 1 : (1 - Ne * 0.16).toFixed(3)), ie.style.setProperty("--node-recede", `${Z ? 0 : (-Ne * 44).toFixed(2)}px`), ie.style.setProperty("--node-light", Ie.toFixed(3)), ie.classList.toggle("is-reached", Ie > 0.5);
    }), Math.abs(m - D) > 1e-4 && x();
  };
  function x() {
    !h && !u && d && !document.hidden && (h = requestAnimationFrame(C));
  }
  const S = () => {
    c = t.clientWidth, l = t.clientHeight;
    const q = c < 992;
    a = i.map((Y) => {
      const O = Number(Y.dataset.progress), W = Hs(O, c, l);
      Y.style.setProperty("--node-x", `${W.x}px`), Y.style.setProperty("--node-y", `${W.y}px`);
      const k = !q && Y.dataset.side === "left", D = k ? W.x - c * 0.045 : c * 0.965 - W.x, ne = q ? 23 : O > 0.64 && !k ? c * 0.125 : c * 0.02;
      return Y.style.setProperty("--node-gap", `${ne}px`), Y.style.setProperty("--node-width", `${Math.min(q ? c * 0.76 : c * 0.275, D - ne)}px`), { ...W, t: O };
    }), s.resize(), x();
  }, b = (q) => {
    q.pointerType !== "touch" && (p = !0, _ = q.clientX / innerWidth, M = q.clientY / innerHeight, x());
  }, w = () => {
    p = !1, x();
  }, v = () => {
    p = !1, x();
  }, T = () => x(), B = () => {
    document.hidden ? (cancelAnimationFrame(h), h = 0) : x();
  }, I = new IntersectionObserver(([q]) => {
    d = q.isIntersecting, d ? (g = 0, x()) : (cancelAnimationFrame(h), h = 0);
  }, { rootMargin: "100px" }), F = new ResizeObserver(S);
  return I.observe(e), F.observe(e), document.addEventListener("scroll", v, { passive: !0, capture: !0 }), window.addEventListener("resize", S, { passive: !0 }), e.addEventListener("pointermove", b, { passive: !0 }), e.addEventListener("pointerleave", w), e.addEventListener("focusin", T), e.addEventListener("focusout", T), document.addEventListener("visibilitychange", B), r.addEventListener("change", S), S(), e.classList.add("timeline-ready"), () => {
    u = !0, cancelAnimationFrame(h), I.disconnect(), F.disconnect(), document.removeEventListener("scroll", v, !0), window.removeEventListener("resize", S), e.removeEventListener("pointermove", b), e.removeEventListener("pointerleave", w), e.removeEventListener("focusin", T), e.removeEventListener("focusout", T), document.removeEventListener("visibilitychange", B), r.removeEventListener("change", S), s.dispose();
  };
}
let $n;
function bc() {
  const n = document.querySelector(".home-hero-title"), e = document.querySelector(".home-hero-desc"), t = e == null ? void 0 : e.querySelector(".personal-hero-summary");
  if (($n == null ? void 0 : $n.title) === n && (n != null && n.isConnected) || ($n == null || $n.dispose(), $n = null, !n || !e || !t)) return;
  let i = !1, r, o, s = 0, a = 0;
  const c = () => {
    if (i || !t.isConnected) return;
    const u = [...t.querySelectorAll(".split-line")];
    if (!u.length) return;
    if (u.some((_) => parseFloat(getComputedStyle(_).getPropertyValue("--bg-progress")) < 99.99)) {
      r = window.setTimeout(c, 120);
      return;
    }
    t.textContent = t.getAttribute("aria-label");
    const p = qc({ selector: t, type: "lines", isMask: !1 });
    p == null || p.elements.forEach((_) => {
      _.classList.add("split-line-p"), _.style.setProperty("--bg-progress", "100"), _.style.setProperty("--color-final", getComputedStyle(t).color);
    });
  }, l = () => {
    if (i || !n.isConnected) return;
    const u = n.getBoundingClientRect().width;
    u > 0 && Math.abs(u - a) >= 0.5 && (a = u, e.style.setProperty("--personal-hero-summary-width", `${u}px`));
    const p = t.getBoundingClientRect().width;
    p <= 0 || Math.abs(p - s) < 0.5 || (s = p, window.clearTimeout(r), r = window.setTimeout(c, 120));
  }, d = () => {
    o || (o = window.requestAnimationFrame(() => {
      o = void 0, l();
    }));
  }, h = typeof ResizeObserver == "function" ? new ResizeObserver(d) : null;
  h == null || h.observe(n), h == null || h.observe(e), h || window.addEventListener("resize", d, { passive: !0 }), l(), document.fonts.ready.then(l), $n = { title: n, dispose() {
    i = !0, h == null || h.disconnect(), h || window.removeEventListener("resize", d), o && window.cancelAnimationFrame(o), window.clearTimeout(r);
  } };
}
function oa() {
  if (window.matchMedia("(max-width: 767px)").matches) {
    const n = document.querySelector(".body-inner");
    if (n) return n;
  }
  return document.scrollingElement ?? document.documentElement;
}
const Fr = /* @__PURE__ */ new Map(), Tc = "portfolioProjectScroll";
var Rl, Pl;
let El = ((Rl = performance.getEntriesByType("navigation")[0]) == null ? void 0 : Rl.type) === "back_forward" ? (Pl = window.history.state) == null ? void 0 : Pl[Tc] : void 0;
document.addEventListener("click", (n) => {
  var i, r, o;
  if (n.button !== 0 || n.metaKey || n.ctrlKey || n.shiftKey || n.altKey) return;
  const e = (r = (i = n.target).closest) == null ? void 0 : r.call(i, ".portfolio-project-tile[href]");
  if (!e || !e.pathname.startsWith("/projects/")) return;
  const t = ((o = Fn.lenis) == null ? void 0 : o.actualScroll) ?? oa().scrollTop;
  window.history.replaceState({ ...window.history.state, [Tc]: t }, "");
}, !0);
function ug(n) {
  const e = window.location.hash.slice(1), t = [...n.querySelectorAll(".portfolio-project-showcase")].find((o) => e && (o.id === e || o.getAttribute("aria-labelledby") === e)), i = El;
  El = void 0;
  const r = !e && Number.isFinite(i);
  !t && !r || requestAnimationFrame(() => {
    if (!n.isConnected || window.location.hash.slice(1) !== e) return;
    const { lenis: o } = Fn;
    if (r) {
      o ? (o.resize(), Fn.scrollTo(i, { immediate: !0, force: !0 })) : oa().scrollTop = i;
      return;
    }
    if (!o) {
      t.scrollIntoView({ block: "start" });
      return;
    }
    const s = o.options.wrapper, a = s === window || s === document.documentElement, c = a ? document.scrollingElement : s, l = a ? 0 : c.getBoundingClientRect().top, d = parseFloat(getComputedStyle(t).scrollMarginBlockStart), h = c.scrollTop + t.getBoundingClientRect().top - l - d;
    o.resize(), Fn.scrollTo(h, { immediate: !0, force: !0 });
  });
}
function hg() {
  for (const [n, e] of Fr)
    n.isConnected || (e.disconnect(), Fr.delete(n));
  typeof IntersectionObserver != "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.querySelectorAll(".portfolio-project-showcase").forEach((n) => {
    if (Fr.has(n)) return;
    const e = new IntersectionObserver((t) => {
      const i = t.filter(({ isIntersecting: o }) => o), r = [...n.querySelectorAll("[data-project-reveal]")];
      i.sort((o, s) => r.indexOf(o.target) - r.indexOf(s.target)), i.forEach(({ target: o }, s) => {
        o.style.setProperty("--project-reveal-delay", `${s * 150}ms`), o.classList.replace("project-reveal-pending", "project-reveal-visible"), e.unobserve(o);
      });
    }, { rootMargin: "0px 0px -15% 0px" });
    n.querySelectorAll("[data-project-reveal]").forEach((t) => {
      t.classList.add("project-reveal-pending"), e.observe(t);
    }), Fr.set(n, e);
  });
}
let Ho;
function wc() {
  if (Ho) return Ho.syncProjectGallery();
  document.querySelector("[data-project-gallery]:not([data-project-atlas-wall])") && import("./ProjectGallery-CbuqQmLu.js").then((n) => {
    Ho = n, n.syncProjectGallery();
  });
}
const ks = "Zhu Yan's Visual Works", Cc = "/runtime/media/zhu-yan-visual-works-logo.svg", Rc = "/runtime/media/china-loader-map.png", dg = [[409.4, 199, "Shanghai"], [399.4, 195.2, "Suzhou"], [387.3, 181.3, "Nanjing"]], fg = [[[377.375, 140.6], [202.665, 134.85], [181.705, 116.56], [356.415, 219.53], [380.375, 114.99]], [[184.195, 212.21], [362.405, 173.53], [231.615, 94.08], [280.535, 113.42], [189.685, 185.03]], [[318.475, 158.9], [441.275, 97.74], [207.155, 101.92], [401.335, 74.22]], [[266.565, 217.44], [397.845, 44.95], [387.855, 237.3], [372.385, 88.33]], [[270.055, 175.1], [225.625, 128.06], [338.445, 261.87], [160.235, 143.74]], [[364.895, 247.23], [149.255, 189.21], [255.575, 150.01], [273.545, 244.62]]], xl = (n, { office: e = !1 } = {}) => {
  const t = "http://www.w3.org/2000/svg", i = document.createElementNS(t, "svg");
  return i.setAttribute("width", "100%"), i.setAttribute("viewBox", "0 0 606 311"), i.setAttribute("fill", "none"), i.setAttribute("aria-hidden", "true"), i.classList.add("svg"), n.forEach(([r, o, s]) => {
    const a = document.createElementNS(t, "circle");
    a.setAttribute("cx", String(r)), a.setAttribute("cy", String(o)), a.setAttribute("r", e ? "4.57278" : "5"), a.setAttribute("fill", e ? "#0016CB" : "#111111"), e || a.setAttribute("fill-opacity", "0.16"), s && (a.dataset.location = s), i.append(a);
  }), i;
}, pg = (n) => {
  const e = n == null ? void 0 : n.querySelector(".footer-main-map"), t = e == null ? void 0 : e.querySelector(".contact-hero-map-img"), i = t == null ? void 0 : t.querySelector("img:not(.personal-footer-map-density-layer)");
  if (!e || !t || !i) return;
  e.classList.add("personal-footer-china-map"), e.dataset.mapRegion = "china", e.setAttribute("aria-label", "中国点阵地图，标注上海、苏州与南京"), t.querySelectorAll(".personal-footer-map-density-layer").forEach((a) => a.remove()), i.removeAttribute("srcset"), i.removeAttribute("sizes"), i.setAttribute("src", Rc), i.setAttribute("alt", "中国点阵地图，标注上海、苏州与南京"), i.classList.add("personal-footer-map-base");
  const r = i.cloneNode(!1);
  r.removeAttribute("loading"), r.setAttribute("alt", ""), r.setAttribute("aria-hidden", "true"), r.classList.remove("personal-footer-map-base"), r.classList.add("personal-footer-map-density-layer"), t.append(r);
  const o = e.querySelector(".contact-hero-map-dot.office");
  o == null || o.replaceChildren(xl(dg, { office: !0 })), e.querySelectorAll(".contact-hero-map-dot.world-wide").forEach((a, c) => {
    a.replaceChildren(xl(fg[c] || []));
  });
}, We = (n, e, { chinese: t = !1 } = {}) => {
  if (!n) return;
  const i = n.querySelectorAll(".txt");
  i.length ? i.forEach((r) => {
    r.textContent = e, r.dataset.originalText = e, r.style.width = "", r.classList.toggle("personal-font-misans", t);
  }) : (n.textContent = e, n.classList.toggle("personal-font-misans", t)), n.setAttribute("aria-label", e);
}, Di = (n, e, t) => {
  if (!n) return null;
  let i = n;
  if (n.tagName !== "A") {
    for (i = document.createElement("a"), [...n.attributes].forEach(({ name: r, value: o }) => {
      ["role", "aria-disabled", "tabindex"].includes(r) || i.setAttribute(r, o);
    }); n.firstChild; ) i.appendChild(n.firstChild);
    n.replaceWith(i);
  }
  return i.setAttribute("href", e), i.setAttribute("aria-label", t), i.removeAttribute("role"), i.removeAttribute("aria-disabled"), i.removeAttribute("tabindex"), i.classList.remove("personal-static-route"), i;
}, mg = () => {
  document.querySelectorAll(".personal-copy-review-outline, .personal-review-outline").forEach((n) => {
    n.classList.remove("personal-copy-review-outline", "personal-review-outline");
  });
}, gg = () => {
  document.documentElement.lang = "zh-CN", document.body.classList.add("personal-language-zh");
}, Sl = (n) => {
  if (!n || n.querySelector(":scope > .personal-brand-wordmark"))
    return;
  const e = document.createElement("span");
  e.className = "personal-brand-wordmark", e.textContent = ks, e.setAttribute("aria-hidden", "true"), n.append(e);
}, Pc = () => {
  document.querySelectorAll(".header-logo").forEach((n) => {
    Sl(n), n.setAttribute("aria-label", ks);
  }), document.querySelectorAll(".loader-logo-ic").forEach(Sl), document.querySelectorAll(".footer-logo-placeholder img, #source-image-footer").forEach((n) => {
    n.removeAttribute("srcset"), n.removeAttribute("sizes"), n.setAttribute("src", Cc), n.setAttribute("alt", ks), n.id === "source-image-footer" && n.setAttribute("loading", "eager");
  });
};
let Ml = !1;
const ko = (n) => {
  var o;
  const e = (o = n == null ? void 0 : n.closest) == null ? void 0 : o.call(n, '[data-cursor="link"]'), t = !!(e && (e.matches('a[href^="mailto:"]') || e.querySelector('a[href^="mailto:"]'))), i = t ? ["EMAIL", "ME"] : ["VIEW", "MY WORK"], r = i.join(" ");
  document.querySelectorAll(".cursor-hover-txt").forEach((s) => {
    s.dataset.originalText !== r && (s.replaceChildren(document.createTextNode(i[0]), document.createElement("br"), document.createTextNode(i[1])), s.dataset.originalText = r, s.setAttribute("aria-label", t ? "发送邮件" : r));
  });
}, vg = () => {
  ko(document.querySelector('[data-cursor="link"]:hover')), !Ml && (document.addEventListener("pointerover", (n) => {
    ko(n.target);
  }, { passive: !0 }), document.addEventListener("pointerout", (n) => {
    ko(n.relatedTarget);
  }, { passive: !0 }), Ml = !0);
}, yl = () => {
  const n = document.querySelector(".personal-capability-title-zh"), e = document.querySelector(".personal-capability-description-zh"), t = document.querySelector(".home-testi-title .heading");
  if (!n || !e || !t) return;
  const i = window.getComputedStyle(n), r = window.getComputedStyle(e), o = window.getComputedStyle(t), s = document.documentElement.style;
  s.setProperty("--personal-peer-title-size", i.fontSize), s.setProperty("--personal-peer-title-line-height", i.lineHeight), s.setProperty("--personal-peer-description-size", r.fontSize), s.setProperty("--personal-peer-description-line-height", r.lineHeight), s.setProperty("--personal-upstream-main-title-size", o.fontSize), s.setProperty("--personal-upstream-main-title-line-height", o.lineHeight);
}, _g = () => {
  if (yl(), window.__personalPeerTypographyResizeHandler) return;
  let n = null;
  const e = () => {
    n && window.cancelAnimationFrame(n), n = window.requestAnimationFrame(() => {
      n = null, yl();
    });
  };
  window.addEventListener("resize", e, { passive: !0 }), window.__personalPeerTypographyResizeHandler = e;
}, Eg = (n) => {
  document.querySelectorAll(n).forEach((e) => {
    (e.closest(".header-link-wrap") || e).remove();
  });
}, Al = (n, e) => {
  const t = document.querySelector(n), i = document.querySelector(e), r = (t == null ? void 0 : t.closest(".header-link-wrap")) || t, o = (i == null ? void 0 : i.closest(".header-link-wrap")) || i;
  r && o && r.parentElement === o.parentElement && o.parentElement.insertBefore(r, o);
}, xg = () => {
  const n = document.querySelector('.related-news-link[href*="carboncare.org"]');
  if (!n) return;
  const e = n.nextElementSibling;
  (e == null ? void 0 : e.textContent.trim()) === "|" && e.remove(), n.remove();
}, Sg = () => {
  const n = document.querySelector('.related-news-link[href*="wisegrid.net"], .personal-date-utility');
  n && (n.removeAttribute("href"), n.removeAttribute("target"), n.removeAttribute("rel"), n.classList.add("personal-date-utility"), n.setAttribute("role", "text"), We(n, "AUGUST 2026"));
}, Mg = () => {
  const n = "LOOKING FOR A ROLE THAT'S A BETTER FIT";
  document.querySelectorAll(".header-linkedin-item").forEach((e) => {
    e.removeAttribute("href"), e.removeAttribute("target"), e.removeAttribute("rel"), e.classList.add("personal-status-utility"), e.setAttribute("role", "text"), We(e, n);
  });
}, yg = () => {
  const n = document.querySelector(".header-dropdown-bot-label");
  We(n, "My Email Address");
  const e = document.querySelector(".header-dropdown-bot-link");
  e && (e.setAttribute("href", "mailto:www.zhuyan321@qq.com"), We(e, "www.zhuyan321@qq.com"));
}, Ag = () => {
  var a, c;
  const n = document.querySelector(".home-intro");
  if (!n) return;
  const e = n.closest(".home-intro-wrap"), t = e == null ? void 0 : e.querySelector(":scope > .personal-intro-feather");
  t && ((a = t.__personalIntroBoundaryObserver) == null || a.disconnect(), t.remove()), e == null || e.style.removeProperty("--personal-intro-overlap-height");
  const i = n.querySelector(".home-intro-thumb img");
  if (i) {
    const l = "/runtime/media/portfolio-hmi-cockpit-unbranded-v2.png", d = () => {
      i.src = l;
    };
    i.addEventListener("error", d, { once: !0 }), i.complete && !i.naturalWidth && d(), i.removeAttribute("srcset"), i.removeAttribute("sizes"), i.setAttribute("width", "3200"), i.setAttribute("height", "1811"), i.loading = "lazy", i.decoding = "async", i.alt = "智能座舱 HMI 设计系统与驾驶舱体验", (c = i.closest(".home-intro-thumb")) == null || c.classList.add("personal-hmi-cockpit-thumb");
  }
  const r = n.querySelector(".home-intro-title .heading");
  if (r) {
    const l = document.createElement("span");
    l.className = "cl-note personal-font-misans", l.textContent = "构建设计系统。", r.replaceChildren(l, document.createElement("br"), document.createTextNode("塑造"), document.createElement("br"), document.createTextNode("用户体验。")), r.classList.add("personal-font-misans", "personal-intro-title-zh"), r.setAttribute("aria-label", "构建设计系统。塑造用户体验。");
  }
  We(n.querySelector(".home-intro-desc"), "聚焦智能座舱与数字仪表，以下三项数据概括我的专业积累。", { chinese: !0 });
  const o = n.querySelector(".home-intro-btn");
  o && (o.setAttribute("href", "/insights"), We(o, "项目经历", { chinese: !0 })), We(n.querySelector(".home-intro-label"), "从复杂系统中，提炼清晰体验", { chinese: !0 });
  const s = [{ value: "9", suffix: "+", label: "年视觉与产品设计经验" }, { value: "10", suffix: "+", label: "参与的智能座舱与智能终端项目" }, { value: "5", suffix: "+", label: "个 HMI 项目组件库独立搭建" }];
  n.querySelectorAll(".home-intro-stats-item").forEach((l, d) => {
    const h = s[d];
    if (!h) return;
    const u = l.querySelector(".home-intro-stats-item-val .heading");
    if (u) {
      const p = document.createElement("span");
      p.setAttribute("data-count", ""), p.textContent = h.value, u.replaceChildren(p, document.createTextNode(h.suffix)), u.setAttribute("aria-label", `${h.value}${h.suffix}`);
    }
    We(l.querySelector(".home-intro-stats-item-desc"), h.label, { chinese: !0 });
  });
}, bg = () => {
  const n = document.querySelector(".home-testi");
  if (!n) return;
  n.classList.add("personal-selected-projects");
  const e = n.querySelector(".home-testi-title .heading");
  if (e) {
    const o = document.createElement("span");
    o.className = "cl-note personal-font-misans", o.textContent = "规模化落地", e.replaceChildren(document.createTextNode("精选项目"), document.createElement("br"), document.createTextNode("智能座舱系统"), document.createElement("br"), o), e.classList.add("personal-font-misans", "personal-projects-title"), e.setAttribute("aria-label", "精选项目，智能座舱系统，规模化落地");
  }
  We(n.querySelector(".home-testi-desc"), "四个代表项目，覆盖系统搭建、多车型交付、从零到一落地与座舱仪表设计。", { chinese: !0 });
  const t = [{ number: "01", category: "系统搭建", icon: "/runtime/media/portfolio-projects/system-foundations-v1.png", iconAlt: "模块组件与规范组成的设计系统点阵图标", name: "岚图", role: "牵头设计系统从 0 到 1", label: "组件库与规范 · 500+ 图标", description: "建立变量、组件、样式与资源库，为后续版本迭代提供统一基础。" }, { number: "02", category: "规模交付", icon: "/runtime/media/portfolio-projects/multi-model-delivery-v1.png", iconAlt: "共享平台连接多车型的协同交付点阵图标", name: "多车型智能座舱", role: "负责设计统筹与质量交付", label: "5 个车型 · 2,000+ 界面", description: "协调约 5 人团队完成深浅色界面、车型适配与量产维护。" }, { number: "03", category: "产品落地", icon: "/runtime/media/portfolio-projects/product-launch-v1.png", iconAlt: "连接提案与上线节点的产品落地点阵图标", name: "广汽丰田", role: "负责视觉方向与系统框架", label: "核心系统应用全覆盖", description: "推进设置、多媒体、互联、智能体、语音与桌面等核心体验从提案走向上线。" }, { number: "04", category: "跨屏体验", icon: "/runtime/media/portfolio-projects/cockpit-cluster-v1.png", iconAlt: "中控与数字仪表相互连接的跨屏体验点阵图标", name: "北汽中控与数字仪表", role: "负责组件库与仪表主设计", label: "中控与仪表 · 深浅色适配", description: "覆盖桌面、车辆设置、车机管家与智能语音，梳理中控与仪表的信息层级和视觉语言。" }], i = n.querySelector(".home-testi-list"), r = i == null ? void 0 : i.querySelector(".home-testi-item");
  if (i && r)
    for (; i.children.length < t.length; ) {
      const o = r.cloneNode(!0);
      o.removeAttribute("style"), o.querySelectorAll("[id]").forEach((s) => s.removeAttribute("id")), i.appendChild(o);
    }
  n.querySelectorAll(".home-testi-item").forEach((o, s) => {
    const a = t[s];
    if (!a) return;
    if (o.classList.add("personal-project-item"), o.setAttribute("data-hover-card", ""), !o.querySelector(".personal-project-decor")) {
      const h = document.createElement("div");
      h.className = "personal-project-decor", h.setAttribute("aria-hidden", "true");
      const u = document.createElement("div");
      u.className = "halftone hover-card", h.appendChild(u), o.appendChild(h);
    }
    const c = o.querySelector(".home-testi-item-thumb");
    if (c) {
      c.classList.add("personal-project-thumb");
      const h = c.querySelector("img");
      h && (h.src = a.icon, h.removeAttribute("srcset"), h.removeAttribute("sizes"), h.alt = a.iconAlt, h.removeAttribute("aria-hidden"));
      let u = c.querySelector(".personal-project-index");
      u || (u = document.createElement("div"), u.className = "personal-project-index personal-font-misans", u.setAttribute("aria-hidden", "true"), c.appendChild(u));
      const p = document.createElement("span");
      p.className = "personal-project-index-number", p.textContent = a.number;
      const _ = document.createElement("span");
      _.className = "personal-project-index-label", _.textContent = a.category, u.replaceChildren(_, p);
    }
    We(o.querySelector(".home-testi-item-name"), a.name, { chinese: !0 }), We(o.querySelector(".home-testi-item-pos"), a.role, { chinese: !0 }), o.querySelectorAll(".home-testi-item-company .txt").forEach((h, u) => {
      h.textContent = u === 0 ? a.label : "", h.dataset.originalText = h.textContent, h.classList.add("personal-font-misans");
    });
    const d = o.querySelector(".home-testi-item-content .txt");
    if (d) {
      const h = document.createElement("p");
      h.textContent = a.description, d.replaceChildren(h), d.classList.add("personal-font-misans"), d.setAttribute("aria-label", a.description);
    }
  }), n.dataset.personalProjectHover || (n.dataset.personalProjectHover = "true", n.addEventListener("mousemove", (o) => {
    const s = o.target.closest(".personal-project-item");
    if (!s) return;
    const a = s.getBoundingClientRect(), c = s.querySelector(".halftone");
    c.style.setProperty("--x", `${(o.clientX - a.left) / a.width * 100}%`), c.style.setProperty("--y", `${(o.clientY - a.top) / a.height * 100}%`);
  }), n.addEventListener("mouseover", (o) => {
    const s = o.target.closest(".personal-project-item");
    s && !s.contains(o.relatedTarget) && s.querySelector(".halftone").style.setProperty("--size", "20%");
  }), n.addEventListener("mouseout", (o) => {
    const s = o.target.closest(".personal-project-item");
    s && !s.contains(o.relatedTarget) && s.querySelector(".halftone").style.setProperty("--size", "0%");
  }));
}, Tg = () => {
  const n = document.querySelector(".home-service-label");
  if (!n) return;
  let e = n.querySelector(".personal-service-label-text");
  e || (e = document.createElement("div"), e.className = "personal-service-label-text", n.replaceChildren(e)), e.textContent = "HOW I WORK", n.setAttribute("aria-label", "HOW I WORK");
}, wg = () => {
  const n = document.querySelector(".home-service-main");
  if (!n) return;
  const e = n.querySelector(".home-service-text-wrap .home-service-title .heading");
  if (e) {
    const l = document.createElement("span");
    l.className = "cl-note", l.textContent = "连接视觉方向、设计系统、原型验证与团队交付。", e.replaceChildren(document.createTextNode("以系统化方法，"), l), e.classList.add("personal-font-misans", "personal-service-title-zh"), e.setAttribute("aria-label", "以系统化方法，连接视觉方向、设计系统、原型验证与团队交付。");
  }
  const t = n.querySelector(".home-service-text-wrap .home-service-sub .txt");
  t && (t.replaceChildren(document.createTextNode("从需求梳理到视觉方向，我先建立清晰的体验原则与产品语言。"), document.createElement("br"), document.createElement("br"), document.createTextNode("再以设计系统、AI 辅助、网页原型与三维工作流完成验证，并协同团队推进交付。")), t.classList.add("personal-font-misans", "personal-service-summary-zh"), t.setAttribute("aria-label", "从需求梳理到视觉方向，我先建立清晰的体验原则与产品语言。再以设计系统、AI 辅助、网页原型与三维工作流完成验证，并协同团队推进交付。"));
  const i = [{ title: ["复杂体验", "系统思维"], description: "梳理目标、场景与约束，明确问题边界。", icon: "/runtime/media/portfolio-capabilities/system-thinking-v2.png", iconAlt: "表达系统化思维的连接节点图标" }, { title: ["视觉语言", "与方向"], description: "定义层级、节奏与风格，统一视觉判断。", icon: "/runtime/media/portfolio-capabilities/visual-direction-v2.png", iconAlt: "表达视觉方向的眼睛图标" }, { title: ["可扩展", "设计系统"], description: "明确复用边界与变化规则，支持后续扩展。", icon: "/runtime/media/portfolio-capabilities/design-systems-v2.png", iconAlt: "表达设计系统的模块化网格图标" }, { title: ["AI辅助", "设计"], description: "快速探索和比较方案，把精力留给关键判断。", icon: "/runtime/media/portfolio-capabilities/ai-assisted-creation-v2.png", iconAlt: "表达人工智能辅助创作的闪光图标" }, { title: ["交互原型", "与验证"], description: "用网页与三维原型，提前验证交互和状态。", icon: "/runtime/media/portfolio-capabilities/rapid-prototyping-v2.png", iconAlt: "表达快速原型的界面窗口图标" }, { title: ["团队协作", "与交付"], description: "对齐产品、研发与客户，推动关键决策落地。", icon: "/runtime/media/portfolio-capabilities/team-delivery-v2.png", iconAlt: "表达团队协作与项目交付的连接图标" }], r = (l) => {
    l == null || l.querySelectorAll(".home-service-item").forEach((d, h) => {
      const u = i[h % i.length];
      if (!u) return;
      const p = d.querySelector(".home-service-item-title h3");
      p && (p.replaceChildren(document.createTextNode(u.title[0]), document.createElement("br"), document.createTextNode(u.title[1])), p.classList.add("personal-font-misans", "personal-capability-title-zh"), p.setAttribute("aria-label", u.title.join(" ")));
      const _ = d.querySelector(".home-service-item-desc .txt");
      _ && (_.textContent = u.description, _.classList.add("personal-font-misans", "personal-capability-description-zh"), _.classList.toggle("personal-capability-balanced-description", h % i.length === 3 || h % i.length === 5));
      const M = d.querySelector(".home-service-item-ic img");
      M && (M.src = u.icon, M.removeAttribute("srcset"), M.removeAttribute("sizes"), M.alt = u.iconAlt);
    });
  };
  r(n);
  const o = document.querySelector(".home-service-mb-second-screen"), s = o == null ? void 0 : o.querySelector(".home-service-mb-title .heading");
  if (s) {
    const l = document.createElement("span");
    l.className = "cl-note", l.textContent = "连接视觉方向、设计系统、原型验证与团队交付。", s.replaceChildren(document.createTextNode("以系统化方法，"), l), s.classList.add("personal-font-misans", "personal-service-title-zh"), s.setAttribute("aria-label", "以系统化方法，连接视觉方向、设计系统、原型验证与团队交付。");
  }
  const a = o == null ? void 0 : o.querySelector(".home-service-mb-desc .txt");
  a && (a.replaceChildren(document.createTextNode("从需求梳理到视觉方向，我先建立清晰的体验原则与产品语言。"), document.createElement("br"), document.createElement("br"), document.createTextNode("再以设计系统、AI 辅助、网页原型与三维工作流完成验证，并协同团队推进交付。")), a.classList.add("personal-font-misans", "personal-service-summary-zh")), r(o), _g();
  const c = n.querySelector(".home-service-btn");
  c && (c.setAttribute("href", "/insights"), We(c, "VIEW PROJECTS"));
}, Cg = () => {
  const n = document.querySelector(".home-service-sub-content"), e = document.querySelectorAll(".home-service-mb-second-screen .home-service-mb-text-wrap"), t = e[1] || e[0] || null;
  if (!n && !t) return;
  const i = [{ title: ["统一体验", "清晰表达"], description: "让页面、主题与状态保持一致，帮助用户更快理解并完成操作。", icon: "/runtime/media/portfolio-product-values/coherent-product-language-v2.png", iconAlt: "表达统一产品视觉语言的信息框图标" }, { title: ["规模复用", "高效协作"], description: "减少重复设计与适配成本，让多项目协作更高效。", icon: "/runtime/media/portfolio-product-values/scalable-across-programs-v2.png", iconAlt: "表达跨项目规模扩展的共享模块图标" }, { title: ["稳定交付", "持续演进"], description: "降低返工与质量波动，为后续版本保留演进空间。", icon: "/runtime/media/portfolio-product-values/proposal-to-production-v2.png", iconAlt: "表达设计提案走向量产交付的文档图标" }], r = (c, l) => {
    if (!c) return;
    const d = document.createElement("span");
    d.className = "cl-note", d.textContent = "让设计", l ? c.replaceChildren(d, document.createElement("br"), document.createTextNode("成为产品"), document.createElement("br"), document.createTextNode("持续进化的"), document.createElement("br"), document.createTextNode("驱动力。")) : c.replaceChildren(d, document.createTextNode("成为产品持续进化的驱动力。")), c.classList.add("personal-font-misans", "personal-downstream-main-title-zh"), c.setAttribute("aria-label", "让设计成为产品持续进化的驱动力。");
  }, o = (c, l) => {
    c == null || c.querySelectorAll(".home-service-sub-item").forEach((d, h) => {
      const u = i[h];
      if (!u) return;
      const p = d.querySelector(".home-service-sub-title .heading");
      if (p) {
        if (l) {
          const m = [];
          u.title.forEach((g, R) => {
            R && m.push(document.createElement("br")), m.push(document.createTextNode(g));
          }), p.replaceChildren(...m);
        } else
          p.textContent = u.title.join(" ");
        p.classList.add("personal-font-misans", "personal-downstream-card-title-zh"), p.setAttribute("aria-label", u.title.join(" "));
      }
      const _ = d.querySelector(".home-service-sub-desc .txt");
      _ && (_.textContent = u.description, _.classList.add("personal-font-misans", "personal-downstream-card-description-zh"));
      const M = d.querySelector(".home-service-sub-ic img");
      M && (M.src = u.icon, M.removeAttribute("srcset"), M.removeAttribute("sizes"), M.alt = u.iconAlt);
    });
  };
  r(n == null ? void 0 : n.querySelector(".home-service-title.sub .heading"), !0);
  const s = n == null ? void 0 : n.querySelector(".home-service-desc.sub .txt");
  s && (s.textContent = "设计的价值，不止在完成界面，更在于降低理解、协作与迭代成本。", s.classList.add("personal-font-misans", "personal-downstream-overview-zh")), o(n, !0), r(t == null ? void 0 : t.querySelector(".home-service-mb-title .heading"), !1);
  const a = t == null ? void 0 : t.querySelector(".home-service-mb-desc .txt");
  a && (a.textContent = "设计的价值，不止在完成界面，更在于降低理解、协作与迭代成本。", a.classList.add("personal-font-misans", "personal-downstream-overview-zh")), o(t, !1);
}, Rg = () => {
  const n = document.querySelector(".home-why");
  if (!n) return;
  const e = n.querySelector(".home-why-label");
  e && We(e, "我能带来什么", { chinese: !0 });
  const t = n.querySelector(".home-why-title .heading");
  if (t) {
    const o = ["复杂产品交付中", "我能承担的关键职责。"].map((s) => {
      const a = document.createElement("span");
      return a.className = "personal-display-title-line", a.textContent = s, a;
    });
    t.replaceChildren(...o), t.classList.add("personal-font-misans", "personal-downstream-main-title-zh"), t.setAttribute("aria-label", "复杂产品交付中，我能承担的关键职责。");
  }
  const i = [{ title: "设计系统建设维护", description: "负责组件库搭建、规范维护与版本更新，明确团队的复用范围。", icon: "/runtime/media/portfolio-what-i-bring/platform-foundations-v1.png", iconAlt: "表达设计系统建设维护的分层平台图标" }, { title: "多车型交付统筹", description: "协调车型差异与交付节点，跟进并行项目的设计进度。", icon: "/runtime/media/portfolio-what-i-bring/multi-model-delivery-v1.png", iconAlt: "表达多车型交付统筹的连接模块图标" }, { title: "从零到一设计参与", description: "从视觉提案到详细设计，持续参与方案确认与上线支持。", icon: "/runtime/media/portfolio-what-i-bring/zero-to-one-ownership-v1.png", iconAlt: "表达从零到一设计参与的路径图标" }, { title: "中控仪表跨屏设计", description: "负责中控与仪表的视觉衔接，梳理信息层级与关键状态。", icon: "/runtime/media/portfolio-what-i-bring/cockpit-cluster-depth-v1.png", iconAlt: "表达中控仪表跨屏设计的图标" }, { title: "量产质量闭环", description: "核对研发实现与设计方案，跟进偏差修正及验收问题。", icon: "/runtime/media/portfolio-what-i-bring/ai-enabled-execution-v1.png", iconAlt: "表达量产质量闭环的协作网络图标" }];
  n.querySelectorAll(".home-why-main-item").forEach((r, o) => {
    const s = i[o];
    if (!s) return;
    const a = r.querySelector(".home-why-main-item-title .heading");
    a && (a.textContent = s.title, a.classList.add("personal-font-misans", "personal-downstream-card-title-zh"), a.setAttribute("aria-label", s.title));
    const c = r.querySelector(".home-why-main-item-desc .txt");
    c && (c.textContent = s.description, c.classList.add("personal-font-misans", "personal-downstream-card-description-zh"));
    const l = r.querySelector(".home-why-main-item-ic img");
    l && (l.src = s.icon, l.removeAttribute("srcset"), l.removeAttribute("sizes"), l.alt = s.iconAlt);
  });
}, bl = /* @__PURE__ */ new WeakSet(), Pg = (n, e, t) => {
  if (!t.length || bl.has(n)) return;
  bl.add(n);
  const i = () => {
    const o = Math.max(0, [...e].findIndex((s) => s.classList.contains("active")));
    e.forEach((s, a) => {
      s.setAttribute("aria-pressed", String(a === o));
    }), t.forEach((s, a) => {
      s.setAttribute("aria-hidden", String(a !== o)), s.querySelectorAll('[data-marquee="item"]').forEach((c, l) => {
        l > 0 && c.setAttribute("aria-hidden", "true");
      });
    });
  }, r = new MutationObserver(i);
  if (e.forEach((o) => r.observe(o, { attributes: !0, attributeFilter: ["class"] })), t.forEach((o) => r.observe(o, { childList: !0 })), n.closest('[data-barba-namespace="projects"]')) {
    const o = n.querySelector(".footer-info-active");
    o && o.classList.add("personal-footer-info-indicator"), e.forEach((s, a) => {
      s.addEventListener("click", () => {
        e.forEach((c, l) => c.classList.toggle("active", l === a)), t.forEach((c, l) => c.classList.toggle("active", l === a)), o && (o.style.transform = `translateX(${a * 100}%)`);
      });
    });
  }
  i();
}, Dg = () => {
  const n = document.querySelector("footer.footer");
  if (!n) return;
  n.classList.add("personal-portfolio-footer"), We(n.querySelector(".footer-sub"), "一个设计师，贯穿产品全流程。", { chinese: !0 });
  const e = n.querySelector(".footer-socials"), t = e == null ? void 0 : e.querySelector(".footer-label");
  We(t, "邮箱", { chinese: !0 });
  const i = Di(n.querySelector(".footer-socials .footer-link"), "mailto:www.zhuyan321@qq.com", "发送邮件至 www.zhuyan321@qq.com");
  if (i == null || i.removeAttribute("target"), i == null || i.removeAttribute("rel"), i == null || i.classList.add("personal-footer-contact-link"), i == null || i.classList.remove("is-linkedin"), i == null || i.querySelectorAll(".personal-footer-contact-glyph").forEach((S) => S.remove()), i && !i.querySelector(":scope > .link")) {
    const S = n.querySelector(".footer-main-contact .footer-link .link, .footer-menu-list .footer-link .link");
    if (S) {
      const b = S.cloneNode(!0);
      b.querySelectorAll("[id]").forEach((w) => w.removeAttribute("id")), i.replaceChildren(b);
    }
  }
  if (We(i, "www.zhuyan321@qq.com"), i == null || i.querySelectorAll(".txt.fs-14-mb").forEach((S) => S.classList.remove("fs-14-mb")), i == null || i.setAttribute("aria-label", "发送邮件至 www.zhuyan321@qq.com"), e && !e.querySelector(".personal-footer-actions")) {
    const S = document.createElement("div");
    S.className = "personal-footer-actions personal-font-misans";
    const b = document.createElement("a");
    b.href = "mailto:www.zhuyan321@qq.com", b.textContent = "发送邮件 ↗";
    const w = document.createElement("button");
    w.type = "button", w.textContent = "复制邮箱";
    const v = document.createElement("span");
    v.className = "personal-footer-copy-feedback personal-font-misans", v.setAttribute("role", "status"), v.setAttribute("aria-live", "polite"), w.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("www.zhuyan321@qq.com"), v.textContent = "邮箱已复制";
      } catch {
        v.textContent = "未能复制，请选择上方邮箱复制";
      }
    }), S.append(b, w), e.append(S, v);
  }
  if (t && i && !e.querySelector(".personal-footer-phone")) {
    const S = t.parentElement.cloneNode(!1);
    S.classList.add("personal-footer-phone");
    const b = t.cloneNode(!0), w = i.cloneNode(!0), v = "18605175440";
    We(b, "联系电话", { chinese: !0 }), We(w, v), w.href = `tel:${v}`, w.setAttribute("aria-label", `拨打电话 ${v}`), S.append(b, w), S.removeAttribute("id"), S.querySelectorAll("[id]").forEach((T) => T.removeAttribute("id")), e.append(S);
  }
  We(n.querySelector(".footer-menu .footer-label"), "作品集", { chinese: !0 });
  const r = n.querySelector(".footer-menu-list");
  if (r)
    for (; r.querySelectorAll(":scope > .footer-link").length < 9; ) {
      const S = r.querySelector(".footer-link");
      if (!S) break;
      const b = S.cloneNode(!0);
      b.removeAttribute("id"), b.removeAttribute("aria-current"), b.classList.remove("w--current"), b.querySelectorAll("[id]").forEach((w) => w.removeAttribute("id")), r.append(b);
    }
  const o = n.querySelectorAll(".footer-menu-list > .footer-link"), s = [{ label: "首页", href: "/" }, { label: "项目经历", href: "/insights" }, { label: "工作履历", href: "/careers" }, { label: "视觉方向" }, { label: "设计系统" }, { label: "原型验证" }, { label: "AI辅助设计" }, { label: "三维视觉" }, { label: "邮件联系", href: "mailto:www.zhuyan321@qq.com" }];
  o.forEach((S, b) => {
    const w = s[b];
    if (!w) return;
    const v = w.href ? Di(S, w.href, w.label) : S;
    v && (w.href ? w.href.startsWith("/") && (v.removeAttribute("target"), v.removeAttribute("rel")) : (v.removeAttribute("href"), v.removeAttribute("target"), v.removeAttribute("rel"), v.setAttribute("role", "text"), v.setAttribute("aria-disabled", "true"), v.classList.add("personal-static-route")), v.classList.toggle("personal-footer-unused", !w.href), w.href || (v.setAttribute("aria-hidden", "true"), v.setAttribute("tabindex", "-1")), We(v, w.label, { chinese: !0 }));
  });
  const a = n.querySelector(".footer-content-payment");
  a && (a.classList.add("personal-footer-status"), We(a.querySelector(".footer-label"), "关于本站", { chinese: !0 }), We(a.querySelector(".footer-content-payment-desc"), "这里记录我的项目实践、设计思考与视觉探索。", { chinese: !0 }));
  const c = n.querySelectorAll(".footer-info-btn");
  We(c[0], "能力方向", { chinese: !0 }), We(c[1], "工作方式", { chinese: !0 });
  const l = n.querySelectorAll(".footer-info-text-inner");
  Pg(n, c, l);
  const d = [["智能座舱", "数字仪表", "视觉方向", "设计系统", "组件规范", "多车型适配", "交互原型", "三维视觉", "用户体验", "AI辅助设计", "设计管理", "量产交付"], ["需求梳理", "信息架构", "视觉提案", "方向对齐", "变量定义", "组件搭建", "原型验证", "多端适配", "研发协同", "质量验收", "上线支持", "持续迭代"]];
  l.forEach((S, b) => {
    S.querySelectorAll(".footer-info-text-item").forEach((w, v) => {
      var B;
      const T = (B = d[b]) == null ? void 0 : B[v];
      T && We(w, T, { chinese: !0 });
    });
  });
  const h = n.querySelectorAll(".footer-main-address > .footer-content-item"), u = h[0];
  if (u) {
    We(u.querySelector(".footer-label"), "专业方向", { chinese: !0 }), We(u.querySelector(".w-richtext"), "资深 HMI 视觉设计师", { chinese: !0 });
    const S = Di(u.querySelector(".footer-link"), "/careers", "查看工作履历");
    S == null || S.removeAttribute("target"), S == null || S.removeAttribute("rel"), We(S, "查看工作履历", { chinese: !0 });
  }
  const p = h[1];
  if (p) {
    We(p.querySelector(".footer-label"), "欢迎交流", { chinese: !0 });
    const S = ["岗位职责", "项目目标", "合作范围", "交付计划"];
    p.querySelectorAll(".footer-main-address-item").forEach((b, w) => {
      const v = b.querySelector(".footer-link"), T = S[w];
      !v || !T || (v.removeAttribute("href"), v.removeAttribute("target"), v.removeAttribute("rel"), v.setAttribute("role", "text"), v.setAttribute("aria-disabled", "true"), v.classList.add("personal-static-route"), v.setAttribute("tabindex", "-1"), We(v, T, { chinese: !0 }));
    });
  }
  const _ = n.querySelectorAll(".footer-main-contact > .footer-content-item"), M = _[0];
  if (M) {
    We(M.querySelector(".footer-label"), "邮箱", { chinese: !0 });
    const S = Di(M.querySelector(".footer-link"), "mailto:www.zhuyan321@qq.com", "发送邮件至 www.zhuyan321@qq.com");
    We(S, "www.zhuyan321@qq.com");
  }
  const m = _[1];
  if (m) {
    We(m.querySelector(".footer-label"), "求职状态", { chinese: !0 });
    const S = m.querySelector(".footer-link");
    S && (["href", "target", "rel", "aria-label", "aria-disabled"].forEach((b) => S.removeAttribute(b)), S.setAttribute("role", "text"), S.setAttribute("tabindex", "-1"), S.classList.add("personal-static-route", "personal-footer-availability"), We(S, "开放资深 HMI 视觉设计机会", { chinese: !0 }), S.querySelectorAll(".txt").forEach((b) => {
      const w = document.createElement("span");
      w.textContent = "开放资深 HMI";
      const v = document.createElement("span");
      v.textContent = "视觉设计机会", b.replaceChildren(w, document.createTextNode(" "), v);
    }));
  }
  const g = _[2];
  g && (We(g.querySelector(".footer-label"), "合作方式", { chinese: !0 }), We(g.querySelector(".footer-content"), "全职机会 / 项目合作 / 设计交流", { chinese: !0 })), pg(n);
  const R = n.querySelector(".footer-thumb img");
  R && (R.alt = "连接海洋与天空叙事的飞机视觉"), n.querySelectorAll(".footer-gb-copyright .footer-copyright-text p, .footer-legal-mb .footer-copyright-text p").forEach((S) => {
    We(S, "© 2026 Zhu Yan. All rights reserved.");
  });
  const C = ["视觉设计", "智能座舱", "设计系统", "原型验证", "AI辅助", "项目交付"];
  n.querySelectorAll(".footer-legal-item").forEach((S, b) => {
    const w = S.querySelector("a");
    w && (w.removeAttribute("href"), w.removeAttribute("target"), w.removeAttribute("rel"), w.setAttribute("role", "text"), w.setAttribute("aria-disabled", "true"), S.classList.add("personal-footer-unused"), S.setAttribute("aria-hidden", "true"), w.setAttribute("tabindex", "-1"), We(w, C[b] || "作品集", { chinese: !0 }));
  }), n.querySelectorAll(".footer-legal-payment").forEach((S) => {
    We(S, "设计实践与项目记录", { chinese: !0 });
  });
  const x = n.querySelector(".footer-legal-mb > .txt:not(.footer-copyright-text)");
  x && We(x, "设计实践与项目记录", { chinese: !0 });
}, Lg = () => {
  const n = document.querySelector(".home-partners-wrap"), e = document.querySelector(".home-ins-wrap"), t = document.querySelector(".home-faq-wrap"), i = document.querySelector(".home-cta-wrap");
  if (!i) return;
  const r = i.querySelector(".cta-title .heading");
  if (r) {
    const l = ["一起把复杂产品", "做得更清晰。"].map((d) => {
      const h = document.createElement("span");
      return h.className = "personal-display-title-line", h.textContent = d, h;
    });
    r.replaceChildren(...l), r.classList.add("personal-font-misans", "personal-downstream-main-title-zh", "personal-home-cta-title-zh"), r.setAttribute("aria-label", "一起把复杂产品做得更清晰。");
  }
  const o = i.querySelector(".cta-desc .txt");
  if (o) {
    const c = ["如果你正在寻找一位能够连接", "视觉方向、系统搭建与量产交付的设计师，", "欢迎通过邮件联系我。"], l = [];
    c.forEach((d, h) => {
      h && l.push(document.createElement("br")), l.push(document.createTextNode(d));
    }), o.replaceChildren(...l), o.classList.add("personal-font-misans", "personal-downstream-card-description-zh", "personal-home-cta-description-zh");
  }
  const s = Di(i.querySelector(".cta-btn-wrap"), "mailto:www.zhuyan321@qq.com", "发送邮件至 www.zhuyan321@qq.com");
  s && We(s, "发送邮件", { chinese: !0 }), Di(i.querySelector(".cta-link"), "mailto:www.zhuyan321@qq.com", "发送邮件至 www.zhuyan321@qq.com"), e && e.replaceWith(i);
  let a = document.querySelector(".personal-home-closing-gradient");
  a || (a = document.createElement("div"), a.className = "personal-home-closing-gradient", a.setAttribute("aria-hidden", "true")), i.before(a), n == null || n.remove(), t == null || t.remove();
}, Tl = () => {
  document.querySelectorAll(['a[href="/community"]', 'a[href^="/community/"]'].join(",")).forEach((n) => {
    (n.closest(".header-link-wrap") || n).remove();
  });
}, Fg = () => {
  if (Tl(), window.__personalCommunityObserver) return;
  const n = new MutationObserver(() => {
    Tl();
  });
  n.observe(document.documentElement, { childList: !0, subtree: !0 }), window.__personalCommunityObserver = n;
}, Wo = (n, e, t) => {
  document.querySelectorAll(`header .header-link[href="${n}"]`).forEach((i) => {
    i.querySelectorAll(".personal-nav-subtitle").forEach((s) => s.remove());
    const r = i.querySelector(".txt");
    if (!r) return;
    We(i, e, { chinese: !0 }), r.classList.add("personal-nav-title");
    const o = document.createElement("div");
    o.className = "personal-nav-subtitle txt", o.dataset.originalText = t, o.textContent = t, i.appendChild(o), i.setAttribute("aria-label", `${e} — ${t}`);
  });
}, Ig = () => {
  document.querySelectorAll(['a[href="/about"]', 'a[href="/services"]', 'a[href="/industries"]', 'a[href="/contact"]', 'a[href^="/about/"]', 'a[href^="/services/"]', 'a[href^="/industries/"]', 'a[href^="/contact/"]', 'a[href^="/articles"]', 'a[href^="/ai-news"]', 'a[href^="/insights/"]', 'a[href="/linkedin"]'].join(",")).forEach((n) => {
    if (n.matches('header .header-link[href="/contact"]')) {
      n.removeAttribute("href"), n.classList.add("personal-hover-only-nav"), n.setAttribute("role", "text"), n.setAttribute("aria-disabled", "true"), n.setAttribute("tabindex", "-1");
      return;
    }
    const e = document.createElement("span");
    for (e.className = `${n.className} personal-static-route`, e.setAttribute("role", "text"), e.setAttribute("aria-disabled", "true"); n.firstChild; )
      e.appendChild(n.firstChild);
    n.replaceWith(e);
  });
}, qo = "I DESIGN COHERENT COCKPITS.", Ir = "Senior HMI visual designer with 9+ years of experience specializing in visual direction, scalable design systems, and production-ready cockpit experiences.", Ng = () => {
  var t, i;
  const n = document.querySelector(".home-hero-title .heading"), e = document.querySelector(".home-hero-desc .txt");
  n && n.getAttribute("aria-label") !== qo && (n.innerHTML = "I DESIGN<br>COHERENT<br>COCKPITS.", n.setAttribute("aria-label", qo), n.dataset.originalText = qo), e && (e.getAttribute("aria-label") !== Ir && (e.textContent = Ir, e.setAttribute("aria-label", Ir), e.dataset.originalText = Ir), e.classList.add("personal-hero-summary")), bc(), (t = document.querySelector(".home-hero-title")) == null || t.classList.remove("personal-review-outline"), (i = document.querySelector(".home-hero-desc")) == null || i.classList.remove("personal-review-outline");
}, Ug = () => {
  const n = document.querySelector('.home-hero-btn[href="/contact"], .home-hero-btn[href="/careers"]');
  n && (n.setAttribute("href", "/careers"), We(n, "工作履历", { chinese: !0 }));
  const e = document.querySelector('.home-hero-btn[href="/services"], .home-hero-btn[href="/insights"]');
  e && (e.setAttribute("href", "/insights"), We(e, "项目经历", { chinese: !0 }));
}, Dc = /* @__PURE__ */ new WeakSet(), Lc = () => {
  gg(), mg(), vg(), xg(), Sg(), Mg(), yg(), Ag(), bg(), Tg(), wg(), Cg(), Rg(), Lg(), Dg(), Fg(), Ng(), Ug(), Eg(['header .header-link[href="/about"]', 'header .header-link[href="/services"]', 'header .header-link[href="/industries"]', 'header .header-dropdown-link[href="/about"]', 'header .header-dropdown-link[href="/services"]', 'header .header-dropdown-link[href="/industries"]'].join(",")), Al('header .header-link[href="/careers"]', 'header .header-link[href="/insights"]'), Al('header .header-dropdown-link[href="/careers"]', 'header .header-dropdown-link[href="/insights"]'), Wo("/careers", "工作履历", "WORK EXPERIENCE"), Wo("/insights", "项目经历", "PROJECT EXPERIENCE"), Wo("/contact", "联系我吧", "CONTACT ME");
  const n = { "/": "首页", "/careers": "工作履历", "/insights": "项目经历", "/contact": "联系我吧" };
  document.querySelectorAll("header .header-dropdown-link").forEach((t) => {
    const i = n[t.getAttribute("href")];
    i && We(t, i, { chinese: !0 });
  }), document.querySelectorAll("header .header-btn").forEach((t) => {
    t.remove();
  }), Ig(), ig();
  const e = document.querySelector(".home-hero-globe");
  e && Dc.add(e);
}, Bg = (n) => {
  const e = document.querySelector(".header"), t = n.querySelector(".personal-career-copy"), i = n.querySelector(".career-title-word:last-child > span");
  if (!e || !t || !i) return () => {
  };
  const r = window.matchMedia("(min-width: 992px)"), o = window.matchMedia("(prefers-reduced-motion: reduce)"), s = t.querySelector(".career-hero-button");
  let a = !1;
  const c = () => {
    const u = a && r.matches && e.classList.contains("on-scroll");
    t.classList.toggle("on-hidden", u), s && (s.tabIndex = u ? -1 : 0, s.setAttribute("aria-hidden", String(u)));
  }, l = (u) => {
    u && (u.target !== i || u.animationName !== "project-title-enter") || (a = !0, i.removeEventListener("animationend", l), c());
  }, d = () => {
    o.matches && l();
  }, h = new MutationObserver(c);
  return h.observe(e, { attributes: !0, attributeFilter: ["class"] }), i.addEventListener("animationend", l), r.addEventListener("change", c), o.addEventListener("change", d), d(), () => {
    h.disconnect(), i.removeEventListener("animationend", l), r.removeEventListener("change", c), o.removeEventListener("change", d), t.classList.remove("on-hidden");
  };
}, Nr = /* @__PURE__ */ new Map(), Fc = () => {
  Nr.forEach(({ root: n, cleanup: e }, t) => {
    t.isConnected || (e(), n.unmount(), Nr.delete(t));
  }), document.querySelectorAll('[data-barba-namespace="career"]').forEach((n) => {
    const e = n.querySelector(".personal-career-fibers");
    if (!e || n.dataset.careerHeroBound) return;
    n.dataset.careerHeroBound = "true";
    const t = () => {
      if (!n.isConnected || Nr.has(n)) return;
      const i = qs.createRoot(e), r = Bg(n), o = rg(n), s = cg(n);
      Nr.set(n, { root: i, cleanup: () => {
        r(), o(), s();
      } }), i.render(dn.jsx(ng, { glowColor: "#2e60ff", layers: 3, twist: 1.2, threads: 72, fiberStyle: "dots", depthOfField: 0.85, hoverEffect: "focus", intro: !0, mouseInteraction: !0, lineColor: "#54b0ff", secondaryColor: "#0051f2", waves: 1.6, spread: 1.4, scale: 1.35, perspective: 0.7, density: 1.05, thickness: 0.9, foldGlow: 1.5, rollSpeed: 0.58, particles: 1.2, sparkle: 0.7, brightness: 1.85 })), n.classList.add("career-hero-ready");
    };
    n.addEventListener("oncePlay", t, { once: !0 }), n.addEventListener("enterPlay", t, { once: !0 });
  });
}, Kr = /* @__PURE__ */ new Map(), Ic = () => {
  const n = window.location.pathname === "/" ? 1 : 0;
  document.documentElement.classList.toggle("personal-page-scrolled", oa().scrollTop > n);
}, Og = (n) => {
  const e = n == null ? void 0 : n.querySelector(".header-inner .header-act");
  if (!e || e.querySelector(".personal-back-to-top")) return;
  const t = document.createElement("button");
  t.type = "button", t.className = "personal-back-to-top personal-font-misans", t.textContent = "返回顶部", t.addEventListener("click", () => {
    var i;
    window.location.hash && window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search), (i = n.querySelector(".header-logo")) == null || i.focus({ preventScroll: !0 }), Yc();
  }), e.append(t);
}, Nc = () => {
  const n = window.location.pathname.replace(/\/+$/, "") || "/", e = n === "/careers" || n.startsWith("/projects/"), t = document.querySelector(".header");
  t == null || t.classList.add("personal-glass-header"), t == null || t.classList.toggle("personal-dark-header", e), Og(t), Ic();
}, zg = () => {
  Kr.forEach((n, e) => {
    e.isConnected || (n.unmount(), Kr.delete(e));
  });
}, Uc = () => {
  hg(), Xc(), document.querySelectorAll(".personal-project-page").forEach((n) => {
    if (n.dataset.heroBound) return;
    n.dataset.heroBound = "true";
    const e = () => {
      n.classList.add("project-hero-ready"), ug(n);
      const t = n.querySelector(".personal-project-light");
      if (!t || Kr.has(n)) return;
      const i = qs.createRoot(t);
      Kr.set(n, i), i.render(dn.jsx(F0, { page: n }));
    };
    n.addEventListener("oncePlay", e, { once: !0 }), n.addEventListener("enterPlay", e, { once: !0 }), n.classList.contains("project-hero-ready") && e();
  });
}, Bc = () => {
  var i;
  document.querySelectorAll(".home-hero-globe #globe").forEach((r) => {
    r.removeAttribute("id"), r.dataset.replacedBy = "light-pillar";
  });
  const n = document.querySelector(".home-hero-globe");
  if (!n || n.querySelector("#personal-light-pillar-root")) return;
  window.__personalLightPillarRoot && window.__personalLightPillarElement && !window.__personalLightPillarElement.isConnected && (window.__personalLightPillarRoot.unmount(), window.__personalLightPillarRoot = null, window.__personalLightPillarElement = null), window.__personalLightPillarRoot && ((i = window.__personalLightPillarElement) != null && i.isConnected) && (window.__retiredLightPillars || (window.__retiredLightPillars = [])).push({ root: window.__personalLightPillarRoot, element: window.__personalLightPillarElement });
  const e = document.createElement("div");
  e.id = "personal-light-pillar-root", e.setAttribute("aria-hidden", "true"), n.append(e);
  const t = qs.createRoot(e);
  t.render(dn.jsx(y0, { topColor: "#0016ff", bottomColor: "#49ddff", intensity: 0.95, rotationSpeed: 0.12, glowAmount: 4e-3, pillarWidth: 2.7, pillarHeight: 0.18, noiseIntensity: 0.5, pillarRotation: 42, interactive: !0, mixBlendMode: "normal", quality: "medium", className: "personal-hero-light-pillar" })), window.__personalLightPillarRoot = t, window.__personalLightPillarElement = e;
}, $r = (n) => Math.min(1, Math.max(0, n)), Wt = (n, e, t) => {
  const i = $r((n - e) / (t - e));
  return i * i * (3 - 2 * i);
}, $t = (n, e, t) => n + (e - n) * t, Vg = 177, Ws = 8, Gg = 6, wl = Ws * Gg, Hg = Array.from({ length: 4 }, (n, e) => `/runtime/media/portfolio-tesla/turn-sheets/${String(e).padStart(2, "0")}.webp?v=taillight-red-v33`), kg = (n) => {
  const e = n.getContext("2d", { alpha: !0 }), t = Hg.map((l) => {
    const d = new Image();
    return d.decoding = "async", d.src = l, d;
  });
  let i = !1, r = -1, o, s;
  Promise.all(t.map((l) => new Promise((d) => {
    const h = () => {
      typeof l.decode == "function" ? l.decode().catch(() => {
      }).finally(d) : d();
    };
    if (l.complete && l.naturalWidth) {
      h();
      return;
    }
    l.addEventListener("load", h, { once: !0 }), l.addEventListener("error", d, { once: !0 });
  }))).then(() => {
    i = t.every((l) => l.complete && l.naturalWidth);
  });
  const a = (l, d, h) => {
    const u = Math.max(1, Math.round(l * h)), p = Math.max(1, Math.round(d * h));
    (n.width !== u || n.height !== p) && (n.width = u, n.height = p), n.style.width = `${l}px`, n.style.height = `${d}px`, e.setTransform(h, 0, 0, h, 0, 0);
  }, c = (l, d, h, u) => {
    const p = Math.floor(l / wl), _ = l % wl, M = _ % Ws * 720, m = Math.floor(_ / Ws) * 432, g = t[p];
    !(g != null && g.complete) || !g.naturalWidth || (e.globalAlpha = d, e.drawImage(g, M, m, 720, 432, 0, 0, h, u));
  };
  return { isReady() {
    return i;
  }, render(l, d) {
    if (!i) return !1;
    const h = d * 0.6, u = $r(l), p = Math.round(u * (Vg - 1)), _ = Math.min(window.devicePixelRatio || 1, 2);
    return p === r && d === o && _ === s || (a(d, h, _), e.clearRect(0, 0, d, h), e.save(), e.globalCompositeOperation = "source-over", e.imageSmoothingEnabled = !0, e.imageSmoothingQuality = "high", e.filter = "none", c(p, 1, d, h), e.restore(), r = p, o = d, s = _), !0;
  } };
};
let Zn, Xo;
function Wg() {
  const n = document.querySelector(".home-why-ship-wave video");
  if (n === Xo || (Zn == null || Zn.disconnect(), Xo = n, !(n != null && n.querySelector("[data-wake-src]")))) return;
  const e = () => {
    Zn == null || Zn.disconnect();
    for (const t of n.querySelectorAll("[data-wake-src]"))
      t.src = t.dataset.wakeSrc, t.removeAttribute("data-wake-src");
    n.load(), n.autoplay && !matchMedia("(prefers-reduced-motion: reduce)").matches && n.play().catch(() => {
    });
  };
  if (!window.IntersectionObserver) return e();
  Zn = new IntersectionObserver((t) => {
    t.some((i) => i.isIntersecting && i.target === Xo) && e();
  }, { rootMargin: "400% 0px" }), Zn.observe(n);
}
const Oc = () => {
  var _, M, m, g, R, C, x, S, b;
  Wg();
  const n = document.querySelector(".home-service-second-screen"), e = n == null ? void 0 : n.querySelector(".home-service-truck"), t = n == null ? void 0 : n.querySelector(".home-service-truck-inner"), i = document.querySelector(".home-service-third-screen"), r = i == null ? void 0 : i.querySelector(".home-service-new-truck-inner.only-car"), o = i == null ? void 0 : i.closest(".home-service");
  if (!n || !e || !t || !i || !r || (M = (_ = window.__personalCarHandoff) == null ? void 0 : _.root) != null && M.isConnected && ((g = (m = window.__personalCarHandoff) == null ? void 0 : m.cameraRoot) != null && g.isConnected) && ((C = (R = window.__personalCarHandoff) == null ? void 0 : R.routeRoot) != null && C.isConnected))
    return;
  (x = window.__personalCarHandoff) != null && x.raf && window.cancelAnimationFrame(window.__personalCarHandoff.raf), (b = (S = window.__personalCarHandoff) == null ? void 0 : S.cameraRoot) == null || b.remove();
  const s = document.createElement("div");
  s.className = "portfolio-car-handoff", s.setAttribute("aria-hidden", "true"), s.innerHTML = `
    <div class="portfolio-car-side-layer">
      <img class="portfolio-car-side-body" src="/runtime/media/portfolio-tesla/side-body.webp?v=taillight-red-v33" alt="" />
      <img class="portfolio-car-wheel portfolio-car-wheel--front" src="/runtime/media/portfolio-tesla/side-wheel-front.webp?v=taillight-red-v33" alt="" />
      <img class="portfolio-car-wheel portfolio-car-wheel--rear" src="/runtime/media/portfolio-tesla/side-wheel-rear.webp?v=taillight-red-v33" alt="" />
    </div>
    <div class="portfolio-loading-ramp">
      <img src="/runtime/media/portfolio-car/loading-ramp-silver.png" alt="" />
    </div>
  `, e.insertBefore(s, t);
  const a = document.createElement("div");
  a.className = "portfolio-car-camera-overlay", a.setAttribute("aria-hidden", "true"), a.innerHTML = `
    <canvas class="portfolio-car-camera-sequence"></canvas>
  `, document.body.append(a);
  const c = a.querySelector(".portfolio-car-camera-sequence");
  let l;
  const d = document.createElement("div");
  d.className = "portfolio-route-car", d.setAttribute("aria-hidden", "true"), d.innerHTML = `
    <div class="portfolio-route-car-entry-layer">
      <div class="portfolio-car-headlight-fx portfolio-car-headlight-fx--route">
        <span class="portfolio-car-headlight-beam portfolio-car-headlight-beam--upper"></span>
        <span class="portfolio-car-headlight-beam portfolio-car-headlight-beam--lower"></span>
        <span class="portfolio-car-headlight-source portfolio-car-headlight-source--upper"></span>
        <span class="portfolio-car-headlight-source portfolio-car-headlight-source--lower"></span>
      </div>
      <img class="portfolio-route-car-body" src="/runtime/media/portfolio-tesla/top-frame.webp?v=taillight-red-v33" alt="" />
    </div>
  `, r.append(d), n.classList.add("portfolio-car-scene"), i.classList.add("portfolio-car-route-scene");
  const h = { root: s, cameraRoot: a, routeRoot: d, cameraSequence: l, raf: null, visualProgress: null, lastFrameTime: null }, u = (w, v) => {
    s.style.setProperty(w, v), a.style.setProperty(w, v);
  }, p = (w) => {
    if (!s.isConnected || !d.isConnected) {
      a.remove(), window.__personalCarHandoff = null;
      return;
    }
    const v = window.innerWidth, T = window.innerHeight;
    if (v <= 767) {
      h.raf = window.requestAnimationFrame(p), h.lastFrameTime = null;
      return;
    }
    const B = n.getBoundingClientRect();
    !l && window.scrollY > 24 && B.top < T * 6 && B.bottom > -T * 2 && (h.cameraSequence = l = kg(c));
    const I = B.top + window.scrollY, F = Math.max(1, n.offsetHeight - T), q = $r((window.scrollY - I) / F);
    if (h.visualProgress === null || h.lastFrameTime === null)
      h.visualProgress = q;
    else {
      const At = Math.min(0.05, Math.max(0, (w - h.lastFrameTime) / 1e3)), Oe = q > 0.87 && q < 0.97 ? 8.5 : 13.5, Ut = 1 - Math.exp(-At * Oe);
      h.visualProgress = $t(h.visualProgress, q, Ut), Math.abs(q - h.visualProgress) < 2e-5 && (h.visualProgress = q);
    }
    h.lastFrameTime = w;
    const Y = $r(h.visualProgress), O = Wt(Y, 0.775, 0.798), W = Wt(Y, 0.786, 0.822), k = Wt(Y, 0.82, 0.864), D = Wt(Y, 0.858, 0.906), ne = Wt(Y, 0.842, 0.878), ie = Wt(Y, 0.886, 0.958), ae = Wt(Y, 0.952, 0.966), se = t.getBoundingClientRect(), ze = r.getBoundingClientRect(), Ie = Math.min(v * 0.215, Math.max(v * 0.15, se.width * 0.42)), Ne = Ie * (380 / 1255), Z = se.left + se.width * 0.125, ce = Z + Math.max(12, se.width * 0.012), j = se.top + se.height * 0.93, ye = se.top + se.height * 0.735, me = Z + Ie * 0.02, P = Math.max(12, Z - Ie * 1.18), et = Math.min(v * 0.46, Z + Ie * 1.24), Ve = $t(me, P, k), Xe = $t(Ve, et, D), ke = Math.max(Ie * 1.58, se.width * 0.29), qe = Math.max(1, j - ye), it = -Math.min(12, Math.max(4, Math.asin(Math.min(0.98, qe / ke)) * (180 / Math.PI))), ht = Xe + Ie * 0.5, ft = Math.max(0, Math.min(ke, ce - ht)), ct = Math.min(j, ye + ft * Math.tan(Math.abs(it) * (Math.PI / 180))), Qe = ke * (97 / 1534) * 0.335, L = 0.968, dt = Math.abs(it) * (Math.PI / 180), Ze = 0.5 + (L - 0.5) * Math.cos(dt), f = ct - Qe - Ne * Ze - 0, A = Wt(D, 0.14, 0.72), N = Math.max(2, Ne * 0.018), V = $t(f, j - Ne * L - N, A), ee = ze.left + ze.width * 0.5, re = ze.top + ze.height * 0.5, H = d.getBoundingClientRect(), J = (o == null ? void 0 : o.getBoundingClientRect().bottom) ?? T, le = Math.max(1, H.height), ve = Math.max(0, Math.min(1, (H.bottom - J) / le)), he = Wt(ve, 0, 1), fe = Wt(ve, 0.16, 0.96), Ee = $t(0, 34, he), Re = $t(1, 0.44, he), Ue = $t(1, 0.74, he), U = $t(0, 0.8, he), ue = Xe + Ie * 0.5, te = V + Ne * 0.52, de = Wt(Y, 0.902, 0.95), ge = $t(ue, ee, de), oe = $t(te, re, de), we = Ie * 0.92, Ae = ze.width * 0.46 * 0.96 * 0.92, pt = Wt(Y, 0.942, 0.952), pe = $t(we, Ae, pt) / 0.92, xe = Math.max(1, Ie * 0.1689), De = (P - me) * k, rt = (et - P) * D, He = (ee - (et + Ie * 0.5)) * de, Ye = (De + rt + He) / (Math.PI * xe) * 360, gt = 1 - A, St = it * gt, Fe = O * (1 - ae);
    u("--portfolio-scene-opacity", String(O));
    const Mt = Wt(ie, 0, 0.045) * (l != null && l.isReady() ? 1 : 0);
    u("--portfolio-side-opacity", String(Fe * (1 - Mt))), u("--portfolio-sequence-opacity", String(Fe * Mt)), u("--portfolio-ramp-opacity", String(O * (1 - ne))), u("--portfolio-ramp-open", String(W)), u("--portfolio-car-x", `${Xe}px`), u("--portfolio-car-y", `${V}px`), u("--portfolio-car-width", `${Ie}px`), u("--portfolio-car-bob", `${Math.sin(D * Math.PI * 3) * 1.25 * (1 - ie)}px`), u("--portfolio-car-ramp-tilt", `${St}deg`), u("--portfolio-wheel-turn", `${-Ye}deg`), u("--portfolio-side-blur", "0px"), u("--portfolio-transition-blur", "0px"), u("--portfolio-oblique-blur", "0px"), u("--portfolio-low-oblique-blur", "0px"), u("--portfolio-high-oblique-blur", "0px"), u("--portfolio-near-top-blur", "0px"), u("--portfolio-transition-x", `${ge}px`), u("--portfolio-transition-y", `${oe}px`), u("--portfolio-transition-width", `${pe}px`), l == null || l.render(ie, pe, -Ye), u("--portfolio-ramp-hinge-x", `${ce}px`), u("--portfolio-ramp-hinge-y", `${ye}px`), u("--portfolio-ramp-width", `${ke}px`), u("--portfolio-ramp-angle", `${$t(90, it, W)}deg`), u("--portfolio-ramp-extension", String($t(0.34, 1, W))), n.style.setProperty("--portfolio-source-truck-opacity", String(1 - ne)), n.classList.toggle("portfolio-truck-fading", ne > 1e-3), i.style.setProperty("--portfolio-route-car-entry-opacity", String(1 - fe)), i.style.setProperty("--portfolio-route-car-entry-advance", `${Ee}%`), i.style.setProperty("--portfolio-route-car-entry-scale-x", String(Re)), i.style.setProperty("--portfolio-route-car-entry-scale-y", String(Ue)), i.style.setProperty("--portfolio-route-car-entry-blur", `${U}px`), i.style.setProperty("--portfolio-route-car-opacity", String(ae));
    const Nt = Wt(ae, 0.08, 0.72);
    i.style.setProperty("--portfolio-route-headlight-power", String(Nt)), h.raf = window.requestAnimationFrame(p);
  };
  h.raf = window.requestAnimationFrame(p), window.__personalCarHandoff = h;
}, qg = () => {
  const n = document.querySelector(".home-hero-globe");
  return !!(n && !Dc.has(n));
}, Xg = () => {
  window.__retiredLightPillars = (window.__retiredLightPillars || []).filter(({ root: n, element: e }) => e.isConnected ? !0 : (n.unmount(), !1)), !(!window.__personalLightPillarRoot || !window.__personalLightPillarElement || window.__personalLightPillarElement.isConnected) && (window.__personalLightPillarRoot.unmount(), window.__personalLightPillarRoot = null, window.__personalLightPillarElement = null);
}, Yg = () => {
  const n = document.querySelector("footer.footer"), e = document.querySelector("#source-image-footer"), t = n == null ? void 0 : n.querySelector(".footer-main-map"), i = t == null ? void 0 : t.querySelector(".contact-hero-map-img img:not(.personal-footer-map-density-layer)"), r = document.querySelector('header .header-link[href="/careers"]'), o = document.querySelector('header .header-link[href="/insights"]'), s = document.querySelector(['a[href="/about"]', 'a[href="/services"]', 'a[href="/industries"]', 'a[href^="/articles"]', 'a[href^="/ai-news"]', 'a[href^="/insights/"]'].join(","));
  return !!([...document.querySelectorAll(".header-logo, .loader-logo-ic")].some((c) => !c.querySelector(":scope > .personal-brand-wordmark")) || e && e.getAttribute("src") !== Cc || n && !n.classList.contains("personal-portfolio-footer") || t && t.dataset.mapRegion !== "china" || i && i.getAttribute("src") !== Rc || r && !r.querySelector(".personal-nav-subtitle") || o && !o.querySelector(".personal-nav-subtitle") || s);
};
let Yo = null;
const Kg = () => {
  bc(), Nc(), Uc(), Fc(), wc(), Xg(), zg();
  const n = qg();
  (Yg() || n) && (Pc(), Lc()), Bc(), document.querySelector(".home-hero-globe") && Oc();
}, Ko = () => {
  Yo === null && (Yo = window.requestAnimationFrame(() => {
    Yo = null, Kg();
  }));
}, $g = () => {
  if (window.__personalRouteObserver) return;
  const n = new MutationObserver(Ko);
  n.observe(document.documentElement, { childList: !0, subtree: !0 }), window.addEventListener("pageshow", Ko), window.addEventListener("popstate", Ko), window.__personalRouteObserver = n;
}, Zg = (n) => {
  var i, r;
  if (n.defaultPrevented || n.button !== 0 || n.altKey || n.ctrlKey || n.metaKey || n.shiftKey) return;
  const e = (r = (i = n.target).closest) == null ? void 0 : r.call(i, 'a[href="#page-bottom"]'), t = e && document.getElementById("page-bottom");
  t && (n.preventDefault(), n.stopPropagation(), window.location.hash !== e.hash && window.history.pushState(window.history.state, "", e.hash), Fn.lenis ? (Fn.lenis.resize(), Fn.scrollTo("bottom", { immediate: !0, force: !0 })) : t.scrollIntoView({ behavior: "instant", block: "end" }), t.focus({ preventScroll: !0 }));
}, Cl = () => {
  Nc(), document.addEventListener("scroll", Ic, { capture: !0, passive: !0 }), document.addEventListener("click", Zg, !0), Uc(), Fc(), wc(), Pc(), Lc(), Bc(), Oc(), $g();
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Cl, { once: !0 }) : Cl();

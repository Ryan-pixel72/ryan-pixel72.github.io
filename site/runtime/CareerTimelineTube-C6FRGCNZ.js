import { c as ga, g as pl } from "./career-curve-BU26AP7s.js";
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
const Ys = "185", ml = 0, _a = 1, gl = 2, tr = 1, _l = 2, xi = 3, mn = 0, Rt = 1, un = 2, dn = 0, zn = 1, ns = 2, va = 3, Ma = 4, vl = 5, Nn = 100, Ml = 101, Sl = 102, xl = 103, El = 104, yl = 200, Tl = 201, Al = 202, bl = 203, is = 204, rs = 205, Rl = 206, wl = 207, Cl = 208, Pl = 209, Ll = 210, Ul = 211, Dl = 212, Il = 213, Nl = 214, ss = 0, as = 1, os = 2, li = 3, ls = 4, cs = 5, hs = 6, us = 7, _o = 0, Fl = 1, Ol = 2, Qt = 0, vo = 1, Mo = 2, So = 3, xo = 4, Eo = 5, yo = 6, To = 7, Ao = 300, Vn = 301, ci = 302, Sr = 303, xr = 304, dr = 306, fs = 1e3, fn = 1001, ds = 1002, vt = 1003, Bl = 1004, Ui = 1005, Et = 1006, Er = 1007, On = 1008, Nt = 1009, bo = 1010, Ro = 1011, Ai = 1012, Ks = 1013, tn = 1014, Jt = 1015, gn = 1016, Zs = 1017, Js = 1018, bi = 1020, wo = 35902, Co = 35899, Po = 1021, Lo = 1022, Ht = 1023, _n = 1026, Bn = 1027, Uo = 1028, $s = 1029, Gn = 1030, Qs = 1031, js = 1033, nr = 33776, ir = 33777, rr = 33778, sr = 33779, ps = 35840, ms = 35841, gs = 35842, _s = 35843, vs = 36196, Ms = 37492, Ss = 37496, xs = 37488, Es = 37489, or = 37490, ys = 37491, Ts = 37808, As = 37809, bs = 37810, Rs = 37811, ws = 37812, Cs = 37813, Ps = 37814, Ls = 37815, Us = 37816, Ds = 37817, Is = 37818, Ns = 37819, Fs = 37820, Os = 37821, Bs = 36492, zs = 36494, Vs = 36495, Gs = 36283, Hs = 36284, lr = 36285, ks = 36286, zl = 3200, Sa = 0, Vl = 1, Rn = "", Lt = "srgb", cr = "srgb-linear", hr = "linear", Ye = "srgb", qn = 7680, xa = 519, Gl = 512, Hl = 513, kl = 514, ea = 515, Wl = 516, Xl = 517, ta = 518, ql = 519, Ea = 35044, ya = "300 es", $t = 2e3, ur = 2001;
function Yl(i) {
  for (let e = i.length - 1; e >= 0; --e)
    if (i[e] >= 65535) return !0;
  return !1;
}
function fr(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function Kl() {
  const i = fr("canvas");
  return i.style.display = "block", i;
}
const Ta = {};
function Aa(...i) {
  const e = "THREE." + i.shift();
  console.log(e, ...i);
}
function Do(i) {
  const e = i[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    const t = i[1];
    t && t.isStackTrace ? i[0] += " " + t.getLocation() : i[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return i;
}
function Re(...i) {
  i = Do(i);
  const e = "THREE." + i.shift();
  {
    const t = i[0];
    t && t.isStackTrace ? console.warn(t.getError(e)) : console.warn(e, ...i);
  }
}
function Ge(...i) {
  i = Do(i);
  const e = "THREE." + i.shift();
  {
    const t = i[0];
    t && t.isStackTrace ? console.error(t.getError(e)) : console.error(e, ...i);
  }
}
function ai(...i) {
  const e = i.join(" ");
  e in Ta || (Ta[e] = !0, Re(...i));
}
function Zl(i, e, t) {
  return new Promise(function(n, r) {
    function s() {
      switch (i.clientWaitSync(e, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          r();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(s, t);
          break;
        default:
          n();
      }
    }
    setTimeout(s, t);
  });
}
const Jl = { [ss]: as, [os]: hs, [ls]: us, [li]: cs, [as]: ss, [hs]: os, [us]: ls, [cs]: li };
class kn {
  addEventListener(e, t) {
    this._listeners === void 0 && (this._listeners = {});
    const n = this._listeners;
    n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
  }
  hasEventListener(e, t) {
    const n = this._listeners;
    return n === void 0 ? !1 : n[e] !== void 0 && n[e].indexOf(t) !== -1;
  }
  removeEventListener(e, t) {
    const n = this._listeners;
    if (n === void 0) return;
    const r = n[e];
    if (r !== void 0) {
      const s = r.indexOf(t);
      s !== -1 && r.splice(s, 1);
    }
  }
  dispatchEvent(e) {
    const t = this._listeners;
    if (t === void 0) return;
    const n = t[e.type];
    if (n !== void 0) {
      e.target = this;
      const r = n.slice(0);
      for (let s = 0, a = r.length; s < a; s++)
        r[s].call(this, e);
      e.target = null;
    }
  }
}
const St = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], yr = Math.PI / 180, Ws = 180 / Math.PI;
function Ri() {
  const i = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (St[i & 255] + St[i >> 8 & 255] + St[i >> 16 & 255] + St[i >> 24 & 255] + "-" + St[e & 255] + St[e >> 8 & 255] + "-" + St[e >> 16 & 15 | 64] + St[e >> 24 & 255] + "-" + St[t & 63 | 128] + St[t >> 8 & 255] + "-" + St[t >> 16 & 255] + St[t >> 24 & 255] + St[n & 255] + St[n >> 8 & 255] + St[n >> 16 & 255] + St[n >> 24 & 255]).toLowerCase();
}
function Fe(i, e, t) {
  return Math.max(e, Math.min(t, i));
}
function $l(i, e) {
  return (i % e + e) % e;
}
function Tr(i, e, t) {
  return (1 - t) * i + t * e;
}
function pi(i, e) {
  switch (e.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return i / 4294967295;
    case Uint16Array:
      return i / 65535;
    case Uint8Array:
      return i / 255;
    case Int32Array:
      return Math.max(i / 2147483647, -1);
    case Int16Array:
      return Math.max(i / 32767, -1);
    case Int8Array:
      return Math.max(i / 127, -1);
    default:
      throw new Error("THREE.MathUtils: Invalid component type.");
  }
}
function bt(i, e) {
  switch (e.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return Math.round(i * 4294967295);
    case Uint16Array:
      return Math.round(i * 65535);
    case Uint8Array:
      return Math.round(i * 255);
    case Int32Array:
      return Math.round(i * 2147483647);
    case Int16Array:
      return Math.round(i * 32767);
    case Int8Array:
      return Math.round(i * 127);
    default:
      throw new Error("THREE.MathUtils: Invalid component type.");
  }
}
const Io = class {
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
    const t = this.x, n = this.y, r = e.elements;
    return this.x = r[0] * t + r[3] * n + r[6], this.y = r[1] * t + r[4] * n + r[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, t) {
    return this.x = Fe(this.x, e.x, t.x), this.y = Fe(this.y, e.y, t.y), this;
  }
  clampScalar(e, t) {
    return this.x = Fe(this.x, e, t), this.y = Fe(this.y, e, t), this;
  }
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Fe(n, e, t));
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
    const n = this.dot(e) / t;
    return Math.acos(Fe(n, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x, n = this.y - e.y;
    return t * t + n * n;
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
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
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
    const n = Math.cos(t), r = Math.sin(t), s = this.x - e.x, a = this.y - e.y;
    return this.x = s * n - a * r + e.x, this.y = s * r + a * n + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
};
Io.prototype.isVector2 = !0;
let we = Io;
class fi {
  constructor(e = 0, t = 0, n = 0, r = 1) {
    this.isQuaternion = !0, this._x = e, this._y = t, this._z = n, this._w = r;
  }
  static slerpFlat(e, t, n, r, s, a, o) {
    let c = n[r + 0], l = n[r + 1], u = n[r + 2], m = n[r + 3], h = s[a + 0], p = s[a + 1], v = s[a + 2], E = s[a + 3];
    if (m !== E || c !== h || l !== p || u !== v) {
      let g = c * h + l * p + u * v + m * E;
      g < 0 && (h = -h, p = -p, v = -v, E = -E, g = -g);
      let f = 1 - o;
      if (g < 0.9995) {
        const R = Math.acos(g), b = Math.sin(R);
        f = Math.sin(f * R) / b, o = Math.sin(o * R) / b, c = c * f + h * o, l = l * f + p * o, u = u * f + v * o, m = m * f + E * o;
      } else {
        c = c * f + h * o, l = l * f + p * o, u = u * f + v * o, m = m * f + E * o;
        const R = 1 / Math.sqrt(c * c + l * l + u * u + m * m);
        c *= R, l *= R, u *= R, m *= R;
      }
    }
    e[t] = c, e[t + 1] = l, e[t + 2] = u, e[t + 3] = m;
  }
  static multiplyQuaternionsFlat(e, t, n, r, s, a) {
    const o = n[r], c = n[r + 1], l = n[r + 2], u = n[r + 3], m = s[a], h = s[a + 1], p = s[a + 2], v = s[a + 3];
    return e[t] = o * v + u * m + c * p - l * h, e[t + 1] = c * v + u * h + l * m - o * p, e[t + 2] = l * v + u * p + o * h - c * m, e[t + 3] = u * v - o * m - c * h - l * p, e;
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
  set(e, t, n, r) {
    return this._x = e, this._y = t, this._z = n, this._w = r, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, t = !0) {
    const n = e._x, r = e._y, s = e._z, a = e._order, o = Math.cos, c = Math.sin, l = o(n / 2), u = o(r / 2), m = o(s / 2), h = c(n / 2), p = c(r / 2), v = c(s / 2);
    switch (a) {
      case "XYZ":
        this._x = h * u * m + l * p * v, this._y = l * p * m - h * u * v, this._z = l * u * v + h * p * m, this._w = l * u * m - h * p * v;
        break;
      case "YXZ":
        this._x = h * u * m + l * p * v, this._y = l * p * m - h * u * v, this._z = l * u * v - h * p * m, this._w = l * u * m + h * p * v;
        break;
      case "ZXY":
        this._x = h * u * m - l * p * v, this._y = l * p * m + h * u * v, this._z = l * u * v + h * p * m, this._w = l * u * m - h * p * v;
        break;
      case "ZYX":
        this._x = h * u * m - l * p * v, this._y = l * p * m + h * u * v, this._z = l * u * v - h * p * m, this._w = l * u * m + h * p * v;
        break;
      case "YZX":
        this._x = h * u * m + l * p * v, this._y = l * p * m + h * u * v, this._z = l * u * v - h * p * m, this._w = l * u * m - h * p * v;
        break;
      case "XZY":
        this._x = h * u * m - l * p * v, this._y = l * p * m - h * u * v, this._z = l * u * v + h * p * m, this._w = l * u * m + h * p * v;
        break;
      default:
        Re("Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return t === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, t) {
    const n = t / 2, r = Math.sin(n);
    return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    const t = e.elements, n = t[0], r = t[4], s = t[8], a = t[1], o = t[5], c = t[9], l = t[2], u = t[6], m = t[10], h = n + o + m;
    if (h > 0) {
      const p = 0.5 / Math.sqrt(h + 1);
      this._w = 0.25 / p, this._x = (u - c) * p, this._y = (s - l) * p, this._z = (a - r) * p;
    } else if (n > o && n > m) {
      const p = 2 * Math.sqrt(1 + n - o - m);
      this._w = (u - c) / p, this._x = 0.25 * p, this._y = (r + a) / p, this._z = (s + l) / p;
    } else if (o > m) {
      const p = 2 * Math.sqrt(1 + o - n - m);
      this._w = (s - l) / p, this._x = (r + a) / p, this._y = 0.25 * p, this._z = (c + u) / p;
    } else {
      const p = 2 * Math.sqrt(1 + m - n - o);
      this._w = (a - r) / p, this._x = (s + l) / p, this._y = (c + u) / p, this._z = 0.25 * p;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e, t) {
    let n = e.dot(t) + 1;
    return n < 1e-8 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(Fe(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    const n = this.angleTo(e);
    if (n === 0) return this;
    const r = Math.min(1, t / n);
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
    const n = e._x, r = e._y, s = e._z, a = e._w, o = t._x, c = t._y, l = t._z, u = t._w;
    return this._x = n * u + a * o + r * l - s * c, this._y = r * u + a * c + s * o - n * l, this._z = s * u + a * l + n * c - r * o, this._w = a * u - n * o - r * c - s * l, this._onChangeCallback(), this;
  }
  slerp(e, t) {
    let n = e._x, r = e._y, s = e._z, a = e._w, o = this.dot(e);
    o < 0 && (n = -n, r = -r, s = -s, a = -a, o = -o);
    let c = 1 - t;
    if (o < 0.9995) {
      const l = Math.acos(o), u = Math.sin(l);
      c = Math.sin(c * l) / u, t = Math.sin(t * l) / u, this._x = this._x * c + n * t, this._y = this._y * c + r * t, this._z = this._z * c + s * t, this._w = this._w * c + a * t, this._onChangeCallback();
    } else
      this._x = this._x * c + n * t, this._y = this._y * c + r * t, this._z = this._z * c + s * t, this._w = this._w * c + a * t, this.normalize();
    return this;
  }
  slerpQuaternions(e, t, n) {
    return this.copy(e).slerp(t, n);
  }
  random() {
    const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), r = Math.sqrt(1 - n), s = Math.sqrt(n);
    return this.set(r * Math.sin(e), r * Math.cos(e), s * Math.sin(t), s * Math.cos(t));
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
const No = class {
  constructor(e = 0, t = 0, n = 0) {
    this.x = e, this.y = t, this.z = n;
  }
  set(e, t, n) {
    return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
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
    return this.applyQuaternion(ba.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(ba.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements;
    return this.x = s[0] * t + s[3] * n + s[6] * r, this.y = s[1] * t + s[4] * n + s[7] * r, this.z = s[2] * t + s[5] * n + s[8] * r, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements, a = 1 / (s[3] * t + s[7] * n + s[11] * r + s[15]);
    return this.x = (s[0] * t + s[4] * n + s[8] * r + s[12]) * a, this.y = (s[1] * t + s[5] * n + s[9] * r + s[13]) * a, this.z = (s[2] * t + s[6] * n + s[10] * r + s[14]) * a, this;
  }
  applyQuaternion(e) {
    const t = this.x, n = this.y, r = this.z, s = e.x, a = e.y, o = e.z, c = e.w, l = 2 * (a * r - o * n), u = 2 * (o * t - s * r), m = 2 * (s * n - a * t);
    return this.x = t + c * l + a * m - o * u, this.y = n + c * u + o * l - s * m, this.z = r + c * m + s * u - a * l, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements;
    return this.x = s[0] * t + s[4] * n + s[8] * r, this.y = s[1] * t + s[5] * n + s[9] * r, this.z = s[2] * t + s[6] * n + s[10] * r, this.normalize();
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
    return this.x = Fe(this.x, e.x, t.x), this.y = Fe(this.y, e.y, t.y), this.z = Fe(this.z, e.z, t.z), this;
  }
  clampScalar(e, t) {
    return this.x = Fe(this.x, e, t), this.y = Fe(this.y, e, t), this.z = Fe(this.z, e, t), this;
  }
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Fe(n, e, t));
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
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
  }
  cross(e) {
    return this.crossVectors(this, e);
  }
  crossVectors(e, t) {
    const n = e.x, r = e.y, s = e.z, a = t.x, o = t.y, c = t.z;
    return this.x = r * c - s * o, this.y = s * a - n * c, this.z = n * o - r * a, this;
  }
  projectOnVector(e) {
    const t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    const n = e.dot(this) / t;
    return this.copy(e).multiplyScalar(n);
  }
  projectOnPlane(e) {
    return Ar.copy(this).projectOnVector(e), this.sub(Ar);
  }
  reflect(e) {
    return this.sub(Ar.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const n = this.dot(e) / t;
    return Math.acos(Fe(n, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x, n = this.y - e.y, r = this.z - e.z;
    return t * t + n * n + r * r;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, n) {
    const r = Math.sin(t) * e;
    return this.x = r * Math.sin(n), this.y = Math.cos(t) * e, this.z = r * Math.cos(n), this;
  }
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  setFromCylindricalCoords(e, t, n) {
    return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
  }
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this;
  }
  setFromMatrixScale(e) {
    const t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), r = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = n, this.z = r, this;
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
    const e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, n = Math.sqrt(1 - t * t);
    return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
};
No.prototype.isVector3 = !0;
let D = No;
const Ar = new D(), ba = new fi(), Fo = class {
  constructor(e, t, n, r, s, a, o, c, l) {
    this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, r, s, a, o, c, l);
  }
  set(e, t, n, r, s, a, o, c, l) {
    const u = this.elements;
    return u[0] = e, u[1] = r, u[2] = o, u[3] = t, u[4] = s, u[5] = c, u[6] = n, u[7] = a, u[8] = l, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(e) {
    const t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
  }
  extractBasis(e, t, n) {
    return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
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
    const n = e.elements, r = t.elements, s = this.elements, a = n[0], o = n[3], c = n[6], l = n[1], u = n[4], m = n[7], h = n[2], p = n[5], v = n[8], E = r[0], g = r[3], f = r[6], R = r[1], b = r[4], S = r[7], A = r[2], T = r[5], w = r[8];
    return s[0] = a * E + o * R + c * A, s[3] = a * g + o * b + c * T, s[6] = a * f + o * S + c * w, s[1] = l * E + u * R + m * A, s[4] = l * g + u * b + m * T, s[7] = l * f + u * S + m * w, s[2] = h * E + p * R + v * A, s[5] = h * g + p * b + v * T, s[8] = h * f + p * S + v * w, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], a = e[4], o = e[5], c = e[6], l = e[7], u = e[8];
    return t * a * u - t * o * l - n * s * u + n * o * c + r * s * l - r * a * c;
  }
  invert() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], a = e[4], o = e[5], c = e[6], l = e[7], u = e[8], m = u * a - o * l, h = o * c - u * s, p = l * s - a * c, v = t * m + n * h + r * p;
    if (v === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const E = 1 / v;
    return e[0] = m * E, e[1] = (r * l - u * n) * E, e[2] = (o * n - r * a) * E, e[3] = h * E, e[4] = (u * t - r * c) * E, e[5] = (r * s - o * t) * E, e[6] = p * E, e[7] = (n * c - l * t) * E, e[8] = (a * t - n * s) * E, this;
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
  setUvTransform(e, t, n, r, s, a, o) {
    const c = Math.cos(s), l = Math.sin(s);
    return this.set(n * c, n * l, -n * (c * a + l * o) + a + e, -r * l, r * c, -r * (-l * a + c * o) + o + t, 0, 0, 1), this;
  }
  scale(e, t) {
    return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(br.makeScale(e, t)), this;
  }
  rotate(e) {
    return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(br.makeRotation(-e)), this;
  }
  translate(e, t) {
    return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(br.makeTranslation(e, t)), this;
  }
  makeTranslation(e, t) {
    return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
  }
  makeRotation(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(t, -n, 0, n, t, 0, 0, 0, 1), this;
  }
  makeScale(e, t) {
    return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
  }
  equals(e) {
    const t = this.elements, n = e.elements;
    for (let r = 0; r < 9; r++)
      if (t[r] !== n[r]) return !1;
    return !0;
  }
  fromArray(e, t = 0) {
    for (let n = 0; n < 9; n++)
      this.elements[n] = e[n + t];
    return this;
  }
  toArray(e = [], t = 0) {
    const n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
};
Fo.prototype.isMatrix3 = !0;
let De = Fo;
const br = new De(), Ra = new De().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), wa = new De().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function Ql() {
  const i = { enabled: !0, workingColorSpace: cr, spaces: {}, convert: function(r, s, a) {
    return this.enabled === !1 || s === a || !s || !a || (this.spaces[s].transfer === Ye && (r.r = pn(r.r), r.g = pn(r.g), r.b = pn(r.b)), this.spaces[s].primaries !== this.spaces[a].primaries && (r.applyMatrix3(this.spaces[s].toXYZ), r.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === Ye && (r.r = oi(r.r), r.g = oi(r.g), r.b = oi(r.b))), r;
  }, workingToColorSpace: function(r, s) {
    return this.convert(r, this.workingColorSpace, s);
  }, colorSpaceToWorking: function(r, s) {
    return this.convert(r, s, this.workingColorSpace);
  }, getPrimaries: function(r) {
    return this.spaces[r].primaries;
  }, getTransfer: function(r) {
    return r === Rn ? hr : this.spaces[r].transfer;
  }, getToneMappingMode: function(r) {
    return this.spaces[r].outputColorSpaceConfig.toneMappingMode || "standard";
  }, getLuminanceCoefficients: function(r, s = this.workingColorSpace) {
    return r.fromArray(this.spaces[s].luminanceCoefficients);
  }, define: function(r) {
    Object.assign(this.spaces, r);
  }, _getMatrix: function(r, s, a) {
    return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ);
  }, _getDrawingBufferColorSpace: function(r) {
    return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(r = this.workingColorSpace) {
    return this.spaces[r].workingColorSpaceConfig.unpackColorSpace;
  }, fromWorkingColorSpace: function(r, s) {
    return ai("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), i.workingToColorSpace(r, s);
  }, toWorkingColorSpace: function(r, s) {
    return ai("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), i.colorSpaceToWorking(r, s);
  } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return i.define({ [cr]: { primaries: e, whitePoint: n, transfer: hr, toXYZ: Ra, fromXYZ: wa, luminanceCoefficients: t, workingColorSpaceConfig: { unpackColorSpace: Lt }, outputColorSpaceConfig: { drawingBufferColorSpace: Lt } }, [Lt]: { primaries: e, whitePoint: n, transfer: Ye, toXYZ: Ra, fromXYZ: wa, luminanceCoefficients: t, outputColorSpaceConfig: { drawingBufferColorSpace: Lt } } }), i;
}
const Be = Ql();
function pn(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function oi(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
let Yn;
class jl {
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u")
      return e.src;
    let n;
    if (e instanceof HTMLCanvasElement)
      n = e;
    else {
      Yn === void 0 && (Yn = fr("canvas")), Yn.width = e.width, Yn.height = e.height;
      const r = Yn.getContext("2d");
      e instanceof ImageData ? r.putImageData(e, 0, 0) : r.drawImage(e, 0, 0, e.width, e.height), n = Yn;
    }
    return n.toDataURL(t);
  }
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
      const t = fr("canvas");
      t.width = e.width, t.height = e.height;
      const n = t.getContext("2d");
      n.drawImage(e, 0, 0, e.width, e.height);
      const r = n.getImageData(0, 0, e.width, e.height), s = r.data;
      for (let a = 0; a < s.length; a++)
        s[a] = pn(s[a] / 255) * 255;
      return n.putImageData(r, 0, 0), t;
    } else if (e.data) {
      const t = e.data.slice(0);
      for (let n = 0; n < t.length; n++)
        t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[n] = Math.floor(pn(t[n] / 255) * 255) : t[n] = pn(t[n]);
      return { data: t, width: e.width, height: e.height };
    } else
      return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}
let ec = 0;
class na {
  constructor(e = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: ec++ }), this.uuid = Ri(), this.data = e, this.dataReady = !0, this.version = 0;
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
    const n = { uuid: this.uuid, url: "" }, r = this.data;
    if (r !== null) {
      let s;
      if (Array.isArray(r)) {
        s = [];
        for (let a = 0, o = r.length; a < o; a++)
          r[a].isDataTexture ? s.push(Rr(r[a].image)) : s.push(Rr(r[a]));
      } else
        s = Rr(r);
      n.url = s;
    }
    return t || (e.images[this.uuid] = n), n;
  }
}
function Rr(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? jl.getDataURL(i) : i.data ? { data: Array.from(i.data), width: i.width, height: i.height, type: i.data.constructor.name } : (Re("Texture: Unable to serialize Texture."), {});
}
let tc = 0;
const wr = new D();
class Tt extends kn {
  constructor(e = Tt.DEFAULT_IMAGE, t = Tt.DEFAULT_MAPPING, n = fn, r = fn, s = Et, a = On, o = Ht, c = Nt, l = Tt.DEFAULT_ANISOTROPY, u = Rn) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: tc++ }), this.uuid = Ri(), this.name = "", this.source = new na(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = n, this.wrapT = r, this.magFilter = s, this.minFilter = a, this.anisotropy = l, this.format = o, this.internalFormat = null, this.type = c, this.offset = new we(0, 0), this.repeat = new we(1, 1), this.center = new we(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new De(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0, this.normalized = !1;
  }
  get width() {
    return this.source.getSize(wr).x;
  }
  get height() {
    return this.source.getSize(wr).y;
  }
  get depth() {
    return this.source.getSize(wr).z;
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
      const n = e[t];
      if (n === void 0) {
        Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);
        continue;
      }
      const r = this[t];
      if (r === void 0) {
        Re(`Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      r && n && r.isVector2 && n.isVector2 || r && n && r.isVector3 && n.isVector3 || r && n && r.isMatrix3 && n.isMatrix3 ? r.copy(n) : this[t] = n;
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.textures[this.uuid] !== void 0)
      return e.textures[this.uuid];
    const n = { metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(e).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, normalized: this.normalized, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(e) {
    if (this.mapping !== Ao) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1)
      switch (this.wrapS) {
        case fs:
          e.x = e.x - Math.floor(e.x);
          break;
        case fn:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case ds:
          Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
          break;
      }
    if (e.y < 0 || e.y > 1)
      switch (this.wrapT) {
        case fs:
          e.y = e.y - Math.floor(e.y);
          break;
        case fn:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case ds:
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
Tt.DEFAULT_IMAGE = null;
Tt.DEFAULT_MAPPING = Ao;
Tt.DEFAULT_ANISOTROPY = 1;
const Oo = class {
  constructor(e = 0, t = 0, n = 0, r = 1) {
    this.x = e, this.y = t, this.z = n, this.w = r;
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
  set(e, t, n, r) {
    return this.x = e, this.y = t, this.z = n, this.w = r, this;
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
    const t = this.x, n = this.y, r = this.z, s = this.w, a = e.elements;
    return this.x = a[0] * t + a[4] * n + a[8] * r + a[12] * s, this.y = a[1] * t + a[5] * n + a[9] * r + a[13] * s, this.z = a[2] * t + a[6] * n + a[10] * r + a[14] * s, this.w = a[3] * t + a[7] * n + a[11] * r + a[15] * s, this;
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
    let t, n, r, s;
    const c = e.elements, l = c[0], u = c[4], m = c[8], h = c[1], p = c[5], v = c[9], E = c[2], g = c[6], f = c[10];
    if (Math.abs(u - h) < 0.01 && Math.abs(m - E) < 0.01 && Math.abs(v - g) < 0.01) {
      if (Math.abs(u + h) < 0.1 && Math.abs(m + E) < 0.1 && Math.abs(v + g) < 0.1 && Math.abs(l + p + f - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      t = Math.PI;
      const b = (l + 1) / 2, S = (p + 1) / 2, A = (f + 1) / 2, T = (u + h) / 4, w = (m + E) / 4, _ = (v + g) / 4;
      return b > S && b > A ? b < 0.01 ? (n = 0, r = 0.707106781, s = 0.707106781) : (n = Math.sqrt(b), r = T / n, s = w / n) : S > A ? S < 0.01 ? (n = 0.707106781, r = 0, s = 0.707106781) : (r = Math.sqrt(S), n = T / r, s = _ / r) : A < 0.01 ? (n = 0.707106781, r = 0.707106781, s = 0) : (s = Math.sqrt(A), n = w / s, r = _ / s), this.set(n, r, s, t), this;
    }
    let R = Math.sqrt((g - v) * (g - v) + (m - E) * (m - E) + (h - u) * (h - u));
    return Math.abs(R) < 1e-3 && (R = 1), this.x = (g - v) / R, this.y = (m - E) / R, this.z = (h - u) / R, this.w = Math.acos((l + p + f - 1) / 2), this;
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
    return this.x = Fe(this.x, e.x, t.x), this.y = Fe(this.y, e.y, t.y), this.z = Fe(this.z, e.z, t.z), this.w = Fe(this.w, e.w, t.w), this;
  }
  clampScalar(e, t) {
    return this.x = Fe(this.x, e, t), this.y = Fe(this.y, e, t), this.z = Fe(this.z, e, t), this.w = Fe(this.w, e, t), this;
  }
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Fe(n, e, t));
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
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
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
Oo.prototype.isVector4 = !0;
let ht = Oo;
class nc extends kn {
  constructor(e = 1, t = 1, n = {}) {
    super(), n = Object.assign({ generateMipmaps: !1, internalFormat: null, minFilter: Et, depthBuffer: !0, stencilBuffer: !1, resolveDepthBuffer: !0, resolveStencilBuffer: !0, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: !1, useArrayDepthTexture: !1 }, n), this.isRenderTarget = !0, this.width = e, this.height = t, this.depth = n.depth, this.scissor = new ht(0, 0, e, t), this.scissorTest = !1, this.viewport = new ht(0, 0, e, t), this.textures = [];
    const r = { width: e, height: t, depth: n.depth }, s = new Tt(r), a = n.count;
    for (let o = 0; o < a; o++)
      this.textures[o] = s.clone(), this.textures[o].isRenderTargetTexture = !0, this.textures[o].renderTarget = this;
    this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples, this.multiview = n.multiview, this.useArrayDepthTexture = n.useArrayDepthTexture;
  }
  _setTextureOptions(e = {}) {
    const t = { minFilter: Et, generateMipmaps: !1, flipY: !1, internalFormat: null };
    e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR), e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format), e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace), e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
    for (let n = 0; n < this.textures.length; n++)
      this.textures[n].setValues(t);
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
  setSize(e, t, n = 1) {
    if (this.width !== e || this.height !== t || this.depth !== n) {
      this.width = e, this.height = t, this.depth = n;
      for (let r = 0, s = this.textures.length; r < s; r++)
        this.textures[r].image.width = e, this.textures[r].image.height = t, this.textures[r].image.depth = n, this.textures[r].isData3DTexture !== !0 && (this.textures[r].isArrayTexture = this.textures[r].image.depth > 1);
      this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
    for (let t = 0, n = e.textures.length; t < n; t++) {
      this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = !0, this.textures[t].renderTarget = this;
      const r = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new na(r);
    }
    return this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this.multiview = e.multiview, this.useArrayDepthTexture = e.useArrayDepthTexture, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class jt extends nc {
  constructor(e = 1, t = 1, n = {}) {
    super(e, t, n), this.isWebGLRenderTarget = !0;
  }
}
class Bo extends Tt {
  constructor(e = null, t = 1, n = 1, r = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: e, width: t, height: n, depth: r }, this.magFilter = vt, this.minFilter = vt, this.wrapR = fn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class ic extends Tt {
  constructor(e = null, t = 1, n = 1, r = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: e, width: t, height: n, depth: r }, this.magFilter = vt, this.minFilter = vt, this.wrapR = fn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
const zo = class Vo {
  constructor(e, t, n, r, s, a, o, c, l, u, m, h, p, v, E, g) {
    this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, r, s, a, o, c, l, u, m, h, p, v, E, g);
  }
  set(e, t, n, r, s, a, o, c, l, u, m, h, p, v, E, g) {
    const f = this.elements;
    return f[0] = e, f[4] = t, f[8] = n, f[12] = r, f[1] = s, f[5] = a, f[9] = o, f[13] = c, f[2] = l, f[6] = u, f[10] = m, f[14] = h, f[3] = p, f[7] = v, f[11] = E, f[15] = g, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new Vo().fromArray(this.elements);
  }
  copy(e) {
    const t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
  }
  copyPosition(e) {
    const t = this.elements, n = e.elements;
    return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
  }
  setFromMatrix3(e) {
    const t = e.elements;
    return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(e, t, n) {
    return this.determinantAffine() === 0 ? (e.set(1, 0, 0), t.set(0, 1, 0), n.set(0, 0, 1), this) : (e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this);
  }
  makeBasis(e, t, n) {
    return this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(e) {
    if (e.determinantAffine() === 0)
      return this.identity();
    const t = this.elements, n = e.elements, r = 1 / Kn.setFromMatrixColumn(e, 0).length(), s = 1 / Kn.setFromMatrixColumn(e, 1).length(), a = 1 / Kn.setFromMatrixColumn(e, 2).length();
    return t[0] = n[0] * r, t[1] = n[1] * r, t[2] = n[2] * r, t[3] = 0, t[4] = n[4] * s, t[5] = n[5] * s, t[6] = n[6] * s, t[7] = 0, t[8] = n[8] * a, t[9] = n[9] * a, t[10] = n[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    const t = this.elements, n = e.x, r = e.y, s = e.z, a = Math.cos(n), o = Math.sin(n), c = Math.cos(r), l = Math.sin(r), u = Math.cos(s), m = Math.sin(s);
    if (e.order === "XYZ") {
      const h = a * u, p = a * m, v = o * u, E = o * m;
      t[0] = c * u, t[4] = -c * m, t[8] = l, t[1] = p + v * l, t[5] = h - E * l, t[9] = -o * c, t[2] = E - h * l, t[6] = v + p * l, t[10] = a * c;
    } else if (e.order === "YXZ") {
      const h = c * u, p = c * m, v = l * u, E = l * m;
      t[0] = h + E * o, t[4] = v * o - p, t[8] = a * l, t[1] = a * m, t[5] = a * u, t[9] = -o, t[2] = p * o - v, t[6] = E + h * o, t[10] = a * c;
    } else if (e.order === "ZXY") {
      const h = c * u, p = c * m, v = l * u, E = l * m;
      t[0] = h - E * o, t[4] = -a * m, t[8] = v + p * o, t[1] = p + v * o, t[5] = a * u, t[9] = E - h * o, t[2] = -a * l, t[6] = o, t[10] = a * c;
    } else if (e.order === "ZYX") {
      const h = a * u, p = a * m, v = o * u, E = o * m;
      t[0] = c * u, t[4] = v * l - p, t[8] = h * l + E, t[1] = c * m, t[5] = E * l + h, t[9] = p * l - v, t[2] = -l, t[6] = o * c, t[10] = a * c;
    } else if (e.order === "YZX") {
      const h = a * c, p = a * l, v = o * c, E = o * l;
      t[0] = c * u, t[4] = E - h * m, t[8] = v * m + p, t[1] = m, t[5] = a * u, t[9] = -o * u, t[2] = -l * u, t[6] = p * m + v, t[10] = h - E * m;
    } else if (e.order === "XZY") {
      const h = a * c, p = a * l, v = o * c, E = o * l;
      t[0] = c * u, t[4] = -m, t[8] = l * u, t[1] = h * m + E, t[5] = a * u, t[9] = p * m - v, t[2] = v * m - p, t[6] = o * u, t[10] = E * m + h;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(rc, e, sc);
  }
  lookAt(e, t, n) {
    const r = this.elements;
    return Ct.subVectors(e, t), Ct.lengthSq() === 0 && (Ct.z = 1), Ct.normalize(), xn.crossVectors(n, Ct), xn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Ct.x += 1e-4 : Ct.z += 1e-4, Ct.normalize(), xn.crossVectors(n, Ct)), xn.normalize(), Di.crossVectors(Ct, xn), r[0] = xn.x, r[4] = Di.x, r[8] = Ct.x, r[1] = xn.y, r[5] = Di.y, r[9] = Ct.y, r[2] = xn.z, r[6] = Di.z, r[10] = Ct.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    const n = e.elements, r = t.elements, s = this.elements, a = n[0], o = n[4], c = n[8], l = n[12], u = n[1], m = n[5], h = n[9], p = n[13], v = n[2], E = n[6], g = n[10], f = n[14], R = n[3], b = n[7], S = n[11], A = n[15], T = r[0], w = r[4], _ = r[8], y = r[12], I = r[1], P = r[5], F = r[9], q = r[13], Y = r[2], O = r[6], k = r[10], H = r[14], $ = r[3], j = r[7], le = r[11], ce = r[15];
    return s[0] = a * T + o * I + c * Y + l * $, s[4] = a * w + o * P + c * O + l * j, s[8] = a * _ + o * F + c * k + l * le, s[12] = a * y + o * q + c * H + l * ce, s[1] = u * T + m * I + h * Y + p * $, s[5] = u * w + m * P + h * O + p * j, s[9] = u * _ + m * F + h * k + p * le, s[13] = u * y + m * q + h * H + p * ce, s[2] = v * T + E * I + g * Y + f * $, s[6] = v * w + E * P + g * O + f * j, s[10] = v * _ + E * F + g * k + f * le, s[14] = v * y + E * q + g * H + f * ce, s[3] = R * T + b * I + S * Y + A * $, s[7] = R * w + b * P + S * O + A * j, s[11] = R * _ + b * F + S * k + A * le, s[15] = R * y + b * q + S * H + A * ce, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], n = e[4], r = e[8], s = e[12], a = e[1], o = e[5], c = e[9], l = e[13], u = e[2], m = e[6], h = e[10], p = e[14], v = e[3], E = e[7], g = e[11], f = e[15], R = c * p - l * h, b = o * p - l * m, S = o * h - c * m, A = a * p - l * u, T = a * h - c * u, w = a * m - o * u;
    return t * (E * R - g * b + f * S) - n * (v * R - g * A + f * T) + r * (v * b - E * A + f * w) - s * (v * S - E * T + g * w);
  }
  determinantAffine() {
    const e = this.elements, t = e[0], n = e[4], r = e[8], s = e[1], a = e[5], o = e[9], c = e[2], l = e[6], u = e[10];
    return t * (a * u - o * l) - n * (s * u - o * c) + r * (s * l - a * c);
  }
  transpose() {
    const e = this.elements;
    let t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  setPosition(e, t, n) {
    const r = this.elements;
    return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = t, r[14] = n), this;
  }
  invert() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], a = e[4], o = e[5], c = e[6], l = e[7], u = e[8], m = e[9], h = e[10], p = e[11], v = e[12], E = e[13], g = e[14], f = e[15], R = t * o - n * a, b = t * c - r * a, S = t * l - s * a, A = n * c - r * o, T = n * l - s * o, w = r * l - s * c, _ = u * E - m * v, y = u * g - h * v, I = u * f - p * v, P = m * g - h * E, F = m * f - p * E, q = h * f - p * g, Y = R * q - b * F + S * P + A * I - T * y + w * _;
    if (Y === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const O = 1 / Y;
    return e[0] = (o * q - c * F + l * P) * O, e[1] = (r * F - n * q - s * P) * O, e[2] = (E * w - g * T + f * A) * O, e[3] = (h * T - m * w - p * A) * O, e[4] = (c * I - a * q - l * y) * O, e[5] = (t * q - r * I + s * y) * O, e[6] = (g * S - v * w - f * b) * O, e[7] = (u * w - h * S + p * b) * O, e[8] = (a * F - o * I + l * _) * O, e[9] = (n * I - t * F - s * _) * O, e[10] = (v * T - E * S + f * R) * O, e[11] = (m * S - u * T - p * R) * O, e[12] = (o * y - a * P - c * _) * O, e[13] = (t * P - n * y + r * _) * O, e[14] = (E * b - v * A - g * R) * O, e[15] = (u * A - m * b + h * R) * O, this;
  }
  scale(e) {
    const t = this.elements, n = e.x, r = e.y, s = e.z;
    return t[0] *= n, t[4] *= r, t[8] *= s, t[1] *= n, t[5] *= r, t[9] *= s, t[2] *= n, t[6] *= r, t[10] *= s, t[3] *= n, t[7] *= r, t[11] *= s, this;
  }
  getMaxScaleOnAxis() {
    const e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, n, r));
  }
  makeTranslation(e, t, n) {
    return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0, 0, 1), this;
  }
  makeRotationX(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(e, t) {
    const n = Math.cos(t), r = Math.sin(t), s = 1 - n, a = e.x, o = e.y, c = e.z, l = s * a, u = s * o;
    return this.set(l * a + n, l * o - r * c, l * c + r * o, 0, l * o + r * c, u * o + n, u * c - r * a, 0, l * c - r * o, u * c + r * a, s * c * c + n, 0, 0, 0, 0, 1), this;
  }
  makeScale(e, t, n) {
    return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
  }
  makeShear(e, t, n, r, s, a) {
    return this.set(1, n, s, 0, e, 1, a, 0, t, r, 1, 0, 0, 0, 0, 1), this;
  }
  compose(e, t, n) {
    const r = this.elements, s = t._x, a = t._y, o = t._z, c = t._w, l = s + s, u = a + a, m = o + o, h = s * l, p = s * u, v = s * m, E = a * u, g = a * m, f = o * m, R = c * l, b = c * u, S = c * m, A = n.x, T = n.y, w = n.z;
    return r[0] = (1 - (E + f)) * A, r[1] = (p + S) * A, r[2] = (v - b) * A, r[3] = 0, r[4] = (p - S) * T, r[5] = (1 - (h + f)) * T, r[6] = (g + R) * T, r[7] = 0, r[8] = (v + b) * w, r[9] = (g - R) * w, r[10] = (1 - (h + E)) * w, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
  }
  decompose(e, t, n) {
    const r = this.elements;
    e.x = r[12], e.y = r[13], e.z = r[14];
    const s = this.determinantAffine();
    if (s === 0)
      return n.set(1, 1, 1), t.identity(), this;
    let a = Kn.set(r[0], r[1], r[2]).length();
    const o = Kn.set(r[4], r[5], r[6]).length(), c = Kn.set(r[8], r[9], r[10]).length();
    s < 0 && (a = -a), Ot.copy(this);
    const l = 1 / a, u = 1 / o, m = 1 / c;
    return Ot.elements[0] *= l, Ot.elements[1] *= l, Ot.elements[2] *= l, Ot.elements[4] *= u, Ot.elements[5] *= u, Ot.elements[6] *= u, Ot.elements[8] *= m, Ot.elements[9] *= m, Ot.elements[10] *= m, t.setFromRotationMatrix(Ot), n.x = a, n.y = o, n.z = c, this;
  }
  makePerspective(e, t, n, r, s, a, o = $t, c = !1) {
    const l = this.elements, u = 2 * s / (t - e), m = 2 * s / (n - r), h = (t + e) / (t - e), p = (n + r) / (n - r);
    let v, E;
    if (c)
      v = s / (a - s), E = a * s / (a - s);
    else if (o === $t)
      v = -(a + s) / (a - s), E = -2 * a * s / (a - s);
    else if (o === ur)
      v = -a / (a - s), E = -a * s / (a - s);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return l[0] = u, l[4] = 0, l[8] = h, l[12] = 0, l[1] = 0, l[5] = m, l[9] = p, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = v, l[14] = E, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(e, t, n, r, s, a, o = $t, c = !1) {
    const l = this.elements, u = 2 / (t - e), m = 2 / (n - r), h = -(t + e) / (t - e), p = -(n + r) / (n - r);
    let v, E;
    if (c)
      v = 1 / (a - s), E = a / (a - s);
    else if (o === $t)
      v = -2 / (a - s), E = -(a + s) / (a - s);
    else if (o === ur)
      v = -1 / (a - s), E = -s / (a - s);
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return l[0] = u, l[4] = 0, l[8] = 0, l[12] = h, l[1] = 0, l[5] = m, l[9] = 0, l[13] = p, l[2] = 0, l[6] = 0, l[10] = v, l[14] = E, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(e) {
    const t = this.elements, n = e.elements;
    for (let r = 0; r < 16; r++)
      if (t[r] !== n[r]) return !1;
    return !0;
  }
  fromArray(e, t = 0) {
    for (let n = 0; n < 16; n++)
      this.elements[n] = e[n + t];
    return this;
  }
  toArray(e = [], t = 0) {
    const n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
  }
};
zo.prototype.isMatrix4 = !0;
let ft = zo;
const Kn = new D(), Ot = new ft(), rc = new D(0, 0, 0), sc = new D(1, 1, 1), xn = new D(), Di = new D(), Ct = new D(), Ca = new ft(), Pa = new fi();
class Hn {
  constructor(e = 0, t = 0, n = 0, r = Hn.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = e, this._y = t, this._z = n, this._order = r;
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
  set(e, t, n, r = this._order) {
    return this._x = e, this._y = t, this._z = n, this._order = r, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, t = this._order, n = !0) {
    const r = e.elements, s = r[0], a = r[4], o = r[8], c = r[1], l = r[5], u = r[9], m = r[2], h = r[6], p = r[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(Fe(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-u, p), this._z = Math.atan2(-a, s)) : (this._x = Math.atan2(h, l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Fe(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(o, p), this._z = Math.atan2(c, l)) : (this._y = Math.atan2(-m, s), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Fe(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(-m, p), this._z = Math.atan2(-a, l)) : (this._y = 0, this._z = Math.atan2(c, s));
        break;
      case "ZYX":
        this._y = Math.asin(-Fe(m, -1, 1)), Math.abs(m) < 0.9999999 ? (this._x = Math.atan2(h, p), this._z = Math.atan2(c, s)) : (this._x = 0, this._z = Math.atan2(-a, l));
        break;
      case "YZX":
        this._z = Math.asin(Fe(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._x = Math.atan2(-u, l), this._y = Math.atan2(-m, s)) : (this._x = 0, this._y = Math.atan2(o, p));
        break;
      case "XZY":
        this._z = Math.asin(-Fe(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(h, l), this._y = Math.atan2(o, s)) : (this._x = Math.atan2(-u, p), this._y = 0);
        break;
      default:
        Re("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, t, n) {
    return Ca.makeRotationFromQuaternion(e), this.setFromRotationMatrix(Ca, t, n);
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return Pa.setFromEuler(this), this.setFromQuaternion(Pa, e);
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
Hn.DEFAULT_ORDER = "XYZ";
class Go {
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
let ac = 0;
const La = new D(), Zn = new fi(), an = new ft(), Ii = new D(), mi = new D(), oc = new D(), lc = new fi(), Ua = new D(1, 0, 0), Da = new D(0, 1, 0), Ia = new D(0, 0, 1), Na = { type: "added" }, cc = { type: "removed" }, Jn = { type: "childadded", child: null }, Cr = { type: "childremoved", child: null };
class Ut extends kn {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: ac++ }), this.uuid = Ri(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Ut.DEFAULT_UP.clone();
    const e = new D(), t = new Hn(), n = new fi(), r = new D(1, 1, 1);
    function s() {
      n.setFromEuler(t, !1);
    }
    function a() {
      t.setFromQuaternion(n, void 0, !1);
    }
    t._onChange(s), n._onChange(a), Object.defineProperties(this, { position: { configurable: !0, enumerable: !0, value: e }, rotation: { configurable: !0, enumerable: !0, value: t }, quaternion: { configurable: !0, enumerable: !0, value: n }, scale: { configurable: !0, enumerable: !0, value: r }, modelViewMatrix: { value: new ft() }, normalMatrix: { value: new De() } }), this.matrix = new ft(), this.matrixWorld = new ft(), this.matrixAutoUpdate = Ut.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Go(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null;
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
    return Zn.setFromAxisAngle(e, t), this.quaternion.multiply(Zn), this;
  }
  rotateOnWorldAxis(e, t) {
    return Zn.setFromAxisAngle(e, t), this.quaternion.premultiply(Zn), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(Ua, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(Da, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(Ia, e);
  }
  translateOnAxis(e, t) {
    return La.copy(e).applyQuaternion(this.quaternion), this.position.add(La.multiplyScalar(t)), this;
  }
  translateX(e) {
    return this.translateOnAxis(Ua, e);
  }
  translateY(e) {
    return this.translateOnAxis(Da, e);
  }
  translateZ(e) {
    return this.translateOnAxis(Ia, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(an.copy(this.matrixWorld).invert());
  }
  lookAt(e, t, n) {
    e.isVector3 ? Ii.copy(e) : Ii.set(e, t, n);
    const r = this.parent;
    this.updateWorldMatrix(!0, !1), mi.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? an.lookAt(mi, Ii, this.up) : an.lookAt(Ii, mi, this.up), this.quaternion.setFromRotationMatrix(an), r && (an.extractRotation(r.matrixWorld), Zn.setFromRotationMatrix(an), this.quaternion.premultiply(Zn.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++)
        this.add(arguments[t]);
      return this;
    }
    return e === this ? (Ge("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(Na), Jn.child = e, this.dispatchEvent(Jn), Jn.child = null) : Ge("Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(cc), Cr.child = e, this.dispatchEvent(Cr), Cr.child = null), this;
  }
  removeFromParent() {
    const e = this.parent;
    return e !== null && e.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return this.updateWorldMatrix(!0, !1), an.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), an.multiply(e.parent.matrixWorld)), e.applyMatrix4(an), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(Na), Jn.child = e, this.dispatchEvent(Jn), Jn.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let n = 0, r = this.children.length; n < r; n++) {
      const a = this.children[n].getObjectByProperty(e, t);
      if (a !== void 0)
        return a;
    }
  }
  getObjectsByProperty(e, t, n = []) {
    this[e] === t && n.push(this);
    const r = this.children;
    for (let s = 0, a = r.length; s < a; s++)
      r[s].getObjectsByProperty(e, t, n);
    return n;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(mi, e, oc), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(mi, lc, e), e;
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
    for (let n = 0, r = t.length; n < r; n++)
      t[n].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === !1) return;
    e(this);
    const t = this.children;
    for (let n = 0, r = t.length; n < r; n++)
      t[n].traverseVisible(e);
  }
  traverseAncestors(e) {
    const t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    const e = this.pivot;
    if (e !== null) {
      const t = e.x, n = e.y, r = e.z, s = this.matrix.elements;
      s[12] += t - s[0] * t - s[4] * n - s[8] * r, s[13] += n - s[1] * t - s[5] * n - s[9] * r, s[14] += r - s[2] * t - s[6] * n - s[10] * r;
    }
    this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
    const t = this.children;
    for (let n = 0, r = t.length; n < r; n++)
      t[n].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t, n = !1) {
    const r = this.parent;
    if (e === !0 && r !== null && r.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || n) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, n = !0), t === !0) {
      const s = this.children;
      for (let a = 0, o = s.length; a < o; a++)
        s[a].updateWorldMatrix(!1, !0, n);
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string", n = {};
    t && (e = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" });
    const r = {};
    r.uuid = this.uuid, r.type = this.type, this.name !== "" && (r.name = this.name), this.castShadow === !0 && (r.castShadow = !0), this.receiveShadow === !0 && (r.receiveShadow = !0), this.visible === !1 && (r.visible = !1), this.frustumCulled === !1 && (r.frustumCulled = !1), this.renderOrder !== 0 && (r.renderOrder = this.renderOrder), this.static !== !1 && (r.static = this.static), Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), this.pivot !== null && (r.pivot = this.pivot.toArray()), this.matrixAutoUpdate === !1 && (r.matrixAutoUpdate = !1), this.morphTargetDictionary !== void 0 && (r.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (r.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (r.type = "InstancedMesh", r.count = this.count, r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.geometryInfo = this._geometryInfo.map((o) => ({ ...o, boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0, boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0 })), r.instanceInfo = this._instanceInfo.map((o) => ({ ...o })), r.availableInstanceIds = this._availableInstanceIds.slice(), r.availableGeometryIds = this._availableGeometryIds.slice(), r.nextIndexStart = this._nextIndexStart, r.nextVertexStart = this._nextVertexStart, r.geometryCount = this._geometryCount, r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.matricesTexture = this._matricesTexture.toJSON(e), r.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (r.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (r.boundingBox = this.boundingBox.toJSON()));
    function s(o, c) {
      return o[c.uuid] === void 0 && (o[c.uuid] = c.toJSON(e)), c.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (r.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      r.geometry = s(e.geometries, this.geometry);
      const o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        const c = o.shapes;
        if (Array.isArray(c))
          for (let l = 0, u = c.length; l < u; l++) {
            const m = c[l];
            s(e.shapes, m);
          }
        else
          s(e.shapes, c);
      }
    }
    if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (s(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const o = [];
        for (let c = 0, l = this.material.length; c < l; c++)
          o.push(s(e.materials, this.material[c]));
        r.material = o;
      } else
        r.material = s(e.materials, this.material);
    if (this.children.length > 0) {
      r.children = [];
      for (let o = 0; o < this.children.length; o++)
        r.children.push(this.children[o].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      r.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        const c = this.animations[o];
        r.animations.push(s(e.animations, c));
      }
    }
    if (t) {
      const o = a(e.geometries), c = a(e.materials), l = a(e.textures), u = a(e.images), m = a(e.shapes), h = a(e.skeletons), p = a(e.animations), v = a(e.nodes);
      o.length > 0 && (n.geometries = o), c.length > 0 && (n.materials = c), l.length > 0 && (n.textures = l), u.length > 0 && (n.images = u), m.length > 0 && (n.shapes = m), h.length > 0 && (n.skeletons = h), p.length > 0 && (n.animations = p), v.length > 0 && (n.nodes = v);
    }
    return n.object = r, n;
    function a(o) {
      const c = [];
      for (const l in o) {
        const u = o[l];
        delete u.metadata, c.push(u);
      }
      return c;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, t = !0) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = e.pivot !== null ? e.pivot.clone() : null, this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === !0)
      for (let n = 0; n < e.children.length; n++) {
        const r = e.children[n];
        this.add(r.clone());
      }
    return this;
  }
}
Ut.DEFAULT_UP = new D(0, 1, 0);
Ut.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
class Ni extends Ut {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const hc = { type: "move" };
class Pr {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new Ni(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new Ni(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new D(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new D()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new Ni(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new D(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new D(), this._grip.eventsEnabled = !1), this._grip;
  }
  dispatchEvent(e) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
  }
  connect(e) {
    if (e && e.hand) {
      const t = this._hand;
      if (t)
        for (const n of e.hand.values())
          this._getHandJoint(t, n);
    }
    return this.dispatchEvent({ type: "connected", data: e }), this;
  }
  disconnect(e) {
    return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  update(e, t, n) {
    let r = null, s = null, a = null;
    const o = this._targetRay, c = this._grip, l = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (l && e.hand) {
        a = !0;
        for (const E of e.hand.values()) {
          const g = t.getJointPose(E, n), f = this._getHandJoint(l, E);
          g !== null && (f.matrix.fromArray(g.transform.matrix), f.matrix.decompose(f.position, f.rotation, f.scale), f.matrixWorldNeedsUpdate = !0, f.jointRadius = g.radius), f.visible = g !== null;
        }
        const u = l.joints["index-finger-tip"], m = l.joints["thumb-tip"], h = u.position.distanceTo(m.position), p = 0.02, v = 5e-3;
        l.inputState.pinching && h > p + v ? (l.inputState.pinching = !1, this.dispatchEvent({ type: "pinchend", handedness: e.handedness, target: this })) : !l.inputState.pinching && h <= p - v && (l.inputState.pinching = !0, this.dispatchEvent({ type: "pinchstart", handedness: e.handedness, target: this }));
      } else
        c !== null && e.gripSpace && (s = t.getPose(e.gripSpace, n), s !== null && (c.matrix.fromArray(s.transform.matrix), c.matrix.decompose(c.position, c.rotation, c.scale), c.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (c.hasLinearVelocity = !0, c.linearVelocity.copy(s.linearVelocity)) : c.hasLinearVelocity = !1, s.angularVelocity ? (c.hasAngularVelocity = !0, c.angularVelocity.copy(s.angularVelocity)) : c.hasAngularVelocity = !1, c.eventsEnabled && c.dispatchEvent({ type: "gripUpdated", data: e, target: this })));
      o !== null && (r = t.getPose(e.targetRaySpace, n), r === null && s !== null && (r = s), r !== null && (o.matrix.fromArray(r.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(r.linearVelocity)) : o.hasLinearVelocity = !1, r.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(r.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(hc)));
    }
    return o !== null && (o.visible = r !== null), c !== null && (c.visible = s !== null), l !== null && (l.visible = a !== null), this;
  }
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      const n = new Ni();
      n.matrixAutoUpdate = !1, n.visible = !1, e.joints[t.jointName] = n, e.add(n);
    }
    return e.joints[t.jointName];
  }
}
const Ho = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, En = { h: 0, s: 0, l: 0 }, Fi = { h: 0, s: 0, l: 0 };
function Lr(i, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? i + (e - i) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? i + (e - i) * 6 * (2 / 3 - t) : i;
}
class Xe {
  constructor(e, t, n) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
  }
  set(e, t, n) {
    if (t === void 0 && n === void 0) {
      const r = e;
      r && r.isColor ? this.copy(r) : typeof r == "number" ? this.setHex(r) : typeof r == "string" && this.setStyle(r);
    } else
      this.setRGB(e, t, n);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, t = Lt) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, Be.colorSpaceToWorking(this, t), this;
  }
  setRGB(e, t, n, r = Be.workingColorSpace) {
    return this.r = e, this.g = t, this.b = n, Be.colorSpaceToWorking(this, r), this;
  }
  setHSL(e, t, n, r = Be.workingColorSpace) {
    if (e = $l(e, 1), t = Fe(t, 0, 1), n = Fe(n, 0, 1), t === 0)
      this.r = this.g = this.b = n;
    else {
      const s = n <= 0.5 ? n * (1 + t) : n + t - n * t, a = 2 * n - s;
      this.r = Lr(a, s, e + 1 / 3), this.g = Lr(a, s, e), this.b = Lr(a, s, e - 1 / 3);
    }
    return Be.colorSpaceToWorking(this, r), this;
  }
  setStyle(e, t = Lt) {
    function n(s) {
      s !== void 0 && parseFloat(s) < 1 && Re("Color: Alpha component of " + e + " will be ignored.");
    }
    let r;
    if (r = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let s;
      const a = r[1], o = r[2];
      switch (a) {
        case "rgb":
        case "rgba":
          if (s = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(s[4]), this.setRGB(Math.min(255, parseInt(s[1], 10)) / 255, Math.min(255, parseInt(s[2], 10)) / 255, Math.min(255, parseInt(s[3], 10)) / 255, t);
          if (s = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(s[4]), this.setRGB(Math.min(100, parseInt(s[1], 10)) / 100, Math.min(100, parseInt(s[2], 10)) / 100, Math.min(100, parseInt(s[3], 10)) / 100, t);
          break;
        case "hsl":
        case "hsla":
          if (s = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(s[4]), this.setHSL(parseFloat(s[1]) / 360, parseFloat(s[2]) / 100, parseFloat(s[3]) / 100, t);
          break;
        default:
          Re("Color: Unknown color model " + e);
      }
    } else if (r = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      const s = r[1], a = s.length;
      if (a === 3)
        return this.setRGB(parseInt(s.charAt(0), 16) / 15, parseInt(s.charAt(1), 16) / 15, parseInt(s.charAt(2), 16) / 15, t);
      if (a === 6)
        return this.setHex(parseInt(s, 16), t);
      Re("Color: Invalid hex color " + e);
    } else if (e && e.length > 0)
      return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = Lt) {
    const n = Ho[e.toLowerCase()];
    return n !== void 0 ? this.setHex(n, t) : Re("Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = pn(e.r), this.g = pn(e.g), this.b = pn(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = oi(e.r), this.g = oi(e.g), this.b = oi(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = Lt) {
    return Be.workingToColorSpace(xt.copy(this), e), Math.round(Fe(xt.r * 255, 0, 255)) * 65536 + Math.round(Fe(xt.g * 255, 0, 255)) * 256 + Math.round(Fe(xt.b * 255, 0, 255));
  }
  getHexString(e = Lt) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = Be.workingColorSpace) {
    Be.workingToColorSpace(xt.copy(this), t);
    const n = xt.r, r = xt.g, s = xt.b, a = Math.max(n, r, s), o = Math.min(n, r, s);
    let c, l;
    const u = (o + a) / 2;
    if (o === a)
      c = 0, l = 0;
    else {
      const m = a - o;
      switch (l = u <= 0.5 ? m / (a + o) : m / (2 - a - o), a) {
        case n:
          c = (r - s) / m + (r < s ? 6 : 0);
          break;
        case r:
          c = (s - n) / m + 2;
          break;
        case s:
          c = (n - r) / m + 4;
          break;
      }
      c /= 6;
    }
    return e.h = c, e.s = l, e.l = u, e;
  }
  getRGB(e, t = Be.workingColorSpace) {
    return Be.workingToColorSpace(xt.copy(this), t), e.r = xt.r, e.g = xt.g, e.b = xt.b, e;
  }
  getStyle(e = Lt) {
    Be.workingToColorSpace(xt.copy(this), e);
    const t = xt.r, n = xt.g, r = xt.b;
    return e !== Lt ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(r * 255)})`;
  }
  offsetHSL(e, t, n) {
    return this.getHSL(En), this.setHSL(En.h + e, En.s + t, En.l + n);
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
  lerpColors(e, t, n) {
    return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
  }
  lerpHSL(e, t) {
    this.getHSL(En), e.getHSL(Fi);
    const n = Tr(En.h, Fi.h, t), r = Tr(En.s, Fi.s, t), s = Tr(En.l, Fi.l, t);
    return this.setHSL(n, r, s), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    const t = this.r, n = this.g, r = this.b, s = e.elements;
    return this.r = s[0] * t + s[3] * n + s[6] * r, this.g = s[1] * t + s[4] * n + s[7] * r, this.b = s[2] * t + s[5] * n + s[8] * r, this;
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
const xt = new Xe();
Xe.NAMES = Ho;
class uc extends Ut {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Hn(), this.environmentIntensity = 1, this.environmentRotation = new Hn(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(e, t) {
    return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.fog !== null && (t.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (t.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (t.object.backgroundIntensity = this.backgroundIntensity), t.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (t.object.environmentIntensity = this.environmentIntensity), t.object.environmentRotation = this.environmentRotation.toArray(), t;
  }
}
const Bt = new D(), on = new D(), Ur = new D(), ln = new D(), $n = new D(), Qn = new D(), Fa = new D(), Dr = new D(), Ir = new D(), Nr = new D(), Fr = new ht(), Or = new ht(), Br = new ht();
class Gt {
  constructor(e = new D(), t = new D(), n = new D()) {
    this.a = e, this.b = t, this.c = n;
  }
  static getNormal(e, t, n, r) {
    r.subVectors(n, t), Bt.subVectors(e, t), r.cross(Bt);
    const s = r.lengthSq();
    return s > 0 ? r.multiplyScalar(1 / Math.sqrt(s)) : r.set(0, 0, 0);
  }
  static getBarycoord(e, t, n, r, s) {
    Bt.subVectors(r, t), on.subVectors(n, t), Ur.subVectors(e, t);
    const a = Bt.dot(Bt), o = Bt.dot(on), c = Bt.dot(Ur), l = on.dot(on), u = on.dot(Ur), m = a * l - o * o;
    if (m === 0)
      return s.set(0, 0, 0), null;
    const h = 1 / m, p = (l * c - o * u) * h, v = (a * u - o * c) * h;
    return s.set(1 - p - v, v, p);
  }
  static containsPoint(e, t, n, r) {
    return this.getBarycoord(e, t, n, r, ln) === null ? !1 : ln.x >= 0 && ln.y >= 0 && ln.x + ln.y <= 1;
  }
  static getInterpolation(e, t, n, r, s, a, o, c) {
    return this.getBarycoord(e, t, n, r, ln) === null ? (c.x = 0, c.y = 0, "z" in c && (c.z = 0), "w" in c && (c.w = 0), null) : (c.setScalar(0), c.addScaledVector(s, ln.x), c.addScaledVector(a, ln.y), c.addScaledVector(o, ln.z), c);
  }
  static getInterpolatedAttribute(e, t, n, r, s, a) {
    return Fr.setScalar(0), Or.setScalar(0), Br.setScalar(0), Fr.fromBufferAttribute(e, t), Or.fromBufferAttribute(e, n), Br.fromBufferAttribute(e, r), a.setScalar(0), a.addScaledVector(Fr, s.x), a.addScaledVector(Or, s.y), a.addScaledVector(Br, s.z), a;
  }
  static isFrontFacing(e, t, n, r) {
    return Bt.subVectors(n, t), on.subVectors(e, t), Bt.cross(on).dot(r) < 0;
  }
  set(e, t, n) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
  }
  setFromPointsAndIndices(e, t, n, r) {
    return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[r]), this;
  }
  setFromAttributeAndIndices(e, t, n, r) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, r), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return Bt.subVectors(this.c, this.b), on.subVectors(this.a, this.b), Bt.cross(on).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return Gt.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return Gt.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, n, r, s) {
    return Gt.getInterpolation(e, this.a, this.b, this.c, t, n, r, s);
  }
  containsPoint(e) {
    return Gt.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return Gt.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    const n = this.a, r = this.b, s = this.c;
    let a, o;
    $n.subVectors(r, n), Qn.subVectors(s, n), Dr.subVectors(e, n);
    const c = $n.dot(Dr), l = Qn.dot(Dr);
    if (c <= 0 && l <= 0)
      return t.copy(n);
    Ir.subVectors(e, r);
    const u = $n.dot(Ir), m = Qn.dot(Ir);
    if (u >= 0 && m <= u)
      return t.copy(r);
    const h = c * m - u * l;
    if (h <= 0 && c >= 0 && u <= 0)
      return a = c / (c - u), t.copy(n).addScaledVector($n, a);
    Nr.subVectors(e, s);
    const p = $n.dot(Nr), v = Qn.dot(Nr);
    if (v >= 0 && p <= v)
      return t.copy(s);
    const E = p * l - c * v;
    if (E <= 0 && l >= 0 && v <= 0)
      return o = l / (l - v), t.copy(n).addScaledVector(Qn, o);
    const g = u * v - p * m;
    if (g <= 0 && m - u >= 0 && p - v >= 0)
      return Fa.subVectors(s, r), o = (m - u) / (m - u + (p - v)), t.copy(r).addScaledVector(Fa, o);
    const f = 1 / (g + E + h);
    return a = E * f, o = h * f, t.copy(n).addScaledVector($n, a).addScaledVector(Qn, o);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
class wi {
  constructor(e = new D(1 / 0, 1 / 0, 1 / 0), t = new D(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = e, this.max = t;
  }
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t += 3)
      this.expandByPoint(zt.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, n = e.count; t < n; t++)
      this.expandByPoint(zt.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t++)
      this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    const n = zt.copy(t).multiplyScalar(0.5);
    return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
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
    const n = e.geometry;
    if (n !== void 0) {
      const s = n.getAttribute("position");
      if (t === !0 && s !== void 0 && e.isInstancedMesh !== !0)
        for (let a = 0, o = s.count; a < o; a++)
          e.isMesh === !0 ? e.getVertexPosition(a, zt) : zt.fromBufferAttribute(s, a), zt.applyMatrix4(e.matrixWorld), this.expandByPoint(zt);
      else
        e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), Oi.copy(e.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), Oi.copy(n.boundingBox)), Oi.applyMatrix4(e.matrixWorld), this.union(Oi);
    }
    const r = e.children;
    for (let s = 0, a = r.length; s < a; s++)
      this.expandByObject(r[s], t);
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
    return this.clampPoint(e.center, zt), zt.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  intersectsPlane(e) {
    let t, n;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
  }
  intersectsTriangle(e) {
    if (this.isEmpty())
      return !1;
    this.getCenter(gi), Bi.subVectors(this.max, gi), jn.subVectors(e.a, gi), ei.subVectors(e.b, gi), ti.subVectors(e.c, gi), yn.subVectors(ei, jn), Tn.subVectors(ti, ei), Pn.subVectors(jn, ti);
    let t = [0, -yn.z, yn.y, 0, -Tn.z, Tn.y, 0, -Pn.z, Pn.y, yn.z, 0, -yn.x, Tn.z, 0, -Tn.x, Pn.z, 0, -Pn.x, -yn.y, yn.x, 0, -Tn.y, Tn.x, 0, -Pn.y, Pn.x, 0];
    return !zr(t, jn, ei, ti, Bi) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !zr(t, jn, ei, ti, Bi)) ? !1 : (zi.crossVectors(yn, Tn), t = [zi.x, zi.y, zi.z], zr(t, jn, ei, ti, Bi));
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, zt).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(zt).length() * 0.5), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() ? this : (cn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), cn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), cn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), cn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), cn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), cn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), cn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), cn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(cn), this);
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
const cn = [new D(), new D(), new D(), new D(), new D(), new D(), new D(), new D()], zt = new D(), Oi = new wi(), jn = new D(), ei = new D(), ti = new D(), yn = new D(), Tn = new D(), Pn = new D(), gi = new D(), Bi = new D(), zi = new D(), Ln = new D();
function zr(i, e, t, n, r) {
  for (let s = 0, a = i.length - 3; s <= a; s += 3) {
    Ln.fromArray(i, s);
    const o = r.x * Math.abs(Ln.x) + r.y * Math.abs(Ln.y) + r.z * Math.abs(Ln.z), c = e.dot(Ln), l = t.dot(Ln), u = n.dot(Ln);
    if (Math.max(-Math.max(c, l, u), Math.min(c, l, u)) > o)
      return !1;
  }
  return !0;
}
const ct = new D(), Vi = new we();
let fc = 0;
class en extends kn {
  constructor(e, t, n = !1) {
    if (super(), Array.isArray(e))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: fc++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = n, this.usage = Ea, this.updateRanges = [], this.gpuType = Jt, this.version = 0;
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
  copyAt(e, t, n) {
    e *= this.itemSize, n *= t.itemSize;
    for (let r = 0, s = this.itemSize; r < s; r++)
      this.array[e + r] = t.array[n + r];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (this.itemSize === 2)
      for (let t = 0, n = this.count; t < n; t++)
        Vi.fromBufferAttribute(this, t), Vi.applyMatrix3(e), this.setXY(t, Vi.x, Vi.y);
    else if (this.itemSize === 3)
      for (let t = 0, n = this.count; t < n; t++)
        ct.fromBufferAttribute(this, t), ct.applyMatrix3(e), this.setXYZ(t, ct.x, ct.y, ct.z);
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, n = this.count; t < n; t++)
      ct.fromBufferAttribute(this, t), ct.applyMatrix4(e), this.setXYZ(t, ct.x, ct.y, ct.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++)
      ct.fromBufferAttribute(this, t), ct.applyNormalMatrix(e), this.setXYZ(t, ct.x, ct.y, ct.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++)
      ct.fromBufferAttribute(this, t), ct.transformDirection(e), this.setXYZ(t, ct.x, ct.y, ct.z);
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  getComponent(e, t) {
    let n = this.array[e * this.itemSize + t];
    return this.normalized && (n = pi(n, this.array)), n;
  }
  setComponent(e, t, n) {
    return this.normalized && (n = bt(n, this.array)), this.array[e * this.itemSize + t] = n, this;
  }
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = pi(t, this.array)), t;
  }
  setX(e, t) {
    return this.normalized && (t = bt(t, this.array)), this.array[e * this.itemSize] = t, this;
  }
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = pi(t, this.array)), t;
  }
  setY(e, t) {
    return this.normalized && (t = bt(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
  }
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = pi(t, this.array)), t;
  }
  setZ(e, t) {
    return this.normalized && (t = bt(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
  }
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = pi(t, this.array)), t;
  }
  setW(e, t) {
    return this.normalized && (t = bt(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
  }
  setXY(e, t, n) {
    return e *= this.itemSize, this.normalized && (t = bt(t, this.array), n = bt(n, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this;
  }
  setXYZ(e, t, n, r) {
    return e *= this.itemSize, this.normalized && (t = bt(t, this.array), n = bt(n, this.array), r = bt(r, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this;
  }
  setXYZW(e, t, n, r, s) {
    return e *= this.itemSize, this.normalized && (t = bt(t, this.array), n = bt(n, this.array), r = bt(r, this.array), s = bt(s, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this.array[e + 3] = s, this;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const e = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return this.name !== "" && (e.name = this.name), this.usage !== Ea && (e.usage = this.usage), e;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class ko extends en {
  constructor(e, t, n) {
    super(new Uint16Array(e), t, n);
  }
}
class Wo extends en {
  constructor(e, t, n) {
    super(new Uint32Array(e), t, n);
  }
}
class Ft extends en {
  constructor(e, t, n) {
    super(new Float32Array(e), t, n);
  }
}
const dc = new wi(), _i = new D(), Vr = new D();
class ia {
  constructor(e = new D(), t = -1) {
    this.isSphere = !0, this.center = e, this.radius = t;
  }
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  setFromPoints(e, t) {
    const n = this.center;
    t !== void 0 ? n.copy(t) : dc.setFromPoints(e).getCenter(n);
    let r = 0;
    for (let s = 0, a = e.length; s < a; s++)
      r = Math.max(r, n.distanceToSquared(e[s]));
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
    const n = this.center.distanceToSquared(e);
    return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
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
    _i.subVectors(e, this.center);
    const t = _i.lengthSq();
    if (t > this.radius * this.radius) {
      const n = Math.sqrt(t), r = (n - this.radius) * 0.5;
      this.center.addScaledVector(_i, r / n), this.radius += r;
    }
    return this;
  }
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === !0 ? this.radius = Math.max(this.radius, e.radius) : (Vr.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(_i.copy(e.center).add(Vr)), this.expandByPoint(_i.copy(e.center).sub(Vr))), this);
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
let pc = 0;
const It = new ft(), Gr = new Ut(), ni = new D(), Pt = new wi(), vi = new wi(), gt = new D();
class rn extends kn {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: pc++ }), this.uuid = Ri(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {}, this._transformed = !1;
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (Yl(e) ? Wo : ko)(e, 1) : this.index = e, this;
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
  addGroup(e, t, n = 0) {
    this.groups.push({ start: e, count: t, materialIndex: n });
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
    const n = this.attributes.normal;
    if (n !== void 0) {
      const s = new De().getNormalMatrix(e);
      n.applyNormalMatrix(s), n.needsUpdate = !0;
    }
    const r = this.attributes.tangent;
    return r !== void 0 && (r.transformDirection(e), r.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = !0, this;
  }
  applyQuaternion(e) {
    return It.makeRotationFromQuaternion(e), this.applyMatrix4(It), this;
  }
  rotateX(e) {
    return It.makeRotationX(e), this.applyMatrix4(It), this;
  }
  rotateY(e) {
    return It.makeRotationY(e), this.applyMatrix4(It), this;
  }
  rotateZ(e) {
    return It.makeRotationZ(e), this.applyMatrix4(It), this;
  }
  translate(e, t, n) {
    return It.makeTranslation(e, t, n), this.applyMatrix4(It), this;
  }
  scale(e, t, n) {
    return It.makeScale(e, t, n), this.applyMatrix4(It), this;
  }
  lookAt(e) {
    return Gr.lookAt(e), Gr.updateMatrix(), this.applyMatrix4(Gr.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(ni).negate(), this.translate(ni.x, ni.y, ni.z), this;
  }
  setFromPoints(e) {
    const t = this.getAttribute("position");
    if (t === void 0) {
      const n = [];
      for (let r = 0, s = e.length; r < s; r++) {
        const a = e[r];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new Ft(n, 3));
    } else {
      const n = Math.min(e.length, t.count);
      for (let r = 0; r < n; r++) {
        const s = e[r];
        t.setXYZ(r, s.x, s.y, s.z || 0);
      }
      e.length > t.count && Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new wi());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new D(-1 / 0, -1 / 0, -1 / 0), new D(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t)
        for (let n = 0, r = t.length; n < r; n++) {
          const s = t[n];
          Pt.setFromBufferAttribute(s), this.morphTargetsRelative ? (gt.addVectors(this.boundingBox.min, Pt.min), this.boundingBox.expandByPoint(gt), gt.addVectors(this.boundingBox.max, Pt.max), this.boundingBox.expandByPoint(gt)) : (this.boundingBox.expandByPoint(Pt.min), this.boundingBox.expandByPoint(Pt.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new ia());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new D(), 1 / 0);
      return;
    }
    if (e) {
      const n = this.boundingSphere.center;
      if (Pt.setFromBufferAttribute(e), t)
        for (let s = 0, a = t.length; s < a; s++) {
          const o = t[s];
          vi.setFromBufferAttribute(o), this.morphTargetsRelative ? (gt.addVectors(Pt.min, vi.min), Pt.expandByPoint(gt), gt.addVectors(Pt.max, vi.max), Pt.expandByPoint(gt)) : (Pt.expandByPoint(vi.min), Pt.expandByPoint(vi.max));
        }
      Pt.getCenter(n);
      let r = 0;
      for (let s = 0, a = e.count; s < a; s++)
        gt.fromBufferAttribute(e, s), r = Math.max(r, n.distanceToSquared(gt));
      if (t)
        for (let s = 0, a = t.length; s < a; s++) {
          const o = t[s], c = this.morphTargetsRelative;
          for (let l = 0, u = o.count; l < u; l++)
            gt.fromBufferAttribute(o, l), c && (ni.fromBufferAttribute(e, l), gt.add(ni)), r = Math.max(r, n.distanceToSquared(gt));
        }
      this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = t.position, r = t.normal, s = t.uv;
    let a = this.getAttribute("tangent");
    (a === void 0 || a.count !== n.count) && (a = new en(new Float32Array(4 * n.count), 4), this.setAttribute("tangent", a));
    const o = [], c = [];
    for (let _ = 0; _ < n.count; _++)
      o[_] = new D(), c[_] = new D();
    const l = new D(), u = new D(), m = new D(), h = new we(), p = new we(), v = new we(), E = new D(), g = new D();
    function f(_, y, I) {
      l.fromBufferAttribute(n, _), u.fromBufferAttribute(n, y), m.fromBufferAttribute(n, I), h.fromBufferAttribute(s, _), p.fromBufferAttribute(s, y), v.fromBufferAttribute(s, I), u.sub(l), m.sub(l), p.sub(h), v.sub(h);
      const P = 1 / (p.x * v.y - v.x * p.y);
      isFinite(P) && (E.copy(u).multiplyScalar(v.y).addScaledVector(m, -p.y).multiplyScalar(P), g.copy(m).multiplyScalar(p.x).addScaledVector(u, -v.x).multiplyScalar(P), o[_].add(E), o[y].add(E), o[I].add(E), c[_].add(g), c[y].add(g), c[I].add(g));
    }
    let R = this.groups;
    R.length === 0 && (R = [{ start: 0, count: e.count }]);
    for (let _ = 0, y = R.length; _ < y; ++_) {
      const I = R[_], P = I.start, F = I.count;
      for (let q = P, Y = P + F; q < Y; q += 3)
        f(e.getX(q + 0), e.getX(q + 1), e.getX(q + 2));
    }
    const b = new D(), S = new D(), A = new D(), T = new D();
    function w(_) {
      A.fromBufferAttribute(r, _), T.copy(A);
      const y = o[_];
      b.copy(y), b.sub(A.multiplyScalar(A.dot(y))).normalize(), S.crossVectors(T, y);
      const P = S.dot(c[_]) < 0 ? -1 : 1;
      a.setXYZW(_, b.x, b.y, b.z, P);
    }
    for (let _ = 0, y = R.length; _ < y; ++_) {
      const I = R[_], P = I.start, F = I.count;
      for (let q = P, Y = P + F; q < Y; q += 3)
        w(e.getX(q + 0)), w(e.getX(q + 1)), w(e.getX(q + 2));
    }
    this._transformed = !0;
  }
  computeVertexNormals() {
    const e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0 || n.count !== t.count)
        n = new en(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let h = 0, p = n.count; h < p; h++)
          n.setXYZ(h, 0, 0, 0);
      const r = new D(), s = new D(), a = new D(), o = new D(), c = new D(), l = new D(), u = new D(), m = new D();
      if (e)
        for (let h = 0, p = e.count; h < p; h += 3) {
          const v = e.getX(h + 0), E = e.getX(h + 1), g = e.getX(h + 2);
          r.fromBufferAttribute(t, v), s.fromBufferAttribute(t, E), a.fromBufferAttribute(t, g), u.subVectors(a, s), m.subVectors(r, s), u.cross(m), o.fromBufferAttribute(n, v), c.fromBufferAttribute(n, E), l.fromBufferAttribute(n, g), o.add(u), c.add(u), l.add(u), n.setXYZ(v, o.x, o.y, o.z), n.setXYZ(E, c.x, c.y, c.z), n.setXYZ(g, l.x, l.y, l.z);
        }
      else
        for (let h = 0, p = t.count; h < p; h += 3)
          r.fromBufferAttribute(t, h + 0), s.fromBufferAttribute(t, h + 1), a.fromBufferAttribute(t, h + 2), u.subVectors(a, s), m.subVectors(r, s), u.cross(m), n.setXYZ(h + 0, u.x, u.y, u.z), n.setXYZ(h + 1, u.x, u.y, u.z), n.setXYZ(h + 2, u.x, u.y, u.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let t = 0, n = e.count; t < n; t++)
      gt.fromBufferAttribute(e, t), gt.normalize(), e.setXYZ(t, gt.x, gt.y, gt.z);
  }
  toNonIndexed() {
    function e(o, c) {
      const l = o.array, u = o.itemSize, m = o.normalized, h = new l.constructor(c.length * u);
      let p = 0, v = 0;
      for (let E = 0, g = c.length; E < g; E++) {
        o.isInterleavedBufferAttribute ? p = c[E] * o.data.stride + o.offset : p = c[E] * u;
        for (let f = 0; f < u; f++)
          h[v++] = l[p++];
      }
      return new en(h, u, m);
    }
    if (this.index === null)
      return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const t = new rn(), n = this.index.array, r = this.attributes;
    for (const o in r) {
      const c = r[o], l = e(c, n);
      t.setAttribute(o, l);
    }
    const s = this.morphAttributes;
    for (const o in s) {
      const c = [], l = s[o];
      for (let u = 0, m = l.length; u < m; u++) {
        const h = l[u], p = e(h, n);
        c.push(p);
      }
      t.morphAttributes[o] = c;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    const a = this.groups;
    for (let o = 0, c = a.length; o < c; o++) {
      const l = a[o];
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
    const n = this.attributes;
    for (const c in n) {
      const l = n[c];
      e.data.attributes[c] = l.toJSON(e.data);
    }
    const r = {};
    let s = !1;
    for (const c in this.morphAttributes) {
      const l = this.morphAttributes[c], u = [];
      for (let m = 0, h = l.length; m < h; m++) {
        const p = l[m];
        u.push(p.toJSON(e.data));
      }
      u.length > 0 && (r[c] = u, s = !0);
    }
    s && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
    const a = this.groups;
    a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
    const o = this.boundingSphere;
    return o !== null && (e.data.boundingSphere = o.toJSON()), e;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const t = {};
    this.name = e.name;
    const n = e.index;
    n !== null && this.setIndex(n.clone());
    const r = e.attributes;
    for (const l in r) {
      const u = r[l];
      this.setAttribute(l, u.clone(t));
    }
    const s = e.morphAttributes;
    for (const l in s) {
      const u = [], m = s[l];
      for (let h = 0, p = m.length; h < p; h++)
        u.push(m[h].clone(t));
      this.morphAttributes[l] = u;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const a = e.groups;
    for (let l = 0, u = a.length; l < u; l++) {
      const m = a[l];
      this.addGroup(m.start, m.count, m.materialIndex);
    }
    const o = e.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    const c = e.boundingSphere;
    return c !== null && (this.boundingSphere = c.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this._transformed = e._transformed, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
let mc = 0;
class pr extends kn {
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: mc++ }), this.uuid = Ri(), this.name = "", this.type = "Material", this.blending = zn, this.side = mn, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = is, this.blendDst = rs, this.blendEquation = Nn, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Xe(0, 0, 0), this.blendAlpha = 0, this.depthFunc = li, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = xa, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = qn, this.stencilZFail = qn, this.stencilZPass = qn, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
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
        const n = e[t];
        if (n === void 0) {
          Re(`Material: parameter '${t}' has value of undefined.`);
          continue;
        }
        const r = this[t];
        if (r === void 0) {
          Re(`Material: '${t}' is not a property of THREE.${this.type}.`);
          continue;
        }
        r && r.isColor ? r.set(n) : r && r.isVector2 && n && n.isVector2 || r && r.isEuler && n && n.isEuler || r && r.isVector3 && n && n.isVector3 ? r.copy(n) : this[t] = n;
      }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    t && (e = { textures: {}, images: {} });
    const n = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== zn && (n.blending = this.blending), this.side !== mn && (n.side = this.side), this.vertexColors === !0 && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = !0), this.blendSrc !== is && (n.blendSrc = this.blendSrc), this.blendDst !== rs && (n.blendDst = this.blendDst), this.blendEquation !== Nn && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== li && (n.depthFunc = this.depthFunc), this.depthTest === !1 && (n.depthTest = this.depthTest), this.depthWrite === !1 && (n.depthWrite = this.depthWrite), this.colorWrite === !1 && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== xa && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== qn && (n.stencilFail = this.stencilFail), this.stencilZFail !== qn && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== qn && (n.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === !0 && (n.alphaHash = !0), this.alphaToCoverage === !0 && (n.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0), this.forceSinglePass === !0 && (n.forceSinglePass = !0), this.allowOverride === !1 && (n.allowOverride = !1), this.wireframe === !0 && (n.wireframe = !0), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (n.flatShading = !0), this.visible === !1 && (n.visible = !1), this.toneMapped === !1 && (n.toneMapped = !1), this.fog === !1 && (n.fog = !1), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function r(s) {
      const a = [];
      for (const o in s) {
        const c = s[o];
        delete c.metadata, a.push(c);
      }
      return a;
    }
    if (t) {
      const s = r(e.textures), a = r(e.images);
      s.length > 0 && (n.textures = s), a.length > 0 && (n.images = a);
    }
    return n;
  }
  fromJSON(e, t) {
    if (e.uuid !== void 0 && (this.uuid = e.uuid), e.name !== void 0 && (this.name = e.name), e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color), e.roughness !== void 0 && (this.roughness = e.roughness), e.metalness !== void 0 && (this.metalness = e.metalness), e.sheen !== void 0 && (this.sheen = e.sheen), e.sheenColor !== void 0 && (this.sheenColor = new Xe().setHex(e.sheenColor)), e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness), e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive), e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular), e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity), e.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e.specularColor), e.shininess !== void 0 && (this.shininess = e.shininess), e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat), e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness), e.dispersion !== void 0 && (this.dispersion = e.dispersion), e.iridescence !== void 0 && (this.iridescence = e.iridescence), e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR), e.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessRange = e.iridescenceThicknessRange), e.transmission !== void 0 && (this.transmission = e.transmission), e.thickness !== void 0 && (this.thickness = e.thickness), e.attenuationDistance !== void 0 && (this.attenuationDistance = e.attenuationDistance), e.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(e.attenuationColor), e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy), e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation), e.fog !== void 0 && (this.fog = e.fog), e.flatShading !== void 0 && (this.flatShading = e.flatShading), e.blending !== void 0 && (this.blending = e.blending), e.combine !== void 0 && (this.combine = e.combine), e.side !== void 0 && (this.side = e.side), e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide), e.opacity !== void 0 && (this.opacity = e.opacity), e.transparent !== void 0 && (this.transparent = e.transparent), e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest), e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash), e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc), e.depthTest !== void 0 && (this.depthTest = e.depthTest), e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite), e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite), e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc), e.blendDst !== void 0 && (this.blendDst = e.blendDst), e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation), e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha), e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha), e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha), e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor), e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha), e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask), e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc), e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef), e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask), e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail), e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail), e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass), e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite), e.wireframe !== void 0 && (this.wireframe = e.wireframe), e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth), e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap), e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin), e.rotation !== void 0 && (this.rotation = e.rotation), e.linewidth !== void 0 && (this.linewidth = e.linewidth), e.dashSize !== void 0 && (this.dashSize = e.dashSize), e.gapSize !== void 0 && (this.gapSize = e.gapSize), e.scale !== void 0 && (this.scale = e.scale), e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset), e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor), e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits), e.dithering !== void 0 && (this.dithering = e.dithering), e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage), e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha), e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass), e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride), e.visible !== void 0 && (this.visible = e.visible), e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped), e.userData !== void 0 && (this.userData = e.userData), e.vertexColors !== void 0 && (typeof e.vertexColors == "number" ? this.vertexColors = e.vertexColors > 0 : this.vertexColors = e.vertexColors), e.size !== void 0 && (this.size = e.size), e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation), e.map !== void 0 && (this.map = t[e.map] || null), e.matcap !== void 0 && (this.matcap = t[e.matcap] || null), e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null), e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null), e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale), e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null), e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType), e.normalScale !== void 0) {
      let n = e.normalScale;
      Array.isArray(n) === !1 && (n = [n, n]), this.normalScale = new we().fromArray(n);
    }
    return e.displacementMap !== void 0 && (this.displacementMap = t[e.displacementMap] || null), e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale), e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias), e.roughnessMap !== void 0 && (this.roughnessMap = t[e.roughnessMap] || null), e.metalnessMap !== void 0 && (this.metalnessMap = t[e.metalnessMap] || null), e.emissiveMap !== void 0 && (this.emissiveMap = t[e.emissiveMap] || null), e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity), e.specularMap !== void 0 && (this.specularMap = t[e.specularMap] || null), e.specularIntensityMap !== void 0 && (this.specularIntensityMap = t[e.specularIntensityMap] || null), e.specularColorMap !== void 0 && (this.specularColorMap = t[e.specularColorMap] || null), e.envMap !== void 0 && (this.envMap = t[e.envMap] || null), e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation), e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity), e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity), e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio), e.lightMap !== void 0 && (this.lightMap = t[e.lightMap] || null), e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity), e.aoMap !== void 0 && (this.aoMap = t[e.aoMap] || null), e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity), e.gradientMap !== void 0 && (this.gradientMap = t[e.gradientMap] || null), e.clearcoatMap !== void 0 && (this.clearcoatMap = t[e.clearcoatMap] || null), e.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null), e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null), e.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new we().fromArray(e.clearcoatNormalScale)), e.iridescenceMap !== void 0 && (this.iridescenceMap = t[e.iridescenceMap] || null), e.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null), e.transmissionMap !== void 0 && (this.transmissionMap = t[e.transmissionMap] || null), e.thicknessMap !== void 0 && (this.thicknessMap = t[e.thicknessMap] || null), e.anisotropyMap !== void 0 && (this.anisotropyMap = t[e.anisotropyMap] || null), e.sheenColorMap !== void 0 && (this.sheenColorMap = t[e.sheenColorMap] || null), e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
    const t = e.clippingPlanes;
    let n = null;
    if (t !== null) {
      const r = t.length;
      n = new Array(r);
      for (let s = 0; s !== r; ++s)
        n[s] = t[s].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.allowOverride = e.allowOverride, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
}
const hn = new D(), Hr = new D(), Gi = new D(), An = new D(), kr = new D(), Hi = new D(), Wr = new D();
class gc {
  constructor(e = new D(), t = new D(0, 0, -1)) {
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
    return this.origin.copy(this.at(e, hn)), this;
  }
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    const n = t.dot(this.direction);
    return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  distanceSqToPoint(e) {
    const t = hn.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (hn.copy(this.origin).addScaledVector(this.direction, t), hn.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, n, r) {
    Hr.copy(e).add(t).multiplyScalar(0.5), Gi.copy(t).sub(e).normalize(), An.copy(this.origin).sub(Hr);
    const s = e.distanceTo(t) * 0.5, a = -this.direction.dot(Gi), o = An.dot(this.direction), c = -An.dot(Gi), l = An.lengthSq(), u = Math.abs(1 - a * a);
    let m, h, p, v;
    if (u > 0)
      if (m = a * c - o, h = a * o - c, v = s * u, m >= 0)
        if (h >= -v)
          if (h <= v) {
            const E = 1 / u;
            m *= E, h *= E, p = m * (m + a * h + 2 * o) + h * (a * m + h + 2 * c) + l;
          } else
            h = s, m = Math.max(0, -(a * h + o)), p = -m * m + h * (h + 2 * c) + l;
        else
          h = -s, m = Math.max(0, -(a * h + o)), p = -m * m + h * (h + 2 * c) + l;
      else
        h <= -v ? (m = Math.max(0, -(-a * s + o)), h = m > 0 ? -s : Math.min(Math.max(-s, -c), s), p = -m * m + h * (h + 2 * c) + l) : h <= v ? (m = 0, h = Math.min(Math.max(-s, -c), s), p = h * (h + 2 * c) + l) : (m = Math.max(0, -(a * s + o)), h = m > 0 ? s : Math.min(Math.max(-s, -c), s), p = -m * m + h * (h + 2 * c) + l);
    else
      h = a > 0 ? -s : s, m = Math.max(0, -(a * h + o)), p = -m * m + h * (h + 2 * c) + l;
    return n && n.copy(this.origin).addScaledVector(this.direction, m), r && r.copy(Hr).addScaledVector(Gi, h), p;
  }
  intersectSphere(e, t) {
    hn.subVectors(e.center, this.origin);
    const n = hn.dot(this.direction), r = hn.dot(hn) - n * n, s = e.radius * e.radius;
    if (r > s) return null;
    const a = Math.sqrt(s - r), o = n - a, c = n + a;
    return c < 0 ? null : o < 0 ? this.at(c, t) : this.at(o, t);
  }
  intersectsSphere(e) {
    return e.radius < 0 ? !1 : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  distanceToPlane(e) {
    const t = e.normal.dot(this.direction);
    if (t === 0)
      return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    const n = -(this.origin.dot(e.normal) + e.constant) / t;
    return n >= 0 ? n : null;
  }
  intersectPlane(e, t) {
    const n = this.distanceToPlane(e);
    return n === null ? null : this.at(n, t);
  }
  intersectsPlane(e) {
    const t = e.distanceToPoint(this.origin);
    return t === 0 || e.normal.dot(this.direction) * t < 0;
  }
  intersectBox(e, t) {
    let n, r, s, a, o, c;
    const l = 1 / this.direction.x, u = 1 / this.direction.y, m = 1 / this.direction.z, h = this.origin;
    return l >= 0 ? (n = (e.min.x - h.x) * l, r = (e.max.x - h.x) * l) : (n = (e.max.x - h.x) * l, r = (e.min.x - h.x) * l), u >= 0 ? (s = (e.min.y - h.y) * u, a = (e.max.y - h.y) * u) : (s = (e.max.y - h.y) * u, a = (e.min.y - h.y) * u), n > a || s > r || ((s > n || isNaN(n)) && (n = s), (a < r || isNaN(r)) && (r = a), m >= 0 ? (o = (e.min.z - h.z) * m, c = (e.max.z - h.z) * m) : (o = (e.max.z - h.z) * m, c = (e.min.z - h.z) * m), n > c || o > r) || ((o > n || n !== n) && (n = o), (c < r || r !== r) && (r = c), r < 0) ? null : this.at(n >= 0 ? n : r, t);
  }
  intersectsBox(e) {
    return this.intersectBox(e, hn) !== null;
  }
  intersectTriangle(e, t, n, r, s) {
    kr.subVectors(t, e), Hi.subVectors(n, e), Wr.crossVectors(kr, Hi);
    let a = this.direction.dot(Wr), o;
    if (a > 0) {
      if (r) return null;
      o = 1;
    } else if (a < 0)
      o = -1, a = -a;
    else
      return null;
    An.subVectors(this.origin, e);
    const c = o * this.direction.dot(Hi.crossVectors(An, Hi));
    if (c < 0)
      return null;
    const l = o * this.direction.dot(kr.cross(An));
    if (l < 0 || c + l > a)
      return null;
    const u = -o * An.dot(Wr);
    return u < 0 ? null : this.at(u / a, s);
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
class Xo extends pr {
  constructor(e) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new Xe(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Hn(), this.combine = _o, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}
const Oa = new ft(), Un = new gc(), ki = new ia(), Ba = new D(), Wi = new D(), Xi = new D(), qi = new D(), Xr = new D(), Yi = new D(), za = new D(), Ki = new D();
class nn extends Ut {
  constructor(e = new rn(), t = new Xo()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      const r = t[n[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, a = r.length; s < a; s++) {
          const o = r[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = s;
        }
      }
    }
  }
  getVertexPosition(e, t) {
    const n = this.geometry, r = n.attributes.position, s = n.morphAttributes.position, a = n.morphTargetsRelative;
    t.fromBufferAttribute(r, e);
    const o = this.morphTargetInfluences;
    if (s && o) {
      Yi.set(0, 0, 0);
      for (let c = 0, l = s.length; c < l; c++) {
        const u = o[c], m = s[c];
        u !== 0 && (Xr.fromBufferAttribute(m, e), a ? Yi.addScaledVector(Xr, u) : Yi.addScaledVector(Xr.sub(t), u));
      }
      t.add(Yi);
    }
    return t;
  }
  raycast(e, t) {
    const n = this.geometry, r = this.material, s = this.matrixWorld;
    r !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), ki.copy(n.boundingSphere), ki.applyMatrix4(s), Un.copy(e.ray).recast(e.near), !(ki.containsPoint(Un.origin) === !1 && (Un.intersectSphere(ki, Ba) === null || Un.origin.distanceToSquared(Ba) > (e.far - e.near) ** 2)) && (Oa.copy(s).invert(), Un.copy(e.ray).applyMatrix4(Oa), !(n.boundingBox !== null && Un.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(e, t, Un)));
  }
  _computeIntersections(e, t, n) {
    let r;
    const s = this.geometry, a = this.material, o = s.index, c = s.attributes.position, l = s.attributes.uv, u = s.attributes.uv1, m = s.attributes.normal, h = s.groups, p = s.drawRange;
    if (o !== null)
      if (Array.isArray(a))
        for (let v = 0, E = h.length; v < E; v++) {
          const g = h[v], f = a[g.materialIndex], R = Math.max(g.start, p.start), b = Math.min(o.count, Math.min(g.start + g.count, p.start + p.count));
          for (let S = R, A = b; S < A; S += 3) {
            const T = o.getX(S), w = o.getX(S + 1), _ = o.getX(S + 2);
            r = Zi(this, f, e, n, l, u, m, T, w, _), r && (r.faceIndex = Math.floor(S / 3), r.face.materialIndex = g.materialIndex, t.push(r));
          }
        }
      else {
        const v = Math.max(0, p.start), E = Math.min(o.count, p.start + p.count);
        for (let g = v, f = E; g < f; g += 3) {
          const R = o.getX(g), b = o.getX(g + 1), S = o.getX(g + 2);
          r = Zi(this, a, e, n, l, u, m, R, b, S), r && (r.faceIndex = Math.floor(g / 3), t.push(r));
        }
      }
    else if (c !== void 0)
      if (Array.isArray(a))
        for (let v = 0, E = h.length; v < E; v++) {
          const g = h[v], f = a[g.materialIndex], R = Math.max(g.start, p.start), b = Math.min(c.count, Math.min(g.start + g.count, p.start + p.count));
          for (let S = R, A = b; S < A; S += 3) {
            const T = S, w = S + 1, _ = S + 2;
            r = Zi(this, f, e, n, l, u, m, T, w, _), r && (r.faceIndex = Math.floor(S / 3), r.face.materialIndex = g.materialIndex, t.push(r));
          }
        }
      else {
        const v = Math.max(0, p.start), E = Math.min(c.count, p.start + p.count);
        for (let g = v, f = E; g < f; g += 3) {
          const R = g, b = g + 1, S = g + 2;
          r = Zi(this, a, e, n, l, u, m, R, b, S), r && (r.faceIndex = Math.floor(g / 3), t.push(r));
        }
      }
  }
}
function _c(i, e, t, n, r, s, a, o) {
  let c;
  if (e.side === Rt ? c = n.intersectTriangle(a, s, r, !0, o) : c = n.intersectTriangle(r, s, a, e.side === mn, o), c === null) return null;
  Ki.copy(o), Ki.applyMatrix4(i.matrixWorld);
  const l = t.ray.origin.distanceTo(Ki);
  return l < t.near || l > t.far ? null : { distance: l, point: Ki.clone(), object: i };
}
function Zi(i, e, t, n, r, s, a, o, c, l) {
  i.getVertexPosition(o, Wi), i.getVertexPosition(c, Xi), i.getVertexPosition(l, qi);
  const u = _c(i, e, t, n, Wi, Xi, qi, za);
  if (u) {
    const m = new D();
    Gt.getBarycoord(za, Wi, Xi, qi, m), r && (u.uv = Gt.getInterpolatedAttribute(r, o, c, l, m, new we())), s && (u.uv1 = Gt.getInterpolatedAttribute(s, o, c, l, m, new we())), a && (u.normal = Gt.getInterpolatedAttribute(a, o, c, l, m, new D()), u.normal.dot(n.direction) > 0 && u.normal.multiplyScalar(-1));
    const h = { a: o, b: c, c: l, normal: new D(), materialIndex: 0 };
    Gt.getNormal(Wi, Xi, qi, h.normal), u.face = h, u.barycoord = m;
  }
  return u;
}
class vc extends Tt {
  constructor(e = null, t = 1, n = 1, r, s, a, o, c, l = vt, u = vt, m, h) {
    super(null, a, o, c, l, u, r, s, m, h), this.isDataTexture = !0, this.image = { data: e, width: t, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
const qr = new D(), Mc = new D(), Sc = new De();
class In {
  constructor(e = new D(1, 0, 0), t = 0) {
    this.isPlane = !0, this.normal = e, this.constant = t;
  }
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  setComponents(e, t, n, r) {
    return this.normal.set(e, t, n), this.constant = r, this;
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, t, n) {
    const r = qr.subVectors(n, t).cross(Mc.subVectors(e, t)).normalize();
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
  intersectLine(e, t, n = !0) {
    const r = e.delta(qr), s = this.normal.dot(r);
    if (s === 0)
      return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    const a = -(e.start.dot(this.normal) + this.constant) / s;
    return n === !0 && (a < 0 || a > 1) ? null : t.copy(e.start).addScaledVector(r, a);
  }
  intersectsLine(e) {
    const t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
    return t < 0 && n > 0 || n < 0 && t > 0;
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
    const n = t || Sc.getNormalMatrix(e), r = this.coplanarPoint(qr).applyMatrix4(e), s = this.normal.applyMatrix3(n).normalize();
    return this.constant = -r.dot(s), this;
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
const Dn = new ia(), xc = new we(0.5, 0.5), Ji = new D();
class qo {
  constructor(e = new In(), t = new In(), n = new In(), r = new In(), s = new In(), a = new In()) {
    this.planes = [e, t, n, r, s, a];
  }
  set(e, t, n, r, s, a) {
    const o = this.planes;
    return o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(r), o[4].copy(s), o[5].copy(a), this;
  }
  copy(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++)
      t[n].copy(e.planes[n]);
    return this;
  }
  setFromProjectionMatrix(e, t = $t, n = !1) {
    const r = this.planes, s = e.elements, a = s[0], o = s[1], c = s[2], l = s[3], u = s[4], m = s[5], h = s[6], p = s[7], v = s[8], E = s[9], g = s[10], f = s[11], R = s[12], b = s[13], S = s[14], A = s[15];
    if (r[0].setComponents(l - a, p - u, f - v, A - R).normalize(), r[1].setComponents(l + a, p + u, f + v, A + R).normalize(), r[2].setComponents(l + o, p + m, f + E, A + b).normalize(), r[3].setComponents(l - o, p - m, f - E, A - b).normalize(), n)
      r[4].setComponents(c, h, g, S).normalize(), r[5].setComponents(l - c, p - h, f - g, A - S).normalize();
    else if (r[4].setComponents(l - c, p - h, f - g, A - S).normalize(), t === $t)
      r[5].setComponents(l + c, p + h, f + g, A + S).normalize();
    else if (t === ur)
      r[5].setComponents(c, h, g, S).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0)
      e.boundingSphere === null && e.computeBoundingSphere(), Dn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      const t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), Dn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(Dn);
  }
  intersectsSprite(e) {
    Dn.center.set(0, 0, 0);
    const t = xc.distanceTo(e.center);
    return Dn.radius = 0.7071067811865476 + t, Dn.applyMatrix4(e.matrixWorld), this.intersectsSphere(Dn);
  }
  intersectsSphere(e) {
    const t = this.planes, n = e.center, r = -e.radius;
    for (let s = 0; s < 6; s++)
      if (t[s].distanceToPoint(n) < r)
        return !1;
    return !0;
  }
  intersectsBox(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++) {
      const r = t[n];
      if (Ji.x = r.normal.x > 0 ? e.max.x : e.min.x, Ji.y = r.normal.y > 0 ? e.max.y : e.min.y, Ji.z = r.normal.z > 0 ? e.max.z : e.min.z, r.distanceToPoint(Ji) < 0)
        return !1;
    }
    return !0;
  }
  containsPoint(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++)
      if (t[n].distanceToPoint(e) < 0)
        return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class Yo extends Tt {
  constructor(e = [], t = Vn, n, r, s, a, o, c, l, u) {
    super(e, t, n, r, s, a, o, c, l, u), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class hi extends Tt {
  constructor(e, t, n = tn, r, s, a, o = vt, c = vt, l, u = _n, m = 1) {
    if (u !== _n && u !== Bn)
      throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    const h = { width: e, height: t, depth: m };
    super(h, r, s, a, o, c, u, n, l), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new na(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
  }
}
class Ec extends hi {
  constructor(e, t = tn, n = Vn, r, s, a = vt, o = vt, c, l = _n) {
    const u = { width: e, height: e, depth: 1 }, m = [u, u, u, u, u, u];
    super(e, e, t, n, r, s, a, o, c, l), this.image = m, this.isCubeDepthTexture = !0, this.isCubeTexture = !0;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class Ko extends Tt {
  constructor(e = null) {
    super(), this.sourceTexture = e, this.isExternalTexture = !0;
  }
  copy(e) {
    return super.copy(e), this.sourceTexture = e.sourceTexture, this;
  }
}
class Ci extends rn {
  constructor(e = 1, t = 1, n = 1, r = 1, s = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: e, height: t, depth: n, widthSegments: r, heightSegments: s, depthSegments: a };
    const o = this;
    r = Math.floor(r), s = Math.floor(s), a = Math.floor(a);
    const c = [], l = [], u = [], m = [];
    let h = 0, p = 0;
    v("z", "y", "x", -1, -1, n, t, e, a, s, 0), v("z", "y", "x", 1, -1, n, t, -e, a, s, 1), v("x", "z", "y", 1, 1, e, n, t, r, a, 2), v("x", "z", "y", 1, -1, e, n, -t, r, a, 3), v("x", "y", "z", 1, -1, e, t, n, r, s, 4), v("x", "y", "z", -1, -1, e, t, -n, r, s, 5), this.setIndex(c), this.setAttribute("position", new Ft(l, 3)), this.setAttribute("normal", new Ft(u, 3)), this.setAttribute("uv", new Ft(m, 2));
    function v(E, g, f, R, b, S, A, T, w, _, y) {
      const I = S / w, P = A / _, F = S / 2, q = A / 2, Y = T / 2, O = w + 1, k = _ + 1;
      let H = 0, $ = 0;
      const j = new D();
      for (let le = 0; le < k; le++) {
        const ce = le * P - q;
        for (let me = 0; me < O; me++) {
          const He = me * I - F;
          j[E] = He * R, j[g] = ce * b, j[f] = Y, l.push(j.x, j.y, j.z), j[E] = 0, j[g] = 0, j[f] = T > 0 ? 1 : -1, u.push(j.x, j.y, j.z), m.push(me / w), m.push(1 - le / _), H += 1;
        }
      }
      for (let le = 0; le < _; le++)
        for (let ce = 0; ce < w; ce++) {
          const me = h + ce + O * le, He = h + ce + O * (le + 1), et = h + (ce + 1) + O * (le + 1), ke = h + (ce + 1) + O * le;
          c.push(me, He, ke), c.push(He, et, ke), $ += 6;
        }
      o.addGroup(p, $, y), p += $, h += H;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Ci(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}
class sn {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = !1, this.cacheArcLengths = null;
  }
  getPoint() {
    Re("Curve: .getPoint() not implemented.");
  }
  getPointAt(e, t) {
    const n = this.getUtoTmapping(e);
    return this.getPoint(n, t);
  }
  getPoints(e = 5) {
    const t = [];
    for (let n = 0; n <= e; n++)
      t.push(this.getPoint(n / e));
    return t;
  }
  getSpacedPoints(e = 5) {
    const t = [];
    for (let n = 0; n <= e; n++)
      t.push(this.getPointAt(n / e));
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
    let n, r = this.getPoint(0), s = 0;
    t.push(0);
    for (let a = 1; a <= e; a++)
      n = this.getPoint(a / e), s += n.distanceTo(r), t.push(s), r = n;
    return this.cacheArcLengths = t, t;
  }
  updateArcLengths() {
    this.needsUpdate = !0, this.getLengths();
  }
  getUtoTmapping(e, t = null) {
    const n = this.getLengths();
    let r = 0;
    const s = n.length;
    let a;
    t ? a = t : a = e * n[s - 1];
    let o = 0, c = s - 1, l;
    for (; o <= c; )
      if (r = Math.floor(o + (c - o) / 2), l = n[r] - a, l < 0)
        o = r + 1;
      else if (l > 0)
        c = r - 1;
      else {
        c = r;
        break;
      }
    if (r = c, n[r] === a)
      return r / (s - 1);
    const u = n[r], h = n[r + 1] - u, p = (a - u) / h;
    return (r + p) / (s - 1);
  }
  getTangent(e, t) {
    let r = e - 1e-4, s = e + 1e-4;
    r < 0 && (r = 0), s > 1 && (s = 1);
    const a = this.getPoint(r), o = this.getPoint(s), c = t || (a.isVector2 ? new we() : new D());
    return c.copy(o).sub(a).normalize(), c;
  }
  getTangentAt(e, t) {
    const n = this.getUtoTmapping(e);
    return this.getTangent(n, t);
  }
  computeFrenetFrames(e, t = !1) {
    const n = new D(), r = [], s = [], a = [], o = new D(), c = new ft();
    for (let p = 0; p <= e; p++) {
      const v = p / e;
      r[p] = this.getTangentAt(v, new D());
    }
    s[0] = new D(), a[0] = new D();
    let l = Number.MAX_VALUE;
    const u = Math.abs(r[0].x), m = Math.abs(r[0].y), h = Math.abs(r[0].z);
    u <= l && (l = u, n.set(1, 0, 0)), m <= l && (l = m, n.set(0, 1, 0)), h <= l && n.set(0, 0, 1), o.crossVectors(r[0], n).normalize(), s[0].crossVectors(r[0], o), a[0].crossVectors(r[0], s[0]);
    for (let p = 1; p <= e; p++) {
      if (s[p] = s[p - 1].clone(), a[p] = a[p - 1].clone(), o.crossVectors(r[p - 1], r[p]), o.length() > Number.EPSILON) {
        o.normalize();
        const v = Math.acos(Fe(r[p - 1].dot(r[p]), -1, 1));
        s[p].applyMatrix4(c.makeRotationAxis(o, v));
      }
      a[p].crossVectors(r[p], s[p]);
    }
    if (t === !0) {
      let p = Math.acos(Fe(s[0].dot(s[e]), -1, 1));
      p /= e, r[0].dot(o.crossVectors(s[0], s[e])) > 0 && (p = -p);
      for (let v = 1; v <= e; v++)
        s[v].applyMatrix4(c.makeRotationAxis(r[v], p * v)), a[v].crossVectors(r[v], s[v]);
    }
    return { tangents: r, normals: s, binormals: a };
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
class Zo extends sn {
  constructor(e = 0, t = 0, n = 1, r = 1, s = 0, a = Math.PI * 2, o = !1, c = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = n, this.yRadius = r, this.aStartAngle = s, this.aEndAngle = a, this.aClockwise = o, this.aRotation = c;
  }
  getPoint(e, t = new we()) {
    const n = t, r = Math.PI * 2;
    let s = this.aEndAngle - this.aStartAngle;
    const a = Math.abs(s) < Number.EPSILON;
    for (; s < 0; ) s += r;
    for (; s > r; ) s -= r;
    s < Number.EPSILON && (a ? s = 0 : s = r), this.aClockwise === !0 && !a && (s === r ? s = -r : s = s - r);
    const o = this.aStartAngle + e * s;
    let c = this.aX + this.xRadius * Math.cos(o), l = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      const u = Math.cos(this.aRotation), m = Math.sin(this.aRotation), h = c - this.aX, p = l - this.aY;
      c = h * u - p * m + this.aX, l = h * m + p * u + this.aY;
    }
    return n.set(c, l);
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
class yc extends Zo {
  constructor(e, t, n, r, s, a) {
    super(e, t, n, n, r, s, a), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function ra() {
  let i = 0, e = 0, t = 0, n = 0;
  function r(s, a, o, c) {
    i = s, e = o, t = -3 * s + 3 * a - 2 * o - c, n = 2 * s - 2 * a + o + c;
  }
  return { initCatmullRom: function(s, a, o, c, l) {
    r(a, o, l * (o - s), l * (c - a));
  }, initNonuniformCatmullRom: function(s, a, o, c, l, u, m) {
    let h = (a - s) / l - (o - s) / (l + u) + (o - a) / u, p = (o - a) / u - (c - a) / (u + m) + (c - o) / m;
    h *= u, p *= u, r(a, o, h, p);
  }, calc: function(s) {
    const a = s * s, o = a * s;
    return i + e * s + t * a + n * o;
  } };
}
const Va = new D(), Ga = new D(), Yr = new ra(), Kr = new ra(), Zr = new ra();
class Tc extends sn {
  constructor(e = [], t = !1, n = "centripetal", r = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = n, this.tension = r;
  }
  getPoint(e, t = new D()) {
    const n = t, r = this.points, s = r.length, a = (s - (this.closed ? 0 : 1)) * e;
    let o = Math.floor(a), c = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / s) + 1) * s : c === 0 && o === s - 1 && (o = s - 2, c = 1);
    let l, u;
    this.closed || o > 0 ? l = r[(o - 1) % s] : (Ga.subVectors(r[0], r[1]).add(r[0]), l = Ga);
    const m = r[o % s], h = r[(o + 1) % s];
    if (this.closed || o + 2 < s ? u = r[(o + 2) % s] : (Va.subVectors(r[s - 1], r[s - 2]).add(r[s - 1]), u = Va), this.curveType === "centripetal" || this.curveType === "chordal") {
      const p = this.curveType === "chordal" ? 0.5 : 0.25;
      let v = Math.pow(l.distanceToSquared(m), p), E = Math.pow(m.distanceToSquared(h), p), g = Math.pow(h.distanceToSquared(u), p);
      E < 1e-4 && (E = 1), v < 1e-4 && (v = E), g < 1e-4 && (g = E), Yr.initNonuniformCatmullRom(l.x, m.x, h.x, u.x, v, E, g), Kr.initNonuniformCatmullRom(l.y, m.y, h.y, u.y, v, E, g), Zr.initNonuniformCatmullRom(l.z, m.z, h.z, u.z, v, E, g);
    } else this.curveType === "catmullrom" && (Yr.initCatmullRom(l.x, m.x, h.x, u.x, this.tension), Kr.initCatmullRom(l.y, m.y, h.y, u.y, this.tension), Zr.initCatmullRom(l.z, m.z, h.z, u.z, this.tension));
    return n.set(Yr.calc(c), Kr.calc(c), Zr.calc(c)), n;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      const r = e.points[t];
      this.points.push(r.clone());
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let t = 0, n = this.points.length; t < n; t++) {
      const r = this.points[t];
      e.points.push(r.toArray());
    }
    return e.closed = this.closed, e.curveType = this.curveType, e.tension = this.tension, e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      const r = e.points[t];
      this.points.push(new D().fromArray(r));
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
}
function Ha(i, e, t, n, r) {
  const s = (n - e) * 0.5, a = (r - t) * 0.5, o = i * i, c = i * o;
  return (2 * t - 2 * n + s + a) * c + (-3 * t + 3 * n - 2 * s - a) * o + s * i + t;
}
function Ac(i, e) {
  const t = 1 - i;
  return t * t * e;
}
function bc(i, e) {
  return 2 * (1 - i) * i * e;
}
function Rc(i, e) {
  return i * i * e;
}
function yi(i, e, t, n) {
  return Ac(i, e) + bc(i, t) + Rc(i, n);
}
function wc(i, e) {
  const t = 1 - i;
  return t * t * t * e;
}
function Cc(i, e) {
  const t = 1 - i;
  return 3 * t * t * i * e;
}
function Pc(i, e) {
  return 3 * (1 - i) * i * i * e;
}
function Lc(i, e) {
  return i * i * i * e;
}
function Ti(i, e, t, n, r) {
  return wc(i, e) + Cc(i, t) + Pc(i, n) + Lc(i, r);
}
class Uc extends sn {
  constructor(e = new we(), t = new we(), n = new we(), r = new we()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = r;
  }
  getPoint(e, t = new we()) {
    const n = t, r = this.v0, s = this.v1, a = this.v2, o = this.v3;
    return n.set(Ti(e, r.x, s.x, a.x, o.x), Ti(e, r.y, s.y, a.y, o.y)), n;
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
class Dc extends sn {
  constructor(e = new D(), t = new D(), n = new D(), r = new D()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = r;
  }
  getPoint(e, t = new D()) {
    const n = t, r = this.v0, s = this.v1, a = this.v2, o = this.v3;
    return n.set(Ti(e, r.x, s.x, a.x, o.x), Ti(e, r.y, s.y, a.y, o.y), Ti(e, r.z, s.z, a.z, o.z)), n;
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
class Ic extends sn {
  constructor(e = new we(), t = new we()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new we()) {
    const n = t;
    return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new we()) {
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
class Nc extends sn {
  constructor(e = new D(), t = new D()) {
    super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new D()) {
    const n = t;
    return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new D()) {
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
class Fc extends sn {
  constructor(e = new we(), t = new we(), n = new we()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n;
  }
  getPoint(e, t = new we()) {
    const n = t, r = this.v0, s = this.v1, a = this.v2;
    return n.set(yi(e, r.x, s.x, a.x), yi(e, r.y, s.y, a.y)), n;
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
class Jo extends sn {
  constructor(e = new D(), t = new D(), n = new D()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n;
  }
  getPoint(e, t = new D()) {
    const n = t, r = this.v0, s = this.v1, a = this.v2;
    return n.set(yi(e, r.x, s.x, a.x), yi(e, r.y, s.y, a.y), yi(e, r.z, s.z, a.z)), n;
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
class Oc extends sn {
  constructor(e = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = e;
  }
  getPoint(e, t = new we()) {
    const n = t, r = this.points, s = (r.length - 1) * e, a = Math.floor(s), o = s - a, c = r[a === 0 ? a : a - 1], l = r[a], u = r[a > r.length - 2 ? r.length - 1 : a + 1], m = r[a > r.length - 3 ? r.length - 1 : a + 2];
    return n.set(Ha(o, c.x, l.x, u.x, m.x), Ha(o, c.y, l.y, u.y, m.y)), n;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      const r = e.points[t];
      this.points.push(r.clone());
    }
    return this;
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let t = 0, n = this.points.length; t < n; t++) {
      const r = this.points[t];
      e.points.push(r.toArray());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      const r = e.points[t];
      this.points.push(new we().fromArray(r));
    }
    return this;
  }
}
var Bc = Object.freeze({ __proto__: null, ArcCurve: yc, CatmullRomCurve3: Tc, CubicBezierCurve: Uc, CubicBezierCurve3: Dc, EllipseCurve: Zo, LineCurve: Ic, LineCurve3: Nc, QuadraticBezierCurve: Fc, QuadraticBezierCurve3: Jo, SplineCurve: Oc });
class mr extends rn {
  constructor(e = 1, t = 1, n = 1, r = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: e, height: t, widthSegments: n, heightSegments: r };
    const s = e / 2, a = t / 2, o = Math.floor(n), c = Math.floor(r), l = o + 1, u = c + 1, m = e / o, h = t / c, p = [], v = [], E = [], g = [];
    for (let f = 0; f < u; f++) {
      const R = f * h - a;
      for (let b = 0; b < l; b++) {
        const S = b * m - s;
        v.push(S, -R, 0), E.push(0, 0, 1), g.push(b / o), g.push(1 - f / c);
      }
    }
    for (let f = 0; f < c; f++)
      for (let R = 0; R < o; R++) {
        const b = R + l * f, S = R + l * (f + 1), A = R + 1 + l * (f + 1), T = R + 1 + l * f;
        p.push(b, S, T), p.push(S, A, T);
      }
    this.setIndex(p), this.setAttribute("position", new Ft(v, 3)), this.setAttribute("normal", new Ft(E, 3)), this.setAttribute("uv", new Ft(g, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new mr(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}
class sa extends rn {
  constructor(e = new Jo(new D(-1, -1, 0), new D(-1, 1, 0), new D(1, 1, 0)), t = 64, n = 1, r = 8, s = !1) {
    super(), this.type = "TubeGeometry", this.parameters = { path: e, tubularSegments: t, radius: n, radialSegments: r, closed: s };
    const a = e.computeFrenetFrames(t, s);
    this.tangents = a.tangents, this.normals = a.normals, this.binormals = a.binormals;
    const o = new D(), c = new D(), l = new we();
    let u = new D();
    const m = [], h = [], p = [], v = [];
    E(), this.setIndex(v), this.setAttribute("position", new Ft(m, 3)), this.setAttribute("normal", new Ft(h, 3)), this.setAttribute("uv", new Ft(p, 2));
    function E() {
      for (let b = 0; b < t; b++)
        g(b);
      g(s === !1 ? t : 0), R(), f();
    }
    function g(b) {
      u = e.getPointAt(b / t, u);
      const S = a.normals[b], A = a.binormals[b];
      for (let T = 0; T <= r; T++) {
        const w = T / r * Math.PI * 2, _ = Math.sin(w), y = -Math.cos(w);
        c.x = y * S.x + _ * A.x, c.y = y * S.y + _ * A.y, c.z = y * S.z + _ * A.z, c.normalize(), h.push(c.x, c.y, c.z), o.x = u.x + n * c.x, o.y = u.y + n * c.y, o.z = u.z + n * c.z, m.push(o.x, o.y, o.z);
      }
    }
    function f() {
      for (let b = 1; b <= t; b++)
        for (let S = 1; S <= r; S++) {
          const A = (r + 1) * (b - 1) + (S - 1), T = (r + 1) * b + (S - 1), w = (r + 1) * b + S, _ = (r + 1) * (b - 1) + S;
          v.push(A, T, _), v.push(T, w, _);
        }
    }
    function R() {
      for (let b = 0; b <= t; b++)
        for (let S = 0; S <= r; S++)
          l.x = b / t, l.y = S / r, p.push(l.x, l.y);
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
    return new sa(new Bc[e.path.type]().fromJSON(e.path), e.tubularSegments, e.radius, e.radialSegments, e.closed);
  }
}
function ui(i) {
  const e = {};
  for (const t in i) {
    e[t] = {};
    for (const n in i[t]) {
      const r = i[t][n];
      if (ka(r))
        r.isRenderTargetTexture ? (Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][n] = null) : e[t][n] = r.clone();
      else if (Array.isArray(r))
        if (ka(r[0])) {
          const s = [];
          for (let a = 0, o = r.length; a < o; a++)
            s[a] = r[a].clone();
          e[t][n] = s;
        } else
          e[t][n] = r.slice();
      else
        e[t][n] = r;
    }
  }
  return e;
}
function yt(i) {
  const e = {};
  for (let t = 0; t < i.length; t++) {
    const n = ui(i[t]);
    for (const r in n)
      e[r] = n[r];
  }
  return e;
}
function ka(i) {
  return i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion);
}
function zc(i) {
  const e = [];
  for (let t = 0; t < i.length; t++)
    e.push(i[t].clone());
  return e;
}
function $o(i) {
  const e = i.getRenderTarget();
  return e === null ? i.outputColorSpace : e.isXRRenderTarget === !0 ? e.texture.colorSpace : Be.workingColorSpace;
}
const Vc = { clone: ui, merge: yt };
var Gc = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Hc = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class kt extends pr {
  constructor(e) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Gc, this.fragmentShader = Hc, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = { clipCullDistance: !1, multiDraw: !1 }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = ui(e.uniforms), this.uniformsGroups = zc(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues), this.index0AttributeName = e.index0AttributeName, this.uniformsNeedUpdate = e.uniformsNeedUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (const r in this.uniforms) {
      const a = this.uniforms[r].value;
      a && a.isTexture ? t.uniforms[r] = { type: "t", value: a.toJSON(e).uuid } : a && a.isColor ? t.uniforms[r] = { type: "c", value: a.getHex() } : a && a.isVector2 ? t.uniforms[r] = { type: "v2", value: a.toArray() } : a && a.isVector3 ? t.uniforms[r] = { type: "v3", value: a.toArray() } : a && a.isVector4 ? t.uniforms[r] = { type: "v4", value: a.toArray() } : a && a.isMatrix3 ? t.uniforms[r] = { type: "m3", value: a.toArray() } : a && a.isMatrix4 ? t.uniforms[r] = { type: "m4", value: a.toArray() } : t.uniforms[r] = { value: a };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
    const n = {};
    for (const r in this.extensions)
      this.extensions[r] === !0 && (n[r] = !0);
    return Object.keys(n).length > 0 && (t.extensions = n), t;
  }
  fromJSON(e, t) {
    if (super.fromJSON(e, t), e.uniforms !== void 0)
      for (const n in e.uniforms) {
        const r = e.uniforms[n];
        switch (this.uniforms[n] = {}, r.type) {
          case "t":
            this.uniforms[n].value = t[r.value] || null;
            break;
          case "c":
            this.uniforms[n].value = new Xe().setHex(r.value);
            break;
          case "v2":
            this.uniforms[n].value = new we().fromArray(r.value);
            break;
          case "v3":
            this.uniforms[n].value = new D().fromArray(r.value);
            break;
          case "v4":
            this.uniforms[n].value = new ht().fromArray(r.value);
            break;
          case "m3":
            this.uniforms[n].value = new De().fromArray(r.value);
            break;
          case "m4":
            this.uniforms[n].value = new ft().fromArray(r.value);
            break;
          default:
            this.uniforms[n].value = r.value;
        }
      }
    if (e.defines !== void 0 && (this.defines = e.defines), e.vertexShader !== void 0 && (this.vertexShader = e.vertexShader), e.fragmentShader !== void 0 && (this.fragmentShader = e.fragmentShader), e.glslVersion !== void 0 && (this.glslVersion = e.glslVersion), e.extensions !== void 0)
      for (const n in e.extensions)
        this.extensions[n] = e.extensions[n];
    return e.lights !== void 0 && (this.lights = e.lights), e.clipping !== void 0 && (this.clipping = e.clipping), this;
  }
}
class kc extends kt {
  constructor(e) {
    super(e), this.isRawShaderMaterial = !0, this.type = "RawShaderMaterial";
  }
}
class Wc extends pr {
  constructor(e) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = zl, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
  }
}
class Xc extends pr {
  constructor(e) {
    super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
  }
}
const $i = new D(), Qi = new fi(), Yt = new D();
class Qo extends Ut {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new ft(), this.projectionMatrix = new ft(), this.projectionMatrixInverse = new ft(), this.coordinateSystem = $t, this._reversedDepth = !1;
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
    super.updateMatrixWorld(e), this.matrixWorld.decompose($i, Qi, Yt), Yt.x === 1 && Yt.y === 1 && Yt.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose($i, Qi, Yt.set(1, 1, 1)).invert();
  }
  updateWorldMatrix(e, t, n = !1) {
    super.updateWorldMatrix(e, t, n), this.matrixWorld.decompose($i, Qi, Yt), Yt.x === 1 && Yt.y === 1 && Yt.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose($i, Qi, Yt.set(1, 1, 1)).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const bn = new D(), Wa = new we(), Xa = new we();
class Vt extends Qo {
  constructor(e = 50, t = 1, n = 0.1, r = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = r, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  setFocalLength(e) {
    const t = 0.5 * this.getFilmHeight() / e;
    this.fov = Ws * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  getFocalLength() {
    const e = Math.tan(yr * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return Ws * 2 * Math.atan(Math.tan(yr * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, t, n) {
    bn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(bn.x, bn.y).multiplyScalar(-e / bn.z), bn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(bn.x, bn.y).multiplyScalar(-e / bn.z);
  }
  getViewSize(e, t) {
    return this.getViewBounds(e, Wa, Xa), t.subVectors(Xa, Wa);
  }
  setViewOffset(e, t, n, r, s, a) {
    this.aspect = e / t, this.view === null && (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = s, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = this.near;
    let t = e * Math.tan(yr * 0.5 * this.fov) / this.zoom, n = 2 * t, r = this.aspect * n, s = -0.5 * r;
    const a = this.view;
    if (this.view !== null && this.view.enabled) {
      const c = a.fullWidth, l = a.fullHeight;
      s += a.offsetX * r / c, t -= a.offsetY * n / l, r *= a.width / c, n *= a.height / l;
    }
    const o = this.filmOffset;
    o !== 0 && (s += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(s, s + r, t, t - n, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
  }
}
class aa extends Qo {
  constructor(e = -1, t = 1, n = 1, r = -1, s = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = r, this.near = s, this.far = a, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, t, n, r, s, a) {
    this.view === null && (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = s, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, r = (this.top + this.bottom) / 2;
    let s = n - e, a = n + e, o = r + t, c = r - t;
    if (this.view !== null && this.view.enabled) {
      const l = (this.right - this.left) / this.view.fullWidth / this.zoom, u = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      s += l * this.view.offsetX, a = s + l * this.view.width, o -= u * this.view.offsetY, c = o - u * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(s, a, o, c, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}
const ii = -90, ri = 1;
class qc extends Ut {
  constructor(e, t, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const r = new Vt(ii, ri, e, t);
    r.layers = this.layers, this.add(r);
    const s = new Vt(ii, ri, e, t);
    s.layers = this.layers, this.add(s);
    const a = new Vt(ii, ri, e, t);
    a.layers = this.layers, this.add(a);
    const o = new Vt(ii, ri, e, t);
    o.layers = this.layers, this.add(o);
    const c = new Vt(ii, ri, e, t);
    c.layers = this.layers, this.add(c);
    const l = new Vt(ii, ri, e, t);
    l.layers = this.layers, this.add(l);
  }
  updateCoordinateSystem() {
    const e = this.coordinateSystem, t = this.children.concat(), [n, r, s, a, o, c] = t;
    for (const l of t) this.remove(l);
    if (e === $t)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), s.up.set(0, 0, -1), s.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), c.up.set(0, 1, 0), c.lookAt(0, 0, -1);
    else if (e === ur)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), s.up.set(0, 0, 1), s.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), c.up.set(0, -1, 0), c.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (const l of t)
      this.add(l), l.updateMatrixWorld();
  }
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: r } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    const [s, a, o, c, l, u] = this.children, m = e.getRenderTarget(), h = e.getActiveCubeFace(), p = e.getActiveMipmapLevel(), v = e.xr.enabled;
    e.xr.enabled = !1;
    const E = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1;
    let g = !1;
    e.isWebGLRenderer === !0 ? g = e.state.buffers.depth.getReversed() : g = e.reversedDepthBuffer, e.setRenderTarget(n, 0, r), g && e.autoClear === !1 && e.clearDepth(), e.render(t, s), e.setRenderTarget(n, 1, r), g && e.autoClear === !1 && e.clearDepth(), e.render(t, a), e.setRenderTarget(n, 2, r), g && e.autoClear === !1 && e.clearDepth(), e.render(t, o), e.setRenderTarget(n, 3, r), g && e.autoClear === !1 && e.clearDepth(), e.render(t, c), e.setRenderTarget(n, 4, r), g && e.autoClear === !1 && e.clearDepth(), e.render(t, l), n.texture.generateMipmaps = E, e.setRenderTarget(n, 5, r), g && e.autoClear === !1 && e.clearDepth(), e.render(t, u), e.setRenderTarget(m, h, p), e.xr.enabled = v, n.texture.needsPMREMUpdate = !0;
  }
}
class Yc extends Vt {
  constructor(e = []) {
    super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = e;
  }
}
const Kc = class {
  constructor(e, t, n, r) {
    this.elements = [1, 0, 0, 1], e !== void 0 && this.set(e, t, n, r);
  }
  identity() {
    return this.set(1, 0, 0, 1), this;
  }
  fromArray(e, t = 0) {
    for (let n = 0; n < 4; n++)
      this.elements[n] = e[n + t];
    return this;
  }
  set(e, t, n, r) {
    const s = this.elements;
    return s[0] = e, s[2] = t, s[1] = n, s[3] = r, this;
  }
};
Kc.prototype.isMatrix2 = !0;
function qa(i, e, t, n) {
  const r = Zc(n);
  switch (t) {
    case Po:
      return i * e;
    case Uo:
      return i * e / r.components * r.byteLength;
    case $s:
      return i * e / r.components * r.byteLength;
    case Gn:
      return i * e * 2 / r.components * r.byteLength;
    case Qs:
      return i * e * 2 / r.components * r.byteLength;
    case Lo:
      return i * e * 3 / r.components * r.byteLength;
    case Ht:
      return i * e * 4 / r.components * r.byteLength;
    case js:
      return i * e * 4 / r.components * r.byteLength;
    case nr:
    case ir:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case rr:
    case sr:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case ms:
    case _s:
      return Math.max(i, 16) * Math.max(e, 8) / 4;
    case ps:
    case gs:
      return Math.max(i, 8) * Math.max(e, 8) / 2;
    case vs:
    case Ms:
    case xs:
    case Es:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Ss:
    case or:
    case ys:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Ts:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case As:
      return Math.floor((i + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case bs:
      return Math.floor((i + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case Rs:
      return Math.floor((i + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case ws:
      return Math.floor((i + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case Cs:
      return Math.floor((i + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case Ps:
      return Math.floor((i + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case Ls:
      return Math.floor((i + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case Us:
      return Math.floor((i + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case Ds:
      return Math.floor((i + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case Is:
      return Math.floor((i + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Ns:
      return Math.floor((i + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case Fs:
      return Math.floor((i + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case Os:
      return Math.floor((i + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case Bs:
    case zs:
    case Vs:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
    case Gs:
    case Hs:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 8;
    case lr:
    case ks:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${t} format.`);
}
function Zc(i) {
  switch (i) {
    case Nt:
    case bo:
      return { byteLength: 1, components: 1 };
    case Ai:
    case Ro:
    case gn:
      return { byteLength: 2, components: 1 };
    case Zs:
    case Js:
      return { byteLength: 2, components: 4 };
    case tn:
    case Ks:
    case Jt:
      return { byteLength: 4, components: 1 };
    case wo:
    case Co:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: Ys } }));
typeof window < "u" && (window.__THREE__ ? Re("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = Ys);
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
function jo() {
  let i = null, e = !1, t = null, n = null;
  function r(s, a) {
    t(s, a), n = i.requestAnimationFrame(r);
  }
  return { start: function() {
    e !== !0 && t !== null && i !== null && (n = i.requestAnimationFrame(r), e = !0);
  }, stop: function() {
    i !== null && i.cancelAnimationFrame(n), e = !1;
  }, setAnimationLoop: function(s) {
    t = s;
  }, setContext: function(s) {
    i = s;
  } };
}
function Jc(i) {
  const e = /* @__PURE__ */ new WeakMap();
  function t(o, c) {
    const l = o.array, u = o.usage, m = l.byteLength, h = i.createBuffer();
    i.bindBuffer(c, h), i.bufferData(c, l, u), o.onUploadCallback();
    let p;
    if (l instanceof Float32Array)
      p = i.FLOAT;
    else if (typeof Float16Array < "u" && l instanceof Float16Array)
      p = i.HALF_FLOAT;
    else if (l instanceof Uint16Array)
      o.isFloat16BufferAttribute ? p = i.HALF_FLOAT : p = i.UNSIGNED_SHORT;
    else if (l instanceof Int16Array)
      p = i.SHORT;
    else if (l instanceof Uint32Array)
      p = i.UNSIGNED_INT;
    else if (l instanceof Int32Array)
      p = i.INT;
    else if (l instanceof Int8Array)
      p = i.BYTE;
    else if (l instanceof Uint8Array)
      p = i.UNSIGNED_BYTE;
    else if (l instanceof Uint8ClampedArray)
      p = i.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + l);
    return { buffer: h, type: p, bytesPerElement: l.BYTES_PER_ELEMENT, version: o.version, size: m };
  }
  function n(o, c, l) {
    const u = c.array, m = c.updateRanges;
    if (i.bindBuffer(l, o), m.length === 0)
      i.bufferSubData(l, 0, u);
    else {
      m.sort((p, v) => p.start - v.start);
      let h = 0;
      for (let p = 1; p < m.length; p++) {
        const v = m[h], E = m[p];
        E.start <= v.start + v.count + 1 ? v.count = Math.max(v.count, E.start + E.count - v.start) : (++h, m[h] = E);
      }
      m.length = h + 1;
      for (let p = 0, v = m.length; p < v; p++) {
        const E = m[p];
        i.bufferSubData(l, E.start * u.BYTES_PER_ELEMENT, u, E.start, E.count);
      }
      c.clearUpdateRanges();
    }
    c.onUploadCallback();
  }
  function r(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), e.get(o);
  }
  function s(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    const c = e.get(o);
    c && (i.deleteBuffer(c.buffer), e.delete(o));
  }
  function a(o, c) {
    if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
      const u = e.get(o);
      (!u || u.version < o.version) && e.set(o, { buffer: o.buffer, type: o.type, bytesPerElement: o.elementSize, version: o.version });
      return;
    }
    const l = e.get(o);
    if (l === void 0)
      e.set(o, t(o, c));
    else if (l.version < o.version) {
      if (l.size !== o.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(l.buffer, o, c), l.version = o.version;
    }
  }
  return { get: r, remove: s, update: a };
}
var $c = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Qc = `#ifdef USE_ALPHAHASH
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
#endif`, jc = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, eh = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, th = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, nh = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, ih = `#ifdef USE_AOMAP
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
#endif`, rh = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, sh = `#ifdef USE_BATCHING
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
#endif`, ah = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, oh = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, lh = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, ch = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, hh = `#ifdef USE_IRIDESCENCE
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
#endif`, uh = `#ifdef USE_BUMPMAP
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
#endif`, fh = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, dh = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, ph = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, mh = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, gh = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`, _h = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`, vh = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`, Mh = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`, Sh = `#define PI 3.141592653589793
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
} // validated`, xh = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, Eh = `vec3 transformedNormal = objectNormal;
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
#endif`, yh = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Th = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Ah = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, bh = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Rh = "gl_FragColor = linearToOutputTexel( gl_FragColor );", wh = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Ch = `#ifdef USE_ENVMAP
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
#endif`, Ph = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`, Lh = `#ifdef USE_ENVMAP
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
#endif`, Uh = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Dh = `#ifdef USE_ENVMAP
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
#endif`, Ih = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Nh = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, Fh = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Oh = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Bh = `#ifdef USE_GRADIENTMAP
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
}`, zh = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Vh = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Gh = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Hh = `uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`, kh = `#ifdef USE_ENVMAP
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
#endif`, Wh = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, Xh = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, qh = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Yh = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Kh = `PhysicalMaterial material;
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
#endif`, Zh = `uniform sampler2D dfgLUT;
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
}`, Jh = `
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
#endif`, $h = `#if defined( RE_IndirectDiffuse )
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
#endif`, Qh = `#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, jh = `#ifdef USE_LIGHT_PROBES_GRID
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
#endif`, eu = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, tu = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, nu = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, iu = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, ru = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, su = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, au = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, ou = `#if defined( USE_POINTS_UV )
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
#endif`, lu = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, cu = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, hu = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, uu = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, fu = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, du = `#ifdef USE_MORPHTARGETS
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
#endif`, pu = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, mu = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, gu = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, _u = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, vu = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Mu = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`, Su = `#ifdef USE_NORMALMAP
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
#endif`, xu = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Eu = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, yu = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Tu = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Au = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, bu = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, Ru = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, wu = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Cu = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Pu = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Lu = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Uu = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Du = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Iu = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Nu = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, Fu = `float getShadowMask() {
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
}`, Ou = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Bu = `#ifdef USE_SKINNING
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
#endif`, zu = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Vu = `#ifdef USE_SKINNING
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
#endif`, Gu = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Hu = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, ku = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Wu = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, Xu = `#ifdef USE_TRANSMISSION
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
#endif`, qu = `#ifdef USE_TRANSMISSION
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
#endif`, Yu = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Ku = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Zu = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Ju = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const $u = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Qu = `uniform sampler2D t2D;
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
}`, ju = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, ef = `#ifdef ENVMAP_TYPE_CUBE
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
}`, tf = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, nf = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, rf = `#include <common>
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
}`, sf = `#if DEPTH_PACKING == 3200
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
}`, af = `#define DISTANCE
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
}`, of = `#define DISTANCE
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
}`, lf = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, cf = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, hf = `uniform float scale;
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
}`, uf = `uniform vec3 diffuse;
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
}`, ff = `#include <common>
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
}`, df = `uniform vec3 diffuse;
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
}`, pf = `#define LAMBERT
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
}`, mf = `#define LAMBERT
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
}`, gf = `#define MATCAP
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
}`, _f = `#define MATCAP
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
}`, vf = `#define NORMAL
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
}`, Mf = `#define NORMAL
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
}`, Sf = `#define PHONG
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
}`, xf = `#define PHONG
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
}`, Ef = `#define STANDARD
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
}`, yf = `#define STANDARD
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
}`, Tf = `#define TOON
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
}`, Af = `#define TOON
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
}`, bf = `uniform float size;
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
}`, Rf = `uniform vec3 diffuse;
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
}`, wf = `#include <common>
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
}`, Cf = `uniform vec3 color;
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
}`, Pf = `uniform float rotation;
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
}`, Lf = `uniform vec3 diffuse;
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
}`, Ie = { alphahash_fragment: $c, alphahash_pars_fragment: Qc, alphamap_fragment: jc, alphamap_pars_fragment: eh, alphatest_fragment: th, alphatest_pars_fragment: nh, aomap_fragment: ih, aomap_pars_fragment: rh, batching_pars_vertex: sh, batching_vertex: ah, begin_vertex: oh, beginnormal_vertex: lh, bsdfs: ch, iridescence_fragment: hh, bumpmap_pars_fragment: uh, clipping_planes_fragment: fh, clipping_planes_pars_fragment: dh, clipping_planes_pars_vertex: ph, clipping_planes_vertex: mh, color_fragment: gh, color_pars_fragment: _h, color_pars_vertex: vh, color_vertex: Mh, common: Sh, cube_uv_reflection_fragment: xh, defaultnormal_vertex: Eh, displacementmap_pars_vertex: yh, displacementmap_vertex: Th, emissivemap_fragment: Ah, emissivemap_pars_fragment: bh, colorspace_fragment: Rh, colorspace_pars_fragment: wh, envmap_fragment: Ch, envmap_common_pars_fragment: Ph, envmap_pars_fragment: Lh, envmap_pars_vertex: Uh, envmap_physical_pars_fragment: kh, envmap_vertex: Dh, fog_vertex: Ih, fog_pars_vertex: Nh, fog_fragment: Fh, fog_pars_fragment: Oh, gradientmap_pars_fragment: Bh, lightmap_pars_fragment: zh, lights_lambert_fragment: Vh, lights_lambert_pars_fragment: Gh, lights_pars_begin: Hh, lights_toon_fragment: Wh, lights_toon_pars_fragment: Xh, lights_phong_fragment: qh, lights_phong_pars_fragment: Yh, lights_physical_fragment: Kh, lights_physical_pars_fragment: Zh, lights_fragment_begin: Jh, lights_fragment_maps: $h, lights_fragment_end: Qh, lightprobes_pars_fragment: jh, logdepthbuf_fragment: eu, logdepthbuf_pars_fragment: tu, logdepthbuf_pars_vertex: nu, logdepthbuf_vertex: iu, map_fragment: ru, map_pars_fragment: su, map_particle_fragment: au, map_particle_pars_fragment: ou, metalnessmap_fragment: lu, metalnessmap_pars_fragment: cu, morphinstance_vertex: hu, morphcolor_vertex: uu, morphnormal_vertex: fu, morphtarget_pars_vertex: du, morphtarget_vertex: pu, normal_fragment_begin: mu, normal_fragment_maps: gu, normal_pars_fragment: _u, normal_pars_vertex: vu, normal_vertex: Mu, normalmap_pars_fragment: Su, clearcoat_normal_fragment_begin: xu, clearcoat_normal_fragment_maps: Eu, clearcoat_pars_fragment: yu, iridescence_pars_fragment: Tu, opaque_fragment: Au, packing: bu, premultiplied_alpha_fragment: Ru, project_vertex: wu, dithering_fragment: Cu, dithering_pars_fragment: Pu, roughnessmap_fragment: Lu, roughnessmap_pars_fragment: Uu, shadowmap_pars_fragment: Du, shadowmap_pars_vertex: Iu, shadowmap_vertex: Nu, shadowmask_pars_fragment: Fu, skinbase_vertex: Ou, skinning_pars_vertex: Bu, skinning_vertex: zu, skinnormal_vertex: Vu, specularmap_fragment: Gu, specularmap_pars_fragment: Hu, tonemapping_fragment: ku, tonemapping_pars_fragment: Wu, transmission_fragment: Xu, transmission_pars_fragment: qu, uv_pars_fragment: Yu, uv_pars_vertex: Ku, uv_vertex: Zu, worldpos_vertex: Ju, background_vert: $u, background_frag: Qu, backgroundCube_vert: ju, backgroundCube_frag: ef, cube_vert: tf, cube_frag: nf, depth_vert: rf, depth_frag: sf, distance_vert: af, distance_frag: of, equirect_vert: lf, equirect_frag: cf, linedashed_vert: hf, linedashed_frag: uf, meshbasic_vert: ff, meshbasic_frag: df, meshlambert_vert: pf, meshlambert_frag: mf, meshmatcap_vert: gf, meshmatcap_frag: _f, meshnormal_vert: vf, meshnormal_frag: Mf, meshphong_vert: Sf, meshphong_frag: xf, meshphysical_vert: Ef, meshphysical_frag: yf, meshtoon_vert: Tf, meshtoon_frag: Af, points_vert: bf, points_frag: Rf, shadow_vert: wf, shadow_frag: Cf, sprite_vert: Pf, sprite_frag: Lf }, ue = { common: { diffuse: { value: new Xe(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new De() }, alphaMap: { value: null }, alphaMapTransform: { value: new De() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new De() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new De() }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 }, dfgLUT: { value: null } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new De() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new De() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new De() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new De() }, normalScale: { value: new we(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new De() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new De() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new De() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new De() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new Xe(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null }, probesSH: { value: null }, probesMin: { value: new D() }, probesMax: { value: new D() }, probesResolution: { value: new D() } }, points: { diffuse: { value: new Xe(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new De() }, alphaTest: { value: 0 }, uvTransform: { value: new De() } }, sprite: { diffuse: { value: new Xe(16777215) }, opacity: { value: 1 }, center: { value: new we(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new De() }, alphaMap: { value: null }, alphaMapTransform: { value: new De() }, alphaTest: { value: 0 } } }, Zt = { basic: { uniforms: yt([ue.common, ue.specularmap, ue.envmap, ue.aomap, ue.lightmap, ue.fog]), vertexShader: Ie.meshbasic_vert, fragmentShader: Ie.meshbasic_frag }, lambert: { uniforms: yt([ue.common, ue.specularmap, ue.envmap, ue.aomap, ue.lightmap, ue.emissivemap, ue.bumpmap, ue.normalmap, ue.displacementmap, ue.fog, ue.lights, { emissive: { value: new Xe(0) }, envMapIntensity: { value: 1 } }]), vertexShader: Ie.meshlambert_vert, fragmentShader: Ie.meshlambert_frag }, phong: { uniforms: yt([ue.common, ue.specularmap, ue.envmap, ue.aomap, ue.lightmap, ue.emissivemap, ue.bumpmap, ue.normalmap, ue.displacementmap, ue.fog, ue.lights, { emissive: { value: new Xe(0) }, specular: { value: new Xe(1118481) }, shininess: { value: 30 }, envMapIntensity: { value: 1 } }]), vertexShader: Ie.meshphong_vert, fragmentShader: Ie.meshphong_frag }, standard: { uniforms: yt([ue.common, ue.envmap, ue.aomap, ue.lightmap, ue.emissivemap, ue.bumpmap, ue.normalmap, ue.displacementmap, ue.roughnessmap, ue.metalnessmap, ue.fog, ue.lights, { emissive: { value: new Xe(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: Ie.meshphysical_vert, fragmentShader: Ie.meshphysical_frag }, toon: { uniforms: yt([ue.common, ue.aomap, ue.lightmap, ue.emissivemap, ue.bumpmap, ue.normalmap, ue.displacementmap, ue.gradientmap, ue.fog, ue.lights, { emissive: { value: new Xe(0) } }]), vertexShader: Ie.meshtoon_vert, fragmentShader: Ie.meshtoon_frag }, matcap: { uniforms: yt([ue.common, ue.bumpmap, ue.normalmap, ue.displacementmap, ue.fog, { matcap: { value: null } }]), vertexShader: Ie.meshmatcap_vert, fragmentShader: Ie.meshmatcap_frag }, points: { uniforms: yt([ue.points, ue.fog]), vertexShader: Ie.points_vert, fragmentShader: Ie.points_frag }, dashed: { uniforms: yt([ue.common, ue.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: Ie.linedashed_vert, fragmentShader: Ie.linedashed_frag }, depth: { uniforms: yt([ue.common, ue.displacementmap]), vertexShader: Ie.depth_vert, fragmentShader: Ie.depth_frag }, normal: { uniforms: yt([ue.common, ue.bumpmap, ue.normalmap, ue.displacementmap, { opacity: { value: 1 } }]), vertexShader: Ie.meshnormal_vert, fragmentShader: Ie.meshnormal_frag }, sprite: { uniforms: yt([ue.sprite, ue.fog]), vertexShader: Ie.sprite_vert, fragmentShader: Ie.sprite_frag }, background: { uniforms: { uvTransform: { value: new De() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: Ie.background_vert, fragmentShader: Ie.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new De() } }, vertexShader: Ie.backgroundCube_vert, fragmentShader: Ie.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: Ie.cube_vert, fragmentShader: Ie.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: Ie.equirect_vert, fragmentShader: Ie.equirect_frag }, distance: { uniforms: yt([ue.common, ue.displacementmap, { referencePosition: { value: new D() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: Ie.distance_vert, fragmentShader: Ie.distance_frag }, shadow: { uniforms: yt([ue.lights, ue.fog, { color: { value: new Xe(0) }, opacity: { value: 1 } }]), vertexShader: Ie.shadow_vert, fragmentShader: Ie.shadow_frag } };
Zt.physical = { uniforms: yt([Zt.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new De() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new De() }, clearcoatNormalScale: { value: new we(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new De() }, dispersion: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new De() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new De() }, sheen: { value: 0 }, sheenColor: { value: new Xe(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new De() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new De() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new De() }, transmissionSamplerSize: { value: new we() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new De() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new Xe(0) }, specularColor: { value: new Xe(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new De() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new De() }, anisotropyVector: { value: new we() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new De() } }]), vertexShader: Ie.meshphysical_vert, fragmentShader: Ie.meshphysical_frag };
const ji = { r: 0, b: 0, g: 0 }, Uf = new ft(), el = new De();
el.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function Df(i, e, t, n, r, s) {
  const a = new Xe(0);
  let o = r === !0 ? 0 : 1, c, l, u = null, m = 0, h = null;
  function p(R) {
    let b = R.isScene === !0 ? R.background : null;
    if (b && b.isTexture) {
      const S = R.backgroundBlurriness > 0;
      b = e.get(b, S);
    }
    return b;
  }
  function v(R) {
    let b = !1;
    const S = p(R);
    S === null ? g(a, o) : S && S.isColor && (g(S, 1), b = !0);
    const A = i.xr.getEnvironmentBlendMode();
    A === "additive" ? t.buffers.color.setClear(0, 0, 0, 1, s) : A === "alpha-blend" && t.buffers.color.setClear(0, 0, 0, 0, s), (i.autoClear || b) && (t.buffers.depth.setTest(!0), t.buffers.depth.setMask(!0), t.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function E(R, b) {
    const S = p(b);
    S && (S.isCubeTexture || S.mapping === dr) ? (l === void 0 && (l = new nn(new Ci(1, 1, 1), new kt({ name: "BackgroundCubeMaterial", uniforms: ui(Zt.backgroundCube.uniforms), vertexShader: Zt.backgroundCube.vertexShader, fragmentShader: Zt.backgroundCube.fragmentShader, side: Rt, depthTest: !1, depthWrite: !1, fog: !1, allowOverride: !1 })), l.geometry.deleteAttribute("normal"), l.geometry.deleteAttribute("uv"), l.onBeforeRender = function(A, T, w) {
      this.matrixWorld.copyPosition(w.matrixWorld);
    }, Object.defineProperty(l.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), n.update(l)), l.material.uniforms.envMap.value = S, l.material.uniforms.backgroundBlurriness.value = b.backgroundBlurriness, l.material.uniforms.backgroundIntensity.value = b.backgroundIntensity, l.material.uniforms.backgroundRotation.value.setFromMatrix4(Uf.makeRotationFromEuler(b.backgroundRotation)).transpose(), S.isCubeTexture && S.isRenderTargetTexture === !1 && l.material.uniforms.backgroundRotation.value.premultiply(el), l.material.toneMapped = Be.getTransfer(S.colorSpace) !== Ye, (u !== S || m !== S.version || h !== i.toneMapping) && (l.material.needsUpdate = !0, u = S, m = S.version, h = i.toneMapping), l.layers.enableAll(), R.unshift(l, l.geometry, l.material, 0, 0, null)) : S && S.isTexture && (c === void 0 && (c = new nn(new mr(2, 2), new kt({ name: "BackgroundMaterial", uniforms: ui(Zt.background.uniforms), vertexShader: Zt.background.vertexShader, fragmentShader: Zt.background.fragmentShader, side: mn, depthTest: !1, depthWrite: !1, fog: !1, allowOverride: !1 })), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function() {
      return this.uniforms.t2D.value;
    } }), n.update(c)), c.material.uniforms.t2D.value = S, c.material.uniforms.backgroundIntensity.value = b.backgroundIntensity, c.material.toneMapped = Be.getTransfer(S.colorSpace) !== Ye, S.matrixAutoUpdate === !0 && S.updateMatrix(), c.material.uniforms.uvTransform.value.copy(S.matrix), (u !== S || m !== S.version || h !== i.toneMapping) && (c.material.needsUpdate = !0, u = S, m = S.version, h = i.toneMapping), c.layers.enableAll(), R.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function g(R, b) {
    R.getRGB(ji, $o(i)), t.buffers.color.setClear(ji.r, ji.g, ji.b, b, s);
  }
  function f() {
    l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0);
  }
  return { getClearColor: function() {
    return a;
  }, setClearColor: function(R, b = 1) {
    a.set(R), o = b, g(a, o);
  }, getClearAlpha: function() {
    return o;
  }, setClearAlpha: function(R) {
    o = R, g(a, o);
  }, render: v, addToRenderList: E, dispose: f };
}
function If(i, e) {
  const t = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, r = h(null);
  let s = r, a = !1;
  function o(P, F, q, Y, O) {
    let k = !1;
    const H = m(P, Y, q, F);
    s !== H && (s = H, l(s.object)), k = p(P, Y, q, O), k && v(P, Y, q, O), O !== null && e.update(O, i.ELEMENT_ARRAY_BUFFER), (k || a) && (a = !1, S(P, F, q, Y), O !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, e.get(O).buffer));
  }
  function c() {
    return i.createVertexArray();
  }
  function l(P) {
    return i.bindVertexArray(P);
  }
  function u(P) {
    return i.deleteVertexArray(P);
  }
  function m(P, F, q, Y) {
    const O = Y.wireframe === !0;
    let k = n[F.id];
    k === void 0 && (k = {}, n[F.id] = k);
    const H = P.isInstancedMesh === !0 ? P.id : 0;
    let $ = k[H];
    $ === void 0 && ($ = {}, k[H] = $);
    let j = $[q.id];
    j === void 0 && (j = {}, $[q.id] = j);
    let le = j[O];
    return le === void 0 && (le = h(c()), j[O] = le), le;
  }
  function h(P) {
    const F = [], q = [], Y = [];
    for (let O = 0; O < t; O++)
      F[O] = 0, q[O] = 0, Y[O] = 0;
    return { geometry: null, program: null, wireframe: !1, newAttributes: F, enabledAttributes: q, attributeDivisors: Y, object: P, attributes: {}, index: null };
  }
  function p(P, F, q, Y) {
    const O = s.attributes, k = F.attributes;
    let H = 0;
    const $ = q.getAttributes();
    for (const j in $)
      if ($[j].location >= 0) {
        const ce = O[j];
        let me = k[j];
        if (me === void 0 && (j === "instanceMatrix" && P.instanceMatrix && (me = P.instanceMatrix), j === "instanceColor" && P.instanceColor && (me = P.instanceColor)), ce === void 0 || ce.attribute !== me || me && ce.data !== me.data) return !0;
        H++;
      }
    return s.attributesNum !== H || s.index !== Y;
  }
  function v(P, F, q, Y) {
    const O = {}, k = F.attributes;
    let H = 0;
    const $ = q.getAttributes();
    for (const j in $)
      if ($[j].location >= 0) {
        let ce = k[j];
        ce === void 0 && (j === "instanceMatrix" && P.instanceMatrix && (ce = P.instanceMatrix), j === "instanceColor" && P.instanceColor && (ce = P.instanceColor));
        const me = {};
        me.attribute = ce, ce && ce.data && (me.data = ce.data), O[j] = me, H++;
      }
    s.attributes = O, s.attributesNum = H, s.index = Y;
  }
  function E() {
    const P = s.newAttributes;
    for (let F = 0, q = P.length; F < q; F++)
      P[F] = 0;
  }
  function g(P) {
    f(P, 0);
  }
  function f(P, F) {
    const q = s.newAttributes, Y = s.enabledAttributes, O = s.attributeDivisors;
    q[P] = 1, Y[P] === 0 && (i.enableVertexAttribArray(P), Y[P] = 1), O[P] !== F && (i.vertexAttribDivisor(P, F), O[P] = F);
  }
  function R() {
    const P = s.newAttributes, F = s.enabledAttributes;
    for (let q = 0, Y = F.length; q < Y; q++)
      F[q] !== P[q] && (i.disableVertexAttribArray(q), F[q] = 0);
  }
  function b(P, F, q, Y, O, k, H) {
    H === !0 ? i.vertexAttribIPointer(P, F, q, O, k) : i.vertexAttribPointer(P, F, q, Y, O, k);
  }
  function S(P, F, q, Y) {
    E();
    const O = Y.attributes, k = q.getAttributes(), H = F.defaultAttributeValues;
    for (const $ in k) {
      const j = k[$];
      if (j.location >= 0) {
        let le = O[$];
        if (le === void 0 && ($ === "instanceMatrix" && P.instanceMatrix && (le = P.instanceMatrix), $ === "instanceColor" && P.instanceColor && (le = P.instanceColor)), le !== void 0) {
          const ce = le.normalized, me = le.itemSize, He = e.get(le);
          if (He === void 0) continue;
          const et = He.buffer, ke = He.type, J = He.bytesPerElement, ie = ke === i.INT || ke === i.UNSIGNED_INT || le.gpuType === Ks;
          if (le.isInterleavedBufferAttribute) {
            const ee = le.data, Ce = ee.stride, Pe = le.offset;
            if (ee.isInstancedInterleavedBuffer) {
              for (let Ae = 0; Ae < j.locationSize; Ae++)
                f(j.location + Ae, ee.meshPerAttribute);
              P.isInstancedMesh !== !0 && Y._maxInstanceCount === void 0 && (Y._maxInstanceCount = ee.meshPerAttribute * ee.count);
            } else
              for (let Ae = 0; Ae < j.locationSize; Ae++)
                g(j.location + Ae);
            i.bindBuffer(i.ARRAY_BUFFER, et);
            for (let Ae = 0; Ae < j.locationSize; Ae++)
              b(j.location + Ae, me / j.locationSize, ke, ce, Ce * J, (Pe + me / j.locationSize * Ae) * J, ie);
          } else {
            if (le.isInstancedBufferAttribute) {
              for (let ee = 0; ee < j.locationSize; ee++)
                f(j.location + ee, le.meshPerAttribute);
              P.isInstancedMesh !== !0 && Y._maxInstanceCount === void 0 && (Y._maxInstanceCount = le.meshPerAttribute * le.count);
            } else
              for (let ee = 0; ee < j.locationSize; ee++)
                g(j.location + ee);
            i.bindBuffer(i.ARRAY_BUFFER, et);
            for (let ee = 0; ee < j.locationSize; ee++)
              b(j.location + ee, me / j.locationSize, ke, ce, me * J, me / j.locationSize * ee * J, ie);
          }
        } else if (H !== void 0) {
          const ce = H[$];
          if (ce !== void 0)
            switch (ce.length) {
              case 2:
                i.vertexAttrib2fv(j.location, ce);
                break;
              case 3:
                i.vertexAttrib3fv(j.location, ce);
                break;
              case 4:
                i.vertexAttrib4fv(j.location, ce);
                break;
              default:
                i.vertexAttrib1fv(j.location, ce);
            }
        }
      }
    }
    R();
  }
  function A() {
    y();
    for (const P in n) {
      const F = n[P];
      for (const q in F) {
        const Y = F[q];
        for (const O in Y) {
          const k = Y[O];
          for (const H in k)
            u(k[H].object), delete k[H];
          delete Y[O];
        }
      }
      delete n[P];
    }
  }
  function T(P) {
    if (n[P.id] === void 0) return;
    const F = n[P.id];
    for (const q in F) {
      const Y = F[q];
      for (const O in Y) {
        const k = Y[O];
        for (const H in k)
          u(k[H].object), delete k[H];
        delete Y[O];
      }
    }
    delete n[P.id];
  }
  function w(P) {
    for (const F in n) {
      const q = n[F];
      for (const Y in q) {
        const O = q[Y];
        if (O[P.id] === void 0) continue;
        const k = O[P.id];
        for (const H in k)
          u(k[H].object), delete k[H];
        delete O[P.id];
      }
    }
  }
  function _(P) {
    for (const F in n) {
      const q = n[F], Y = P.isInstancedMesh === !0 ? P.id : 0, O = q[Y];
      if (O !== void 0) {
        for (const k in O) {
          const H = O[k];
          for (const $ in H)
            u(H[$].object), delete H[$];
          delete O[k];
        }
        delete q[Y], Object.keys(q).length === 0 && delete n[F];
      }
    }
  }
  function y() {
    I(), a = !0, s !== r && (s = r, l(s.object));
  }
  function I() {
    r.geometry = null, r.program = null, r.wireframe = !1;
  }
  return { setup: o, reset: y, resetDefaultState: I, dispose: A, releaseStatesOfGeometry: T, releaseStatesOfObject: _, releaseStatesOfProgram: w, initAttributes: E, enableAttribute: g, disableUnusedAttributes: R };
}
function Nf(i, e, t) {
  let n;
  function r(c) {
    n = c;
  }
  function s(c, l) {
    i.drawArrays(n, c, l), t.update(l, n, 1);
  }
  function a(c, l, u) {
    u !== 0 && (i.drawArraysInstanced(n, c, l, u), t.update(l, n, u));
  }
  function o(c, l, u) {
    if (u === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, l, 0, u);
    let h = 0;
    for (let p = 0; p < u; p++)
      h += l[p];
    t.update(h, n, 1);
  }
  this.setMode = r, this.render = s, this.renderInstances = a, this.renderMultiDraw = o;
}
function Ff(i, e, t, n) {
  let r;
  function s() {
    if (r !== void 0) return r;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      const w = e.get("EXT_texture_filter_anisotropic");
      r = i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      r = 0;
    return r;
  }
  function a(w) {
    return !(w !== Ht && n.convert(w) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(w) {
    const _ = w === gn && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(w !== Nt && n.convert(w) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) && w !== Jt && !_);
  }
  function c(w) {
    if (w === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0)
        return "highp";
      w = "mediump";
    }
    return w === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let l = t.precision !== void 0 ? t.precision : "highp";
  const u = c(l);
  u !== l && (Re("WebGLRenderer:", l, "not supported, using", u, "instead."), l = u);
  const m = t.logarithmicDepthBuffer === !0, h = t.reversedDepthBuffer === !0 && e.has("EXT_clip_control");
  t.reversedDepthBuffer === !0 && h === !1 && Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");
  const p = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), v = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), E = i.getParameter(i.MAX_TEXTURE_SIZE), g = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), f = i.getParameter(i.MAX_VERTEX_ATTRIBS), R = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), b = i.getParameter(i.MAX_VARYING_VECTORS), S = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), A = i.getParameter(i.MAX_SAMPLES), T = i.getParameter(i.SAMPLES);
  return { isWebGL2: !0, getMaxAnisotropy: s, getMaxPrecision: c, textureFormatReadable: a, textureTypeReadable: o, precision: l, logarithmicDepthBuffer: m, reversedDepthBuffer: h, maxTextures: p, maxVertexTextures: v, maxTextureSize: E, maxCubemapSize: g, maxAttributes: f, maxVertexUniforms: R, maxVaryings: b, maxFragmentUniforms: S, maxSamples: A, samples: T };
}
function Of(i) {
  const e = this;
  let t = null, n = 0, r = !1, s = !1;
  const a = new In(), o = new De(), c = { value: null, needsUpdate: !1 };
  this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(m, h) {
    const p = m.length !== 0 || h || n !== 0 || r;
    return r = h, n = m.length, p;
  }, this.beginShadows = function() {
    s = !0, u(null);
  }, this.endShadows = function() {
    s = !1;
  }, this.setGlobalState = function(m, h) {
    t = u(m, h, 0);
  }, this.setState = function(m, h, p) {
    const v = m.clippingPlanes, E = m.clipIntersection, g = m.clipShadows, f = i.get(m);
    if (!r || v === null || v.length === 0 || s && !g)
      s ? u(null) : l();
    else {
      const R = s ? 0 : n, b = R * 4;
      let S = f.clippingState || null;
      c.value = S, S = u(v, h, b, p);
      for (let A = 0; A !== b; ++A)
        S[A] = t[A];
      f.clippingState = S, this.numIntersection = E ? this.numPlanes : 0, this.numPlanes += R;
    }
  };
  function l() {
    c.value !== t && (c.value = t, c.needsUpdate = n > 0), e.numPlanes = n, e.numIntersection = 0;
  }
  function u(m, h, p, v) {
    const E = m !== null ? m.length : 0;
    let g = null;
    if (E !== 0) {
      if (g = c.value, v !== !0 || g === null) {
        const f = p + E * 4, R = h.matrixWorldInverse;
        o.getNormalMatrix(R), (g === null || g.length < f) && (g = new Float32Array(f));
        for (let b = 0, S = p; b !== E; ++b, S += 4)
          a.copy(m[b]).applyMatrix4(R, o), a.normal.toArray(g, S), g[S + 3] = a.constant;
      }
      c.value = g, c.needsUpdate = !0;
    }
    return e.numPlanes = E, e.numIntersection = 0, g;
  }
}
const wn = 4, Ya = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], Fn = 20, Bf = 256, Mi = new aa(), Ka = new Xe();
let Jr = null, $r = 0, Qr = 0, jr = !1;
const zf = new D();
class Za {
  constructor(e) {
    this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._sizeLods = [], this._sigmas = [], this._lodMeshes = [], this._backgroundBox = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._blurMaterial = null, this._ggxMaterial = null;
  }
  fromScene(e, t = 0, n = 0.1, r = 100, s = {}) {
    const { size: a = 256, position: o = zf } = s;
    Jr = this._renderer.getRenderTarget(), $r = this._renderer.getActiveCubeFace(), Qr = this._renderer.getActiveMipmapLevel(), jr = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(a);
    const c = this._allocateTargets();
    return c.depthBuffer = !0, this._sceneToCubeUV(e, n, r, c, o), t > 0 && this._blur(c, 0, 0, t), this._applyPMREM(c), this._cleanup(c), c;
  }
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Qa(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = $a(), this._compileMaterial(this._equirectMaterial));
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
    this._renderer.setRenderTarget(Jr, $r, Qr), this._renderer.xr.enabled = jr, e.scissorTest = !1, si(e, 0, 0, e.width, e.height);
  }
  _fromTexture(e, t) {
    e.mapping === Vn || e.mapping === ci ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4), Jr = this._renderer.getRenderTarget(), $r = this._renderer.getActiveCubeFace(), Qr = this._renderer.getActiveMipmapLevel(), jr = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
    const n = t || this._allocateTargets();
    return this._textureToCubeUV(e, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    const e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, n = { magFilter: Et, minFilter: Et, generateMipmaps: !1, type: gn, format: Ht, colorSpace: cr, depthBuffer: !1 }, r = Ja(e, t, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Ja(e, t, n);
      const { _lodMax: s } = this;
      ({ lodMeshes: this._lodMeshes, sizeLods: this._sizeLods, sigmas: this._sigmas } = Vf(s)), this._blurMaterial = Hf(s, e, t), this._ggxMaterial = Gf(s, e, t);
    }
    return r;
  }
  _compileMaterial(e) {
    const t = new nn(new rn(), e);
    this._renderer.compile(t, Mi);
  }
  _sceneToCubeUV(e, t, n, r, s) {
    const c = new Vt(90, 1, t, n), l = [1, -1, 1, 1, 1, 1], u = [1, 1, 1, -1, -1, -1], m = this._renderer, h = m.autoClear, p = m.toneMapping;
    m.getClearColor(Ka), m.toneMapping = Qt, m.autoClear = !1, m.state.buffers.depth.getReversed() && (m.setRenderTarget(r), m.clearDepth(), m.setRenderTarget(null)), this._backgroundBox === null && (this._backgroundBox = new nn(new Ci(), new Xo({ name: "PMREM.Background", side: Rt, depthWrite: !1, depthTest: !1 })));
    const E = this._backgroundBox, g = E.material;
    let f = !1;
    const R = e.background;
    R ? R.isColor && (g.color.copy(R), e.background = null, f = !0) : (g.color.copy(Ka), f = !0);
    for (let b = 0; b < 6; b++) {
      const S = b % 3;
      S === 0 ? (c.up.set(0, l[b], 0), c.position.set(s.x, s.y, s.z), c.lookAt(s.x + u[b], s.y, s.z)) : S === 1 ? (c.up.set(0, 0, l[b]), c.position.set(s.x, s.y, s.z), c.lookAt(s.x, s.y + u[b], s.z)) : (c.up.set(0, l[b], 0), c.position.set(s.x, s.y, s.z), c.lookAt(s.x, s.y, s.z + u[b]));
      const A = this._cubeSize;
      si(r, S * A, b > 2 ? A : 0, A, A), m.setRenderTarget(r), f && m.render(E, c), m.render(e, c);
    }
    m.toneMapping = p, m.autoClear = h, e.background = R;
  }
  _textureToCubeUV(e, t) {
    const n = this._renderer, r = e.mapping === Vn || e.mapping === ci;
    r ? (this._cubemapMaterial === null && (this._cubemapMaterial = Qa()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = $a());
    const s = r ? this._cubemapMaterial : this._equirectMaterial, a = this._lodMeshes[0];
    a.material = s;
    const o = s.uniforms;
    o.envMap.value = e;
    const c = this._cubeSize;
    si(t, 0, 0, 3 * c, 2 * c), n.setRenderTarget(t), n.render(a, Mi);
  }
  _applyPMREM(e) {
    const t = this._renderer, n = t.autoClear;
    t.autoClear = !1;
    const r = this._lodMeshes.length;
    for (let s = 1; s < r; s++)
      this._applyGGXFilter(e, s - 1, s);
    t.autoClear = n;
  }
  _applyGGXFilter(e, t, n) {
    const r = this._renderer, s = this._pingPongRenderTarget, a = this._ggxMaterial, o = this._lodMeshes[n];
    o.material = a;
    const c = a.uniforms, l = n / (this._lodMeshes.length - 1), u = t / (this._lodMeshes.length - 1), m = Math.sqrt(l * l - u * u), h = 0 + l * 1.25, p = m * h, { _lodMax: v } = this, E = this._sizeLods[n], g = 3 * E * (n > v - wn ? n - v + wn : 0), f = 4 * (this._cubeSize - E);
    c.envMap.value = e.texture, c.roughness.value = p, c.mipInt.value = v - t, si(s, g, f, 3 * E, 2 * E), r.setRenderTarget(s), r.render(o, Mi), c.envMap.value = s.texture, c.roughness.value = 0, c.mipInt.value = v - n, si(e, g, f, 3 * E, 2 * E), r.setRenderTarget(e), r.render(o, Mi);
  }
  _blur(e, t, n, r, s) {
    const a = this._pingPongRenderTarget;
    this._halfBlur(e, a, t, n, r, "latitudinal", s), this._halfBlur(a, e, n, n, r, "longitudinal", s);
  }
  _halfBlur(e, t, n, r, s, a, o) {
    const c = this._renderer, l = this._blurMaterial;
    a !== "latitudinal" && a !== "longitudinal" && Ge("blur direction must be either latitudinal or longitudinal!");
    const u = 3, m = this._lodMeshes[r];
    m.material = l;
    const h = l.uniforms, p = this._sizeLods[n] - 1, v = isFinite(s) ? Math.PI / (2 * p) : 2 * Math.PI / (2 * Fn - 1), E = s / v, g = isFinite(s) ? 1 + Math.floor(u * E) : Fn;
    g > Fn && Re(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fn}`);
    const f = [];
    let R = 0;
    for (let w = 0; w < Fn; ++w) {
      const _ = w / E, y = Math.exp(-_ * _ / 2);
      f.push(y), w === 0 ? R += y : w < g && (R += 2 * y);
    }
    for (let w = 0; w < f.length; w++)
      f[w] = f[w] / R;
    h.envMap.value = e.texture, h.samples.value = g, h.weights.value = f, h.latitudinal.value = a === "latitudinal", o && (h.poleAxis.value = o);
    const { _lodMax: b } = this;
    h.dTheta.value = v, h.mipInt.value = b - n;
    const S = this._sizeLods[r], A = 3 * S * (r > b - wn ? r - b + wn : 0), T = 4 * (this._cubeSize - S);
    si(t, A, T, 3 * S, 2 * S), c.setRenderTarget(t), c.render(m, Mi);
  }
}
function Vf(i) {
  const e = [], t = [], n = [];
  let r = i;
  const s = i - wn + 1 + Ya.length;
  for (let a = 0; a < s; a++) {
    const o = Math.pow(2, r);
    e.push(o);
    let c = 1 / o;
    a > i - wn ? c = Ya[a - i + wn - 1] : a === 0 && (c = 0), t.push(c);
    const l = 1 / (o - 2), u = -l, m = 1 + l, h = [u, u, m, u, m, m, u, u, m, m, u, m], p = 6, v = 6, E = 3, g = 2, f = 1, R = new Float32Array(E * v * p), b = new Float32Array(g * v * p), S = new Float32Array(f * v * p);
    for (let T = 0; T < p; T++) {
      const w = T % 3 * 2 / 3 - 1, _ = T > 2 ? 0 : -1, y = [w, _, 0, w + 2 / 3, _, 0, w + 2 / 3, _ + 1, 0, w, _, 0, w + 2 / 3, _ + 1, 0, w, _ + 1, 0];
      R.set(y, E * v * T), b.set(h, g * v * T);
      const I = [T, T, T, T, T, T];
      S.set(I, f * v * T);
    }
    const A = new rn();
    A.setAttribute("position", new en(R, E)), A.setAttribute("uv", new en(b, g)), A.setAttribute("faceIndex", new en(S, f)), n.push(new nn(A, null)), r > wn && r--;
  }
  return { lodMeshes: n, sizeLods: e, sigmas: t };
}
function Ja(i, e, t) {
  const n = new jt(i, e, t);
  return n.texture.mapping = dr, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function si(i, e, t, n, r) {
  i.viewport.set(e, t, n, r), i.scissor.set(e, t, n, r);
}
function Gf(i, e, t) {
  return new kt({ name: "PMREMGGXConvolution", defines: { GGX_SAMPLES: Bf, CUBEUV_TEXEL_WIDTH: 1 / e, CUBEUV_TEXEL_HEIGHT: 1 / t, CUBEUV_MAX_MIP: `${i}.0` }, uniforms: { envMap: { value: null }, roughness: { value: 0 }, mipInt: { value: 0 } }, vertexShader: gr(), fragmentShader: `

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
		`, blending: dn, depthTest: !1, depthWrite: !1 });
}
function Hf(i, e, t) {
  const n = new Float32Array(Fn), r = new D(0, 1, 0);
  return new kt({ name: "SphericalGaussianBlur", defines: { n: Fn, CUBEUV_TEXEL_WIDTH: 1 / e, CUBEUV_TEXEL_HEIGHT: 1 / t, CUBEUV_MAX_MIP: `${i}.0` }, uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: n }, latitudinal: { value: !1 }, dTheta: { value: 0 }, mipInt: { value: 0 }, poleAxis: { value: r } }, vertexShader: gr(), fragmentShader: `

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
		`, blending: dn, depthTest: !1, depthWrite: !1 });
}
function $a() {
  return new kt({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: gr(), fragmentShader: `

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
		`, blending: dn, depthTest: !1, depthWrite: !1 });
}
function Qa() {
  return new kt({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: gr(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`, blending: dn, depthTest: !1, depthWrite: !1 });
}
function gr() {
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
class tl extends jt {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = !0;
    const n = { width: e, height: e, depth: 1 }, r = [n, n, n, n, n, n];
    this.texture = new Yo(r), this._setTextureOptions(t), this.texture.isRenderTargetTexture = !0;
  }
  fromEquirectangularTexture(e, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
    const n = { uniforms: { tEquirect: { value: null } }, vertexShader: `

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
			` }, r = new Ci(5, 5, 5), s = new kt({ name: "CubemapFromEquirect", uniforms: ui(n.uniforms), vertexShader: n.vertexShader, fragmentShader: n.fragmentShader, side: Rt, blending: dn });
    s.uniforms.tEquirect.value = t;
    const a = new nn(r, s), o = t.minFilter;
    return t.minFilter === On && (t.minFilter = Et), new qc(1, 10, this).update(e, a), t.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(e, t = !0, n = !0, r = !0) {
    const s = e.getRenderTarget();
    for (let a = 0; a < 6; a++)
      e.setRenderTarget(this, a), e.clear(t, n, r);
    e.setRenderTarget(s);
  }
}
function kf(i) {
  let e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), n = null;
  function r(h, p = !1) {
    return h == null ? null : p ? a(h) : s(h);
  }
  function s(h) {
    if (h && h.isTexture) {
      const p = h.mapping;
      if (p === Sr || p === xr)
        if (e.has(h)) {
          const v = e.get(h).texture;
          return o(v, h.mapping);
        } else {
          const v = h.image;
          if (v && v.height > 0) {
            const E = new tl(v.height);
            return E.fromEquirectangularTexture(i, h), e.set(h, E), h.addEventListener("dispose", l), o(E.texture, h.mapping);
          } else
            return null;
        }
    }
    return h;
  }
  function a(h) {
    if (h && h.isTexture) {
      const p = h.mapping, v = p === Sr || p === xr, E = p === Vn || p === ci;
      if (v || E) {
        let g = t.get(h);
        const f = g !== void 0 ? g.texture.pmremVersion : 0;
        if (h.isRenderTargetTexture && h.pmremVersion !== f)
          return n === null && (n = new Za(i)), g = v ? n.fromEquirectangular(h, g) : n.fromCubemap(h, g), g.texture.pmremVersion = h.pmremVersion, t.set(h, g), g.texture;
        if (g !== void 0)
          return g.texture;
        {
          const R = h.image;
          return v && R && R.height > 0 || E && R && c(R) ? (n === null && (n = new Za(i)), g = v ? n.fromEquirectangular(h) : n.fromCubemap(h), g.texture.pmremVersion = h.pmremVersion, t.set(h, g), h.addEventListener("dispose", u), g.texture) : null;
        }
      }
    }
    return h;
  }
  function o(h, p) {
    return p === Sr ? h.mapping = Vn : p === xr && (h.mapping = ci), h;
  }
  function c(h) {
    let p = 0;
    const v = 6;
    for (let E = 0; E < v; E++)
      h[E] !== void 0 && p++;
    return p === v;
  }
  function l(h) {
    const p = h.target;
    p.removeEventListener("dispose", l);
    const v = e.get(p);
    v !== void 0 && (e.delete(p), v.dispose());
  }
  function u(h) {
    const p = h.target;
    p.removeEventListener("dispose", u);
    const v = t.get(p);
    v !== void 0 && (t.delete(p), v.dispose());
  }
  function m() {
    e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), n !== null && (n.dispose(), n = null);
  }
  return { get: r, dispose: m };
}
function Wf(i) {
  const e = {};
  function t(n) {
    if (e[n] !== void 0)
      return e[n];
    const r = i.getExtension(n);
    return e[n] = r, r;
  }
  return { has: function(n) {
    return t(n) !== null;
  }, init: function() {
    t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
  }, get: function(n) {
    const r = t(n);
    return r === null && ai("WebGLRenderer: " + n + " extension not supported."), r;
  } };
}
function Xf(i, e, t, n) {
  const r = {}, s = /* @__PURE__ */ new WeakMap();
  function a(m) {
    const h = m.target;
    h.index !== null && e.remove(h.index);
    for (const v in h.attributes)
      e.remove(h.attributes[v]);
    h.removeEventListener("dispose", a), delete r[h.id];
    const p = s.get(h);
    p && (e.remove(p), s.delete(h)), n.releaseStatesOfGeometry(h), h.isInstancedBufferGeometry === !0 && delete h._maxInstanceCount, t.memory.geometries--;
  }
  function o(m, h) {
    return r[h.id] === !0 || (h.addEventListener("dispose", a), r[h.id] = !0, t.memory.geometries++), h;
  }
  function c(m) {
    const h = m.attributes;
    for (const p in h)
      e.update(h[p], i.ARRAY_BUFFER);
  }
  function l(m) {
    const h = [], p = m.index, v = m.attributes.position;
    let E = 0;
    if (v === void 0)
      return;
    if (p !== null) {
      const R = p.array;
      E = p.version;
      for (let b = 0, S = R.length; b < S; b += 3) {
        const A = R[b + 0], T = R[b + 1], w = R[b + 2];
        h.push(A, T, T, w, w, A);
      }
    } else {
      const R = v.array;
      E = v.version;
      for (let b = 0, S = R.length / 3 - 1; b < S; b += 3) {
        const A = b + 0, T = b + 1, w = b + 2;
        h.push(A, T, T, w, w, A);
      }
    }
    const g = new (v.count >= 65535 ? Wo : ko)(h, 1);
    g.version = E;
    const f = s.get(m);
    f && e.remove(f), s.set(m, g);
  }
  function u(m) {
    const h = s.get(m);
    if (h) {
      const p = m.index;
      p !== null && h.version < p.version && l(m);
    } else
      l(m);
    return s.get(m);
  }
  return { get: o, update: c, getWireframeAttribute: u };
}
function qf(i, e, t) {
  let n;
  function r(m) {
    n = m;
  }
  let s, a;
  function o(m) {
    s = m.type, a = m.bytesPerElement;
  }
  function c(m, h) {
    i.drawElements(n, h, s, m * a), t.update(h, n, 1);
  }
  function l(m, h, p) {
    p !== 0 && (i.drawElementsInstanced(n, h, s, m * a, p), t.update(h, n, p));
  }
  function u(m, h, p) {
    if (p === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, h, 0, s, m, 0, p);
    let E = 0;
    for (let g = 0; g < p; g++)
      E += h[g];
    t.update(E, n, 1);
  }
  this.setMode = r, this.setIndex = o, this.render = c, this.renderInstances = l, this.renderMultiDraw = u;
}
function Yf(i) {
  const e = { geometries: 0, textures: 0 }, t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(s, a, o) {
    switch (t.calls++, a) {
      case i.TRIANGLES:
        t.triangles += o * (s / 3);
        break;
      case i.LINES:
        t.lines += o * (s / 2);
        break;
      case i.LINE_STRIP:
        t.lines += o * (s - 1);
        break;
      case i.LINE_LOOP:
        t.lines += o * s;
        break;
      case i.POINTS:
        t.points += o * s;
        break;
      default:
        Ge("WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function r() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return { memory: e, render: t, programs: null, autoReset: !0, reset: r, update: n };
}
function Kf(i, e, t) {
  const n = /* @__PURE__ */ new WeakMap(), r = new ht();
  function s(a, o, c) {
    const l = a.morphTargetInfluences, u = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, m = u !== void 0 ? u.length : 0;
    let h = n.get(o);
    if (h === void 0 || h.count !== m) {
      let p = function() {
        _.dispose(), n.delete(o), o.removeEventListener("dispose", p);
      };
      h !== void 0 && h.texture.dispose();
      const v = o.morphAttributes.position !== void 0, E = o.morphAttributes.normal !== void 0, g = o.morphAttributes.color !== void 0, f = o.morphAttributes.position || [], R = o.morphAttributes.normal || [], b = o.morphAttributes.color || [];
      let S = 0;
      v === !0 && (S = 1), E === !0 && (S = 2), g === !0 && (S = 3);
      let A = o.attributes.position.count * S, T = 1;
      A > e.maxTextureSize && (T = Math.ceil(A / e.maxTextureSize), A = e.maxTextureSize);
      const w = new Float32Array(A * T * 4 * m), _ = new Bo(w, A, T, m);
      _.type = Jt, _.needsUpdate = !0;
      const y = S * 4;
      for (let I = 0; I < m; I++) {
        const P = f[I], F = R[I], q = b[I], Y = A * T * 4 * I;
        for (let O = 0; O < P.count; O++) {
          const k = O * y;
          v === !0 && (r.fromBufferAttribute(P, O), w[Y + k + 0] = r.x, w[Y + k + 1] = r.y, w[Y + k + 2] = r.z, w[Y + k + 3] = 0), E === !0 && (r.fromBufferAttribute(F, O), w[Y + k + 4] = r.x, w[Y + k + 5] = r.y, w[Y + k + 6] = r.z, w[Y + k + 7] = 0), g === !0 && (r.fromBufferAttribute(q, O), w[Y + k + 8] = r.x, w[Y + k + 9] = r.y, w[Y + k + 10] = r.z, w[Y + k + 11] = q.itemSize === 4 ? r.w : 1);
        }
      }
      h = { count: m, texture: _, size: new we(A, T) }, n.set(o, h), o.addEventListener("dispose", p);
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null)
      c.getUniforms().setValue(i, "morphTexture", a.morphTexture, t);
    else {
      let p = 0;
      for (let E = 0; E < l.length; E++)
        p += l[E];
      const v = o.morphTargetsRelative ? 1 : 1 - p;
      c.getUniforms().setValue(i, "morphTargetBaseInfluence", v), c.getUniforms().setValue(i, "morphTargetInfluences", l);
    }
    c.getUniforms().setValue(i, "morphTargetsTexture", h.texture, t), c.getUniforms().setValue(i, "morphTargetsTextureSize", h.size);
  }
  return { update: s };
}
function Zf(i, e, t, n, r) {
  let s = /* @__PURE__ */ new WeakMap();
  function a(l) {
    const u = r.render.frame, m = l.geometry, h = e.get(l, m);
    if (s.get(h) !== u && (e.update(h), s.set(h, u)), l.isInstancedMesh && (l.hasEventListener("dispose", c) === !1 && l.addEventListener("dispose", c), s.get(l) !== u && (t.update(l.instanceMatrix, i.ARRAY_BUFFER), l.instanceColor !== null && t.update(l.instanceColor, i.ARRAY_BUFFER), s.set(l, u))), l.isSkinnedMesh) {
      const p = l.skeleton;
      s.get(p) !== u && (p.update(), s.set(p, u));
    }
    return h;
  }
  function o() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function c(l) {
    const u = l.target;
    u.removeEventListener("dispose", c), n.releaseStatesOfObject(u), t.remove(u.instanceMatrix), u.instanceColor !== null && t.remove(u.instanceColor);
  }
  return { update: a, dispose: o };
}
const Jf = { [vo]: "LINEAR_TONE_MAPPING", [Mo]: "REINHARD_TONE_MAPPING", [So]: "CINEON_TONE_MAPPING", [xo]: "ACES_FILMIC_TONE_MAPPING", [yo]: "AGX_TONE_MAPPING", [To]: "NEUTRAL_TONE_MAPPING", [Eo]: "CUSTOM_TONE_MAPPING" };
function $f(i, e, t, n, r, s) {
  const a = new jt(e, t, { type: i, depthBuffer: r, stencilBuffer: s, samples: n ? 4 : 0, depthTexture: r ? new hi(e, t) : void 0 }), o = new jt(e, t, { type: gn, depthBuffer: !1, stencilBuffer: !1 }), c = new rn();
  c.setAttribute("position", new Ft([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), c.setAttribute("uv", new Ft([0, 2, 0, 0, 2, 0], 2));
  const l = new kc({ uniforms: { tDiffuse: { value: null } }, vertexShader: `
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
			}`, depthTest: !1, depthWrite: !1 }), u = new nn(c, l), m = new aa(-1, 1, 1, -1, 0, 1);
  let h = null, p = null, v = !1, E, g = null, f = [], R = !1;
  this.setSize = function(b, S) {
    a.setSize(b, S), o.setSize(b, S);
    for (let A = 0; A < f.length; A++) {
      const T = f[A];
      T.setSize && T.setSize(b, S);
    }
  }, this.setEffects = function(b) {
    f = b, R = f.length > 0 && f[0].isRenderPass === !0;
    const S = a.width, A = a.height;
    for (let T = 0; T < f.length; T++) {
      const w = f[T];
      w.setSize && w.setSize(S, A);
    }
  }, this.begin = function(b, S) {
    if (v || b.toneMapping === Qt && f.length === 0) return !1;
    if (g = S, S !== null) {
      const A = S.width, T = S.height;
      (a.width !== A || a.height !== T) && this.setSize(A, T);
    }
    return R === !1 && b.setRenderTarget(a), E = b.toneMapping, b.toneMapping = Qt, !0;
  }, this.hasRenderPass = function() {
    return R;
  }, this.end = function(b, S) {
    b.toneMapping = E, v = !0;
    let A = a, T = o;
    for (let w = 0; w < f.length; w++) {
      const _ = f[w];
      if (_.enabled !== !1 && (_.render(b, T, A, S), _.needsSwap !== !1)) {
        const y = A;
        A = T, T = y;
      }
    }
    if (h !== b.outputColorSpace || p !== b.toneMapping) {
      h = b.outputColorSpace, p = b.toneMapping, l.defines = {}, Be.getTransfer(h) === Ye && (l.defines.SRGB_TRANSFER = "");
      const w = Jf[p];
      w && (l.defines[w] = ""), l.needsUpdate = !0;
    }
    l.uniforms.tDiffuse.value = A.texture, b.setRenderTarget(g), b.render(u, m), g = null, v = !1;
  }, this.isCompositing = function() {
    return v;
  }, this.dispose = function() {
    a.depthTexture && a.depthTexture.dispose(), a.dispose(), o.dispose(), c.dispose(), l.dispose();
  };
}
const nl = new Tt(), Xs = new hi(1, 1), il = new Bo(), rl = new ic(), sl = new Yo(), ja = [], eo = [], to = new Float32Array(16), no = new Float32Array(9), io = new Float32Array(4);
function di(i, e, t) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const r = e * t;
  let s = ja[r];
  if (s === void 0 && (s = new Float32Array(r), ja[r] = s), e !== 0) {
    n.toArray(s, 0);
    for (let a = 1, o = 0; a !== e; ++a)
      o += t, i[a].toArray(s, o);
  }
  return s;
}
function dt(i, e) {
  if (i.length !== e.length) return !1;
  for (let t = 0, n = i.length; t < n; t++)
    if (i[t] !== e[t]) return !1;
  return !0;
}
function pt(i, e) {
  for (let t = 0, n = e.length; t < n; t++)
    i[t] = e[t];
}
function _r(i, e) {
  let t = eo[e];
  t === void 0 && (t = new Int32Array(e), eo[e] = t);
  for (let n = 0; n !== e; ++n)
    t[n] = i.allocateTextureUnit();
  return t;
}
function Qf(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1f(this.addr, e), t[0] = e);
}
function jf(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (dt(t, e)) return;
    i.uniform2fv(this.addr, e), pt(t, e);
  }
}
function ed(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0)
    (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (i.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
  else {
    if (dt(t, e)) return;
    i.uniform3fv(this.addr, e), pt(t, e);
  }
}
function td(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (dt(t, e)) return;
    i.uniform4fv(this.addr, e), pt(t, e);
  }
}
function nd(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (dt(t, e)) return;
    i.uniformMatrix2fv(this.addr, !1, e), pt(t, e);
  } else {
    if (dt(t, n)) return;
    io.set(n), i.uniformMatrix2fv(this.addr, !1, io), pt(t, n);
  }
}
function id(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (dt(t, e)) return;
    i.uniformMatrix3fv(this.addr, !1, e), pt(t, e);
  } else {
    if (dt(t, n)) return;
    no.set(n), i.uniformMatrix3fv(this.addr, !1, no), pt(t, n);
  }
}
function rd(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (dt(t, e)) return;
    i.uniformMatrix4fv(this.addr, !1, e), pt(t, e);
  } else {
    if (dt(t, n)) return;
    to.set(n), i.uniformMatrix4fv(this.addr, !1, to), pt(t, n);
  }
}
function sd(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1i(this.addr, e), t[0] = e);
}
function ad(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (dt(t, e)) return;
    i.uniform2iv(this.addr, e), pt(t, e);
  }
}
function od(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (dt(t, e)) return;
    i.uniform3iv(this.addr, e), pt(t, e);
  }
}
function ld(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (dt(t, e)) return;
    i.uniform4iv(this.addr, e), pt(t, e);
  }
}
function cd(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1ui(this.addr, e), t[0] = e);
}
function hd(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (dt(t, e)) return;
    i.uniform2uiv(this.addr, e), pt(t, e);
  }
}
function ud(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (dt(t, e)) return;
    i.uniform3uiv(this.addr, e), pt(t, e);
  }
}
function fd(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (dt(t, e)) return;
    i.uniform4uiv(this.addr, e), pt(t, e);
  }
}
function dd(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r);
  let s;
  this.type === i.SAMPLER_2D_SHADOW ? (Xs.compareFunction = t.isReversedDepthBuffer() ? ta : ea, s = Xs) : s = nl, t.setTexture2D(e || s, r);
}
function pd(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTexture3D(e || rl, r);
}
function md(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTextureCube(e || sl, r);
}
function gd(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTexture2DArray(e || il, r);
}
function _d(i) {
  switch (i) {
    case 5126:
      return Qf;
    case 35664:
      return jf;
    case 35665:
      return ed;
    case 35666:
      return td;
    case 35674:
      return nd;
    case 35675:
      return id;
    case 35676:
      return rd;
    case 5124:
    case 35670:
      return sd;
    case 35667:
    case 35671:
      return ad;
    case 35668:
    case 35672:
      return od;
    case 35669:
    case 35673:
      return ld;
    case 5125:
      return cd;
    case 36294:
      return hd;
    case 36295:
      return ud;
    case 36296:
      return fd;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return dd;
    case 35679:
    case 36299:
    case 36307:
      return pd;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return md;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return gd;
  }
}
function vd(i, e) {
  i.uniform1fv(this.addr, e);
}
function Md(i, e) {
  const t = di(e, this.size, 2);
  i.uniform2fv(this.addr, t);
}
function Sd(i, e) {
  const t = di(e, this.size, 3);
  i.uniform3fv(this.addr, t);
}
function xd(i, e) {
  const t = di(e, this.size, 4);
  i.uniform4fv(this.addr, t);
}
function Ed(i, e) {
  const t = di(e, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, t);
}
function yd(i, e) {
  const t = di(e, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, t);
}
function Td(i, e) {
  const t = di(e, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, t);
}
function Ad(i, e) {
  i.uniform1iv(this.addr, e);
}
function bd(i, e) {
  i.uniform2iv(this.addr, e);
}
function Rd(i, e) {
  i.uniform3iv(this.addr, e);
}
function wd(i, e) {
  i.uniform4iv(this.addr, e);
}
function Cd(i, e) {
  i.uniform1uiv(this.addr, e);
}
function Pd(i, e) {
  i.uniform2uiv(this.addr, e);
}
function Ld(i, e) {
  i.uniform3uiv(this.addr, e);
}
function Ud(i, e) {
  i.uniform4uiv(this.addr, e);
}
function Dd(i, e, t) {
  const n = this.cache, r = e.length, s = _r(t, r);
  dt(n, s) || (i.uniform1iv(this.addr, s), pt(n, s));
  let a;
  this.type === i.SAMPLER_2D_SHADOW ? a = Xs : a = nl;
  for (let o = 0; o !== r; ++o)
    t.setTexture2D(e[o] || a, s[o]);
}
function Id(i, e, t) {
  const n = this.cache, r = e.length, s = _r(t, r);
  dt(n, s) || (i.uniform1iv(this.addr, s), pt(n, s));
  for (let a = 0; a !== r; ++a)
    t.setTexture3D(e[a] || rl, s[a]);
}
function Nd(i, e, t) {
  const n = this.cache, r = e.length, s = _r(t, r);
  dt(n, s) || (i.uniform1iv(this.addr, s), pt(n, s));
  for (let a = 0; a !== r; ++a)
    t.setTextureCube(e[a] || sl, s[a]);
}
function Fd(i, e, t) {
  const n = this.cache, r = e.length, s = _r(t, r);
  dt(n, s) || (i.uniform1iv(this.addr, s), pt(n, s));
  for (let a = 0; a !== r; ++a)
    t.setTexture2DArray(e[a] || il, s[a]);
}
function Od(i) {
  switch (i) {
    case 5126:
      return vd;
    case 35664:
      return Md;
    case 35665:
      return Sd;
    case 35666:
      return xd;
    case 35674:
      return Ed;
    case 35675:
      return yd;
    case 35676:
      return Td;
    case 5124:
    case 35670:
      return Ad;
    case 35667:
    case 35671:
      return bd;
    case 35668:
    case 35672:
      return Rd;
    case 35669:
    case 35673:
      return wd;
    case 5125:
      return Cd;
    case 36294:
      return Pd;
    case 36295:
      return Ld;
    case 36296:
      return Ud;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Dd;
    case 35679:
    case 36299:
    case 36307:
      return Id;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Nd;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Fd;
  }
}
class Bd {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = _d(t.type);
  }
}
class zd {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = Od(t.type);
  }
}
class Vd {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, n) {
    const r = this.seq;
    for (let s = 0, a = r.length; s !== a; ++s) {
      const o = r[s];
      o.setValue(e, t[o.id], n);
    }
  }
}
const es = /(\w+)(\])?(\[|\.)?/g;
function ro(i, e) {
  i.seq.push(e), i.map[e.id] = e;
}
function Gd(i, e, t) {
  const n = i.name, r = n.length;
  for (es.lastIndex = 0; ; ) {
    const s = es.exec(n), a = es.lastIndex;
    let o = s[1];
    const c = s[2] === "]", l = s[3];
    if (c && (o = o | 0), l === void 0 || l === "[" && a + 2 === r) {
      ro(t, l === void 0 ? new Bd(o, i, e) : new zd(o, i, e));
      break;
    } else {
      let m = t.map[o];
      m === void 0 && (m = new Vd(o), ro(t, m)), t = m;
    }
  }
}
class ar {
  constructor(e, t) {
    this.seq = [], this.map = {};
    const n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let a = 0; a < n; ++a) {
      const o = e.getActiveUniform(t, a), c = e.getUniformLocation(t, o.name);
      Gd(o, c, this);
    }
    const r = [], s = [];
    for (const a of this.seq)
      a.type === e.SAMPLER_2D_SHADOW || a.type === e.SAMPLER_CUBE_SHADOW || a.type === e.SAMPLER_2D_ARRAY_SHADOW ? r.push(a) : s.push(a);
    r.length > 0 && (this.seq = r.concat(s));
  }
  setValue(e, t, n, r) {
    const s = this.map[t];
    s !== void 0 && s.setValue(e, n, r);
  }
  setOptional(e, t, n) {
    const r = t[n];
    r !== void 0 && this.setValue(e, n, r);
  }
  static upload(e, t, n, r) {
    for (let s = 0, a = t.length; s !== a; ++s) {
      const o = t[s], c = n[o.id];
      c.needsUpdate !== !1 && o.setValue(e, c.value, r);
    }
  }
  static seqWithValue(e, t) {
    const n = [];
    for (let r = 0, s = e.length; r !== s; ++r) {
      const a = e[r];
      a.id in t && n.push(a);
    }
    return n;
  }
}
function so(i, e, t) {
  const n = i.createShader(e);
  return i.shaderSource(n, t), i.compileShader(n), n;
}
const Hd = 37297;
let kd = 0;
function Wd(i, e) {
  const t = i.split(`
`), n = [], r = Math.max(e - 6, 0), s = Math.min(e + 6, t.length);
  for (let a = r; a < s; a++) {
    const o = a + 1;
    n.push(`${o === e ? ">" : " "} ${o}: ${t[a]}`);
  }
  return n.join(`
`);
}
const ao = new De();
function Xd(i) {
  Be._getMatrix(ao, Be.workingColorSpace, i);
  const e = `mat3( ${ao.elements.map((t) => t.toFixed(4))} )`;
  switch (Be.getTransfer(i)) {
    case hr:
      return [e, "LinearTransferOETF"];
    case Ye:
      return [e, "sRGBTransferOETF"];
    default:
      return Re("WebGLProgram: Unsupported color space: ", i), [e, "LinearTransferOETF"];
  }
}
function oo(i, e, t) {
  const n = i.getShaderParameter(e, i.COMPILE_STATUS), s = (i.getShaderInfoLog(e) || "").trim();
  if (n && s === "") return "";
  const a = /ERROR: 0:(\d+)/.exec(s);
  if (a) {
    const o = parseInt(a[1]);
    return t.toUpperCase() + `

` + s + `

` + Wd(i.getShaderSource(e), o);
  } else
    return s;
}
function qd(i, e) {
  const t = Xd(e);
  return [`vec4 ${i}( vec4 value ) {`, `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`, "}"].join(`
`);
}
const Yd = { [vo]: "Linear", [Mo]: "Reinhard", [So]: "Cineon", [xo]: "ACESFilmic", [yo]: "AgX", [To]: "Neutral", [Eo]: "Custom" };
function Kd(i, e) {
  const t = Yd[e];
  return t === void 0 ? (Re("WebGLProgram: Unsupported toneMapping:", e), "vec3 " + i + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + i + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
const er = new D();
function Zd() {
  Be.getLuminanceCoefficients(er);
  const i = er.x.toFixed(4), e = er.y.toFixed(4), t = er.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${i}, ${e}, ${t} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function Jd(i) {
  return [i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(Ei).join(`
`);
}
function $d(i) {
  const e = [];
  for (const t in i) {
    const n = i[t];
    n !== !1 && e.push("#define " + t + " " + n);
  }
  return e.join(`
`);
}
function Qd(i, e) {
  const t = {}, n = i.getProgramParameter(e, i.ACTIVE_ATTRIBUTES);
  for (let r = 0; r < n; r++) {
    const s = i.getActiveAttrib(e, r), a = s.name;
    let o = 1;
    s.type === i.FLOAT_MAT2 && (o = 2), s.type === i.FLOAT_MAT3 && (o = 3), s.type === i.FLOAT_MAT4 && (o = 4), t[a] = { type: s.type, location: i.getAttribLocation(e, a), locationSize: o };
  }
  return t;
}
function Ei(i) {
  return i !== "";
}
function lo(i, e) {
  const t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
}
function co(i, e) {
  return i.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
const jd = /^[ \t]*#include +<([\w\d./]+)>/gm;
function qs(i) {
  return i.replace(jd, tp);
}
const ep = /* @__PURE__ */ new Map();
function tp(i, e) {
  let t = Ie[e];
  if (t === void 0) {
    const n = ep.get(e);
    if (n !== void 0)
      t = Ie[n], Re('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, n);
    else
      throw new Error("THREE.WebGLProgram: Can not resolve #include <" + e + ">");
  }
  return qs(t);
}
const np = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function ho(i) {
  return i.replace(np, ip);
}
function ip(i, e, t, n) {
  let r = "";
  for (let s = parseInt(e); s < parseInt(t); s++)
    r += n.replace(/\[\s*i\s*\]/g, "[ " + s + " ]").replace(/UNROLLED_LOOP_INDEX/g, s);
  return r;
}
function uo(i) {
  let e = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return i.precision === "highp" ? e += `
#define HIGH_PRECISION` : i.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : i.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
const rp = { [tr]: "SHADOWMAP_TYPE_PCF", [xi]: "SHADOWMAP_TYPE_VSM" };
function sp(i) {
  return rp[i.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
const ap = { [Vn]: "ENVMAP_TYPE_CUBE", [ci]: "ENVMAP_TYPE_CUBE", [dr]: "ENVMAP_TYPE_CUBE_UV" };
function op(i) {
  return i.envMap === !1 ? "ENVMAP_TYPE_CUBE" : ap[i.envMapMode] || "ENVMAP_TYPE_CUBE";
}
const lp = { [ci]: "ENVMAP_MODE_REFRACTION" };
function cp(i) {
  return i.envMap === !1 ? "ENVMAP_MODE_REFLECTION" : lp[i.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
const hp = { [_o]: "ENVMAP_BLENDING_MULTIPLY", [Fl]: "ENVMAP_BLENDING_MIX", [Ol]: "ENVMAP_BLENDING_ADD" };
function up(i) {
  return i.envMap === !1 ? "ENVMAP_BLENDING_NONE" : hp[i.combine] || "ENVMAP_BLENDING_NONE";
}
function fp(i) {
  const e = i.envMapCubeUVHeight;
  if (e === null) return null;
  const t = Math.log2(e) - 2, n = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 112)), texelHeight: n, maxMip: t };
}
function dp(i, e, t, n) {
  const r = i.getContext(), s = t.defines;
  let a = t.vertexShader, o = t.fragmentShader;
  const c = sp(t), l = op(t), u = cp(t), m = up(t), h = fp(t), p = Jd(t), v = $d(s), E = r.createProgram();
  let g, f, R = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (g = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, v].filter(Ei).join(`
`), g.length > 0 && (g += `
`), f = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, v].filter(Ei).join(`
`), f.length > 0 && (f += `
`)) : (g = [uo(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, v, t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", t.batching ? "#define USE_BATCHING" : "", t.batchingColor ? "#define USE_BATCHING_COLOR" : "", t.instancing ? "#define USE_INSTANCING" : "", t.instancingColor ? "#define USE_INSTANCING_COLOR" : "", t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.map ? "#define USE_MAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + u : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.mapUv ? "#define MAP_UV " + t.mapUv : "", t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "", t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "", t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "", t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "", t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "", t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "", t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "", t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "", t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "", t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "", t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "", t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "", t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "", t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "", t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "", t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "", t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "", t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "", t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "", t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "", t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "", t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "", t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "", t.vertexNormals ? "#define HAS_NORMAL" : "", t.vertexColors ? "#define USE_COLOR" : "", t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.skinning ? "#define USE_SKINNING" : "", t.morphTargets ? "#define USE_MORPHTARGETS" : "", t.morphNormals && t.flatShading === !1 ? "#define USE_MORPHNORMALS" : "", t.morphColors ? "#define USE_MORPHCOLORS" : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + c : "", t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(Ei).join(`
`), f = [uo(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, v, t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", t.map ? "#define USE_MAP" : "", t.matcap ? "#define USE_MATCAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + l : "", t.envMap ? "#define " + u : "", t.envMap ? "#define " + m : "", h ? "#define CUBEUV_TEXEL_WIDTH " + h.texelWidth : "", h ? "#define CUBEUV_TEXEL_HEIGHT " + h.texelHeight : "", h ? "#define CUBEUV_MAX_MIP " + h.maxMip + ".0" : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoat ? "#define USE_CLEARCOAT" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.dispersion ? "#define USE_DISPERSION" : "", t.iridescence ? "#define USE_IRIDESCENCE" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaTest ? "#define USE_ALPHATEST" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.sheen ? "#define USE_SHEEN" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "", t.vertexColors || t.instancingColor ? "#define USE_COLOR" : "", t.vertexAlphas || t.batchingColor ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.gradientMap ? "#define USE_GRADIENTMAP" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + c : "", t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.numLightProbeGrids > 0 ? "#define USE_LIGHT_PROBES_GRID" : "", t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", t.toneMapping !== Qt ? "#define TONE_MAPPING" : "", t.toneMapping !== Qt ? Ie.tonemapping_pars_fragment : "", t.toneMapping !== Qt ? Kd("toneMapping", t.toneMapping) : "", t.dithering ? "#define DITHERING" : "", t.opaque ? "#define OPAQUE" : "", Ie.colorspace_pars_fragment, qd("linearToOutputTexel", t.outputColorSpace), Zd(), t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "", `
`].filter(Ei).join(`
`)), a = qs(a), a = lo(a, t), a = co(a, t), o = qs(o), o = lo(o, t), o = co(o, t), a = ho(a), o = ho(o), t.isRawShaderMaterial !== !0 && (R = `#version 300 es
`, g = [p, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + g, f = ["#define varying in", t.glslVersion === ya ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", t.glslVersion === ya ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + f);
  const b = R + g + a, S = R + f + o, A = so(r, r.VERTEX_SHADER, b), T = so(r, r.FRAGMENT_SHADER, S);
  r.attachShader(E, A), r.attachShader(E, T), t.index0AttributeName !== void 0 ? r.bindAttribLocation(E, 0, t.index0AttributeName) : t.hasPositionAttribute === !0 && r.bindAttribLocation(E, 0, "position"), r.linkProgram(E);
  function w(P) {
    if (i.debug.checkShaderErrors) {
      const F = r.getProgramInfoLog(E) || "", q = r.getShaderInfoLog(A) || "", Y = r.getShaderInfoLog(T) || "", O = F.trim(), k = q.trim(), H = Y.trim();
      let $ = !0, j = !0;
      if (r.getProgramParameter(E, r.LINK_STATUS) === !1)
        if ($ = !1, typeof i.debug.onShaderError == "function")
          i.debug.onShaderError(r, E, A, T);
        else {
          const le = oo(r, A, "vertex"), ce = oo(r, T, "fragment");
          Ge("WebGLProgram: Shader Error " + r.getError() + " - VALIDATE_STATUS " + r.getProgramParameter(E, r.VALIDATE_STATUS) + `

Material Name: ` + P.name + `
Material Type: ` + P.type + `

Program Info Log: ` + O + `
` + le + `
` + ce);
        }
      else O !== "" ? Re("WebGLProgram: Program Info Log:", O) : (k === "" || H === "") && (j = !1);
      j && (P.diagnostics = { runnable: $, programLog: O, vertexShader: { log: k, prefix: g }, fragmentShader: { log: H, prefix: f } });
    }
    r.deleteShader(A), r.deleteShader(T), _ = new ar(r, E), y = Qd(r, E);
  }
  let _;
  this.getUniforms = function() {
    return _ === void 0 && w(this), _;
  };
  let y;
  this.getAttributes = function() {
    return y === void 0 && w(this), y;
  };
  let I = t.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return I === !1 && (I = r.getProgramParameter(E, Hd)), I;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), r.deleteProgram(E), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = kd++, this.cacheKey = e, this.usedTimes = 1, this.program = E, this.vertexShader = A, this.fragmentShader = T, this;
}
let pp = 0;
class mp {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e, t, n) {
    const r = this._getShaderCacheForMaterial(e);
    return r.has(t) === !1 && (r.add(t), t.usedTimes++), r.has(n) === !1 && (r.add(n), n.usedTimes++), this;
  }
  remove(e) {
    const t = this.materialCache.get(e);
    for (const n of t)
      n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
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
    let n = t.get(e);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), t.set(e, n)), n;
  }
  _getShaderStage(e) {
    const t = this.shaderCache;
    let n = t.get(e);
    return n === void 0 && (n = new gp(e), t.set(e, n)), n;
  }
}
class gp {
  constructor(e) {
    this.id = pp++, this.code = e, this.usedTimes = 0;
  }
}
function _p(i) {
  return i === Gn || i === or || i === lr;
}
function vp(i, e, t, n, r, s) {
  const a = new Go(), o = new mp(), c = /* @__PURE__ */ new Set(), l = [], u = /* @__PURE__ */ new Map(), m = n.logarithmicDepthBuffer;
  let h = n.precision;
  const p = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distance", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function v(_) {
    return c.add(_), _ === 0 ? "uv" : `uv${_}`;
  }
  function E(_, y, I, P, F, q) {
    const Y = P.fog, O = F.geometry, k = _.isMeshStandardMaterial || _.isMeshLambertMaterial || _.isMeshPhongMaterial ? P.environment : null, H = _.isMeshStandardMaterial || _.isMeshLambertMaterial && !_.envMap || _.isMeshPhongMaterial && !_.envMap, $ = e.get(_.envMap || k, H), j = $ && $.mapping === dr ? $.image.height : null, le = p[_.type];
    _.precision !== null && (h = n.getMaxPrecision(_.precision), h !== _.precision && Re("WebGLProgram.getParameters:", _.precision, "not supported, using", h, "instead."));
    const ce = O.morphAttributes.position || O.morphAttributes.normal || O.morphAttributes.color, me = ce !== void 0 ? ce.length : 0;
    let He = 0;
    O.morphAttributes.position !== void 0 && (He = 1), O.morphAttributes.normal !== void 0 && (He = 2), O.morphAttributes.color !== void 0 && (He = 3);
    let et, ke, J, ie;
    if (le) {
      const ve = Zt[le];
      et = ve.vertexShader, ke = ve.fragmentShader;
    } else {
      et = _.vertexShader, ke = _.fragmentShader;
      const ve = o.getVertexShaderStage(_), nt = o.getFragmentShaderStage(_);
      o.update(_, ve, nt), J = ve.id, ie = nt.id;
    }
    const ee = i.getRenderTarget(), Ce = i.state.buffers.depth.getReversed(), Pe = F.isInstancedMesh === !0, Ae = F.isBatchedMesh === !0, rt = !!_.map, Oe = !!_.matcap, Ze = !!$, We = !!_.aoMap, ze = !!_.lightMap, ot = !!_.bumpMap && _.wireframe === !1, ut = !!_.normalMap, mt = !!_.displacementMap, _t = !!_.emissiveMap, tt = !!_.metalnessMap, lt = !!_.roughnessMap, L = _.anisotropy > 0, At = _.clearcoat > 0, qe = _.dispersion > 0, x = _.iridescence > 0, d = _.sheen > 0, N = _.transmission > 0, V = L && !!_.anisotropyMap, W = At && !!_.clearcoatMap, te = At && !!_.clearcoatNormalMap, re = At && !!_.clearcoatRoughnessMap, X = x && !!_.iridescenceMap, Z = x && !!_.iridescenceThicknessMap, se = d && !!_.sheenColorMap, xe = d && !!_.sheenRoughnessMap, he = !!_.specularMap, ae = !!_.specularColorMap, Te = !!_.specularIntensityMap, be = N && !!_.transmissionMap, Le = N && !!_.thicknessMap, C = !!_.gradientMap, ne = !!_.alphaMap, K = _.alphaTest > 0, oe = !!_.alphaHash, pe = !!_.extensions;
    let Q = Qt;
    _.toneMapped && (ee === null || ee.isXRRenderTarget === !0) && (Q = i.toneMapping);
    const Se = { shaderID: le, shaderType: _.type, shaderName: _.name, vertexShader: et, fragmentShader: ke, defines: _.defines, customVertexShaderID: J, customFragmentShaderID: ie, isRawShaderMaterial: _.isRawShaderMaterial === !0, glslVersion: _.glslVersion, precision: h, batching: Ae, batchingColor: Ae && F._colorsTexture !== null, instancing: Pe, instancingColor: Pe && F.instanceColor !== null, instancingMorph: Pe && F.morphTexture !== null, outputColorSpace: ee === null ? i.outputColorSpace : ee.isXRRenderTarget === !0 ? ee.texture.colorSpace : Be.workingColorSpace, alphaToCoverage: !!_.alphaToCoverage, map: rt, matcap: Oe, envMap: Ze, envMapMode: Ze && $.mapping, envMapCubeUVHeight: j, aoMap: We, lightMap: ze, bumpMap: ot, normalMap: ut, displacementMap: mt, emissiveMap: _t, normalMapObjectSpace: ut && _.normalMapType === Vl, normalMapTangentSpace: ut && _.normalMapType === Sa, packedNormalMap: ut && _.normalMapType === Sa && _p(_.normalMap.format), metalnessMap: tt, roughnessMap: lt, anisotropy: L, anisotropyMap: V, clearcoat: At, clearcoatMap: W, clearcoatNormalMap: te, clearcoatRoughnessMap: re, dispersion: qe, iridescence: x, iridescenceMap: X, iridescenceThicknessMap: Z, sheen: d, sheenColorMap: se, sheenRoughnessMap: xe, specularMap: he, specularColorMap: ae, specularIntensityMap: Te, transmission: N, transmissionMap: be, thicknessMap: Le, gradientMap: C, opaque: _.transparent === !1 && _.blending === zn && _.alphaToCoverage === !1, alphaMap: ne, alphaTest: K, alphaHash: oe, combine: _.combine, mapUv: rt && v(_.map.channel), aoMapUv: We && v(_.aoMap.channel), lightMapUv: ze && v(_.lightMap.channel), bumpMapUv: ot && v(_.bumpMap.channel), normalMapUv: ut && v(_.normalMap.channel), displacementMapUv: mt && v(_.displacementMap.channel), emissiveMapUv: _t && v(_.emissiveMap.channel), metalnessMapUv: tt && v(_.metalnessMap.channel), roughnessMapUv: lt && v(_.roughnessMap.channel), anisotropyMapUv: V && v(_.anisotropyMap.channel), clearcoatMapUv: W && v(_.clearcoatMap.channel), clearcoatNormalMapUv: te && v(_.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: re && v(_.clearcoatRoughnessMap.channel), iridescenceMapUv: X && v(_.iridescenceMap.channel), iridescenceThicknessMapUv: Z && v(_.iridescenceThicknessMap.channel), sheenColorMapUv: se && v(_.sheenColorMap.channel), sheenRoughnessMapUv: xe && v(_.sheenRoughnessMap.channel), specularMapUv: he && v(_.specularMap.channel), specularColorMapUv: ae && v(_.specularColorMap.channel), specularIntensityMapUv: Te && v(_.specularIntensityMap.channel), transmissionMapUv: be && v(_.transmissionMap.channel), thicknessMapUv: Le && v(_.thicknessMap.channel), alphaMapUv: ne && v(_.alphaMap.channel), vertexTangents: !!O.attributes.tangent && (ut || L), vertexNormals: !!O.attributes.normal, vertexColors: _.vertexColors, vertexAlphas: _.vertexColors === !0 && !!O.attributes.color && O.attributes.color.itemSize === 4, pointsUvs: F.isPoints === !0 && !!O.attributes.uv && (rt || ne), fog: !!Y, useFog: _.fog === !0, fogExp2: !!Y && Y.isFogExp2, flatShading: _.wireframe === !1 && (_.flatShading === !0 || O.attributes.normal === void 0 && ut === !1 && (_.isMeshLambertMaterial || _.isMeshPhongMaterial || _.isMeshStandardMaterial || _.isMeshPhysicalMaterial)), sizeAttenuation: _.sizeAttenuation === !0, logarithmicDepthBuffer: m, reversedDepthBuffer: Ce, skinning: F.isSkinnedMesh === !0, hasPositionAttribute: O.attributes.position !== void 0, morphTargets: O.morphAttributes.position !== void 0, morphNormals: O.morphAttributes.normal !== void 0, morphColors: O.morphAttributes.color !== void 0, morphTargetsCount: me, morphTextureStride: He, numDirLights: y.directional.length, numPointLights: y.point.length, numSpotLights: y.spot.length, numSpotLightMaps: y.spotLightMap.length, numRectAreaLights: y.rectArea.length, numHemiLights: y.hemi.length, numDirLightShadows: y.directionalShadowMap.length, numPointLightShadows: y.pointShadowMap.length, numSpotLightShadows: y.spotShadowMap.length, numSpotLightShadowsWithMaps: y.numSpotLightShadowsWithMaps, numLightProbes: y.numLightProbes, numLightProbeGrids: q.length, numClippingPlanes: s.numPlanes, numClipIntersection: s.numIntersection, dithering: _.dithering, shadowMapEnabled: i.shadowMap.enabled && I.length > 0, shadowMapType: i.shadowMap.type, toneMapping: Q, decodeVideoTexture: rt && _.map.isVideoTexture === !0 && Be.getTransfer(_.map.colorSpace) === Ye, decodeVideoTextureEmissive: _t && _.emissiveMap.isVideoTexture === !0 && Be.getTransfer(_.emissiveMap.colorSpace) === Ye, premultipliedAlpha: _.premultipliedAlpha, doubleSided: _.side === un, flipSided: _.side === Rt, useDepthPacking: _.depthPacking >= 0, depthPacking: _.depthPacking || 0, index0AttributeName: _.index0AttributeName, extensionClipCullDistance: pe && _.extensions.clipCullDistance === !0 && t.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (pe && _.extensions.multiDraw === !0 || Ae) && t.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: t.has("KHR_parallel_shader_compile"), customProgramCacheKey: _.customProgramCacheKey() };
    return Se.vertexUv1s = c.has(1), Se.vertexUv2s = c.has(2), Se.vertexUv3s = c.has(3), c.clear(), Se;
  }
  function g(_) {
    const y = [];
    if (_.shaderID ? y.push(_.shaderID) : (y.push(_.customVertexShaderID), y.push(_.customFragmentShaderID)), _.defines !== void 0)
      for (const I in _.defines)
        y.push(I), y.push(_.defines[I]);
    return _.isRawShaderMaterial === !1 && (f(y, _), R(y, _), y.push(i.outputColorSpace)), y.push(_.customProgramCacheKey), y.join();
  }
  function f(_, y) {
    _.push(y.precision), _.push(y.outputColorSpace), _.push(y.envMapMode), _.push(y.envMapCubeUVHeight), _.push(y.mapUv), _.push(y.alphaMapUv), _.push(y.lightMapUv), _.push(y.aoMapUv), _.push(y.bumpMapUv), _.push(y.normalMapUv), _.push(y.displacementMapUv), _.push(y.emissiveMapUv), _.push(y.metalnessMapUv), _.push(y.roughnessMapUv), _.push(y.anisotropyMapUv), _.push(y.clearcoatMapUv), _.push(y.clearcoatNormalMapUv), _.push(y.clearcoatRoughnessMapUv), _.push(y.iridescenceMapUv), _.push(y.iridescenceThicknessMapUv), _.push(y.sheenColorMapUv), _.push(y.sheenRoughnessMapUv), _.push(y.specularMapUv), _.push(y.specularColorMapUv), _.push(y.specularIntensityMapUv), _.push(y.transmissionMapUv), _.push(y.thicknessMapUv), _.push(y.combine), _.push(y.fogExp2), _.push(y.sizeAttenuation), _.push(y.morphTargetsCount), _.push(y.morphAttributeCount), _.push(y.numDirLights), _.push(y.numPointLights), _.push(y.numSpotLights), _.push(y.numSpotLightMaps), _.push(y.numHemiLights), _.push(y.numRectAreaLights), _.push(y.numDirLightShadows), _.push(y.numPointLightShadows), _.push(y.numSpotLightShadows), _.push(y.numSpotLightShadowsWithMaps), _.push(y.numLightProbes), _.push(y.shadowMapType), _.push(y.toneMapping), _.push(y.numClippingPlanes), _.push(y.numClipIntersection), _.push(y.depthPacking);
  }
  function R(_, y) {
    a.disableAll(), y.instancing && a.enable(0), y.instancingColor && a.enable(1), y.instancingMorph && a.enable(2), y.matcap && a.enable(3), y.envMap && a.enable(4), y.normalMapObjectSpace && a.enable(5), y.normalMapTangentSpace && a.enable(6), y.clearcoat && a.enable(7), y.iridescence && a.enable(8), y.alphaTest && a.enable(9), y.vertexColors && a.enable(10), y.vertexAlphas && a.enable(11), y.vertexUv1s && a.enable(12), y.vertexUv2s && a.enable(13), y.vertexUv3s && a.enable(14), y.vertexTangents && a.enable(15), y.anisotropy && a.enable(16), y.alphaHash && a.enable(17), y.batching && a.enable(18), y.dispersion && a.enable(19), y.batchingColor && a.enable(20), y.gradientMap && a.enable(21), y.packedNormalMap && a.enable(22), y.vertexNormals && a.enable(23), _.push(a.mask), a.disableAll(), y.fog && a.enable(0), y.useFog && a.enable(1), y.flatShading && a.enable(2), y.logarithmicDepthBuffer && a.enable(3), y.reversedDepthBuffer && a.enable(4), y.skinning && a.enable(5), y.morphTargets && a.enable(6), y.morphNormals && a.enable(7), y.morphColors && a.enable(8), y.premultipliedAlpha && a.enable(9), y.shadowMapEnabled && a.enable(10), y.doubleSided && a.enable(11), y.flipSided && a.enable(12), y.useDepthPacking && a.enable(13), y.dithering && a.enable(14), y.transmission && a.enable(15), y.sheen && a.enable(16), y.opaque && a.enable(17), y.pointsUvs && a.enable(18), y.decodeVideoTexture && a.enable(19), y.decodeVideoTextureEmissive && a.enable(20), y.alphaToCoverage && a.enable(21), y.numLightProbeGrids > 0 && a.enable(22), y.hasPositionAttribute && a.enable(23), _.push(a.mask);
  }
  function b(_) {
    const y = p[_.type];
    let I;
    if (y) {
      const P = Zt[y];
      I = Vc.clone(P.uniforms);
    } else
      I = _.uniforms;
    return I;
  }
  function S(_, y) {
    let I = u.get(y);
    return I !== void 0 ? ++I.usedTimes : (I = new dp(i, y, _, r), l.push(I), u.set(y, I)), I;
  }
  function A(_) {
    if (--_.usedTimes === 0) {
      const y = l.indexOf(_);
      l[y] = l[l.length - 1], l.pop(), u.delete(_.cacheKey), _.destroy();
    }
  }
  function T(_) {
    o.remove(_);
  }
  function w() {
    o.dispose();
  }
  return { getParameters: E, getProgramCacheKey: g, getUniforms: b, acquireProgram: S, releaseProgram: A, releaseShaderCache: T, programs: l, dispose: w };
}
function Mp() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(a) {
    return i.has(a);
  }
  function t(a) {
    let o = i.get(a);
    return o === void 0 && (o = {}, i.set(a, o)), o;
  }
  function n(a) {
    i.delete(a);
  }
  function r(a, o, c) {
    i.get(a)[o] = c;
  }
  function s() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return { has: e, get: t, remove: n, update: r, dispose: s };
}
function Sp(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.material.id !== e.material.id ? i.material.id - e.material.id : i.materialVariant !== e.materialVariant ? i.materialVariant - e.materialVariant : i.z !== e.z ? i.z - e.z : i.id - e.id;
}
function fo(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.z !== e.z ? e.z - i.z : i.id - e.id;
}
function po() {
  const i = [];
  let e = 0;
  const t = [], n = [], r = [];
  function s() {
    e = 0, t.length = 0, n.length = 0, r.length = 0;
  }
  function a(h) {
    let p = 0;
    return h.isInstancedMesh && (p += 2), h.isSkinnedMesh && (p += 1), p;
  }
  function o(h, p, v, E, g, f) {
    let R = i[e];
    return R === void 0 ? (R = { id: h.id, object: h, geometry: p, material: v, materialVariant: a(h), groupOrder: E, renderOrder: h.renderOrder, z: g, group: f }, i[e] = R) : (R.id = h.id, R.object = h, R.geometry = p, R.material = v, R.materialVariant = a(h), R.groupOrder = E, R.renderOrder = h.renderOrder, R.z = g, R.group = f), e++, R;
  }
  function c(h, p, v, E, g, f) {
    const R = o(h, p, v, E, g, f);
    v.transmission > 0 ? n.push(R) : v.transparent === !0 ? r.push(R) : t.push(R);
  }
  function l(h, p, v, E, g, f) {
    const R = o(h, p, v, E, g, f);
    v.transmission > 0 ? n.unshift(R) : v.transparent === !0 ? r.unshift(R) : t.unshift(R);
  }
  function u(h, p, v) {
    t.length > 1 && t.sort(h || Sp), n.length > 1 && n.sort(p || fo), r.length > 1 && r.sort(p || fo), v && (t.reverse(), n.reverse(), r.reverse());
  }
  function m() {
    for (let h = e, p = i.length; h < p; h++) {
      const v = i[h];
      if (v.id === null) break;
      v.id = null, v.object = null, v.geometry = null, v.material = null, v.group = null;
    }
  }
  return { opaque: t, transmissive: n, transparent: r, init: s, push: c, unshift: l, finish: m, sort: u };
}
function xp() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(n, r) {
    const s = i.get(n);
    let a;
    return s === void 0 ? (a = new po(), i.set(n, [a])) : r >= s.length ? (a = new po(), s.push(a)) : a = s[r], a;
  }
  function t() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: t };
}
function Ep() {
  const i = {};
  return { get: function(e) {
    if (i[e.id] !== void 0)
      return i[e.id];
    let t;
    switch (e.type) {
      case "DirectionalLight":
        t = { direction: new D(), color: new Xe() };
        break;
      case "SpotLight":
        t = { position: new D(), direction: new D(), color: new Xe(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        t = { position: new D(), color: new Xe(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        t = { direction: new D(), skyColor: new Xe(), groundColor: new Xe() };
        break;
      case "RectAreaLight":
        t = { color: new Xe(), position: new D(), halfWidth: new D(), halfHeight: new D() };
        break;
    }
    return i[e.id] = t, t;
  } };
}
function yp() {
  const i = {};
  return { get: function(e) {
    if (i[e.id] !== void 0)
      return i[e.id];
    let t;
    switch (e.type) {
      case "DirectionalLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new we() };
        break;
      case "SpotLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new we() };
        break;
      case "PointLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new we(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return i[e.id] = t, t;
  } };
}
let Tp = 0;
function Ap(i, e) {
  return (e.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (i.map ? 1 : 0);
}
function bp(i) {
  const e = new Ep(), t = yp(), n = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let l = 0; l < 9; l++) n.probe.push(new D());
  const r = new D(), s = new ft(), a = new ft();
  function o(l) {
    let u = 0, m = 0, h = 0;
    for (let y = 0; y < 9; y++) n.probe[y].set(0, 0, 0);
    let p = 0, v = 0, E = 0, g = 0, f = 0, R = 0, b = 0, S = 0, A = 0, T = 0, w = 0;
    l.sort(Ap);
    for (let y = 0, I = l.length; y < I; y++) {
      const P = l[y], F = P.color, q = P.intensity, Y = P.distance;
      let O = null;
      if (P.shadow && P.shadow.map && (P.shadow.map.texture.format === Gn ? O = P.shadow.map.texture : O = P.shadow.map.depthTexture || P.shadow.map.texture), P.isAmbientLight)
        u += F.r * q, m += F.g * q, h += F.b * q;
      else if (P.isLightProbe) {
        for (let k = 0; k < 9; k++)
          n.probe[k].addScaledVector(P.sh.coefficients[k], q);
        w++;
      } else if (P.isDirectionalLight) {
        const k = e.get(P);
        if (k.color.copy(P.color).multiplyScalar(P.intensity), P.castShadow) {
          const H = P.shadow, $ = t.get(P);
          $.shadowIntensity = H.intensity, $.shadowBias = H.bias, $.shadowNormalBias = H.normalBias, $.shadowRadius = H.radius, $.shadowMapSize = H.mapSize, n.directionalShadow[p] = $, n.directionalShadowMap[p] = O, n.directionalShadowMatrix[p] = P.shadow.matrix, R++;
        }
        n.directional[p] = k, p++;
      } else if (P.isSpotLight) {
        const k = e.get(P);
        k.position.setFromMatrixPosition(P.matrixWorld), k.color.copy(F).multiplyScalar(q), k.distance = Y, k.coneCos = Math.cos(P.angle), k.penumbraCos = Math.cos(P.angle * (1 - P.penumbra)), k.decay = P.decay, n.spot[E] = k;
        const H = P.shadow;
        if (P.map && (n.spotLightMap[A] = P.map, A++, H.updateMatrices(P), P.castShadow && T++), n.spotLightMatrix[E] = H.matrix, P.castShadow) {
          const $ = t.get(P);
          $.shadowIntensity = H.intensity, $.shadowBias = H.bias, $.shadowNormalBias = H.normalBias, $.shadowRadius = H.radius, $.shadowMapSize = H.mapSize, n.spotShadow[E] = $, n.spotShadowMap[E] = O, S++;
        }
        E++;
      } else if (P.isRectAreaLight) {
        const k = e.get(P);
        k.color.copy(F).multiplyScalar(q), k.halfWidth.set(P.width * 0.5, 0, 0), k.halfHeight.set(0, P.height * 0.5, 0), n.rectArea[g] = k, g++;
      } else if (P.isPointLight) {
        const k = e.get(P);
        if (k.color.copy(P.color).multiplyScalar(P.intensity), k.distance = P.distance, k.decay = P.decay, P.castShadow) {
          const H = P.shadow, $ = t.get(P);
          $.shadowIntensity = H.intensity, $.shadowBias = H.bias, $.shadowNormalBias = H.normalBias, $.shadowRadius = H.radius, $.shadowMapSize = H.mapSize, $.shadowCameraNear = H.camera.near, $.shadowCameraFar = H.camera.far, n.pointShadow[v] = $, n.pointShadowMap[v] = O, n.pointShadowMatrix[v] = P.shadow.matrix, b++;
        }
        n.point[v] = k, v++;
      } else if (P.isHemisphereLight) {
        const k = e.get(P);
        k.skyColor.copy(P.color).multiplyScalar(q), k.groundColor.copy(P.groundColor).multiplyScalar(q), n.hemi[f] = k, f++;
      }
    }
    g > 0 && (i.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = ue.LTC_FLOAT_1, n.rectAreaLTC2 = ue.LTC_FLOAT_2) : (n.rectAreaLTC1 = ue.LTC_HALF_1, n.rectAreaLTC2 = ue.LTC_HALF_2)), n.ambient[0] = u, n.ambient[1] = m, n.ambient[2] = h;
    const _ = n.hash;
    (_.directionalLength !== p || _.pointLength !== v || _.spotLength !== E || _.rectAreaLength !== g || _.hemiLength !== f || _.numDirectionalShadows !== R || _.numPointShadows !== b || _.numSpotShadows !== S || _.numSpotMaps !== A || _.numLightProbes !== w) && (n.directional.length = p, n.spot.length = E, n.rectArea.length = g, n.point.length = v, n.hemi.length = f, n.directionalShadow.length = R, n.directionalShadowMap.length = R, n.pointShadow.length = b, n.pointShadowMap.length = b, n.spotShadow.length = S, n.spotShadowMap.length = S, n.directionalShadowMatrix.length = R, n.pointShadowMatrix.length = b, n.spotLightMatrix.length = S + A - T, n.spotLightMap.length = A, n.numSpotLightShadowsWithMaps = T, n.numLightProbes = w, _.directionalLength = p, _.pointLength = v, _.spotLength = E, _.rectAreaLength = g, _.hemiLength = f, _.numDirectionalShadows = R, _.numPointShadows = b, _.numSpotShadows = S, _.numSpotMaps = A, _.numLightProbes = w, n.version = Tp++);
  }
  function c(l, u) {
    let m = 0, h = 0, p = 0, v = 0, E = 0;
    const g = u.matrixWorldInverse;
    for (let f = 0, R = l.length; f < R; f++) {
      const b = l[f];
      if (b.isDirectionalLight) {
        const S = n.directional[m];
        S.direction.setFromMatrixPosition(b.matrixWorld), r.setFromMatrixPosition(b.target.matrixWorld), S.direction.sub(r), S.direction.transformDirection(g), m++;
      } else if (b.isSpotLight) {
        const S = n.spot[p];
        S.position.setFromMatrixPosition(b.matrixWorld), S.position.applyMatrix4(g), S.direction.setFromMatrixPosition(b.matrixWorld), r.setFromMatrixPosition(b.target.matrixWorld), S.direction.sub(r), S.direction.transformDirection(g), p++;
      } else if (b.isRectAreaLight) {
        const S = n.rectArea[v];
        S.position.setFromMatrixPosition(b.matrixWorld), S.position.applyMatrix4(g), a.identity(), s.copy(b.matrixWorld), s.premultiply(g), a.extractRotation(s), S.halfWidth.set(b.width * 0.5, 0, 0), S.halfHeight.set(0, b.height * 0.5, 0), S.halfWidth.applyMatrix4(a), S.halfHeight.applyMatrix4(a), v++;
      } else if (b.isPointLight) {
        const S = n.point[h];
        S.position.setFromMatrixPosition(b.matrixWorld), S.position.applyMatrix4(g), h++;
      } else if (b.isHemisphereLight) {
        const S = n.hemi[E];
        S.direction.setFromMatrixPosition(b.matrixWorld), S.direction.transformDirection(g), E++;
      }
    }
  }
  return { setup: o, setupView: c, state: n };
}
function mo(i) {
  const e = new bp(i), t = [], n = [], r = [];
  function s(h) {
    m.camera = h, t.length = 0, n.length = 0, r.length = 0;
  }
  function a(h) {
    t.push(h);
  }
  function o(h) {
    n.push(h);
  }
  function c(h) {
    r.push(h);
  }
  function l() {
    e.setup(t);
  }
  function u(h) {
    e.setupView(t, h);
  }
  const m = { lightsArray: t, shadowsArray: n, lightProbeGridArray: r, camera: null, lights: e, transmissionRenderTarget: {}, textureUnits: 0 };
  return { init: s, state: m, setupLights: l, setupLightsView: u, pushLight: a, pushShadow: o, pushLightProbeGrid: c };
}
function Rp(i) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(r, s = 0) {
    const a = e.get(r);
    let o;
    return a === void 0 ? (o = new mo(i), e.set(r, [o])) : s >= a.length ? (o = new mo(i), a.push(o)) : o = a[s], o;
  }
  function n() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: n };
}
const wp = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Cp = `uniform sampler2D shadow_pass;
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
}`, Pp = [new D(1, 0, 0), new D(-1, 0, 0), new D(0, 1, 0), new D(0, -1, 0), new D(0, 0, 1), new D(0, 0, -1)], Lp = [new D(0, -1, 0), new D(0, -1, 0), new D(0, 0, 1), new D(0, 0, -1), new D(0, -1, 0), new D(0, -1, 0)], go = new ft(), Si = new D(), ts = new D();
function Up(i, e, t) {
  let n = new qo();
  const r = new we(), s = new we(), a = new ht(), o = new Wc(), c = new Xc(), l = {}, u = t.maxTextureSize, m = { [mn]: Rt, [Rt]: mn, [un]: un }, h = new kt({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new we() }, radius: { value: 4 } }, vertexShader: wp, fragmentShader: Cp }), p = h.clone();
  p.defines.HORIZONTAL_PASS = 1;
  const v = new rn();
  v.setAttribute("position", new en(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  const E = new nn(v, h), g = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = tr;
  let f = this.type;
  this.render = function(T, w, _) {
    if (g.enabled === !1 || g.autoUpdate === !1 && g.needsUpdate === !1 || T.length === 0) return;
    this.type === _l && (Re("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."), this.type = tr);
    const y = i.getRenderTarget(), I = i.getActiveCubeFace(), P = i.getActiveMipmapLevel(), F = i.state;
    F.setBlending(dn), F.buffers.depth.getReversed() === !0 ? F.buffers.color.setClear(0, 0, 0, 0) : F.buffers.color.setClear(1, 1, 1, 1), F.buffers.depth.setTest(!0), F.setScissorTest(!1);
    const q = f !== this.type;
    q && w.traverse(function(Y) {
      Y.material && (Array.isArray(Y.material) ? Y.material.forEach((O) => O.needsUpdate = !0) : Y.material.needsUpdate = !0);
    });
    for (let Y = 0, O = T.length; Y < O; Y++) {
      const k = T[Y], H = k.shadow;
      if (H === void 0) {
        Re("WebGLShadowMap:", k, "has no shadow.");
        continue;
      }
      if (H.autoUpdate === !1 && H.needsUpdate === !1) continue;
      r.copy(H.mapSize);
      const $ = H.getFrameExtents();
      r.multiply($), s.copy(H.mapSize), (r.x > u || r.y > u) && (r.x > u && (s.x = Math.floor(u / $.x), r.x = s.x * $.x, H.mapSize.x = s.x), r.y > u && (s.y = Math.floor(u / $.y), r.y = s.y * $.y, H.mapSize.y = s.y));
      const j = i.state.buffers.depth.getReversed();
      if (H.camera._reversedDepth = j, H.map === null || q === !0) {
        if (H.map !== null && (H.map.depthTexture !== null && (H.map.depthTexture.dispose(), H.map.depthTexture = null), H.map.dispose()), this.type === xi) {
          if (k.isPointLight) {
            Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
            continue;
          }
          H.map = new jt(r.x, r.y, { format: Gn, type: gn, minFilter: Et, magFilter: Et, generateMipmaps: !1 }), H.map.texture.name = k.name + ".shadowMap", H.map.depthTexture = new hi(r.x, r.y, Jt), H.map.depthTexture.name = k.name + ".shadowMapDepth", H.map.depthTexture.format = _n, H.map.depthTexture.compareFunction = null, H.map.depthTexture.minFilter = vt, H.map.depthTexture.magFilter = vt;
        } else
          k.isPointLight ? (H.map = new tl(r.x), H.map.depthTexture = new Ec(r.x, tn)) : (H.map = new jt(r.x, r.y), H.map.depthTexture = new hi(r.x, r.y, tn)), H.map.depthTexture.name = k.name + ".shadowMap", H.map.depthTexture.format = _n, this.type === tr ? (H.map.depthTexture.compareFunction = j ? ta : ea, H.map.depthTexture.minFilter = Et, H.map.depthTexture.magFilter = Et) : (H.map.depthTexture.compareFunction = null, H.map.depthTexture.minFilter = vt, H.map.depthTexture.magFilter = vt);
        H.camera.updateProjectionMatrix();
      }
      const le = H.map.isWebGLCubeRenderTarget ? 6 : 1;
      for (let ce = 0; ce < le; ce++) {
        if (H.map.isWebGLCubeRenderTarget)
          i.setRenderTarget(H.map, ce), i.clear();
        else {
          ce === 0 && (i.setRenderTarget(H.map), i.clear());
          const me = H.getViewport(ce);
          a.set(s.x * me.x, s.y * me.y, s.x * me.z, s.y * me.w), F.viewport(a);
        }
        if (k.isPointLight) {
          const me = H.camera, He = H.matrix, et = k.distance || me.far;
          et !== me.far && (me.far = et, me.updateProjectionMatrix()), Si.setFromMatrixPosition(k.matrixWorld), me.position.copy(Si), ts.copy(me.position), ts.add(Pp[ce]), me.up.copy(Lp[ce]), me.lookAt(ts), me.updateMatrixWorld(), He.makeTranslation(-Si.x, -Si.y, -Si.z), go.multiplyMatrices(me.projectionMatrix, me.matrixWorldInverse), H._frustum.setFromProjectionMatrix(go, me.coordinateSystem, me.reversedDepth);
        } else
          H.updateMatrices(k);
        n = H.getFrustum(), S(w, _, H.camera, k, this.type);
      }
      H.isPointLightShadow !== !0 && this.type === xi && R(H, _), H.needsUpdate = !1;
    }
    f = this.type, g.needsUpdate = !1, i.setRenderTarget(y, I, P);
  };
  function R(T, w) {
    const _ = e.update(E);
    h.defines.VSM_SAMPLES !== T.blurSamples && (h.defines.VSM_SAMPLES = T.blurSamples, p.defines.VSM_SAMPLES = T.blurSamples, h.needsUpdate = !0, p.needsUpdate = !0), T.mapPass === null && (T.mapPass = new jt(r.x, r.y, { format: Gn, type: gn })), h.uniforms.shadow_pass.value = T.map.depthTexture, h.uniforms.resolution.value = T.mapSize, h.uniforms.radius.value = T.radius, i.setRenderTarget(T.mapPass), i.clear(), i.renderBufferDirect(w, null, _, h, E, null), p.uniforms.shadow_pass.value = T.mapPass.texture, p.uniforms.resolution.value = T.mapSize, p.uniforms.radius.value = T.radius, i.setRenderTarget(T.map), i.clear(), i.renderBufferDirect(w, null, _, p, E, null);
  }
  function b(T, w, _, y) {
    let I = null;
    const P = _.isPointLight === !0 ? T.customDistanceMaterial : T.customDepthMaterial;
    if (P !== void 0)
      I = P;
    else if (I = _.isPointLight === !0 ? c : o, i.localClippingEnabled && w.clipShadows === !0 && Array.isArray(w.clippingPlanes) && w.clippingPlanes.length !== 0 || w.displacementMap && w.displacementScale !== 0 || w.alphaMap && w.alphaTest > 0 || w.map && w.alphaTest > 0 || w.alphaToCoverage === !0) {
      const F = I.uuid, q = w.uuid;
      let Y = l[F];
      Y === void 0 && (Y = {}, l[F] = Y);
      let O = Y[q];
      O === void 0 && (O = I.clone(), Y[q] = O, w.addEventListener("dispose", A)), I = O;
    }
    if (I.visible = w.visible, I.wireframe = w.wireframe, y === xi ? I.side = w.shadowSide !== null ? w.shadowSide : w.side : I.side = w.shadowSide !== null ? w.shadowSide : m[w.side], I.alphaMap = w.alphaMap, I.alphaTest = w.alphaToCoverage === !0 ? 0.5 : w.alphaTest, I.map = w.map, I.clipShadows = w.clipShadows, I.clippingPlanes = w.clippingPlanes, I.clipIntersection = w.clipIntersection, I.displacementMap = w.displacementMap, I.displacementScale = w.displacementScale, I.displacementBias = w.displacementBias, I.wireframeLinewidth = w.wireframeLinewidth, I.linewidth = w.linewidth, _.isPointLight === !0 && I.isMeshDistanceMaterial === !0) {
      const F = i.properties.get(I);
      F.light = _;
    }
    return I;
  }
  function S(T, w, _, y, I) {
    if (T.visible === !1) return;
    if (T.layers.test(w.layers) && (T.isMesh || T.isLine || T.isPoints) && (T.castShadow || T.receiveShadow && I === xi) && (!T.frustumCulled || n.intersectsObject(T))) {
      T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse, T.matrixWorld);
      const q = e.update(T), Y = T.material;
      if (Array.isArray(Y)) {
        const O = q.groups;
        for (let k = 0, H = O.length; k < H; k++) {
          const $ = O[k], j = Y[$.materialIndex];
          if (j && j.visible) {
            const le = b(T, j, y, I);
            T.onBeforeShadow(i, T, w, _, q, le, $), i.renderBufferDirect(_, null, q, le, T, $), T.onAfterShadow(i, T, w, _, q, le, $);
          }
        }
      } else if (Y.visible) {
        const O = b(T, Y, y, I);
        T.onBeforeShadow(i, T, w, _, q, O, null), i.renderBufferDirect(_, null, q, O, T, null), T.onAfterShadow(i, T, w, _, q, O, null);
      }
    }
    const F = T.children;
    for (let q = 0, Y = F.length; q < Y; q++)
      S(F[q], w, _, y, I);
  }
  function A(T) {
    T.target.removeEventListener("dispose", A);
    for (const _ in l) {
      const y = l[_], I = T.target.uuid;
      I in y && (y[I].dispose(), delete y[I]);
    }
  }
}
function Dp(i, e) {
  function t() {
    let C = !1;
    const ne = new ht();
    let K = null;
    const oe = new ht(0, 0, 0, 0);
    return { setMask: function(pe) {
      K !== pe && !C && (i.colorMask(pe, pe, pe, pe), K = pe);
    }, setLocked: function(pe) {
      C = pe;
    }, setClear: function(pe, Q, Se, ve, nt) {
      nt === !0 && (pe *= ve, Q *= ve, Se *= ve), ne.set(pe, Q, Se, ve), oe.equals(ne) === !1 && (i.clearColor(pe, Q, Se, ve), oe.copy(ne));
    }, reset: function() {
      C = !1, K = null, oe.set(-1, 0, 0, 0);
    } };
  }
  function n() {
    let C = !1, ne = !1, K = null, oe = null, pe = null;
    return { setReversed: function(Q) {
      if (ne !== Q) {
        const Se = e.get("EXT_clip_control");
        Q ? Se.clipControlEXT(Se.LOWER_LEFT_EXT, Se.ZERO_TO_ONE_EXT) : Se.clipControlEXT(Se.LOWER_LEFT_EXT, Se.NEGATIVE_ONE_TO_ONE_EXT), ne = Q;
        const ve = pe;
        pe = null, this.setClear(ve);
      }
    }, getReversed: function() {
      return ne;
    }, setTest: function(Q) {
      Q ? ee(i.DEPTH_TEST) : Ce(i.DEPTH_TEST);
    }, setMask: function(Q) {
      K !== Q && !C && (i.depthMask(Q), K = Q);
    }, setFunc: function(Q) {
      if (ne && (Q = Jl[Q]), oe !== Q) {
        switch (Q) {
          case ss:
            i.depthFunc(i.NEVER);
            break;
          case as:
            i.depthFunc(i.ALWAYS);
            break;
          case os:
            i.depthFunc(i.LESS);
            break;
          case li:
            i.depthFunc(i.LEQUAL);
            break;
          case ls:
            i.depthFunc(i.EQUAL);
            break;
          case cs:
            i.depthFunc(i.GEQUAL);
            break;
          case hs:
            i.depthFunc(i.GREATER);
            break;
          case us:
            i.depthFunc(i.NOTEQUAL);
            break;
          default:
            i.depthFunc(i.LEQUAL);
        }
        oe = Q;
      }
    }, setLocked: function(Q) {
      C = Q;
    }, setClear: function(Q) {
      pe !== Q && (pe = Q, ne && (Q = 1 - Q), i.clearDepth(Q));
    }, reset: function() {
      C = !1, K = null, oe = null, pe = null, ne = !1;
    } };
  }
  function r() {
    let C = !1, ne = null, K = null, oe = null, pe = null, Q = null, Se = null, ve = null, nt = null;
    return { setTest: function(Qe) {
      C || (Qe ? ee(i.STENCIL_TEST) : Ce(i.STENCIL_TEST));
    }, setMask: function(Qe) {
      ne !== Qe && !C && (i.stencilMask(Qe), ne = Qe);
    }, setFunc: function(Qe, Wt, Xt) {
      (K !== Qe || oe !== Wt || pe !== Xt) && (i.stencilFunc(Qe, Wt, Xt), K = Qe, oe = Wt, pe = Xt);
    }, setOp: function(Qe, Wt, Xt) {
      (Q !== Qe || Se !== Wt || ve !== Xt) && (i.stencilOp(Qe, Wt, Xt), Q = Qe, Se = Wt, ve = Xt);
    }, setLocked: function(Qe) {
      C = Qe;
    }, setClear: function(Qe) {
      nt !== Qe && (i.clearStencil(Qe), nt = Qe);
    }, reset: function() {
      C = !1, ne = null, K = null, oe = null, pe = null, Q = null, Se = null, ve = null, nt = null;
    } };
  }
  const s = new t(), a = new n(), o = new r(), c = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap();
  let u = {}, m = {}, h = {}, p = /* @__PURE__ */ new WeakMap(), v = [], E = null, g = !1, f = null, R = null, b = null, S = null, A = null, T = null, w = null, _ = new Xe(0, 0, 0), y = 0, I = !1, P = null, F = null, q = null, Y = null, O = null;
  const k = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let H = !1, $ = 0;
  const j = i.getParameter(i.VERSION);
  j.indexOf("WebGL") !== -1 ? ($ = parseFloat(/^WebGL (\d)/.exec(j)[1]), H = $ >= 1) : j.indexOf("OpenGL ES") !== -1 && ($ = parseFloat(/^OpenGL ES (\d)/.exec(j)[1]), H = $ >= 2);
  let le = null, ce = {};
  const me = i.getParameter(i.SCISSOR_BOX), He = i.getParameter(i.VIEWPORT), et = new ht().fromArray(me), ke = new ht().fromArray(He);
  function J(C, ne, K, oe) {
    const pe = new Uint8Array(4), Q = i.createTexture();
    i.bindTexture(C, Q), i.texParameteri(C, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(C, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let Se = 0; Se < K; Se++)
      C === i.TEXTURE_3D || C === i.TEXTURE_2D_ARRAY ? i.texImage3D(ne, 0, i.RGBA, 1, 1, oe, 0, i.RGBA, i.UNSIGNED_BYTE, pe) : i.texImage2D(ne + Se, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, pe);
    return Q;
  }
  const ie = {};
  ie[i.TEXTURE_2D] = J(i.TEXTURE_2D, i.TEXTURE_2D, 1), ie[i.TEXTURE_CUBE_MAP] = J(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), ie[i.TEXTURE_2D_ARRAY] = J(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), ie[i.TEXTURE_3D] = J(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), s.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), ee(i.DEPTH_TEST), a.setFunc(li), ot(!1), ut(_a), ee(i.CULL_FACE), We(dn);
  function ee(C) {
    u[C] !== !0 && (i.enable(C), u[C] = !0);
  }
  function Ce(C) {
    u[C] !== !1 && (i.disable(C), u[C] = !1);
  }
  function Pe(C, ne) {
    return h[C] !== ne ? (i.bindFramebuffer(C, ne), h[C] = ne, C === i.DRAW_FRAMEBUFFER && (h[i.FRAMEBUFFER] = ne), C === i.FRAMEBUFFER && (h[i.DRAW_FRAMEBUFFER] = ne), !0) : !1;
  }
  function Ae(C, ne) {
    let K = v, oe = !1;
    if (C) {
      K = p.get(ne), K === void 0 && (K = [], p.set(ne, K));
      const pe = C.textures;
      if (K.length !== pe.length || K[0] !== i.COLOR_ATTACHMENT0) {
        for (let Q = 0, Se = pe.length; Q < Se; Q++)
          K[Q] = i.COLOR_ATTACHMENT0 + Q;
        K.length = pe.length, oe = !0;
      }
    } else
      K[0] !== i.BACK && (K[0] = i.BACK, oe = !0);
    oe && i.drawBuffers(K);
  }
  function rt(C) {
    return E !== C ? (i.useProgram(C), E = C, !0) : !1;
  }
  const Oe = { [Nn]: i.FUNC_ADD, [Ml]: i.FUNC_SUBTRACT, [Sl]: i.FUNC_REVERSE_SUBTRACT };
  Oe[xl] = i.MIN, Oe[El] = i.MAX;
  const Ze = { [yl]: i.ZERO, [Tl]: i.ONE, [Al]: i.SRC_COLOR, [is]: i.SRC_ALPHA, [Ll]: i.SRC_ALPHA_SATURATE, [Cl]: i.DST_COLOR, [Rl]: i.DST_ALPHA, [bl]: i.ONE_MINUS_SRC_COLOR, [rs]: i.ONE_MINUS_SRC_ALPHA, [Pl]: i.ONE_MINUS_DST_COLOR, [wl]: i.ONE_MINUS_DST_ALPHA, [Ul]: i.CONSTANT_COLOR, [Dl]: i.ONE_MINUS_CONSTANT_COLOR, [Il]: i.CONSTANT_ALPHA, [Nl]: i.ONE_MINUS_CONSTANT_ALPHA };
  function We(C, ne, K, oe, pe, Q, Se, ve, nt, Qe) {
    if (C === dn) {
      g === !0 && (Ce(i.BLEND), g = !1);
      return;
    }
    if (g === !1 && (ee(i.BLEND), g = !0), C !== vl) {
      if (C !== f || Qe !== I) {
        if ((R !== Nn || A !== Nn) && (i.blendEquation(i.FUNC_ADD), R = Nn, A = Nn), Qe)
          switch (C) {
            case zn:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case ns:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case va:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case Ma:
              i.blendFuncSeparate(i.DST_COLOR, i.ONE_MINUS_SRC_ALPHA, i.ZERO, i.ONE);
              break;
            default:
              Ge("WebGLState: Invalid blending: ", C);
              break;
          }
        else
          switch (C) {
            case zn:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case ns:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE);
              break;
            case va:
              Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
              break;
            case Ma:
              Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
              break;
            default:
              Ge("WebGLState: Invalid blending: ", C);
              break;
          }
        b = null, S = null, T = null, w = null, _.set(0, 0, 0), y = 0, f = C, I = Qe;
      }
      return;
    }
    pe = pe || ne, Q = Q || K, Se = Se || oe, (ne !== R || pe !== A) && (i.blendEquationSeparate(Oe[ne], Oe[pe]), R = ne, A = pe), (K !== b || oe !== S || Q !== T || Se !== w) && (i.blendFuncSeparate(Ze[K], Ze[oe], Ze[Q], Ze[Se]), b = K, S = oe, T = Q, w = Se), (ve.equals(_) === !1 || nt !== y) && (i.blendColor(ve.r, ve.g, ve.b, nt), _.copy(ve), y = nt), f = C, I = !1;
  }
  function ze(C, ne) {
    C.side === un ? Ce(i.CULL_FACE) : ee(i.CULL_FACE);
    let K = C.side === Rt;
    ne && (K = !K), ot(K), C.blending === zn && C.transparent === !1 ? We(dn) : We(C.blending, C.blendEquation, C.blendSrc, C.blendDst, C.blendEquationAlpha, C.blendSrcAlpha, C.blendDstAlpha, C.blendColor, C.blendAlpha, C.premultipliedAlpha), a.setFunc(C.depthFunc), a.setTest(C.depthTest), a.setMask(C.depthWrite), s.setMask(C.colorWrite);
    const oe = C.stencilWrite;
    o.setTest(oe), oe && (o.setMask(C.stencilWriteMask), o.setFunc(C.stencilFunc, C.stencilRef, C.stencilFuncMask), o.setOp(C.stencilFail, C.stencilZFail, C.stencilZPass)), _t(C.polygonOffset, C.polygonOffsetFactor, C.polygonOffsetUnits), C.alphaToCoverage === !0 ? ee(i.SAMPLE_ALPHA_TO_COVERAGE) : Ce(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function ot(C) {
    P !== C && (C ? i.frontFace(i.CW) : i.frontFace(i.CCW), P = C);
  }
  function ut(C) {
    C !== ml ? (ee(i.CULL_FACE), C !== F && (C === _a ? i.cullFace(i.BACK) : C === gl ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : Ce(i.CULL_FACE), F = C;
  }
  function mt(C) {
    C !== q && (H && i.lineWidth(C), q = C);
  }
  function _t(C, ne, K) {
    C ? (ee(i.POLYGON_OFFSET_FILL), (Y !== ne || O !== K) && (Y = ne, O = K, a.getReversed() && (ne = -ne), i.polygonOffset(ne, K))) : Ce(i.POLYGON_OFFSET_FILL);
  }
  function tt(C) {
    C ? ee(i.SCISSOR_TEST) : Ce(i.SCISSOR_TEST);
  }
  function lt(C) {
    C === void 0 && (C = i.TEXTURE0 + k - 1), le !== C && (i.activeTexture(C), le = C);
  }
  function L(C, ne, K) {
    K === void 0 && (le === null ? K = i.TEXTURE0 + k - 1 : K = le);
    let oe = ce[K];
    oe === void 0 && (oe = { type: void 0, texture: void 0 }, ce[K] = oe), (oe.type !== C || oe.texture !== ne) && (le !== K && (i.activeTexture(K), le = K), i.bindTexture(C, ne || ie[C]), oe.type = C, oe.texture = ne);
  }
  function At() {
    const C = ce[le];
    C !== void 0 && C.type !== void 0 && (i.bindTexture(C.type, null), C.type = void 0, C.texture = void 0);
  }
  function qe() {
    try {
      i.compressedTexImage2D(...arguments);
    } catch (C) {
      Ge("WebGLState:", C);
    }
  }
  function x() {
    try {
      i.compressedTexImage3D(...arguments);
    } catch (C) {
      Ge("WebGLState:", C);
    }
  }
  function d() {
    try {
      i.texSubImage2D(...arguments);
    } catch (C) {
      Ge("WebGLState:", C);
    }
  }
  function N() {
    try {
      i.texSubImage3D(...arguments);
    } catch (C) {
      Ge("WebGLState:", C);
    }
  }
  function V() {
    try {
      i.compressedTexSubImage2D(...arguments);
    } catch (C) {
      Ge("WebGLState:", C);
    }
  }
  function W() {
    try {
      i.compressedTexSubImage3D(...arguments);
    } catch (C) {
      Ge("WebGLState:", C);
    }
  }
  function te() {
    try {
      i.texStorage2D(...arguments);
    } catch (C) {
      Ge("WebGLState:", C);
    }
  }
  function re() {
    try {
      i.texStorage3D(...arguments);
    } catch (C) {
      Ge("WebGLState:", C);
    }
  }
  function X() {
    try {
      i.texImage2D(...arguments);
    } catch (C) {
      Ge("WebGLState:", C);
    }
  }
  function Z() {
    try {
      i.texImage3D(...arguments);
    } catch (C) {
      Ge("WebGLState:", C);
    }
  }
  function se(C) {
    return m[C] !== void 0 ? m[C] : i.getParameter(C);
  }
  function xe(C, ne) {
    m[C] !== ne && (i.pixelStorei(C, ne), m[C] = ne);
  }
  function he(C) {
    et.equals(C) === !1 && (i.scissor(C.x, C.y, C.z, C.w), et.copy(C));
  }
  function ae(C) {
    ke.equals(C) === !1 && (i.viewport(C.x, C.y, C.z, C.w), ke.copy(C));
  }
  function Te(C, ne) {
    let K = l.get(ne);
    K === void 0 && (K = /* @__PURE__ */ new WeakMap(), l.set(ne, K));
    let oe = K.get(C);
    oe === void 0 && (oe = i.getUniformBlockIndex(ne, C.name), K.set(C, oe));
  }
  function be(C, ne) {
    const oe = l.get(ne).get(C);
    c.get(ne) !== oe && (i.uniformBlockBinding(ne, oe, C.__bindingPointIndex), c.set(ne, oe));
  }
  function Le() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), a.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), i.pixelStorei(i.PACK_ALIGNMENT, 4), i.pixelStorei(i.UNPACK_ALIGNMENT, 4), i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, !1), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, i.BROWSER_DEFAULT_WEBGL), i.pixelStorei(i.PACK_ROW_LENGTH, 0), i.pixelStorei(i.PACK_SKIP_PIXELS, 0), i.pixelStorei(i.PACK_SKIP_ROWS, 0), i.pixelStorei(i.UNPACK_ROW_LENGTH, 0), i.pixelStorei(i.UNPACK_IMAGE_HEIGHT, 0), i.pixelStorei(i.UNPACK_SKIP_PIXELS, 0), i.pixelStorei(i.UNPACK_SKIP_ROWS, 0), i.pixelStorei(i.UNPACK_SKIP_IMAGES, 0), u = {}, m = {}, le = null, ce = {}, h = {}, p = /* @__PURE__ */ new WeakMap(), v = [], E = null, g = !1, f = null, R = null, b = null, S = null, A = null, T = null, w = null, _ = new Xe(0, 0, 0), y = 0, I = !1, P = null, F = null, q = null, Y = null, O = null, et.set(0, 0, i.canvas.width, i.canvas.height), ke.set(0, 0, i.canvas.width, i.canvas.height), s.reset(), a.reset(), o.reset();
  }
  return { buffers: { color: s, depth: a, stencil: o }, enable: ee, disable: Ce, bindFramebuffer: Pe, drawBuffers: Ae, useProgram: rt, setBlending: We, setMaterial: ze, setFlipSided: ot, setCullFace: ut, setLineWidth: mt, setPolygonOffset: _t, setScissorTest: tt, activeTexture: lt, bindTexture: L, unbindTexture: At, compressedTexImage2D: qe, compressedTexImage3D: x, texImage2D: X, texImage3D: Z, pixelStorei: xe, getParameter: se, updateUBOMapping: Te, uniformBlockBinding: be, texStorage2D: te, texStorage3D: re, texSubImage2D: d, texSubImage3D: N, compressedTexSubImage2D: V, compressedTexSubImage3D: W, scissor: he, viewport: ae, reset: Le };
}
function Ip(i, e, t, n, r, s, a) {
  const o = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), l = new we(), u = /* @__PURE__ */ new WeakMap(), m = /* @__PURE__ */ new Set();
  let h;
  const p = /* @__PURE__ */ new WeakMap();
  let v = !1;
  try {
    v = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function E(x, d) {
    return v ? new OffscreenCanvas(x, d) : fr("canvas");
  }
  function g(x, d, N) {
    let V = 1;
    const W = qe(x);
    if ((W.width > N || W.height > N) && (V = N / Math.max(W.width, W.height)), V < 1)
      if (typeof HTMLImageElement < "u" && x instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && x instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && x instanceof ImageBitmap || typeof VideoFrame < "u" && x instanceof VideoFrame) {
        const te = Math.floor(V * W.width), re = Math.floor(V * W.height);
        h === void 0 && (h = E(te, re));
        const X = d ? E(te, re) : h;
        return X.width = te, X.height = re, X.getContext("2d").drawImage(x, 0, 0, te, re), Re("WebGLRenderer: Texture has been resized from (" + W.width + "x" + W.height + ") to (" + te + "x" + re + ")."), X;
      } else
        return "data" in x && Re("WebGLRenderer: Image in DataTexture is too big (" + W.width + "x" + W.height + ")."), x;
    return x;
  }
  function f(x) {
    return x.generateMipmaps;
  }
  function R(x) {
    i.generateMipmap(x);
  }
  function b(x) {
    return x.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : x.isWebGL3DRenderTarget ? i.TEXTURE_3D : x.isWebGLArrayRenderTarget || x.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
  }
  function S(x, d, N, V, W, te = !1) {
    if (x !== null) {
      if (i[x] !== void 0) return i[x];
      Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + x + "'");
    }
    let re;
    V && (re = e.get("EXT_texture_norm16"), re || Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
    let X = d;
    if (d === i.RED && (N === i.FLOAT && (X = i.R32F), N === i.HALF_FLOAT && (X = i.R16F), N === i.UNSIGNED_BYTE && (X = i.R8), N === i.UNSIGNED_SHORT && re && (X = re.R16_EXT), N === i.SHORT && re && (X = re.R16_SNORM_EXT)), d === i.RED_INTEGER && (N === i.UNSIGNED_BYTE && (X = i.R8UI), N === i.UNSIGNED_SHORT && (X = i.R16UI), N === i.UNSIGNED_INT && (X = i.R32UI), N === i.BYTE && (X = i.R8I), N === i.SHORT && (X = i.R16I), N === i.INT && (X = i.R32I)), d === i.RG && (N === i.FLOAT && (X = i.RG32F), N === i.HALF_FLOAT && (X = i.RG16F), N === i.UNSIGNED_BYTE && (X = i.RG8), N === i.UNSIGNED_SHORT && re && (X = re.RG16_EXT), N === i.SHORT && re && (X = re.RG16_SNORM_EXT)), d === i.RG_INTEGER && (N === i.UNSIGNED_BYTE && (X = i.RG8UI), N === i.UNSIGNED_SHORT && (X = i.RG16UI), N === i.UNSIGNED_INT && (X = i.RG32UI), N === i.BYTE && (X = i.RG8I), N === i.SHORT && (X = i.RG16I), N === i.INT && (X = i.RG32I)), d === i.RGB_INTEGER && (N === i.UNSIGNED_BYTE && (X = i.RGB8UI), N === i.UNSIGNED_SHORT && (X = i.RGB16UI), N === i.UNSIGNED_INT && (X = i.RGB32UI), N === i.BYTE && (X = i.RGB8I), N === i.SHORT && (X = i.RGB16I), N === i.INT && (X = i.RGB32I)), d === i.RGBA_INTEGER && (N === i.UNSIGNED_BYTE && (X = i.RGBA8UI), N === i.UNSIGNED_SHORT && (X = i.RGBA16UI), N === i.UNSIGNED_INT && (X = i.RGBA32UI), N === i.BYTE && (X = i.RGBA8I), N === i.SHORT && (X = i.RGBA16I), N === i.INT && (X = i.RGBA32I)), d === i.RGB && (N === i.UNSIGNED_SHORT && re && (X = re.RGB16_EXT), N === i.SHORT && re && (X = re.RGB16_SNORM_EXT), N === i.UNSIGNED_INT_5_9_9_9_REV && (X = i.RGB9_E5), N === i.UNSIGNED_INT_10F_11F_11F_REV && (X = i.R11F_G11F_B10F)), d === i.RGBA) {
      const Z = te ? hr : Be.getTransfer(W);
      N === i.FLOAT && (X = i.RGBA32F), N === i.HALF_FLOAT && (X = i.RGBA16F), N === i.UNSIGNED_BYTE && (X = Z === Ye ? i.SRGB8_ALPHA8 : i.RGBA8), N === i.UNSIGNED_SHORT && re && (X = re.RGBA16_EXT), N === i.SHORT && re && (X = re.RGBA16_SNORM_EXT), N === i.UNSIGNED_SHORT_4_4_4_4 && (X = i.RGBA4), N === i.UNSIGNED_SHORT_5_5_5_1 && (X = i.RGB5_A1);
    }
    return (X === i.R16F || X === i.R32F || X === i.RG16F || X === i.RG32F || X === i.RGBA16F || X === i.RGBA32F) && e.get("EXT_color_buffer_float"), X;
  }
  function A(x, d) {
    let N;
    return x ? d === null || d === tn || d === bi ? N = i.DEPTH24_STENCIL8 : d === Jt ? N = i.DEPTH32F_STENCIL8 : d === Ai && (N = i.DEPTH24_STENCIL8, Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : d === null || d === tn || d === bi ? N = i.DEPTH_COMPONENT24 : d === Jt ? N = i.DEPTH_COMPONENT32F : d === Ai && (N = i.DEPTH_COMPONENT16), N;
  }
  function T(x, d) {
    return f(x) === !0 || x.isFramebufferTexture && x.minFilter !== vt && x.minFilter !== Et ? Math.log2(Math.max(d.width, d.height)) + 1 : x.mipmaps !== void 0 && x.mipmaps.length > 0 ? x.mipmaps.length : x.isCompressedTexture && Array.isArray(x.image) ? d.mipmaps.length : 1;
  }
  function w(x) {
    const d = x.target;
    d.removeEventListener("dispose", w), y(d), d.isVideoTexture && u.delete(d), d.isHTMLTexture && m.delete(d);
  }
  function _(x) {
    const d = x.target;
    d.removeEventListener("dispose", _), P(d);
  }
  function y(x) {
    const d = n.get(x);
    if (d.__webglInit === void 0) return;
    const N = x.source, V = p.get(N);
    if (V) {
      const W = V[d.__cacheKey];
      W.usedTimes--, W.usedTimes === 0 && I(x), Object.keys(V).length === 0 && p.delete(N);
    }
    n.remove(x);
  }
  function I(x) {
    const d = n.get(x);
    i.deleteTexture(d.__webglTexture);
    const N = x.source, V = p.get(N);
    delete V[d.__cacheKey], a.memory.textures--;
  }
  function P(x) {
    const d = n.get(x);
    if (x.depthTexture && (x.depthTexture.dispose(), n.remove(x.depthTexture)), x.isWebGLCubeRenderTarget)
      for (let V = 0; V < 6; V++) {
        if (Array.isArray(d.__webglFramebuffer[V]))
          for (let W = 0; W < d.__webglFramebuffer[V].length; W++) i.deleteFramebuffer(d.__webglFramebuffer[V][W]);
        else
          i.deleteFramebuffer(d.__webglFramebuffer[V]);
        d.__webglDepthbuffer && i.deleteRenderbuffer(d.__webglDepthbuffer[V]);
      }
    else {
      if (Array.isArray(d.__webglFramebuffer))
        for (let V = 0; V < d.__webglFramebuffer.length; V++) i.deleteFramebuffer(d.__webglFramebuffer[V]);
      else
        i.deleteFramebuffer(d.__webglFramebuffer);
      if (d.__webglDepthbuffer && i.deleteRenderbuffer(d.__webglDepthbuffer), d.__webglMultisampledFramebuffer && i.deleteFramebuffer(d.__webglMultisampledFramebuffer), d.__webglColorRenderbuffer)
        for (let V = 0; V < d.__webglColorRenderbuffer.length; V++)
          d.__webglColorRenderbuffer[V] && i.deleteRenderbuffer(d.__webglColorRenderbuffer[V]);
      d.__webglDepthRenderbuffer && i.deleteRenderbuffer(d.__webglDepthRenderbuffer);
    }
    const N = x.textures;
    for (let V = 0, W = N.length; V < W; V++) {
      const te = n.get(N[V]);
      te.__webglTexture && (i.deleteTexture(te.__webglTexture), a.memory.textures--), n.remove(N[V]);
    }
    n.remove(x);
  }
  let F = 0;
  function q() {
    F = 0;
  }
  function Y() {
    return F;
  }
  function O(x) {
    F = x;
  }
  function k() {
    const x = F;
    return x >= r.maxTextures && Re("WebGLTextures: Trying to use " + x + " texture units while this GPU supports only " + r.maxTextures), F += 1, x;
  }
  function H(x) {
    const d = [];
    return d.push(x.wrapS), d.push(x.wrapT), d.push(x.wrapR || 0), d.push(x.magFilter), d.push(x.minFilter), d.push(x.anisotropy), d.push(x.internalFormat), d.push(x.format), d.push(x.type), d.push(x.generateMipmaps), d.push(x.premultiplyAlpha), d.push(x.flipY), d.push(x.unpackAlignment), d.push(x.colorSpace), d.join();
  }
  function $(x, d) {
    const N = n.get(x);
    if (x.isVideoTexture && L(x), x.isRenderTargetTexture === !1 && x.isExternalTexture !== !0 && x.version > 0 && N.__version !== x.version) {
      const V = x.image;
      if (V === null)
        Re("WebGLRenderer: Texture marked for update but no image data found.");
      else if (V.complete === !1)
        Re("WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        Ce(N, x, d);
        return;
      }
    } else x.isExternalTexture && (N.__webglTexture = x.sourceTexture ? x.sourceTexture : null);
    t.bindTexture(i.TEXTURE_2D, N.__webglTexture, i.TEXTURE0 + d);
  }
  function j(x, d) {
    const N = n.get(x);
    if (x.isRenderTargetTexture === !1 && x.version > 0 && N.__version !== x.version) {
      Ce(N, x, d);
      return;
    } else x.isExternalTexture && (N.__webglTexture = x.sourceTexture ? x.sourceTexture : null);
    t.bindTexture(i.TEXTURE_2D_ARRAY, N.__webglTexture, i.TEXTURE0 + d);
  }
  function le(x, d) {
    const N = n.get(x);
    if (x.isRenderTargetTexture === !1 && x.version > 0 && N.__version !== x.version) {
      Ce(N, x, d);
      return;
    }
    t.bindTexture(i.TEXTURE_3D, N.__webglTexture, i.TEXTURE0 + d);
  }
  function ce(x, d) {
    const N = n.get(x);
    if (x.isCubeDepthTexture !== !0 && x.version > 0 && N.__version !== x.version) {
      Pe(N, x, d);
      return;
    }
    t.bindTexture(i.TEXTURE_CUBE_MAP, N.__webglTexture, i.TEXTURE0 + d);
  }
  const me = { [fs]: i.REPEAT, [fn]: i.CLAMP_TO_EDGE, [ds]: i.MIRRORED_REPEAT }, He = { [vt]: i.NEAREST, [Bl]: i.NEAREST_MIPMAP_NEAREST, [Ui]: i.NEAREST_MIPMAP_LINEAR, [Et]: i.LINEAR, [Er]: i.LINEAR_MIPMAP_NEAREST, [On]: i.LINEAR_MIPMAP_LINEAR }, et = { [Gl]: i.NEVER, [ql]: i.ALWAYS, [Hl]: i.LESS, [ea]: i.LEQUAL, [kl]: i.EQUAL, [ta]: i.GEQUAL, [Wl]: i.GREATER, [Xl]: i.NOTEQUAL };
  function ke(x, d) {
    if (d.type === Jt && e.has("OES_texture_float_linear") === !1 && (d.magFilter === Et || d.magFilter === Er || d.magFilter === Ui || d.magFilter === On || d.minFilter === Et || d.minFilter === Er || d.minFilter === Ui || d.minFilter === On) && Re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(x, i.TEXTURE_WRAP_S, me[d.wrapS]), i.texParameteri(x, i.TEXTURE_WRAP_T, me[d.wrapT]), (x === i.TEXTURE_3D || x === i.TEXTURE_2D_ARRAY) && i.texParameteri(x, i.TEXTURE_WRAP_R, me[d.wrapR]), i.texParameteri(x, i.TEXTURE_MAG_FILTER, He[d.magFilter]), i.texParameteri(x, i.TEXTURE_MIN_FILTER, He[d.minFilter]), d.compareFunction && (i.texParameteri(x, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(x, i.TEXTURE_COMPARE_FUNC, et[d.compareFunction])), e.has("EXT_texture_filter_anisotropic") === !0) {
      if (d.magFilter === vt || d.minFilter !== Ui && d.minFilter !== On || d.type === Jt && e.has("OES_texture_float_linear") === !1) return;
      if (d.anisotropy > 1 || n.get(d).__currentAnisotropy) {
        const N = e.get("EXT_texture_filter_anisotropic");
        i.texParameterf(x, N.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(d.anisotropy, r.getMaxAnisotropy())), n.get(d).__currentAnisotropy = d.anisotropy;
      }
    }
  }
  function J(x, d) {
    let N = !1;
    x.__webglInit === void 0 && (x.__webglInit = !0, d.addEventListener("dispose", w));
    const V = d.source;
    let W = p.get(V);
    W === void 0 && (W = {}, p.set(V, W));
    const te = H(d);
    if (te !== x.__cacheKey) {
      W[te] === void 0 && (W[te] = { texture: i.createTexture(), usedTimes: 0 }, a.memory.textures++, N = !0), W[te].usedTimes++;
      const re = W[x.__cacheKey];
      re !== void 0 && (W[x.__cacheKey].usedTimes--, re.usedTimes === 0 && I(d)), x.__cacheKey = te, x.__webglTexture = W[te].texture;
    }
    return N;
  }
  function ie(x, d, N) {
    return Math.floor(Math.floor(x / N) / d);
  }
  function ee(x, d, N, V) {
    const te = x.updateRanges;
    if (te.length === 0)
      t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, d.width, d.height, N, V, d.data);
    else {
      te.sort((xe, he) => xe.start - he.start);
      let re = 0;
      for (let xe = 1; xe < te.length; xe++) {
        const he = te[re], ae = te[xe], Te = he.start + he.count, be = ie(ae.start, d.width, 4), Le = ie(he.start, d.width, 4);
        ae.start <= Te + 1 && be === Le && ie(ae.start + ae.count - 1, d.width, 4) === be ? he.count = Math.max(he.count, ae.start + ae.count - he.start) : (++re, te[re] = ae);
      }
      te.length = re + 1;
      const X = t.getParameter(i.UNPACK_ROW_LENGTH), Z = t.getParameter(i.UNPACK_SKIP_PIXELS), se = t.getParameter(i.UNPACK_SKIP_ROWS);
      t.pixelStorei(i.UNPACK_ROW_LENGTH, d.width);
      for (let xe = 0, he = te.length; xe < he; xe++) {
        const ae = te[xe], Te = Math.floor(ae.start / 4), be = Math.ceil(ae.count / 4), Le = Te % d.width, C = Math.floor(Te / d.width), ne = be, K = 1;
        t.pixelStorei(i.UNPACK_SKIP_PIXELS, Le), t.pixelStorei(i.UNPACK_SKIP_ROWS, C), t.texSubImage2D(i.TEXTURE_2D, 0, Le, C, ne, K, N, V, d.data);
      }
      x.clearUpdateRanges(), t.pixelStorei(i.UNPACK_ROW_LENGTH, X), t.pixelStorei(i.UNPACK_SKIP_PIXELS, Z), t.pixelStorei(i.UNPACK_SKIP_ROWS, se);
    }
  }
  function Ce(x, d, N) {
    let V = i.TEXTURE_2D;
    (d.isDataArrayTexture || d.isCompressedArrayTexture) && (V = i.TEXTURE_2D_ARRAY), d.isData3DTexture && (V = i.TEXTURE_3D);
    const W = J(x, d), te = d.source;
    t.bindTexture(V, x.__webglTexture, i.TEXTURE0 + N);
    const re = n.get(te);
    if (te.version !== re.__version || W === !0) {
      if (t.activeTexture(i.TEXTURE0 + N), (typeof ImageBitmap < "u" && d.image instanceof ImageBitmap) === !1) {
        const K = Be.getPrimaries(Be.workingColorSpace), oe = d.colorSpace === Rn ? null : Be.getPrimaries(d.colorSpace), pe = d.colorSpace === Rn || K === oe ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
        t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, d.flipY), t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, d.premultiplyAlpha), t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, pe);
      }
      t.pixelStorei(i.UNPACK_ALIGNMENT, d.unpackAlignment);
      let Z = g(d.image, !1, r.maxTextureSize);
      Z = At(d, Z);
      const se = s.convert(d.format, d.colorSpace), xe = s.convert(d.type);
      let he = S(d.internalFormat, se, xe, d.normalized, d.colorSpace, d.isVideoTexture);
      ke(V, d);
      let ae;
      const Te = d.mipmaps, be = d.isVideoTexture !== !0, Le = re.__version === void 0 || W === !0, C = te.dataReady, ne = T(d, Z);
      if (d.isDepthTexture)
        he = A(d.format === Bn, d.type), Le && (be ? t.texStorage2D(i.TEXTURE_2D, 1, he, Z.width, Z.height) : t.texImage2D(i.TEXTURE_2D, 0, he, Z.width, Z.height, 0, se, xe, null));
      else if (d.isDataTexture)
        if (Te.length > 0) {
          be && Le && t.texStorage2D(i.TEXTURE_2D, ne, he, Te[0].width, Te[0].height);
          for (let K = 0, oe = Te.length; K < oe; K++)
            ae = Te[K], be ? C && t.texSubImage2D(i.TEXTURE_2D, K, 0, 0, ae.width, ae.height, se, xe, ae.data) : t.texImage2D(i.TEXTURE_2D, K, he, ae.width, ae.height, 0, se, xe, ae.data);
          d.generateMipmaps = !1;
        } else
          be ? (Le && t.texStorage2D(i.TEXTURE_2D, ne, he, Z.width, Z.height), C && ee(d, Z, se, xe)) : t.texImage2D(i.TEXTURE_2D, 0, he, Z.width, Z.height, 0, se, xe, Z.data);
      else if (d.isCompressedTexture)
        if (d.isCompressedArrayTexture) {
          be && Le && t.texStorage3D(i.TEXTURE_2D_ARRAY, ne, he, Te[0].width, Te[0].height, Z.depth);
          for (let K = 0, oe = Te.length; K < oe; K++)
            if (ae = Te[K], d.format !== Ht)
              if (se !== null)
                if (be) {
                  if (C)
                    if (d.layerUpdates.size > 0) {
                      const pe = qa(ae.width, ae.height, d.format, d.type);
                      for (const Q of d.layerUpdates) {
                        const Se = ae.data.subarray(Q * pe / ae.data.BYTES_PER_ELEMENT, (Q + 1) * pe / ae.data.BYTES_PER_ELEMENT);
                        t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, K, 0, 0, Q, ae.width, ae.height, 1, se, Se);
                      }
                      d.clearLayerUpdates();
                    } else
                      t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, K, 0, 0, 0, ae.width, ae.height, Z.depth, se, ae.data);
                } else
                  t.compressedTexImage3D(i.TEXTURE_2D_ARRAY, K, he, ae.width, ae.height, Z.depth, 0, ae.data, 0, 0);
              else
                Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              be ? C && t.texSubImage3D(i.TEXTURE_2D_ARRAY, K, 0, 0, 0, ae.width, ae.height, Z.depth, se, xe, ae.data) : t.texImage3D(i.TEXTURE_2D_ARRAY, K, he, ae.width, ae.height, Z.depth, 0, se, xe, ae.data);
        } else {
          be && Le && t.texStorage2D(i.TEXTURE_2D, ne, he, Te[0].width, Te[0].height);
          for (let K = 0, oe = Te.length; K < oe; K++)
            ae = Te[K], d.format !== Ht ? se !== null ? be ? C && t.compressedTexSubImage2D(i.TEXTURE_2D, K, 0, 0, ae.width, ae.height, se, ae.data) : t.compressedTexImage2D(i.TEXTURE_2D, K, he, ae.width, ae.height, 0, ae.data) : Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : be ? C && t.texSubImage2D(i.TEXTURE_2D, K, 0, 0, ae.width, ae.height, se, xe, ae.data) : t.texImage2D(i.TEXTURE_2D, K, he, ae.width, ae.height, 0, se, xe, ae.data);
        }
      else if (d.isDataArrayTexture)
        if (be) {
          if (Le && t.texStorage3D(i.TEXTURE_2D_ARRAY, ne, he, Z.width, Z.height, Z.depth), C)
            if (d.layerUpdates.size > 0) {
              const K = qa(Z.width, Z.height, d.format, d.type);
              for (const oe of d.layerUpdates) {
                const pe = Z.data.subarray(oe * K / Z.data.BYTES_PER_ELEMENT, (oe + 1) * K / Z.data.BYTES_PER_ELEMENT);
                t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, oe, Z.width, Z.height, 1, se, xe, pe);
              }
              d.clearLayerUpdates();
            } else
              t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, Z.width, Z.height, Z.depth, se, xe, Z.data);
        } else
          t.texImage3D(i.TEXTURE_2D_ARRAY, 0, he, Z.width, Z.height, Z.depth, 0, se, xe, Z.data);
      else if (d.isData3DTexture)
        be ? (Le && t.texStorage3D(i.TEXTURE_3D, ne, he, Z.width, Z.height, Z.depth), C && t.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, Z.width, Z.height, Z.depth, se, xe, Z.data)) : t.texImage3D(i.TEXTURE_3D, 0, he, Z.width, Z.height, Z.depth, 0, se, xe, Z.data);
      else if (d.isFramebufferTexture) {
        if (Le)
          if (be)
            t.texStorage2D(i.TEXTURE_2D, ne, he, Z.width, Z.height);
          else {
            let K = Z.width, oe = Z.height;
            for (let pe = 0; pe < ne; pe++)
              t.texImage2D(i.TEXTURE_2D, pe, he, K, oe, 0, se, xe, null), K >>= 1, oe >>= 1;
          }
      } else if (d.isHTMLTexture) {
        if ("texElementImage2D" in i) {
          const K = i.canvas;
          if (K.hasAttribute("layoutsubtree") || K.setAttribute("layoutsubtree", "true"), Z.parentNode !== K) {
            K.appendChild(Z), m.add(d), K.onpaint = (oe) => {
              const pe = oe.changedElements;
              for (const Q of m)
                pe.includes(Q.image) && (Q.needsUpdate = !0);
            }, K.requestPaint();
            return;
          }
          if (i.texElementImage2D.length === 3)
            i.texElementImage2D(i.TEXTURE_2D, i.RGBA8, Z);
          else {
            const pe = i.RGBA, Q = i.RGBA, Se = i.UNSIGNED_BYTE;
            i.texElementImage2D(i.TEXTURE_2D, 0, pe, Q, Se, Z);
          }
          i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE);
        }
      } else if (Te.length > 0) {
        if (be && Le) {
          const K = qe(Te[0]);
          t.texStorage2D(i.TEXTURE_2D, ne, he, K.width, K.height);
        }
        for (let K = 0, oe = Te.length; K < oe; K++)
          ae = Te[K], be ? C && t.texSubImage2D(i.TEXTURE_2D, K, 0, 0, se, xe, ae) : t.texImage2D(i.TEXTURE_2D, K, he, se, xe, ae);
        d.generateMipmaps = !1;
      } else if (be) {
        if (Le) {
          const K = qe(Z);
          t.texStorage2D(i.TEXTURE_2D, ne, he, K.width, K.height);
        }
        C && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, se, xe, Z);
      } else
        t.texImage2D(i.TEXTURE_2D, 0, he, se, xe, Z);
      f(d) && R(V), re.__version = te.version, d.onUpdate && d.onUpdate(d);
    }
    x.__version = d.version;
  }
  function Pe(x, d, N) {
    if (d.image.length !== 6) return;
    const V = J(x, d), W = d.source;
    t.bindTexture(i.TEXTURE_CUBE_MAP, x.__webglTexture, i.TEXTURE0 + N);
    const te = n.get(W);
    if (W.version !== te.__version || V === !0) {
      t.activeTexture(i.TEXTURE0 + N);
      const re = Be.getPrimaries(Be.workingColorSpace), X = d.colorSpace === Rn ? null : Be.getPrimaries(d.colorSpace), Z = d.colorSpace === Rn || re === X ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, d.flipY), t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, d.premultiplyAlpha), t.pixelStorei(i.UNPACK_ALIGNMENT, d.unpackAlignment), t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Z);
      const se = d.isCompressedTexture || d.image[0].isCompressedTexture, xe = d.image[0] && d.image[0].isDataTexture, he = [];
      for (let Q = 0; Q < 6; Q++)
        !se && !xe ? he[Q] = g(d.image[Q], !0, r.maxCubemapSize) : he[Q] = xe ? d.image[Q].image : d.image[Q], he[Q] = At(d, he[Q]);
      const ae = he[0], Te = s.convert(d.format, d.colorSpace), be = s.convert(d.type), Le = S(d.internalFormat, Te, be, d.normalized, d.colorSpace), C = d.isVideoTexture !== !0, ne = te.__version === void 0 || V === !0, K = W.dataReady;
      let oe = T(d, ae);
      ke(i.TEXTURE_CUBE_MAP, d);
      let pe;
      if (se) {
        C && ne && t.texStorage2D(i.TEXTURE_CUBE_MAP, oe, Le, ae.width, ae.height);
        for (let Q = 0; Q < 6; Q++) {
          pe = he[Q].mipmaps;
          for (let Se = 0; Se < pe.length; Se++) {
            const ve = pe[Se];
            d.format !== Ht ? Te !== null ? C ? K && t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Se, 0, 0, ve.width, ve.height, Te, ve.data) : t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Se, Le, ve.width, ve.height, 0, ve.data) : Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : C ? K && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Se, 0, 0, ve.width, ve.height, Te, be, ve.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Se, Le, ve.width, ve.height, 0, Te, be, ve.data);
          }
        }
      } else {
        if (pe = d.mipmaps, C && ne) {
          pe.length > 0 && oe++;
          const Q = qe(he[0]);
          t.texStorage2D(i.TEXTURE_CUBE_MAP, oe, Le, Q.width, Q.height);
        }
        for (let Q = 0; Q < 6; Q++)
          if (xe) {
            C ? K && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, 0, 0, 0, he[Q].width, he[Q].height, Te, be, he[Q].data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, 0, Le, he[Q].width, he[Q].height, 0, Te, be, he[Q].data);
            for (let Se = 0; Se < pe.length; Se++) {
              const nt = pe[Se].image[Q].image;
              C ? K && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Se + 1, 0, 0, nt.width, nt.height, Te, be, nt.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Se + 1, Le, nt.width, nt.height, 0, Te, be, nt.data);
            }
          } else {
            C ? K && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, 0, 0, 0, Te, be, he[Q]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, 0, Le, Te, be, he[Q]);
            for (let Se = 0; Se < pe.length; Se++) {
              const ve = pe[Se];
              C ? K && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Se + 1, 0, 0, Te, be, ve.image[Q]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Se + 1, Le, Te, be, ve.image[Q]);
            }
          }
      }
      f(d) && R(i.TEXTURE_CUBE_MAP), te.__version = W.version, d.onUpdate && d.onUpdate(d);
    }
    x.__version = d.version;
  }
  function Ae(x, d, N, V, W, te) {
    const re = s.convert(N.format, N.colorSpace), X = s.convert(N.type), Z = S(N.internalFormat, re, X, N.normalized, N.colorSpace), se = n.get(d), xe = n.get(N);
    if (xe.__renderTarget = d, !se.__hasExternalTextures) {
      const he = Math.max(1, d.width >> te), ae = Math.max(1, d.height >> te);
      W === i.TEXTURE_3D || W === i.TEXTURE_2D_ARRAY ? t.texImage3D(W, te, Z, he, ae, d.depth, 0, re, X, null) : t.texImage2D(W, te, Z, he, ae, 0, re, X, null);
    }
    t.bindFramebuffer(i.FRAMEBUFFER, x), lt(d) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, V, W, xe.__webglTexture, 0, tt(d)) : (W === i.TEXTURE_2D || W >= i.TEXTURE_CUBE_MAP_POSITIVE_X && W <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, V, W, xe.__webglTexture, te), t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function rt(x, d, N) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, x), d.depthBuffer) {
      const V = d.depthTexture, W = V && V.isDepthTexture ? V.type : null, te = A(d.stencilBuffer, W), re = d.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
      lt(d) ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, tt(d), te, d.width, d.height) : N ? i.renderbufferStorageMultisample(i.RENDERBUFFER, tt(d), te, d.width, d.height) : i.renderbufferStorage(i.RENDERBUFFER, te, d.width, d.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, re, i.RENDERBUFFER, x);
    } else {
      const V = d.textures;
      for (let W = 0; W < V.length; W++) {
        const te = V[W], re = s.convert(te.format, te.colorSpace), X = s.convert(te.type), Z = S(te.internalFormat, re, X, te.normalized, te.colorSpace);
        lt(d) ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, tt(d), Z, d.width, d.height) : N ? i.renderbufferStorageMultisample(i.RENDERBUFFER, tt(d), Z, d.width, d.height) : i.renderbufferStorage(i.RENDERBUFFER, Z, d.width, d.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function Oe(x, d, N) {
    const V = d.isWebGLCubeRenderTarget === !0;
    if (t.bindFramebuffer(i.FRAMEBUFFER, x), !(d.depthTexture && d.depthTexture.isDepthTexture))
      throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
    const W = n.get(d.depthTexture);
    if (W.__renderTarget = d, (!W.__webglTexture || d.depthTexture.image.width !== d.width || d.depthTexture.image.height !== d.height) && (d.depthTexture.image.width = d.width, d.depthTexture.image.height = d.height, d.depthTexture.needsUpdate = !0), V) {
      if (W.__webglInit === void 0 && (W.__webglInit = !0, d.depthTexture.addEventListener("dispose", w)), W.__webglTexture === void 0) {
        W.__webglTexture = i.createTexture(), t.bindTexture(i.TEXTURE_CUBE_MAP, W.__webglTexture), ke(i.TEXTURE_CUBE_MAP, d.depthTexture);
        const se = s.convert(d.depthTexture.format), xe = s.convert(d.depthTexture.type);
        let he;
        d.depthTexture.format === _n ? he = i.DEPTH_COMPONENT24 : d.depthTexture.format === Bn && (he = i.DEPTH24_STENCIL8);
        for (let ae = 0; ae < 6; ae++)
          i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ae, 0, he, d.width, d.height, 0, se, xe, null);
      }
    } else
      $(d.depthTexture, 0);
    const te = W.__webglTexture, re = tt(d), X = V ? i.TEXTURE_CUBE_MAP_POSITIVE_X + N : i.TEXTURE_2D, Z = d.depthTexture.format === Bn ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
    if (d.depthTexture.format === _n)
      lt(d) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, Z, X, te, 0, re) : i.framebufferTexture2D(i.FRAMEBUFFER, Z, X, te, 0);
    else if (d.depthTexture.format === Bn)
      lt(d) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, Z, X, te, 0, re) : i.framebufferTexture2D(i.FRAMEBUFFER, Z, X, te, 0);
    else
      throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
  }
  function Ze(x) {
    const d = n.get(x), N = x.isWebGLCubeRenderTarget === !0;
    if (d.__boundDepthTexture !== x.depthTexture) {
      const V = x.depthTexture;
      if (d.__depthDisposeCallback && d.__depthDisposeCallback(), V) {
        const W = () => {
          delete d.__boundDepthTexture, delete d.__depthDisposeCallback, V.removeEventListener("dispose", W);
        };
        V.addEventListener("dispose", W), d.__depthDisposeCallback = W;
      }
      d.__boundDepthTexture = V;
    }
    if (x.depthTexture && !d.__autoAllocateDepthBuffer)
      if (N)
        for (let V = 0; V < 6; V++)
          Oe(d.__webglFramebuffer[V], x, V);
      else {
        const V = x.texture.mipmaps;
        V && V.length > 0 ? Oe(d.__webglFramebuffer[0], x, 0) : Oe(d.__webglFramebuffer, x, 0);
      }
    else if (N) {
      d.__webglDepthbuffer = [];
      for (let V = 0; V < 6; V++)
        if (t.bindFramebuffer(i.FRAMEBUFFER, d.__webglFramebuffer[V]), d.__webglDepthbuffer[V] === void 0)
          d.__webglDepthbuffer[V] = i.createRenderbuffer(), rt(d.__webglDepthbuffer[V], x, !1);
        else {
          const W = x.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, te = d.__webglDepthbuffer[V];
          i.bindRenderbuffer(i.RENDERBUFFER, te), i.framebufferRenderbuffer(i.FRAMEBUFFER, W, i.RENDERBUFFER, te);
        }
    } else {
      const V = x.texture.mipmaps;
      if (V && V.length > 0 ? t.bindFramebuffer(i.FRAMEBUFFER, d.__webglFramebuffer[0]) : t.bindFramebuffer(i.FRAMEBUFFER, d.__webglFramebuffer), d.__webglDepthbuffer === void 0)
        d.__webglDepthbuffer = i.createRenderbuffer(), rt(d.__webglDepthbuffer, x, !1);
      else {
        const W = x.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, te = d.__webglDepthbuffer;
        i.bindRenderbuffer(i.RENDERBUFFER, te), i.framebufferRenderbuffer(i.FRAMEBUFFER, W, i.RENDERBUFFER, te);
      }
    }
    t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function We(x, d, N) {
    const V = n.get(x);
    d !== void 0 && Ae(V.__webglFramebuffer, x, x.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), N !== void 0 && Ze(x);
  }
  function ze(x) {
    const d = x.texture, N = n.get(x), V = n.get(d);
    x.addEventListener("dispose", _);
    const W = x.textures, te = x.isWebGLCubeRenderTarget === !0, re = W.length > 1;
    if (re || (V.__webglTexture === void 0 && (V.__webglTexture = i.createTexture()), V.__version = d.version, a.memory.textures++), te) {
      N.__webglFramebuffer = [];
      for (let X = 0; X < 6; X++)
        if (d.mipmaps && d.mipmaps.length > 0) {
          N.__webglFramebuffer[X] = [];
          for (let Z = 0; Z < d.mipmaps.length; Z++)
            N.__webglFramebuffer[X][Z] = i.createFramebuffer();
        } else
          N.__webglFramebuffer[X] = i.createFramebuffer();
    } else {
      if (d.mipmaps && d.mipmaps.length > 0) {
        N.__webglFramebuffer = [];
        for (let X = 0; X < d.mipmaps.length; X++)
          N.__webglFramebuffer[X] = i.createFramebuffer();
      } else
        N.__webglFramebuffer = i.createFramebuffer();
      if (re)
        for (let X = 0, Z = W.length; X < Z; X++) {
          const se = n.get(W[X]);
          se.__webglTexture === void 0 && (se.__webglTexture = i.createTexture(), a.memory.textures++);
        }
      if (x.samples > 0 && lt(x) === !1) {
        N.__webglMultisampledFramebuffer = i.createFramebuffer(), N.__webglColorRenderbuffer = [], t.bindFramebuffer(i.FRAMEBUFFER, N.__webglMultisampledFramebuffer);
        for (let X = 0; X < W.length; X++) {
          const Z = W[X];
          N.__webglColorRenderbuffer[X] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, N.__webglColorRenderbuffer[X]);
          const se = s.convert(Z.format, Z.colorSpace), xe = s.convert(Z.type), he = S(Z.internalFormat, se, xe, Z.normalized, Z.colorSpace, x.isXRRenderTarget === !0), ae = tt(x);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, ae, he, x.width, x.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + X, i.RENDERBUFFER, N.__webglColorRenderbuffer[X]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), x.depthBuffer && (N.__webglDepthRenderbuffer = i.createRenderbuffer(), rt(N.__webglDepthRenderbuffer, x, !0)), t.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (te) {
      t.bindTexture(i.TEXTURE_CUBE_MAP, V.__webglTexture), ke(i.TEXTURE_CUBE_MAP, d);
      for (let X = 0; X < 6; X++)
        if (d.mipmaps && d.mipmaps.length > 0)
          for (let Z = 0; Z < d.mipmaps.length; Z++)
            Ae(N.__webglFramebuffer[X][Z], x, d, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + X, Z);
        else
          Ae(N.__webglFramebuffer[X], x, d, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + X, 0);
      f(d) && R(i.TEXTURE_CUBE_MAP), t.unbindTexture();
    } else if (re) {
      for (let X = 0, Z = W.length; X < Z; X++) {
        const se = W[X], xe = n.get(se);
        let he = i.TEXTURE_2D;
        (x.isWebGL3DRenderTarget || x.isWebGLArrayRenderTarget) && (he = x.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(he, xe.__webglTexture), ke(he, se), Ae(N.__webglFramebuffer, x, se, i.COLOR_ATTACHMENT0 + X, he, 0), f(se) && R(he);
      }
      t.unbindTexture();
    } else {
      let X = i.TEXTURE_2D;
      if ((x.isWebGL3DRenderTarget || x.isWebGLArrayRenderTarget) && (X = x.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(X, V.__webglTexture), ke(X, d), d.mipmaps && d.mipmaps.length > 0)
        for (let Z = 0; Z < d.mipmaps.length; Z++)
          Ae(N.__webglFramebuffer[Z], x, d, i.COLOR_ATTACHMENT0, X, Z);
      else
        Ae(N.__webglFramebuffer, x, d, i.COLOR_ATTACHMENT0, X, 0);
      f(d) && R(X), t.unbindTexture();
    }
    x.depthBuffer && Ze(x);
  }
  function ot(x) {
    const d = x.textures;
    for (let N = 0, V = d.length; N < V; N++) {
      const W = d[N];
      if (f(W)) {
        const te = b(x), re = n.get(W).__webglTexture;
        t.bindTexture(te, re), R(te), t.unbindTexture();
      }
    }
  }
  const ut = [], mt = [];
  function _t(x) {
    if (x.samples > 0) {
      if (lt(x) === !1) {
        const d = x.textures, N = x.width, V = x.height;
        let W = i.COLOR_BUFFER_BIT;
        const te = x.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, re = n.get(x), X = d.length > 1;
        if (X)
          for (let se = 0; se < d.length; se++)
            t.bindFramebuffer(i.FRAMEBUFFER, re.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + se, i.RENDERBUFFER, null), t.bindFramebuffer(i.FRAMEBUFFER, re.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + se, i.TEXTURE_2D, null, 0);
        t.bindFramebuffer(i.READ_FRAMEBUFFER, re.__webglMultisampledFramebuffer);
        const Z = x.texture.mipmaps;
        Z && Z.length > 0 ? t.bindFramebuffer(i.DRAW_FRAMEBUFFER, re.__webglFramebuffer[0]) : t.bindFramebuffer(i.DRAW_FRAMEBUFFER, re.__webglFramebuffer);
        for (let se = 0; se < d.length; se++) {
          if (x.resolveDepthBuffer && (x.depthBuffer && (W |= i.DEPTH_BUFFER_BIT), x.stencilBuffer && x.resolveStencilBuffer && (W |= i.STENCIL_BUFFER_BIT)), X) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, re.__webglColorRenderbuffer[se]);
            const xe = n.get(d[se]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, xe, 0);
          }
          i.blitFramebuffer(0, 0, N, V, 0, 0, N, V, W, i.NEAREST), c === !0 && (ut.length = 0, mt.length = 0, ut.push(i.COLOR_ATTACHMENT0 + se), x.depthBuffer && x.resolveDepthBuffer === !1 && (ut.push(te), mt.push(te), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, mt)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, ut));
        }
        if (t.bindFramebuffer(i.READ_FRAMEBUFFER, null), t.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), X)
          for (let se = 0; se < d.length; se++) {
            t.bindFramebuffer(i.FRAMEBUFFER, re.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + se, i.RENDERBUFFER, re.__webglColorRenderbuffer[se]);
            const xe = n.get(d[se]).__webglTexture;
            t.bindFramebuffer(i.FRAMEBUFFER, re.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + se, i.TEXTURE_2D, xe, 0);
          }
        t.bindFramebuffer(i.DRAW_FRAMEBUFFER, re.__webglMultisampledFramebuffer);
      } else if (x.depthBuffer && x.resolveDepthBuffer === !1 && c) {
        const d = x.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [d]);
      }
    }
  }
  function tt(x) {
    return Math.min(r.maxSamples, x.samples);
  }
  function lt(x) {
    const d = n.get(x);
    return x.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === !0 && d.__useRenderToTexture !== !1;
  }
  function L(x) {
    const d = a.render.frame;
    u.get(x) !== d && (u.set(x, d), x.update());
  }
  function At(x, d) {
    const N = x.colorSpace, V = x.format, W = x.type;
    return x.isCompressedTexture === !0 || x.isVideoTexture === !0 || N !== cr && N !== Rn && (Be.getTransfer(N) === Ye ? (V !== Ht || W !== Nt) && Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : Ge("WebGLTextures: Unsupported texture color space:", N)), d;
  }
  function qe(x) {
    return typeof HTMLImageElement < "u" && x instanceof HTMLImageElement ? (l.width = x.naturalWidth || x.width, l.height = x.naturalHeight || x.height) : typeof VideoFrame < "u" && x instanceof VideoFrame ? (l.width = x.displayWidth, l.height = x.displayHeight) : (l.width = x.width, l.height = x.height), l;
  }
  this.allocateTextureUnit = k, this.resetTextureUnits = q, this.getTextureUnits = Y, this.setTextureUnits = O, this.setTexture2D = $, this.setTexture2DArray = j, this.setTexture3D = le, this.setTextureCube = ce, this.rebindTextures = We, this.setupRenderTarget = ze, this.updateRenderTargetMipmap = ot, this.updateMultisampleRenderTarget = _t, this.setupDepthRenderbuffer = Ze, this.setupFrameBufferTexture = Ae, this.useMultisampledRTT = lt, this.isReversedDepthBuffer = function() {
    return t.buffers.depth.getReversed();
  };
}
function Np(i, e) {
  function t(n, r = Rn) {
    let s;
    const a = Be.getTransfer(r);
    if (n === Nt) return i.UNSIGNED_BYTE;
    if (n === Zs) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === Js) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === wo) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === Co) return i.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === bo) return i.BYTE;
    if (n === Ro) return i.SHORT;
    if (n === Ai) return i.UNSIGNED_SHORT;
    if (n === Ks) return i.INT;
    if (n === tn) return i.UNSIGNED_INT;
    if (n === Jt) return i.FLOAT;
    if (n === gn) return i.HALF_FLOAT;
    if (n === Po) return i.ALPHA;
    if (n === Lo) return i.RGB;
    if (n === Ht) return i.RGBA;
    if (n === _n) return i.DEPTH_COMPONENT;
    if (n === Bn) return i.DEPTH_STENCIL;
    if (n === Uo) return i.RED;
    if (n === $s) return i.RED_INTEGER;
    if (n === Gn) return i.RG;
    if (n === Qs) return i.RG_INTEGER;
    if (n === js) return i.RGBA_INTEGER;
    if (n === nr || n === ir || n === rr || n === sr)
      if (a === Ye)
        if (s = e.get("WEBGL_compressed_texture_s3tc_srgb"), s !== null) {
          if (n === nr) return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === ir) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === rr) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === sr) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else
          return null;
      else if (s = e.get("WEBGL_compressed_texture_s3tc"), s !== null) {
        if (n === nr) return s.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === ir) return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === rr) return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === sr) return s.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (n === ps || n === ms || n === gs || n === _s)
      if (s = e.get("WEBGL_compressed_texture_pvrtc"), s !== null) {
        if (n === ps) return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === ms) return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === gs) return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === _s) return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (n === vs || n === Ms || n === Ss || n === xs || n === Es || n === or || n === ys)
      if (s = e.get("WEBGL_compressed_texture_etc"), s !== null) {
        if (n === vs || n === Ms) return a === Ye ? s.COMPRESSED_SRGB8_ETC2 : s.COMPRESSED_RGB8_ETC2;
        if (n === Ss) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : s.COMPRESSED_RGBA8_ETC2_EAC;
        if (n === xs) return s.COMPRESSED_R11_EAC;
        if (n === Es) return s.COMPRESSED_SIGNED_R11_EAC;
        if (n === or) return s.COMPRESSED_RG11_EAC;
        if (n === ys) return s.COMPRESSED_SIGNED_RG11_EAC;
      } else
        return null;
    if (n === Ts || n === As || n === bs || n === Rs || n === ws || n === Cs || n === Ps || n === Ls || n === Us || n === Ds || n === Is || n === Ns || n === Fs || n === Os)
      if (s = e.get("WEBGL_compressed_texture_astc"), s !== null) {
        if (n === Ts) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : s.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === As) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : s.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === bs) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : s.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === Rs) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : s.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === ws) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : s.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === Cs) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : s.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === Ps) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : s.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === Ls) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : s.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === Us) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : s.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === Ds) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : s.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === Is) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : s.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === Ns) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : s.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === Fs) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : s.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === Os) return a === Ye ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : s.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === Bs || n === zs || n === Vs)
      if (s = e.get("EXT_texture_compression_bptc"), s !== null) {
        if (n === Bs) return a === Ye ? s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : s.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === zs) return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === Vs) return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else
        return null;
    if (n === Gs || n === Hs || n === lr || n === ks)
      if (s = e.get("EXT_texture_compression_rgtc"), s !== null) {
        if (n === Gs) return s.COMPRESSED_RED_RGTC1_EXT;
        if (n === Hs) return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === lr) return s.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === ks) return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else
        return null;
    return n === bi ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: t };
}
const Fp = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, Op = `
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
class Bp {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(e, t) {
    if (this.texture === null) {
      const n = new Ko(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      const t = e.cameras[0].viewport, n = new kt({ vertexShader: Fp, fragmentShader: Op, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: t.z }, depthHeight: { value: t.w } } });
      this.mesh = new nn(new mr(20, 20), n);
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
class zp extends kn {
  constructor(e, t) {
    super();
    const n = this;
    let r = null, s = 1, a = null, o = "local-floor", c = 1, l = null, u = null, m = null, h = null, p = null, v = null;
    const E = typeof XRWebGLBinding < "u", g = new Bp(), f = {}, R = t.getContextAttributes();
    let b = null, S = null;
    const A = [], T = [], w = new we();
    let _ = null;
    const y = new Vt();
    y.viewport = new ht();
    const I = new Vt();
    I.viewport = new ht();
    const P = [y, I], F = new Yc();
    let q = null, Y = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(J) {
      let ie = A[J];
      return ie === void 0 && (ie = new Pr(), A[J] = ie), ie.getTargetRaySpace();
    }, this.getControllerGrip = function(J) {
      let ie = A[J];
      return ie === void 0 && (ie = new Pr(), A[J] = ie), ie.getGripSpace();
    }, this.getHand = function(J) {
      let ie = A[J];
      return ie === void 0 && (ie = new Pr(), A[J] = ie), ie.getHandSpace();
    };
    function O(J) {
      const ie = T.indexOf(J.inputSource);
      if (ie === -1)
        return;
      const ee = A[ie];
      ee !== void 0 && (ee.update(J.inputSource, J.frame, l || a), ee.dispatchEvent({ type: J.type, data: J.inputSource }));
    }
    function k() {
      r.removeEventListener("select", O), r.removeEventListener("selectstart", O), r.removeEventListener("selectend", O), r.removeEventListener("squeeze", O), r.removeEventListener("squeezestart", O), r.removeEventListener("squeezeend", O), r.removeEventListener("end", k), r.removeEventListener("inputsourceschange", H);
      for (let J = 0; J < A.length; J++) {
        const ie = T[J];
        ie !== null && (T[J] = null, A[J].disconnect(ie));
      }
      q = null, Y = null, g.reset();
      for (const J in f)
        delete f[J];
      e.setRenderTarget(b), p = null, h = null, m = null, r = null, S = null, ke.stop(), n.isPresenting = !1, e.setPixelRatio(_), e.setSize(w.width, w.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(J) {
      s = J, n.isPresenting === !0 && Re("WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(J) {
      o = J, n.isPresenting === !0 && Re("WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return l || a;
    }, this.setReferenceSpace = function(J) {
      l = J;
    }, this.getBaseLayer = function() {
      return h !== null ? h : p;
    }, this.getBinding = function() {
      return m === null && E && (m = new XRWebGLBinding(r, t)), m;
    }, this.getFrame = function() {
      return v;
    }, this.getSession = function() {
      return r;
    }, this.setSession = async function(J) {
      if (r = J, r !== null) {
        if (b = e.getRenderTarget(), r.addEventListener("select", O), r.addEventListener("selectstart", O), r.addEventListener("selectend", O), r.addEventListener("squeeze", O), r.addEventListener("squeezestart", O), r.addEventListener("squeezeend", O), r.addEventListener("end", k), r.addEventListener("inputsourceschange", H), R.xrCompatible !== !0 && await t.makeXRCompatible(), _ = e.getPixelRatio(), e.getSize(w), E && "createProjectionLayer" in XRWebGLBinding.prototype) {
          let ee = null, Ce = null, Pe = null;
          R.depth && (Pe = R.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, ee = R.stencil ? Bn : _n, Ce = R.stencil ? bi : tn);
          const Ae = { colorFormat: t.RGBA8, depthFormat: Pe, scaleFactor: s };
          m = this.getBinding(), h = m.createProjectionLayer(Ae), r.updateRenderState({ layers: [h] }), e.setPixelRatio(1), e.setSize(h.textureWidth, h.textureHeight, !1), S = new jt(h.textureWidth, h.textureHeight, { format: Ht, type: Nt, depthTexture: new hi(h.textureWidth, h.textureHeight, Ce, void 0, void 0, void 0, void 0, void 0, void 0, ee), stencilBuffer: R.stencil, colorSpace: e.outputColorSpace, samples: R.antialias ? 4 : 0, resolveDepthBuffer: h.ignoreDepthValues === !1, resolveStencilBuffer: h.ignoreDepthValues === !1 });
        } else {
          const ee = { antialias: R.antialias, alpha: !0, depth: R.depth, stencil: R.stencil, framebufferScaleFactor: s };
          p = new XRWebGLLayer(r, t, ee), r.updateRenderState({ baseLayer: p }), e.setPixelRatio(1), e.setSize(p.framebufferWidth, p.framebufferHeight, !1), S = new jt(p.framebufferWidth, p.framebufferHeight, { format: Ht, type: Nt, colorSpace: e.outputColorSpace, stencilBuffer: R.stencil, resolveDepthBuffer: p.ignoreDepthValues === !1, resolveStencilBuffer: p.ignoreDepthValues === !1 });
        }
        S.isXRRenderTarget = !0, this.setFoveation(c), l = null, a = await r.requestReferenceSpace(o), ke.setContext(r), ke.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (r !== null)
        return r.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return g.getDepthTexture();
    };
    function H(J) {
      for (let ie = 0; ie < J.removed.length; ie++) {
        const ee = J.removed[ie], Ce = T.indexOf(ee);
        Ce >= 0 && (T[Ce] = null, A[Ce].disconnect(ee));
      }
      for (let ie = 0; ie < J.added.length; ie++) {
        const ee = J.added[ie];
        let Ce = T.indexOf(ee);
        if (Ce === -1) {
          for (let Ae = 0; Ae < A.length; Ae++)
            if (Ae >= T.length) {
              T.push(ee), Ce = Ae;
              break;
            } else if (T[Ae] === null) {
              T[Ae] = ee, Ce = Ae;
              break;
            }
          if (Ce === -1) break;
        }
        const Pe = A[Ce];
        Pe && Pe.connect(ee);
      }
    }
    const $ = new D(), j = new D();
    function le(J, ie, ee) {
      $.setFromMatrixPosition(ie.matrixWorld), j.setFromMatrixPosition(ee.matrixWorld);
      const Ce = $.distanceTo(j), Pe = ie.projectionMatrix.elements, Ae = ee.projectionMatrix.elements, rt = Pe[14] / (Pe[10] - 1), Oe = Pe[14] / (Pe[10] + 1), Ze = (Pe[9] + 1) / Pe[5], We = (Pe[9] - 1) / Pe[5], ze = (Pe[8] - 1) / Pe[0], ot = (Ae[8] + 1) / Ae[0], ut = rt * ze, mt = rt * ot, _t = Ce / (-ze + ot), tt = _t * -ze;
      if (ie.matrixWorld.decompose(J.position, J.quaternion, J.scale), J.translateX(tt), J.translateZ(_t), J.matrixWorld.compose(J.position, J.quaternion, J.scale), J.matrixWorldInverse.copy(J.matrixWorld).invert(), Pe[10] === -1)
        J.projectionMatrix.copy(ie.projectionMatrix), J.projectionMatrixInverse.copy(ie.projectionMatrixInverse);
      else {
        const lt = rt + _t, L = Oe + _t, At = ut - tt, qe = mt + (Ce - tt), x = Ze * Oe / L * lt, d = We * Oe / L * lt;
        J.projectionMatrix.makePerspective(At, qe, x, d, lt, L), J.projectionMatrixInverse.copy(J.projectionMatrix).invert();
      }
    }
    function ce(J, ie) {
      ie === null ? J.matrixWorld.copy(J.matrix) : J.matrixWorld.multiplyMatrices(ie.matrixWorld, J.matrix), J.matrixWorldInverse.copy(J.matrixWorld).invert();
    }
    this.updateCamera = function(J) {
      if (r === null) return;
      let ie = J.near, ee = J.far;
      g.texture !== null && (g.depthNear > 0 && (ie = g.depthNear), g.depthFar > 0 && (ee = g.depthFar)), F.near = I.near = y.near = ie, F.far = I.far = y.far = ee, (q !== F.near || Y !== F.far) && (r.updateRenderState({ depthNear: F.near, depthFar: F.far }), q = F.near, Y = F.far), F.layers.mask = J.layers.mask | 6, y.layers.mask = F.layers.mask & -5, I.layers.mask = F.layers.mask & -3;
      const Ce = J.parent, Pe = F.cameras;
      ce(F, Ce);
      for (let Ae = 0; Ae < Pe.length; Ae++)
        ce(Pe[Ae], Ce);
      Pe.length === 2 ? le(F, y, I) : F.projectionMatrix.copy(y.projectionMatrix), me(J, F, Ce);
    };
    function me(J, ie, ee) {
      ee === null ? J.matrix.copy(ie.matrixWorld) : (J.matrix.copy(ee.matrixWorld), J.matrix.invert(), J.matrix.multiply(ie.matrixWorld)), J.matrix.decompose(J.position, J.quaternion, J.scale), J.updateMatrixWorld(!0), J.projectionMatrix.copy(ie.projectionMatrix), J.projectionMatrixInverse.copy(ie.projectionMatrixInverse), J.isPerspectiveCamera && (J.fov = Ws * 2 * Math.atan(1 / J.projectionMatrix.elements[5]), J.zoom = 1);
    }
    this.getCamera = function() {
      return F;
    }, this.getFoveation = function() {
      if (!(h === null && p === null))
        return c;
    }, this.setFoveation = function(J) {
      c = J, h !== null && (h.fixedFoveation = J), p !== null && p.fixedFoveation !== void 0 && (p.fixedFoveation = J);
    }, this.hasDepthSensing = function() {
      return g.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return g.getMesh(F);
    }, this.getCameraTexture = function(J) {
      return f[J];
    };
    let He = null;
    function et(J, ie) {
      if (u = ie.getViewerPose(l || a), v = ie, u !== null) {
        const ee = u.views;
        p !== null && (e.setRenderTargetFramebuffer(S, p.framebuffer), e.setRenderTarget(S));
        let Ce = !1;
        ee.length !== F.cameras.length && (F.cameras.length = 0, Ce = !0);
        for (let Oe = 0; Oe < ee.length; Oe++) {
          const Ze = ee[Oe];
          let We = null;
          if (p !== null)
            We = p.getViewport(Ze);
          else {
            const ot = m.getViewSubImage(h, Ze);
            We = ot.viewport, Oe === 0 && (e.setRenderTargetTextures(S, ot.colorTexture, ot.depthStencilTexture), e.setRenderTarget(S));
          }
          let ze = P[Oe];
          ze === void 0 && (ze = new Vt(), ze.layers.enable(Oe), ze.viewport = new ht(), P[Oe] = ze), ze.matrix.fromArray(Ze.transform.matrix), ze.matrix.decompose(ze.position, ze.quaternion, ze.scale), ze.projectionMatrix.fromArray(Ze.projectionMatrix), ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(), ze.viewport.set(We.x, We.y, We.width, We.height), Oe === 0 && (F.matrix.copy(ze.matrix), F.matrix.decompose(F.position, F.quaternion, F.scale)), Ce === !0 && F.cameras.push(ze);
        }
        const Pe = r.enabledFeatures;
        if (Pe && Pe.includes("depth-sensing") && r.depthUsage == "gpu-optimized" && E) {
          m = n.getBinding();
          const Oe = m.getDepthInformation(ee[0]);
          Oe && Oe.isValid && Oe.texture && g.init(Oe, r.renderState);
        }
        if (Pe && Pe.includes("camera-access") && E) {
          e.state.unbindTexture(), m = n.getBinding();
          for (let Oe = 0; Oe < ee.length; Oe++) {
            const Ze = ee[Oe].camera;
            if (Ze) {
              let We = f[Ze];
              We || (We = new Ko(), f[Ze] = We);
              const ze = m.getCameraImage(Ze);
              We.sourceTexture = ze;
            }
          }
        }
      }
      for (let ee = 0; ee < A.length; ee++) {
        const Ce = T[ee], Pe = A[ee];
        Ce !== null && Pe !== void 0 && Pe.update(Ce, ie, l || a);
      }
      He && He(J, ie), ie.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: ie }), v = null;
    }
    const ke = new jo();
    ke.setAnimationLoop(et), this.setAnimationLoop = function(J) {
      He = J;
    }, this.dispose = function() {
    };
  }
}
const Vp = new ft(), al = new De();
al.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function Gp(i, e) {
  function t(g, f) {
    g.matrixAutoUpdate === !0 && g.updateMatrix(), f.value.copy(g.matrix);
  }
  function n(g, f) {
    f.color.getRGB(g.fogColor.value, $o(i)), f.isFog ? (g.fogNear.value = f.near, g.fogFar.value = f.far) : f.isFogExp2 && (g.fogDensity.value = f.density);
  }
  function r(g, f, R, b, S) {
    f.isNodeMaterial ? f.uniformsNeedUpdate = !1 : f.isMeshBasicMaterial ? s(g, f) : f.isMeshLambertMaterial ? (s(g, f), f.envMap && (g.envMapIntensity.value = f.envMapIntensity)) : f.isMeshToonMaterial ? (s(g, f), m(g, f)) : f.isMeshPhongMaterial ? (s(g, f), u(g, f), f.envMap && (g.envMapIntensity.value = f.envMapIntensity)) : f.isMeshStandardMaterial ? (s(g, f), h(g, f), f.isMeshPhysicalMaterial && p(g, f, S)) : f.isMeshMatcapMaterial ? (s(g, f), v(g, f)) : f.isMeshDepthMaterial ? s(g, f) : f.isMeshDistanceMaterial ? (s(g, f), E(g, f)) : f.isMeshNormalMaterial ? s(g, f) : f.isLineBasicMaterial ? (a(g, f), f.isLineDashedMaterial && o(g, f)) : f.isPointsMaterial ? c(g, f, R, b) : f.isSpriteMaterial ? l(g, f) : f.isShadowMaterial ? (g.color.value.copy(f.color), g.opacity.value = f.opacity) : f.isShaderMaterial && (f.uniformsNeedUpdate = !1);
  }
  function s(g, f) {
    g.opacity.value = f.opacity, f.color && g.diffuse.value.copy(f.color), f.emissive && g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity), f.map && (g.map.value = f.map, t(f.map, g.mapTransform)), f.alphaMap && (g.alphaMap.value = f.alphaMap, t(f.alphaMap, g.alphaMapTransform)), f.bumpMap && (g.bumpMap.value = f.bumpMap, t(f.bumpMap, g.bumpMapTransform), g.bumpScale.value = f.bumpScale, f.side === Rt && (g.bumpScale.value *= -1)), f.normalMap && (g.normalMap.value = f.normalMap, t(f.normalMap, g.normalMapTransform), g.normalScale.value.copy(f.normalScale), f.side === Rt && g.normalScale.value.negate()), f.displacementMap && (g.displacementMap.value = f.displacementMap, t(f.displacementMap, g.displacementMapTransform), g.displacementScale.value = f.displacementScale, g.displacementBias.value = f.displacementBias), f.emissiveMap && (g.emissiveMap.value = f.emissiveMap, t(f.emissiveMap, g.emissiveMapTransform)), f.specularMap && (g.specularMap.value = f.specularMap, t(f.specularMap, g.specularMapTransform)), f.alphaTest > 0 && (g.alphaTest.value = f.alphaTest);
    const R = e.get(f), b = R.envMap, S = R.envMapRotation;
    b && (g.envMap.value = b, g.envMapRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(S)).transpose(), b.isCubeTexture && b.isRenderTargetTexture === !1 && g.envMapRotation.value.premultiply(al), g.reflectivity.value = f.reflectivity, g.ior.value = f.ior, g.refractionRatio.value = f.refractionRatio), f.lightMap && (g.lightMap.value = f.lightMap, g.lightMapIntensity.value = f.lightMapIntensity, t(f.lightMap, g.lightMapTransform)), f.aoMap && (g.aoMap.value = f.aoMap, g.aoMapIntensity.value = f.aoMapIntensity, t(f.aoMap, g.aoMapTransform));
  }
  function a(g, f) {
    g.diffuse.value.copy(f.color), g.opacity.value = f.opacity, f.map && (g.map.value = f.map, t(f.map, g.mapTransform));
  }
  function o(g, f) {
    g.dashSize.value = f.dashSize, g.totalSize.value = f.dashSize + f.gapSize, g.scale.value = f.scale;
  }
  function c(g, f, R, b) {
    g.diffuse.value.copy(f.color), g.opacity.value = f.opacity, g.size.value = f.size * R, g.scale.value = b * 0.5, f.map && (g.map.value = f.map, t(f.map, g.uvTransform)), f.alphaMap && (g.alphaMap.value = f.alphaMap, t(f.alphaMap, g.alphaMapTransform)), f.alphaTest > 0 && (g.alphaTest.value = f.alphaTest);
  }
  function l(g, f) {
    g.diffuse.value.copy(f.color), g.opacity.value = f.opacity, g.rotation.value = f.rotation, f.map && (g.map.value = f.map, t(f.map, g.mapTransform)), f.alphaMap && (g.alphaMap.value = f.alphaMap, t(f.alphaMap, g.alphaMapTransform)), f.alphaTest > 0 && (g.alphaTest.value = f.alphaTest);
  }
  function u(g, f) {
    g.specular.value.copy(f.specular), g.shininess.value = Math.max(f.shininess, 1e-4);
  }
  function m(g, f) {
    f.gradientMap && (g.gradientMap.value = f.gradientMap);
  }
  function h(g, f) {
    g.metalness.value = f.metalness, f.metalnessMap && (g.metalnessMap.value = f.metalnessMap, t(f.metalnessMap, g.metalnessMapTransform)), g.roughness.value = f.roughness, f.roughnessMap && (g.roughnessMap.value = f.roughnessMap, t(f.roughnessMap, g.roughnessMapTransform)), f.envMap && (g.envMapIntensity.value = f.envMapIntensity);
  }
  function p(g, f, R) {
    g.ior.value = f.ior, f.sheen > 0 && (g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen), g.sheenRoughness.value = f.sheenRoughness, f.sheenColorMap && (g.sheenColorMap.value = f.sheenColorMap, t(f.sheenColorMap, g.sheenColorMapTransform)), f.sheenRoughnessMap && (g.sheenRoughnessMap.value = f.sheenRoughnessMap, t(f.sheenRoughnessMap, g.sheenRoughnessMapTransform))), f.clearcoat > 0 && (g.clearcoat.value = f.clearcoat, g.clearcoatRoughness.value = f.clearcoatRoughness, f.clearcoatMap && (g.clearcoatMap.value = f.clearcoatMap, t(f.clearcoatMap, g.clearcoatMapTransform)), f.clearcoatRoughnessMap && (g.clearcoatRoughnessMap.value = f.clearcoatRoughnessMap, t(f.clearcoatRoughnessMap, g.clearcoatRoughnessMapTransform)), f.clearcoatNormalMap && (g.clearcoatNormalMap.value = f.clearcoatNormalMap, t(f.clearcoatNormalMap, g.clearcoatNormalMapTransform), g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale), f.side === Rt && g.clearcoatNormalScale.value.negate())), f.dispersion > 0 && (g.dispersion.value = f.dispersion), f.iridescence > 0 && (g.iridescence.value = f.iridescence, g.iridescenceIOR.value = f.iridescenceIOR, g.iridescenceThicknessMinimum.value = f.iridescenceThicknessRange[0], g.iridescenceThicknessMaximum.value = f.iridescenceThicknessRange[1], f.iridescenceMap && (g.iridescenceMap.value = f.iridescenceMap, t(f.iridescenceMap, g.iridescenceMapTransform)), f.iridescenceThicknessMap && (g.iridescenceThicknessMap.value = f.iridescenceThicknessMap, t(f.iridescenceThicknessMap, g.iridescenceThicknessMapTransform))), f.transmission > 0 && (g.transmission.value = f.transmission, g.transmissionSamplerMap.value = R.texture, g.transmissionSamplerSize.value.set(R.width, R.height), f.transmissionMap && (g.transmissionMap.value = f.transmissionMap, t(f.transmissionMap, g.transmissionMapTransform)), g.thickness.value = f.thickness, f.thicknessMap && (g.thicknessMap.value = f.thicknessMap, t(f.thicknessMap, g.thicknessMapTransform)), g.attenuationDistance.value = f.attenuationDistance, g.attenuationColor.value.copy(f.attenuationColor)), f.anisotropy > 0 && (g.anisotropyVector.value.set(f.anisotropy * Math.cos(f.anisotropyRotation), f.anisotropy * Math.sin(f.anisotropyRotation)), f.anisotropyMap && (g.anisotropyMap.value = f.anisotropyMap, t(f.anisotropyMap, g.anisotropyMapTransform))), g.specularIntensity.value = f.specularIntensity, g.specularColor.value.copy(f.specularColor), f.specularColorMap && (g.specularColorMap.value = f.specularColorMap, t(f.specularColorMap, g.specularColorMapTransform)), f.specularIntensityMap && (g.specularIntensityMap.value = f.specularIntensityMap, t(f.specularIntensityMap, g.specularIntensityMapTransform));
  }
  function v(g, f) {
    f.matcap && (g.matcap.value = f.matcap);
  }
  function E(g, f) {
    const R = e.get(f).light;
    g.referencePosition.value.setFromMatrixPosition(R.matrixWorld), g.nearDistance.value = R.shadow.camera.near, g.farDistance.value = R.shadow.camera.far;
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: r };
}
function Hp(i, e, t, n) {
  let r = {}, s = {}, a = [];
  const o = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function c(S, A) {
    const T = A.program;
    n.uniformBlockBinding(S, T);
  }
  function l(S, A) {
    let T = r[S.id];
    T === void 0 && (g(S), T = u(S), r[S.id] = T, S.addEventListener("dispose", R));
    const w = A.program;
    n.updateUBOMapping(S, w);
    const _ = e.render.frame;
    s[S.id] !== _ && (h(S), s[S.id] = _);
  }
  function u(S) {
    const A = m();
    S.__bindingPointIndex = A;
    const T = i.createBuffer(), w = S.__size, _ = S.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, T), i.bufferData(i.UNIFORM_BUFFER, w, _), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, A, T), T;
  }
  function m() {
    for (let S = 0; S < o; S++)
      if (a.indexOf(S) === -1)
        return a.push(S), S;
    return Ge("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function h(S) {
    const A = r[S.id], T = S.uniforms, w = S.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, A);
    for (let _ = 0, y = T.length; _ < y; _++) {
      const I = T[_];
      if (Array.isArray(I))
        for (let P = 0, F = I.length; P < F; P++)
          p(I[P], _, P, w);
      else
        p(I, _, 0, w);
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function p(S, A, T, w) {
    if (E(S, A, T, w) === !0) {
      const _ = S.__offset, y = S.value;
      if (Array.isArray(y)) {
        let I = 0;
        for (let P = 0; P < y.length; P++) {
          const F = y[P], q = f(F);
          v(F, S.__data, I), typeof F != "number" && typeof F != "boolean" && !F.isMatrix3 && !ArrayBuffer.isView(F) && (I += q.storage / Float32Array.BYTES_PER_ELEMENT);
        }
      } else
        v(y, S.__data, 0);
      i.bufferSubData(i.UNIFORM_BUFFER, _, S.__data);
    }
  }
  function v(S, A, T) {
    typeof S == "number" || typeof S == "boolean" ? A[0] = S : S.isMatrix3 ? (A[0] = S.elements[0], A[1] = S.elements[1], A[2] = S.elements[2], A[3] = 0, A[4] = S.elements[3], A[5] = S.elements[4], A[6] = S.elements[5], A[7] = 0, A[8] = S.elements[6], A[9] = S.elements[7], A[10] = S.elements[8], A[11] = 0) : ArrayBuffer.isView(S) ? A.set(new S.constructor(S.buffer, S.byteOffset, A.length)) : S.toArray(A, T);
  }
  function E(S, A, T, w) {
    const _ = S.value, y = A + "_" + T;
    if (w[y] === void 0)
      return typeof _ == "number" || typeof _ == "boolean" ? w[y] = _ : ArrayBuffer.isView(_) ? w[y] = _.slice() : w[y] = _.clone(), !0;
    {
      const I = w[y];
      if (typeof _ == "number" || typeof _ == "boolean") {
        if (I !== _)
          return w[y] = _, !0;
      } else {
        if (ArrayBuffer.isView(_))
          return !0;
        if (I.equals(_) === !1)
          return I.copy(_), !0;
      }
    }
    return !1;
  }
  function g(S) {
    const A = S.uniforms;
    let T = 0;
    const w = 16;
    for (let y = 0, I = A.length; y < I; y++) {
      const P = Array.isArray(A[y]) ? A[y] : [A[y]];
      for (let F = 0, q = P.length; F < q; F++) {
        const Y = P[F], O = Array.isArray(Y.value) ? Y.value : [Y.value];
        for (let k = 0, H = O.length; k < H; k++) {
          const $ = O[k], j = f($), le = T % w, ce = le % j.boundary, me = le + ce;
          T += ce, me !== 0 && w - me < j.storage && (T += w - me), Y.__data = new Float32Array(j.storage / Float32Array.BYTES_PER_ELEMENT), Y.__offset = T, T += j.storage;
        }
      }
    }
    const _ = T % w;
    return _ > 0 && (T += w - _), S.__size = T, S.__cache = {}, this;
  }
  function f(S) {
    const A = { boundary: 0, storage: 0 };
    return typeof S == "number" || typeof S == "boolean" ? (A.boundary = 4, A.storage = 4) : S.isVector2 ? (A.boundary = 8, A.storage = 8) : S.isVector3 || S.isColor ? (A.boundary = 16, A.storage = 12) : S.isVector4 ? (A.boundary = 16, A.storage = 16) : S.isMatrix3 ? (A.boundary = 48, A.storage = 48) : S.isMatrix4 ? (A.boundary = 64, A.storage = 64) : S.isTexture ? Re("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(S) ? (A.boundary = 16, A.storage = S.byteLength) : Re("WebGLRenderer: Unsupported uniform value type.", S), A;
  }
  function R(S) {
    const A = S.target;
    A.removeEventListener("dispose", R);
    const T = a.indexOf(A.__bindingPointIndex);
    a.splice(T, 1), i.deleteBuffer(r[A.id]), delete r[A.id], delete s[A.id];
  }
  function b() {
    for (const S in r)
      i.deleteBuffer(r[S]);
    a = [], r = {}, s = {};
  }
  return { bind: c, update: l, dispose: b };
}
const kp = new Uint16Array([12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428, 14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769, 13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403, 14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401, 14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104, 12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393, 14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871, 9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274, 14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123, 15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094, 14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563, 15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911, 14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122, 15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749, 14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183]);
let Kt = null;
function Wp() {
  return Kt === null && (Kt = new vc(kp, 16, 16, Gn, gn), Kt.name = "DFG_LUT", Kt.minFilter = Et, Kt.magFilter = Et, Kt.wrapS = fn, Kt.wrapT = fn, Kt.generateMipmaps = !1, Kt.needsUpdate = !0), Kt;
}
class Xp {
  constructor(e = {}) {
    const { canvas: t = Kl(), context: n = null, depth: r = !0, stencil: s = !1, alpha: a = !1, antialias: o = !1, premultipliedAlpha: c = !0, preserveDrawingBuffer: l = !1, powerPreference: u = "default", failIfMajorPerformanceCaveat: m = !1, reversedDepthBuffer: h = !1, outputBufferType: p = Nt } = e;
    this.isWebGLRenderer = !0;
    let v;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      v = n.getContextAttributes().alpha;
    } else
      v = a;
    const E = p, g = /* @__PURE__ */ new Set([js, Qs, $s]), f = /* @__PURE__ */ new Set([Nt, tn, Ai, bi, Zs, Js]), R = new Uint32Array(4), b = new Int32Array(4), S = new D();
    let A = null, T = null;
    const w = [], _ = [];
    let y = null;
    this.domElement = t, this.debug = { checkShaderErrors: !0, onShaderError: null }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = Qt, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    const I = this;
    let P = !1, F = null, q = null, Y = null, O = null;
    this._outputColorSpace = Lt;
    let k = 0, H = 0, $ = null, j = -1, le = null;
    const ce = new ht(), me = new ht();
    let He = null;
    const et = new Xe(0);
    let ke = 0, J = t.width, ie = t.height, ee = 1, Ce = null, Pe = null;
    const Ae = new ht(0, 0, J, ie), rt = new ht(0, 0, J, ie);
    let Oe = !1;
    const Ze = new qo();
    let We = !1, ze = !1;
    const ot = new ft(), ut = new D(), mt = new ht(), _t = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let tt = !1;
    function lt() {
      return $ === null ? ee : 1;
    }
    let L = n;
    function At(M, U) {
      return t.getContext(M, U);
    }
    try {
      const M = { alpha: !0, depth: r, stencil: s, antialias: o, premultipliedAlpha: c, preserveDrawingBuffer: l, powerPreference: u, failIfMajorPerformanceCaveat: m };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${Ys}`), t.addEventListener("webglcontextlost", nt, !1), t.addEventListener("webglcontextrestored", Qe, !1), t.addEventListener("webglcontextcreationerror", Wt, !1), L === null) {
        const U = "webgl2";
        if (L = At(U, M), L === null)
          throw At(U) ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
      }
    } catch (M) {
      throw Ge("WebGLRenderer: " + M.message), M;
    }
    let qe, x, d, N, V, W, te, re, X, Z, se, xe, he, ae, Te, be, Le, C, ne, K, oe, pe, Q;
    function Se() {
      qe = new Wf(L), qe.init(), oe = new Np(L, qe), x = new Ff(L, qe, e, oe), d = new Dp(L, qe), x.reversedDepthBuffer && h && d.buffers.depth.setReversed(!0), q = L.createFramebuffer(), Y = L.createFramebuffer(), O = L.createFramebuffer(), N = new Yf(L), V = new Mp(), W = new Ip(L, qe, d, V, x, oe, N), te = new kf(I), re = new Jc(L), pe = new If(L, re), X = new Xf(L, re, N, pe), Z = new Zf(L, X, re, pe, N), C = new Kf(L, x, W), Te = new Of(V), se = new vp(I, te, qe, x, pe, Te), xe = new Gp(I, V), he = new xp(), ae = new Rp(qe), Le = new Df(I, te, d, Z, v, c), be = new Up(I, Z, x), Q = new Hp(L, N, x, d), ne = new Nf(L, qe, N), K = new qf(L, qe, N), N.programs = se.programs, I.capabilities = x, I.extensions = qe, I.properties = V, I.renderLists = he, I.shadowMap = be, I.state = d, I.info = N;
    }
    Se(), E !== Nt && (y = new $f(E, t.width, t.height, o, r, s));
    const ve = new zp(I, L);
    this.xr = ve, this.getContext = function() {
      return L;
    }, this.getContextAttributes = function() {
      return L.getContextAttributes();
    }, this.forceContextLoss = function() {
      const M = qe.get("WEBGL_lose_context");
      M && M.loseContext();
    }, this.forceContextRestore = function() {
      const M = qe.get("WEBGL_lose_context");
      M && M.restoreContext();
    }, this.getPixelRatio = function() {
      return ee;
    }, this.setPixelRatio = function(M) {
      M !== void 0 && (ee = M, this.setSize(J, ie, !1));
    }, this.getSize = function(M) {
      return M.set(J, ie);
    }, this.setSize = function(M, U, G = !0) {
      if (ve.isPresenting) {
        Re("WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      J = M, ie = U, t.width = Math.floor(M * ee), t.height = Math.floor(U * ee), G === !0 && (t.style.width = M + "px", t.style.height = U + "px"), y !== null && y.setSize(t.width, t.height), this.setViewport(0, 0, M, U);
    }, this.getDrawingBufferSize = function(M) {
      return M.set(J * ee, ie * ee).floor();
    }, this.setDrawingBufferSize = function(M, U, G) {
      J = M, ie = U, ee = G, t.width = Math.floor(M * G), t.height = Math.floor(U * G), this.setViewport(0, 0, M, U);
    }, this.setEffects = function(M) {
      if (E === Nt) {
        Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
        return;
      }
      if (M) {
        for (let U = 0; U < M.length; U++)
          if (M[U].isOutputPass === !0) {
            Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
            break;
          }
      }
      y.setEffects(M || []);
    }, this.getCurrentViewport = function(M) {
      return M.copy(ce);
    }, this.getViewport = function(M) {
      return M.copy(Ae);
    }, this.setViewport = function(M, U, G, B) {
      M.isVector4 ? Ae.set(M.x, M.y, M.z, M.w) : Ae.set(M, U, G, B), d.viewport(ce.copy(Ae).multiplyScalar(ee).round());
    }, this.getScissor = function(M) {
      return M.copy(rt);
    }, this.setScissor = function(M, U, G, B) {
      M.isVector4 ? rt.set(M.x, M.y, M.z, M.w) : rt.set(M, U, G, B), d.scissor(me.copy(rt).multiplyScalar(ee).round());
    }, this.getScissorTest = function() {
      return Oe;
    }, this.setScissorTest = function(M) {
      d.setScissorTest(Oe = M);
    }, this.setOpaqueSort = function(M) {
      Ce = M;
    }, this.setTransparentSort = function(M) {
      Pe = M;
    }, this.getClearColor = function(M) {
      return M.copy(Le.getClearColor());
    }, this.setClearColor = function() {
      Le.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Le.getClearAlpha();
    }, this.setClearAlpha = function() {
      Le.setClearAlpha(...arguments);
    }, this.clear = function(M = !0, U = !0, G = !0) {
      let B = 0;
      if (M) {
        let z = !1;
        if ($ !== null) {
          const de = $.texture.format;
          z = g.has(de);
        }
        if (z) {
          const de = $.texture.type, _e = f.has(de), fe = Le.getClearColor(), Me = Le.getClearAlpha(), Ee = fe.r, Ue = fe.g, Ne = fe.b;
          _e ? (R[0] = Ee, R[1] = Ue, R[2] = Ne, R[3] = Me, L.clearBufferuiv(L.COLOR, 0, R)) : (b[0] = Ee, b[1] = Ue, b[2] = Ne, b[3] = Me, L.clearBufferiv(L.COLOR, 0, b));
        } else
          B |= L.COLOR_BUFFER_BIT;
      }
      U && (B |= L.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(!0)), G && (B |= L.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), B !== 0 && L.clear(B);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.setNodesHandler = function(M) {
      M.setRenderer(this), F = M;
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", nt, !1), t.removeEventListener("webglcontextrestored", Qe, !1), t.removeEventListener("webglcontextcreationerror", Wt, !1), Le.dispose(), he.dispose(), ae.dispose(), V.dispose(), te.dispose(), Z.dispose(), pe.dispose(), Q.dispose(), se.dispose(), ve.dispose(), ve.removeEventListener("sessionstart", la), ve.removeEventListener("sessionend", ca), Cn.stop();
    };
    function nt(M) {
      M.preventDefault(), Aa("WebGLRenderer: Context Lost."), P = !0;
    }
    function Qe() {
      Aa("WebGLRenderer: Context Restored."), P = !1;
      const M = N.autoReset, U = be.enabled, G = be.autoUpdate, B = be.needsUpdate, z = be.type;
      Se(), N.autoReset = M, be.enabled = U, be.autoUpdate = G, be.needsUpdate = B, be.type = z;
    }
    function Wt(M) {
      Ge("WebGLRenderer: A WebGL context could not be created. Reason: ", M.statusMessage);
    }
    function Xt(M) {
      const U = M.target;
      U.removeEventListener("dispose", Xt), ol(U);
    }
    function ol(M) {
      ll(M), V.remove(M);
    }
    function ll(M) {
      const U = V.get(M).programs;
      U !== void 0 && (U.forEach(function(G) {
        se.releaseProgram(G);
      }), M.isShaderMaterial && se.releaseShaderCache(M));
    }
    this.renderBufferDirect = function(M, U, G, B, z, de) {
      U === null && (U = _t);
      const _e = z.isMesh && z.matrixWorld.determinantAffine() < 0, fe = ul(M, U, G, B, z);
      d.setMaterial(B, _e);
      let Me = G.index, Ee = 1;
      if (B.wireframe === !0) {
        if (Me = X.getWireframeAttribute(G), Me === void 0) return;
        Ee = 2;
      }
      const Ue = G.drawRange, Ne = G.attributes.position;
      let ye = Ue.start * Ee, Ke = (Ue.start + Ue.count) * Ee;
      de !== null && (ye = Math.max(ye, de.start * Ee), Ke = Math.min(Ke, (de.start + de.count) * Ee)), Me !== null ? (ye = Math.max(ye, 0), Ke = Math.min(Ke, Me.count)) : Ne != null && (ye = Math.max(ye, 0), Ke = Math.min(Ke, Ne.count));
      const st = Ke - ye;
      if (st < 0 || st === 1 / 0) return;
      pe.setup(z, B, fe, G, Me);
      let it, Je = ne;
      if (Me !== null && (it = re.get(Me), Je = K, Je.setIndex(it)), z.isMesh)
        B.wireframe === !0 ? (d.setLineWidth(B.wireframeLinewidth * lt()), Je.setMode(L.LINES)) : Je.setMode(L.TRIANGLES);
      else if (z.isLine) {
        let Mt = B.linewidth;
        Mt === void 0 && (Mt = 1), d.setLineWidth(Mt * lt()), z.isLineSegments ? Je.setMode(L.LINES) : z.isLineLoop ? Je.setMode(L.LINE_LOOP) : Je.setMode(L.LINE_STRIP);
      } else z.isPoints ? Je.setMode(L.POINTS) : z.isSprite && Je.setMode(L.TRIANGLES);
      if (z.isBatchedMesh)
        if (qe.get("WEBGL_multi_draw"))
          Je.renderMultiDraw(z._multiDrawStarts, z._multiDrawCounts, z._multiDrawCount);
        else {
          const Mt = z._multiDrawStarts, ge = z._multiDrawCounts, wt = z._multiDrawCount, Ve = Me ? re.get(Me).bytesPerElement : 1, Dt = V.get(B).currentProgram.getUniforms();
          for (let qt = 0; qt < wt; qt++)
            Dt.setValue(L, "_gl_DrawID", qt), Je.render(Mt[qt] / Ve, ge[qt]);
        }
      else if (z.isInstancedMesh)
        Je.renderInstances(ye, st, z.count);
      else if (G.isInstancedBufferGeometry) {
        const Mt = G._maxInstanceCount !== void 0 ? G._maxInstanceCount : 1 / 0, ge = Math.min(G.instanceCount, Mt);
        Je.renderInstances(ye, st, ge);
      } else
        Je.render(ye, st);
    };
    function oa(M, U, G) {
      M.transparent === !0 && M.side === un && M.forceSinglePass === !1 ? (M.side = Rt, M.needsUpdate = !0, Li(M, U, G), M.side = mn, M.needsUpdate = !0, Li(M, U, G), M.side = un) : Li(M, U, G);
    }
    this.compile = function(M, U, G = null) {
      G === null && (G = M), T = ae.get(G), T.init(U), _.push(T), G.traverseVisible(function(z) {
        z.isLight && z.layers.test(U.layers) && (T.pushLight(z), z.castShadow && T.pushShadow(z));
      }), M !== G && M.traverseVisible(function(z) {
        z.isLight && z.layers.test(U.layers) && (T.pushLight(z), z.castShadow && T.pushShadow(z));
      }), T.setupLights();
      const B = /* @__PURE__ */ new Set();
      return M.traverse(function(z) {
        if (!(z.isMesh || z.isPoints || z.isLine || z.isSprite))
          return;
        const de = z.material;
        if (de)
          if (Array.isArray(de))
            for (let _e = 0; _e < de.length; _e++) {
              const fe = de[_e];
              oa(fe, G, z), B.add(fe);
            }
          else
            oa(de, G, z), B.add(de);
      }), T = _.pop(), B;
    }, this.compileAsync = function(M, U, G = null) {
      const B = this.compile(M, U, G);
      return new Promise((z) => {
        function de() {
          if (B.forEach(function(_e) {
            V.get(_e).currentProgram.isReady() && B.delete(_e);
          }), B.size === 0) {
            z(M);
            return;
          }
          setTimeout(de, 10);
        }
        qe.get("KHR_parallel_shader_compile") !== null ? de() : setTimeout(de, 10);
      });
    };
    let vr = null;
    function cl(M) {
      vr && vr(M);
    }
    function la() {
      Cn.stop();
    }
    function ca() {
      Cn.start();
    }
    const Cn = new jo();
    Cn.setAnimationLoop(cl), typeof self < "u" && Cn.setContext(self), this.setAnimationLoop = function(M) {
      vr = M, ve.setAnimationLoop(M), M === null ? Cn.stop() : Cn.start();
    }, ve.addEventListener("sessionstart", la), ve.addEventListener("sessionend", ca), this.render = function(M, U) {
      if (U !== void 0 && U.isCamera !== !0) {
        Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (P === !0) return;
      F !== null && F.renderStart(M, U);
      const G = ve.enabled === !0 && ve.isPresenting === !0, B = y !== null && ($ === null || G) && y.begin(I, $);
      if (M.matrixWorldAutoUpdate === !0 && M.updateMatrixWorld(), U.parent === null && U.matrixWorldAutoUpdate === !0 && U.updateMatrixWorld(), ve.enabled === !0 && ve.isPresenting === !0 && (y === null || y.isCompositing() === !1) && (ve.cameraAutoUpdate === !0 && ve.updateCamera(U), U = ve.getCamera()), M.isScene === !0 && M.onBeforeRender(I, M, U, $), T = ae.get(M, _.length), T.init(U), T.state.textureUnits = W.getTextureUnits(), _.push(T), ot.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse), Ze.setFromProjectionMatrix(ot, $t, U.reversedDepth), ze = this.localClippingEnabled, We = Te.init(this.clippingPlanes, ze), A = he.get(M, w.length), A.init(), w.push(A), ve.enabled === !0 && ve.isPresenting === !0) {
        const _e = I.xr.getDepthSensingMesh();
        _e !== null && Mr(_e, U, -1 / 0, I.sortObjects);
      }
      Mr(M, U, 0, I.sortObjects), A.finish(), I.sortObjects === !0 && A.sort(Ce, Pe, U.reversedDepth), tt = ve.enabled === !1 || ve.isPresenting === !1 || ve.hasDepthSensing() === !1, tt && Le.addToRenderList(A, M), this.info.render.frame++, this.info.autoReset === !0 && this.info.reset(), We === !0 && Te.beginShadows();
      const z = T.state.shadowsArray;
      if (be.render(z, M, U), We === !0 && Te.endShadows(), (B && y.hasRenderPass()) === !1) {
        const _e = A.opaque, fe = A.transmissive;
        if (T.setupLights(), U.isArrayCamera) {
          const Me = U.cameras;
          if (fe.length > 0)
            for (let Ee = 0, Ue = Me.length; Ee < Ue; Ee++) {
              const Ne = Me[Ee];
              ua(_e, fe, M, Ne);
            }
          tt && Le.render(M);
          for (let Ee = 0, Ue = Me.length; Ee < Ue; Ee++) {
            const Ne = Me[Ee];
            ha(A, M, Ne, Ne.viewport);
          }
        } else
          fe.length > 0 && ua(_e, fe, M, U), tt && Le.render(M), ha(A, M, U);
      }
      $ !== null && H === 0 && (W.updateMultisampleRenderTarget($), W.updateRenderTargetMipmap($)), B && y.end(I), M.isScene === !0 && M.onAfterRender(I, M, U), pe.resetDefaultState(), j = -1, le = null, _.pop(), _.length > 0 ? (T = _[_.length - 1], W.setTextureUnits(T.state.textureUnits), We === !0 && Te.setGlobalState(I.clippingPlanes, T.state.camera)) : T = null, w.pop(), w.length > 0 ? A = w[w.length - 1] : A = null, F !== null && F.renderEnd();
    };
    function Mr(M, U, G, B) {
      if (M.visible === !1) return;
      if (M.layers.test(U.layers)) {
        if (M.isGroup)
          G = M.renderOrder;
        else if (M.isLOD)
          M.autoUpdate === !0 && M.update(U);
        else if (M.isLightProbeGrid)
          T.pushLightProbeGrid(M);
        else if (M.isLight)
          T.pushLight(M), M.castShadow && T.pushShadow(M);
        else if (M.isSprite) {
          if (!M.frustumCulled || Ze.intersectsSprite(M)) {
            B && mt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ot);
            const _e = Z.update(M), fe = M.material;
            fe.visible && A.push(M, _e, fe, G, mt.z, null);
          }
        } else if ((M.isMesh || M.isLine || M.isPoints) && (!M.frustumCulled || Ze.intersectsObject(M))) {
          const _e = Z.update(M), fe = M.material;
          if (B && (M.boundingSphere !== void 0 ? (M.boundingSphere === null && M.computeBoundingSphere(), mt.copy(M.boundingSphere.center)) : (_e.boundingSphere === null && _e.computeBoundingSphere(), mt.copy(_e.boundingSphere.center)), mt.applyMatrix4(M.matrixWorld).applyMatrix4(ot)), Array.isArray(fe)) {
            const Me = _e.groups;
            for (let Ee = 0, Ue = Me.length; Ee < Ue; Ee++) {
              const Ne = Me[Ee], ye = fe[Ne.materialIndex];
              ye && ye.visible && A.push(M, _e, ye, G, mt.z, Ne);
            }
          } else fe.visible && A.push(M, _e, fe, G, mt.z, null);
        }
      }
      const de = M.children;
      for (let _e = 0, fe = de.length; _e < fe; _e++)
        Mr(de[_e], U, G, B);
    }
    function ha(M, U, G, B) {
      const { opaque: z, transmissive: de, transparent: _e } = M;
      T.setupLightsView(G), We === !0 && Te.setGlobalState(I.clippingPlanes, G), B && d.viewport(ce.copy(B)), z.length > 0 && Pi(z, U, G), de.length > 0 && Pi(de, U, G), _e.length > 0 && Pi(_e, U, G), d.buffers.depth.setTest(!0), d.buffers.depth.setMask(!0), d.buffers.color.setMask(!0), d.setPolygonOffset(!1);
    }
    function ua(M, U, G, B) {
      if ((G.isScene === !0 ? G.overrideMaterial : null) !== null)
        return;
      if (T.state.transmissionRenderTarget[B.id] === void 0) {
        const ye = qe.has("EXT_color_buffer_half_float") || qe.has("EXT_color_buffer_float");
        T.state.transmissionRenderTarget[B.id] = new jt(1, 1, { generateMipmaps: !0, type: ye ? gn : Nt, minFilter: On, samples: Math.max(4, x.samples), stencilBuffer: s, resolveDepthBuffer: !1, resolveStencilBuffer: !1, colorSpace: Be.workingColorSpace });
      }
      const de = T.state.transmissionRenderTarget[B.id], _e = B.viewport || ce;
      de.setSize(_e.z * I.transmissionResolutionScale, _e.w * I.transmissionResolutionScale);
      const fe = I.getRenderTarget(), Me = I.getActiveCubeFace(), Ee = I.getActiveMipmapLevel();
      I.setRenderTarget(de), I.getClearColor(et), ke = I.getClearAlpha(), ke < 1 && I.setClearColor(16777215, 0.5), I.clear(), tt && Le.render(G);
      const Ue = I.toneMapping;
      I.toneMapping = Qt;
      const Ne = B.viewport;
      if (B.viewport !== void 0 && (B.viewport = void 0), T.setupLightsView(B), We === !0 && Te.setGlobalState(I.clippingPlanes, B), Pi(M, G, B), W.updateMultisampleRenderTarget(de), W.updateRenderTargetMipmap(de), qe.has("WEBGL_multisampled_render_to_texture") === !1) {
        let ye = !1;
        for (let Ke = 0, st = U.length; Ke < st; Ke++) {
          const it = U[Ke], { object: Je, geometry: Mt, material: ge, group: wt } = it;
          if (ge.side === un && Je.layers.test(B.layers)) {
            const Ve = ge.side;
            ge.side = Rt, ge.needsUpdate = !0, fa(Je, G, B, Mt, ge, wt), ge.side = Ve, ge.needsUpdate = !0, ye = !0;
          }
        }
        ye === !0 && (W.updateMultisampleRenderTarget(de), W.updateRenderTargetMipmap(de));
      }
      I.setRenderTarget(fe, Me, Ee), I.setClearColor(et, ke), Ne !== void 0 && (B.viewport = Ne), I.toneMapping = Ue;
    }
    function Pi(M, U, G) {
      const B = U.isScene === !0 ? U.overrideMaterial : null;
      for (let z = 0, de = M.length; z < de; z++) {
        const _e = M[z], { object: fe, geometry: Me, group: Ee } = _e;
        let Ue = _e.material;
        Ue.allowOverride === !0 && B !== null && (Ue = B), fe.layers.test(G.layers) && fa(fe, U, G, Me, Ue, Ee);
      }
    }
    function fa(M, U, G, B, z, de) {
      M.onBeforeRender(I, U, G, B, z, de), M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse, M.matrixWorld), M.normalMatrix.getNormalMatrix(M.modelViewMatrix), z.onBeforeRender(I, U, G, B, M, de), z.transparent === !0 && z.side === un && z.forceSinglePass === !1 ? (z.side = Rt, z.needsUpdate = !0, I.renderBufferDirect(G, U, B, z, M, de), z.side = mn, z.needsUpdate = !0, I.renderBufferDirect(G, U, B, z, M, de), z.side = un) : I.renderBufferDirect(G, U, B, z, M, de), M.onAfterRender(I, U, G, B, z, de);
    }
    function Li(M, U, G) {
      U.isScene !== !0 && (U = _t);
      const B = V.get(M), z = T.state.lights, de = T.state.shadowsArray, _e = z.state.version, fe = se.getParameters(M, z.state, de, U, G, T.state.lightProbeGridArray), Me = se.getProgramCacheKey(fe);
      let Ee = B.programs;
      B.environment = M.isMeshStandardMaterial || M.isMeshLambertMaterial || M.isMeshPhongMaterial ? U.environment : null, B.fog = U.fog;
      const Ue = M.isMeshStandardMaterial || M.isMeshLambertMaterial && !M.envMap || M.isMeshPhongMaterial && !M.envMap;
      B.envMap = te.get(M.envMap || B.environment, Ue), B.envMapRotation = B.environment !== null && M.envMap === null ? U.environmentRotation : M.envMapRotation, Ee === void 0 && (M.addEventListener("dispose", Xt), Ee = /* @__PURE__ */ new Map(), B.programs = Ee);
      let Ne = Ee.get(Me);
      if (Ne !== void 0) {
        if (B.currentProgram === Ne && B.lightsStateVersion === _e)
          return pa(M, fe), Ne;
      } else
        fe.uniforms = se.getUniforms(M), F !== null && M.isNodeMaterial && F.build(M, G, fe), M.onBeforeCompile(fe, I), Ne = se.acquireProgram(fe, Me), Ee.set(Me, Ne), B.uniforms = fe.uniforms;
      const ye = B.uniforms;
      return (!M.isShaderMaterial && !M.isRawShaderMaterial || M.clipping === !0) && (ye.clippingPlanes = Te.uniform), pa(M, fe), B.needsLights = dl(M), B.lightsStateVersion = _e, B.needsLights && (ye.ambientLightColor.value = z.state.ambient, ye.lightProbe.value = z.state.probe, ye.directionalLights.value = z.state.directional, ye.directionalLightShadows.value = z.state.directionalShadow, ye.spotLights.value = z.state.spot, ye.spotLightShadows.value = z.state.spotShadow, ye.rectAreaLights.value = z.state.rectArea, ye.ltc_1.value = z.state.rectAreaLTC1, ye.ltc_2.value = z.state.rectAreaLTC2, ye.pointLights.value = z.state.point, ye.pointLightShadows.value = z.state.pointShadow, ye.hemisphereLights.value = z.state.hemi, ye.directionalShadowMatrix.value = z.state.directionalShadowMatrix, ye.spotLightMatrix.value = z.state.spotLightMatrix, ye.spotLightMap.value = z.state.spotLightMap, ye.pointShadowMatrix.value = z.state.pointShadowMatrix), B.lightProbeGrid = T.state.lightProbeGridArray.length > 0, B.currentProgram = Ne, B.uniformsList = null, Ne;
    }
    function da(M) {
      if (M.uniformsList === null) {
        const U = M.currentProgram.getUniforms();
        M.uniformsList = ar.seqWithValue(U.seq, M.uniforms);
      }
      return M.uniformsList;
    }
    function pa(M, U) {
      const G = V.get(M);
      G.outputColorSpace = U.outputColorSpace, G.batching = U.batching, G.batchingColor = U.batchingColor, G.instancing = U.instancing, G.instancingColor = U.instancingColor, G.instancingMorph = U.instancingMorph, G.skinning = U.skinning, G.morphTargets = U.morphTargets, G.morphNormals = U.morphNormals, G.morphColors = U.morphColors, G.morphTargetsCount = U.morphTargetsCount, G.numClippingPlanes = U.numClippingPlanes, G.numIntersection = U.numClipIntersection, G.vertexAlphas = U.vertexAlphas, G.vertexTangents = U.vertexTangents, G.toneMapping = U.toneMapping;
    }
    function hl(M, U) {
      if (M.length === 0) return null;
      if (M.length === 1)
        return M[0].texture !== null ? M[0] : null;
      S.setFromMatrixPosition(U.matrixWorld);
      for (let G = 0, B = M.length; G < B; G++) {
        const z = M[G];
        if (z.texture !== null && z.boundingBox.containsPoint(S)) return z;
      }
      return null;
    }
    function ul(M, U, G, B, z) {
      U.isScene !== !0 && (U = _t), W.resetTextureUnits();
      const de = U.fog, _e = B.isMeshStandardMaterial || B.isMeshLambertMaterial || B.isMeshPhongMaterial ? U.environment : null, fe = $ === null ? I.outputColorSpace : $.isXRRenderTarget === !0 ? $.texture.colorSpace : Be.workingColorSpace, Me = B.isMeshStandardMaterial || B.isMeshLambertMaterial && !B.envMap || B.isMeshPhongMaterial && !B.envMap, Ee = te.get(B.envMap || _e, Me), Ue = B.vertexColors === !0 && !!G.attributes.color && G.attributes.color.itemSize === 4, Ne = !!G.attributes.tangent && (!!B.normalMap || B.anisotropy > 0), ye = !!G.morphAttributes.position, Ke = !!G.morphAttributes.normal, st = !!G.morphAttributes.color;
      let it = Qt;
      B.toneMapped && ($ === null || $.isXRRenderTarget === !0) && (it = I.toneMapping);
      const Je = G.morphAttributes.position || G.morphAttributes.normal || G.morphAttributes.color, Mt = Je !== void 0 ? Je.length : 0, ge = V.get(B), wt = T.state.lights;
      if (We === !0 && (ze === !0 || M !== le)) {
        const je = M === le && B.id === j;
        Te.setState(B, M, je);
      }
      let Ve = !1;
      B.version === ge.__version ? (ge.needsLights && ge.lightsStateVersion !== wt.state.version || ge.outputColorSpace !== fe || z.isBatchedMesh && ge.batching === !1 || !z.isBatchedMesh && ge.batching === !0 || z.isBatchedMesh && ge.batchingColor === !0 && z.colorTexture === null || z.isBatchedMesh && ge.batchingColor === !1 && z.colorTexture !== null || z.isInstancedMesh && ge.instancing === !1 || !z.isInstancedMesh && ge.instancing === !0 || z.isSkinnedMesh && ge.skinning === !1 || !z.isSkinnedMesh && ge.skinning === !0 || z.isInstancedMesh && ge.instancingColor === !0 && z.instanceColor === null || z.isInstancedMesh && ge.instancingColor === !1 && z.instanceColor !== null || z.isInstancedMesh && ge.instancingMorph === !0 && z.morphTexture === null || z.isInstancedMesh && ge.instancingMorph === !1 && z.morphTexture !== null || ge.envMap !== Ee || B.fog === !0 && ge.fog !== de || ge.numClippingPlanes !== void 0 && (ge.numClippingPlanes !== Te.numPlanes || ge.numIntersection !== Te.numIntersection) || ge.vertexAlphas !== Ue || ge.vertexTangents !== Ne || ge.morphTargets !== ye || ge.morphNormals !== Ke || ge.morphColors !== st || ge.toneMapping !== it || ge.morphTargetsCount !== Mt || !!ge.lightProbeGrid != T.state.lightProbeGridArray.length > 0) && (Ve = !0) : (Ve = !0, ge.__version = B.version);
      let Dt = ge.currentProgram;
      Ve === !0 && (Dt = Li(B, U, z), F && B.isNodeMaterial && F.onUpdateProgram(B, Dt, ge));
      let qt = !1, vn = !1, Wn = !1;
      const $e = Dt.getUniforms(), at = ge.uniforms;
      if (d.useProgram(Dt.program) && (qt = !0, vn = !0, Wn = !0), B.id !== j && (j = B.id, vn = !0), ge.needsLights) {
        const je = hl(T.state.lightProbeGridArray, z);
        ge.lightProbeGrid !== je && (ge.lightProbeGrid = je, vn = !0);
      }
      if (qt || le !== M) {
        d.buffers.depth.getReversed() && M.reversedDepth !== !0 && (M._reversedDepth = !0, M.updateProjectionMatrix()), $e.setValue(L, "projectionMatrix", M.projectionMatrix), $e.setValue(L, "viewMatrix", M.matrixWorldInverse);
        const Sn = $e.map.cameraPosition;
        Sn !== void 0 && Sn.setValue(L, ut.setFromMatrixPosition(M.matrixWorld)), x.logarithmicDepthBuffer && $e.setValue(L, "logDepthBufFC", 2 / (Math.log(M.far + 1) / Math.LN2)), (B.isMeshPhongMaterial || B.isMeshToonMaterial || B.isMeshLambertMaterial || B.isMeshBasicMaterial || B.isMeshStandardMaterial || B.isShaderMaterial) && $e.setValue(L, "isOrthographic", M.isOrthographicCamera === !0), le !== M && (le = M, vn = !0, Wn = !0);
      }
      if (ge.needsLights && (wt.state.directionalShadowMap.length > 0 && $e.setValue(L, "directionalShadowMap", wt.state.directionalShadowMap, W), wt.state.spotShadowMap.length > 0 && $e.setValue(L, "spotShadowMap", wt.state.spotShadowMap, W), wt.state.pointShadowMap.length > 0 && $e.setValue(L, "pointShadowMap", wt.state.pointShadowMap, W)), z.isSkinnedMesh) {
        $e.setOptional(L, z, "bindMatrix"), $e.setOptional(L, z, "bindMatrixInverse");
        const je = z.skeleton;
        je && (je.boneTexture === null && je.computeBoneTexture(), $e.setValue(L, "boneTexture", je.boneTexture, W));
      }
      z.isBatchedMesh && ($e.setOptional(L, z, "batchingTexture"), $e.setValue(L, "batchingTexture", z._matricesTexture, W), $e.setOptional(L, z, "batchingIdTexture"), $e.setValue(L, "batchingIdTexture", z._indirectTexture, W), $e.setOptional(L, z, "batchingColorTexture"), z._colorsTexture !== null && $e.setValue(L, "batchingColorTexture", z._colorsTexture, W));
      const Mn = G.morphAttributes;
      if ((Mn.position !== void 0 || Mn.normal !== void 0 || Mn.color !== void 0) && C.update(z, G, Dt), (vn || ge.receiveShadow !== z.receiveShadow) && (ge.receiveShadow = z.receiveShadow, $e.setValue(L, "receiveShadow", z.receiveShadow)), (B.isMeshStandardMaterial || B.isMeshLambertMaterial || B.isMeshPhongMaterial) && B.envMap === null && U.environment !== null && (at.envMapIntensity.value = U.environmentIntensity), at.dfgLUT !== void 0 && (at.dfgLUT.value = Wp()), vn) {
        if ($e.setValue(L, "toneMappingExposure", I.toneMappingExposure), ge.needsLights && fl(at, Wn), de && B.fog === !0 && xe.refreshFogUniforms(at, de), xe.refreshMaterialUniforms(at, B, ee, ie, T.state.transmissionRenderTarget[M.id]), ge.needsLights && ge.lightProbeGrid) {
          const je = ge.lightProbeGrid;
          at.probesSH.value = je.texture, at.probesMin.value.copy(je.boundingBox.min), at.probesMax.value.copy(je.boundingBox.max), at.probesResolution.value.copy(je.resolution);
        }
        ar.upload(L, da(ge), at, W);
      }
      if (B.isShaderMaterial && B.uniformsNeedUpdate === !0 && (ar.upload(L, da(ge), at, W), B.uniformsNeedUpdate = !1), B.isSpriteMaterial && $e.setValue(L, "center", z.center), $e.setValue(L, "modelViewMatrix", z.modelViewMatrix), $e.setValue(L, "normalMatrix", z.normalMatrix), $e.setValue(L, "modelMatrix", z.matrixWorld), B.uniformsGroups !== void 0) {
        const je = B.uniformsGroups;
        for (let Sn = 0, Xn = je.length; Sn < Xn; Sn++) {
          const ma = je[Sn];
          Q.update(ma, Dt), Q.bind(ma, Dt);
        }
      }
      return Dt;
    }
    function fl(M, U) {
      M.ambientLightColor.needsUpdate = U, M.lightProbe.needsUpdate = U, M.directionalLights.needsUpdate = U, M.directionalLightShadows.needsUpdate = U, M.pointLights.needsUpdate = U, M.pointLightShadows.needsUpdate = U, M.spotLights.needsUpdate = U, M.spotLightShadows.needsUpdate = U, M.rectAreaLights.needsUpdate = U, M.hemisphereLights.needsUpdate = U;
    }
    function dl(M) {
      return M.isMeshLambertMaterial || M.isMeshToonMaterial || M.isMeshPhongMaterial || M.isMeshStandardMaterial || M.isShadowMaterial || M.isShaderMaterial && M.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return k;
    }, this.getActiveMipmapLevel = function() {
      return H;
    }, this.getRenderTarget = function() {
      return $;
    }, this.setRenderTargetTextures = function(M, U, G) {
      const B = V.get(M);
      B.__autoAllocateDepthBuffer = M.resolveDepthBuffer === !1, B.__autoAllocateDepthBuffer === !1 && (B.__useRenderToTexture = !1), V.get(M.texture).__webglTexture = U, V.get(M.depthTexture).__webglTexture = B.__autoAllocateDepthBuffer ? void 0 : G, B.__hasExternalTextures = !0;
    }, this.setRenderTargetFramebuffer = function(M, U) {
      const G = V.get(M);
      G.__webglFramebuffer = U, G.__useDefaultFramebuffer = U === void 0;
    }, this.setRenderTarget = function(M, U = 0, G = 0) {
      $ = M, k = U, H = G;
      let B = null, z = !1, de = !1;
      if (M) {
        const fe = V.get(M);
        if (fe.__useDefaultFramebuffer !== void 0) {
          d.bindFramebuffer(L.FRAMEBUFFER, fe.__webglFramebuffer), ce.copy(M.viewport), me.copy(M.scissor), He = M.scissorTest, d.viewport(ce), d.scissor(me), d.setScissorTest(He), j = -1;
          return;
        } else if (fe.__webglFramebuffer === void 0)
          W.setupRenderTarget(M);
        else if (fe.__hasExternalTextures)
          W.rebindTextures(M, V.get(M.texture).__webglTexture, V.get(M.depthTexture).__webglTexture);
        else if (M.depthBuffer) {
          const Ue = M.depthTexture;
          if (fe.__boundDepthTexture !== Ue) {
            if (Ue !== null && V.has(Ue) && (M.width !== Ue.image.width || M.height !== Ue.image.height))
              throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
            W.setupDepthRenderbuffer(M);
          }
        }
        const Me = M.texture;
        (Me.isData3DTexture || Me.isDataArrayTexture || Me.isCompressedArrayTexture) && (de = !0);
        const Ee = V.get(M).__webglFramebuffer;
        M.isWebGLCubeRenderTarget ? (Array.isArray(Ee[U]) ? B = Ee[U][G] : B = Ee[U], z = !0) : M.samples > 0 && W.useMultisampledRTT(M) === !1 ? B = V.get(M).__webglMultisampledFramebuffer : Array.isArray(Ee) ? B = Ee[G] : B = Ee, ce.copy(M.viewport), me.copy(M.scissor), He = M.scissorTest;
      } else
        ce.copy(Ae).multiplyScalar(ee).floor(), me.copy(rt).multiplyScalar(ee).floor(), He = Oe;
      if (G !== 0 && (B = q), d.bindFramebuffer(L.FRAMEBUFFER, B) && d.drawBuffers(M, B), d.viewport(ce), d.scissor(me), d.setScissorTest(He), z) {
        const fe = V.get(M.texture);
        L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_CUBE_MAP_POSITIVE_X + U, fe.__webglTexture, G);
      } else if (de) {
        const fe = U;
        for (let Me = 0; Me < M.textures.length; Me++) {
          const Ee = V.get(M.textures[Me]);
          L.framebufferTextureLayer(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0 + Me, Ee.__webglTexture, G, fe);
        }
      } else if (M !== null && G !== 0) {
        const fe = V.get(M.texture);
        L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, fe.__webglTexture, G);
      }
      j = -1;
    }, this.readRenderTargetPixels = function(M, U, G, B, z, de, _e, fe = 0) {
      if (!(M && M.isWebGLRenderTarget)) {
        Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Me = V.get(M).__webglFramebuffer;
      if (M.isWebGLCubeRenderTarget && _e !== void 0 && (Me = Me[_e]), Me) {
        d.bindFramebuffer(L.FRAMEBUFFER, Me);
        try {
          const Ee = M.textures[fe], Ue = Ee.format, Ne = Ee.type;
          if (M.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + fe), !x.textureFormatReadable(Ue)) {
            Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!x.textureTypeReadable(Ne)) {
            Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          U >= 0 && U <= M.width - B && G >= 0 && G <= M.height - z && L.readPixels(U, G, B, z, oe.convert(Ue), oe.convert(Ne), de);
        } finally {
          const Ee = $ !== null ? V.get($).__webglFramebuffer : null;
          d.bindFramebuffer(L.FRAMEBUFFER, Ee);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(M, U, G, B, z, de, _e, fe = 0) {
      if (!(M && M.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Me = V.get(M).__webglFramebuffer;
      if (M.isWebGLCubeRenderTarget && _e !== void 0 && (Me = Me[_e]), Me)
        if (U >= 0 && U <= M.width - B && G >= 0 && G <= M.height - z) {
          d.bindFramebuffer(L.FRAMEBUFFER, Me);
          const Ee = M.textures[fe], Ue = Ee.format, Ne = Ee.type;
          if (M.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + fe), !x.textureFormatReadable(Ue))
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
          if (!x.textureTypeReadable(Ne))
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
          const ye = L.createBuffer();
          L.bindBuffer(L.PIXEL_PACK_BUFFER, ye), L.bufferData(L.PIXEL_PACK_BUFFER, de.byteLength, L.STREAM_READ), L.readPixels(U, G, B, z, oe.convert(Ue), oe.convert(Ne), 0);
          const Ke = $ !== null ? V.get($).__webglFramebuffer : null;
          d.bindFramebuffer(L.FRAMEBUFFER, Ke);
          const st = L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return L.flush(), await Zl(L, st, 4), L.bindBuffer(L.PIXEL_PACK_BUFFER, ye), L.getBufferSubData(L.PIXEL_PACK_BUFFER, 0, de), L.deleteBuffer(ye), L.deleteSync(st), de;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(M, U = null, G = 0) {
      const B = Math.pow(2, -G), z = Math.floor(M.image.width * B), de = Math.floor(M.image.height * B), _e = U !== null ? U.x : 0, fe = U !== null ? U.y : 0;
      W.setTexture2D(M, 0), L.copyTexSubImage2D(L.TEXTURE_2D, G, 0, 0, _e, fe, z, de), d.unbindTexture();
    }, this.copyTextureToTexture = function(M, U, G = null, B = null, z = 0, de = 0) {
      let _e, fe, Me, Ee, Ue, Ne, ye, Ke, st;
      const it = M.isCompressedTexture ? M.mipmaps[de] : M.image;
      if (G !== null)
        _e = G.max.x - G.min.x, fe = G.max.y - G.min.y, Me = G.isBox3 ? G.max.z - G.min.z : 1, Ee = G.min.x, Ue = G.min.y, Ne = G.isBox3 ? G.min.z : 0;
      else {
        const at = Math.pow(2, -z);
        _e = Math.floor(it.width * at), fe = Math.floor(it.height * at), M.isDataArrayTexture ? Me = it.depth : M.isData3DTexture ? Me = Math.floor(it.depth * at) : Me = 1, Ee = 0, Ue = 0, Ne = 0;
      }
      B !== null ? (ye = B.x, Ke = B.y, st = B.z) : (ye = 0, Ke = 0, st = 0);
      const Je = oe.convert(U.format), Mt = oe.convert(U.type);
      let ge;
      U.isData3DTexture ? (W.setTexture3D(U, 0), ge = L.TEXTURE_3D) : U.isDataArrayTexture || U.isCompressedArrayTexture ? (W.setTexture2DArray(U, 0), ge = L.TEXTURE_2D_ARRAY) : (W.setTexture2D(U, 0), ge = L.TEXTURE_2D), d.activeTexture(L.TEXTURE0), d.pixelStorei(L.UNPACK_FLIP_Y_WEBGL, U.flipY), d.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL, U.premultiplyAlpha), d.pixelStorei(L.UNPACK_ALIGNMENT, U.unpackAlignment);
      const wt = d.getParameter(L.UNPACK_ROW_LENGTH), Ve = d.getParameter(L.UNPACK_IMAGE_HEIGHT), Dt = d.getParameter(L.UNPACK_SKIP_PIXELS), qt = d.getParameter(L.UNPACK_SKIP_ROWS), vn = d.getParameter(L.UNPACK_SKIP_IMAGES);
      d.pixelStorei(L.UNPACK_ROW_LENGTH, it.width), d.pixelStorei(L.UNPACK_IMAGE_HEIGHT, it.height), d.pixelStorei(L.UNPACK_SKIP_PIXELS, Ee), d.pixelStorei(L.UNPACK_SKIP_ROWS, Ue), d.pixelStorei(L.UNPACK_SKIP_IMAGES, Ne);
      const Wn = M.isDataArrayTexture || M.isData3DTexture, $e = U.isDataArrayTexture || U.isData3DTexture;
      if (M.isDepthTexture) {
        const at = V.get(M), Mn = V.get(U), je = V.get(at.__renderTarget), Sn = V.get(Mn.__renderTarget);
        d.bindFramebuffer(L.READ_FRAMEBUFFER, je.__webglFramebuffer), d.bindFramebuffer(L.DRAW_FRAMEBUFFER, Sn.__webglFramebuffer);
        for (let Xn = 0; Xn < Me; Xn++)
          Wn && (L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, V.get(M).__webglTexture, z, Ne + Xn), L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, V.get(U).__webglTexture, de, st + Xn)), L.blitFramebuffer(Ee, Ue, _e, fe, ye, Ke, _e, fe, L.DEPTH_BUFFER_BIT, L.NEAREST);
        d.bindFramebuffer(L.READ_FRAMEBUFFER, null), d.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
      } else if (z !== 0 || M.isRenderTargetTexture || V.has(M)) {
        const at = V.get(M), Mn = V.get(U);
        d.bindFramebuffer(L.READ_FRAMEBUFFER, Y), d.bindFramebuffer(L.DRAW_FRAMEBUFFER, O);
        for (let je = 0; je < Me; je++)
          Wn ? L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, at.__webglTexture, z, Ne + je) : L.framebufferTexture2D(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, at.__webglTexture, z), $e ? L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, Mn.__webglTexture, de, st + je) : L.framebufferTexture2D(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, Mn.__webglTexture, de), z !== 0 ? L.blitFramebuffer(Ee, Ue, _e, fe, ye, Ke, _e, fe, L.COLOR_BUFFER_BIT, L.NEAREST) : $e ? L.copyTexSubImage3D(ge, de, ye, Ke, st + je, Ee, Ue, _e, fe) : L.copyTexSubImage2D(ge, de, ye, Ke, Ee, Ue, _e, fe);
        d.bindFramebuffer(L.READ_FRAMEBUFFER, null), d.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
      } else
        $e ? M.isDataTexture || M.isData3DTexture ? L.texSubImage3D(ge, de, ye, Ke, st, _e, fe, Me, Je, Mt, it.data) : U.isCompressedArrayTexture ? L.compressedTexSubImage3D(ge, de, ye, Ke, st, _e, fe, Me, Je, it.data) : L.texSubImage3D(ge, de, ye, Ke, st, _e, fe, Me, Je, Mt, it) : M.isDataTexture ? L.texSubImage2D(L.TEXTURE_2D, de, ye, Ke, _e, fe, Je, Mt, it.data) : M.isCompressedTexture ? L.compressedTexSubImage2D(L.TEXTURE_2D, de, ye, Ke, it.width, it.height, Je, it.data) : L.texSubImage2D(L.TEXTURE_2D, de, ye, Ke, _e, fe, Je, Mt, it);
      d.pixelStorei(L.UNPACK_ROW_LENGTH, wt), d.pixelStorei(L.UNPACK_IMAGE_HEIGHT, Ve), d.pixelStorei(L.UNPACK_SKIP_PIXELS, Dt), d.pixelStorei(L.UNPACK_SKIP_ROWS, qt), d.pixelStorei(L.UNPACK_SKIP_IMAGES, vn), de === 0 && U.generateMipmaps && L.generateMipmap(ge), d.unbindTexture();
    }, this.initRenderTarget = function(M) {
      V.get(M).__webglFramebuffer === void 0 && W.setupRenderTarget(M);
    }, this.initTexture = function(M) {
      M.isCubeTexture ? W.setTextureCube(M, 0) : M.isData3DTexture ? W.setTexture3D(M, 0) : M.isDataArrayTexture || M.isCompressedArrayTexture ? W.setTexture2DArray(M, 0) : W.setTexture2D(M, 0), d.unbindTexture();
    }, this.resetState = function() {
      k = 0, H = 0, $ = null, d.reset(), pe.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return $t;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const t = this.getContext();
    t.drawingBufferColorSpace = Be._getDrawingBufferColorSpace(e), t.unpackColorSpace = Be._getUnpackColorSpace();
  }
}
class qp extends sn {
  constructor(e, t) {
    super(), this.width = e, this.height = t, this.arcLengthDivisions = 1600;
  }
  getPoint(e, t = new D()) {
    const n = pl(e, this.width, this.height);
    return t.set(n.x - this.width / 2, this.height / 2 - n.y, Math.sin(e * Math.PI) * 9);
  }
}
const Yp = `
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
`, Kp = `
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
function tm(i, { onReady: e } = {}) {
  let t;
  try {
    t = new Xp({ alpha: !0, antialias: !0, powerPreference: "low-power" });
  } catch {
    return i.dataset.renderer = "unavailable", { setProgress() {
    }, resize() {
    }, dispose() {
    } };
  }
  t.setClearColor(0, 0), t.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)), t.outputColorSpace = Lt, t.domElement.setAttribute("aria-hidden", "true"), t.domElement.style.cssText = "display:block;width:100%;height:100%;pointer-events:none", i.appendChild(t.domElement);
  const n = new uc(), r = new aa(-1, 1, 1, -1, 0.1, 2e3);
  r.position.z = 1e3;
  const s = window.matchMedia("(prefers-reduced-motion: reduce)"), a = [];
  let o = 0, c = 0, l = 0, u = 0, m = !1, h = !1, p = !1, v = 0, E = 0, g = 0, f = !0;
  const R = () => {
    for (const F of a)
      n.remove(F), F.geometry.dispose(), F.material.dispose();
    a.length = 0;
  }, b = () => {
    if (h || !i.isConnected) return;
    const F = Math.max(1, i.clientWidth), q = Math.max(1, i.clientHeight);
    if (F === o && q === c) return;
    o = F, c = q, t.setSize(o, c, !1), r.left = -o / 2, r.right = o / 2, r.top = c / 2, r.bottom = -c / 2, r.updateProjectionMatrix(), R();
    const Y = new qp(o, c), O = o < 992 ? 3.15 : Math.min(6.4, Math.max(4.4, o * 325e-5));
    for (const [k, H] of [[2, 3.8], [1, 0.39], [0, 1]]) {
      const $ = new sa(Y, 640, O * H, k === 2 ? 12 : 16, !1), j = $.getAttribute("uv");
      for (let me = 0; me < j.count; me++) j.setX(me, Y.getUtoTmapping(j.getX(me)));
      const le = new kt({ vertexShader: Yp.replace("RADIUS", (O * H).toFixed(6)), fragmentShader: Kp, transparent: !0, depthWrite: !1, side: mn, blending: k === 2 ? ns : zn, uniforms: { uTime: { value: g }, uProgress: { value: l }, uPointer: { value: u }, uMotion: { value: s.matches ? 0 : 1 }, uLayer: { value: k } } }), ce = new nn($, le);
      ce.renderOrder = 3 - k, a.push(ce), n.add(ce);
    }
    f = !0, A();
  }, S = (F) => {
    if (v = 0, h || p || !m || document.hidden) return;
    const q = F - E;
    if (q >= 24 || f) {
      g += Math.min(q || 24, 50) / 1e3, E = F;
      for (const Y of a) {
        const O = Y.material.uniforms;
        O.uTime.value = s.matches ? 0 : g, O.uProgress.value = l, O.uPointer.value = u, O.uMotion.value = s.matches ? 0 : 1;
      }
      t.render(n, r), f = !1;
    }
    s.matches || A();
  };
  function A() {
    !v && !h && !p && m && !document.hidden && (v = requestAnimationFrame(S));
  }
  const T = () => {
    document.hidden ? (cancelAnimationFrame(v), v = 0) : (f = !0, A());
  }, w = () => {
    f = !0, A();
  }, _ = (F) => {
    F.preventDefault(), p = !0, cancelAnimationFrame(v), v = 0;
  }, y = () => {
    p = !1, f = !0, A();
  }, I = new IntersectionObserver(([F]) => {
    m = F.isIntersecting, m ? (f = !0, A()) : (cancelAnimationFrame(v), v = 0);
  }, { rootMargin: "160px" });
  I.observe(i);
  const P = new ResizeObserver(b);
  return P.observe(i), document.addEventListener("visibilitychange", T), s.addEventListener("change", w), t.domElement.addEventListener("webglcontextlost", _), t.domElement.addEventListener("webglcontextrestored", y), b(), i.dataset.renderer = "webgl", e == null || e(), { setProgress(F, q = 0.5, Y = 0.5) {
    const O = ga(F), k = ga(Math.hypot(q - 0.5, Y - 0.5) * 1.4);
    Math.abs(l - O) < 3e-5 && Math.abs(u - k) < 1e-3 || (l = O, u = k, f = !0, A());
  }, resize: b, dispose() {
    h = !0, cancelAnimationFrame(v), I.disconnect(), P.disconnect(), document.removeEventListener("visibilitychange", T), s.removeEventListener("change", w), t.domElement.removeEventListener("webglcontextlost", _), t.domElement.removeEventListener("webglcontextrestored", y), R(), t.dispose(), t.forceContextLoss(), t.domElement.remove();
  } };
}
export {
  tm as createCareerTimelineTube
};

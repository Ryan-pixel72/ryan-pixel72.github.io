import { r as et, j as dn, s as Ul, c as Ho } from "./ProjectGallery-BzYpFF7g.js";
import { a as Gc, o as Vc, m as kc } from "/runtime/chunks/layout-bxqS8zEp.js";
import { t as In } from "/runtime/chunks/lenis-6J_bP97L.js";
import { r as Hc } from "/runtime/chunks/scroll-aLXrmE61.js";
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Wo = "185", Wc = 0, fa = 1, qc = 2, Nr = 1, Xc = 2, Ki = 3, Fn = 0, qt = 1, Ln = 2, Un = 0, li = 1, Xs = 2, da = 3, ha = 4, Yc = 5, ri = 100, Kc = 101, $c = 102, Zc = 103, Jc = 104, Qc = 200, jc = 201, eu = 202, tu = 203, Ys = 204, Ks = 205, nu = 206, iu = 207, ru = 208, su = 209, ou = 210, au = 211, lu = 212, cu = 213, uu = 214, $s = 0, Zs = 1, Js = 2, Ii = 3, Qs = 4, js = 5, eo = 6, to = 7, Nl = 0, fu = 1, du = 2, Sn = 0, Fl = 1, Ol = 2, Bl = 3, zl = 4, Gl = 5, Vl = 6, kl = 7, Hl = 300, ci = 301, Ui = 302, ts = 303, ns = 304, Zr = 306, no = 1e3, Dn = 1001, io = 1002, Ut = 1003, hu = 1004, sr = 1005, Gt = 1006, is = 1007, oi = 1008, en = 1009, Wl = 1010, ql = 1011, Qi = 1012, qo = 1013, En = 1014, _n = 1015, On = 1016, Xo = 1017, Yo = 1018, ji = 1020, Xl = 35902, Yl = 35899, Kl = 1021, $l = 1022, fn = 1023, Bn = 1026, ai = 1027, Zl = 1028, Ko = 1029, ui = 1030, $o = 1031, Zo = 1033, Fr = 33776, Or = 33777, Br = 33778, zr = 33779, ro = 35840, so = 35841, oo = 35842, ao = 35843, lo = 36196, co = 37492, uo = 37496, fo = 37488, ho = 37489, Vr = 37490, po = 37491, mo = 37808, go = 37809, vo = 37810, _o = 37811, xo = 37812, So = 37813, Mo = 37814, yo = 37815, Eo = 37816, bo = 37817, To = 37818, Ao = 37819, wo = 37820, Ro = 37821, Co = 36492, Po = 36494, Lo = 36495, Do = 36283, Io = 36284, kr = 36285, Uo = 36286, pu = 3200, pa = 0, mu = 1, Zn = "", Zt = "srgb", Hr = "srgb-linear", Wr = "linear", mt = "srgb", mi = 7680, ma = 519, gu = 512, vu = 513, _u = 514, Jo = 515, xu = 516, Su = 517, Qo = 518, Mu = 519, ga = 35044, va = "300 es", xn = 2e3, qr = 2001;
function yu(i) {
  for (let e = i.length - 1; e >= 0; --e)
    if (i[e] >= 65535) return !0;
  return !1;
}
function Xr(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function Eu() {
  const i = Xr("canvas");
  return i.style.display = "block", i;
}
const _a = {};
function xa(...i) {
  const e = "THREE." + i.shift();
  console.log(e, ...i);
}
function Jl(i) {
  const e = i[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    const t = i[1];
    t && t.isStackTrace ? i[0] += " " + t.getLocation() : i[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return i;
}
function Ve(...i) {
  i = Jl(i);
  const e = "THREE." + i.shift();
  {
    const t = i[0];
    t && t.isStackTrace ? console.warn(t.getError(e)) : console.warn(e, ...i);
  }
}
function at(...i) {
  i = Jl(i);
  const e = "THREE." + i.shift();
  {
    const t = i[0];
    t && t.isStackTrace ? console.error(t.getError(e)) : console.error(e, ...i);
  }
}
function Li(...i) {
  const e = i.join(" ");
  e in _a || (_a[e] = !0, Ve(...i));
}
function bu(i, e, t) {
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
const Tu = {
  [$s]: Zs,
  [Js]: eo,
  [Qs]: to,
  [Ii]: js,
  [Zs]: $s,
  [eo]: Js,
  [to]: Qs,
  [js]: Ii
};
class di {
  /**
   * Adds the given event listener to the given event type.
   *
   * @param {string} type - The type of event to listen to.
   * @param {Function} listener - The function that gets called when the event is fired.
   */
  addEventListener(e, t) {
    this._listeners === void 0 && (this._listeners = {});
    const n = this._listeners;
    n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
  }
  /**
   * Returns `true` if the given event listener has been added to the given event type.
   *
   * @param {string} type - The type of event.
   * @param {Function} listener - The listener to check.
   * @return {boolean} Whether the given event listener has been added to the given event type.
   */
  hasEventListener(e, t) {
    const n = this._listeners;
    return n === void 0 ? !1 : n[e] !== void 0 && n[e].indexOf(t) !== -1;
  }
  /**
   * Removes the given event listener from the given event type.
   *
   * @param {string} type - The type of event.
   * @param {Function} listener - The listener to remove.
   */
  removeEventListener(e, t) {
    const n = this._listeners;
    if (n === void 0) return;
    const r = n[e];
    if (r !== void 0) {
      const s = r.indexOf(t);
      s !== -1 && r.splice(s, 1);
    }
  }
  /**
   * Dispatches an event object.
   *
   * @param {Object} event - The event that gets fired.
   */
  dispatchEvent(e) {
    const t = this._listeners;
    if (t === void 0) return;
    const n = t[e.type];
    if (n !== void 0) {
      e.target = this;
      const r = n.slice(0);
      for (let s = 0, o = r.length; s < o; s++)
        r[s].call(this, e);
      e.target = null;
    }
  }
}
const Bt = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], rs = Math.PI / 180, No = 180 / Math.PI;
function er() {
  const i = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Bt[i & 255] + Bt[i >> 8 & 255] + Bt[i >> 16 & 255] + Bt[i >> 24 & 255] + "-" + Bt[e & 255] + Bt[e >> 8 & 255] + "-" + Bt[e >> 16 & 15 | 64] + Bt[e >> 24 & 255] + "-" + Bt[t & 63 | 128] + Bt[t >> 8 & 255] + "-" + Bt[t >> 16 & 255] + Bt[t >> 24 & 255] + Bt[n & 255] + Bt[n >> 8 & 255] + Bt[n >> 16 & 255] + Bt[n >> 24 & 255]).toLowerCase();
}
function nt(i, e, t) {
  return Math.max(e, Math.min(t, i));
}
function Au(i, e) {
  return (i % e + e) % e;
}
function ss(i, e, t) {
  return (1 - t) * i + t * e;
}
function Gi(i, e) {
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
function Ht(i, e) {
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
const ia = class ia {
  /**
   * Constructs a new 2D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   */
  constructor(e = 0, t = 0) {
    this.x = e, this.y = t;
  }
  /**
   * Alias for {@link Vector2#x}.
   *
   * @type {number}
   */
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  /**
   * Alias for {@link Vector2#y}.
   *
   * @type {number}
   */
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @return {Vector2} A reference to this vector.
   */
  set(e, t) {
    return this.x = e, this.y = t, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector2} A reference to this vector.
   */
  setScalar(e) {
    return this.x = e, this.y = e, this;
  }
  /**
   * Sets the vector's x component to the given value
   *
   * @param {number} x - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setX(e) {
    return this.x = e, this;
  }
  /**
   * Sets the vector's y component to the given value
   *
   * @param {number} y - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setY(e) {
    return this.y = e, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y.
   * @param {number} value - The value to set.
   * @return {Vector2} A reference to this vector.
   */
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
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y.
   * @return {number} A vector component value.
   */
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
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector2} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector2} v - The vector to copy.
   * @return {Vector2} A reference to this vector.
   */
  copy(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector2} v - The vector to add.
   * @return {Vector2} A reference to this vector.
   */
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector2} A reference to this vector.
   */
  addScalar(e) {
    return this.x += e, this.y += e, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector2} a - The first vector.
   * @param {Vector2} b - The second vector.
   * @return {Vector2} A reference to this vector.
   */
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector2} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector2} A reference to this vector.
   */
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector2} v - The vector to subtract.
   * @return {Vector2} A reference to this vector.
   */
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector2} A reference to this vector.
   */
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector2} a - The first vector.
   * @param {Vector2} b - The second vector.
   * @return {Vector2} A reference to this vector.
   */
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector2} v - The vector to multiply.
   * @return {Vector2} A reference to this vector.
   */
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector2} A reference to this vector.
   */
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this;
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector2} v - The vector to divide.
   * @return {Vector2} A reference to this vector.
   */
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector2} A reference to this vector.
   */
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  /**
   * Multiplies this vector (with an implicit 1 as the 3rd component) by
   * the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to apply.
   * @return {Vector2} A reference to this vector.
   */
  applyMatrix3(e) {
    const t = this.x, n = this.y, r = e.elements;
    return this.x = r[0] * t + r[3] * n + r[6], this.y = r[1] * t + r[4] * n + r[7], this;
  }
  /**
   * If this vector's x or y value is greater than the given vector's x or y
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector2} v - The vector.
   * @return {Vector2} A reference to this vector.
   */
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  /**
   * If this vector's x or y value is less than the given vector's x or y
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector2} v - The vector.
   * @return {Vector2} A reference to this vector.
   */
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  /**
   * If this vector's x or y value is greater than the max vector's x or y
   * value, it is replaced by the corresponding value.
   * If this vector's x or y value is less than the min vector's x or y value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector2} min - The minimum x and y values.
   * @param {Vector2} max - The maximum x and y values in the desired range.
   * @return {Vector2} A reference to this vector.
   */
  clamp(e, t) {
    return this.x = nt(this.x, e.x, t.x), this.y = nt(this.y, e.y, t.y), this;
  }
  /**
   * If this vector's x or y values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x or y values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector2} A reference to this vector.
   */
  clampScalar(e, t) {
    return this.x = nt(this.x, e, t), this.y = nt(this.y, e, t), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector2} A reference to this vector.
   */
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(nt(n, e, t));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector2} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x and y = -y.
   *
   * @return {Vector2} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector2} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  /**
   * Calculates the cross product of the given vector with this instance.
   *
   * @param {Vector2} v - The vector to compute the cross product with.
   * @return {number} The result of the cross product.
   */
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0) to (x, y). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0) to (x, y).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector2} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Computes the angle in radians of this vector with respect to the positive x-axis.
   *
   * @return {number} The angle in radians.
   */
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  /**
   * Returns the angle between the given vector and this instance in radians.
   *
   * @param {Vector2} v - The vector to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const n = this.dot(e) / t;
    return Math.acos(nt(n, -1, 1));
  }
  /**
   * Computes the distance from the given vector to this instance.
   *
   * @param {Vector2} v - The vector to compute the distance to.
   * @return {number} The distance.
   */
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  /**
   * Computes the squared distance from the given vector to this instance.
   * If you are just comparing the distance with another distance, you should compare
   * the distance squared instead as it is slightly more efficient to calculate.
   *
   * @param {Vector2} v - The vector to compute the squared distance to.
   * @return {number} The squared distance.
   */
  distanceToSquared(e) {
    const t = this.x - e.x, n = this.y - e.y;
    return t * t + n * n;
  }
  /**
   * Computes the Manhattan distance from the given vector to this instance.
   *
   * @param {Vector2} v - The vector to compute the Manhattan distance to.
   * @return {number} The Manhattan distance.
   */
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector2} A reference to this vector.
   */
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector2} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector2} A reference to this vector.
   */
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector2} v1 - The first vector.
   * @param {Vector2} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector2} A reference to this vector.
   */
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector2} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]` and y
   * value to be `array[ offset + 1 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector2} A reference to this vector.
   */
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector2} A reference to this vector.
   */
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this;
  }
  /**
   * Rotates this vector around the given center by the given angle.
   *
   * @param {Vector2} center - The point around which to rotate.
   * @param {number} angle - The angle to rotate, in radians.
   * @return {Vector2} A reference to this vector.
   */
  rotateAround(e, t) {
    const n = Math.cos(t), r = Math.sin(t), s = this.x - e.x, o = this.y - e.y;
    return this.x = s * n - o * r + e.x, this.y = s * r + o * n + e.y, this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector2} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
};
ia.prototype.isVector2 = !0;
let Ue = ia;
class Oi {
  /**
   * Constructs a new quaternion.
   *
   * @param {number} [x=0] - The x value of this quaternion.
   * @param {number} [y=0] - The y value of this quaternion.
   * @param {number} [z=0] - The z value of this quaternion.
   * @param {number} [w=1] - The w value of this quaternion.
   */
  constructor(e = 0, t = 0, n = 0, r = 1) {
    this.isQuaternion = !0, this._x = e, this._y = t, this._z = n, this._w = r;
  }
  /**
   * Interpolates between two quaternions via SLERP. This implementation assumes the
   * quaternion data are managed in flat arrays.
   *
   * @param {Array<number>} dst - The destination array.
   * @param {number} dstOffset - An offset into the destination array.
   * @param {Array<number>} src0 - The source array of the first quaternion.
   * @param {number} srcOffset0 - An offset into the first source array.
   * @param {Array<number>} src1 -  The source array of the second quaternion.
   * @param {number} srcOffset1 - An offset into the second source array.
   * @param {number} t - The interpolation factor. A value in the range `[0,1]` will interpolate. A value outside the range `[0,1]` will extrapolate.
   * @see {@link Quaternion#slerp}
   */
  static slerpFlat(e, t, n, r, s, o, a) {
    let c = n[r + 0], l = n[r + 1], d = n[r + 2], f = n[r + 3], u = s[o + 0], m = s[o + 1], _ = s[o + 2], y = s[o + 3];
    if (f !== y || c !== u || l !== m || d !== _) {
      let p = c * u + l * m + d * _ + f * y;
      p < 0 && (u = -u, m = -m, _ = -_, y = -y, p = -p);
      let g = 1 - a;
      if (p < 0.9995) {
        const C = Math.acos(p), w = Math.sin(C);
        g = Math.sin(g * C) / w, a = Math.sin(a * C) / w, c = c * g + u * a, l = l * g + m * a, d = d * g + _ * a, f = f * g + y * a;
      } else {
        c = c * g + u * a, l = l * g + m * a, d = d * g + _ * a, f = f * g + y * a;
        const C = 1 / Math.sqrt(c * c + l * l + d * d + f * f);
        c *= C, l *= C, d *= C, f *= C;
      }
    }
    e[t] = c, e[t + 1] = l, e[t + 2] = d, e[t + 3] = f;
  }
  /**
   * Multiplies two quaternions. This implementation assumes the quaternion data are managed
   * in flat arrays.
   *
   * @param {Array<number>} dst - The destination array.
   * @param {number} dstOffset - An offset into the destination array.
   * @param {Array<number>} src0 - The source array of the first quaternion.
   * @param {number} srcOffset0 - An offset into the first source array.
   * @param {Array<number>} src1 -  The source array of the second quaternion.
   * @param {number} srcOffset1 - An offset into the second source array.
   * @return {Array<number>} The destination array.
   * @see {@link Quaternion#multiplyQuaternions}.
   */
  static multiplyQuaternionsFlat(e, t, n, r, s, o) {
    const a = n[r], c = n[r + 1], l = n[r + 2], d = n[r + 3], f = s[o], u = s[o + 1], m = s[o + 2], _ = s[o + 3];
    return e[t] = a * _ + d * f + c * m - l * u, e[t + 1] = c * _ + d * u + l * f - a * m, e[t + 2] = l * _ + d * m + a * u - c * f, e[t + 3] = d * _ - a * f - c * u - l * m, e;
  }
  /**
   * The x value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  /**
   * The y value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  /**
   * The z value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  /**
   * The w value of this quaternion.
   *
   * @type {number}
   * @default 1
   */
  get w() {
    return this._w;
  }
  set w(e) {
    this._w = e, this._onChangeCallback();
  }
  /**
   * Sets the quaternion components.
   *
   * @param {number} x - The x value of this quaternion.
   * @param {number} y - The y value of this quaternion.
   * @param {number} z - The z value of this quaternion.
   * @param {number} w - The w value of this quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  set(e, t, n, r) {
    return this._x = e, this._y = t, this._z = n, this._w = r, this._onChangeCallback(), this;
  }
  /**
   * Returns a new quaternion with copied values from this instance.
   *
   * @return {Quaternion} A clone of this instance.
   */
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  /**
   * Copies the values of the given quaternion to this instance.
   *
   * @param {Quaternion} quaternion - The quaternion to copy.
   * @return {Quaternion} A reference to this quaternion.
   */
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the rotation specified by the given
   * Euler angles.
   *
   * @param {Euler} euler - The Euler angles.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromEuler(e, t = !0) {
    const n = e._x, r = e._y, s = e._z, o = e._order, a = Math.cos, c = Math.sin, l = a(n / 2), d = a(r / 2), f = a(s / 2), u = c(n / 2), m = c(r / 2), _ = c(s / 2);
    switch (o) {
      case "XYZ":
        this._x = u * d * f + l * m * _, this._y = l * m * f - u * d * _, this._z = l * d * _ + u * m * f, this._w = l * d * f - u * m * _;
        break;
      case "YXZ":
        this._x = u * d * f + l * m * _, this._y = l * m * f - u * d * _, this._z = l * d * _ - u * m * f, this._w = l * d * f + u * m * _;
        break;
      case "ZXY":
        this._x = u * d * f - l * m * _, this._y = l * m * f + u * d * _, this._z = l * d * _ + u * m * f, this._w = l * d * f - u * m * _;
        break;
      case "ZYX":
        this._x = u * d * f - l * m * _, this._y = l * m * f + u * d * _, this._z = l * d * _ - u * m * f, this._w = l * d * f + u * m * _;
        break;
      case "YZX":
        this._x = u * d * f + l * m * _, this._y = l * m * f + u * d * _, this._z = l * d * _ - u * m * f, this._w = l * d * f - u * m * _;
        break;
      case "XZY":
        this._x = u * d * f - l * m * _, this._y = l * m * f - u * d * _, this._z = l * d * _ + u * m * f, this._w = l * d * f + u * m * _;
        break;
      default:
        Ve("Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return t === !0 && this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the given axis and angle.
   *
   * @param {Vector3} axis - The normalized axis.
   * @param {number} angle - The angle in radians.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromAxisAngle(e, t) {
    const n = t / 2, r = Math.sin(n);
    return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the given rotation matrix.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromRotationMatrix(e) {
    const t = e.elements, n = t[0], r = t[4], s = t[8], o = t[1], a = t[5], c = t[9], l = t[2], d = t[6], f = t[10], u = n + a + f;
    if (u > 0) {
      const m = 0.5 / Math.sqrt(u + 1);
      this._w = 0.25 / m, this._x = (d - c) * m, this._y = (s - l) * m, this._z = (o - r) * m;
    } else if (n > a && n > f) {
      const m = 2 * Math.sqrt(1 + n - a - f);
      this._w = (d - c) / m, this._x = 0.25 * m, this._y = (r + o) / m, this._z = (s + l) / m;
    } else if (a > f) {
      const m = 2 * Math.sqrt(1 + a - n - f);
      this._w = (s - l) / m, this._x = (r + o) / m, this._y = 0.25 * m, this._z = (c + d) / m;
    } else {
      const m = 2 * Math.sqrt(1 + f - n - a);
      this._w = (o - r) / m, this._x = (s + l) / m, this._y = (c + d) / m, this._z = 0.25 * m;
    }
    return this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion to the rotation required to rotate the direction vector
   * `vFrom` to the direction vector `vTo`.
   *
   * @param {Vector3} vFrom - The first (normalized) direction vector.
   * @param {Vector3} vTo - The second (normalized) direction vector.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromUnitVectors(e, t) {
    let n = e.dot(t) + 1;
    return n < 1e-8 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
  }
  /**
   * Returns the angle between this quaternion and the given one in radians.
   *
   * @param {Quaternion} q - The quaternion to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(e) {
    return 2 * Math.acos(Math.abs(nt(this.dot(e), -1, 1)));
  }
  /**
   * Rotates this quaternion by a given angular step to the given quaternion.
   * The method ensures that the final quaternion will not overshoot `q`.
   *
   * @param {Quaternion} q - The target quaternion.
   * @param {number} step - The angular step in radians.
   * @return {Quaternion} A reference to this quaternion.
   */
  rotateTowards(e, t) {
    const n = this.angleTo(e);
    if (n === 0) return this;
    const r = Math.min(1, t / n);
    return this.slerp(e, r), this;
  }
  /**
   * Sets this quaternion to the identity quaternion; that is, to the
   * quaternion that represents "no rotation".
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  identity() {
    return this.set(0, 0, 0, 1);
  }
  /**
   * Inverts this quaternion via {@link Quaternion#conjugate}. The
   * quaternion is assumed to have unit length.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  invert() {
    return this.conjugate();
  }
  /**
   * Returns the rotational conjugate of this quaternion. The conjugate of a
   * quaternion represents the same rotation in the opposite direction about
   * the rotational axis.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  /**
   * Calculates the dot product of this quaternion and the given one.
   *
   * @param {Quaternion} v - The quaternion to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  /**
   * Computes the squared Euclidean length (straight-line length) of this quaternion,
   * considered as a 4 dimensional vector. This can be useful if you are comparing the
   * lengths of two quaternions, as this is a slightly more efficient calculation than
   * {@link Quaternion#length}.
   *
   * @return {number} The squared Euclidean length.
   */
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  /**
   * Computes the Euclidean length (straight-line length) of this quaternion,
   * considered as a 4 dimensional vector.
   *
   * @return {number} The Euclidean length.
   */
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  /**
   * Normalizes this quaternion - that is, calculated the quaternion that performs
   * the same rotation as this one, but has a length equal to `1`.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  normalize() {
    let e = this.length();
    return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
  }
  /**
   * Multiplies this quaternion by the given one.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  /**
   * Pre-multiplies this quaternion by the given one.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  /**
   * Multiplies the given quaternions and stores the result in this instance.
   *
   * @param {Quaternion} a - The first quaternion.
   * @param {Quaternion} b - The second quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  multiplyQuaternions(e, t) {
    const n = e._x, r = e._y, s = e._z, o = e._w, a = t._x, c = t._y, l = t._z, d = t._w;
    return this._x = n * d + o * a + r * l - s * c, this._y = r * d + o * c + s * a - n * l, this._z = s * d + o * l + n * c - r * a, this._w = o * d - n * a - r * c - s * l, this._onChangeCallback(), this;
  }
  /**
   * Performs a spherical linear interpolation between this quaternion and the target quaternion.
   *
   * @param {Quaternion} qb - The target quaternion.
   * @param {number} t - The interpolation factor. A value in the range `[0,1]` will interpolate. A value outside the range `[0,1]` will extrapolate.
   * @return {Quaternion} A reference to this quaternion.
   */
  slerp(e, t) {
    let n = e._x, r = e._y, s = e._z, o = e._w, a = this.dot(e);
    a < 0 && (n = -n, r = -r, s = -s, o = -o, a = -a);
    let c = 1 - t;
    if (a < 0.9995) {
      const l = Math.acos(a), d = Math.sin(l);
      c = Math.sin(c * l) / d, t = Math.sin(t * l) / d, this._x = this._x * c + n * t, this._y = this._y * c + r * t, this._z = this._z * c + s * t, this._w = this._w * c + o * t, this._onChangeCallback();
    } else
      this._x = this._x * c + n * t, this._y = this._y * c + r * t, this._z = this._z * c + s * t, this._w = this._w * c + o * t, this.normalize();
    return this;
  }
  /**
   * Performs a spherical linear interpolation between the given quaternions
   * and stores the result in this quaternion.
   *
   * @param {Quaternion} qa - The source quaternion.
   * @param {Quaternion} qb - The target quaternion.
   * @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
   * @return {Quaternion} A reference to this quaternion.
   */
  slerpQuaternions(e, t, n) {
    return this.copy(e).slerp(t, n);
  }
  /**
   * Sets this quaternion to a uniformly random, normalized quaternion.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  random() {
    const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), r = Math.sqrt(1 - n), s = Math.sqrt(n);
    return this.set(
      r * Math.sin(e),
      r * Math.cos(e),
      s * Math.sin(t),
      s * Math.cos(t)
    );
  }
  /**
   * Returns `true` if this quaternion is equal with the given one.
   *
   * @param {Quaternion} quaternion - The quaternion to test for equality.
   * @return {boolean} Whether this quaternion is equal with the given one.
   */
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  /**
   * Sets this quaternion's components from the given array.
   *
   * @param {Array<number>} array - An array holding the quaternion component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Quaternion} A reference to this quaternion.
   */
  fromArray(e, t = 0) {
    return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
  }
  /**
   * Writes the components of this quaternion to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the quaternion components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The quaternion components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
  }
  /**
   * Sets the components of this quaternion from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding quaternion data.
   * @param {number} index - The index into the attribute.
   * @return {Quaternion} A reference to this quaternion.
   */
  fromBufferAttribute(e, t) {
    return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
  }
  /**
   * This methods defines the serialization result of this class. Returns the
   * numerical elements of this quaternion in an array of format `[x, y, z, w]`.
   *
   * @return {Array<number>} The serialized quaternion.
   */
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
const ra = class ra {
  /**
   * Constructs a new 3D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   * @param {number} [z=0] - The z value of this vector.
   */
  constructor(e = 0, t = 0, n = 0) {
    this.x = e, this.y = t, this.z = n;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @param {number} z - The value of the z component.
   * @return {Vector3} A reference to this vector.
   */
  set(e, t, n) {
    return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector3} A reference to this vector.
   */
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this;
  }
  /**
   * Sets the vector's x component to the given value.
   *
   * @param {number} x - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setX(e) {
    return this.x = e, this;
  }
  /**
   * Sets the vector's y component to the given value.
   *
   * @param {number} y - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setY(e) {
    return this.y = e, this;
  }
  /**
   * Sets the vector's z component to the given value.
   *
   * @param {number} z - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setZ(e) {
    return this.z = e, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
   * @param {number} value - The value to set.
   * @return {Vector3} A reference to this vector.
   */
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
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
   * @return {number} A vector component value.
   */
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
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector3} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector3} v - The vector to copy.
   * @return {Vector3} A reference to this vector.
   */
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector3} v - The vector to add.
   * @return {Vector3} A reference to this vector.
   */
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector3} A reference to this vector.
   */
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector3|Vector4} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector3} A reference to this vector.
   */
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector3} v - The vector to subtract.
   * @return {Vector3} A reference to this vector.
   */
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector3} A reference to this vector.
   */
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector3} v - The vector to multiply.
   * @return {Vector3} A reference to this vector.
   */
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector3} A reference to this vector.
   */
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this;
  }
  /**
   * Multiplies the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  multiplyVectors(e, t) {
    return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
  }
  /**
   * Applies the given Euler rotation to this vector.
   *
   * @param {Euler} euler - The Euler angles.
   * @return {Vector3} A reference to this vector.
   */
  applyEuler(e) {
    return this.applyQuaternion(Sa.setFromEuler(e));
  }
  /**
   * Applies a rotation specified by an axis and an angle to this vector.
   *
   * @param {Vector3} axis - A normalized vector representing the rotation axis.
   * @param {number} angle - The angle in radians.
   * @return {Vector3} A reference to this vector.
   */
  applyAxisAngle(e, t) {
    return this.applyQuaternion(Sa.setFromAxisAngle(e, t));
  }
  /**
   * Multiplies this vector with the given 3x3 matrix.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @return {Vector3} A reference to this vector.
   */
  applyMatrix3(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements;
    return this.x = s[0] * t + s[3] * n + s[6] * r, this.y = s[1] * t + s[4] * n + s[7] * r, this.z = s[2] * t + s[5] * n + s[8] * r, this;
  }
  /**
   * Multiplies this vector by the given normal matrix and normalizes
   * the result.
   *
   * @param {Matrix3} m - The normal matrix.
   * @return {Vector3} A reference to this vector.
   */
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  /**
   * Multiplies this vector (with an implicit 1 in the 4th dimension) by m, and
   * divides by perspective.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {Vector3} A reference to this vector.
   */
  applyMatrix4(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements, o = 1 / (s[3] * t + s[7] * n + s[11] * r + s[15]);
    return this.x = (s[0] * t + s[4] * n + s[8] * r + s[12]) * o, this.y = (s[1] * t + s[5] * n + s[9] * r + s[13]) * o, this.z = (s[2] * t + s[6] * n + s[10] * r + s[14]) * o, this;
  }
  /**
   * Applies the given Quaternion to this vector.
   *
   * @param {Quaternion} q - The Quaternion.
   * @return {Vector3} A reference to this vector.
   */
  applyQuaternion(e) {
    const t = this.x, n = this.y, r = this.z, s = e.x, o = e.y, a = e.z, c = e.w, l = 2 * (o * r - a * n), d = 2 * (a * t - s * r), f = 2 * (s * n - o * t);
    return this.x = t + c * l + o * f - a * d, this.y = n + c * d + a * l - s * f, this.z = r + c * f + s * d - o * l, this;
  }
  /**
   * Projects this vector from world space into the camera's normalized
   * device coordinate (NDC) space.
   *
   * @param {Camera} camera - The camera.
   * @return {Vector3} A reference to this vector.
   */
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  /**
   * Unprojects this vector from the camera's normalized device coordinate (NDC)
   * space into world space.
   *
   * @param {Camera} camera - The camera.
   * @return {Vector3} A reference to this vector.
   */
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  /**
   * Transforms the direction of this vector by a matrix (the upper left 3 x 3
   * subset of the given 4x4 matrix and then normalizes the result.
   *
   * @param {Matrix4} m - The matrix.
   * @return {Vector3} A reference to this vector.
   */
  transformDirection(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements;
    return this.x = s[0] * t + s[4] * n + s[8] * r, this.y = s[1] * t + s[5] * n + s[9] * r, this.z = s[2] * t + s[6] * n + s[10] * r, this.normalize();
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector3} v - The vector to divide.
   * @return {Vector3} A reference to this vector.
   */
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector3} A reference to this vector.
   */
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  /**
   * If this vector's x, y or z value is greater than the given vector's x, y or z
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector3} v - The vector.
   * @return {Vector3} A reference to this vector.
   */
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
  }
  /**
   * If this vector's x, y or z value is less than the given vector's x, y or z
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector3} v - The vector.
   * @return {Vector3} A reference to this vector.
   */
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
  }
  /**
   * If this vector's x, y or z value is greater than the max vector's x, y or z
   * value, it is replaced by the corresponding value.
   * If this vector's x, y or z value is less than the min vector's x, y or z value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector3} min - The minimum x, y and z values.
   * @param {Vector3} max - The maximum x, y and z values in the desired range.
   * @return {Vector3} A reference to this vector.
   */
  clamp(e, t) {
    return this.x = nt(this.x, e.x, t.x), this.y = nt(this.y, e.y, t.y), this.z = nt(this.z, e.z, t.z), this;
  }
  /**
   * If this vector's x, y or z values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x, y or z values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector3} A reference to this vector.
   */
  clampScalar(e, t) {
    return this.x = nt(this.x, e, t), this.y = nt(this.y, e, t), this.z = nt(this.z, e, t), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector3} A reference to this vector.
   */
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(nt(n, e, t));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector3} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x, y = -y and z = -z.
   *
   * @return {Vector3} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector3} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0, 0) to (x, y, z). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0, 0) to (x, y, z).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector3} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector3} A reference to this vector.
   */
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector3} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector3} A reference to this vector.
   */
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector3} v1 - The first vector.
   * @param {Vector3} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector3} A reference to this vector.
   */
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
  }
  /**
   * Calculates the cross product of the given vector with this instance.
   *
   * @param {Vector3} v - The vector to compute the cross product with.
   * @return {Vector3} The result of the cross product.
   */
  cross(e) {
    return this.crossVectors(this, e);
  }
  /**
   * Calculates the cross product of the given vectors and stores the result
   * in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  crossVectors(e, t) {
    const n = e.x, r = e.y, s = e.z, o = t.x, a = t.y, c = t.z;
    return this.x = r * c - s * a, this.y = s * o - n * c, this.z = n * a - r * o, this;
  }
  /**
   * Projects this vector onto the given one.
   *
   * @param {Vector3} v - The vector to project to.
   * @return {Vector3} A reference to this vector.
   */
  projectOnVector(e) {
    const t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    const n = e.dot(this) / t;
    return this.copy(e).multiplyScalar(n);
  }
  /**
   * Projects this vector onto a plane by subtracting this
   * vector projected onto the plane's normal from this vector.
   *
   * @param {Vector3} planeNormal - The plane normal.
   * @return {Vector3} A reference to this vector.
   */
  projectOnPlane(e) {
    return os.copy(this).projectOnVector(e), this.sub(os);
  }
  /**
   * Reflects this vector off a plane orthogonal to the given normal vector.
   *
   * @param {Vector3} normal - The (normalized) normal vector.
   * @return {Vector3} A reference to this vector.
   */
  reflect(e) {
    return this.sub(os.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  /**
   * Returns the angle between the given vector and this instance in radians.
   *
   * @param {Vector3} v - The vector to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const n = this.dot(e) / t;
    return Math.acos(nt(n, -1, 1));
  }
  /**
   * Computes the distance from the given vector to this instance.
   *
   * @param {Vector3} v - The vector to compute the distance to.
   * @return {number} The distance.
   */
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  /**
   * Computes the squared distance from the given vector to this instance.
   * If you are just comparing the distance with another distance, you should compare
   * the distance squared instead as it is slightly more efficient to calculate.
   *
   * @param {Vector3} v - The vector to compute the squared distance to.
   * @return {number} The squared distance.
   */
  distanceToSquared(e) {
    const t = this.x - e.x, n = this.y - e.y, r = this.z - e.z;
    return t * t + n * n + r * r;
  }
  /**
   * Computes the Manhattan distance from the given vector to this instance.
   *
   * @param {Vector3} v - The vector to compute the Manhattan distance to.
   * @return {number} The Manhattan distance.
   */
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  /**
   * Sets the vector components from the given spherical coordinates.
   *
   * @param {Spherical} s - The spherical coordinates.
   * @return {Vector3} A reference to this vector.
   */
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  /**
   * Sets the vector components from the given spherical coordinates.
   *
   * @param {number} radius - The radius.
   * @param {number} phi - The phi angle in radians.
   * @param {number} theta - The theta angle in radians.
   * @return {Vector3} A reference to this vector.
   */
  setFromSphericalCoords(e, t, n) {
    const r = Math.sin(t) * e;
    return this.x = r * Math.sin(n), this.y = Math.cos(t) * e, this.z = r * Math.cos(n), this;
  }
  /**
   * Sets the vector components from the given cylindrical coordinates.
   *
   * @param {Cylindrical} c - The cylindrical coordinates.
   * @return {Vector3} A reference to this vector.
   */
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  /**
   * Sets the vector components from the given cylindrical coordinates.
   *
   * @param {number} radius - The radius.
   * @param {number} theta - The theta angle in radians.
   * @param {number} y - The y value.
   * @return {Vector3} A reference to this vector.
   */
  setFromCylindricalCoords(e, t, n) {
    return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
  }
  /**
   * Sets the vector components to the position elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this;
  }
  /**
   * Sets the vector components to the scale elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixScale(e) {
    const t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), r = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = n, this.z = r, this;
  }
  /**
   * Sets the vector components from the specified matrix column.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @param {number} index - The column index.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixColumn(e, t) {
    return this.fromArray(e.elements, t * 4);
  }
  /**
   * Sets the vector components from the specified matrix column.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @param {number} index - The column index.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrix3Column(e, t) {
    return this.fromArray(e.elements, t * 3);
  }
  /**
   * Sets the vector components from the given Euler angles.
   *
   * @param {Euler} e - The Euler angles to set.
   * @return {Vector3} A reference to this vector.
   */
  setFromEuler(e) {
    return this.x = e._x, this.y = e._y, this.z = e._z, this;
  }
  /**
   * Sets the vector components from the RGB components of the
   * given color.
   *
   * @param {Color} c - The color to set.
   * @return {Vector3} A reference to this vector.
   */
  setFromColor(e) {
    return this.x = e.r, this.y = e.g, this.z = e.b, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector3} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`
   * and z value to be `array[ offset + 2 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector3} A reference to this vector.
   */
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector3} A reference to this vector.
   */
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector3} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  /**
   * Sets this vector to a uniformly random point on a unit sphere.
   *
   * @return {Vector3} A reference to this vector.
   */
  randomDirection() {
    const e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, n = Math.sqrt(1 - t * t);
    return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
};
ra.prototype.isVector3 = !0;
let G = ra;
const os = /* @__PURE__ */ new G(), Sa = /* @__PURE__ */ new Oi(), sa = class sa {
  /**
   * Constructs a new 3x3 matrix. The arguments are supposed to be
   * in row-major order. If no arguments are provided, the constructor
   * initializes the matrix as an identity matrix.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   */
  constructor(e, t, n, r, s, o, a, c, l) {
    this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], e !== void 0 && this.set(e, t, n, r, s, o, a, c, l);
  }
  /**
   * Sets the elements of the matrix.The arguments are supposed to be
   * in row-major order.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @return {Matrix3} A reference to this matrix.
   */
  set(e, t, n, r, s, o, a, c, l) {
    const d = this.elements;
    return d[0] = e, d[1] = r, d[2] = a, d[3] = t, d[4] = s, d[5] = c, d[6] = n, d[7] = o, d[8] = l, this;
  }
  /**
   * Sets this matrix to the 3x3 identity matrix.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Copies the values of the given matrix to this instance.
   *
   * @param {Matrix3} m - The matrix to copy.
   * @return {Matrix3} A reference to this matrix.
   */
  copy(e) {
    const t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
  }
  /**
   * Extracts the basis of this matrix into the three axis vectors provided.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix3} A reference to this matrix.
   */
  extractBasis(e, t, n) {
    return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  /**
   * Set this matrix to the upper 3x3 matrix of the given 4x4 matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  setFromMatrix4(e) {
    const t = e.elements;
    return this.set(
      t[0],
      t[4],
      t[8],
      t[1],
      t[5],
      t[9],
      t[2],
      t[6],
      t[10]
    ), this;
  }
  /**
   * Post-multiplies this matrix by the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to multiply with.
   * @return {Matrix3} A reference to this matrix.
   */
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  /**
   * Pre-multiplies this matrix by the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to multiply with.
   * @return {Matrix3} A reference to this matrix.
   */
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  /**
   * Multiples the given 3x3 matrices and stores the result
   * in this matrix.
   *
   * @param {Matrix3} a - The first matrix.
   * @param {Matrix3} b - The second matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  multiplyMatrices(e, t) {
    const n = e.elements, r = t.elements, s = this.elements, o = n[0], a = n[3], c = n[6], l = n[1], d = n[4], f = n[7], u = n[2], m = n[5], _ = n[8], y = r[0], p = r[3], g = r[6], C = r[1], w = r[4], S = r[7], M = r[2], E = r[5], R = r[8];
    return s[0] = o * y + a * C + c * M, s[3] = o * p + a * w + c * E, s[6] = o * g + a * S + c * R, s[1] = l * y + d * C + f * M, s[4] = l * p + d * w + f * E, s[7] = l * g + d * S + f * R, s[2] = u * y + m * C + _ * M, s[5] = u * p + m * w + _ * E, s[8] = u * g + m * S + _ * R, this;
  }
  /**
   * Multiplies every component of the matrix by the given scalar.
   *
   * @param {number} s - The scalar.
   * @return {Matrix3} A reference to this matrix.
   */
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  /**
   * Computes and returns the determinant of this matrix.
   *
   * @return {number} The determinant.
   */
  determinant() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], o = e[4], a = e[5], c = e[6], l = e[7], d = e[8];
    return t * o * d - t * a * l - n * s * d + n * a * c + r * s * l - r * o * c;
  }
  /**
   * Inverts this matrix, using the [analytic method](https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution).
   * You can not invert with a determinant of zero. If you attempt this, the method produces
   * a zero matrix instead.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  invert() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], o = e[4], a = e[5], c = e[6], l = e[7], d = e[8], f = d * o - a * l, u = a * c - d * s, m = l * s - o * c, _ = t * f + n * u + r * m;
    if (_ === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const y = 1 / _;
    return e[0] = f * y, e[1] = (r * l - d * n) * y, e[2] = (a * n - r * o) * y, e[3] = u * y, e[4] = (d * t - r * c) * y, e[5] = (r * s - a * t) * y, e[6] = m * y, e[7] = (n * c - l * t) * y, e[8] = (o * t - n * s) * y, this;
  }
  /**
   * Transposes this matrix in place.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  transpose() {
    let e;
    const t = this.elements;
    return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
  }
  /**
   * Computes the normal matrix which is the inverse transpose of the upper
   * left 3x3 portion of the given 4x4 matrix.
   *
   * @param {Matrix4} matrix4 - The 4x4 matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  /**
   * Transposes this matrix into the supplied array, and returns itself unchanged.
   *
   * @param {Array<number>} r - An array to store the transposed matrix elements.
   * @return {Matrix3} A reference to this matrix.
   */
  transposeIntoArray(e) {
    const t = this.elements;
    return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
  }
  /**
   * Sets the UV transform matrix from offset, repeat, rotation, and center.
   *
   * @param {number} tx - Offset x.
   * @param {number} ty - Offset y.
   * @param {number} sx - Repeat x.
   * @param {number} sy - Repeat y.
   * @param {number} rotation - Rotation, in radians. Positive values rotate counterclockwise.
   * @param {number} cx - Center x of rotation.
   * @param {number} cy - Center y of rotation
   * @return {Matrix3} A reference to this matrix.
   */
  setUvTransform(e, t, n, r, s, o, a) {
    const c = Math.cos(s), l = Math.sin(s);
    return this.set(
      n * c,
      n * l,
      -n * (c * o + l * a) + o + e,
      -r * l,
      r * c,
      -r * (-l * o + c * a) + a + t,
      0,
      0,
      1
    ), this;
  }
  /**
   * Scales this matrix with the given scalar values.
   *
   * @deprecated
   * @param {number} sx - The amount to scale in the X axis.
   * @param {number} sy - The amount to scale in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  scale(e, t) {
    return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(as.makeScale(e, t)), this;
  }
  /**
   * Rotates this matrix by the given angle.
   *
   * @deprecated
   * @param {number} theta - The rotation in radians.
   * @return {Matrix3} A reference to this matrix.
   */
  rotate(e) {
    return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(as.makeRotation(-e)), this;
  }
  /**
   * Translates this matrix by the given scalar values.
   *
   * @deprecated
   * @param {number} tx - The amount to translate in the X axis.
   * @param {number} ty - The amount to translate in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  translate(e, t) {
    return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(as.makeTranslation(e, t)), this;
  }
  // for 2D Transforms
  /**
   * Sets this matrix as a 2D translation transform.
   *
   * @param {number|Vector2} x - The amount to translate in the X axis or alternatively a translation vector.
   * @param {number} y - The amount to translate in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  makeTranslation(e, t) {
    return e.isVector2 ? this.set(
      1,
      0,
      e.x,
      0,
      1,
      e.y,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      e,
      0,
      1,
      t,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a 2D rotational transformation.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix3} A reference to this matrix.
   */
  makeRotation(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(
      t,
      -n,
      0,
      n,
      t,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a 2D scale transform.
   *
   * @param {number} x - The amount to scale in the X axis.
   * @param {number} y - The amount to scale in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  makeScale(e, t) {
    return this.set(
      e,
      0,
      0,
      0,
      t,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Returns `true` if this matrix is equal with the given one.
   *
   * @param {Matrix3} matrix - The matrix to test for equality.
   * @return {boolean} Whether this matrix is equal with the given one.
   */
  equals(e) {
    const t = this.elements, n = e.elements;
    for (let r = 0; r < 9; r++)
      if (t[r] !== n[r]) return !1;
    return !0;
  }
  /**
   * Sets the elements of the matrix from the given array.
   *
   * @param {Array<number>} array - The matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Matrix3} A reference to this matrix.
   */
  fromArray(e, t = 0) {
    for (let n = 0; n < 9; n++)
      this.elements[n] = e[n + t];
    return this;
  }
  /**
   * Writes the elements of this matrix to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The matrix elements in column-major order.
   */
  toArray(e = [], t = 0) {
    const n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
  }
  /**
   * Returns a matrix with copied values from this instance.
   *
   * @return {Matrix3} A clone of this instance.
   */
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
};
sa.prototype.isMatrix3 = !0;
let Xe = sa;
const as = /* @__PURE__ */ new Xe(), Ma = /* @__PURE__ */ new Xe().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), ya = /* @__PURE__ */ new Xe().set(
  3.2409699,
  -1.5373832,
  -0.4986108,
  -0.9692436,
  1.8759675,
  0.0415551,
  0.0556301,
  -0.203977,
  1.0569715
);
function wu() {
  const i = {
    enabled: !0,
    workingColorSpace: Hr,
    /**
     * Implementations of supported color spaces.
     *
     * Required:
     *	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
     *	- whitePoint: reference white [ x y ]
     *	- transfer: transfer function (pre-defined)
     *	- toXYZ: Matrix3 RGB to XYZ transform
     *	- fromXYZ: Matrix3 XYZ to RGB transform
     *	- luminanceCoefficients: RGB luminance coefficients
     *
     * Optional:
     *  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace, toneMappingMode: 'extended' | 'standard' }
     *  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
     *
     * Reference:
     * - https://www.russellcottrell.com/photo/matrixCalculator.htm
     */
    spaces: {},
    convert: function(r, s, o) {
      return this.enabled === !1 || s === o || !s || !o || (this.spaces[s].transfer === mt && (r.r = Nn(r.r), r.g = Nn(r.g), r.b = Nn(r.b)), this.spaces[s].primaries !== this.spaces[o].primaries && (r.applyMatrix3(this.spaces[s].toXYZ), r.applyMatrix3(this.spaces[o].fromXYZ)), this.spaces[o].transfer === mt && (r.r = Di(r.r), r.g = Di(r.g), r.b = Di(r.b))), r;
    },
    workingToColorSpace: function(r, s) {
      return this.convert(r, this.workingColorSpace, s);
    },
    colorSpaceToWorking: function(r, s) {
      return this.convert(r, s, this.workingColorSpace);
    },
    getPrimaries: function(r) {
      return this.spaces[r].primaries;
    },
    getTransfer: function(r) {
      return r === Zn ? Wr : this.spaces[r].transfer;
    },
    getToneMappingMode: function(r) {
      return this.spaces[r].outputColorSpaceConfig.toneMappingMode || "standard";
    },
    getLuminanceCoefficients: function(r, s = this.workingColorSpace) {
      return r.fromArray(this.spaces[s].luminanceCoefficients);
    },
    define: function(r) {
      Object.assign(this.spaces, r);
    },
    // Internal APIs
    _getMatrix: function(r, s, o) {
      return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ);
    },
    _getDrawingBufferColorSpace: function(r) {
      return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace;
    },
    _getUnpackColorSpace: function(r = this.workingColorSpace) {
      return this.spaces[r].workingColorSpaceConfig.unpackColorSpace;
    },
    // Deprecated
    fromWorkingColorSpace: function(r, s) {
      return Li("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), i.workingToColorSpace(r, s);
    },
    toWorkingColorSpace: function(r, s) {
      return Li("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), i.colorSpaceToWorking(r, s);
    }
  }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return i.define({
    [Hr]: {
      primaries: e,
      whitePoint: n,
      transfer: Wr,
      toXYZ: Ma,
      fromXYZ: ya,
      luminanceCoefficients: t,
      workingColorSpaceConfig: { unpackColorSpace: Zt },
      outputColorSpaceConfig: { drawingBufferColorSpace: Zt }
    },
    [Zt]: {
      primaries: e,
      whitePoint: n,
      transfer: mt,
      toXYZ: Ma,
      fromXYZ: ya,
      luminanceCoefficients: t,
      outputColorSpaceConfig: { drawingBufferColorSpace: Zt }
    }
  }), i;
}
const st = /* @__PURE__ */ wu();
function Nn(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function Di(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
let gi;
class Ru {
  /**
   * Returns a data URI containing a representation of the given image.
   *
   * @param {(HTMLImageElement|HTMLCanvasElement)} image - The image object.
   * @param {string} [type='image/png'] - Indicates the image format.
   * @return {string} The data URI.
   */
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u")
      return e.src;
    let n;
    if (e instanceof HTMLCanvasElement)
      n = e;
    else {
      gi === void 0 && (gi = Xr("canvas")), gi.width = e.width, gi.height = e.height;
      const r = gi.getContext("2d");
      e instanceof ImageData ? r.putImageData(e, 0, 0) : r.drawImage(e, 0, 0, e.width, e.height), n = gi;
    }
    return n.toDataURL(t);
  }
  /**
   * Converts the given sRGB image data to linear color space.
   *
   * @param {(HTMLImageElement|HTMLCanvasElement|ImageBitmap|Object)} image - The image object.
   * @return {HTMLCanvasElement|Object} The converted image.
   */
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
      const t = Xr("canvas");
      t.width = e.width, t.height = e.height;
      const n = t.getContext("2d");
      n.drawImage(e, 0, 0, e.width, e.height);
      const r = n.getImageData(0, 0, e.width, e.height), s = r.data;
      for (let o = 0; o < s.length; o++)
        s[o] = Nn(s[o] / 255) * 255;
      return n.putImageData(r, 0, 0), t;
    } else if (e.data) {
      const t = e.data.slice(0);
      for (let n = 0; n < t.length; n++)
        t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[n] = Math.floor(Nn(t[n] / 255) * 255) : t[n] = Nn(t[n]);
      return {
        data: t,
        width: e.width,
        height: e.height
      };
    } else
      return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}
let Cu = 0;
class jo {
  /**
   * Constructs a new video texture.
   *
   * @param {any} [data=null] - The data definition of a texture.
   */
  constructor(e = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: Cu++ }), this.uuid = er(), this.data = e, this.dataReady = !0, this.version = 0;
  }
  /**
   * Returns the dimensions of the source into the given target vector.
   *
   * @param {(Vector2|Vector3)} target - The target object the result is written into.
   * @return {(Vector2|Vector3)} The dimensions of the source.
   */
  getSize(e) {
    const t = this.data;
    return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : typeof VideoFrame < "u" && t instanceof VideoFrame ? e.set(t.displayWidth, t.displayHeight, 0) : t !== null ? e.set(t.width, t.height, t.depth || 0) : e.set(0, 0, 0), e;
  }
  /**
   * When the property is set to `true`, the engine allocates the memory
   * for the texture (if necessary) and triggers the actual texture upload
   * to the GPU next time the source is used.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  /**
   * Serializes the source into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized source.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.images[this.uuid] !== void 0)
      return e.images[this.uuid];
    const n = {
      uuid: this.uuid,
      url: ""
    }, r = this.data;
    if (r !== null) {
      let s;
      if (Array.isArray(r)) {
        s = [];
        for (let o = 0, a = r.length; o < a; o++)
          r[o].isDataTexture ? s.push(ls(r[o].image)) : s.push(ls(r[o]));
      } else
        s = ls(r);
      n.url = s;
    }
    return t || (e.images[this.uuid] = n), n;
  }
}
function ls(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? Ru.getDataURL(i) : i.data ? {
    data: Array.from(i.data),
    width: i.width,
    height: i.height,
    type: i.data.constructor.name
  } : (Ve("Texture: Unable to serialize Texture."), {});
}
let Pu = 0;
const cs = /* @__PURE__ */ new G();
class kt extends di {
  /**
   * Constructs a new texture.
   *
   * @param {?Object} [image=Texture.DEFAULT_IMAGE] - The image holding the texture data.
   * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=LinearFilter] - The mag filter value.
   * @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
   * @param {number} [format=RGBAFormat] - The texture format.
   * @param {number} [type=UnsignedByteType] - The texture type.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {string} [colorSpace=NoColorSpace] - The color space.
   */
  constructor(e = kt.DEFAULT_IMAGE, t = kt.DEFAULT_MAPPING, n = Dn, r = Dn, s = Gt, o = oi, a = fn, c = en, l = kt.DEFAULT_ANISOTROPY, d = Zn) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Pu++ }), this.uuid = er(), this.name = "", this.source = new jo(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = n, this.wrapT = r, this.magFilter = s, this.minFilter = o, this.anisotropy = l, this.format = a, this.internalFormat = null, this.type = c, this.offset = new Ue(0, 0), this.repeat = new Ue(1, 1), this.center = new Ue(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Xe(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = d, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0, this.normalized = !1;
  }
  /**
   * The width of the texture in pixels.
   */
  get width() {
    return this.source.getSize(cs).x;
  }
  /**
   * The height of the texture in pixels.
   */
  get height() {
    return this.source.getSize(cs).y;
  }
  /**
   * The depth of the texture in pixels.
   */
  get depth() {
    return this.source.getSize(cs).z;
  }
  /**
   * The image object holding the texture data.
   *
   * @type {?Object}
   */
  get image() {
    return this.source.data;
  }
  set image(e) {
    this.source.data = e;
  }
  /**
   * Updates the texture transformation matrix from the properties {@link Texture#offset},
   * {@link Texture#repeat}, {@link Texture#rotation}, and {@link Texture#center}.
   */
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  /**
   * Adds a range of data in the data texture to be updated on the GPU.
   *
   * @param {number} start - Position at which to start update.
   * @param {number} count - The number of components to update.
   */
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  /**
   * Clears the update ranges.
   */
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  /**
   * Returns a new texture with copied values from this instance.
   *
   * @return {Texture} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given texture to this instance.
   *
   * @param {Texture} source - The texture to copy.
   * @return {Texture} A reference to this instance.
   */
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.normalized = e.normalized, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
  }
  /**
   * Sets this texture's properties based on `values`.
   * @param {Object} values - A container with texture parameters.
   */
  setValues(e) {
    for (const t in e) {
      const n = e[t];
      if (n === void 0) {
        Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);
        continue;
      }
      const r = this[t];
      if (r === void 0) {
        Ve(`Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      r && n && r.isVector2 && n.isVector2 || r && n && r.isVector3 && n.isVector3 || r && n && r.isMatrix3 && n.isMatrix3 ? r.copy(n) : this[t] = n;
    }
  }
  /**
   * Serializes the texture into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized texture.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.textures[this.uuid] !== void 0)
      return e.textures[this.uuid];
    const n = {
      metadata: {
        version: 4.7,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(e).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      normalized: this.normalized,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires Texture#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  /**
   * Transforms the given uv vector with the textures uv transformation matrix.
   *
   * @param {Vector2} uv - The uv vector.
   * @return {Vector2} The transformed uv vector.
   */
  transformUv(e) {
    if (this.mapping !== Hl) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1)
      switch (this.wrapS) {
        case no:
          e.x = e.x - Math.floor(e.x);
          break;
        case Dn:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case io:
          Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
          break;
      }
    if (e.y < 0 || e.y > 1)
      switch (this.wrapT) {
        case no:
          e.y = e.y - Math.floor(e.y);
          break;
        case Dn:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case io:
          Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
          break;
      }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  /**
   * Setting this property to `true` indicates the engine the texture
   * must be updated in the next render. This triggers a texture upload
   * to the GPU and ensures correct texture parameter configuration.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(e) {
    e === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  /**
   * Setting this property to `true` indicates the engine the PMREM
   * must be regenerated.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsPMREMUpdate(e) {
    e === !0 && this.pmremVersion++;
  }
}
kt.DEFAULT_IMAGE = null;
kt.DEFAULT_MAPPING = Hl;
kt.DEFAULT_ANISOTROPY = 1;
const oa = class oa {
  /**
   * Constructs a new 4D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   * @param {number} [z=0] - The z value of this vector.
   * @param {number} [w=1] - The w value of this vector.
   */
  constructor(e = 0, t = 0, n = 0, r = 1) {
    this.x = e, this.y = t, this.z = n, this.w = r;
  }
  /**
   * Alias for {@link Vector4#z}.
   *
   * @type {number}
   */
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  /**
   * Alias for {@link Vector4#w}.
   *
   * @type {number}
   */
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @param {number} z - The value of the z component.
   * @param {number} w - The value of the w component.
   * @return {Vector4} A reference to this vector.
   */
  set(e, t, n, r) {
    return this.x = e, this.y = t, this.z = n, this.w = r, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector4} A reference to this vector.
   */
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this.w = e, this;
  }
  /**
   * Sets the vector's x component to the given value
   *
   * @param {number} x - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setX(e) {
    return this.x = e, this;
  }
  /**
   * Sets the vector's y component to the given value
   *
   * @param {number} y - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setY(e) {
    return this.y = e, this;
  }
  /**
   * Sets the vector's z component to the given value
   *
   * @param {number} z - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setZ(e) {
    return this.z = e, this;
  }
  /**
   * Sets the vector's w component to the given value
   *
   * @param {number} w - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setW(e) {
    return this.w = e, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y,
   * `2` equals to z, `3` equals to w.
   * @param {number} value - The value to set.
   * @return {Vector4} A reference to this vector.
   */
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
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y,
   * `2` equals to z, `3` equals to w.
   * @return {number} A vector component value.
   */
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
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector4} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector3|Vector4} v - The vector to copy.
   * @return {Vector4} A reference to this vector.
   */
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector4} v - The vector to add.
   * @return {Vector4} A reference to this vector.
   */
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector4} A reference to this vector.
   */
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this.w += e, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector4} a - The first vector.
   * @param {Vector4} b - The second vector.
   * @return {Vector4} A reference to this vector.
   */
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector4} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector4} A reference to this vector.
   */
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector4} v - The vector to subtract.
   * @return {Vector4} A reference to this vector.
   */
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector4} A reference to this vector.
   */
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector4} a - The first vector.
   * @param {Vector4} b - The second vector.
   * @return {Vector4} A reference to this vector.
   */
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector4} v - The vector to multiply.
   * @return {Vector4} A reference to this vector.
   */
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector4} A reference to this vector.
   */
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
  }
  /**
   * Multiplies this vector with the given 4x4 matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector4} A reference to this vector.
   */
  applyMatrix4(e) {
    const t = this.x, n = this.y, r = this.z, s = this.w, o = e.elements;
    return this.x = o[0] * t + o[4] * n + o[8] * r + o[12] * s, this.y = o[1] * t + o[5] * n + o[9] * r + o[13] * s, this.z = o[2] * t + o[6] * n + o[10] * r + o[14] * s, this.w = o[3] * t + o[7] * n + o[11] * r + o[15] * s, this;
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector4} v - The vector to divide.
   * @return {Vector4} A reference to this vector.
   */
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector4} A reference to this vector.
   */
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  /**
   * Sets the x, y and z components of this
   * vector to the quaternion's axis and w to the angle.
   *
   * @param {Quaternion} q - The Quaternion to set.
   * @return {Vector4} A reference to this vector.
   */
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    const t = Math.sqrt(1 - e.w * e.w);
    return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
  }
  /**
   * Sets the x, y and z components of this
   * vector to the axis of rotation and w to the angle.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper left 3x3 matrix is a pure rotation matrix.
   * @return {Vector4} A reference to this vector.
   */
  setAxisAngleFromRotationMatrix(e) {
    let t, n, r, s;
    const c = e.elements, l = c[0], d = c[4], f = c[8], u = c[1], m = c[5], _ = c[9], y = c[2], p = c[6], g = c[10];
    if (Math.abs(d - u) < 0.01 && Math.abs(f - y) < 0.01 && Math.abs(_ - p) < 0.01) {
      if (Math.abs(d + u) < 0.1 && Math.abs(f + y) < 0.1 && Math.abs(_ + p) < 0.1 && Math.abs(l + m + g - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      t = Math.PI;
      const w = (l + 1) / 2, S = (m + 1) / 2, M = (g + 1) / 2, E = (d + u) / 4, R = (f + y) / 4, v = (_ + p) / 4;
      return w > S && w > M ? w < 0.01 ? (n = 0, r = 0.707106781, s = 0.707106781) : (n = Math.sqrt(w), r = E / n, s = R / n) : S > M ? S < 0.01 ? (n = 0.707106781, r = 0, s = 0.707106781) : (r = Math.sqrt(S), n = E / r, s = v / r) : M < 0.01 ? (n = 0.707106781, r = 0.707106781, s = 0) : (s = Math.sqrt(M), n = R / s, r = v / s), this.set(n, r, s, t), this;
    }
    let C = Math.sqrt((p - _) * (p - _) + (f - y) * (f - y) + (u - d) * (u - d));
    return Math.abs(C) < 1e-3 && (C = 1), this.x = (p - _) / C, this.y = (f - y) / C, this.z = (u - d) / C, this.w = Math.acos((l + m + g - 1) / 2), this;
  }
  /**
   * Sets the vector components to the position elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector4} A reference to this vector.
   */
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
  }
  /**
   * If this vector's x, y, z or w value is greater than the given vector's x, y, z or w
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector4} v - The vector.
   * @return {Vector4} A reference to this vector.
   */
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
  }
  /**
   * If this vector's x, y, z or w value is less than the given vector's x, y, z or w
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector4} v - The vector.
   * @return {Vector4} A reference to this vector.
   */
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
  }
  /**
   * If this vector's x, y, z or w value is greater than the max vector's x, y, z or w
   * value, it is replaced by the corresponding value.
   * If this vector's x, y, z or w value is less than the min vector's x, y, z or w value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector4} min - The minimum x, y and z values.
   * @param {Vector4} max - The maximum x, y and z values in the desired range.
   * @return {Vector4} A reference to this vector.
   */
  clamp(e, t) {
    return this.x = nt(this.x, e.x, t.x), this.y = nt(this.y, e.y, t.y), this.z = nt(this.z, e.z, t.z), this.w = nt(this.w, e.w, t.w), this;
  }
  /**
   * If this vector's x, y, z or w values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x, y, z or w values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector4} A reference to this vector.
   */
  clampScalar(e, t) {
    return this.x = nt(this.x, e, t), this.y = nt(this.y, e, t), this.z = nt(this.z, e, t), this.w = nt(this.w, e, t), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector4} A reference to this vector.
   */
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(nt(n, e, t));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector4} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x, y = -y, z = -z, w = -w.
   *
   * @return {Vector4} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector4} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0, 0, 0) to (x, y, z, w). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0, 0, 0) to (x, y, z, w).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector4} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector4} A reference to this vector.
   */
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector4} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector4} A reference to this vector.
   */
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector4} v1 - The first vector.
   * @param {Vector4} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector4} A reference to this vector.
   */
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector4} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`,
   * z value to be `array[ offset + 2 ]`, w value to be `array[ offset + 3 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector4} A reference to this vector.
   */
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector4} A reference to this vector.
   */
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector4} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
};
oa.prototype.isVector4 = !0;
let bt = oa;
class Lu extends di {
  /**
   * Render target options.
   *
   * @typedef {Object} RenderTarget~Options
   * @property {boolean} [generateMipmaps=false] - Whether to generate mipmaps or not.
   * @property {number} [magFilter=LinearFilter] - The mag filter.
   * @property {number} [minFilter=LinearFilter] - The min filter.
   * @property {number} [format=RGBAFormat] - The texture format.
   * @property {number} [type=UnsignedByteType] - The texture type.
   * @property {?string} [internalFormat=null] - The texture's internal format.
   * @property {number} [wrapS=ClampToEdgeWrapping] - The texture's uv wrapping mode.
   * @property {number} [wrapT=ClampToEdgeWrapping] - The texture's uv wrapping mode.
   * @property {number} [anisotropy=1] - The texture's anisotropy value.
   * @property {string} [colorSpace=NoColorSpace] - The texture's color space.
   * @property {boolean} [depthBuffer=true] - Whether to allocate a depth buffer or not.
   * @property {boolean} [stencilBuffer=false] - Whether to allocate a stencil buffer or not.
   * @property {boolean} [resolveDepthBuffer=true] - Whether to resolve the depth buffer or not.
   * @property {boolean} [resolveStencilBuffer=true] - Whether  to resolve the stencil buffer or not.
   * @property {?Texture} [depthTexture=null] - Reference to a depth texture.
   * @property {number} [samples=0] - The MSAA samples count.
   * @property {number} [count=1] - Defines the number of color attachments . Must be at least `1`.
   * @property {number} [depth=1] - The texture depth.
   * @property {boolean} [multiview=false] - Whether this target is used for multiview rendering (WebGL OVR_multiview2 extension).
   * @property {boolean} [useArrayDepthTexture=false] - Whether to create the depth texture as an array texture for per-layer depth testing. This is separate from multiview so layered render targets can use array depth without the multiview extension.
   */
  /**
   * Constructs a new render target.
   *
   * @param {number} [width=1] - The width of the render target.
   * @param {number} [height=1] - The height of the render target.
   * @param {RenderTarget~Options} [options] - The configuration object.
   */
  constructor(e = 1, t = 1, n = {}) {
    super(), n = Object.assign({
      generateMipmaps: !1,
      internalFormat: null,
      minFilter: Gt,
      depthBuffer: !0,
      stencilBuffer: !1,
      resolveDepthBuffer: !0,
      resolveStencilBuffer: !0,
      depthTexture: null,
      samples: 0,
      count: 1,
      depth: 1,
      multiview: !1,
      useArrayDepthTexture: !1
    }, n), this.isRenderTarget = !0, this.width = e, this.height = t, this.depth = n.depth, this.scissor = new bt(0, 0, e, t), this.scissorTest = !1, this.viewport = new bt(0, 0, e, t), this.textures = [];
    const r = { width: e, height: t, depth: n.depth }, s = new kt(r), o = n.count;
    for (let a = 0; a < o; a++)
      this.textures[a] = s.clone(), this.textures[a].isRenderTargetTexture = !0, this.textures[a].renderTarget = this;
    this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples, this.multiview = n.multiview, this.useArrayDepthTexture = n.useArrayDepthTexture;
  }
  _setTextureOptions(e = {}) {
    const t = {
      minFilter: Gt,
      generateMipmaps: !1,
      flipY: !1,
      internalFormat: null
    };
    e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR), e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format), e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace), e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
    for (let n = 0; n < this.textures.length; n++)
      this.textures[n].setValues(t);
  }
  /**
   * The texture representing the default color attachment.
   *
   * @type {Texture}
   */
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  set depthTexture(e) {
    this._depthTexture !== null && (this._depthTexture.renderTarget = null), e !== null && (e.renderTarget = this), this._depthTexture = e;
  }
  /**
   * Instead of saving the depth in a renderbuffer, a texture
   * can be used instead which is useful for further processing
   * e.g. in context of post-processing.
   *
   * @type {?DepthTexture}
   * @default null
   */
  get depthTexture() {
    return this._depthTexture;
  }
  /**
   * Sets the size of this render target.
   *
   * @param {number} width - The width.
   * @param {number} height - The height.
   * @param {number} [depth=1] - The depth.
   */
  setSize(e, t, n = 1) {
    if (this.width !== e || this.height !== t || this.depth !== n) {
      this.width = e, this.height = t, this.depth = n;
      for (let r = 0, s = this.textures.length; r < s; r++)
        this.textures[r].image.width = e, this.textures[r].image.height = t, this.textures[r].image.depth = n, this.textures[r].isData3DTexture !== !0 && (this.textures[r].isArrayTexture = this.textures[r].image.depth > 1);
      this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  /**
   * Returns a new render target with copied values from this instance.
   *
   * @return {RenderTarget} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the settings of the given render target. This is a structural copy so
   * no resources are shared between render targets after the copy. That includes
   * all MRT textures and the depth texture.
   *
   * @param {RenderTarget} source - The render target to copy.
   * @return {RenderTarget} A reference to this instance.
   */
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
    for (let t = 0, n = e.textures.length; t < n; t++) {
      this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = !0, this.textures[t].renderTarget = this;
      const r = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new jo(r);
    }
    return this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this.multiview = e.multiview, this.useArrayDepthTexture = e.useArrayDepthTexture, this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires RenderTarget#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Mn extends Lu {
  /**
   * Constructs a new 3D render target.
   *
   * @param {number} [width=1] - The width of the render target.
   * @param {number} [height=1] - The height of the render target.
   * @param {RenderTarget~Options} [options] - The configuration object.
   */
  constructor(e = 1, t = 1, n = {}) {
    super(e, t, n), this.isWebGLRenderTarget = !0;
  }
}
class Ql extends kt {
  /**
   * Constructs a new data array texture.
   *
   * @param {?TypedArray} [data=null] - The buffer data.
   * @param {number} [width=1] - The width of the texture.
   * @param {number} [height=1] - The height of the texture.
   * @param {number} [depth=1] - The depth of the texture.
   */
  constructor(e = null, t = 1, n = 1, r = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: e, width: t, height: n, depth: r }, this.magFilter = Ut, this.minFilter = Ut, this.wrapR = Dn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  /**
   * Describes that a specific layer of the texture needs to be updated.
   * Normally when {@link Texture#needsUpdate} is set to `true`, the
   * entire data texture array is sent to the GPU. Marking specific
   * layers will only transmit subsets of all mipmaps associated with a
   * specific depth in the array which is often much more performant.
   *
   * @param {number} layerIndex - The layer index that should be updated.
   */
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  /**
   * Resets the layer updates registry.
   */
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class Du extends kt {
  /**
   * Constructs a new data array texture.
   *
   * @param {?TypedArray} [data=null] - The buffer data.
   * @param {number} [width=1] - The width of the texture.
   * @param {number} [height=1] - The height of the texture.
   * @param {number} [depth=1] - The depth of the texture.
   */
  constructor(e = null, t = 1, n = 1, r = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: e, width: t, height: n, depth: r }, this.magFilter = Ut, this.minFilter = Ut, this.wrapR = Dn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
const $r = class $r {
  /**
   * Constructs a new 4x4 matrix. The arguments are supposed to be
   * in row-major order. If no arguments are provided, the constructor
   * initializes the matrix as an identity matrix.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n14] - 1-4 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n24] - 2-4 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @param {number} [n34] - 3-4 matrix element.
   * @param {number} [n41] - 4-1 matrix element.
   * @param {number} [n42] - 4-2 matrix element.
   * @param {number} [n43] - 4-3 matrix element.
   * @param {number} [n44] - 4-4 matrix element.
   */
  constructor(e, t, n, r, s, o, a, c, l, d, f, u, m, _, y, p) {
    this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], e !== void 0 && this.set(e, t, n, r, s, o, a, c, l, d, f, u, m, _, y, p);
  }
  /**
   * Sets the elements of the matrix.The arguments are supposed to be
   * in row-major order.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n14] - 1-4 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n24] - 2-4 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @param {number} [n34] - 3-4 matrix element.
   * @param {number} [n41] - 4-1 matrix element.
   * @param {number} [n42] - 4-2 matrix element.
   * @param {number} [n43] - 4-3 matrix element.
   * @param {number} [n44] - 4-4 matrix element.
   * @return {Matrix4} A reference to this matrix.
   */
  set(e, t, n, r, s, o, a, c, l, d, f, u, m, _, y, p) {
    const g = this.elements;
    return g[0] = e, g[4] = t, g[8] = n, g[12] = r, g[1] = s, g[5] = o, g[9] = a, g[13] = c, g[2] = l, g[6] = d, g[10] = f, g[14] = u, g[3] = m, g[7] = _, g[11] = y, g[15] = p, this;
  }
  /**
   * Sets this matrix to the 4x4 identity matrix.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Returns a matrix with copied values from this instance.
   *
   * @return {Matrix4} A clone of this instance.
   */
  clone() {
    return new $r().fromArray(this.elements);
  }
  /**
   * Copies the values of the given matrix to this instance.
   *
   * @param {Matrix4} m - The matrix to copy.
   * @return {Matrix4} A reference to this matrix.
   */
  copy(e) {
    const t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
  }
  /**
   * Copies the translation component of the given matrix
   * into this matrix's translation component.
   *
   * @param {Matrix4} m - The matrix to copy the translation component.
   * @return {Matrix4} A reference to this matrix.
   */
  copyPosition(e) {
    const t = this.elements, n = e.elements;
    return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
  }
  /**
   * Set the upper 3x3 elements of this matrix to the values of given 3x3 matrix.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  setFromMatrix3(e) {
    const t = e.elements;
    return this.set(
      t[0],
      t[3],
      t[6],
      0,
      t[1],
      t[4],
      t[7],
      0,
      t[2],
      t[5],
      t[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Extracts the basis of this matrix into the three axis vectors provided.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  extractBasis(e, t, n) {
    return this.determinantAffine() === 0 ? (e.set(1, 0, 0), t.set(0, 1, 0), n.set(0, 0, 1), this) : (e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this);
  }
  /**
   * Sets the given basis vectors to this matrix.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeBasis(e, t, n) {
    return this.set(
      e.x,
      t.x,
      n.x,
      0,
      e.y,
      t.y,
      n.y,
      0,
      e.z,
      t.z,
      n.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Extracts the rotation component of the given matrix
   * into this matrix's rotation component.
   *
   * Note: This method does not support reflection matrices.
   *
   * @param {Matrix4} m - The matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  extractRotation(e) {
    if (e.determinantAffine() === 0)
      return this.identity();
    const t = this.elements, n = e.elements, r = 1 / vi.setFromMatrixColumn(e, 0).length(), s = 1 / vi.setFromMatrixColumn(e, 1).length(), o = 1 / vi.setFromMatrixColumn(e, 2).length();
    return t[0] = n[0] * r, t[1] = n[1] * r, t[2] = n[2] * r, t[3] = 0, t[4] = n[4] * s, t[5] = n[5] * s, t[6] = n[6] * s, t[7] = 0, t[8] = n[8] * o, t[9] = n[9] * o, t[10] = n[10] * o, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  /**
   * Sets the rotation component (the upper left 3x3 matrix) of this matrix to
   * the rotation specified by the given Euler angles. The rest of
   * the matrix is set to the identity. Depending on the {@link Euler#order},
   * there are six possible outcomes. See [this page](https://en.wikipedia.org/wiki/Euler_angles#Rotation_matrix)
   * for a complete list.
   *
   * @param {Euler} euler - The Euler angles.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationFromEuler(e) {
    const t = this.elements, n = e.x, r = e.y, s = e.z, o = Math.cos(n), a = Math.sin(n), c = Math.cos(r), l = Math.sin(r), d = Math.cos(s), f = Math.sin(s);
    if (e.order === "XYZ") {
      const u = o * d, m = o * f, _ = a * d, y = a * f;
      t[0] = c * d, t[4] = -c * f, t[8] = l, t[1] = m + _ * l, t[5] = u - y * l, t[9] = -a * c, t[2] = y - u * l, t[6] = _ + m * l, t[10] = o * c;
    } else if (e.order === "YXZ") {
      const u = c * d, m = c * f, _ = l * d, y = l * f;
      t[0] = u + y * a, t[4] = _ * a - m, t[8] = o * l, t[1] = o * f, t[5] = o * d, t[9] = -a, t[2] = m * a - _, t[6] = y + u * a, t[10] = o * c;
    } else if (e.order === "ZXY") {
      const u = c * d, m = c * f, _ = l * d, y = l * f;
      t[0] = u - y * a, t[4] = -o * f, t[8] = _ + m * a, t[1] = m + _ * a, t[5] = o * d, t[9] = y - u * a, t[2] = -o * l, t[6] = a, t[10] = o * c;
    } else if (e.order === "ZYX") {
      const u = o * d, m = o * f, _ = a * d, y = a * f;
      t[0] = c * d, t[4] = _ * l - m, t[8] = u * l + y, t[1] = c * f, t[5] = y * l + u, t[9] = m * l - _, t[2] = -l, t[6] = a * c, t[10] = o * c;
    } else if (e.order === "YZX") {
      const u = o * c, m = o * l, _ = a * c, y = a * l;
      t[0] = c * d, t[4] = y - u * f, t[8] = _ * f + m, t[1] = f, t[5] = o * d, t[9] = -a * d, t[2] = -l * d, t[6] = m * f + _, t[10] = u - y * f;
    } else if (e.order === "XZY") {
      const u = o * c, m = o * l, _ = a * c, y = a * l;
      t[0] = c * d, t[4] = -f, t[8] = l * d, t[1] = u * f + y, t[5] = o * d, t[9] = m * f - _, t[2] = _ * f - m, t[6] = a * d, t[10] = y * f + u;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  /**
   * Sets the rotation component of this matrix to the rotation specified by
   * the given Quaternion as outlined [here](https://en.wikipedia.org/wiki/Rotation_matrix#Quaternion)
   * The rest of the matrix is set to the identity.
   *
   * @param {Quaternion} q - The Quaternion.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationFromQuaternion(e) {
    return this.compose(Iu, e, Uu);
  }
  /**
   * Sets the rotation component of the transformation matrix, looking from `eye` towards
   * `target`, and oriented by the up-direction.
   *
   * @param {Vector3} eye - The eye vector.
   * @param {Vector3} target - The target vector.
   * @param {Vector3} up - The up vector.
   * @return {Matrix4} A reference to this matrix.
   */
  lookAt(e, t, n) {
    const r = this.elements;
    return Yt.subVectors(e, t), Yt.lengthSq() === 0 && (Yt.z = 1), Yt.normalize(), kn.crossVectors(n, Yt), kn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Yt.x += 1e-4 : Yt.z += 1e-4, Yt.normalize(), kn.crossVectors(n, Yt)), kn.normalize(), or.crossVectors(Yt, kn), r[0] = kn.x, r[4] = or.x, r[8] = Yt.x, r[1] = kn.y, r[5] = or.y, r[9] = Yt.y, r[2] = kn.z, r[6] = or.z, r[10] = Yt.z, this;
  }
  /**
   * Post-multiplies this matrix by the given 4x4 matrix.
   *
   * @param {Matrix4} m - The matrix to multiply with.
   * @return {Matrix4} A reference to this matrix.
   */
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  /**
   * Pre-multiplies this matrix by the given 4x4 matrix.
   *
   * @param {Matrix4} m - The matrix to multiply with.
   * @return {Matrix4} A reference to this matrix.
   */
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  /**
   * Multiples the given 4x4 matrices and stores the result
   * in this matrix.
   *
   * @param {Matrix4} a - The first matrix.
   * @param {Matrix4} b - The second matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  multiplyMatrices(e, t) {
    const n = e.elements, r = t.elements, s = this.elements, o = n[0], a = n[4], c = n[8], l = n[12], d = n[1], f = n[5], u = n[9], m = n[13], _ = n[2], y = n[6], p = n[10], g = n[14], C = n[3], w = n[7], S = n[11], M = n[15], E = r[0], R = r[4], v = r[8], A = r[12], O = r[1], U = r[5], D = r[9], q = r[13], Y = r[2], B = r[6], W = r[10], H = r[14], L = r[3], ne = r[7], ie = r[11], ae = r[15];
    return s[0] = o * E + a * O + c * Y + l * L, s[4] = o * R + a * U + c * B + l * ne, s[8] = o * v + a * D + c * W + l * ie, s[12] = o * A + a * q + c * H + l * ae, s[1] = d * E + f * O + u * Y + m * L, s[5] = d * R + f * U + u * B + m * ne, s[9] = d * v + f * D + u * W + m * ie, s[13] = d * A + f * q + u * H + m * ae, s[2] = _ * E + y * O + p * Y + g * L, s[6] = _ * R + y * U + p * B + g * ne, s[10] = _ * v + y * D + p * W + g * ie, s[14] = _ * A + y * q + p * H + g * ae, s[3] = C * E + w * O + S * Y + M * L, s[7] = C * R + w * U + S * B + M * ne, s[11] = C * v + w * D + S * W + M * ie, s[15] = C * A + w * q + S * H + M * ae, this;
  }
  /**
   * Multiplies every component of the matrix by the given scalar.
   *
   * @param {number} s - The scalar.
   * @return {Matrix4} A reference to this matrix.
   */
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  /**
   * Computes and returns the determinant of this matrix.
   *
   * Based on the method outlined [here](http://www.euclideanspace.com/maths/algebra/matrix/functions/inverse/fourD/index.html).
   *
   * @return {number} The determinant.
   */
  determinant() {
    const e = this.elements, t = e[0], n = e[4], r = e[8], s = e[12], o = e[1], a = e[5], c = e[9], l = e[13], d = e[2], f = e[6], u = e[10], m = e[14], _ = e[3], y = e[7], p = e[11], g = e[15], C = c * m - l * u, w = a * m - l * f, S = a * u - c * f, M = o * m - l * d, E = o * u - c * d, R = o * f - a * d;
    return t * (y * C - p * w + g * S) - n * (_ * C - p * M + g * E) + r * (_ * w - y * M + g * R) - s * (_ * S - y * E + p * R);
  }
  /**
   * Computes and returns the determinant of the 4x4 matrix, but assumes the
   * matrix is affine, saving some computations.
   *
   * For affine matrices (like an object's world matrix), this value equals the
   * full 4x4 {@link Matrix4#determinant} but is cheaper to compute.
   *
   * Assumes the bottom row is [0, 0, 0, 1].
   *
   * @return {number} The determinant of the matrix.
   */
  determinantAffine() {
    const e = this.elements, t = e[0], n = e[4], r = e[8], s = e[1], o = e[5], a = e[9], c = e[2], l = e[6], d = e[10];
    return t * (o * d - a * l) - n * (s * d - a * c) + r * (s * l - o * c);
  }
  /**
   * Transposes this matrix in place.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  transpose() {
    const e = this.elements;
    let t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  /**
   * Sets the position component for this matrix from the given vector,
   * without affecting the rest of the matrix.
   *
   * @param {number|Vector3} x - The x component of the vector or alternatively the vector object.
   * @param {number} y - The y component of the vector.
   * @param {number} z - The z component of the vector.
   * @return {Matrix4} A reference to this matrix.
   */
  setPosition(e, t, n) {
    const r = this.elements;
    return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = t, r[14] = n), this;
  }
  /**
   * Inverts this matrix, using the [analytic method](https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution).
   * You can not invert with a determinant of zero. If you attempt this, the method produces
   * a zero matrix instead.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  invert() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], o = e[4], a = e[5], c = e[6], l = e[7], d = e[8], f = e[9], u = e[10], m = e[11], _ = e[12], y = e[13], p = e[14], g = e[15], C = t * a - n * o, w = t * c - r * o, S = t * l - s * o, M = n * c - r * a, E = n * l - s * a, R = r * l - s * c, v = d * y - f * _, A = d * p - u * _, O = d * g - m * _, U = f * p - u * y, D = f * g - m * y, q = u * g - m * p, Y = C * q - w * D + S * U + M * O - E * A + R * v;
    if (Y === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const B = 1 / Y;
    return e[0] = (a * q - c * D + l * U) * B, e[1] = (r * D - n * q - s * U) * B, e[2] = (y * R - p * E + g * M) * B, e[3] = (u * E - f * R - m * M) * B, e[4] = (c * O - o * q - l * A) * B, e[5] = (t * q - r * O + s * A) * B, e[6] = (p * S - _ * R - g * w) * B, e[7] = (d * R - u * S + m * w) * B, e[8] = (o * D - a * O + l * v) * B, e[9] = (n * O - t * D - s * v) * B, e[10] = (_ * E - y * S + g * C) * B, e[11] = (f * S - d * E - m * C) * B, e[12] = (a * A - o * U - c * v) * B, e[13] = (t * U - n * A + r * v) * B, e[14] = (y * w - _ * M - p * C) * B, e[15] = (d * M - f * w + u * C) * B, this;
  }
  /**
   * Multiplies the columns of this matrix by the given vector.
   *
   * @param {Vector3} v - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  scale(e) {
    const t = this.elements, n = e.x, r = e.y, s = e.z;
    return t[0] *= n, t[4] *= r, t[8] *= s, t[1] *= n, t[5] *= r, t[9] *= s, t[2] *= n, t[6] *= r, t[10] *= s, t[3] *= n, t[7] *= r, t[11] *= s, this;
  }
  /**
   * Gets the maximum scale value of the three axes.
   *
   * @return {number} The maximum scale.
   */
  getMaxScaleOnAxis() {
    const e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, n, r));
  }
  /**
   * Sets this matrix as a translation transform from the given vector.
   *
   * @param {number|Vector3} x - The amount to translate in the X axis or alternatively a translation vector.
   * @param {number} y - The amount to translate in the Y axis.
   * @param {number} z - The amount to translate in the z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeTranslation(e, t, n) {
    return e.isVector3 ? this.set(
      1,
      0,
      0,
      e.x,
      0,
      1,
      0,
      e.y,
      0,
      0,
      1,
      e.z,
      0,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      0,
      e,
      0,
      1,
      0,
      t,
      0,
      0,
      1,
      n,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the X axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationX(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(
      1,
      0,
      0,
      0,
      0,
      t,
      -n,
      0,
      0,
      n,
      t,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the Y axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationY(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(
      t,
      0,
      n,
      0,
      0,
      1,
      0,
      0,
      -n,
      0,
      t,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the Z axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationZ(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(
      t,
      -n,
      0,
      0,
      n,
      t,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the given axis by
   * the given angle.
   *
   * This is a somewhat controversial but mathematically sound alternative to
   * rotating via Quaternions. See the discussion [here](https://www.gamedev.net/articles/programming/math-and-physics/do-we-really-need-quaternions-r1199).
   *
   * @param {Vector3} axis - The normalized rotation axis.
   * @param {number} angle - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationAxis(e, t) {
    const n = Math.cos(t), r = Math.sin(t), s = 1 - n, o = e.x, a = e.y, c = e.z, l = s * o, d = s * a;
    return this.set(
      l * o + n,
      l * a - r * c,
      l * c + r * a,
      0,
      l * a + r * c,
      d * a + n,
      d * c - r * o,
      0,
      l * c - r * a,
      d * c + r * o,
      s * c * c + n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a scale transformation.
   *
   * @param {number} x - The amount to scale in the X axis.
   * @param {number} y - The amount to scale in the Y axis.
   * @param {number} z - The amount to scale in the Z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeScale(e, t, n) {
    return this.set(
      e,
      0,
      0,
      0,
      0,
      t,
      0,
      0,
      0,
      0,
      n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a shear transformation.
   *
   * @param {number} xy - The amount to shear X by Y.
   * @param {number} xz - The amount to shear X by Z.
   * @param {number} yx - The amount to shear Y by X.
   * @param {number} yz - The amount to shear Y by Z.
   * @param {number} zx - The amount to shear Z by X.
   * @param {number} zy - The amount to shear Z by Y.
   * @return {Matrix4} A reference to this matrix.
   */
  makeShear(e, t, n, r, s, o) {
    return this.set(
      1,
      n,
      s,
      0,
      e,
      1,
      o,
      0,
      t,
      r,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix to the transformation composed of the given position,
   * rotation (Quaternion) and scale.
   *
   * @param {Vector3} position - The position vector.
   * @param {Quaternion} quaternion - The rotation as a Quaternion.
   * @param {Vector3} scale - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  compose(e, t, n) {
    const r = this.elements, s = t._x, o = t._y, a = t._z, c = t._w, l = s + s, d = o + o, f = a + a, u = s * l, m = s * d, _ = s * f, y = o * d, p = o * f, g = a * f, C = c * l, w = c * d, S = c * f, M = n.x, E = n.y, R = n.z;
    return r[0] = (1 - (y + g)) * M, r[1] = (m + S) * M, r[2] = (_ - w) * M, r[3] = 0, r[4] = (m - S) * E, r[5] = (1 - (u + g)) * E, r[6] = (p + C) * E, r[7] = 0, r[8] = (_ + w) * R, r[9] = (p - C) * R, r[10] = (1 - (u + y)) * R, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
  }
  /**
   * Decomposes this matrix into its position, rotation and scale components
   * and provides the result in the given objects.
   *
   * Note: Not all matrices are decomposable in this way. For example, if an
   * object has a non-uniformly scaled parent, then the object's world matrix
   * may not be decomposable, and this method may not be appropriate.
   *
   * @param {Vector3} position - The position vector.
   * @param {Quaternion} quaternion - The rotation as a Quaternion.
   * @param {Vector3} scale - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  decompose(e, t, n) {
    const r = this.elements;
    e.x = r[12], e.y = r[13], e.z = r[14];
    const s = this.determinantAffine();
    if (s === 0)
      return n.set(1, 1, 1), t.identity(), this;
    let o = vi.set(r[0], r[1], r[2]).length();
    const a = vi.set(r[4], r[5], r[6]).length(), c = vi.set(r[8], r[9], r[10]).length();
    s < 0 && (o = -o), rn.copy(this);
    const l = 1 / o, d = 1 / a, f = 1 / c;
    return rn.elements[0] *= l, rn.elements[1] *= l, rn.elements[2] *= l, rn.elements[4] *= d, rn.elements[5] *= d, rn.elements[6] *= d, rn.elements[8] *= f, rn.elements[9] *= f, rn.elements[10] *= f, t.setFromRotationMatrix(rn), n.x = o, n.y = a, n.z = c, this;
  }
  /**
  	 * Creates a perspective projection matrix. This is used internally by
  	 * {@link PerspectiveCamera#updateProjectionMatrix}.
  
  	 * @param {number} left - Left boundary of the viewing frustum at the near plane.
  	 * @param {number} right - Right boundary of the viewing frustum at the near plane.
  	 * @param {number} top - Top boundary of the viewing frustum at the near plane.
  	 * @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
  	 * @param {number} near - The distance from the camera to the near plane.
  	 * @param {number} far - The distance from the camera to the far plane.
  	 * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
  	 * @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
  	 * @return {Matrix4} A reference to this matrix.
  	 */
  makePerspective(e, t, n, r, s, o, a = xn, c = !1) {
    const l = this.elements, d = 2 * s / (t - e), f = 2 * s / (n - r), u = (t + e) / (t - e), m = (n + r) / (n - r);
    let _, y;
    if (c)
      _ = s / (o - s), y = o * s / (o - s);
    else if (a === xn)
      _ = -(o + s) / (o - s), y = -2 * o * s / (o - s);
    else if (a === qr)
      _ = -o / (o - s), y = -o * s / (o - s);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return l[0] = d, l[4] = 0, l[8] = u, l[12] = 0, l[1] = 0, l[5] = f, l[9] = m, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = _, l[14] = y, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  /**
  	 * Creates a orthographic projection matrix. This is used internally by
  	 * {@link OrthographicCamera#updateProjectionMatrix}.
  
  	 * @param {number} left - Left boundary of the viewing frustum at the near plane.
  	 * @param {number} right - Right boundary of the viewing frustum at the near plane.
  	 * @param {number} top - Top boundary of the viewing frustum at the near plane.
  	 * @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
  	 * @param {number} near - The distance from the camera to the near plane.
  	 * @param {number} far - The distance from the camera to the far plane.
  	 * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
  	 * @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
  	 * @return {Matrix4} A reference to this matrix.
  	 */
  makeOrthographic(e, t, n, r, s, o, a = xn, c = !1) {
    const l = this.elements, d = 2 / (t - e), f = 2 / (n - r), u = -(t + e) / (t - e), m = -(n + r) / (n - r);
    let _, y;
    if (c)
      _ = 1 / (o - s), y = o / (o - s);
    else if (a === xn)
      _ = -2 / (o - s), y = -(o + s) / (o - s);
    else if (a === qr)
      _ = -1 / (o - s), y = -s / (o - s);
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return l[0] = d, l[4] = 0, l[8] = 0, l[12] = u, l[1] = 0, l[5] = f, l[9] = 0, l[13] = m, l[2] = 0, l[6] = 0, l[10] = _, l[14] = y, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  /**
   * Returns `true` if this matrix is equal with the given one.
   *
   * @param {Matrix4} matrix - The matrix to test for equality.
   * @return {boolean} Whether this matrix is equal with the given one.
   */
  equals(e) {
    const t = this.elements, n = e.elements;
    for (let r = 0; r < 16; r++)
      if (t[r] !== n[r]) return !1;
    return !0;
  }
  /**
   * Sets the elements of the matrix from the given array.
   *
   * @param {Array<number>} array - The matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Matrix4} A reference to this matrix.
   */
  fromArray(e, t = 0) {
    for (let n = 0; n < 16; n++)
      this.elements[n] = e[n + t];
    return this;
  }
  /**
   * Writes the elements of this matrix to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The matrix elements in column-major order.
   */
  toArray(e = [], t = 0) {
    const n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
  }
};
$r.prototype.isMatrix4 = !0;
let Rt = $r;
const vi = /* @__PURE__ */ new G(), rn = /* @__PURE__ */ new Rt(), Iu = /* @__PURE__ */ new G(0, 0, 0), Uu = /* @__PURE__ */ new G(1, 1, 1), kn = /* @__PURE__ */ new G(), or = /* @__PURE__ */ new G(), Yt = /* @__PURE__ */ new G(), Ea = /* @__PURE__ */ new Rt(), ba = /* @__PURE__ */ new Oi();
class fi {
  /**
   * Constructs a new euler instance.
   *
   * @param {number} [x=0] - The angle of the x axis in radians.
   * @param {number} [y=0] - The angle of the y axis in radians.
   * @param {number} [z=0] - The angle of the z axis in radians.
   * @param {string} [order=Euler.DEFAULT_ORDER] - A string representing the order that the rotations are applied.
   */
  constructor(e = 0, t = 0, n = 0, r = fi.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = e, this._y = t, this._z = n, this._order = r;
  }
  /**
   * The angle of the x axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  /**
   * The angle of the y axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  /**
   * The angle of the z axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  /**
   * A string representing the order that the rotations are applied.
   *
   * @type {string}
   * @default 'XYZ'
   */
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  /**
   * Sets the Euler components.
   *
   * @param {number} x - The angle of the x axis in radians.
   * @param {number} y - The angle of the y axis in radians.
   * @param {number} z - The angle of the z axis in radians.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  set(e, t, n, r = this._order) {
    return this._x = e, this._y = t, this._z = n, this._order = r, this._onChangeCallback(), this;
  }
  /**
   * Returns a new Euler instance with copied values from this instance.
   *
   * @return {Euler} A clone of this instance.
   */
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  /**
   * Copies the values of the given Euler instance to this instance.
   *
   * @param {Euler} euler - The Euler instance to copy.
   * @return {Euler} A reference to this Euler instance.
   */
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  /**
   * Sets the angles of this Euler instance from a pure rotation matrix.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromRotationMatrix(e, t = this._order, n = !0) {
    const r = e.elements, s = r[0], o = r[4], a = r[8], c = r[1], l = r[5], d = r[9], f = r[2], u = r[6], m = r[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(nt(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-d, m), this._z = Math.atan2(-o, s)) : (this._x = Math.atan2(u, l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-nt(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(a, m), this._z = Math.atan2(c, l)) : (this._y = Math.atan2(-f, s), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(nt(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(-f, m), this._z = Math.atan2(-o, l)) : (this._y = 0, this._z = Math.atan2(c, s));
        break;
      case "ZYX":
        this._y = Math.asin(-nt(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._x = Math.atan2(u, m), this._z = Math.atan2(c, s)) : (this._x = 0, this._z = Math.atan2(-o, l));
        break;
      case "YZX":
        this._z = Math.asin(nt(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._x = Math.atan2(-d, l), this._y = Math.atan2(-f, s)) : (this._x = 0, this._y = Math.atan2(a, m));
        break;
      case "XZY":
        this._z = Math.asin(-nt(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(u, l), this._y = Math.atan2(a, s)) : (this._x = Math.atan2(-d, m), this._y = 0);
        break;
      default:
        Ve("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, n === !0 && this._onChangeCallback(), this;
  }
  /**
   * Sets the angles of this Euler instance from a normalized quaternion.
   *
   * @param {Quaternion} q - A normalized Quaternion.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromQuaternion(e, t, n) {
    return Ea.makeRotationFromQuaternion(e), this.setFromRotationMatrix(Ea, t, n);
  }
  /**
   * Sets the angles of this Euler instance from the given vector.
   *
   * @param {Vector3} v - The vector.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  /**
   * Resets the euler angle with a new order by creating a quaternion from this
   * euler angle and then setting this euler angle with the quaternion and the
   * new order.
   *
   * Warning: This discards revolution information.
   *
   * @param {string} [newOrder] - A string representing the new order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  reorder(e) {
    return ba.setFromEuler(this), this.setFromQuaternion(ba, e);
  }
  /**
   * Returns `true` if this Euler instance is equal with the given one.
   *
   * @param {Euler} euler - The Euler instance to test for equality.
   * @return {boolean} Whether this Euler instance is equal with the given one.
   */
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  /**
   * Sets this Euler instance's components to values from the given array. The first three
   * entries of the array are assign to the x,y and z components. An optional fourth entry
   * defines the Euler order.
   *
   * @param {Array<number,number,number,?string>} array - An array holding the Euler component values.
   * @return {Euler} A reference to this Euler instance.
   */
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
  }
  /**
   * Writes the components of this Euler instance to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number,number,number,string>} [array=[]] - The target array holding the Euler components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number,number,number,string>} The Euler components.
   */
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
fi.DEFAULT_ORDER = "XYZ";
class jl {
  /**
   * Constructs a new layers instance, with membership
   * initially set to layer `0`.
   */
  constructor() {
    this.mask = 1;
  }
  /**
   * Sets membership to the given layer, and remove membership all other layers.
   *
   * @param {number} layer - The layer to set.
   */
  set(e) {
    this.mask = (1 << e | 0) >>> 0;
  }
  /**
   * Adds membership of the given layer.
   *
   * @param {number} layer - The layer to enable.
   */
  enable(e) {
    this.mask |= 1 << e | 0;
  }
  /**
   * Adds membership to all layers.
   */
  enableAll() {
    this.mask = -1;
  }
  /**
   * Toggles the membership of the given layer.
   *
   * @param {number} layer - The layer to toggle.
   */
  toggle(e) {
    this.mask ^= 1 << e | 0;
  }
  /**
   * Removes membership of the given layer.
   *
   * @param {number} layer - The layer to enable.
   */
  disable(e) {
    this.mask &= ~(1 << e | 0);
  }
  /**
   * Removes the membership from all layers.
   */
  disableAll() {
    this.mask = 0;
  }
  /**
   * Returns `true` if this and the given layers object have at least one
   * layer in common.
   *
   * @param {Layers} layers - The layers to test.
   * @return {boolean } Whether this and the given layers object have at least one layer in common or not.
   */
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  /**
   * Returns `true` if the given layer is enabled.
   *
   * @param {number} layer - The layer to test.
   * @return {boolean } Whether the given layer is enabled or not.
   */
  isEnabled(e) {
    return (this.mask & (1 << e | 0)) !== 0;
  }
}
let Nu = 0;
const Ta = /* @__PURE__ */ new G(), _i = /* @__PURE__ */ new Oi(), An = /* @__PURE__ */ new Rt(), ar = /* @__PURE__ */ new G(), Vi = /* @__PURE__ */ new G(), Fu = /* @__PURE__ */ new G(), Ou = /* @__PURE__ */ new Oi(), Aa = /* @__PURE__ */ new G(1, 0, 0), wa = /* @__PURE__ */ new G(0, 1, 0), Ra = /* @__PURE__ */ new G(0, 0, 1), Ca = { type: "added" }, Bu = { type: "removed" }, xi = { type: "childadded", child: null }, us = { type: "childremoved", child: null };
class Jt extends di {
  /**
   * Constructs a new 3D object.
   */
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: Nu++ }), this.uuid = er(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Jt.DEFAULT_UP.clone();
    const e = new G(), t = new fi(), n = new Oi(), r = new G(1, 1, 1);
    function s() {
      n.setFromEuler(t, !1);
    }
    function o() {
      t.setFromQuaternion(n, void 0, !1);
    }
    t._onChange(s), n._onChange(o), Object.defineProperties(this, {
      /**
       * Represents the object's local position.
       *
       * @name Object3D#position
       * @type {Vector3}
       * @default (0,0,0)
       */
      position: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      /**
       * Represents the object's local rotation as Euler angles, in radians.
       *
       * @name Object3D#rotation
       * @type {Euler}
       * @default (0,0,0)
       */
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: t
      },
      /**
       * Represents the object's local rotation as Quaternions.
       *
       * @name Object3D#quaternion
       * @type {Quaternion}
       */
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: n
      },
      /**
       * Represents the object's local scale.
       *
       * @name Object3D#scale
       * @type {Vector3}
       * @default (1,1,1)
       */
      scale: {
        configurable: !0,
        enumerable: !0,
        value: r
      },
      /**
       * Represents the object's model-view matrix.
       *
       * @name Object3D#modelViewMatrix
       * @type {Matrix4}
       */
      modelViewMatrix: {
        value: new Rt()
      },
      /**
       * Represents the object's normal matrix.
       *
       * @name Object3D#normalMatrix
       * @type {Matrix3}
       */
      normalMatrix: {
        value: new Xe()
      }
    }), this.matrix = new Rt(), this.matrixWorld = new Rt(), this.matrixAutoUpdate = Jt.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new jl(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null;
  }
  /**
   * A callback that is executed immediately before a 3D object is rendered to a shadow map.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {Camera} shadowCamera - The shadow camera.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} depthMaterial - The depth material.
   * @param {Object} group - The geometry group data.
   */
  onBeforeShadow() {
  }
  /**
   * A callback that is executed immediately after a 3D object is rendered to a shadow map.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {Camera} shadowCamera - The shadow camera.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} depthMaterial - The depth material.
   * @param {Object} group - The geometry group data.
   */
  onAfterShadow() {
  }
  /**
   * A callback that is executed immediately before a 3D object is rendered.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} material - The 3D object's material.
   * @param {Object} group - The geometry group data.
   */
  onBeforeRender() {
  }
  /**
   * A callback that is executed immediately after a 3D object is rendered.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} material - The 3D object's material.
   * @param {Object} group - The geometry group data.
   */
  onAfterRender() {
  }
  /**
   * Applies the given transformation matrix to the object and updates the object's position,
   * rotation and scale.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   */
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  /**
   * Applies a rotation represented by given the quaternion to the 3D object.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Object3D} A reference to this instance.
   */
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  /**
   * Sets the given rotation represented as an axis/angle couple to the 3D object.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   */
  setRotationFromAxisAngle(e, t) {
    this.quaternion.setFromAxisAngle(e, t);
  }
  /**
   * Sets the given rotation represented as Euler angles to the 3D object.
   *
   * @param {Euler} euler - The Euler angles.
   */
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, !0);
  }
  /**
   * Sets the given rotation represented as rotation matrix to the 3D object.
   *
   * @param {Matrix4} m - Although a 4x4 matrix is expected, the upper 3x3 portion must be
   * a pure rotation matrix (i.e, unscaled).
   */
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  /**
   * Sets the given rotation represented as a Quaternion to the 3D object.
   *
   * @param {Quaternion} q - The Quaternion
   */
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  /**
   * Rotates the 3D object along an axis in local space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateOnAxis(e, t) {
    return _i.setFromAxisAngle(e, t), this.quaternion.multiply(_i), this;
  }
  /**
   * Rotates the 3D object along an axis in world space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateOnWorldAxis(e, t) {
    return _i.setFromAxisAngle(e, t), this.quaternion.premultiply(_i), this;
  }
  /**
   * Rotates the 3D object around its X axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateX(e) {
    return this.rotateOnAxis(Aa, e);
  }
  /**
   * Rotates the 3D object around its Y axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateY(e) {
    return this.rotateOnAxis(wa, e);
  }
  /**
   * Rotates the 3D object around its Z axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateZ(e) {
    return this.rotateOnAxis(Ra, e);
  }
  /**
   * Translate the 3D object by a distance along the given axis in local space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateOnAxis(e, t) {
    return Ta.copy(e).applyQuaternion(this.quaternion), this.position.add(Ta.multiplyScalar(t)), this;
  }
  /**
   * Translate the 3D object by a distance along its X-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateX(e) {
    return this.translateOnAxis(Aa, e);
  }
  /**
   * Translate the 3D object by a distance along its Y-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateY(e) {
    return this.translateOnAxis(wa, e);
  }
  /**
   * Translate the 3D object by a distance along its Z-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateZ(e) {
    return this.translateOnAxis(Ra, e);
  }
  /**
   * Converts the given vector from this 3D object's local space to world space.
   *
   * @param {Vector3} vector - The vector to convert.
   * @return {Vector3} The converted vector.
   */
  localToWorld(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
  }
  /**
   * Converts the given vector from this 3D object's world space to local space.
   *
   * @param {Vector3} vector - The vector to convert.
   * @return {Vector3} The converted vector.
   */
  worldToLocal(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(An.copy(this.matrixWorld).invert());
  }
  /**
   * Rotates the object to face a point in world space.
   *
   * This method does not support objects having non-uniformly-scaled parent(s).
   *
   * @param {number|Vector3} x - The x coordinate in world space. Alternatively, a vector representing a position in world space
   * @param {number} [y] - The y coordinate in world space.
   * @param {number} [z] - The z coordinate in world space.
   */
  lookAt(e, t, n) {
    e.isVector3 ? ar.copy(e) : ar.set(e, t, n);
    const r = this.parent;
    this.updateWorldMatrix(!0, !1), Vi.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? An.lookAt(Vi, ar, this.up) : An.lookAt(ar, Vi, this.up), this.quaternion.setFromRotationMatrix(An), r && (An.extractRotation(r.matrixWorld), _i.setFromRotationMatrix(An), this.quaternion.premultiply(_i.invert()));
  }
  /**
   * Adds the given 3D object as a child to this 3D object. An arbitrary number of
   * objects may be added. Any current parent on an object passed in here will be
   * removed, since an object can have at most one parent.
   *
   * @fires Object3D#added
   * @fires Object3D#childadded
   * @param {Object3D} object - The 3D object to add.
   * @return {Object3D} A reference to this instance.
   */
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++)
        this.add(arguments[t]);
      return this;
    }
    return e === this ? (at("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(Ca), xi.child = e, this.dispatchEvent(xi), xi.child = null) : at("Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  /**
   * Removes the given 3D object as child from this 3D object.
   * An arbitrary number of objects may be removed.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @param {Object3D} object - The 3D object to remove.
   * @return {Object3D} A reference to this instance.
   */
  remove(e) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(Bu), us.child = e, this.dispatchEvent(us), us.child = null), this;
  }
  /**
   * Removes this 3D object from its current parent.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @return {Object3D} A reference to this instance.
   */
  removeFromParent() {
    const e = this.parent;
    return e !== null && e.remove(this), this;
  }
  /**
   * Removes all child objects.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @return {Object3D} A reference to this instance.
   */
  clear() {
    return this.remove(...this.children);
  }
  /**
   * Adds the given 3D object as a child of this 3D object, while maintaining the object's world
   * transform. This method does not support scene graphs having non-uniformly-scaled nodes(s).
   *
   * @fires Object3D#added
   * @fires Object3D#childadded
   * @param {Object3D} object - The 3D object to attach.
   * @return {Object3D} A reference to this instance.
   */
  attach(e) {
    return this.updateWorldMatrix(!0, !1), An.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), An.multiply(e.parent.matrixWorld)), e.applyMatrix4(An), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(Ca), xi.child = e, this.dispatchEvent(xi), xi.child = null, this;
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching ID.
   *
   * @param {number} id - The id.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching name.
   *
   * @param {string} name - The name.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching property value.
   *
   * @param {string} name - The name of the property.
   * @param {any} value - The value.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let n = 0, r = this.children.length; n < r; n++) {
      const o = this.children[n].getObjectByProperty(e, t);
      if (o !== void 0)
        return o;
    }
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns all 3D objects with a matching property value.
   *
   * @param {string} name - The name of the property.
   * @param {any} value - The value.
   * @param {Array<Object3D>} result - The method stores the result in this array.
   * @return {Array<Object3D>} The found 3D objects.
   */
  getObjectsByProperty(e, t, n = []) {
    this[e] === t && n.push(this);
    const r = this.children;
    for (let s = 0, o = r.length; s < o; s++)
      r[s].getObjectsByProperty(e, t, n);
    return n;
  }
  /**
   * Returns a vector representing the position of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's position in world space.
   */
  getWorldPosition(e) {
    return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
  }
  /**
   * Returns a Quaternion representing the position of the 3D object in world space.
   *
   * @param {Quaternion} target - The target Quaternion the result is stored to.
   * @return {Quaternion} The 3D object's rotation in world space.
   */
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Vi, e, Fu), e;
  }
  /**
   * Returns a vector representing the scale of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's scale in world space.
   */
  getWorldScale(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Vi, Ou, e), e;
  }
  /**
   * Returns a vector representing the ("look") direction of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's direction in world space.
   */
  getWorldDirection(e) {
    this.updateWorldMatrix(!0, !1);
    const t = this.matrixWorld.elements;
    return e.set(t[8], t[9], t[10]).normalize();
  }
  /**
   * Abstract method to get intersections between a casted ray and this
   * 3D object. Renderable 3D objects such as {@link Mesh}, {@link Line} or {@link Points}
   * implement this method in order to use raycasting.
   *
   * @abstract
   * @param {Raycaster} raycaster - The raycaster.
   * @param {Array<Object>} intersects - An array holding the result of the method.
   */
  raycast() {
  }
  /**
   * Executes the callback on this 3D object and all descendants.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverse(e) {
    e(this);
    const t = this.children;
    for (let n = 0, r = t.length; n < r; n++)
      t[n].traverse(e);
  }
  /**
   * Like {@link Object3D#traverse}, but the callback will only be executed for visible 3D objects.
   * Descendants of invisible 3D objects are not traversed.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverseVisible(e) {
    if (this.visible === !1) return;
    e(this);
    const t = this.children;
    for (let n = 0, r = t.length; n < r; n++)
      t[n].traverseVisible(e);
  }
  /**
   * Like {@link Object3D#traverse}, but the callback will only be executed for all ancestors.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverseAncestors(e) {
    const t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  /**
   * Updates the transformation matrix in local space by computing it from the current
   * position, rotation and scale values.
   */
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    const e = this.pivot;
    if (e !== null) {
      const t = e.x, n = e.y, r = e.z, s = this.matrix.elements;
      s[12] += t - s[0] * t - s[4] * n - s[8] * r, s[13] += n - s[1] * t - s[5] * n - s[9] * r, s[14] += r - s[2] * t - s[6] * n - s[10] * r;
    }
    this.matrixWorldNeedsUpdate = !0;
  }
  /**
   * Updates the transformation matrix in world space of this 3D objects and its descendants.
   *
   * To ensure correct results, this method also recomputes the 3D object's transformation matrix in
   * local space. The computation of the local and world matrix can be controlled with the
   * {@link Object3D#matrixAutoUpdate} and {@link Object3D#matrixWorldAutoUpdate} flags which are both
   * `true` by default.  Set these flags to `false` if you need more control over the update matrix process.
   *
   * @param {boolean} [force=false] - When set to `true`, a recomputation of world matrices is forced even
   * when {@link Object3D#matrixWorldNeedsUpdate} is `false`.
   */
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
    const t = this.children;
    for (let n = 0, r = t.length; n < r; n++)
      t[n].updateMatrixWorld(e);
  }
  /**
   * An alternative version of {@link Object3D#updateMatrixWorld} with more control over the
   * update of ancestor and descendant nodes.
   *
   * @param {boolean} [updateParents=false] Whether ancestor nodes should be updated or not.
   * @param {boolean} [updateChildren=false] Whether descendant nodes should be updated or not.
   * @param {boolean} [force=false] - When set to `true`, a recomputation of world matrices is forced even
   * when {@link Object3D#matrixWorldNeedsUpdate} is `false`.
   */
  updateWorldMatrix(e, t, n = !1) {
    const r = this.parent;
    if (e === !0 && r !== null && r.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || n) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, n = !0), t === !0) {
      const s = this.children;
      for (let o = 0, a = s.length; o < a; o++)
        s[o].updateWorldMatrix(!1, !0, n);
    }
  }
  /**
   * Serializes the 3D object into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized 3D object.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(e) {
    const t = e === void 0 || typeof e == "string", n = {};
    t && (e = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, n.metadata = {
      version: 4.7,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const r = {};
    r.uuid = this.uuid, r.type = this.type, this.name !== "" && (r.name = this.name), this.castShadow === !0 && (r.castShadow = !0), this.receiveShadow === !0 && (r.receiveShadow = !0), this.visible === !1 && (r.visible = !1), this.frustumCulled === !1 && (r.frustumCulled = !1), this.renderOrder !== 0 && (r.renderOrder = this.renderOrder), this.static !== !1 && (r.static = this.static), Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), this.pivot !== null && (r.pivot = this.pivot.toArray()), this.matrixAutoUpdate === !1 && (r.matrixAutoUpdate = !1), this.morphTargetDictionary !== void 0 && (r.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (r.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (r.type = "InstancedMesh", r.count = this.count, r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.geometryInfo = this._geometryInfo.map((a) => ({
      ...a,
      boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0,
      boundingSphere: a.boundingSphere ? a.boundingSphere.toJSON() : void 0
    })), r.instanceInfo = this._instanceInfo.map((a) => ({ ...a })), r.availableInstanceIds = this._availableInstanceIds.slice(), r.availableGeometryIds = this._availableGeometryIds.slice(), r.nextIndexStart = this._nextIndexStart, r.nextVertexStart = this._nextVertexStart, r.geometryCount = this._geometryCount, r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.matricesTexture = this._matricesTexture.toJSON(e), r.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (r.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (r.boundingBox = this.boundingBox.toJSON()));
    function s(a, c) {
      return a[c.uuid] === void 0 && (a[c.uuid] = c.toJSON(e)), c.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (r.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      r.geometry = s(e.geometries, this.geometry);
      const a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        const c = a.shapes;
        if (Array.isArray(c))
          for (let l = 0, d = c.length; l < d; l++) {
            const f = c[l];
            s(e.shapes, f);
          }
        else
          s(e.shapes, c);
      }
    }
    if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (s(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const a = [];
        for (let c = 0, l = this.material.length; c < l; c++)
          a.push(s(e.materials, this.material[c]));
        r.material = a;
      } else
        r.material = s(e.materials, this.material);
    if (this.children.length > 0) {
      r.children = [];
      for (let a = 0; a < this.children.length; a++)
        r.children.push(this.children[a].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      r.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        const c = this.animations[a];
        r.animations.push(s(e.animations, c));
      }
    }
    if (t) {
      const a = o(e.geometries), c = o(e.materials), l = o(e.textures), d = o(e.images), f = o(e.shapes), u = o(e.skeletons), m = o(e.animations), _ = o(e.nodes);
      a.length > 0 && (n.geometries = a), c.length > 0 && (n.materials = c), l.length > 0 && (n.textures = l), d.length > 0 && (n.images = d), f.length > 0 && (n.shapes = f), u.length > 0 && (n.skeletons = u), m.length > 0 && (n.animations = m), _.length > 0 && (n.nodes = _);
    }
    return n.object = r, n;
    function o(a) {
      const c = [];
      for (const l in a) {
        const d = a[l];
        delete d.metadata, c.push(d);
      }
      return c;
    }
  }
  /**
   * Returns a new 3D object with copied values from this instance.
   *
   * @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are also cloned.
   * @return {Object3D} A clone of this instance.
   */
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  /**
   * Copies the values of the given 3D object to this instance.
   *
   * @param {Object3D} source - The 3D object to copy.
   * @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are cloned.
   * @return {Object3D} A reference to this instance.
   */
  copy(e, t = !0) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = e.pivot !== null ? e.pivot.clone() : null, this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === !0)
      for (let n = 0; n < e.children.length; n++) {
        const r = e.children[n];
        this.add(r.clone());
      }
    return this;
  }
}
Jt.DEFAULT_UP = /* @__PURE__ */ new G(0, 1, 0);
Jt.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
class lr extends Jt {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const zu = { type: "move" };
class fs {
  /**
   * Constructs a new XR controller.
   */
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  /**
   * Returns a group representing the hand space of the XR controller.
   *
   * @return {Group} A group representing the hand space of the XR controller.
   */
  getHandSpace() {
    return this._hand === null && (this._hand = new lr(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  /**
   * Returns a group representing the target ray space of the XR controller.
   *
   * @return {Group} A group representing the target ray space of the XR controller.
   */
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new lr(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new G(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new G()), this._targetRay;
  }
  /**
   * Returns a group representing the grip space of the XR controller.
   *
   * @return {Group} A group representing the grip space of the XR controller.
   */
  getGripSpace() {
    return this._grip === null && (this._grip = new lr(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new G(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new G(), this._grip.eventsEnabled = !1), this._grip;
  }
  /**
   * Dispatches the given event to the groups representing
   * the different coordinate spaces of the XR controller.
   *
   * @param {Object} event - The event to dispatch.
   * @return {WebXRController} A reference to this instance.
   */
  dispatchEvent(e) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
  }
  /**
   * Connects the controller with the given XR input source.
   *
   * @param {XRInputSource} inputSource - The input source.
   * @return {WebXRController} A reference to this instance.
   */
  connect(e) {
    if (e && e.hand) {
      const t = this._hand;
      if (t)
        for (const n of e.hand.values())
          this._getHandJoint(t, n);
    }
    return this.dispatchEvent({ type: "connected", data: e }), this;
  }
  /**
   * Disconnects the controller from the given XR input source.
   *
   * @param {XRInputSource} inputSource - The input source.
   * @return {WebXRController} A reference to this instance.
   */
  disconnect(e) {
    return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  /**
   * Updates the controller with the given input source, XR frame and reference space.
   * This updates the transformations of the groups that represent the different
   * coordinate systems of the controller.
   *
   * @param {XRInputSource} inputSource - The input source.
   * @param {XRFrame} frame - The XR frame.
   * @param {XRReferenceSpace} referenceSpace - The reference space.
   * @return {WebXRController} A reference to this instance.
   */
  update(e, t, n) {
    let r = null, s = null, o = null;
    const a = this._targetRay, c = this._grip, l = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (l && e.hand) {
        o = !0;
        for (const y of e.hand.values()) {
          const p = t.getJointPose(y, n), g = this._getHandJoint(l, y);
          p !== null && (g.matrix.fromArray(p.transform.matrix), g.matrix.decompose(g.position, g.rotation, g.scale), g.matrixWorldNeedsUpdate = !0, g.jointRadius = p.radius), g.visible = p !== null;
        }
        const d = l.joints["index-finger-tip"], f = l.joints["thumb-tip"], u = d.position.distanceTo(f.position), m = 0.02, _ = 5e-3;
        l.inputState.pinching && u > m + _ ? (l.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: e.handedness,
          target: this
        })) : !l.inputState.pinching && u <= m - _ && (l.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: e.handedness,
          target: this
        }));
      } else
        c !== null && e.gripSpace && (s = t.getPose(e.gripSpace, n), s !== null && (c.matrix.fromArray(s.transform.matrix), c.matrix.decompose(c.position, c.rotation, c.scale), c.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (c.hasLinearVelocity = !0, c.linearVelocity.copy(s.linearVelocity)) : c.hasLinearVelocity = !1, s.angularVelocity ? (c.hasAngularVelocity = !0, c.angularVelocity.copy(s.angularVelocity)) : c.hasAngularVelocity = !1, c.eventsEnabled && c.dispatchEvent({
          type: "gripUpdated",
          data: e,
          target: this
        })));
      a !== null && (r = t.getPose(e.targetRaySpace, n), r === null && s !== null && (r = s), r !== null && (a.matrix.fromArray(r.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (a.hasLinearVelocity = !0, a.linearVelocity.copy(r.linearVelocity)) : a.hasLinearVelocity = !1, r.angularVelocity ? (a.hasAngularVelocity = !0, a.angularVelocity.copy(r.angularVelocity)) : a.hasAngularVelocity = !1, this.dispatchEvent(zu)));
    }
    return a !== null && (a.visible = r !== null), c !== null && (c.visible = s !== null), l !== null && (l.visible = o !== null), this;
  }
  /**
   * Returns a group representing the hand joint for the given input joint.
   *
   * @private
   * @param {Group} hand - The group representing the hand space.
   * @param {XRJointSpace} inputjoint - The hand joint data.
   * @return {Group} A group representing the hand joint for the given input joint.
   */
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      const n = new lr();
      n.matrixAutoUpdate = !1, n.visible = !1, e.joints[t.jointName] = n, e.add(n);
    }
    return e.joints[t.jointName];
  }
}
const ec = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, Hn = { h: 0, s: 0, l: 0 }, cr = { h: 0, s: 0, l: 0 };
function ds(i, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? i + (e - i) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? i + (e - i) * 6 * (2 / 3 - t) : i;
}
class lt {
  /**
   * Constructs a new color.
   *
   * Note that standard method of specifying color in three.js is with a hexadecimal triplet,
   * and that method is used throughout the rest of the documentation.
   *
   * @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
   * not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
   * @param {number} [g] - The green component.
   * @param {number} [b] - The blue component.
   */
  constructor(e, t, n) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
  }
  /**
   * Sets the colors's components from the given values.
   *
   * @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
   * not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
   * @param {number} [g] - The green component.
   * @param {number} [b] - The blue component.
   * @return {Color} A reference to this color.
   */
  set(e, t, n) {
    if (t === void 0 && n === void 0) {
      const r = e;
      r && r.isColor ? this.copy(r) : typeof r == "number" ? this.setHex(r) : typeof r == "string" && this.setStyle(r);
    } else
      this.setRGB(e, t, n);
    return this;
  }
  /**
   * Sets the colors's components to the given scalar value.
   *
   * @param {number} scalar - The scalar value.
   * @return {Color} A reference to this color.
   */
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  /**
   * Sets this color from a hexadecimal value.
   *
   * @param {number} hex - The hexadecimal value.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setHex(e, t = Zt) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, st.colorSpaceToWorking(this, t), this;
  }
  /**
   * Sets this color from RGB values.
   *
   * @param {number} r - Red channel value between `0.0` and `1.0`.
   * @param {number} g - Green channel value between `0.0` and `1.0`.
   * @param {number} b - Blue channel value between `0.0` and `1.0`.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setRGB(e, t, n, r = st.workingColorSpace) {
    return this.r = e, this.g = t, this.b = n, st.colorSpaceToWorking(this, r), this;
  }
  /**
   * Sets this color from RGB values.
   *
   * @param {number} h - Hue value between `0.0` and `1.0`.
   * @param {number} s - Saturation value between `0.0` and `1.0`.
   * @param {number} l - Lightness value between `0.0` and `1.0`.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setHSL(e, t, n, r = st.workingColorSpace) {
    if (e = Au(e, 1), t = nt(t, 0, 1), n = nt(n, 0, 1), t === 0)
      this.r = this.g = this.b = n;
    else {
      const s = n <= 0.5 ? n * (1 + t) : n + t - n * t, o = 2 * n - s;
      this.r = ds(o, s, e + 1 / 3), this.g = ds(o, s, e), this.b = ds(o, s, e - 1 / 3);
    }
    return st.colorSpaceToWorking(this, r), this;
  }
  /**
   * Sets this color from a CSS-style string. For example, `rgb(250, 0,0)`,
   * `rgb(100%, 0%, 0%)`, `hsl(0, 100%, 50%)`, `#ff0000`, `#f00`, or `red` ( or
   * any [X11 color name](https://en.wikipedia.org/wiki/X11_color_names#Color_name_chart) -
   * all 140 color names are supported).
   *
   * @param {string} style - Color as a CSS-style string.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setStyle(e, t = Zt) {
    function n(s) {
      s !== void 0 && parseFloat(s) < 1 && Ve("Color: Alpha component of " + e + " will be ignored.");
    }
    let r;
    if (r = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let s;
      const o = r[1], a = r[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (s = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(s[4]), this.setRGB(
              Math.min(255, parseInt(s[1], 10)) / 255,
              Math.min(255, parseInt(s[2], 10)) / 255,
              Math.min(255, parseInt(s[3], 10)) / 255,
              t
            );
          if (s = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(s[4]), this.setRGB(
              Math.min(100, parseInt(s[1], 10)) / 100,
              Math.min(100, parseInt(s[2], 10)) / 100,
              Math.min(100, parseInt(s[3], 10)) / 100,
              t
            );
          break;
        case "hsl":
        case "hsla":
          if (s = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(s[4]), this.setHSL(
              parseFloat(s[1]) / 360,
              parseFloat(s[2]) / 100,
              parseFloat(s[3]) / 100,
              t
            );
          break;
        default:
          Ve("Color: Unknown color model " + e);
      }
    } else if (r = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      const s = r[1], o = s.length;
      if (o === 3)
        return this.setRGB(
          parseInt(s.charAt(0), 16) / 15,
          parseInt(s.charAt(1), 16) / 15,
          parseInt(s.charAt(2), 16) / 15,
          t
        );
      if (o === 6)
        return this.setHex(parseInt(s, 16), t);
      Ve("Color: Invalid hex color " + e);
    } else if (e && e.length > 0)
      return this.setColorName(e, t);
    return this;
  }
  /**
   * Sets this color from a color name. Faster than {@link Color#setStyle} if
   * you don't need the other CSS-style formats.
   *
   * For convenience, the list of names is exposed in `Color.NAMES` as a hash.
   * ```js
   * Color.NAMES.aliceblue // returns 0xF0F8FF
   * ```
   *
   * @param {string} style - The color name.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setColorName(e, t = Zt) {
    const n = ec[e.toLowerCase()];
    return n !== void 0 ? this.setHex(n, t) : Ve("Color: Unknown color " + e), this;
  }
  /**
   * Returns a new color with copied values from this instance.
   *
   * @return {Color} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  /**
   * Copies the values of the given color to this instance.
   *
   * @param {Color} color - The color to copy.
   * @return {Color} A reference to this color.
   */
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  /**
   * Copies the given color into this color, and then converts this color from
   * `SRGBColorSpace` to `LinearSRGBColorSpace`.
   *
   * @param {Color} color - The color to copy/convert.
   * @return {Color} A reference to this color.
   */
  copySRGBToLinear(e) {
    return this.r = Nn(e.r), this.g = Nn(e.g), this.b = Nn(e.b), this;
  }
  /**
   * Copies the given color into this color, and then converts this color from
   * `LinearSRGBColorSpace` to `SRGBColorSpace`.
   *
   * @param {Color} color - The color to copy/convert.
   * @return {Color} A reference to this color.
   */
  copyLinearToSRGB(e) {
    return this.r = Di(e.r), this.g = Di(e.g), this.b = Di(e.b), this;
  }
  /**
   * Converts this color from `SRGBColorSpace` to `LinearSRGBColorSpace`.
   *
   * @return {Color} A reference to this color.
   */
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  /**
   * Converts this color from `LinearSRGBColorSpace` to `SRGBColorSpace`.
   *
   * @return {Color} A reference to this color.
   */
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  /**
   * Returns the hexadecimal value of this color.
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {number} The hexadecimal value.
   */
  getHex(e = Zt) {
    return st.workingToColorSpace(zt.copy(this), e), Math.round(nt(zt.r * 255, 0, 255)) * 65536 + Math.round(nt(zt.g * 255, 0, 255)) * 256 + Math.round(nt(zt.b * 255, 0, 255));
  }
  /**
   * Returns the hexadecimal value of this color as a string (for example, 'FFFFFF').
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {string} The hexadecimal value as a string.
   */
  getHexString(e = Zt) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  /**
   * Converts the colors RGB values into the HSL format and stores them into the
   * given target object.
   *
   * @param {{h:number,s:number,l:number}} target - The target object that is used to store the method's result.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {{h:number,s:number,l:number}} The HSL representation of this color.
   */
  getHSL(e, t = st.workingColorSpace) {
    st.workingToColorSpace(zt.copy(this), t);
    const n = zt.r, r = zt.g, s = zt.b, o = Math.max(n, r, s), a = Math.min(n, r, s);
    let c, l;
    const d = (a + o) / 2;
    if (a === o)
      c = 0, l = 0;
    else {
      const f = o - a;
      switch (l = d <= 0.5 ? f / (o + a) : f / (2 - o - a), o) {
        case n:
          c = (r - s) / f + (r < s ? 6 : 0);
          break;
        case r:
          c = (s - n) / f + 2;
          break;
        case s:
          c = (n - r) / f + 4;
          break;
      }
      c /= 6;
    }
    return e.h = c, e.s = l, e.l = d, e;
  }
  /**
   * Returns the RGB values of this color and stores them into the given target object.
   *
   * @param {Color} target - The target color that is used to store the method's result.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} The RGB representation of this color.
   */
  getRGB(e, t = st.workingColorSpace) {
    return st.workingToColorSpace(zt.copy(this), t), e.r = zt.r, e.g = zt.g, e.b = zt.b, e;
  }
  /**
   * Returns the value of this color as a CSS style string. Example: `rgb(255,0,0)`.
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {string} The CSS representation of this color.
   */
  getStyle(e = Zt) {
    st.workingToColorSpace(zt.copy(this), e);
    const t = zt.r, n = zt.g, r = zt.b;
    return e !== Zt ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(r * 255)})`;
  }
  /**
   * Adds the given HSL values to this color's values.
   * Internally, this converts the color's RGB values to HSL, adds HSL
   * and then converts the color back to RGB.
   *
   * @param {number} h - Hue value between `0.0` and `1.0`.
   * @param {number} s - Saturation value between `0.0` and `1.0`.
   * @param {number} l - Lightness value between `0.0` and `1.0`.
   * @return {Color} A reference to this color.
   */
  offsetHSL(e, t, n) {
    return this.getHSL(Hn), this.setHSL(Hn.h + e, Hn.s + t, Hn.l + n);
  }
  /**
   * Adds the RGB values of the given color to the RGB values of this color.
   *
   * @param {Color} color - The color to add.
   * @return {Color} A reference to this color.
   */
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  /**
   * Adds the RGB values of the given colors and stores the result in this instance.
   *
   * @param {Color} color1 - The first color.
   * @param {Color} color2 - The second color.
   * @return {Color} A reference to this color.
   */
  addColors(e, t) {
    return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
  }
  /**
   * Adds the given scalar value to the RGB values of this color.
   *
   * @param {number} s - The scalar to add.
   * @return {Color} A reference to this color.
   */
  addScalar(e) {
    return this.r += e, this.g += e, this.b += e, this;
  }
  /**
   * Subtracts the RGB values of the given color from the RGB values of this color.
   *
   * @param {Color} color - The color to subtract.
   * @return {Color} A reference to this color.
   */
  sub(e) {
    return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
  }
  /**
   * Multiplies the RGB values of the given color with the RGB values of this color.
   *
   * @param {Color} color - The color to multiply.
   * @return {Color} A reference to this color.
   */
  multiply(e) {
    return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
  }
  /**
   * Multiplies the given scalar value with the RGB values of this color.
   *
   * @param {number} s - The scalar to multiply.
   * @return {Color} A reference to this color.
   */
  multiplyScalar(e) {
    return this.r *= e, this.g *= e, this.b *= e, this;
  }
  /**
   * Linearly interpolates this color's RGB values toward the RGB values of the
   * given color. The alpha argument can be thought of as the ratio between
   * the two colors, where `0.0` is this color and `1.0` is the first argument.
   *
   * @param {Color} color - The color to converge on.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerp(e, t) {
    return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
  }
  /**
   * Linearly interpolates between the given colors and stores the result in this instance.
   * The alpha argument can be thought of as the ratio between the two colors, where `0.0`
   * is the first and `1.0` is the second color.
   *
   * @param {Color} color1 - The first color.
   * @param {Color} color2 - The second color.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerpColors(e, t, n) {
    return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
  }
  /**
   * Linearly interpolates this color's HSL values toward the HSL values of the
   * given color. It differs from {@link Color#lerp} by not interpolating straight
   * from one color to the other, but instead going through all the hues in between
   * those two colors. The alpha argument can be thought of as the ratio between
   * the two colors, where 0.0 is this color and 1.0 is the first argument.
   *
   * @param {Color} color - The color to converge on.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerpHSL(e, t) {
    this.getHSL(Hn), e.getHSL(cr);
    const n = ss(Hn.h, cr.h, t), r = ss(Hn.s, cr.s, t), s = ss(Hn.l, cr.l, t);
    return this.setHSL(n, r, s), this;
  }
  /**
   * Sets the color's RGB components from the given 3D vector.
   *
   * @param {Vector3} v - The vector to set.
   * @return {Color} A reference to this color.
   */
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  /**
   * Transforms this color with the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix.
   * @return {Color} A reference to this color.
   */
  applyMatrix3(e) {
    const t = this.r, n = this.g, r = this.b, s = e.elements;
    return this.r = s[0] * t + s[3] * n + s[6] * r, this.g = s[1] * t + s[4] * n + s[7] * r, this.b = s[2] * t + s[5] * n + s[8] * r, this;
  }
  /**
   * Returns `true` if this color is equal with the given one.
   *
   * @param {Color} c - The color to test for equality.
   * @return {boolean} Whether this bounding color is equal with the given one.
   */
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  /**
   * Sets this color's RGB components from the given array.
   *
   * @param {Array<number>} array - An array holding the RGB values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Color} A reference to this color.
   */
  fromArray(e, t = 0) {
    return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
  }
  /**
   * Writes the RGB components of this color to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the color components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The color components.
   */
  toArray(e = [], t = 0) {
    return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
  }
  /**
   * Sets the components of this color from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding color data.
   * @param {number} index - The index into the attribute.
   * @return {Color} A reference to this color.
   */
  fromBufferAttribute(e, t) {
    return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
  }
  /**
   * This methods defines the serialization result of this class. Returns the color
   * as a hexadecimal value.
   *
   * @return {number} The hexadecimal value.
   */
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const zt = /* @__PURE__ */ new lt();
lt.NAMES = ec;
class tc extends Jt {
  /**
   * Constructs a new scene.
   */
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new fi(), this.environmentIntensity = 1, this.environmentRotation = new fi(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(e, t) {
    return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.fog !== null && (t.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (t.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (t.object.backgroundIntensity = this.backgroundIntensity), t.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (t.object.environmentIntensity = this.environmentIntensity), t.object.environmentRotation = this.environmentRotation.toArray(), t;
  }
}
const sn = /* @__PURE__ */ new G(), wn = /* @__PURE__ */ new G(), hs = /* @__PURE__ */ new G(), Rn = /* @__PURE__ */ new G(), Si = /* @__PURE__ */ new G(), Mi = /* @__PURE__ */ new G(), Pa = /* @__PURE__ */ new G(), ps = /* @__PURE__ */ new G(), ms = /* @__PURE__ */ new G(), gs = /* @__PURE__ */ new G(), vs = /* @__PURE__ */ new bt(), _s = /* @__PURE__ */ new bt(), xs = /* @__PURE__ */ new bt();
class un {
  /**
   * Constructs a new triangle.
   *
   * @param {Vector3} [a=(0,0,0)] - The first corner of the triangle.
   * @param {Vector3} [b=(0,0,0)] - The second corner of the triangle.
   * @param {Vector3} [c=(0,0,0)] - The third corner of the triangle.
   */
  constructor(e = new G(), t = new G(), n = new G()) {
    this.a = e, this.b = t, this.c = n;
  }
  /**
   * Computes the normal vector of a triangle.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's normal.
   */
  static getNormal(e, t, n, r) {
    r.subVectors(n, t), sn.subVectors(e, t), r.cross(sn);
    const s = r.lengthSq();
    return s > 0 ? r.multiplyScalar(1 / Math.sqrt(s)) : r.set(0, 0, 0);
  }
  /**
   * Computes a barycentric coordinates from the given vector.
   * Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The barycentric coordinates for the given point
   */
  static getBarycoord(e, t, n, r, s) {
    sn.subVectors(r, t), wn.subVectors(n, t), hs.subVectors(e, t);
    const o = sn.dot(sn), a = sn.dot(wn), c = sn.dot(hs), l = wn.dot(wn), d = wn.dot(hs), f = o * l - a * a;
    if (f === 0)
      return s.set(0, 0, 0), null;
    const u = 1 / f, m = (l * c - a * d) * u, _ = (o * d - a * c) * u;
    return s.set(1 - m - _, _, m);
  }
  /**
   * Returns `true` if the given point, when projected onto the plane of the
   * triangle, lies within the triangle.
   *
   * @param {Vector3} point - The point in 3D space to test.
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @return {boolean} Whether the given point, when projected onto the plane of the
   * triangle, lies within the triangle or not.
   */
  static containsPoint(e, t, n, r) {
    return this.getBarycoord(e, t, n, r, Rn) === null ? !1 : Rn.x >= 0 && Rn.y >= 0 && Rn.x + Rn.y <= 1;
  }
  /**
   * Computes the value barycentrically interpolated for the given point on the
   * triangle. Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - Position of interpolated point.
   * @param {Vector3} p1 - The first corner of the triangle.
   * @param {Vector3} p2 - The second corner of the triangle.
   * @param {Vector3} p3 - The third corner of the triangle.
   * @param {Vector3} v1 - Value to interpolate of first vertex.
   * @param {Vector3} v2 - Value to interpolate of second vertex.
   * @param {Vector3} v3 - Value to interpolate of third vertex.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The interpolated value.
   */
  static getInterpolation(e, t, n, r, s, o, a, c) {
    return this.getBarycoord(e, t, n, r, Rn) === null ? (c.x = 0, c.y = 0, "z" in c && (c.z = 0), "w" in c && (c.w = 0), null) : (c.setScalar(0), c.addScaledVector(s, Rn.x), c.addScaledVector(o, Rn.y), c.addScaledVector(a, Rn.z), c);
  }
  /**
   * Computes the value barycentrically interpolated for the given attribute and indices.
   *
   * @param {BufferAttribute} attr - The attribute to interpolate.
   * @param {number} i1 - Index of first vertex.
   * @param {number} i2 - Index of second vertex.
   * @param {number} i3 - Index of third vertex.
   * @param {Vector3} barycoord - The barycoordinate value to use to interpolate.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The interpolated attribute value.
   */
  static getInterpolatedAttribute(e, t, n, r, s, o) {
    return vs.setScalar(0), _s.setScalar(0), xs.setScalar(0), vs.fromBufferAttribute(e, t), _s.fromBufferAttribute(e, n), xs.fromBufferAttribute(e, r), o.setScalar(0), o.addScaledVector(vs, s.x), o.addScaledVector(_s, s.y), o.addScaledVector(xs, s.z), o;
  }
  /**
   * Returns `true` if the triangle is oriented towards the given direction.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} direction - The (normalized) direction vector.
   * @return {boolean} Whether the triangle is oriented towards the given direction or not.
   */
  static isFrontFacing(e, t, n, r) {
    return sn.subVectors(n, t), wn.subVectors(e, t), sn.cross(wn).dot(r) < 0;
  }
  /**
   * Sets the triangle's vertices by copying the given values.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  set(e, t, n) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
  }
  /**
   * Sets the triangle's vertices by copying the given array values.
   *
   * @param {Array<Vector3>} points - An array with 3D points.
   * @param {number} i0 - The array index representing the first corner of the triangle.
   * @param {number} i1 - The array index representing the second corner of the triangle.
   * @param {number} i2 - The array index representing the third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  setFromPointsAndIndices(e, t, n, r) {
    return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[r]), this;
  }
  /**
   * Sets the triangle's vertices by copying the given attribute values.
   *
   * @param {BufferAttribute} attribute - A buffer attribute with 3D points data.
   * @param {number} i0 - The attribute index representing the first corner of the triangle.
   * @param {number} i1 - The attribute index representing the second corner of the triangle.
   * @param {number} i2 - The attribute index representing the third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  setFromAttributeAndIndices(e, t, n, r) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, r), this;
  }
  /**
   * Returns a new triangle with copied values from this instance.
   *
   * @return {Triangle} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given triangle to this instance.
   *
   * @param {Triangle} triangle - The triangle to copy.
   * @return {Triangle} A reference to this triangle.
   */
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  /**
   * Computes the area of the triangle.
   *
   * @return {number} The triangle's area.
   */
  getArea() {
    return sn.subVectors(this.c, this.b), wn.subVectors(this.a, this.b), sn.cross(wn).length() * 0.5;
  }
  /**
   * Computes the midpoint of the triangle.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's midpoint.
   */
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  /**
   * Computes the normal of the triangle.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's normal.
   */
  getNormal(e) {
    return un.getNormal(this.a, this.b, this.c, e);
  }
  /**
   * Computes a plane the triangle lies within.
   *
   * @param {Plane} target - The target vector that is used to store the method's result.
   * @return {Plane} The plane the triangle lies within.
   */
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  /**
   * Computes a barycentric coordinates from the given vector.
   * Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The barycentric coordinates for the given point
   */
  getBarycoord(e, t) {
    return un.getBarycoord(e, this.a, this.b, this.c, t);
  }
  /**
   * Computes the value barycentrically interpolated for the given point on the
   * triangle. Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - Position of interpolated point.
   * @param {Vector3} v1 - Value to interpolate of first vertex.
   * @param {Vector3} v2 - Value to interpolate of second vertex.
   * @param {Vector3} v3 - Value to interpolate of third vertex.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The interpolated value.
   */
  getInterpolation(e, t, n, r, s) {
    return un.getInterpolation(e, this.a, this.b, this.c, t, n, r, s);
  }
  /**
   * Returns `true` if the given point, when projected onto the plane of the
   * triangle, lies within the triangle.
   *
   * @param {Vector3} point - The point in 3D space to test.
   * @return {boolean} Whether the given point, when projected onto the plane of the
   * triangle, lies within the triangle or not.
   */
  containsPoint(e) {
    return un.containsPoint(e, this.a, this.b, this.c);
  }
  /**
   * Returns `true` if the triangle is oriented towards the given direction.
   *
   * @param {Vector3} direction - The (normalized) direction vector.
   * @return {boolean} Whether the triangle is oriented towards the given direction or not.
   */
  isFrontFacing(e) {
    return un.isFrontFacing(this.a, this.b, this.c, e);
  }
  /**
   * Returns `true` if this triangle intersects with the given box.
   *
   * @param {Box3} box - The box to intersect.
   * @return {boolean} Whether this triangle intersects with the given box or not.
   */
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  /**
   * Returns the closest point on the triangle to the given point.
   *
   * @param {Vector3} p - The point to compute the closest point for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The closest point on the triangle.
   */
  closestPointToPoint(e, t) {
    const n = this.a, r = this.b, s = this.c;
    let o, a;
    Si.subVectors(r, n), Mi.subVectors(s, n), ps.subVectors(e, n);
    const c = Si.dot(ps), l = Mi.dot(ps);
    if (c <= 0 && l <= 0)
      return t.copy(n);
    ms.subVectors(e, r);
    const d = Si.dot(ms), f = Mi.dot(ms);
    if (d >= 0 && f <= d)
      return t.copy(r);
    const u = c * f - d * l;
    if (u <= 0 && c >= 0 && d <= 0)
      return o = c / (c - d), t.copy(n).addScaledVector(Si, o);
    gs.subVectors(e, s);
    const m = Si.dot(gs), _ = Mi.dot(gs);
    if (_ >= 0 && m <= _)
      return t.copy(s);
    const y = m * l - c * _;
    if (y <= 0 && l >= 0 && _ <= 0)
      return a = l / (l - _), t.copy(n).addScaledVector(Mi, a);
    const p = d * _ - m * f;
    if (p <= 0 && f - d >= 0 && m - _ >= 0)
      return Pa.subVectors(s, r), a = (f - d) / (f - d + (m - _)), t.copy(r).addScaledVector(Pa, a);
    const g = 1 / (p + y + u);
    return o = y * g, a = u * g, t.copy(n).addScaledVector(Si, o).addScaledVector(Mi, a);
  }
  /**
   * Returns `true` if this triangle is equal with the given one.
   *
   * @param {Triangle} triangle - The triangle to test for equality.
   * @return {boolean} Whether this triangle is equal with the given one.
   */
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
class tr {
  /**
   * Constructs a new bounding box.
   *
   * @param {Vector3} [min=(Infinity,Infinity,Infinity)] - A vector representing the lower boundary of the box.
   * @param {Vector3} [max=(-Infinity,-Infinity,-Infinity)] - A vector representing the upper boundary of the box.
   */
  constructor(e = new G(1 / 0, 1 / 0, 1 / 0), t = new G(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = e, this.max = t;
  }
  /**
   * Sets the lower and upper boundaries of this box.
   * Please note that this method only copies the values from the given objects.
   *
   * @param {Vector3} min - The lower boundary of the box.
   * @param {Vector3} max - The upper boundary of the box.
   * @return {Box3} A reference to this bounding box.
   */
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given array.
   *
   * @param {Array<number>} array - An array holding 3D position data.
   * @return {Box3} A reference to this bounding box.
   */
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t += 3)
      this.expandByPoint(on.fromArray(e, t));
    return this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - A buffer attribute holding 3D position data.
   * @return {Box3} A reference to this bounding box.
   */
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, n = e.count; t < n; t++)
      this.expandByPoint(on.fromBufferAttribute(e, t));
    return this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given array.
   *
   * @param {Array<Vector3>} points - An array holding 3D position data as instances of {@link Vector3}.
   * @return {Box3} A reference to this bounding box.
   */
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t++)
      this.expandByPoint(e[t]);
    return this;
  }
  /**
   * Centers this box on the given center vector and sets this box's width, height and
   * depth to the given size values.
   *
   * @param {Vector3} center - The center of the box.
   * @param {Vector3} size - The x, y and z dimensions of the box.
   * @return {Box3} A reference to this bounding box.
   */
  setFromCenterAndSize(e, t) {
    const n = on.copy(t).multiplyScalar(0.5);
    return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
  }
  /**
   * Computes the world-axis-aligned bounding box for the given 3D object
   * (including its children), accounting for the object's, and children's,
   * world transforms. The function may result in a larger box than strictly necessary.
   *
   * Note: To compute the correct bounding box, make sure the given 3D object
   * has an up-to-date world matrix that reflects the current transformation of its
   * ancestor nodes. Call `object.updateWorldMatrix( true, false )` beforehand if
   * you're unsure.
   *
   * @param {Object3D} object - The 3D object to compute the bounding box for.
   * @param {boolean} [precise=false] - If set to `true`, the method computes the smallest
   * world-axis-aligned bounding box at the expense of more computation.
   * @return {Box3} A reference to this bounding box.
   */
  setFromObject(e, t = !1) {
    return this.makeEmpty(), this.expandByObject(e, t);
  }
  /**
   * Returns a new box with copied values from this instance.
   *
   * @return {Box3} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given box to this instance.
   *
   * @param {Box3} box - The box to copy.
   * @return {Box3} A reference to this bounding box.
   */
  copy(e) {
    return this.min.copy(e.min), this.max.copy(e.max), this;
  }
  /**
   * Makes this box empty which means in encloses a zero space in 3D.
   *
   * @return {Box3} A reference to this bounding box.
   */
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  /**
   * Returns true if this box includes zero points within its bounds.
   * Note that a box with equal lower and upper bounds still includes one
   * point, the one both bounds share.
   *
   * @return {boolean} Whether this box is empty or not.
   */
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  /**
   * Returns the center point of this box.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The center point.
   */
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  /**
   * Returns the dimensions of this box.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The size.
   */
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  /**
   * Expands the boundaries of this box to include the given point.
   *
   * @param {Vector3} point - The point that should be included by the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByPoint(e) {
    return this.min.min(e), this.max.max(e), this;
  }
  /**
   * Expands this box equilaterally by the given vector. The width of this
   * box will be expanded by the x component of the vector in both
   * directions. The height of this box will be expanded by the y component of
   * the vector in both directions. The depth of this box will be
   * expanded by the z component of the vector in both directions.
   *
   * @param {Vector3} vector - The vector that should expand the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByVector(e) {
    return this.min.sub(e), this.max.add(e), this;
  }
  /**
   * Expands each dimension of the box by the given scalar. If negative, the
   * dimensions of the box will be contracted.
   *
   * @param {number} scalar - The scalar value that should expand the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByScalar(e) {
    return this.min.addScalar(-e), this.max.addScalar(e), this;
  }
  /**
   * Expands the boundaries of this box to include the given 3D object and
   * its children, accounting for the object's, and children's, world
   * transforms. The function may result in a larger box than strictly
   * necessary (unless the precise parameter is set to true).
   *
   * @param {Object3D} object - The 3D object that should expand the bounding box.
   * @param {boolean} precise - If set to `true`, the method expands the bounding box
   * as little as necessary at the expense of more computation.
   * @return {Box3} A reference to this bounding box.
   */
  expandByObject(e, t = !1) {
    e.updateWorldMatrix(!1, !1);
    const n = e.geometry;
    if (n !== void 0) {
      const s = n.getAttribute("position");
      if (t === !0 && s !== void 0 && e.isInstancedMesh !== !0)
        for (let o = 0, a = s.count; o < a; o++)
          e.isMesh === !0 ? e.getVertexPosition(o, on) : on.fromBufferAttribute(s, o), on.applyMatrix4(e.matrixWorld), this.expandByPoint(on);
      else
        e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), ur.copy(e.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), ur.copy(n.boundingBox)), ur.applyMatrix4(e.matrixWorld), this.union(ur);
    }
    const r = e.children;
    for (let s = 0, o = r.length; s < o; s++)
      this.expandByObject(r[s], t);
    return this;
  }
  /**
   * Returns `true` if the given point lies within or on the boundaries of this box.
   *
   * @param {Vector3} point - The point to test.
   * @return {boolean} Whether the bounding box contains the given point or not.
   */
  containsPoint(e) {
    return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
  }
  /**
   * Returns `true` if this bounding box includes the entirety of the given bounding box.
   * If this box and the given one are identical, this function also returns `true`.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the bounding box contains the given bounding box or not.
   */
  containsBox(e) {
    return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
  }
  /**
   * Returns a point as a proportion of this box's width, height and depth.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} A point as a proportion of this box's width, height and depth.
   */
  getParameter(e, t) {
    return t.set(
      (e.x - this.min.x) / (this.max.x - this.min.x),
      (e.y - this.min.y) / (this.max.y - this.min.y),
      (e.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  /**
   * Returns `true` if the given bounding box intersects with this bounding box.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the given bounding box intersects with this bounding box.
   */
  intersectsBox(e) {
    return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
  }
  /**
   * Returns `true` if the given bounding sphere intersects with this bounding box.
   *
   * @param {Sphere} sphere - The bounding sphere to test.
   * @return {boolean} Whether the given bounding sphere intersects with this bounding box.
   */
  intersectsSphere(e) {
    return this.clampPoint(e.center, on), on.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  /**
   * Returns `true` if the given plane intersects with this bounding box.
   *
   * @param {Plane} plane - The plane to test.
   * @return {boolean} Whether the given plane intersects with this bounding box.
   */
  intersectsPlane(e) {
    let t, n;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
  }
  /**
   * Returns `true` if the given triangle intersects with this bounding box.
   *
   * @param {Triangle} triangle - The triangle to test.
   * @return {boolean} Whether the given triangle intersects with this bounding box.
   */
  intersectsTriangle(e) {
    if (this.isEmpty())
      return !1;
    this.getCenter(ki), fr.subVectors(this.max, ki), yi.subVectors(e.a, ki), Ei.subVectors(e.b, ki), bi.subVectors(e.c, ki), Wn.subVectors(Ei, yi), qn.subVectors(bi, Ei), jn.subVectors(yi, bi);
    let t = [
      0,
      -Wn.z,
      Wn.y,
      0,
      -qn.z,
      qn.y,
      0,
      -jn.z,
      jn.y,
      Wn.z,
      0,
      -Wn.x,
      qn.z,
      0,
      -qn.x,
      jn.z,
      0,
      -jn.x,
      -Wn.y,
      Wn.x,
      0,
      -qn.y,
      qn.x,
      0,
      -jn.y,
      jn.x,
      0
    ];
    return !Ss(t, yi, Ei, bi, fr) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Ss(t, yi, Ei, bi, fr)) ? !1 : (dr.crossVectors(Wn, qn), t = [dr.x, dr.y, dr.z], Ss(t, yi, Ei, bi, fr));
  }
  /**
   * Clamps the given point within the bounds of this box.
   *
   * @param {Vector3} point - The point to clamp.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The clamped point.
   */
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  /**
   * Returns the euclidean distance from any edge of this box to the specified point. If
   * the given point lies inside of this box, the distance will be `0`.
   *
   * @param {Vector3} point - The point to compute the distance to.
   * @return {number} The euclidean distance.
   */
  distanceToPoint(e) {
    return this.clampPoint(e, on).distanceTo(e);
  }
  /**
   * Returns a bounding sphere that encloses this bounding box.
   *
   * @param {Sphere} target - The target sphere that is used to store the method's result.
   * @return {Sphere} The bounding sphere that encloses this bounding box.
   */
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(on).length() * 0.5), e;
  }
  /**
   * Computes the intersection of this bounding box and the given one, setting the upper
   * bound of this box to the lesser of the two boxes' upper bounds and the
   * lower bound of this box to the greater of the two boxes' lower bounds. If
   * there's no overlap, makes this box empty.
   *
   * @param {Box3} box - The bounding box to intersect with.
   * @return {Box3} A reference to this bounding box.
   */
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  /**
   * Computes the union of this box and another and the given one, setting the upper
   * bound of this box to the greater of the two boxes' upper bounds and the
   * lower bound of this box to the lesser of the two boxes' lower bounds.
   *
   * @param {Box3} box - The bounding box that will be unioned with this instance.
   * @return {Box3} A reference to this bounding box.
   */
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  /**
   * Transforms this bounding box by the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @return {Box3} A reference to this bounding box.
   */
  applyMatrix4(e) {
    return this.isEmpty() ? this : (Cn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Cn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), Cn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Cn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Cn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), Cn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Cn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), Cn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Cn), this);
  }
  /**
   * Adds the given offset to both the upper and lower bounds of this bounding box,
   * effectively moving it in 3D space.
   *
   * @param {Vector3} offset - The offset that should be used to translate the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  /**
   * Returns `true` if this bounding box is equal with the given one.
   *
   * @param {Box3} box - The box to test for equality.
   * @return {boolean} Whether this bounding box is equal with the given one.
   */
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
  /**
   * Returns a serialized structure of the bounding box.
   *
   * @return {Object} Serialized structure with fields representing the object state.
   */
  toJSON() {
    return {
      min: this.min.toArray(),
      max: this.max.toArray()
    };
  }
  /**
   * Returns a serialized structure of the bounding box.
   *
   * @param {Object} json - The serialized json to set the box from.
   * @return {Box3} A reference to this bounding box.
   */
  fromJSON(e) {
    return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
  }
}
const Cn = [
  /* @__PURE__ */ new G(),
  /* @__PURE__ */ new G(),
  /* @__PURE__ */ new G(),
  /* @__PURE__ */ new G(),
  /* @__PURE__ */ new G(),
  /* @__PURE__ */ new G(),
  /* @__PURE__ */ new G(),
  /* @__PURE__ */ new G()
], on = /* @__PURE__ */ new G(), ur = /* @__PURE__ */ new tr(), yi = /* @__PURE__ */ new G(), Ei = /* @__PURE__ */ new G(), bi = /* @__PURE__ */ new G(), Wn = /* @__PURE__ */ new G(), qn = /* @__PURE__ */ new G(), jn = /* @__PURE__ */ new G(), ki = /* @__PURE__ */ new G(), fr = /* @__PURE__ */ new G(), dr = /* @__PURE__ */ new G(), ei = /* @__PURE__ */ new G();
function Ss(i, e, t, n, r) {
  for (let s = 0, o = i.length - 3; s <= o; s += 3) {
    ei.fromArray(i, s);
    const a = r.x * Math.abs(ei.x) + r.y * Math.abs(ei.y) + r.z * Math.abs(ei.z), c = e.dot(ei), l = t.dot(ei), d = n.dot(ei);
    if (Math.max(-Math.max(c, l, d), Math.min(c, l, d)) > a)
      return !1;
  }
  return !0;
}
const Ct = /* @__PURE__ */ new G(), hr = /* @__PURE__ */ new Ue();
let Gu = 0;
class yn extends di {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {TypedArray} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(e, t, n = !1) {
    if (super(), Array.isArray(e))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: Gu++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = n, this.usage = ga, this.updateRanges = [], this.gpuType = _n, this.version = 0;
  }
  /**
   * A callback function that is executed after the renderer has transferred the attribute
   * array data to the GPU.
   */
  onUploadCallback() {
  }
  /**
   * Flag to indicate that this attribute has changed and should be re-sent to
   * the GPU. Set this to `true` when you modify the value of the array.
   *
   * @type {number}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  /**
   * Sets the usage of this buffer attribute.
   *
   * @param {(StaticDrawUsage|DynamicDrawUsage|StreamDrawUsage|StaticReadUsage|DynamicReadUsage|StreamReadUsage|StaticCopyUsage|DynamicCopyUsage|StreamCopyUsage)} value - The usage to set.
   * @return {BufferAttribute} A reference to this buffer attribute.
   */
  setUsage(e) {
    return this.usage = e, this;
  }
  /**
   * Adds a range of data in the data array to be updated on the GPU.
   *
   * @param {number} start - Position at which to start update.
   * @param {number} count - The number of components to update.
   */
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  /**
   * Clears the update ranges.
   */
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  /**
   * Copies the values of the given buffer attribute to this instance.
   *
   * @param {BufferAttribute} source - The buffer attribute to copy.
   * @return {BufferAttribute} A reference to this instance.
   */
  copy(e) {
    return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this;
  }
  /**
   * Copies a vector from the given buffer attribute to this one. The start
   * and destination position in the attribute buffers are represented by the
   * given indices.
   *
   * @param {number} index1 - The destination index into this buffer attribute.
   * @param {BufferAttribute} attribute - The buffer attribute to copy from.
   * @param {number} index2 - The source index into the given buffer attribute.
   * @return {BufferAttribute} A reference to this instance.
   */
  copyAt(e, t, n) {
    e *= this.itemSize, n *= t.itemSize;
    for (let r = 0, s = this.itemSize; r < s; r++)
      this.array[e + r] = t.array[n + r];
    return this;
  }
  /**
   * Copies the given array data into this buffer attribute.
   *
   * @param {(TypedArray|Array)} array - The array to copy.
   * @return {BufferAttribute} A reference to this instance.
   */
  copyArray(e) {
    return this.array.set(e), this;
  }
  /**
   * Applies the given 3x3 matrix to the given attribute. Works with
   * item size `2` and `3`.
   *
   * @param {Matrix3} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyMatrix3(e) {
    if (this.itemSize === 2)
      for (let t = 0, n = this.count; t < n; t++)
        hr.fromBufferAttribute(this, t), hr.applyMatrix3(e), this.setXY(t, hr.x, hr.y);
    else if (this.itemSize === 3)
      for (let t = 0, n = this.count; t < n; t++)
        Ct.fromBufferAttribute(this, t), Ct.applyMatrix3(e), this.setXYZ(t, Ct.x, Ct.y, Ct.z);
    return this;
  }
  /**
   * Applies the given 4x4 matrix to the given attribute. Only works with
   * item size `3`.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyMatrix4(e) {
    for (let t = 0, n = this.count; t < n; t++)
      Ct.fromBufferAttribute(this, t), Ct.applyMatrix4(e), this.setXYZ(t, Ct.x, Ct.y, Ct.z);
    return this;
  }
  /**
   * Applies the given 3x3 normal matrix to the given attribute. Only works with
   * item size `3`.
   *
   * @param {Matrix3} m - The normal matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++)
      Ct.fromBufferAttribute(this, t), Ct.applyNormalMatrix(e), this.setXYZ(t, Ct.x, Ct.y, Ct.z);
    return this;
  }
  /**
   * Applies the given 4x4 matrix to the given attribute. Only works with
   * item size `3` and with direction vectors.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++)
      Ct.fromBufferAttribute(this, t), Ct.transformDirection(e), this.setXYZ(t, Ct.x, Ct.y, Ct.z);
    return this;
  }
  /**
   * Sets the given array data in the buffer attribute.
   *
   * @param {(TypedArray|Array)} value - The array data to set.
   * @param {number} [offset=0] - The offset in this buffer attribute's array.
   * @return {BufferAttribute} A reference to this instance.
   */
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  /**
   * Returns the given component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} component - The component index.
   * @return {number} The returned value.
   */
  getComponent(e, t) {
    let n = this.array[e * this.itemSize + t];
    return this.normalized && (n = Gi(n, this.array)), n;
  }
  /**
   * Sets the given value to the given component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} component - The component index.
   * @param {number} value - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setComponent(e, t, n) {
    return this.normalized && (n = Ht(n, this.array)), this.array[e * this.itemSize + t] = n, this;
  }
  /**
   * Returns the x component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The x component.
   */
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = Gi(t, this.array)), t;
  }
  /**
   * Sets the x component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setX(e, t) {
    return this.normalized && (t = Ht(t, this.array)), this.array[e * this.itemSize] = t, this;
  }
  /**
   * Returns the y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The y component.
   */
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = Gi(t, this.array)), t;
  }
  /**
   * Sets the y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} y - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setY(e, t) {
    return this.normalized && (t = Ht(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
  }
  /**
   * Returns the z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The z component.
   */
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = Gi(t, this.array)), t;
  }
  /**
   * Sets the z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} z - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setZ(e, t) {
    return this.normalized && (t = Ht(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
  }
  /**
   * Returns the w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The w component.
   */
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = Gi(t, this.array)), t;
  }
  /**
   * Sets the w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} w - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setW(e, t) {
    return this.normalized && (t = Ht(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
  }
  /**
   * Sets the x and y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXY(e, t, n) {
    return e *= this.itemSize, this.normalized && (t = Ht(t, this.array), n = Ht(n, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this;
  }
  /**
   * Sets the x, y and z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @param {number} z - The value for the z component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXYZ(e, t, n, r) {
    return e *= this.itemSize, this.normalized && (t = Ht(t, this.array), n = Ht(n, this.array), r = Ht(r, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this;
  }
  /**
   * Sets the x, y, z and w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @param {number} z - The value for the z component to set.
   * @param {number} w - The value for the w component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXYZW(e, t, n, r, s) {
    return e *= this.itemSize, this.normalized && (t = Ht(t, this.array), n = Ht(n, this.array), r = Ht(r, this.array), s = Ht(s, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this.array[e + 3] = s, this;
  }
  /**
   * Sets the given callback function that is executed after the Renderer has transferred
   * the attribute array data to the GPU. Can be used to perform clean-up operations after
   * the upload when attribute data are not needed anymore on the CPU side.
   *
   * @param {Function} callback - The `onUpload()` callback.
   * @return {BufferAttribute} A reference to this instance.
   */
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  /**
   * Returns a new buffer attribute with copied values from this instance.
   *
   * @return {BufferAttribute} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  /**
   * Serializes the buffer attribute into JSON.
   *
   * @return {Object} A JSON object representing the serialized buffer attribute.
   */
  toJSON() {
    const e = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return this.name !== "" && (e.name = this.name), this.usage !== ga && (e.usage = this.usage), e;
  }
  /**
   * Disposes of the buffer attribute. Available only in {@link WebGPURenderer}.
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class nc extends yn {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Uint16Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(e, t, n) {
    super(new Uint16Array(e), t, n);
  }
}
class ic extends yn {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Uint32Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(e, t, n) {
    super(new Uint32Array(e), t, n);
  }
}
class tn extends yn {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Float32Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(e, t, n) {
    super(new Float32Array(e), t, n);
  }
}
const Vu = /* @__PURE__ */ new tr(), Hi = /* @__PURE__ */ new G(), Ms = /* @__PURE__ */ new G();
class ea {
  /**
   * Constructs a new sphere.
   *
   * @param {Vector3} [center=(0,0,0)] - The center of the sphere
   * @param {number} [radius=-1] - The radius of the sphere.
   */
  constructor(e = new G(), t = -1) {
    this.isSphere = !0, this.center = e, this.radius = t;
  }
  /**
   * Sets the sphere's components by copying the given values.
   *
   * @param {Vector3} center - The center.
   * @param {number} radius - The radius.
   * @return {Sphere} A reference to this sphere.
   */
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  /**
   * Computes the minimum bounding sphere for list of points.
   * If the optional center point is given, it is used as the sphere's
   * center. Otherwise, the center of the axis-aligned bounding box
   * encompassing the points is calculated.
   *
   * @param {Array<Vector3>} points - A list of points in 3D space.
   * @param {Vector3} [optionalCenter] - The center of the sphere.
   * @return {Sphere} A reference to this sphere.
   */
  setFromPoints(e, t) {
    const n = this.center;
    t !== void 0 ? n.copy(t) : Vu.setFromPoints(e).getCenter(n);
    let r = 0;
    for (let s = 0, o = e.length; s < o; s++)
      r = Math.max(r, n.distanceToSquared(e[s]));
    return this.radius = Math.sqrt(r), this;
  }
  /**
   * Copies the values of the given sphere to this instance.
   *
   * @param {Sphere} sphere - The sphere to copy.
   * @return {Sphere} A reference to this sphere.
   */
  copy(e) {
    return this.center.copy(e.center), this.radius = e.radius, this;
  }
  /**
   * Returns `true` if the sphere is empty (the radius set to a negative number).
   *
   * Spheres with a radius of `0` contain only their center point and are not
   * considered to be empty.
   *
   * @return {boolean} Whether this sphere is empty or not.
   */
  isEmpty() {
    return this.radius < 0;
  }
  /**
   * Makes this sphere empty which means in encloses a zero space in 3D.
   *
   * @return {Sphere} A reference to this sphere.
   */
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  /**
   * Returns `true` if this sphere contains the given point inclusive of
   * the surface of the sphere.
   *
   * @param {Vector3} point - The point to check.
   * @return {boolean} Whether this sphere contains the given point or not.
   */
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  /**
   * Returns the closest distance from the boundary of the sphere to the
   * given point. If the sphere contains the point, the distance will
   * be negative.
   *
   * @param {Vector3} point - The point to compute the distance to.
   * @return {number} The distance to the point.
   */
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  /**
   * Returns `true` if this sphere intersects with the given one.
   *
   * @param {Sphere} sphere - The sphere to test.
   * @return {boolean} Whether this sphere intersects with the given one or not.
   */
  intersectsSphere(e) {
    const t = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= t * t;
  }
  /**
   * Returns `true` if this sphere intersects with the given box.
   *
   * @param {Box3} box - The box to test.
   * @return {boolean} Whether this sphere intersects with the given box or not.
   */
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  /**
   * Returns `true` if this sphere intersects with the given plane.
   *
   * @param {Plane} plane - The plane to test.
   * @return {boolean} Whether this sphere intersects with the given plane or not.
   */
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  /**
   * Clamps a point within the sphere. If the point is outside the sphere, it
   * will clamp it to the closest point on the edge of the sphere. Points
   * already inside the sphere will not be affected.
   *
   * @param {Vector3} point - The plane to clamp.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The clamped point.
   */
  clampPoint(e, t) {
    const n = this.center.distanceToSquared(e);
    return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
  }
  /**
   * Returns a bounding box that encloses this sphere.
   *
   * @param {Box3} target - The target box that is used to store the method's result.
   * @return {Box3} The bounding box that encloses this sphere.
   */
  getBoundingBox(e) {
    return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  /**
   * Transforms this sphere with the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @return {Sphere} A reference to this sphere.
   */
  applyMatrix4(e) {
    return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
  }
  /**
   * Translates the sphere's center by the given offset.
   *
   * @param {Vector3} offset - The offset.
   * @return {Sphere} A reference to this sphere.
   */
  translate(e) {
    return this.center.add(e), this;
  }
  /**
   * Expands the boundaries of this sphere to include the given point.
   *
   * @param {Vector3} point - The point to include.
   * @return {Sphere} A reference to this sphere.
   */
  expandByPoint(e) {
    if (this.isEmpty())
      return this.center.copy(e), this.radius = 0, this;
    Hi.subVectors(e, this.center);
    const t = Hi.lengthSq();
    if (t > this.radius * this.radius) {
      const n = Math.sqrt(t), r = (n - this.radius) * 0.5;
      this.center.addScaledVector(Hi, r / n), this.radius += r;
    }
    return this;
  }
  /**
   * Expands this sphere to enclose both the original sphere and the given sphere.
   *
   * @param {Sphere} sphere - The sphere to include.
   * @return {Sphere} A reference to this sphere.
   */
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === !0 ? this.radius = Math.max(this.radius, e.radius) : (Ms.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(Hi.copy(e.center).add(Ms)), this.expandByPoint(Hi.copy(e.center).sub(Ms))), this);
  }
  /**
   * Returns `true` if this sphere is equal with the given one.
   *
   * @param {Sphere} sphere - The sphere to test for equality.
   * @return {boolean} Whether this bounding sphere is equal with the given one.
   */
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  /**
   * Returns a new sphere with copied values from this instance.
   *
   * @return {Sphere} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Returns a serialized structure of the bounding sphere.
   *
   * @return {Object} Serialized structure with fields representing the object state.
   */
  toJSON() {
    return {
      radius: this.radius,
      center: this.center.toArray()
    };
  }
  /**
   * Returns a serialized structure of the bounding sphere.
   *
   * @param {Object} json - The serialized json to set the sphere from.
   * @return {Sphere} A reference to this bounding sphere.
   */
  fromJSON(e) {
    return this.radius = e.radius, this.center.fromArray(e.center), this;
  }
}
let ku = 0;
const jt = /* @__PURE__ */ new Rt(), ys = /* @__PURE__ */ new Jt(), Ti = /* @__PURE__ */ new G(), Kt = /* @__PURE__ */ new tr(), Wi = /* @__PURE__ */ new tr(), Dt = /* @__PURE__ */ new G();
class bn extends di {
  /**
   * Constructs a new geometry.
   */
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: ku++ }), this.uuid = er(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {}, this._transformed = !1;
  }
  /**
   * Returns the index of this geometry.
   *
   * @return {?BufferAttribute} The index. Returns `null` if no index is defined.
   */
  getIndex() {
    return this.index;
  }
  /**
   * Sets the given index to this geometry.
   *
   * @param {Array<number>|BufferAttribute} index - The index to set.
   * @return {BufferGeometry} A reference to this instance.
   */
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (yu(e) ? ic : nc)(e, 1) : this.index = e, this;
  }
  /**
   * Sets the given indirect attribute to this geometry.
   *
   * @param {BufferAttribute} indirect - The attribute holding indirect draw calls.
   * @param {number|Array<number>} [indirectOffset=0] - The offset, in bytes, into the indirect drawing buffer where the value data begins. If an array is provided, multiple indirect draw calls will be made for each offset.
   * @return {BufferGeometry} A reference to this instance.
   */
  setIndirect(e, t = 0) {
    return this.indirect = e, this.indirectOffset = t, this;
  }
  /**
   * Returns the indirect attribute of this geometry.
   *
   * @return {?BufferAttribute} The indirect attribute. Returns `null` if no indirect attribute is defined.
   */
  getIndirect() {
    return this.indirect;
  }
  /**
   * Returns the buffer attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @return {BufferAttribute|InterleavedBufferAttribute|undefined} The buffer attribute.
   * Returns `undefined` if not attribute has been found.
   */
  getAttribute(e) {
    return this.attributes[e];
  }
  /**
   * Sets the given attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @param {BufferAttribute|InterleavedBufferAttribute} attribute - The attribute to set.
   * @return {BufferGeometry} A reference to this instance.
   */
  setAttribute(e, t) {
    return this.attributes[e] = t, this;
  }
  /**
   * Deletes the attribute for the given name.
   *
   * @param {string} name - The attribute name to delete.
   * @return {BufferGeometry} A reference to this instance.
   */
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  /**
   * Returns `true` if this geometry has an attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @return {boolean} Whether this geometry has an attribute for the given name or not.
   */
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  /**
   * Adds a group to this geometry.
   *
   * @param {number} start - The first element in this draw call. That is the first
   * vertex for non-indexed geometry, otherwise the first triangle index.
   * @param {number} count - Specifies how many vertices (or indices) are part of this group.
   * @param {number} [materialIndex=0] - The material array index to use.
   */
  addGroup(e, t, n = 0) {
    this.groups.push({
      start: e,
      count: t,
      materialIndex: n
    });
  }
  /**
   * Clears all groups.
   */
  clearGroups() {
    this.groups = [];
  }
  /**
   * Sets the draw range for this geometry.
   *
   * @param {number} start - The first vertex for non-indexed geometry, otherwise the first triangle index.
   * @param {number} count - For non-indexed BufferGeometry, `count` is the number of vertices to render.
   * For indexed BufferGeometry, `count` is the number of indices to render.
   */
  setDrawRange(e, t) {
    this.drawRange.start = e, this.drawRange.count = t;
  }
  /**
   * Applies the given 4x4 transformation matrix to the geometry.
   *
   * @param {Matrix4} matrix - The matrix to apply.
   * @return {BufferGeometry} A reference to this instance.
   */
  applyMatrix4(e) {
    const t = this.attributes.position;
    t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = !0);
    const n = this.attributes.normal;
    if (n !== void 0) {
      const s = new Xe().getNormalMatrix(e);
      n.applyNormalMatrix(s), n.needsUpdate = !0;
    }
    const r = this.attributes.tangent;
    return r !== void 0 && (r.transformDirection(e), r.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = !0, this;
  }
  /**
   * Applies the rotation represented by the Quaternion to the geometry.
   *
   * @param {Quaternion} q - The Quaternion to apply.
   * @return {BufferGeometry} A reference to this instance.
   */
  applyQuaternion(e) {
    return jt.makeRotationFromQuaternion(e), this.applyMatrix4(jt), this;
  }
  /**
   * Rotates the geometry about the X axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateX(e) {
    return jt.makeRotationX(e), this.applyMatrix4(jt), this;
  }
  /**
   * Rotates the geometry about the Y axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateY(e) {
    return jt.makeRotationY(e), this.applyMatrix4(jt), this;
  }
  /**
   * Rotates the geometry about the Z axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateZ(e) {
    return jt.makeRotationZ(e), this.applyMatrix4(jt), this;
  }
  /**
   * Translates the geometry. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#position} for typical
   * real-time mesh rotation.
   *
   * @param {number} x - The x offset.
   * @param {number} y - The y offset.
   * @param {number} z - The z offset.
   * @return {BufferGeometry} A reference to this instance.
   */
  translate(e, t, n) {
    return jt.makeTranslation(e, t, n), this.applyMatrix4(jt), this;
  }
  /**
   * Scales the geometry. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#scale} for typical
   * real-time mesh rotation.
   *
   * @param {number} x - The x scale.
   * @param {number} y - The y scale.
   * @param {number} z - The z scale.
   * @return {BufferGeometry} A reference to this instance.
   */
  scale(e, t, n) {
    return jt.makeScale(e, t, n), this.applyMatrix4(jt), this;
  }
  /**
   * Rotates the geometry to face a point in 3D space. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#lookAt} for typical
   * real-time mesh rotation.
   *
   * @param {Vector3} vector - The target point.
   * @return {BufferGeometry} A reference to this instance.
   */
  lookAt(e) {
    return ys.lookAt(e), ys.updateMatrix(), this.applyMatrix4(ys.matrix), this;
  }
  /**
   * Center the geometry based on its bounding box.
   *
   * @return {BufferGeometry} A reference to this instance.
   */
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Ti).negate(), this.translate(Ti.x, Ti.y, Ti.z), this;
  }
  /**
   * Defines a geometry by creating a `position` attribute based on the given array of points. The array
   * can hold 2D or 3D vectors. When using two-dimensional data, the `z` coordinate for all vertices is
   * set to `0`.
   *
   * If the method is used with an existing `position` attribute, the vertex data are overwritten with the
   * data from the array. The length of the array must match the vertex count.
   *
   * @param {Array<Vector2>|Array<Vector3>} points - The points.
   * @return {BufferGeometry} A reference to this instance.
   */
  setFromPoints(e) {
    const t = this.getAttribute("position");
    if (t === void 0) {
      const n = [];
      for (let r = 0, s = e.length; r < s; r++) {
        const o = e[r];
        n.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new tn(n, 3));
    } else {
      const n = Math.min(e.length, t.count);
      for (let r = 0; r < n; r++) {
        const s = e[r];
        t.setXYZ(r, s.x, s.y, s.z || 0);
      }
      e.length > t.count && Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = !0;
    }
    return this;
  }
  /**
   * Computes the bounding box of the geometry, and updates the `boundingBox` member.
   * The bounding box is not computed by the engine; it must be computed by your app.
   * You may need to recompute the bounding box if the geometry vertices are modified.
   */
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new tr());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(
        new G(-1 / 0, -1 / 0, -1 / 0),
        new G(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t)
        for (let n = 0, r = t.length; n < r; n++) {
          const s = t[n];
          Kt.setFromBufferAttribute(s), this.morphTargetsRelative ? (Dt.addVectors(this.boundingBox.min, Kt.min), this.boundingBox.expandByPoint(Dt), Dt.addVectors(this.boundingBox.max, Kt.max), this.boundingBox.expandByPoint(Dt)) : (this.boundingBox.expandByPoint(Kt.min), this.boundingBox.expandByPoint(Kt.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  /**
   * Computes the bounding sphere of the geometry, and updates the `boundingSphere` member.
   * The engine automatically computes the bounding sphere when it is needed, e.g., for ray casting or view frustum culling.
   * You may need to recompute the bounding sphere if the geometry vertices are modified.
   */
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new ea());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new G(), 1 / 0);
      return;
    }
    if (e) {
      const n = this.boundingSphere.center;
      if (Kt.setFromBufferAttribute(e), t)
        for (let s = 0, o = t.length; s < o; s++) {
          const a = t[s];
          Wi.setFromBufferAttribute(a), this.morphTargetsRelative ? (Dt.addVectors(Kt.min, Wi.min), Kt.expandByPoint(Dt), Dt.addVectors(Kt.max, Wi.max), Kt.expandByPoint(Dt)) : (Kt.expandByPoint(Wi.min), Kt.expandByPoint(Wi.max));
        }
      Kt.getCenter(n);
      let r = 0;
      for (let s = 0, o = e.count; s < o; s++)
        Dt.fromBufferAttribute(e, s), r = Math.max(r, n.distanceToSquared(Dt));
      if (t)
        for (let s = 0, o = t.length; s < o; s++) {
          const a = t[s], c = this.morphTargetsRelative;
          for (let l = 0, d = a.count; l < d; l++)
            Dt.fromBufferAttribute(a, l), c && (Ti.fromBufferAttribute(e, l), Dt.add(Ti)), r = Math.max(r, n.distanceToSquared(Dt));
        }
      this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  /**
   * Calculates and adds a tangent attribute to this geometry.
   *
   * The computation is only supported for indexed geometries and if position, normal, and uv attributes
   * are defined. When using a tangent space normal map, prefer the MikkTSpace algorithm provided by
   * {@link BufferGeometryUtils#computeMikkTSpaceTangents} instead.
   */
  computeTangents() {
    const e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = t.position, r = t.normal, s = t.uv;
    let o = this.getAttribute("tangent");
    (o === void 0 || o.count !== n.count) && (o = new yn(new Float32Array(4 * n.count), 4), this.setAttribute("tangent", o));
    const a = [], c = [];
    for (let v = 0; v < n.count; v++)
      a[v] = new G(), c[v] = new G();
    const l = new G(), d = new G(), f = new G(), u = new Ue(), m = new Ue(), _ = new Ue(), y = new G(), p = new G();
    function g(v, A, O) {
      l.fromBufferAttribute(n, v), d.fromBufferAttribute(n, A), f.fromBufferAttribute(n, O), u.fromBufferAttribute(s, v), m.fromBufferAttribute(s, A), _.fromBufferAttribute(s, O), d.sub(l), f.sub(l), m.sub(u), _.sub(u);
      const U = 1 / (m.x * _.y - _.x * m.y);
      isFinite(U) && (y.copy(d).multiplyScalar(_.y).addScaledVector(f, -m.y).multiplyScalar(U), p.copy(f).multiplyScalar(m.x).addScaledVector(d, -_.x).multiplyScalar(U), a[v].add(y), a[A].add(y), a[O].add(y), c[v].add(p), c[A].add(p), c[O].add(p));
    }
    let C = this.groups;
    C.length === 0 && (C = [{
      start: 0,
      count: e.count
    }]);
    for (let v = 0, A = C.length; v < A; ++v) {
      const O = C[v], U = O.start, D = O.count;
      for (let q = U, Y = U + D; q < Y; q += 3)
        g(
          e.getX(q + 0),
          e.getX(q + 1),
          e.getX(q + 2)
        );
    }
    const w = new G(), S = new G(), M = new G(), E = new G();
    function R(v) {
      M.fromBufferAttribute(r, v), E.copy(M);
      const A = a[v];
      w.copy(A), w.sub(M.multiplyScalar(M.dot(A))).normalize(), S.crossVectors(E, A);
      const U = S.dot(c[v]) < 0 ? -1 : 1;
      o.setXYZW(v, w.x, w.y, w.z, U);
    }
    for (let v = 0, A = C.length; v < A; ++v) {
      const O = C[v], U = O.start, D = O.count;
      for (let q = U, Y = U + D; q < Y; q += 3)
        R(e.getX(q + 0)), R(e.getX(q + 1)), R(e.getX(q + 2));
    }
    this._transformed = !0;
  }
  /**
   * Computes vertex normals for the given vertex data. For indexed geometries, the method sets
   * each vertex normal to be the average of the face normals of the faces that share that vertex.
   * For non-indexed geometries, vertices are not shared, and the method sets each vertex normal
   * to be the same as the face normal.
   */
  computeVertexNormals() {
    const e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0 || n.count !== t.count)
        n = new yn(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let u = 0, m = n.count; u < m; u++)
          n.setXYZ(u, 0, 0, 0);
      const r = new G(), s = new G(), o = new G(), a = new G(), c = new G(), l = new G(), d = new G(), f = new G();
      if (e)
        for (let u = 0, m = e.count; u < m; u += 3) {
          const _ = e.getX(u + 0), y = e.getX(u + 1), p = e.getX(u + 2);
          r.fromBufferAttribute(t, _), s.fromBufferAttribute(t, y), o.fromBufferAttribute(t, p), d.subVectors(o, s), f.subVectors(r, s), d.cross(f), a.fromBufferAttribute(n, _), c.fromBufferAttribute(n, y), l.fromBufferAttribute(n, p), a.add(d), c.add(d), l.add(d), n.setXYZ(_, a.x, a.y, a.z), n.setXYZ(y, c.x, c.y, c.z), n.setXYZ(p, l.x, l.y, l.z);
        }
      else
        for (let u = 0, m = t.count; u < m; u += 3)
          r.fromBufferAttribute(t, u + 0), s.fromBufferAttribute(t, u + 1), o.fromBufferAttribute(t, u + 2), d.subVectors(o, s), f.subVectors(r, s), d.cross(f), n.setXYZ(u + 0, d.x, d.y, d.z), n.setXYZ(u + 1, d.x, d.y, d.z), n.setXYZ(u + 2, d.x, d.y, d.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  /**
   * Ensures every normal vector in a geometry will have a magnitude of `1`. This will
   * correct lighting on the geometry surfaces.
   */
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let t = 0, n = e.count; t < n; t++)
      Dt.fromBufferAttribute(e, t), Dt.normalize(), e.setXYZ(t, Dt.x, Dt.y, Dt.z);
  }
  /**
   * Return a new non-index version of this indexed geometry. If the geometry
   * is already non-indexed, the method is a NOOP.
   *
   * @return {BufferGeometry} The non-indexed version of this indexed geometry.
   */
  toNonIndexed() {
    function e(a, c) {
      const l = a.array, d = a.itemSize, f = a.normalized, u = new l.constructor(c.length * d);
      let m = 0, _ = 0;
      for (let y = 0, p = c.length; y < p; y++) {
        a.isInterleavedBufferAttribute ? m = c[y] * a.data.stride + a.offset : m = c[y] * d;
        for (let g = 0; g < d; g++)
          u[_++] = l[m++];
      }
      return new yn(u, d, f);
    }
    if (this.index === null)
      return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const t = new bn(), n = this.index.array, r = this.attributes;
    for (const a in r) {
      const c = r[a], l = e(c, n);
      t.setAttribute(a, l);
    }
    const s = this.morphAttributes;
    for (const a in s) {
      const c = [], l = s[a];
      for (let d = 0, f = l.length; d < f; d++) {
        const u = l[d], m = e(u, n);
        c.push(m);
      }
      t.morphAttributes[a] = c;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    const o = this.groups;
    for (let a = 0, c = o.length; a < c; a++) {
      const l = o[a];
      t.addGroup(l.start, l.count, l.materialIndex);
    }
    return t;
  }
  /**
   * Serializes the geometry into JSON.
   *
   * @return {Object} A JSON object representing the serialized geometry.
   */
  toJSON() {
    const e = {
      metadata: {
        version: 4.7,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (e.uuid = this.uuid, e.type = this.parameters !== void 0 && this._transformed === !0 ? "BufferGeometry" : this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0 && this._transformed !== !0) {
      const c = this.parameters;
      for (const l in c)
        c[l] !== void 0 && (e[l] = c[l]);
      return e;
    }
    e.data = { attributes: {} };
    const t = this.index;
    t !== null && (e.data.index = {
      type: t.array.constructor.name,
      array: Array.prototype.slice.call(t.array)
    });
    const n = this.attributes;
    for (const c in n) {
      const l = n[c];
      e.data.attributes[c] = l.toJSON(e.data);
    }
    const r = {};
    let s = !1;
    for (const c in this.morphAttributes) {
      const l = this.morphAttributes[c], d = [];
      for (let f = 0, u = l.length; f < u; f++) {
        const m = l[f];
        d.push(m.toJSON(e.data));
      }
      d.length > 0 && (r[c] = d, s = !0);
    }
    s && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
    const o = this.groups;
    o.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(o)));
    const a = this.boundingSphere;
    return a !== null && (e.data.boundingSphere = a.toJSON()), e;
  }
  /**
   * Returns a new geometry with copied values from this instance.
   *
   * @return {BufferGeometry} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given geometry to this instance.
   *
   * @param {BufferGeometry} source - The geometry to copy.
   * @return {BufferGeometry} A reference to this instance.
   */
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const t = {};
    this.name = e.name;
    const n = e.index;
    n !== null && this.setIndex(n.clone());
    const r = e.attributes;
    for (const l in r) {
      const d = r[l];
      this.setAttribute(l, d.clone(t));
    }
    const s = e.morphAttributes;
    for (const l in s) {
      const d = [], f = s[l];
      for (let u = 0, m = f.length; u < m; u++)
        d.push(f[u].clone(t));
      this.morphAttributes[l] = d;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const o = e.groups;
    for (let l = 0, d = o.length; l < d; l++) {
      const f = o[l];
      this.addGroup(f.start, f.count, f.materialIndex);
    }
    const a = e.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    const c = e.boundingSphere;
    return c !== null && (this.boundingSphere = c.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this._transformed = e._transformed, this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires BufferGeometry#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
let Hu = 0;
class Jr extends di {
  /**
   * Constructs a new material.
   */
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: Hu++ }), this.uuid = er(), this.name = "", this.type = "Material", this.blending = li, this.side = Fn, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = Ys, this.blendDst = Ks, this.blendEquation = ri, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new lt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = Ii, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = ma, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = mi, this.stencilZFail = mi, this.stencilZPass = mi, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  /**
   * Sets the alpha value to be used when running an alpha test. The material
   * will not be rendered if the opacity is lower than this value.
   *
   * @type {number}
   * @readonly
   * @default 0
   */
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
  }
  /**
   * An optional callback that is executed immediately before the material is used to render a 3D object.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {Scene} scene - The scene.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Object3D} object - The 3D object.
   * @param {Object} group - The geometry group data.
   */
  onBeforeRender() {
  }
  /**
   * An optional callback that is executed immediately before the shader
   * program is compiled. This function is called with the shader source code
   * as a parameter. Useful for the modification of built-in materials.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}. The
   * recommended approach when customizing materials is to use `WebGPURenderer` with the new
   * Node Material system and [TSL](https://github.com/mrdoob/three.js/wiki/Three.js-Shading-Language).
   *
   * @param {{vertexShader:string,fragmentShader:string,uniforms:Object}} shaderobject - The object holds the uniforms and the vertex and fragment shader source.
   * @param {WebGLRenderer} renderer - A reference to the renderer.
   */
  onBeforeCompile() {
  }
  /**
   * In case {@link Material#onBeforeCompile} is used, this callback can be used to identify
   * values of settings used in `onBeforeCompile()`, so three.js can reuse a cached
   * shader or recompile the shader for this material as needed.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}.
   *
   * @return {string} The custom program cache key.
   */
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  /**
   * This method can be used to set default values from parameter objects.
   * It is a generic implementation so it can be used with different types
   * of materials.
   *
   * @param {Object} [values] - The material values to set.
   */
  setValues(e) {
    if (e !== void 0)
      for (const t in e) {
        const n = e[t];
        if (n === void 0) {
          Ve(`Material: parameter '${t}' has value of undefined.`);
          continue;
        }
        const r = this[t];
        if (r === void 0) {
          Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);
          continue;
        }
        r && r.isColor ? r.set(n) : r && r.isVector2 && n && n.isVector2 || r && r.isEuler && n && n.isEuler || r && r.isVector3 && n && n.isVector3 ? r.copy(n) : this[t] = n;
      }
  }
  /**
   * Serializes the material into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized material.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    t && (e = {
      textures: {},
      images: {}
    });
    const n = {
      metadata: {
        version: 4.7,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== li && (n.blending = this.blending), this.side !== Fn && (n.side = this.side), this.vertexColors === !0 && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = !0), this.blendSrc !== Ys && (n.blendSrc = this.blendSrc), this.blendDst !== Ks && (n.blendDst = this.blendDst), this.blendEquation !== ri && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== Ii && (n.depthFunc = this.depthFunc), this.depthTest === !1 && (n.depthTest = this.depthTest), this.depthWrite === !1 && (n.depthWrite = this.depthWrite), this.colorWrite === !1 && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== ma && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== mi && (n.stencilFail = this.stencilFail), this.stencilZFail !== mi && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== mi && (n.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === !0 && (n.alphaHash = !0), this.alphaToCoverage === !0 && (n.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0), this.forceSinglePass === !0 && (n.forceSinglePass = !0), this.allowOverride === !1 && (n.allowOverride = !1), this.wireframe === !0 && (n.wireframe = !0), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (n.flatShading = !0), this.visible === !1 && (n.visible = !1), this.toneMapped === !1 && (n.toneMapped = !1), this.fog === !1 && (n.fog = !1), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function r(s) {
      const o = [];
      for (const a in s) {
        const c = s[a];
        delete c.metadata, o.push(c);
      }
      return o;
    }
    if (t) {
      const s = r(e.textures), o = r(e.images);
      s.length > 0 && (n.textures = s), o.length > 0 && (n.images = o);
    }
    return n;
  }
  /**
   * Deserializes the material from the given JSON.
   *
   * @param {Object} json - The JSON holding the serialized material.
   * @param {Object<string,Texture>} textures - A dictionary holding textures referenced by the material.
   * @return {Material} A reference to this material.
   */
  fromJSON(e, t) {
    if (e.uuid !== void 0 && (this.uuid = e.uuid), e.name !== void 0 && (this.name = e.name), e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color), e.roughness !== void 0 && (this.roughness = e.roughness), e.metalness !== void 0 && (this.metalness = e.metalness), e.sheen !== void 0 && (this.sheen = e.sheen), e.sheenColor !== void 0 && (this.sheenColor = new lt().setHex(e.sheenColor)), e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness), e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive), e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular), e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity), e.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e.specularColor), e.shininess !== void 0 && (this.shininess = e.shininess), e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat), e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness), e.dispersion !== void 0 && (this.dispersion = e.dispersion), e.iridescence !== void 0 && (this.iridescence = e.iridescence), e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR), e.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessRange = e.iridescenceThicknessRange), e.transmission !== void 0 && (this.transmission = e.transmission), e.thickness !== void 0 && (this.thickness = e.thickness), e.attenuationDistance !== void 0 && (this.attenuationDistance = e.attenuationDistance), e.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(e.attenuationColor), e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy), e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation), e.fog !== void 0 && (this.fog = e.fog), e.flatShading !== void 0 && (this.flatShading = e.flatShading), e.blending !== void 0 && (this.blending = e.blending), e.combine !== void 0 && (this.combine = e.combine), e.side !== void 0 && (this.side = e.side), e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide), e.opacity !== void 0 && (this.opacity = e.opacity), e.transparent !== void 0 && (this.transparent = e.transparent), e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest), e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash), e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc), e.depthTest !== void 0 && (this.depthTest = e.depthTest), e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite), e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite), e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc), e.blendDst !== void 0 && (this.blendDst = e.blendDst), e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation), e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha), e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha), e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha), e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor), e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha), e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask), e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc), e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef), e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask), e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail), e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail), e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass), e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite), e.wireframe !== void 0 && (this.wireframe = e.wireframe), e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth), e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap), e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin), e.rotation !== void 0 && (this.rotation = e.rotation), e.linewidth !== void 0 && (this.linewidth = e.linewidth), e.dashSize !== void 0 && (this.dashSize = e.dashSize), e.gapSize !== void 0 && (this.gapSize = e.gapSize), e.scale !== void 0 && (this.scale = e.scale), e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset), e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor), e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits), e.dithering !== void 0 && (this.dithering = e.dithering), e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage), e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha), e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass), e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride), e.visible !== void 0 && (this.visible = e.visible), e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped), e.userData !== void 0 && (this.userData = e.userData), e.vertexColors !== void 0 && (typeof e.vertexColors == "number" ? this.vertexColors = e.vertexColors > 0 : this.vertexColors = e.vertexColors), e.size !== void 0 && (this.size = e.size), e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation), e.map !== void 0 && (this.map = t[e.map] || null), e.matcap !== void 0 && (this.matcap = t[e.matcap] || null), e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null), e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null), e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale), e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null), e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType), e.normalScale !== void 0) {
      let n = e.normalScale;
      Array.isArray(n) === !1 && (n = [n, n]), this.normalScale = new Ue().fromArray(n);
    }
    return e.displacementMap !== void 0 && (this.displacementMap = t[e.displacementMap] || null), e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale), e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias), e.roughnessMap !== void 0 && (this.roughnessMap = t[e.roughnessMap] || null), e.metalnessMap !== void 0 && (this.metalnessMap = t[e.metalnessMap] || null), e.emissiveMap !== void 0 && (this.emissiveMap = t[e.emissiveMap] || null), e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity), e.specularMap !== void 0 && (this.specularMap = t[e.specularMap] || null), e.specularIntensityMap !== void 0 && (this.specularIntensityMap = t[e.specularIntensityMap] || null), e.specularColorMap !== void 0 && (this.specularColorMap = t[e.specularColorMap] || null), e.envMap !== void 0 && (this.envMap = t[e.envMap] || null), e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation), e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity), e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity), e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio), e.lightMap !== void 0 && (this.lightMap = t[e.lightMap] || null), e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity), e.aoMap !== void 0 && (this.aoMap = t[e.aoMap] || null), e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity), e.gradientMap !== void 0 && (this.gradientMap = t[e.gradientMap] || null), e.clearcoatMap !== void 0 && (this.clearcoatMap = t[e.clearcoatMap] || null), e.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null), e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null), e.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new Ue().fromArray(e.clearcoatNormalScale)), e.iridescenceMap !== void 0 && (this.iridescenceMap = t[e.iridescenceMap] || null), e.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null), e.transmissionMap !== void 0 && (this.transmissionMap = t[e.transmissionMap] || null), e.thicknessMap !== void 0 && (this.thicknessMap = t[e.thicknessMap] || null), e.anisotropyMap !== void 0 && (this.anisotropyMap = t[e.anisotropyMap] || null), e.sheenColorMap !== void 0 && (this.sheenColorMap = t[e.sheenColorMap] || null), e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null), this;
  }
  /**
   * Returns a new material with copied values from this instance.
   *
   * @return {Material} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given material to this instance.
   *
   * @param {Material} source - The material to copy.
   * @return {Material} A reference to this instance.
   */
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
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires Material#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  /**
   * Setting this property to `true` indicates the engine the material
   * needs to be recompiled.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
}
const Pn = /* @__PURE__ */ new G(), Es = /* @__PURE__ */ new G(), pr = /* @__PURE__ */ new G(), Xn = /* @__PURE__ */ new G(), bs = /* @__PURE__ */ new G(), mr = /* @__PURE__ */ new G(), Ts = /* @__PURE__ */ new G();
class Wu {
  /**
   * Constructs a new ray.
   *
   * @param {Vector3} [origin=(0,0,0)] - The origin of the ray.
   * @param {Vector3} [direction=(0,0,-1)] - The (normalized) direction of the ray.
   */
  constructor(e = new G(), t = new G(0, 0, -1)) {
    this.origin = e, this.direction = t;
  }
  /**
   * Sets the ray's components by copying the given values.
   *
   * @param {Vector3} origin - The origin.
   * @param {Vector3} direction - The direction.
   * @return {Ray} A reference to this ray.
   */
  set(e, t) {
    return this.origin.copy(e), this.direction.copy(t), this;
  }
  /**
   * Copies the values of the given ray to this instance.
   *
   * @param {Ray} ray - The ray to copy.
   * @return {Ray} A reference to this ray.
   */
  copy(e) {
    return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
  }
  /**
   * Returns a vector that is located at a given distance along this ray.
   *
   * @param {number} t - The distance along the ray to retrieve a position for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} A position on the ray.
   */
  at(e, t) {
    return t.copy(this.origin).addScaledVector(this.direction, e);
  }
  /**
   * Adjusts the direction of the ray to point at the given vector in world space.
   *
   * @param {Vector3} v - The target position.
   * @return {Ray} A reference to this ray.
   */
  lookAt(e) {
    return this.direction.copy(e).sub(this.origin).normalize(), this;
  }
  /**
   * Shift the origin of this ray along its direction by the given distance.
   *
   * @param {number} t - The distance along the ray to interpolate.
   * @return {Ray} A reference to this ray.
   */
  recast(e) {
    return this.origin.copy(this.at(e, Pn)), this;
  }
  /**
   * Returns the point along this ray that is closest to the given point.
   *
   * @param {Vector3} point - A point in 3D space to get the closet location on the ray for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The closest point on this ray.
   */
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    const n = t.dot(this.direction);
    return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
  }
  /**
   * Returns the distance of the closest approach between this ray and the given point.
   *
   * @param {Vector3} point - A point in 3D space to compute the distance to.
   * @return {number} The distance.
   */
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  /**
   * Returns the squared distance of the closest approach between this ray and the given point.
   *
   * @param {Vector3} point - A point in 3D space to compute the distance to.
   * @return {number} The squared distance.
   */
  distanceSqToPoint(e) {
    const t = Pn.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (Pn.copy(this.origin).addScaledVector(this.direction, t), Pn.distanceToSquared(e));
  }
  /**
   * Returns the squared distance between this ray and the given line segment.
   *
   * @param {Vector3} v0 - The start point of the line segment.
   * @param {Vector3} v1 - The end point of the line segment.
   * @param {Vector3} [optionalPointOnRay] - When provided, it receives the point on this ray that is closest to the segment.
   * @param {Vector3} [optionalPointOnSegment] - When provided, it receives the point on the line segment that is closest to this ray.
   * @return {number} The squared distance.
   */
  distanceSqToSegment(e, t, n, r) {
    Es.copy(e).add(t).multiplyScalar(0.5), pr.copy(t).sub(e).normalize(), Xn.copy(this.origin).sub(Es);
    const s = e.distanceTo(t) * 0.5, o = -this.direction.dot(pr), a = Xn.dot(this.direction), c = -Xn.dot(pr), l = Xn.lengthSq(), d = Math.abs(1 - o * o);
    let f, u, m, _;
    if (d > 0)
      if (f = o * c - a, u = o * a - c, _ = s * d, f >= 0)
        if (u >= -_)
          if (u <= _) {
            const y = 1 / d;
            f *= y, u *= y, m = f * (f + o * u + 2 * a) + u * (o * f + u + 2 * c) + l;
          } else
            u = s, f = Math.max(0, -(o * u + a)), m = -f * f + u * (u + 2 * c) + l;
        else
          u = -s, f = Math.max(0, -(o * u + a)), m = -f * f + u * (u + 2 * c) + l;
      else
        u <= -_ ? (f = Math.max(0, -(-o * s + a)), u = f > 0 ? -s : Math.min(Math.max(-s, -c), s), m = -f * f + u * (u + 2 * c) + l) : u <= _ ? (f = 0, u = Math.min(Math.max(-s, -c), s), m = u * (u + 2 * c) + l) : (f = Math.max(0, -(o * s + a)), u = f > 0 ? s : Math.min(Math.max(-s, -c), s), m = -f * f + u * (u + 2 * c) + l);
    else
      u = o > 0 ? -s : s, f = Math.max(0, -(o * u + a)), m = -f * f + u * (u + 2 * c) + l;
    return n && n.copy(this.origin).addScaledVector(this.direction, f), r && r.copy(Es).addScaledVector(pr, u), m;
  }
  /**
   * Intersects this ray with the given sphere, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Sphere} sphere - The sphere to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectSphere(e, t) {
    Pn.subVectors(e.center, this.origin);
    const n = Pn.dot(this.direction), r = Pn.dot(Pn) - n * n, s = e.radius * e.radius;
    if (r > s) return null;
    const o = Math.sqrt(s - r), a = n - o, c = n + o;
    return c < 0 ? null : a < 0 ? this.at(c, t) : this.at(a, t);
  }
  /**
   * Returns `true` if this ray intersects with the given sphere.
   *
   * @param {Sphere} sphere - The sphere to intersect.
   * @return {boolean} Whether this ray intersects with the given sphere or not.
   */
  intersectsSphere(e) {
    return e.radius < 0 ? !1 : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  /**
   * Computes the distance from the ray's origin to the given plane. Returns `null` if the ray
   * does not intersect with the plane.
   *
   * @param {Plane} plane - The plane to compute the distance to.
   * @return {?number} Whether this ray intersects with the given sphere or not.
   */
  distanceToPlane(e) {
    const t = e.normal.dot(this.direction);
    if (t === 0)
      return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    const n = -(this.origin.dot(e.normal) + e.constant) / t;
    return n >= 0 ? n : null;
  }
  /**
   * Intersects this ray with the given plane, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Plane} plane - The plane to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectPlane(e, t) {
    const n = this.distanceToPlane(e);
    return n === null ? null : this.at(n, t);
  }
  /**
   * Returns `true` if this ray intersects with the given plane.
   *
   * @param {Plane} plane - The plane to intersect.
   * @return {boolean} Whether this ray intersects with the given plane or not.
   */
  intersectsPlane(e) {
    const t = e.distanceToPoint(this.origin);
    return t === 0 || e.normal.dot(this.direction) * t < 0;
  }
  /**
   * Intersects this ray with the given bounding box, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Box3} box - The box to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectBox(e, t) {
    let n, r, s, o, a, c;
    const l = 1 / this.direction.x, d = 1 / this.direction.y, f = 1 / this.direction.z, u = this.origin;
    return l >= 0 ? (n = (e.min.x - u.x) * l, r = (e.max.x - u.x) * l) : (n = (e.max.x - u.x) * l, r = (e.min.x - u.x) * l), d >= 0 ? (s = (e.min.y - u.y) * d, o = (e.max.y - u.y) * d) : (s = (e.max.y - u.y) * d, o = (e.min.y - u.y) * d), n > o || s > r || ((s > n || isNaN(n)) && (n = s), (o < r || isNaN(r)) && (r = o), f >= 0 ? (a = (e.min.z - u.z) * f, c = (e.max.z - u.z) * f) : (a = (e.max.z - u.z) * f, c = (e.min.z - u.z) * f), n > c || a > r) || ((a > n || n !== n) && (n = a), (c < r || r !== r) && (r = c), r < 0) ? null : this.at(n >= 0 ? n : r, t);
  }
  /**
   * Returns `true` if this ray intersects with the given box.
   *
   * @param {Box3} box - The box to intersect.
   * @return {boolean} Whether this ray intersects with the given box or not.
   */
  intersectsBox(e) {
    return this.intersectBox(e, Pn) !== null;
  }
  /**
   * Intersects this ray with the given triangle, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Vector3} a - The first vertex of the triangle.
   * @param {Vector3} b - The second vertex of the triangle.
   * @param {Vector3} c - The third vertex of the triangle.
   * @param {boolean} backfaceCulling - Whether to use backface culling or not.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectTriangle(e, t, n, r, s) {
    bs.subVectors(t, e), mr.subVectors(n, e), Ts.crossVectors(bs, mr);
    let o = this.direction.dot(Ts), a;
    if (o > 0) {
      if (r) return null;
      a = 1;
    } else if (o < 0)
      a = -1, o = -o;
    else
      return null;
    Xn.subVectors(this.origin, e);
    const c = a * this.direction.dot(mr.crossVectors(Xn, mr));
    if (c < 0)
      return null;
    const l = a * this.direction.dot(bs.cross(Xn));
    if (l < 0 || c + l > o)
      return null;
    const d = -a * Xn.dot(Ts);
    return d < 0 ? null : this.at(d / o, s);
  }
  /**
   * Transforms this ray with the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix4 - The transformation matrix.
   * @return {Ray} A reference to this ray.
   */
  applyMatrix4(e) {
    return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
  }
  /**
   * Returns `true` if this ray is equal with the given one.
   *
   * @param {Ray} ray - The ray to test for equality.
   * @return {boolean} Whether this ray is equal with the given one.
   */
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  /**
   * Returns a new ray with copied values from this instance.
   *
   * @return {Ray} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
class rc extends Jr {
  /**
   * Constructs a new mesh basic material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new lt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new fi(), this.combine = Nl, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}
const La = /* @__PURE__ */ new Rt(), ti = /* @__PURE__ */ new Wu(), gr = /* @__PURE__ */ new ea(), Da = /* @__PURE__ */ new G(), vr = /* @__PURE__ */ new G(), _r = /* @__PURE__ */ new G(), xr = /* @__PURE__ */ new G(), As = /* @__PURE__ */ new G(), Sr = /* @__PURE__ */ new G(), Ia = /* @__PURE__ */ new G(), Mr = /* @__PURE__ */ new G();
class hn extends Jt {
  /**
   * Constructs a new mesh.
   *
   * @param {BufferGeometry} [geometry] - The mesh geometry.
   * @param {Material|Array<Material>} [material] - The mesh material.
   */
  constructor(e = new bn(), t = new rc()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  /**
   * Sets the values of {@link Mesh#morphTargetDictionary} and {@link Mesh#morphTargetInfluences}
   * to make sure existing morph targets can influence this 3D object.
   */
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      const r = t[n[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, o = r.length; s < o; s++) {
          const a = r[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = s;
        }
      }
    }
  }
  /**
   * Returns the local-space position of the vertex at the given index, taking into
   * account the current animation state of both morph targets and skinning.
   *
   * @param {number} index - The vertex index.
   * @param {Vector3} target - The target object that is used to store the method's result.
   * @return {Vector3} The vertex position in local space.
   */
  getVertexPosition(e, t) {
    const n = this.geometry, r = n.attributes.position, s = n.morphAttributes.position, o = n.morphTargetsRelative;
    t.fromBufferAttribute(r, e);
    const a = this.morphTargetInfluences;
    if (s && a) {
      Sr.set(0, 0, 0);
      for (let c = 0, l = s.length; c < l; c++) {
        const d = a[c], f = s[c];
        d !== 0 && (As.fromBufferAttribute(f, e), o ? Sr.addScaledVector(As, d) : Sr.addScaledVector(As.sub(t), d));
      }
      t.add(Sr);
    }
    return t;
  }
  /**
   * Computes intersection points between a casted ray and this line.
   *
   * @param {Raycaster} raycaster - The raycaster.
   * @param {Array<Object>} intersects - The target array that holds the intersection points.
   */
  raycast(e, t) {
    const n = this.geometry, r = this.material, s = this.matrixWorld;
    r !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), gr.copy(n.boundingSphere), gr.applyMatrix4(s), ti.copy(e.ray).recast(e.near), !(gr.containsPoint(ti.origin) === !1 && (ti.intersectSphere(gr, Da) === null || ti.origin.distanceToSquared(Da) > (e.far - e.near) ** 2)) && (La.copy(s).invert(), ti.copy(e.ray).applyMatrix4(La), !(n.boundingBox !== null && ti.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(e, t, ti)));
  }
  _computeIntersections(e, t, n) {
    let r;
    const s = this.geometry, o = this.material, a = s.index, c = s.attributes.position, l = s.attributes.uv, d = s.attributes.uv1, f = s.attributes.normal, u = s.groups, m = s.drawRange;
    if (a !== null)
      if (Array.isArray(o))
        for (let _ = 0, y = u.length; _ < y; _++) {
          const p = u[_], g = o[p.materialIndex], C = Math.max(p.start, m.start), w = Math.min(a.count, Math.min(p.start + p.count, m.start + m.count));
          for (let S = C, M = w; S < M; S += 3) {
            const E = a.getX(S), R = a.getX(S + 1), v = a.getX(S + 2);
            r = yr(this, g, e, n, l, d, f, E, R, v), r && (r.faceIndex = Math.floor(S / 3), r.face.materialIndex = p.materialIndex, t.push(r));
          }
        }
      else {
        const _ = Math.max(0, m.start), y = Math.min(a.count, m.start + m.count);
        for (let p = _, g = y; p < g; p += 3) {
          const C = a.getX(p), w = a.getX(p + 1), S = a.getX(p + 2);
          r = yr(this, o, e, n, l, d, f, C, w, S), r && (r.faceIndex = Math.floor(p / 3), t.push(r));
        }
      }
    else if (c !== void 0)
      if (Array.isArray(o))
        for (let _ = 0, y = u.length; _ < y; _++) {
          const p = u[_], g = o[p.materialIndex], C = Math.max(p.start, m.start), w = Math.min(c.count, Math.min(p.start + p.count, m.start + m.count));
          for (let S = C, M = w; S < M; S += 3) {
            const E = S, R = S + 1, v = S + 2;
            r = yr(this, g, e, n, l, d, f, E, R, v), r && (r.faceIndex = Math.floor(S / 3), r.face.materialIndex = p.materialIndex, t.push(r));
          }
        }
      else {
        const _ = Math.max(0, m.start), y = Math.min(c.count, m.start + m.count);
        for (let p = _, g = y; p < g; p += 3) {
          const C = p, w = p + 1, S = p + 2;
          r = yr(this, o, e, n, l, d, f, C, w, S), r && (r.faceIndex = Math.floor(p / 3), t.push(r));
        }
      }
  }
}
function qu(i, e, t, n, r, s, o, a) {
  let c;
  if (e.side === qt ? c = n.intersectTriangle(o, s, r, !0, a) : c = n.intersectTriangle(r, s, o, e.side === Fn, a), c === null) return null;
  Mr.copy(a), Mr.applyMatrix4(i.matrixWorld);
  const l = t.ray.origin.distanceTo(Mr);
  return l < t.near || l > t.far ? null : {
    distance: l,
    point: Mr.clone(),
    object: i
  };
}
function yr(i, e, t, n, r, s, o, a, c, l) {
  i.getVertexPosition(a, vr), i.getVertexPosition(c, _r), i.getVertexPosition(l, xr);
  const d = qu(i, e, t, n, vr, _r, xr, Ia);
  if (d) {
    const f = new G();
    un.getBarycoord(Ia, vr, _r, xr, f), r && (d.uv = un.getInterpolatedAttribute(r, a, c, l, f, new Ue())), s && (d.uv1 = un.getInterpolatedAttribute(s, a, c, l, f, new Ue())), o && (d.normal = un.getInterpolatedAttribute(o, a, c, l, f, new G()), d.normal.dot(n.direction) > 0 && d.normal.multiplyScalar(-1));
    const u = {
      a,
      b: c,
      c: l,
      normal: new G(),
      materialIndex: 0
    };
    un.getNormal(vr, _r, xr, u.normal), d.face = u, d.barycoord = f;
  }
  return d;
}
class Xu extends kt {
  /**
   * Constructs a new data texture.
   *
   * @param {?TypedArray} [data=null] - The buffer data.
   * @param {number} [width=1] - The width of the texture.
   * @param {number} [height=1] - The height of the texture.
   * @param {number} [format=RGBAFormat] - The texture format.
   * @param {number} [type=UnsignedByteType] - The texture type.
   * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=NearestFilter] - The mag filter value.
   * @param {number} [minFilter=NearestFilter] - The min filter value.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {string} [colorSpace=NoColorSpace] - The color space.
   */
  constructor(e = null, t = 1, n = 1, r, s, o, a, c, l = Ut, d = Ut, f, u) {
    super(null, o, a, c, l, d, r, s, f, u), this.isDataTexture = !0, this.image = { data: e, width: t, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
const ws = /* @__PURE__ */ new G(), Yu = /* @__PURE__ */ new G(), Ku = /* @__PURE__ */ new Xe();
class ii {
  /**
   * Constructs a new plane.
   *
   * @param {Vector3} [normal=(1,0,0)] - A unit length vector defining the normal of the plane.
   * @param {number} [constant=0] - The signed distance from the origin to the plane.
   */
  constructor(e = new G(1, 0, 0), t = 0) {
    this.isPlane = !0, this.normal = e, this.constant = t;
  }
  /**
   * Sets the plane components by copying the given values.
   *
   * @param {Vector3} normal - The normal.
   * @param {number} constant - The constant.
   * @return {Plane} A reference to this plane.
   */
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  /**
   * Sets the plane components by defining `x`, `y`, `z` as the
   * plane normal and `w` as the constant.
   *
   * @param {number} x - The value for the normal's x component.
   * @param {number} y - The value for the normal's y component.
   * @param {number} z - The value for the normal's z component.
   * @param {number} w - The constant value.
   * @return {Plane} A reference to this plane.
   */
  setComponents(e, t, n, r) {
    return this.normal.set(e, t, n), this.constant = r, this;
  }
  /**
   * Sets the plane from the given normal and coplanar point (that is a point
   * that lies onto the plane).
   *
   * @param {Vector3} normal - The normal.
   * @param {Vector3} point - A coplanar point.
   * @return {Plane} A reference to this plane.
   */
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  /**
   * Sets the plane from three coplanar points. The winding order is
   * assumed to be counter-clockwise, and determines the direction of
   * the plane normal.
   *
   * @param {Vector3} a - The first coplanar point.
   * @param {Vector3} b - The second coplanar point.
   * @param {Vector3} c - The third coplanar point.
   * @return {Plane} A reference to this plane.
   */
  setFromCoplanarPoints(e, t, n) {
    const r = ws.subVectors(n, t).cross(Yu.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(r, e), this;
  }
  /**
   * Copies the values of the given plane to this instance.
   *
   * @param {Plane} plane - The plane to copy.
   * @return {Plane} A reference to this plane.
   */
  copy(e) {
    return this.normal.copy(e.normal), this.constant = e.constant, this;
  }
  /**
   * Normalizes the plane normal and adjusts the constant accordingly.
   *
   * @return {Plane} A reference to this plane.
   */
  normalize() {
    const e = 1 / this.normal.length();
    return this.normal.multiplyScalar(e), this.constant *= e, this;
  }
  /**
   * Negates both the plane normal and the constant.
   *
   * @return {Plane} A reference to this plane.
   */
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  /**
   * Returns the signed distance from the given point to this plane.
   *
   * @param {Vector3} point - The point to compute the distance for.
   * @return {number} The signed distance.
   */
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  /**
   * Returns the signed distance from the given sphere to this plane.
   *
   * @param {Sphere} sphere - The sphere to compute the distance for.
   * @return {number} The signed distance.
   */
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  /**
   * Projects a the given point onto the plane.
   *
   * @param {Vector3} point - The point to project.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The projected point on the plane.
   */
  projectPoint(e, t) {
    return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  /**
   * Returns the intersection point of the passed line and the plane. Returns
   * `null` if the line does not intersect. Returns the line's starting point if
   * the line is coplanar with the plane.
   *
   * @param {Line3} line - The line to compute the intersection for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @param {boolean} [clampToLine=true] - Whether to clamp the intersection to the line segment.
   * @return {?Vector3} The intersection point. Returns `null` if no intersection is detected.
   */
  intersectLine(e, t, n = !0) {
    const r = e.delta(ws), s = this.normal.dot(r);
    if (s === 0)
      return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    const o = -(e.start.dot(this.normal) + this.constant) / s;
    return n === !0 && (o < 0 || o > 1) ? null : t.copy(e.start).addScaledVector(r, o);
  }
  /**
   * Returns `true` if the given line segment intersects with (passes through) the plane.
   *
   * @param {Line3} line - The line to test.
   * @return {boolean} Whether the given line segment intersects with the plane or not.
   */
  intersectsLine(e) {
    const t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
    return t < 0 && n > 0 || n < 0 && t > 0;
  }
  /**
   * Returns `true` if the given bounding box intersects with the plane.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the given bounding box intersects with the plane or not.
   */
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  /**
   * Returns `true` if the given bounding sphere intersects with the plane.
   *
   * @param {Sphere} sphere - The bounding sphere to test.
   * @return {boolean} Whether the given bounding sphere intersects with the plane or not.
   */
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  /**
   * Returns a coplanar vector to the plane, by calculating the
   * projection of the normal at the origin onto the plane.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The coplanar point.
   */
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  /**
   * Apply a 4x4 matrix to the plane. The matrix must be an affine, homogeneous transform.
   *
   * The optional normal matrix can be pre-computed like so:
   * ```js
   * const optionalNormalMatrix = new THREE.Matrix3().getNormalMatrix( matrix );
   * ```
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @param {Matrix4} [optionalNormalMatrix] - A pre-computed normal matrix.
   * @return {Plane} A reference to this plane.
   */
  applyMatrix4(e, t) {
    const n = t || Ku.getNormalMatrix(e), r = this.coplanarPoint(ws).applyMatrix4(e), s = this.normal.applyMatrix3(n).normalize();
    return this.constant = -r.dot(s), this;
  }
  /**
   * Translates the plane by the distance defined by the given offset vector.
   * Note that this only affects the plane constant and will not affect the normal vector.
   *
   * @param {Vector3} offset - The offset vector.
   * @return {Plane} A reference to this plane.
   */
  translate(e) {
    return this.constant -= e.dot(this.normal), this;
  }
  /**
   * Returns `true` if this plane is equal with the given one.
   *
   * @param {Plane} plane - The plane to test for equality.
   * @return {boolean} Whether this plane is equal with the given one.
   */
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  /**
   * Returns a new plane with copied values from this instance.
   *
   * @return {Plane} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
const ni = /* @__PURE__ */ new ea(), $u = /* @__PURE__ */ new Ue(0.5, 0.5), Er = /* @__PURE__ */ new G();
class sc {
  /**
   * Constructs a new frustum.
   *
   * @param {Plane} [p0] - The first plane that encloses the frustum.
   * @param {Plane} [p1] - The second plane that encloses the frustum.
   * @param {Plane} [p2] - The third plane that encloses the frustum.
   * @param {Plane} [p3] - The fourth plane that encloses the frustum.
   * @param {Plane} [p4] - The fifth plane that encloses the frustum.
   * @param {Plane} [p5] - The sixth plane that encloses the frustum.
   */
  constructor(e = new ii(), t = new ii(), n = new ii(), r = new ii(), s = new ii(), o = new ii()) {
    this.planes = [e, t, n, r, s, o];
  }
  /**
   * Sets the frustum planes by copying the given planes.
   *
   * @param {Plane} [p0] - The first plane that encloses the frustum.
   * @param {Plane} [p1] - The second plane that encloses the frustum.
   * @param {Plane} [p2] - The third plane that encloses the frustum.
   * @param {Plane} [p3] - The fourth plane that encloses the frustum.
   * @param {Plane} [p4] - The fifth plane that encloses the frustum.
   * @param {Plane} [p5] - The sixth plane that encloses the frustum.
   * @return {Frustum} A reference to this frustum.
   */
  set(e, t, n, r, s, o) {
    const a = this.planes;
    return a[0].copy(e), a[1].copy(t), a[2].copy(n), a[3].copy(r), a[4].copy(s), a[5].copy(o), this;
  }
  /**
   * Copies the values of the given frustum to this instance.
   *
   * @param {Frustum} frustum - The frustum to copy.
   * @return {Frustum} A reference to this frustum.
   */
  copy(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++)
      t[n].copy(e.planes[n]);
    return this;
  }
  /**
   * Sets the frustum planes from the given projection matrix.
   *
   * @param {Matrix4} m - The projection matrix.
   * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} coordinateSystem - The coordinate system.
   * @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
   * @return {Frustum} A reference to this frustum.
   */
  setFromProjectionMatrix(e, t = xn, n = !1) {
    const r = this.planes, s = e.elements, o = s[0], a = s[1], c = s[2], l = s[3], d = s[4], f = s[5], u = s[6], m = s[7], _ = s[8], y = s[9], p = s[10], g = s[11], C = s[12], w = s[13], S = s[14], M = s[15];
    if (r[0].setComponents(l - o, m - d, g - _, M - C).normalize(), r[1].setComponents(l + o, m + d, g + _, M + C).normalize(), r[2].setComponents(l + a, m + f, g + y, M + w).normalize(), r[3].setComponents(l - a, m - f, g - y, M - w).normalize(), n)
      r[4].setComponents(c, u, p, S).normalize(), r[5].setComponents(l - c, m - u, g - p, M - S).normalize();
    else if (r[4].setComponents(l - c, m - u, g - p, M - S).normalize(), t === xn)
      r[5].setComponents(l + c, m + u, g + p, M + S).normalize();
    else if (t === qr)
      r[5].setComponents(c, u, p, S).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  /**
   * Returns `true` if the 3D object's bounding sphere is intersecting this frustum.
   *
   * Note that the 3D object must have a geometry so that the bounding sphere can be calculated.
   *
   * @param {Object3D} object - The 3D object to test.
   * @return {boolean} Whether the 3D object's bounding sphere is intersecting this frustum or not.
   */
  intersectsObject(e) {
    if (e.boundingSphere !== void 0)
      e.boundingSphere === null && e.computeBoundingSphere(), ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      const t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(ni);
  }
  /**
   * Returns `true` if the given sprite is intersecting this frustum.
   *
   * @param {Sprite} sprite - The sprite to test.
   * @return {boolean} Whether the sprite is intersecting this frustum or not.
   */
  intersectsSprite(e) {
    ni.center.set(0, 0, 0);
    const t = $u.distanceTo(e.center);
    return ni.radius = 0.7071067811865476 + t, ni.applyMatrix4(e.matrixWorld), this.intersectsSphere(ni);
  }
  /**
   * Returns `true` if the given bounding sphere is intersecting this frustum.
   *
   * @param {Sphere} sphere - The bounding sphere to test.
   * @return {boolean} Whether the bounding sphere is intersecting this frustum or not.
   */
  intersectsSphere(e) {
    const t = this.planes, n = e.center, r = -e.radius;
    for (let s = 0; s < 6; s++)
      if (t[s].distanceToPoint(n) < r)
        return !1;
    return !0;
  }
  /**
   * Returns `true` if the given bounding box is intersecting this frustum.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the bounding box is intersecting this frustum or not.
   */
  intersectsBox(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++) {
      const r = t[n];
      if (Er.x = r.normal.x > 0 ? e.max.x : e.min.x, Er.y = r.normal.y > 0 ? e.max.y : e.min.y, Er.z = r.normal.z > 0 ? e.max.z : e.min.z, r.distanceToPoint(Er) < 0)
        return !1;
    }
    return !0;
  }
  /**
   * Returns `true` if the given point lies within the frustum.
   *
   * @param {Vector3} point - The point to test.
   * @return {boolean} Whether the point lies within this frustum or not.
   */
  containsPoint(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++)
      if (t[n].distanceToPoint(e) < 0)
        return !1;
    return !0;
  }
  /**
   * Returns a new frustum with copied values from this instance.
   *
   * @return {Frustum} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
class oc extends kt {
  /**
   * Constructs a new cube texture.
   *
   * @param {Array<Image>} [images=[]] - An array holding a image for each side of a cube.
   * @param {number} [mapping=CubeReflectionMapping] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=LinearFilter] - The mag filter value.
   * @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
   * @param {number} [format=RGBAFormat] - The texture format.
   * @param {number} [type=UnsignedByteType] - The texture type.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {string} [colorSpace=NoColorSpace] - The color space value.
   */
  constructor(e = [], t = ci, n, r, s, o, a, c, l, d) {
    super(e, t, n, r, s, o, a, c, l, d), this.isCubeTexture = !0, this.flipY = !1;
  }
  /**
   * Alias for {@link CubeTexture#image}.
   *
   * @type {Array<Image>}
   */
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class Ni extends kt {
  /**
   * Constructs a new depth texture.
   *
   * @param {number} width - The width of the texture.
   * @param {number} height - The height of the texture.
   * @param {number} [type=UnsignedIntType] - The texture type.
   * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=LinearFilter] - The mag filter value.
   * @param {number} [minFilter=LinearFilter] - The min filter value.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {number} [format=DepthFormat] - The texture format.
   * @param {number} [depth=1] - The depth of the texture.
   */
  constructor(e, t, n = En, r, s, o, a = Ut, c = Ut, l, d = Bn, f = 1) {
    if (d !== Bn && d !== ai)
      throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    const u = { width: e, height: t, depth: f };
    super(u, r, s, o, a, c, d, n, l), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new jo(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
  }
}
class Zu extends Ni {
  /**
   * Constructs a new cube depth texture.
   *
   * @param {number} size - The size (width and height) of each cube face.
   * @param {number} [type=UnsignedIntType] - The texture type.
   * @param {number} [mapping=CubeReflectionMapping] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=NearestFilter] - The mag filter value.
   * @param {number} [minFilter=NearestFilter] - The min filter value.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {number} [format=DepthFormat] - The texture format.
   */
  constructor(e, t = En, n = ci, r, s, o = Ut, a = Ut, c, l = Bn) {
    const d = { width: e, height: e, depth: 1 }, f = [d, d, d, d, d, d];
    super(e, e, t, n, r, s, o, a, c, l), this.image = f, this.isCubeDepthTexture = !0, this.isCubeTexture = !0;
  }
  /**
   * Alias for {@link CubeDepthTexture#image}.
   *
   * @type {Array<Image>}
   */
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class ac extends kt {
  /**
   * Creates a new raw texture.
   *
   * @param {?(WebGLTexture|GPUTexture)} [sourceTexture=null] - The external texture.
   */
  constructor(e = null) {
    super(), this.sourceTexture = e, this.isExternalTexture = !0;
  }
  copy(e) {
    return super.copy(e), this.sourceTexture = e.sourceTexture, this;
  }
}
class nr extends bn {
  /**
   * Constructs a new box geometry.
   *
   * @param {number} [width=1] - The width. That is, the length of the edges parallel to the X axis.
   * @param {number} [height=1] - The height. That is, the length of the edges parallel to the Y axis.
   * @param {number} [depth=1] - The depth. That is, the length of the edges parallel to the Z axis.
   * @param {number} [widthSegments=1] - Number of segmented rectangular faces along the width of the sides.
   * @param {number} [heightSegments=1] - Number of segmented rectangular faces along the height of the sides.
   * @param {number} [depthSegments=1] - Number of segmented rectangular faces along the depth of the sides.
   */
  constructor(e = 1, t = 1, n = 1, r = 1, s = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: e,
      height: t,
      depth: n,
      widthSegments: r,
      heightSegments: s,
      depthSegments: o
    };
    const a = this;
    r = Math.floor(r), s = Math.floor(s), o = Math.floor(o);
    const c = [], l = [], d = [], f = [];
    let u = 0, m = 0;
    _("z", "y", "x", -1, -1, n, t, e, o, s, 0), _("z", "y", "x", 1, -1, n, t, -e, o, s, 1), _("x", "z", "y", 1, 1, e, n, t, r, o, 2), _("x", "z", "y", 1, -1, e, n, -t, r, o, 3), _("x", "y", "z", 1, -1, e, t, n, r, s, 4), _("x", "y", "z", -1, -1, e, t, -n, r, s, 5), this.setIndex(c), this.setAttribute("position", new tn(l, 3)), this.setAttribute("normal", new tn(d, 3)), this.setAttribute("uv", new tn(f, 2));
    function _(y, p, g, C, w, S, M, E, R, v, A) {
      const O = S / R, U = M / v, D = S / 2, q = M / 2, Y = E / 2, B = R + 1, W = v + 1;
      let H = 0, L = 0;
      const ne = new G();
      for (let ie = 0; ie < W; ie++) {
        const ae = ie * U - q;
        for (let oe = 0; oe < B; oe++) {
          const ze = oe * O - D;
          ne[y] = ze * C, ne[p] = ae * w, ne[g] = Y, l.push(ne.x, ne.y, ne.z), ne[y] = 0, ne[p] = 0, ne[g] = E > 0 ? 1 : -1, d.push(ne.x, ne.y, ne.z), f.push(oe / R), f.push(1 - ie / v), H += 1;
        }
      }
      for (let ie = 0; ie < v; ie++)
        for (let ae = 0; ae < R; ae++) {
          const oe = u + ae + B * ie, ze = u + ae + B * (ie + 1), Ne = u + (ae + 1) + B * (ie + 1), Fe = u + (ae + 1) + B * ie;
          c.push(oe, ze, Fe), c.push(ze, Ne, Fe), L += 6;
        }
      a.addGroup(m, L, A), m += L, u += H;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {BoxGeometry} A new instance.
   */
  static fromJSON(e) {
    return new nr(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}
class Tn {
  /**
   * Constructs a new curve.
   */
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = !1, this.cacheArcLengths = null;
  }
  /**
   * This method returns a vector in 2D or 3D space (depending on the curve definition)
   * for the given interpolation factor.
   *
   * @abstract
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {(Vector2|Vector3)} The position on the curve. It can be a 2D or 3D vector depending on the curve definition.
   */
  getPoint() {
    Ve("Curve: .getPoint() not implemented.");
  }
  /**
   * This method returns a vector in 2D or 3D space (depending on the curve definition)
   * for the given interpolation factor. Unlike {@link Curve#getPoint}, this method honors the length
   * of the curve which equidistant samples.
   *
   * @param {number} u - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {(Vector2|Vector3)} The position on the curve. It can be a 2D or 3D vector depending on the curve definition.
   */
  getPointAt(e, t) {
    const n = this.getUtoTmapping(e);
    return this.getPoint(n, t);
  }
  /**
   * This method samples the curve via {@link Curve#getPoint} and returns an array of points representing
   * the curve shape.
   *
   * @param {number} [divisions=5] - The number of divisions.
   * @return {Array<(Vector2|Vector3)>} An array holding the sampled curve values. The number of points is `divisions + 1`.
   */
  getPoints(e = 5) {
    const t = [];
    for (let n = 0; n <= e; n++)
      t.push(this.getPoint(n / e));
    return t;
  }
  // Get sequence of points using getPointAt( u )
  /**
   * This method samples the curve via {@link Curve#getPointAt} and returns an array of points representing
   * the curve shape. Unlike {@link Curve#getPoints}, this method returns equi-spaced points across the entire
   * curve.
   *
   * @param {number} [divisions=5] - The number of divisions.
   * @return {Array<(Vector2|Vector3)>} An array holding the sampled curve values. The number of points is `divisions + 1`.
   */
  getSpacedPoints(e = 5) {
    const t = [];
    for (let n = 0; n <= e; n++)
      t.push(this.getPointAt(n / e));
    return t;
  }
  /**
   * Returns the total arc length of the curve.
   *
   * @return {number} The length of the curve.
   */
  getLength() {
    const e = this.getLengths();
    return e[e.length - 1];
  }
  /**
   * Returns an array of cumulative segment lengths of the curve.
   *
   * @param {number} [divisions=this.arcLengthDivisions] - The number of divisions.
   * @return {Array<number>} An array holding the cumulative segment lengths.
   */
  getLengths(e = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate)
      return this.cacheArcLengths;
    this.needsUpdate = !1;
    const t = [];
    let n, r = this.getPoint(0), s = 0;
    t.push(0);
    for (let o = 1; o <= e; o++)
      n = this.getPoint(o / e), s += n.distanceTo(r), t.push(s), r = n;
    return this.cacheArcLengths = t, t;
  }
  /**
   * Update the cumulative segment distance cache. The method must be called
   * every time curve parameters are changed. If an updated curve is part of a
   * composed curve like {@link CurvePath}, this method must be called on the
   * composed curve, too.
   */
  updateArcLengths() {
    this.needsUpdate = !0, this.getLengths();
  }
  /**
   * Given an interpolation factor in the range `[0,1]`, this method returns an updated
   * interpolation factor in the same range that can be ued to sample equidistant points
   * from a curve.
   *
   * @param {number} u - The interpolation factor.
   * @param {?number} distance - An optional distance on the curve.
   * @return {number} The updated interpolation factor.
   */
  getUtoTmapping(e, t = null) {
    const n = this.getLengths();
    let r = 0;
    const s = n.length;
    let o;
    t ? o = t : o = e * n[s - 1];
    let a = 0, c = s - 1, l;
    for (; a <= c; )
      if (r = Math.floor(a + (c - a) / 2), l = n[r] - o, l < 0)
        a = r + 1;
      else if (l > 0)
        c = r - 1;
      else {
        c = r;
        break;
      }
    if (r = c, n[r] === o)
      return r / (s - 1);
    const d = n[r], u = n[r + 1] - d, m = (o - d) / u;
    return (r + m) / (s - 1);
  }
  /**
   * Returns a unit vector tangent for the given interpolation factor.
   * If the derived curve does not implement its tangent derivation,
   * two points a small delta apart will be used to find its gradient
   * which seems to give a reasonable approximation.
   *
   * @param {number} t - The interpolation factor.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {(Vector2|Vector3)} The tangent vector.
   */
  getTangent(e, t) {
    let r = e - 1e-4, s = e + 1e-4;
    r < 0 && (r = 0), s > 1 && (s = 1);
    const o = this.getPoint(r), a = this.getPoint(s), c = t || (o.isVector2 ? new Ue() : new G());
    return c.copy(a).sub(o).normalize(), c;
  }
  /**
   * Same as {@link Curve#getTangent} but with equidistant samples.
   *
   * @param {number} u - The interpolation factor.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {(Vector2|Vector3)} The tangent vector.
   * @see {@link Curve#getPointAt}
   */
  getTangentAt(e, t) {
    const n = this.getUtoTmapping(e);
    return this.getTangent(n, t);
  }
  /**
   * Generates the Frenet Frames. Requires a curve definition in 3D space. Used
   * in geometries like {@link TubeGeometry} or {@link ExtrudeGeometry}.
   *
   * @param {number} segments - The number of segments.
   * @param {boolean} [closed=false] - Whether the curve is closed or not.
   * @return {{tangents: Array<Vector3>, normals: Array<Vector3>, binormals: Array<Vector3>}} The Frenet Frames.
   */
  computeFrenetFrames(e, t = !1) {
    const n = new G(), r = [], s = [], o = [], a = new G(), c = new Rt();
    for (let m = 0; m <= e; m++) {
      const _ = m / e;
      r[m] = this.getTangentAt(_, new G());
    }
    s[0] = new G(), o[0] = new G();
    let l = Number.MAX_VALUE;
    const d = Math.abs(r[0].x), f = Math.abs(r[0].y), u = Math.abs(r[0].z);
    d <= l && (l = d, n.set(1, 0, 0)), f <= l && (l = f, n.set(0, 1, 0)), u <= l && n.set(0, 0, 1), a.crossVectors(r[0], n).normalize(), s[0].crossVectors(r[0], a), o[0].crossVectors(r[0], s[0]);
    for (let m = 1; m <= e; m++) {
      if (s[m] = s[m - 1].clone(), o[m] = o[m - 1].clone(), a.crossVectors(r[m - 1], r[m]), a.length() > Number.EPSILON) {
        a.normalize();
        const _ = Math.acos(nt(r[m - 1].dot(r[m]), -1, 1));
        s[m].applyMatrix4(c.makeRotationAxis(a, _));
      }
      o[m].crossVectors(r[m], s[m]);
    }
    if (t === !0) {
      let m = Math.acos(nt(s[0].dot(s[e]), -1, 1));
      m /= e, r[0].dot(a.crossVectors(s[0], s[e])) > 0 && (m = -m);
      for (let _ = 1; _ <= e; _++)
        s[_].applyMatrix4(c.makeRotationAxis(r[_], m * _)), o[_].crossVectors(r[_], s[_]);
    }
    return {
      tangents: r,
      normals: s,
      binormals: o
    };
  }
  /**
   * Returns a new curve with copied values from this instance.
   *
   * @return {Curve} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given curve to this instance.
   *
   * @param {Curve} source - The curve to copy.
   * @return {Curve} A reference to this curve.
   */
  copy(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this;
  }
  /**
   * Serializes the curve into JSON.
   *
   * @return {Object} A JSON object representing the serialized curve.
   * @see {@link ObjectLoader#parse}
   */
  toJSON() {
    const e = {
      metadata: {
        version: 4.7,
        type: "Curve",
        generator: "Curve.toJSON"
      }
    };
    return e.arcLengthDivisions = this.arcLengthDivisions, e.type = this.type, e;
  }
  /**
   * Deserializes the curve from the given JSON.
   *
   * @param {Object} json - The JSON holding the serialized curve.
   * @return {Curve} A reference to this curve.
   */
  fromJSON(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this;
  }
}
class lc extends Tn {
  /**
   * Constructs a new ellipse curve.
   *
   * @param {number} [aX=0] - The X center of the ellipse.
   * @param {number} [aY=0] - The Y center of the ellipse.
   * @param {number} [xRadius=1] - The radius of the ellipse in the x direction.
   * @param {number} [yRadius=1] - The radius of the ellipse in the y direction.
   * @param {number} [aStartAngle=0] - The start angle of the curve in radians starting from the positive X axis.
   * @param {number} [aEndAngle=Math.PI*2] - The end angle of the curve in radians starting from the positive X axis.
   * @param {boolean} [aClockwise=false] - Whether the ellipse is drawn clockwise or not.
   * @param {number} [aRotation=0] - The rotation angle of the ellipse in radians, counterclockwise from the positive X axis.
   */
  constructor(e = 0, t = 0, n = 1, r = 1, s = 0, o = Math.PI * 2, a = !1, c = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = n, this.yRadius = r, this.aStartAngle = s, this.aEndAngle = o, this.aClockwise = a, this.aRotation = c;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the curve.
   */
  getPoint(e, t = new Ue()) {
    const n = t, r = Math.PI * 2;
    let s = this.aEndAngle - this.aStartAngle;
    const o = Math.abs(s) < Number.EPSILON;
    for (; s < 0; ) s += r;
    for (; s > r; ) s -= r;
    s < Number.EPSILON && (o ? s = 0 : s = r), this.aClockwise === !0 && !o && (s === r ? s = -r : s = s - r);
    const a = this.aStartAngle + e * s;
    let c = this.aX + this.xRadius * Math.cos(a), l = this.aY + this.yRadius * Math.sin(a);
    if (this.aRotation !== 0) {
      const d = Math.cos(this.aRotation), f = Math.sin(this.aRotation), u = c - this.aX, m = l - this.aY;
      c = u * d - m * f + this.aX, l = u * f + m * d + this.aY;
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
class Ju extends lc {
  /**
   * Constructs a new arc curve.
   *
   * @param {number} [aX=0] - The X center of the ellipse.
   * @param {number} [aY=0] - The Y center of the ellipse.
   * @param {number} [aRadius=1] - The radius of the ellipse in the x direction.
   * @param {number} [aStartAngle=0] - The start angle of the curve in radians starting from the positive X axis.
   * @param {number} [aEndAngle=Math.PI*2] - The end angle of the curve in radians starting from the positive X axis.
   * @param {boolean} [aClockwise=false] - Whether the ellipse is drawn clockwise or not.
   */
  constructor(e, t, n, r, s, o) {
    super(e, t, n, n, r, s, o), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function ta() {
  let i = 0, e = 0, t = 0, n = 0;
  function r(s, o, a, c) {
    i = s, e = a, t = -3 * s + 3 * o - 2 * a - c, n = 2 * s - 2 * o + a + c;
  }
  return {
    initCatmullRom: function(s, o, a, c, l) {
      r(o, a, l * (a - s), l * (c - o));
    },
    initNonuniformCatmullRom: function(s, o, a, c, l, d, f) {
      let u = (o - s) / l - (a - s) / (l + d) + (a - o) / d, m = (a - o) / d - (c - o) / (d + f) + (c - a) / f;
      u *= d, m *= d, r(o, a, u, m);
    },
    calc: function(s) {
      const o = s * s, a = o * s;
      return i + e * s + t * o + n * a;
    }
  };
}
const Ua = /* @__PURE__ */ new G(), Na = /* @__PURE__ */ new G(), Rs = /* @__PURE__ */ new ta(), Cs = /* @__PURE__ */ new ta(), Ps = /* @__PURE__ */ new ta();
class Qu extends Tn {
  /**
   * Constructs a new Catmull-Rom curve.
   *
   * @param {Array<Vector3>} [points] - An array of 3D points defining the curve.
   * @param {boolean} [closed=false] - Whether the curve is closed or not.
   * @param {('centripetal'|'chordal'|'catmullrom')} [curveType='centripetal'] - The curve type.
   * @param {number} [tension=0.5] - Tension of the curve.
   */
  constructor(e = [], t = !1, n = "centripetal", r = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = n, this.tension = r;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector3} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector3} The position on the curve.
   */
  getPoint(e, t = new G()) {
    const n = t, r = this.points, s = r.length, o = (s - (this.closed ? 0 : 1)) * e;
    let a = Math.floor(o), c = o - a;
    this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / s) + 1) * s : c === 0 && a === s - 1 && (a = s - 2, c = 1);
    let l, d;
    this.closed || a > 0 ? l = r[(a - 1) % s] : (Na.subVectors(r[0], r[1]).add(r[0]), l = Na);
    const f = r[a % s], u = r[(a + 1) % s];
    if (this.closed || a + 2 < s ? d = r[(a + 2) % s] : (Ua.subVectors(r[s - 1], r[s - 2]).add(r[s - 1]), d = Ua), this.curveType === "centripetal" || this.curveType === "chordal") {
      const m = this.curveType === "chordal" ? 0.5 : 0.25;
      let _ = Math.pow(l.distanceToSquared(f), m), y = Math.pow(f.distanceToSquared(u), m), p = Math.pow(u.distanceToSquared(d), m);
      y < 1e-4 && (y = 1), _ < 1e-4 && (_ = y), p < 1e-4 && (p = y), Rs.initNonuniformCatmullRom(l.x, f.x, u.x, d.x, _, y, p), Cs.initNonuniformCatmullRom(l.y, f.y, u.y, d.y, _, y, p), Ps.initNonuniformCatmullRom(l.z, f.z, u.z, d.z, _, y, p);
    } else this.curveType === "catmullrom" && (Rs.initCatmullRom(l.x, f.x, u.x, d.x, this.tension), Cs.initCatmullRom(l.y, f.y, u.y, d.y, this.tension), Ps.initCatmullRom(l.z, f.z, u.z, d.z, this.tension));
    return n.set(
      Rs.calc(c),
      Cs.calc(c),
      Ps.calc(c)
    ), n;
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
      this.points.push(new G().fromArray(r));
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
}
function Fa(i, e, t, n, r) {
  const s = (n - e) * 0.5, o = (r - t) * 0.5, a = i * i, c = i * a;
  return (2 * t - 2 * n + s + o) * c + (-3 * t + 3 * n - 2 * s - o) * a + s * i + t;
}
function ju(i, e) {
  const t = 1 - i;
  return t * t * e;
}
function ef(i, e) {
  return 2 * (1 - i) * i * e;
}
function tf(i, e) {
  return i * i * e;
}
function Zi(i, e, t, n) {
  return ju(i, e) + ef(i, t) + tf(i, n);
}
function nf(i, e) {
  const t = 1 - i;
  return t * t * t * e;
}
function rf(i, e) {
  const t = 1 - i;
  return 3 * t * t * i * e;
}
function sf(i, e) {
  return 3 * (1 - i) * i * i * e;
}
function of(i, e) {
  return i * i * i * e;
}
function Ji(i, e, t, n, r) {
  return nf(i, e) + rf(i, t) + sf(i, n) + of(i, r);
}
class af extends Tn {
  /**
   * Constructs a new Cubic Bezier curve.
   *
   * @param {Vector2} [v0] - The start point.
   * @param {Vector2} [v1] - The first control point.
   * @param {Vector2} [v2] - The second control point.
   * @param {Vector2} [v3] - The end point.
   */
  constructor(e = new Ue(), t = new Ue(), n = new Ue(), r = new Ue()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = r;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the curve.
   */
  getPoint(e, t = new Ue()) {
    const n = t, r = this.v0, s = this.v1, o = this.v2, a = this.v3;
    return n.set(
      Ji(e, r.x, s.x, o.x, a.x),
      Ji(e, r.y, s.y, o.y, a.y)
    ), n;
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
class lf extends Tn {
  /**
   * Constructs a new Cubic Bezier curve.
   *
   * @param {Vector3} [v0] - The start point.
   * @param {Vector3} [v1] - The first control point.
   * @param {Vector3} [v2] - The second control point.
   * @param {Vector3} [v3] - The end point.
   */
  constructor(e = new G(), t = new G(), n = new G(), r = new G()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = r;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector3} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector3} The position on the curve.
   */
  getPoint(e, t = new G()) {
    const n = t, r = this.v0, s = this.v1, o = this.v2, a = this.v3;
    return n.set(
      Ji(e, r.x, s.x, o.x, a.x),
      Ji(e, r.y, s.y, o.y, a.y),
      Ji(e, r.z, s.z, o.z, a.z)
    ), n;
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
class cf extends Tn {
  /**
   * Constructs a new line curve.
   *
   * @param {Vector2} [v1] - The start point.
   * @param {Vector2} [v2] - The end point.
   */
  constructor(e = new Ue(), t = new Ue()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = e, this.v2 = t;
  }
  /**
   * Returns a point on the line.
   *
   * @param {number} t - A interpolation factor representing a position on the line. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the line.
   */
  getPoint(e, t = new Ue()) {
    const n = t;
    return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new Ue()) {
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
class uf extends Tn {
  /**
   * Constructs a new line curve.
   *
   * @param {Vector3} [v1] - The start point.
   * @param {Vector3} [v2] - The end point.
   */
  constructor(e = new G(), t = new G()) {
    super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = e, this.v2 = t;
  }
  /**
   * Returns a point on the line.
   *
   * @param {number} t - A interpolation factor representing a position on the line. Must be in the range `[0,1]`.
   * @param {Vector3} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector3} The position on the line.
   */
  getPoint(e, t = new G()) {
    const n = t;
    return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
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
class ff extends Tn {
  /**
   * Constructs a new Quadratic Bezier curve.
   *
   * @param {Vector2} [v0] - The start point.
   * @param {Vector2} [v1] - The control point.
   * @param {Vector2} [v2] - The end point.
   */
  constructor(e = new Ue(), t = new Ue(), n = new Ue()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the curve.
   */
  getPoint(e, t = new Ue()) {
    const n = t, r = this.v0, s = this.v1, o = this.v2;
    return n.set(
      Zi(e, r.x, s.x, o.x),
      Zi(e, r.y, s.y, o.y)
    ), n;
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
class cc extends Tn {
  /**
   * Constructs a new Quadratic Bezier curve.
   *
   * @param {Vector3} [v0] - The start point.
   * @param {Vector3} [v1] - The control point.
   * @param {Vector3} [v2] - The end point.
   */
  constructor(e = new G(), t = new G(), n = new G()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector3} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector3} The position on the curve.
   */
  getPoint(e, t = new G()) {
    const n = t, r = this.v0, s = this.v1, o = this.v2;
    return n.set(
      Zi(e, r.x, s.x, o.x),
      Zi(e, r.y, s.y, o.y),
      Zi(e, r.z, s.z, o.z)
    ), n;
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
class df extends Tn {
  /**
   * Constructs a new 2D spline curve.
   *
   * @param {Array<Vector2>} [points] -  An array of 2D points defining the curve.
   */
  constructor(e = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = e;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the curve.
   */
  getPoint(e, t = new Ue()) {
    const n = t, r = this.points, s = (r.length - 1) * e, o = Math.floor(s), a = s - o, c = r[o === 0 ? o : o - 1], l = r[o], d = r[o > r.length - 2 ? r.length - 1 : o + 1], f = r[o > r.length - 3 ? r.length - 1 : o + 2];
    return n.set(
      Fa(a, c.x, l.x, d.x, f.x),
      Fa(a, c.y, l.y, d.y, f.y)
    ), n;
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
      this.points.push(new Ue().fromArray(r));
    }
    return this;
  }
}
var hf = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: Ju,
  CatmullRomCurve3: Qu,
  CubicBezierCurve: af,
  CubicBezierCurve3: lf,
  EllipseCurve: lc,
  LineCurve: cf,
  LineCurve3: uf,
  QuadraticBezierCurve: ff,
  QuadraticBezierCurve3: cc,
  SplineCurve: df
});
class ir extends bn {
  /**
   * Constructs a new plane geometry.
   *
   * @param {number} [width=1] - The width along the X axis.
   * @param {number} [height=1] - The height along the Y axis
   * @param {number} [widthSegments=1] - The number of segments along the X axis.
   * @param {number} [heightSegments=1] - The number of segments along the Y axis.
   */
  constructor(e = 1, t = 1, n = 1, r = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: e,
      height: t,
      widthSegments: n,
      heightSegments: r
    };
    const s = e / 2, o = t / 2, a = Math.floor(n), c = Math.floor(r), l = a + 1, d = c + 1, f = e / a, u = t / c, m = [], _ = [], y = [], p = [];
    for (let g = 0; g < d; g++) {
      const C = g * u - o;
      for (let w = 0; w < l; w++) {
        const S = w * f - s;
        _.push(S, -C, 0), y.push(0, 0, 1), p.push(w / a), p.push(1 - g / c);
      }
    }
    for (let g = 0; g < c; g++)
      for (let C = 0; C < a; C++) {
        const w = C + l * g, S = C + l * (g + 1), M = C + 1 + l * (g + 1), E = C + 1 + l * g;
        m.push(w, S, E), m.push(S, M, E);
      }
    this.setIndex(m), this.setAttribute("position", new tn(_, 3)), this.setAttribute("normal", new tn(y, 3)), this.setAttribute("uv", new tn(p, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {PlaneGeometry} A new instance.
   */
  static fromJSON(e) {
    return new ir(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}
class na extends bn {
  /**
   * Constructs a new tube geometry.
   *
   * @param {Curve} [path=QuadraticBezierCurve3] - A 3D curve defining the path of the tube.
   * @param {number} [tubularSegments=64] - The number of segments that make up the tube.
   * @param {number} [radius=1] -The radius of the tube.
   * @param {number} [radialSegments=8] - The number of segments that make up the cross-section.
   * @param {boolean} [closed=false] - Whether the tube is closed or not.
   */
  constructor(e = new cc(new G(-1, -1, 0), new G(-1, 1, 0), new G(1, 1, 0)), t = 64, n = 1, r = 8, s = !1) {
    super(), this.type = "TubeGeometry", this.parameters = {
      path: e,
      tubularSegments: t,
      radius: n,
      radialSegments: r,
      closed: s
    };
    const o = e.computeFrenetFrames(t, s);
    this.tangents = o.tangents, this.normals = o.normals, this.binormals = o.binormals;
    const a = new G(), c = new G(), l = new Ue();
    let d = new G();
    const f = [], u = [], m = [], _ = [];
    y(), this.setIndex(_), this.setAttribute("position", new tn(f, 3)), this.setAttribute("normal", new tn(u, 3)), this.setAttribute("uv", new tn(m, 2));
    function y() {
      for (let w = 0; w < t; w++)
        p(w);
      p(s === !1 ? t : 0), C(), g();
    }
    function p(w) {
      d = e.getPointAt(w / t, d);
      const S = o.normals[w], M = o.binormals[w];
      for (let E = 0; E <= r; E++) {
        const R = E / r * Math.PI * 2, v = Math.sin(R), A = -Math.cos(R);
        c.x = A * S.x + v * M.x, c.y = A * S.y + v * M.y, c.z = A * S.z + v * M.z, c.normalize(), u.push(c.x, c.y, c.z), a.x = d.x + n * c.x, a.y = d.y + n * c.y, a.z = d.z + n * c.z, f.push(a.x, a.y, a.z);
      }
    }
    function g() {
      for (let w = 1; w <= t; w++)
        for (let S = 1; S <= r; S++) {
          const M = (r + 1) * (w - 1) + (S - 1), E = (r + 1) * w + (S - 1), R = (r + 1) * w + S, v = (r + 1) * (w - 1) + S;
          _.push(M, E, v), _.push(E, R, v);
        }
    }
    function C() {
      for (let w = 0; w <= t; w++)
        for (let S = 0; S <= r; S++)
          l.x = w / t, l.y = S / r, m.push(l.x, l.y);
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.path = this.parameters.path.toJSON(), e;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {TubeGeometry} A new instance.
   */
  static fromJSON(e) {
    return new na(
      new hf[e.path.type]().fromJSON(e.path),
      e.tubularSegments,
      e.radius,
      e.radialSegments,
      e.closed
    );
  }
}
function Fi(i) {
  const e = {};
  for (const t in i) {
    e[t] = {};
    for (const n in i[t]) {
      const r = i[t][n];
      if (Oa(r))
        r.isRenderTargetTexture ? (Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][n] = null) : e[t][n] = r.clone();
      else if (Array.isArray(r))
        if (Oa(r[0])) {
          const s = [];
          for (let o = 0, a = r.length; o < a; o++)
            s[o] = r[o].clone();
          e[t][n] = s;
        } else
          e[t][n] = r.slice();
      else
        e[t][n] = r;
    }
  }
  return e;
}
function Vt(i) {
  const e = {};
  for (let t = 0; t < i.length; t++) {
    const n = Fi(i[t]);
    for (const r in n)
      e[r] = n[r];
  }
  return e;
}
function Oa(i) {
  return i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion);
}
function pf(i) {
  const e = [];
  for (let t = 0; t < i.length; t++)
    e.push(i[t].clone());
  return e;
}
function uc(i) {
  const e = i.getRenderTarget();
  return e === null ? i.outputColorSpace : e.isXRRenderTarget === !0 ? e.texture.colorSpace : st.workingColorSpace;
}
const mf = { clone: Fi, merge: Vt };
var gf = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, vf = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class nn extends Jr {
  /**
   * Constructs a new shader material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = gf, this.fragmentShader = vf, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
      clipCullDistance: !1,
      // set to use vertex shader clipping
      multiDraw: !1
      // set to use vertex shader multi_draw / enable gl_DrawID
    }, this.defaultAttributeValues = {
      color: [1, 1, 1],
      uv: [0, 0],
      uv1: [0, 0]
    }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Fi(e.uniforms), this.uniformsGroups = pf(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues), this.index0AttributeName = e.index0AttributeName, this.uniformsNeedUpdate = e.uniformsNeedUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (const r in this.uniforms) {
      const o = this.uniforms[r].value;
      o && o.isTexture ? t.uniforms[r] = {
        type: "t",
        value: o.toJSON(e).uuid
      } : o && o.isColor ? t.uniforms[r] = {
        type: "c",
        value: o.getHex()
      } : o && o.isVector2 ? t.uniforms[r] = {
        type: "v2",
        value: o.toArray()
      } : o && o.isVector3 ? t.uniforms[r] = {
        type: "v3",
        value: o.toArray()
      } : o && o.isVector4 ? t.uniforms[r] = {
        type: "v4",
        value: o.toArray()
      } : o && o.isMatrix3 ? t.uniforms[r] = {
        type: "m3",
        value: o.toArray()
      } : o && o.isMatrix4 ? t.uniforms[r] = {
        type: "m4",
        value: o.toArray()
      } : t.uniforms[r] = {
        value: o
      };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
    const n = {};
    for (const r in this.extensions)
      this.extensions[r] === !0 && (n[r] = !0);
    return Object.keys(n).length > 0 && (t.extensions = n), t;
  }
  /**
   * Deserializes the material from the given JSON.
   *
   * @param {Object} json - The JSON holding the serialized material.
   * @param {Object<string,Texture>} textures - A dictionary holding textures referenced by the material.
   * @return {ShaderMaterial} A reference to this material.
   */
  fromJSON(e, t) {
    if (super.fromJSON(e, t), e.uniforms !== void 0)
      for (const n in e.uniforms) {
        const r = e.uniforms[n];
        switch (this.uniforms[n] = {}, r.type) {
          case "t":
            this.uniforms[n].value = t[r.value] || null;
            break;
          case "c":
            this.uniforms[n].value = new lt().setHex(r.value);
            break;
          case "v2":
            this.uniforms[n].value = new Ue().fromArray(r.value);
            break;
          case "v3":
            this.uniforms[n].value = new G().fromArray(r.value);
            break;
          case "v4":
            this.uniforms[n].value = new bt().fromArray(r.value);
            break;
          case "m3":
            this.uniforms[n].value = new Xe().fromArray(r.value);
            break;
          case "m4":
            this.uniforms[n].value = new Rt().fromArray(r.value);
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
class _f extends nn {
  /**
   * Constructs a new raw shader material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(e), this.isRawShaderMaterial = !0, this.type = "RawShaderMaterial";
  }
}
class xf extends Jr {
  /**
   * Constructs a new mesh depth material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = pu, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
  }
}
class Sf extends Jr {
  /**
   * Constructs a new mesh distance material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(e) {
    super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
  }
}
const br = /* @__PURE__ */ new G(), Tr = /* @__PURE__ */ new Oi(), mn = /* @__PURE__ */ new G();
class fc extends Jt {
  /**
   * Constructs a new camera.
   */
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new Rt(), this.projectionMatrix = new Rt(), this.projectionMatrixInverse = new Rt(), this.coordinateSystem = xn, this._reversedDepth = !1;
  }
  /**
   * The flag that indicates whether the camera uses a reversed depth buffer.
   *
   * @type {boolean}
   * @default false
   */
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(e, t) {
    return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
  }
  /**
   * Returns a vector representing the ("look") direction of the 3D object in world space.
   *
   * This method is overwritten since cameras have a different forward vector compared to other
   * 3D objects. A camera looks down its local, negative z-axis by default.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's direction in world space.
   */
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.matrixWorld.decompose(br, Tr, mn), mn.x === 1 && mn.y === 1 && mn.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(br, Tr, mn.set(1, 1, 1)).invert();
  }
  updateWorldMatrix(e, t, n = !1) {
    super.updateWorldMatrix(e, t, n), this.matrixWorld.decompose(br, Tr, mn), mn.x === 1 && mn.y === 1 && mn.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(br, Tr, mn.set(1, 1, 1)).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Yn = /* @__PURE__ */ new G(), Ba = /* @__PURE__ */ new Ue(), za = /* @__PURE__ */ new Ue();
class cn extends fc {
  /**
   * Constructs a new perspective camera.
   *
   * @param {number} [fov=50] - The vertical field of view.
   * @param {number} [aspect=1] - The aspect ratio.
   * @param {number} [near=0.1] - The camera's near plane.
   * @param {number} [far=2000] - The camera's far plane.
   */
  constructor(e = 50, t = 1, n = 0.1, r = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = r, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  /**
   * Sets the FOV by focal length in respect to the current {@link PerspectiveCamera#filmGauge}.
   *
   * The default film gauge is 35, so that the focal length can be specified for
   * a 35mm (full frame) camera.
   *
   * @param {number} focalLength - Values for focal length and film gauge must have the same unit.
   */
  setFocalLength(e) {
    const t = 0.5 * this.getFilmHeight() / e;
    this.fov = No * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  /**
   * Returns the focal length from the current {@link PerspectiveCamera#fov} and
   * {@link PerspectiveCamera#filmGauge}.
   *
   * @return {number} The computed focal length.
   */
  getFocalLength() {
    const e = Math.tan(rs * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  /**
   * Returns the current vertical field of view angle in degrees considering {@link PerspectiveCamera#zoom}.
   *
   * @return {number} The effective FOV.
   */
  getEffectiveFOV() {
    return No * 2 * Math.atan(
      Math.tan(rs * 0.5 * this.fov) / this.zoom
    );
  }
  /**
   * Returns the width of the image on the film. If {@link PerspectiveCamera#aspect} is greater than or
   * equal to one (landscape format), the result equals {@link PerspectiveCamera#filmGauge}.
   *
   * @return {number} The film width.
   */
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  /**
   * Returns the height of the image on the film. If {@link PerspectiveCamera#aspect} is greater than or
   * equal to one (landscape format), the result equals {@link PerspectiveCamera#filmGauge}.
   *
   * @return {number} The film width.
   */
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  /**
   * Computes the 2D bounds of the camera's viewable rectangle at a given distance along the viewing direction.
   * Sets `minTarget` and `maxTarget` to the coordinates of the lower-left and upper-right corners of the view rectangle.
   *
   * @param {number} distance - The viewing distance.
   * @param {Vector2} minTarget - The lower-left corner of the view rectangle is written into this vector.
   * @param {Vector2} maxTarget - The upper-right corner of the view rectangle is written into this vector.
   */
  getViewBounds(e, t, n) {
    Yn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(Yn.x, Yn.y).multiplyScalar(-e / Yn.z), Yn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(Yn.x, Yn.y).multiplyScalar(-e / Yn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   *
   * @param {number} distance - The viewing distance.
   * @param {Vector2} target - The target vector that is used to store result where x is width and y is height.
   * @returns {Vector2} The view size.
   */
  getViewSize(e, t) {
    return this.getViewBounds(e, Ba, za), t.subVectors(za, Ba);
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * For example, if you have 3x2 monitors and each monitor is 1920x1080 and
   * the monitors are in grid like this
   *```
   *   +---+---+---+
   *   | A | B | C |
   *   +---+---+---+
   *   | D | E | F |
   *   +---+---+---+
   *```
   * then for each monitor you would call it like this:
   *```js
   * const w = 1920;
   * const h = 1080;
   * const fullWidth = w * 3;
   * const fullHeight = h * 2;
   *
   * // --A--
   * camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 0, w, h );
   * // --B--
   * camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 0, w, h );
   * // --C--
   * camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 0, w, h );
   * // --D--
   * camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 1, w, h );
   * // --E--
   * camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 1, w, h );
   * // --F--
   * camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 1, w, h );
   * ```
   *
   * Note there is no reason monitors have to be the same size or in a grid.
   *
   * @param {number} fullWidth - The full width of multiview setup.
   * @param {number} fullHeight - The full height of multiview setup.
   * @param {number} x - The horizontal offset of the subcamera.
   * @param {number} y - The vertical offset of the subcamera.
   * @param {number} width - The width of subcamera.
   * @param {number} height - The height of subcamera.
   */
  setViewOffset(e, t, n, r, s, o) {
    this.aspect = e / t, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = s, this.view.height = o, this.updateProjectionMatrix();
  }
  /**
   * Removes the view offset from the projection matrix.
   */
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  /**
   * Updates the camera's projection matrix. Must be called after any change of
   * camera properties.
   */
  updateProjectionMatrix() {
    const e = this.near;
    let t = e * Math.tan(rs * 0.5 * this.fov) / this.zoom, n = 2 * t, r = this.aspect * n, s = -0.5 * r;
    const o = this.view;
    if (this.view !== null && this.view.enabled) {
      const c = o.fullWidth, l = o.fullHeight;
      s += o.offsetX * r / c, t -= o.offsetY * n / l, r *= o.width / c, n *= o.height / l;
    }
    const a = this.filmOffset;
    a !== 0 && (s += e * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(s, s + r, t, t - n, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
  }
}
class Qr extends fc {
  /**
   * Constructs a new orthographic camera.
   *
   * @param {number} [left=-1] - The left plane of the camera's frustum.
   * @param {number} [right=1] - The right plane of the camera's frustum.
   * @param {number} [top=1] - The top plane of the camera's frustum.
   * @param {number} [bottom=-1] - The bottom plane of the camera's frustum.
   * @param {number} [near=0.1] - The camera's near plane.
   * @param {number} [far=2000] - The camera's far plane.
   */
  constructor(e = -1, t = 1, n = 1, r = -1, s = 0.1, o = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = r, this.near = s, this.far = o, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * @param {number} fullWidth - The full width of multiview setup.
   * @param {number} fullHeight - The full height of multiview setup.
   * @param {number} x - The horizontal offset of the subcamera.
   * @param {number} y - The vertical offset of the subcamera.
   * @param {number} width - The width of subcamera.
   * @param {number} height - The height of subcamera.
   * @see {@link PerspectiveCamera#setViewOffset}
   */
  setViewOffset(e, t, n, r, s, o) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = s, this.view.height = o, this.updateProjectionMatrix();
  }
  /**
   * Removes the view offset from the projection matrix.
   */
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  /**
   * Updates the camera's projection matrix. Must be called after any change of
   * camera properties.
   */
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, r = (this.top + this.bottom) / 2;
    let s = n - e, o = n + e, a = r + t, c = r - t;
    if (this.view !== null && this.view.enabled) {
      const l = (this.right - this.left) / this.view.fullWidth / this.zoom, d = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      s += l * this.view.offsetX, o = s + l * this.view.width, a -= d * this.view.offsetY, c = a - d * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(s, o, a, c, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}
const Ai = -90, wi = 1;
class Mf extends Jt {
  /**
   * Constructs a new cube camera.
   *
   * @param {number} near - The camera's near plane.
   * @param {number} far - The camera's far plane.
   * @param {WebGLCubeRenderTarget} renderTarget - The cube render target.
   */
  constructor(e, t, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const r = new cn(Ai, wi, e, t);
    r.layers = this.layers, this.add(r);
    const s = new cn(Ai, wi, e, t);
    s.layers = this.layers, this.add(s);
    const o = new cn(Ai, wi, e, t);
    o.layers = this.layers, this.add(o);
    const a = new cn(Ai, wi, e, t);
    a.layers = this.layers, this.add(a);
    const c = new cn(Ai, wi, e, t);
    c.layers = this.layers, this.add(c);
    const l = new cn(Ai, wi, e, t);
    l.layers = this.layers, this.add(l);
  }
  /**
   * Must be called when the coordinate system of the cube camera is changed.
   */
  updateCoordinateSystem() {
    const e = this.coordinateSystem, t = this.children.concat(), [n, r, s, o, a, c] = t;
    for (const l of t) this.remove(l);
    if (e === xn)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), s.up.set(0, 0, -1), s.lookAt(0, 1, 0), o.up.set(0, 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), c.up.set(0, 1, 0), c.lookAt(0, 0, -1);
    else if (e === qr)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), s.up.set(0, 0, 1), s.lookAt(0, 1, 0), o.up.set(0, 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), c.up.set(0, -1, 0), c.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (const l of t)
      this.add(l), l.updateMatrixWorld();
  }
  /**
   * Calling this method will render the given scene with the given renderer
   * into the cube render target of the camera.
   *
   * @param {(Renderer|WebGLRenderer)} renderer - The renderer.
   * @param {Scene} scene - The scene to render.
   */
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: r } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    const [s, o, a, c, l, d] = this.children, f = e.getRenderTarget(), u = e.getActiveCubeFace(), m = e.getActiveMipmapLevel(), _ = e.xr.enabled;
    e.xr.enabled = !1;
    const y = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1;
    let p = !1;
    e.isWebGLRenderer === !0 ? p = e.state.buffers.depth.getReversed() : p = e.reversedDepthBuffer, e.setRenderTarget(n, 0, r), p && e.autoClear === !1 && e.clearDepth(), e.render(t, s), e.setRenderTarget(n, 1, r), p && e.autoClear === !1 && e.clearDepth(), e.render(t, o), e.setRenderTarget(n, 2, r), p && e.autoClear === !1 && e.clearDepth(), e.render(t, a), e.setRenderTarget(n, 3, r), p && e.autoClear === !1 && e.clearDepth(), e.render(t, c), e.setRenderTarget(n, 4, r), p && e.autoClear === !1 && e.clearDepth(), e.render(t, l), n.texture.generateMipmaps = y, e.setRenderTarget(n, 5, r), p && e.autoClear === !1 && e.clearDepth(), e.render(t, d), e.setRenderTarget(f, u, m), e.xr.enabled = _, n.texture.needsPMREMUpdate = !0;
  }
}
class yf extends cn {
  /**
   * Constructs a new array camera.
   *
   * @param {Array<PerspectiveCamera>} [array=[]] - An array of perspective sub cameras.
   */
  constructor(e = []) {
    super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = e;
  }
}
const aa = class aa {
  /**
   * Constructs a new 2x2 matrix. The arguments are supposed to be
   * in row-major order. If no arguments are provided, the constructor
   * initializes the matrix as an identity matrix.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   */
  constructor(e, t, n, r) {
    this.elements = [
      1,
      0,
      0,
      1
    ], e !== void 0 && this.set(e, t, n, r);
  }
  /**
   * Sets this matrix to the 2x2 identity matrix.
   *
   * @return {Matrix2} A reference to this matrix.
   */
  identity() {
    return this.set(
      1,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets the elements of the matrix from the given array.
   *
   * @param {Array<number>} array - The matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Matrix2} A reference to this matrix.
   */
  fromArray(e, t = 0) {
    for (let n = 0; n < 4; n++)
      this.elements[n] = e[n + t];
    return this;
  }
  /**
   * Sets the elements of the matrix.The arguments are supposed to be
   * in row-major order.
   *
   * @param {number} n11 - 1-1 matrix element.
   * @param {number} n12 - 1-2 matrix element.
   * @param {number} n21 - 2-1 matrix element.
   * @param {number} n22 - 2-2 matrix element.
   * @return {Matrix2} A reference to this matrix.
   */
  set(e, t, n, r) {
    const s = this.elements;
    return s[0] = e, s[2] = t, s[1] = n, s[3] = r, this;
  }
};
aa.prototype.isMatrix2 = !0;
let Ga = aa;
function Va(i, e, t, n) {
  const r = Ef(n);
  switch (t) {
    // https://registry.khronos.org/OpenGL-Refpages/es3.0/html/glTexImage2D.xhtml
    case Kl:
      return i * e;
    case Zl:
      return i * e / r.components * r.byteLength;
    case Ko:
      return i * e / r.components * r.byteLength;
    case ui:
      return i * e * 2 / r.components * r.byteLength;
    case $o:
      return i * e * 2 / r.components * r.byteLength;
    case $l:
      return i * e * 3 / r.components * r.byteLength;
    case fn:
      return i * e * 4 / r.components * r.byteLength;
    case Zo:
      return i * e * 4 / r.components * r.byteLength;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_s3tc_srgb/
    case Fr:
    case Or:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Br:
    case zr:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_pvrtc/
    case so:
    case ao:
      return Math.max(i, 16) * Math.max(e, 8) / 4;
    case ro:
    case oo:
      return Math.max(i, 8) * Math.max(e, 8) / 2;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_etc/
    case lo:
    case co:
    case fo:
    case ho:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case uo:
    case Vr:
    case po:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_astc/
    case mo:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case go:
      return Math.floor((i + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case vo:
      return Math.floor((i + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case _o:
      return Math.floor((i + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case xo:
      return Math.floor((i + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case So:
      return Math.floor((i + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case Mo:
      return Math.floor((i + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case yo:
      return Math.floor((i + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case Eo:
      return Math.floor((i + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case bo:
      return Math.floor((i + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case To:
      return Math.floor((i + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Ao:
      return Math.floor((i + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case wo:
      return Math.floor((i + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case Ro:
      return Math.floor((i + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_bptc/
    case Co:
    case Po:
    case Lo:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_rgtc/
    case Do:
    case Io:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 8;
    case kr:
    case Uo:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(
    `Unable to determine texture byte length for ${t} format.`
  );
}
function Ef(i) {
  switch (i) {
    case en:
    case Wl:
      return { byteLength: 1, components: 1 };
    case Qi:
    case ql:
    case On:
      return { byteLength: 2, components: 1 };
    case Xo:
    case Yo:
      return { byteLength: 2, components: 4 };
    case En:
    case qo:
    case _n:
      return { byteLength: 4, components: 1 };
    case Xl:
    case Yl:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: Wo
} }));
typeof window < "u" && (window.__THREE__ ? Ve("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = Wo);
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
function dc() {
  let i = null, e = !1, t = null, n = null;
  function r(s, o) {
    t(s, o), n = i.requestAnimationFrame(r);
  }
  return {
    start: function() {
      e !== !0 && t !== null && i !== null && (n = i.requestAnimationFrame(r), e = !0);
    },
    stop: function() {
      i !== null && i.cancelAnimationFrame(n), e = !1;
    },
    setAnimationLoop: function(s) {
      t = s;
    },
    setContext: function(s) {
      i = s;
    }
  };
}
function bf(i) {
  const e = /* @__PURE__ */ new WeakMap();
  function t(a, c) {
    const l = a.array, d = a.usage, f = l.byteLength, u = i.createBuffer();
    i.bindBuffer(c, u), i.bufferData(c, l, d), a.onUploadCallback();
    let m;
    if (l instanceof Float32Array)
      m = i.FLOAT;
    else if (typeof Float16Array < "u" && l instanceof Float16Array)
      m = i.HALF_FLOAT;
    else if (l instanceof Uint16Array)
      a.isFloat16BufferAttribute ? m = i.HALF_FLOAT : m = i.UNSIGNED_SHORT;
    else if (l instanceof Int16Array)
      m = i.SHORT;
    else if (l instanceof Uint32Array)
      m = i.UNSIGNED_INT;
    else if (l instanceof Int32Array)
      m = i.INT;
    else if (l instanceof Int8Array)
      m = i.BYTE;
    else if (l instanceof Uint8Array)
      m = i.UNSIGNED_BYTE;
    else if (l instanceof Uint8ClampedArray)
      m = i.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + l);
    return {
      buffer: u,
      type: m,
      bytesPerElement: l.BYTES_PER_ELEMENT,
      version: a.version,
      size: f
    };
  }
  function n(a, c, l) {
    const d = c.array, f = c.updateRanges;
    if (i.bindBuffer(l, a), f.length === 0)
      i.bufferSubData(l, 0, d);
    else {
      f.sort((m, _) => m.start - _.start);
      let u = 0;
      for (let m = 1; m < f.length; m++) {
        const _ = f[u], y = f[m];
        y.start <= _.start + _.count + 1 ? _.count = Math.max(
          _.count,
          y.start + y.count - _.start
        ) : (++u, f[u] = y);
      }
      f.length = u + 1;
      for (let m = 0, _ = f.length; m < _; m++) {
        const y = f[m];
        i.bufferSubData(
          l,
          y.start * d.BYTES_PER_ELEMENT,
          d,
          y.start,
          y.count
        );
      }
      c.clearUpdateRanges();
    }
    c.onUploadCallback();
  }
  function r(a) {
    return a.isInterleavedBufferAttribute && (a = a.data), e.get(a);
  }
  function s(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    const c = e.get(a);
    c && (i.deleteBuffer(c.buffer), e.delete(a));
  }
  function o(a, c) {
    if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) {
      const d = e.get(a);
      (!d || d.version < a.version) && e.set(a, {
        buffer: a.buffer,
        type: a.type,
        bytesPerElement: a.elementSize,
        version: a.version
      });
      return;
    }
    const l = e.get(a);
    if (l === void 0)
      e.set(a, t(a, c));
    else if (l.version < a.version) {
      if (l.size !== a.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(l.buffer, a, c), l.version = a.version;
    }
  }
  return {
    get: r,
    remove: s,
    update: o
  };
}
var Tf = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Af = `#ifdef USE_ALPHAHASH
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
#endif`, wf = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Rf = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Cf = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Pf = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Lf = `#ifdef USE_AOMAP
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
#endif`, Df = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, If = `#ifdef USE_BATCHING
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
#endif`, Uf = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Nf = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Ff = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Of = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, Bf = `#ifdef USE_IRIDESCENCE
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
#endif`, zf = `#ifdef USE_BUMPMAP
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
#endif`, Gf = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, Vf = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, kf = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Hf = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Wf = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`, qf = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`, Xf = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`, Yf = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`, Kf = `#define PI 3.141592653589793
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
} // validated`, $f = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, Zf = `vec3 transformedNormal = objectNormal;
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
#endif`, Jf = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Qf = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, jf = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, ed = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, td = "gl_FragColor = linearToOutputTexel( gl_FragColor );", nd = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, id = `#ifdef USE_ENVMAP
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
#endif`, rd = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`, sd = `#ifdef USE_ENVMAP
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
#endif`, od = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, ad = `#ifdef USE_ENVMAP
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
#endif`, ld = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, cd = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, ud = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, fd = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, dd = `#ifdef USE_GRADIENTMAP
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
}`, hd = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, pd = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, md = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, gd = `uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`, vd = `#ifdef USE_ENVMAP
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
#endif`, _d = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, xd = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, Sd = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Md = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, yd = `PhysicalMaterial material;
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
#endif`, Ed = `uniform sampler2D dfgLUT;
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
}`, bd = `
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
#endif`, Td = `#if defined( RE_IndirectDiffuse )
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
#endif`, Ad = `#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, wd = `#ifdef USE_LIGHT_PROBES_GRID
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
#endif`, Rd = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Cd = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Pd = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Ld = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, Dd = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Id = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Ud = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, Nd = `#if defined( USE_POINTS_UV )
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
#endif`, Fd = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Od = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Bd = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, zd = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Gd = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Vd = `#ifdef USE_MORPHTARGETS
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
#endif`, kd = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Hd = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, Wd = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, qd = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Xd = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Yd = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`, Kd = `#ifdef USE_NORMALMAP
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
#endif`, $d = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Zd = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Jd = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Qd = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, jd = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, eh = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, th = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, nh = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, ih = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, rh = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, sh = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, oh = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, ah = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, lh = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, ch = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, uh = `float getShadowMask() {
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
}`, fh = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, dh = `#ifdef USE_SKINNING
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
#endif`, hh = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, ph = `#ifdef USE_SKINNING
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
#endif`, mh = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, gh = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, vh = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, _h = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, xh = `#ifdef USE_TRANSMISSION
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
#endif`, Sh = `#ifdef USE_TRANSMISSION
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
#endif`, Mh = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, yh = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Eh = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, bh = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Th = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Ah = `uniform sampler2D t2D;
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
}`, wh = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Rh = `#ifdef ENVMAP_TYPE_CUBE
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
}`, Ch = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Ph = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Lh = `#include <common>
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
}`, Dh = `#if DEPTH_PACKING == 3200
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
}`, Ih = `#define DISTANCE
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
}`, Uh = `#define DISTANCE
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
}`, Nh = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Fh = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Oh = `uniform float scale;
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
}`, Bh = `uniform vec3 diffuse;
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
}`, zh = `#include <common>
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
}`, Gh = `uniform vec3 diffuse;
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
}`, Vh = `#define LAMBERT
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
}`, kh = `#define LAMBERT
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
}`, Hh = `#define MATCAP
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
}`, Wh = `#define MATCAP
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
}`, qh = `#define NORMAL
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
}`, Xh = `#define NORMAL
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
}`, Yh = `#define PHONG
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
}`, Kh = `#define PHONG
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
}`, $h = `#define STANDARD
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
}`, Zh = `#define STANDARD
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
}`, Jh = `#define TOON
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
}`, Qh = `#define TOON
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
}`, jh = `uniform float size;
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
}`, ep = `uniform vec3 diffuse;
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
}`, tp = `#include <common>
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
}`, np = `uniform vec3 color;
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
}`, ip = `uniform float rotation;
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
}`, rp = `uniform vec3 diffuse;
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
}`, Je = {
  alphahash_fragment: Tf,
  alphahash_pars_fragment: Af,
  alphamap_fragment: wf,
  alphamap_pars_fragment: Rf,
  alphatest_fragment: Cf,
  alphatest_pars_fragment: Pf,
  aomap_fragment: Lf,
  aomap_pars_fragment: Df,
  batching_pars_vertex: If,
  batching_vertex: Uf,
  begin_vertex: Nf,
  beginnormal_vertex: Ff,
  bsdfs: Of,
  iridescence_fragment: Bf,
  bumpmap_pars_fragment: zf,
  clipping_planes_fragment: Gf,
  clipping_planes_pars_fragment: Vf,
  clipping_planes_pars_vertex: kf,
  clipping_planes_vertex: Hf,
  color_fragment: Wf,
  color_pars_fragment: qf,
  color_pars_vertex: Xf,
  color_vertex: Yf,
  common: Kf,
  cube_uv_reflection_fragment: $f,
  defaultnormal_vertex: Zf,
  displacementmap_pars_vertex: Jf,
  displacementmap_vertex: Qf,
  emissivemap_fragment: jf,
  emissivemap_pars_fragment: ed,
  colorspace_fragment: td,
  colorspace_pars_fragment: nd,
  envmap_fragment: id,
  envmap_common_pars_fragment: rd,
  envmap_pars_fragment: sd,
  envmap_pars_vertex: od,
  envmap_physical_pars_fragment: vd,
  envmap_vertex: ad,
  fog_vertex: ld,
  fog_pars_vertex: cd,
  fog_fragment: ud,
  fog_pars_fragment: fd,
  gradientmap_pars_fragment: dd,
  lightmap_pars_fragment: hd,
  lights_lambert_fragment: pd,
  lights_lambert_pars_fragment: md,
  lights_pars_begin: gd,
  lights_toon_fragment: _d,
  lights_toon_pars_fragment: xd,
  lights_phong_fragment: Sd,
  lights_phong_pars_fragment: Md,
  lights_physical_fragment: yd,
  lights_physical_pars_fragment: Ed,
  lights_fragment_begin: bd,
  lights_fragment_maps: Td,
  lights_fragment_end: Ad,
  lightprobes_pars_fragment: wd,
  logdepthbuf_fragment: Rd,
  logdepthbuf_pars_fragment: Cd,
  logdepthbuf_pars_vertex: Pd,
  logdepthbuf_vertex: Ld,
  map_fragment: Dd,
  map_pars_fragment: Id,
  map_particle_fragment: Ud,
  map_particle_pars_fragment: Nd,
  metalnessmap_fragment: Fd,
  metalnessmap_pars_fragment: Od,
  morphinstance_vertex: Bd,
  morphcolor_vertex: zd,
  morphnormal_vertex: Gd,
  morphtarget_pars_vertex: Vd,
  morphtarget_vertex: kd,
  normal_fragment_begin: Hd,
  normal_fragment_maps: Wd,
  normal_pars_fragment: qd,
  normal_pars_vertex: Xd,
  normal_vertex: Yd,
  normalmap_pars_fragment: Kd,
  clearcoat_normal_fragment_begin: $d,
  clearcoat_normal_fragment_maps: Zd,
  clearcoat_pars_fragment: Jd,
  iridescence_pars_fragment: Qd,
  opaque_fragment: jd,
  packing: eh,
  premultiplied_alpha_fragment: th,
  project_vertex: nh,
  dithering_fragment: ih,
  dithering_pars_fragment: rh,
  roughnessmap_fragment: sh,
  roughnessmap_pars_fragment: oh,
  shadowmap_pars_fragment: ah,
  shadowmap_pars_vertex: lh,
  shadowmap_vertex: ch,
  shadowmask_pars_fragment: uh,
  skinbase_vertex: fh,
  skinning_pars_vertex: dh,
  skinning_vertex: hh,
  skinnormal_vertex: ph,
  specularmap_fragment: mh,
  specularmap_pars_fragment: gh,
  tonemapping_fragment: vh,
  tonemapping_pars_fragment: _h,
  transmission_fragment: xh,
  transmission_pars_fragment: Sh,
  uv_pars_fragment: Mh,
  uv_pars_vertex: yh,
  uv_vertex: Eh,
  worldpos_vertex: bh,
  background_vert: Th,
  background_frag: Ah,
  backgroundCube_vert: wh,
  backgroundCube_frag: Rh,
  cube_vert: Ch,
  cube_frag: Ph,
  depth_vert: Lh,
  depth_frag: Dh,
  distance_vert: Ih,
  distance_frag: Uh,
  equirect_vert: Nh,
  equirect_frag: Fh,
  linedashed_vert: Oh,
  linedashed_frag: Bh,
  meshbasic_vert: zh,
  meshbasic_frag: Gh,
  meshlambert_vert: Vh,
  meshlambert_frag: kh,
  meshmatcap_vert: Hh,
  meshmatcap_frag: Wh,
  meshnormal_vert: qh,
  meshnormal_frag: Xh,
  meshphong_vert: Yh,
  meshphong_frag: Kh,
  meshphysical_vert: $h,
  meshphysical_frag: Zh,
  meshtoon_vert: Jh,
  meshtoon_frag: Qh,
  points_vert: jh,
  points_frag: ep,
  shadow_vert: tp,
  shadow_frag: np,
  sprite_vert: ip,
  sprite_frag: rp
}, _e = {
  common: {
    diffuse: { value: /* @__PURE__ */ new lt(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Xe() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Xe() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new Xe() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new Xe() },
    reflectivity: { value: 1 },
    // basic, lambert, phong
    ior: { value: 1.5 },
    // physical
    refractionRatio: { value: 0.98 },
    // basic, lambert, phong
    dfgLUT: { value: null }
    // DFG LUT for physically-based rendering
  },
  aomap: {
    aoMap: { value: null },
    aoMapIntensity: { value: 1 },
    aoMapTransform: { value: /* @__PURE__ */ new Xe() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new Xe() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new Xe() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new Xe() },
    normalScale: { value: /* @__PURE__ */ new Ue(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new Xe() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new Xe() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new Xe() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new Xe() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new lt(16777215) }
  },
  lights: {
    ambientLightColor: { value: [] },
    lightProbe: { value: [] },
    directionalLights: { value: [], properties: {
      direction: {},
      color: {}
    } },
    directionalLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    directionalShadowMatrix: { value: [] },
    spotLights: { value: [], properties: {
      color: {},
      position: {},
      direction: {},
      distance: {},
      coneCos: {},
      penumbraCos: {},
      decay: {}
    } },
    spotLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    spotLightMap: { value: [] },
    spotLightMatrix: { value: [] },
    pointLights: { value: [], properties: {
      color: {},
      position: {},
      decay: {},
      distance: {}
    } },
    pointLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {},
      shadowCameraNear: {},
      shadowCameraFar: {}
    } },
    pointShadowMatrix: { value: [] },
    hemisphereLights: { value: [], properties: {
      direction: {},
      skyColor: {},
      groundColor: {}
    } },
    // TODO (abelnation): RectAreaLight BRDF data needs to be moved from example to main src
    rectAreaLights: { value: [], properties: {
      color: {},
      position: {},
      width: {},
      height: {}
    } },
    ltc_1: { value: null },
    ltc_2: { value: null },
    probesSH: { value: null },
    probesMin: { value: /* @__PURE__ */ new G() },
    probesMax: { value: /* @__PURE__ */ new G() },
    probesResolution: { value: /* @__PURE__ */ new G() }
  },
  points: {
    diffuse: { value: /* @__PURE__ */ new lt(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Xe() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new Xe() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new lt(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new Ue(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Xe() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Xe() },
    alphaTest: { value: 0 }
  }
}, vn = {
  basic: {
    uniforms: /* @__PURE__ */ Vt([
      _e.common,
      _e.specularmap,
      _e.envmap,
      _e.aomap,
      _e.lightmap,
      _e.fog
    ]),
    vertexShader: Je.meshbasic_vert,
    fragmentShader: Je.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ Vt([
      _e.common,
      _e.specularmap,
      _e.envmap,
      _e.aomap,
      _e.lightmap,
      _e.emissivemap,
      _e.bumpmap,
      _e.normalmap,
      _e.displacementmap,
      _e.fog,
      _e.lights,
      {
        emissive: { value: /* @__PURE__ */ new lt(0) },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Je.meshlambert_vert,
    fragmentShader: Je.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ Vt([
      _e.common,
      _e.specularmap,
      _e.envmap,
      _e.aomap,
      _e.lightmap,
      _e.emissivemap,
      _e.bumpmap,
      _e.normalmap,
      _e.displacementmap,
      _e.fog,
      _e.lights,
      {
        emissive: { value: /* @__PURE__ */ new lt(0) },
        specular: { value: /* @__PURE__ */ new lt(1118481) },
        shininess: { value: 30 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Je.meshphong_vert,
    fragmentShader: Je.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ Vt([
      _e.common,
      _e.envmap,
      _e.aomap,
      _e.lightmap,
      _e.emissivemap,
      _e.bumpmap,
      _e.normalmap,
      _e.displacementmap,
      _e.roughnessmap,
      _e.metalnessmap,
      _e.fog,
      _e.lights,
      {
        emissive: { value: /* @__PURE__ */ new lt(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Je.meshphysical_vert,
    fragmentShader: Je.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ Vt([
      _e.common,
      _e.aomap,
      _e.lightmap,
      _e.emissivemap,
      _e.bumpmap,
      _e.normalmap,
      _e.displacementmap,
      _e.gradientmap,
      _e.fog,
      _e.lights,
      {
        emissive: { value: /* @__PURE__ */ new lt(0) }
      }
    ]),
    vertexShader: Je.meshtoon_vert,
    fragmentShader: Je.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ Vt([
      _e.common,
      _e.bumpmap,
      _e.normalmap,
      _e.displacementmap,
      _e.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: Je.meshmatcap_vert,
    fragmentShader: Je.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ Vt([
      _e.points,
      _e.fog
    ]),
    vertexShader: Je.points_vert,
    fragmentShader: Je.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ Vt([
      _e.common,
      _e.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: Je.linedashed_vert,
    fragmentShader: Je.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ Vt([
      _e.common,
      _e.displacementmap
    ]),
    vertexShader: Je.depth_vert,
    fragmentShader: Je.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ Vt([
      _e.common,
      _e.bumpmap,
      _e.normalmap,
      _e.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Je.meshnormal_vert,
    fragmentShader: Je.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ Vt([
      _e.sprite,
      _e.fog
    ]),
    vertexShader: Je.sprite_vert,
    fragmentShader: Je.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new Xe() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: Je.background_vert,
    fragmentShader: Je.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new Xe() }
    },
    vertexShader: Je.backgroundCube_vert,
    fragmentShader: Je.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: Je.cube_vert,
    fragmentShader: Je.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: Je.equirect_vert,
    fragmentShader: Je.equirect_frag
  },
  distance: {
    uniforms: /* @__PURE__ */ Vt([
      _e.common,
      _e.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new G() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: Je.distance_vert,
    fragmentShader: Je.distance_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ Vt([
      _e.lights,
      _e.fog,
      {
        color: { value: /* @__PURE__ */ new lt(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Je.shadow_vert,
    fragmentShader: Je.shadow_frag
  }
};
vn.physical = {
  uniforms: /* @__PURE__ */ Vt([
    vn.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new Xe() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Xe() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new Ue(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new Xe() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new Xe() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new Xe() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new lt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new Xe() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Xe() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new Xe() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new Ue() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new Xe() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new lt(0) },
      specularColor: { value: /* @__PURE__ */ new lt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new Xe() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new Xe() },
      anisotropyVector: { value: /* @__PURE__ */ new Ue() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new Xe() }
    }
  ]),
  vertexShader: Je.meshphysical_vert,
  fragmentShader: Je.meshphysical_frag
};
const Ar = { r: 0, b: 0, g: 0 }, sp = /* @__PURE__ */ new Rt(), hc = /* @__PURE__ */ new Xe();
hc.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function op(i, e, t, n, r, s) {
  const o = new lt(0);
  let a = r === !0 ? 0 : 1, c, l, d = null, f = 0, u = null;
  function m(C) {
    let w = C.isScene === !0 ? C.background : null;
    if (w && w.isTexture) {
      const S = C.backgroundBlurriness > 0;
      w = e.get(w, S);
    }
    return w;
  }
  function _(C) {
    let w = !1;
    const S = m(C);
    S === null ? p(o, a) : S && S.isColor && (p(S, 1), w = !0);
    const M = i.xr.getEnvironmentBlendMode();
    M === "additive" ? t.buffers.color.setClear(0, 0, 0, 1, s) : M === "alpha-blend" && t.buffers.color.setClear(0, 0, 0, 0, s), (i.autoClear || w) && (t.buffers.depth.setTest(!0), t.buffers.depth.setMask(!0), t.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function y(C, w) {
    const S = m(w);
    S && (S.isCubeTexture || S.mapping === Zr) ? (l === void 0 && (l = new hn(
      new nr(1, 1, 1),
      new nn({
        name: "BackgroundCubeMaterial",
        uniforms: Fi(vn.backgroundCube.uniforms),
        vertexShader: vn.backgroundCube.vertexShader,
        fragmentShader: vn.backgroundCube.fragmentShader,
        side: qt,
        depthTest: !1,
        depthWrite: !1,
        fog: !1,
        allowOverride: !1
      })
    ), l.geometry.deleteAttribute("normal"), l.geometry.deleteAttribute("uv"), l.onBeforeRender = function(M, E, R) {
      this.matrixWorld.copyPosition(R.matrixWorld);
    }, Object.defineProperty(l.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), n.update(l)), l.material.uniforms.envMap.value = S, l.material.uniforms.backgroundBlurriness.value = w.backgroundBlurriness, l.material.uniforms.backgroundIntensity.value = w.backgroundIntensity, l.material.uniforms.backgroundRotation.value.setFromMatrix4(sp.makeRotationFromEuler(w.backgroundRotation)).transpose(), S.isCubeTexture && S.isRenderTargetTexture === !1 && l.material.uniforms.backgroundRotation.value.premultiply(hc), l.material.toneMapped = st.getTransfer(S.colorSpace) !== mt, (d !== S || f !== S.version || u !== i.toneMapping) && (l.material.needsUpdate = !0, d = S, f = S.version, u = i.toneMapping), l.layers.enableAll(), C.unshift(l, l.geometry, l.material, 0, 0, null)) : S && S.isTexture && (c === void 0 && (c = new hn(
      new ir(2, 2),
      new nn({
        name: "BackgroundMaterial",
        uniforms: Fi(vn.background.uniforms),
        vertexShader: vn.background.vertexShader,
        fragmentShader: vn.background.fragmentShader,
        side: Fn,
        depthTest: !1,
        depthWrite: !1,
        fog: !1,
        allowOverride: !1
      })
    ), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), n.update(c)), c.material.uniforms.t2D.value = S, c.material.uniforms.backgroundIntensity.value = w.backgroundIntensity, c.material.toneMapped = st.getTransfer(S.colorSpace) !== mt, S.matrixAutoUpdate === !0 && S.updateMatrix(), c.material.uniforms.uvTransform.value.copy(S.matrix), (d !== S || f !== S.version || u !== i.toneMapping) && (c.material.needsUpdate = !0, d = S, f = S.version, u = i.toneMapping), c.layers.enableAll(), C.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function p(C, w) {
    C.getRGB(Ar, uc(i)), t.buffers.color.setClear(Ar.r, Ar.g, Ar.b, w, s);
  }
  function g() {
    l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0);
  }
  return {
    getClearColor: function() {
      return o;
    },
    setClearColor: function(C, w = 1) {
      o.set(C), a = w, p(o, a);
    },
    getClearAlpha: function() {
      return a;
    },
    setClearAlpha: function(C) {
      a = C, p(o, a);
    },
    render: _,
    addToRenderList: y,
    dispose: g
  };
}
function ap(i, e) {
  const t = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, r = u(null);
  let s = r, o = !1;
  function a(U, D, q, Y, B) {
    let W = !1;
    const H = f(U, Y, q, D);
    s !== H && (s = H, l(s.object)), W = m(U, Y, q, B), W && _(U, Y, q, B), B !== null && e.update(B, i.ELEMENT_ARRAY_BUFFER), (W || o) && (o = !1, S(U, D, q, Y), B !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, e.get(B).buffer));
  }
  function c() {
    return i.createVertexArray();
  }
  function l(U) {
    return i.bindVertexArray(U);
  }
  function d(U) {
    return i.deleteVertexArray(U);
  }
  function f(U, D, q, Y) {
    const B = Y.wireframe === !0;
    let W = n[D.id];
    W === void 0 && (W = {}, n[D.id] = W);
    const H = U.isInstancedMesh === !0 ? U.id : 0;
    let L = W[H];
    L === void 0 && (L = {}, W[H] = L);
    let ne = L[q.id];
    ne === void 0 && (ne = {}, L[q.id] = ne);
    let ie = ne[B];
    return ie === void 0 && (ie = u(c()), ne[B] = ie), ie;
  }
  function u(U) {
    const D = [], q = [], Y = [];
    for (let B = 0; B < t; B++)
      D[B] = 0, q[B] = 0, Y[B] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: D,
      enabledAttributes: q,
      attributeDivisors: Y,
      object: U,
      attributes: {},
      index: null
    };
  }
  function m(U, D, q, Y) {
    const B = s.attributes, W = D.attributes;
    let H = 0;
    const L = q.getAttributes();
    for (const ne in L)
      if (L[ne].location >= 0) {
        const ae = B[ne];
        let oe = W[ne];
        if (oe === void 0 && (ne === "instanceMatrix" && U.instanceMatrix && (oe = U.instanceMatrix), ne === "instanceColor" && U.instanceColor && (oe = U.instanceColor)), ae === void 0 || ae.attribute !== oe || oe && ae.data !== oe.data) return !0;
        H++;
      }
    return s.attributesNum !== H || s.index !== Y;
  }
  function _(U, D, q, Y) {
    const B = {}, W = D.attributes;
    let H = 0;
    const L = q.getAttributes();
    for (const ne in L)
      if (L[ne].location >= 0) {
        let ae = W[ne];
        ae === void 0 && (ne === "instanceMatrix" && U.instanceMatrix && (ae = U.instanceMatrix), ne === "instanceColor" && U.instanceColor && (ae = U.instanceColor));
        const oe = {};
        oe.attribute = ae, ae && ae.data && (oe.data = ae.data), B[ne] = oe, H++;
      }
    s.attributes = B, s.attributesNum = H, s.index = Y;
  }
  function y() {
    const U = s.newAttributes;
    for (let D = 0, q = U.length; D < q; D++)
      U[D] = 0;
  }
  function p(U) {
    g(U, 0);
  }
  function g(U, D) {
    const q = s.newAttributes, Y = s.enabledAttributes, B = s.attributeDivisors;
    q[U] = 1, Y[U] === 0 && (i.enableVertexAttribArray(U), Y[U] = 1), B[U] !== D && (i.vertexAttribDivisor(U, D), B[U] = D);
  }
  function C() {
    const U = s.newAttributes, D = s.enabledAttributes;
    for (let q = 0, Y = D.length; q < Y; q++)
      D[q] !== U[q] && (i.disableVertexAttribArray(q), D[q] = 0);
  }
  function w(U, D, q, Y, B, W, H) {
    H === !0 ? i.vertexAttribIPointer(U, D, q, B, W) : i.vertexAttribPointer(U, D, q, Y, B, W);
  }
  function S(U, D, q, Y) {
    y();
    const B = Y.attributes, W = q.getAttributes(), H = D.defaultAttributeValues;
    for (const L in W) {
      const ne = W[L];
      if (ne.location >= 0) {
        let ie = B[L];
        if (ie === void 0 && (L === "instanceMatrix" && U.instanceMatrix && (ie = U.instanceMatrix), L === "instanceColor" && U.instanceColor && (ie = U.instanceColor)), ie !== void 0) {
          const ae = ie.normalized, oe = ie.itemSize, ze = e.get(ie);
          if (ze === void 0) continue;
          const Ne = ze.buffer, Fe = ze.type, Z = ze.bytesPerElement, ce = Fe === i.INT || Fe === i.UNSIGNED_INT || ie.gpuType === qo;
          if (ie.isInterleavedBufferAttribute) {
            const j = ie.data, Ee = j.stride, me = ie.offset;
            if (j.isInstancedInterleavedBuffer) {
              for (let P = 0; P < ne.locationSize; P++)
                g(ne.location + P, j.meshPerAttribute);
              U.isInstancedMesh !== !0 && Y._maxInstanceCount === void 0 && (Y._maxInstanceCount = j.meshPerAttribute * j.count);
            } else
              for (let P = 0; P < ne.locationSize; P++)
                p(ne.location + P);
            i.bindBuffer(i.ARRAY_BUFFER, Ne);
            for (let P = 0; P < ne.locationSize; P++)
              w(
                ne.location + P,
                oe / ne.locationSize,
                Fe,
                ae,
                Ee * Z,
                (me + oe / ne.locationSize * P) * Z,
                ce
              );
          } else {
            if (ie.isInstancedBufferAttribute) {
              for (let j = 0; j < ne.locationSize; j++)
                g(ne.location + j, ie.meshPerAttribute);
              U.isInstancedMesh !== !0 && Y._maxInstanceCount === void 0 && (Y._maxInstanceCount = ie.meshPerAttribute * ie.count);
            } else
              for (let j = 0; j < ne.locationSize; j++)
                p(ne.location + j);
            i.bindBuffer(i.ARRAY_BUFFER, Ne);
            for (let j = 0; j < ne.locationSize; j++)
              w(
                ne.location + j,
                oe / ne.locationSize,
                Fe,
                ae,
                oe * Z,
                oe / ne.locationSize * j * Z,
                ce
              );
          }
        } else if (H !== void 0) {
          const ae = H[L];
          if (ae !== void 0)
            switch (ae.length) {
              case 2:
                i.vertexAttrib2fv(ne.location, ae);
                break;
              case 3:
                i.vertexAttrib3fv(ne.location, ae);
                break;
              case 4:
                i.vertexAttrib4fv(ne.location, ae);
                break;
              default:
                i.vertexAttrib1fv(ne.location, ae);
            }
        }
      }
    }
    C();
  }
  function M() {
    A();
    for (const U in n) {
      const D = n[U];
      for (const q in D) {
        const Y = D[q];
        for (const B in Y) {
          const W = Y[B];
          for (const H in W)
            d(W[H].object), delete W[H];
          delete Y[B];
        }
      }
      delete n[U];
    }
  }
  function E(U) {
    if (n[U.id] === void 0) return;
    const D = n[U.id];
    for (const q in D) {
      const Y = D[q];
      for (const B in Y) {
        const W = Y[B];
        for (const H in W)
          d(W[H].object), delete W[H];
        delete Y[B];
      }
    }
    delete n[U.id];
  }
  function R(U) {
    for (const D in n) {
      const q = n[D];
      for (const Y in q) {
        const B = q[Y];
        if (B[U.id] === void 0) continue;
        const W = B[U.id];
        for (const H in W)
          d(W[H].object), delete W[H];
        delete B[U.id];
      }
    }
  }
  function v(U) {
    for (const D in n) {
      const q = n[D], Y = U.isInstancedMesh === !0 ? U.id : 0, B = q[Y];
      if (B !== void 0) {
        for (const W in B) {
          const H = B[W];
          for (const L in H)
            d(H[L].object), delete H[L];
          delete B[W];
        }
        delete q[Y], Object.keys(q).length === 0 && delete n[D];
      }
    }
  }
  function A() {
    O(), o = !0, s !== r && (s = r, l(s.object));
  }
  function O() {
    r.geometry = null, r.program = null, r.wireframe = !1;
  }
  return {
    setup: a,
    reset: A,
    resetDefaultState: O,
    dispose: M,
    releaseStatesOfGeometry: E,
    releaseStatesOfObject: v,
    releaseStatesOfProgram: R,
    initAttributes: y,
    enableAttribute: p,
    disableUnusedAttributes: C
  };
}
function lp(i, e, t) {
  let n;
  function r(c) {
    n = c;
  }
  function s(c, l) {
    i.drawArrays(n, c, l), t.update(l, n, 1);
  }
  function o(c, l, d) {
    d !== 0 && (i.drawArraysInstanced(n, c, l, d), t.update(l, n, d));
  }
  function a(c, l, d) {
    if (d === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, l, 0, d);
    let u = 0;
    for (let m = 0; m < d; m++)
      u += l[m];
    t.update(u, n, 1);
  }
  this.setMode = r, this.render = s, this.renderInstances = o, this.renderMultiDraw = a;
}
function cp(i, e, t, n) {
  let r;
  function s() {
    if (r !== void 0) return r;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      const R = e.get("EXT_texture_filter_anisotropic");
      r = i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      r = 0;
    return r;
  }
  function o(R) {
    return !(R !== fn && n.convert(R) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(R) {
    const v = R === On && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(R !== en && n.convert(R) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    R !== _n && !v);
  }
  function c(R) {
    if (R === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0)
        return "highp";
      R = "mediump";
    }
    return R === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let l = t.precision !== void 0 ? t.precision : "highp";
  const d = c(l);
  d !== l && (Ve("WebGLRenderer:", l, "not supported, using", d, "instead."), l = d);
  const f = t.logarithmicDepthBuffer === !0, u = t.reversedDepthBuffer === !0 && e.has("EXT_clip_control");
  t.reversedDepthBuffer === !0 && u === !1 && Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");
  const m = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), _ = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), y = i.getParameter(i.MAX_TEXTURE_SIZE), p = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), g = i.getParameter(i.MAX_VERTEX_ATTRIBS), C = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), w = i.getParameter(i.MAX_VARYING_VECTORS), S = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), M = i.getParameter(i.MAX_SAMPLES), E = i.getParameter(i.SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: s,
    getMaxPrecision: c,
    textureFormatReadable: o,
    textureTypeReadable: a,
    precision: l,
    logarithmicDepthBuffer: f,
    reversedDepthBuffer: u,
    maxTextures: m,
    maxVertexTextures: _,
    maxTextureSize: y,
    maxCubemapSize: p,
    maxAttributes: g,
    maxVertexUniforms: C,
    maxVaryings: w,
    maxFragmentUniforms: S,
    maxSamples: M,
    samples: E
  };
}
function up(i) {
  const e = this;
  let t = null, n = 0, r = !1, s = !1;
  const o = new ii(), a = new Xe(), c = { value: null, needsUpdate: !1 };
  this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(f, u) {
    const m = f.length !== 0 || u || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || r;
    return r = u, n = f.length, m;
  }, this.beginShadows = function() {
    s = !0, d(null);
  }, this.endShadows = function() {
    s = !1;
  }, this.setGlobalState = function(f, u) {
    t = d(f, u, 0);
  }, this.setState = function(f, u, m) {
    const _ = f.clippingPlanes, y = f.clipIntersection, p = f.clipShadows, g = i.get(f);
    if (!r || _ === null || _.length === 0 || s && !p)
      s ? d(null) : l();
    else {
      const C = s ? 0 : n, w = C * 4;
      let S = g.clippingState || null;
      c.value = S, S = d(_, u, w, m);
      for (let M = 0; M !== w; ++M)
        S[M] = t[M];
      g.clippingState = S, this.numIntersection = y ? this.numPlanes : 0, this.numPlanes += C;
    }
  };
  function l() {
    c.value !== t && (c.value = t, c.needsUpdate = n > 0), e.numPlanes = n, e.numIntersection = 0;
  }
  function d(f, u, m, _) {
    const y = f !== null ? f.length : 0;
    let p = null;
    if (y !== 0) {
      if (p = c.value, _ !== !0 || p === null) {
        const g = m + y * 4, C = u.matrixWorldInverse;
        a.getNormalMatrix(C), (p === null || p.length < g) && (p = new Float32Array(g));
        for (let w = 0, S = m; w !== y; ++w, S += 4)
          o.copy(f[w]).applyMatrix4(C, a), o.normal.toArray(p, S), p[S + 3] = o.constant;
      }
      c.value = p, c.needsUpdate = !0;
    }
    return e.numPlanes = y, e.numIntersection = 0, p;
  }
}
const Jn = 4, ka = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], si = 20, fp = 256, qi = /* @__PURE__ */ new Qr(), Ha = /* @__PURE__ */ new lt();
let Ls = null, Ds = 0, Is = 0, Us = !1;
const dp = /* @__PURE__ */ new G();
class Wa {
  /**
   * Constructs a new PMREM generator.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   */
  constructor(e) {
    this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._sizeLods = [], this._sigmas = [], this._lodMeshes = [], this._backgroundBox = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._blurMaterial = null, this._ggxMaterial = null;
  }
  /**
   * Generates a PMREM from a supplied Scene, which can be faster than using an
   * image if networking bandwidth is low. Optional sigma specifies a blur radius
   * in radians to be applied to the scene before PMREM generation. Optional near
   * and far planes ensure the scene is rendered in its entirety.
   *
   * @param {Scene} scene - The scene to be captured.
   * @param {number} [sigma=0] - The blur radius in radians.
   * @param {number} [near=0.1] - The near plane distance.
   * @param {number} [far=100] - The far plane distance.
   * @param {Object} [options={}] - The configuration options.
   * @param {number} [options.size=256] - The texture size of the PMREM.
   * @param {Vector3} [options.position=origin] - The position of the internal cube camera that renders the scene.
   * @return {WebGLRenderTarget} The resulting PMREM.
   */
  fromScene(e, t = 0, n = 0.1, r = 100, s = {}) {
    const {
      size: o = 256,
      position: a = dp
    } = s;
    Ls = this._renderer.getRenderTarget(), Ds = this._renderer.getActiveCubeFace(), Is = this._renderer.getActiveMipmapLevel(), Us = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(o);
    const c = this._allocateTargets();
    return c.depthBuffer = !0, this._sceneToCubeUV(e, n, r, c, a), t > 0 && this._blur(c, 0, 0, t), this._applyPMREM(c), this._cleanup(c), c;
  }
  /**
   * Generates a PMREM from an equirectangular texture, which can be either LDR
   * or HDR. The ideal input image size is 1k (1024 x 512), as this matches best
   * with the 256 x 256 cubemap output. The minimum supported input image size
   * is 64 x 32.
   *
   * @param {Texture} equirectangular - The equirectangular texture to be converted.
   * @param {?WebGLRenderTarget} [renderTarget=null] - The render target to use.
   * @return {WebGLRenderTarget} The resulting PMREM.
   */
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  /**
   * Generates a PMREM from an cubemap texture, which can be either LDR
   * or HDR. The ideal input cube size is 256 x 256, as this matches best
   * with the 256 x 256 cubemap output. The minimum supported input cube
   * size is 16 x 16 per face.
   *
   * @param {Texture} cubemap - The cubemap texture to be converted.
   * @param {?WebGLRenderTarget} [renderTarget=null] - The render target to use.
   * @return {WebGLRenderTarget} The resulting PMREM.
   */
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  /**
   * Pre-compiles the cubemap shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Ya(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Xa(), this._compileMaterial(this._equirectMaterial));
  }
  /**
   * Disposes of the PMREMGenerator's internal memory. Note that PMREMGenerator is a static class,
   * so you should not need more than one PMREMGenerator object. If you do, calling dispose() on
   * one of them will cause any others to also become unusable.
   */
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._backgroundBox !== null && (this._backgroundBox.geometry.dispose(), this._backgroundBox.material.dispose());
  }
  // private interface
  _setSize(e) {
    this._lodMax = Math.floor(Math.log2(e)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let e = 0; e < this._lodMeshes.length; e++)
      this._lodMeshes[e].geometry.dispose();
  }
  _cleanup(e) {
    this._renderer.setRenderTarget(Ls, Ds, Is), this._renderer.xr.enabled = Us, e.scissorTest = !1, Ri(e, 0, 0, e.width, e.height);
  }
  _fromTexture(e, t) {
    e.mapping === ci || e.mapping === Ui ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4), Ls = this._renderer.getRenderTarget(), Ds = this._renderer.getActiveCubeFace(), Is = this._renderer.getActiveMipmapLevel(), Us = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
    const n = t || this._allocateTargets();
    return this._textureToCubeUV(e, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    const e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, n = {
      magFilter: Gt,
      minFilter: Gt,
      generateMipmaps: !1,
      type: On,
      format: fn,
      colorSpace: Hr,
      depthBuffer: !1
    }, r = qa(e, t, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = qa(e, t, n);
      const { _lodMax: s } = this;
      ({ lodMeshes: this._lodMeshes, sizeLods: this._sizeLods, sigmas: this._sigmas } = hp(s)), this._blurMaterial = mp(s, e, t), this._ggxMaterial = pp(s, e, t);
    }
    return r;
  }
  _compileMaterial(e) {
    const t = new hn(new bn(), e);
    this._renderer.compile(t, qi);
  }
  _sceneToCubeUV(e, t, n, r, s) {
    const c = new cn(90, 1, t, n), l = [1, -1, 1, 1, 1, 1], d = [1, 1, 1, -1, -1, -1], f = this._renderer, u = f.autoClear, m = f.toneMapping;
    f.getClearColor(Ha), f.toneMapping = Sn, f.autoClear = !1, f.state.buffers.depth.getReversed() && (f.setRenderTarget(r), f.clearDepth(), f.setRenderTarget(null)), this._backgroundBox === null && (this._backgroundBox = new hn(
      new nr(),
      new rc({
        name: "PMREM.Background",
        side: qt,
        depthWrite: !1,
        depthTest: !1
      })
    ));
    const y = this._backgroundBox, p = y.material;
    let g = !1;
    const C = e.background;
    C ? C.isColor && (p.color.copy(C), e.background = null, g = !0) : (p.color.copy(Ha), g = !0);
    for (let w = 0; w < 6; w++) {
      const S = w % 3;
      S === 0 ? (c.up.set(0, l[w], 0), c.position.set(s.x, s.y, s.z), c.lookAt(s.x + d[w], s.y, s.z)) : S === 1 ? (c.up.set(0, 0, l[w]), c.position.set(s.x, s.y, s.z), c.lookAt(s.x, s.y + d[w], s.z)) : (c.up.set(0, l[w], 0), c.position.set(s.x, s.y, s.z), c.lookAt(s.x, s.y, s.z + d[w]));
      const M = this._cubeSize;
      Ri(r, S * M, w > 2 ? M : 0, M, M), f.setRenderTarget(r), g && f.render(y, c), f.render(e, c);
    }
    f.toneMapping = m, f.autoClear = u, e.background = C;
  }
  _textureToCubeUV(e, t) {
    const n = this._renderer, r = e.mapping === ci || e.mapping === Ui;
    r ? (this._cubemapMaterial === null && (this._cubemapMaterial = Ya()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Xa());
    const s = r ? this._cubemapMaterial : this._equirectMaterial, o = this._lodMeshes[0];
    o.material = s;
    const a = s.uniforms;
    a.envMap.value = e;
    const c = this._cubeSize;
    Ri(t, 0, 0, 3 * c, 2 * c), n.setRenderTarget(t), n.render(o, qi);
  }
  _applyPMREM(e) {
    const t = this._renderer, n = t.autoClear;
    t.autoClear = !1;
    const r = this._lodMeshes.length;
    for (let s = 1; s < r; s++)
      this._applyGGXFilter(e, s - 1, s);
    t.autoClear = n;
  }
  /**
   * Applies GGX VNDF importance sampling filter to generate a prefiltered environment map.
   * Uses Monte Carlo integration with VNDF importance sampling to accurately represent the
   * GGX BRDF for physically-based rendering. Reads from the previous LOD level and
   * applies incremental roughness filtering to avoid over-blurring.
   *
   * @private
   * @param {WebGLRenderTarget} cubeUVRenderTarget
   * @param {number} lodIn - Source LOD level to read from
   * @param {number} lodOut - Target LOD level to write to
   */
  _applyGGXFilter(e, t, n) {
    const r = this._renderer, s = this._pingPongRenderTarget, o = this._ggxMaterial, a = this._lodMeshes[n];
    a.material = o;
    const c = o.uniforms, l = n / (this._lodMeshes.length - 1), d = t / (this._lodMeshes.length - 1), f = Math.sqrt(l * l - d * d), u = 0 + l * 1.25, m = f * u, { _lodMax: _ } = this, y = this._sizeLods[n], p = 3 * y * (n > _ - Jn ? n - _ + Jn : 0), g = 4 * (this._cubeSize - y);
    c.envMap.value = e.texture, c.roughness.value = m, c.mipInt.value = _ - t, Ri(s, p, g, 3 * y, 2 * y), r.setRenderTarget(s), r.render(a, qi), c.envMap.value = s.texture, c.roughness.value = 0, c.mipInt.value = _ - n, Ri(e, p, g, 3 * y, 2 * y), r.setRenderTarget(e), r.render(a, qi);
  }
  /**
   * This is a two-pass Gaussian blur for a cubemap. Normally this is done
   * vertically and horizontally, but this breaks down on a cube. Here we apply
   * the blur latitudinally (around the poles), and then longitudinally (towards
   * the poles) to approximate the orthogonally-separable blur. It is least
   * accurate at the poles, but still does a decent job.
   *
   * Used for initial scene blur in fromScene() method when sigma > 0.
   *
   * @private
   * @param {WebGLRenderTarget} cubeUVRenderTarget
   * @param {number} lodIn
   * @param {number} lodOut
   * @param {number} sigma
   * @param {Vector3} [poleAxis]
   */
  _blur(e, t, n, r, s) {
    const o = this._pingPongRenderTarget;
    this._halfBlur(
      e,
      o,
      t,
      n,
      r,
      "latitudinal",
      s
    ), this._halfBlur(
      o,
      e,
      n,
      n,
      r,
      "longitudinal",
      s
    );
  }
  _halfBlur(e, t, n, r, s, o, a) {
    const c = this._renderer, l = this._blurMaterial;
    o !== "latitudinal" && o !== "longitudinal" && at(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const d = 3, f = this._lodMeshes[r];
    f.material = l;
    const u = l.uniforms, m = this._sizeLods[n] - 1, _ = isFinite(s) ? Math.PI / (2 * m) : 2 * Math.PI / (2 * si - 1), y = s / _, p = isFinite(s) ? 1 + Math.floor(d * y) : si;
    p > si && Ve(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${si}`);
    const g = [];
    let C = 0;
    for (let R = 0; R < si; ++R) {
      const v = R / y, A = Math.exp(-v * v / 2);
      g.push(A), R === 0 ? C += A : R < p && (C += 2 * A);
    }
    for (let R = 0; R < g.length; R++)
      g[R] = g[R] / C;
    u.envMap.value = e.texture, u.samples.value = p, u.weights.value = g, u.latitudinal.value = o === "latitudinal", a && (u.poleAxis.value = a);
    const { _lodMax: w } = this;
    u.dTheta.value = _, u.mipInt.value = w - n;
    const S = this._sizeLods[r], M = 3 * S * (r > w - Jn ? r - w + Jn : 0), E = 4 * (this._cubeSize - S);
    Ri(t, M, E, 3 * S, 2 * S), c.setRenderTarget(t), c.render(f, qi);
  }
}
function hp(i) {
  const e = [], t = [], n = [];
  let r = i;
  const s = i - Jn + 1 + ka.length;
  for (let o = 0; o < s; o++) {
    const a = Math.pow(2, r);
    e.push(a);
    let c = 1 / a;
    o > i - Jn ? c = ka[o - i + Jn - 1] : o === 0 && (c = 0), t.push(c);
    const l = 1 / (a - 2), d = -l, f = 1 + l, u = [d, d, f, d, f, f, d, d, f, f, d, f], m = 6, _ = 6, y = 3, p = 2, g = 1, C = new Float32Array(y * _ * m), w = new Float32Array(p * _ * m), S = new Float32Array(g * _ * m);
    for (let E = 0; E < m; E++) {
      const R = E % 3 * 2 / 3 - 1, v = E > 2 ? 0 : -1, A = [
        R,
        v,
        0,
        R + 2 / 3,
        v,
        0,
        R + 2 / 3,
        v + 1,
        0,
        R,
        v,
        0,
        R + 2 / 3,
        v + 1,
        0,
        R,
        v + 1,
        0
      ];
      C.set(A, y * _ * E), w.set(u, p * _ * E);
      const O = [E, E, E, E, E, E];
      S.set(O, g * _ * E);
    }
    const M = new bn();
    M.setAttribute("position", new yn(C, y)), M.setAttribute("uv", new yn(w, p)), M.setAttribute("faceIndex", new yn(S, g)), n.push(new hn(M, null)), r > Jn && r--;
  }
  return { lodMeshes: n, sizeLods: e, sigmas: t };
}
function qa(i, e, t) {
  const n = new Mn(i, e, t);
  return n.texture.mapping = Zr, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function Ri(i, e, t, n, r) {
  i.viewport.set(e, t, n, r), i.scissor.set(e, t, n, r);
}
function pp(i, e, t) {
  return new nn({
    name: "PMREMGGXConvolution",
    defines: {
      GGX_SAMPLES: fp,
      CUBEUV_TEXEL_WIDTH: 1 / e,
      CUBEUV_TEXEL_HEIGHT: 1 / t,
      CUBEUV_MAX_MIP: `${i}.0`
    },
    uniforms: {
      envMap: { value: null },
      roughness: { value: 0 },
      mipInt: { value: 0 }
    },
    vertexShader: jr(),
    fragmentShader: (
      /* glsl */
      `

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
		`
    ),
    blending: Un,
    depthTest: !1,
    depthWrite: !1
  });
}
function mp(i, e, t) {
  const n = new Float32Array(si), r = new G(0, 1, 0);
  return new nn({
    name: "SphericalGaussianBlur",
    defines: {
      n: si,
      CUBEUV_TEXEL_WIDTH: 1 / e,
      CUBEUV_TEXEL_HEIGHT: 1 / t,
      CUBEUV_MAX_MIP: `${i}.0`
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: n },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: r }
    },
    vertexShader: jr(),
    fragmentShader: (
      /* glsl */
      `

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
		`
    ),
    blending: Un,
    depthTest: !1,
    depthWrite: !1
  });
}
function Xa() {
  return new nn({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: jr(),
    fragmentShader: (
      /* glsl */
      `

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
		`
    ),
    blending: Un,
    depthTest: !1,
    depthWrite: !1
  });
}
function Ya() {
  return new nn({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: jr(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`
    ),
    blending: Un,
    depthTest: !1,
    depthWrite: !1
  });
}
function jr() {
  return (
    /* glsl */
    `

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
	`
  );
}
class pc extends Mn {
  /**
   * Constructs a new cube render target.
   *
   * @param {number} [size=1] - The size of the render target.
   * @param {RenderTarget~Options} [options] - The configuration object.
   */
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = !0;
    const n = { width: e, height: e, depth: 1 }, r = [n, n, n, n, n, n];
    this.texture = new oc(r), this._setTextureOptions(t), this.texture.isRenderTargetTexture = !0;
  }
  /**
   * Converts the given equirectangular texture to a cube map.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {Texture} texture - The equirectangular texture.
   * @return {WebGLCubeRenderTarget} A reference to this cube render target.
   */
  fromEquirectangularTexture(e, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
    const n = {
      uniforms: {
        tEquirect: { value: null }
      },
      vertexShader: (
        /* glsl */
        `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`
      ),
      fragmentShader: (
        /* glsl */
        `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
      )
    }, r = new nr(5, 5, 5), s = new nn({
      name: "CubemapFromEquirect",
      uniforms: Fi(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: qt,
      blending: Un
    });
    s.uniforms.tEquirect.value = t;
    const o = new hn(r, s), a = t.minFilter;
    return t.minFilter === oi && (t.minFilter = Gt), new Mf(1, 10, this).update(e, o), t.minFilter = a, o.geometry.dispose(), o.material.dispose(), this;
  }
  /**
   * Clears this cube render target.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {boolean} [color=true] - Whether the color buffer should be cleared or not.
   * @param {boolean} [depth=true] - Whether the depth buffer should be cleared or not.
   * @param {boolean} [stencil=true] - Whether the stencil buffer should be cleared or not.
   */
  clear(e, t = !0, n = !0, r = !0) {
    const s = e.getRenderTarget();
    for (let o = 0; o < 6; o++)
      e.setRenderTarget(this, o), e.clear(t, n, r);
    e.setRenderTarget(s);
  }
}
function gp(i) {
  let e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), n = null;
  function r(u, m = !1) {
    return u == null ? null : m ? o(u) : s(u);
  }
  function s(u) {
    if (u && u.isTexture) {
      const m = u.mapping;
      if (m === ts || m === ns)
        if (e.has(u)) {
          const _ = e.get(u).texture;
          return a(_, u.mapping);
        } else {
          const _ = u.image;
          if (_ && _.height > 0) {
            const y = new pc(_.height);
            return y.fromEquirectangularTexture(i, u), e.set(u, y), u.addEventListener("dispose", l), a(y.texture, u.mapping);
          } else
            return null;
        }
    }
    return u;
  }
  function o(u) {
    if (u && u.isTexture) {
      const m = u.mapping, _ = m === ts || m === ns, y = m === ci || m === Ui;
      if (_ || y) {
        let p = t.get(u);
        const g = p !== void 0 ? p.texture.pmremVersion : 0;
        if (u.isRenderTargetTexture && u.pmremVersion !== g)
          return n === null && (n = new Wa(i)), p = _ ? n.fromEquirectangular(u, p) : n.fromCubemap(u, p), p.texture.pmremVersion = u.pmremVersion, t.set(u, p), p.texture;
        if (p !== void 0)
          return p.texture;
        {
          const C = u.image;
          return _ && C && C.height > 0 || y && C && c(C) ? (n === null && (n = new Wa(i)), p = _ ? n.fromEquirectangular(u) : n.fromCubemap(u), p.texture.pmremVersion = u.pmremVersion, t.set(u, p), u.addEventListener("dispose", d), p.texture) : null;
        }
      }
    }
    return u;
  }
  function a(u, m) {
    return m === ts ? u.mapping = ci : m === ns && (u.mapping = Ui), u;
  }
  function c(u) {
    let m = 0;
    const _ = 6;
    for (let y = 0; y < _; y++)
      u[y] !== void 0 && m++;
    return m === _;
  }
  function l(u) {
    const m = u.target;
    m.removeEventListener("dispose", l);
    const _ = e.get(m);
    _ !== void 0 && (e.delete(m), _.dispose());
  }
  function d(u) {
    const m = u.target;
    m.removeEventListener("dispose", d);
    const _ = t.get(m);
    _ !== void 0 && (t.delete(m), _.dispose());
  }
  function f() {
    e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), n !== null && (n.dispose(), n = null);
  }
  return {
    get: r,
    dispose: f
  };
}
function vp(i) {
  const e = {};
  function t(n) {
    if (e[n] !== void 0)
      return e[n];
    const r = i.getExtension(n);
    return e[n] = r, r;
  }
  return {
    has: function(n) {
      return t(n) !== null;
    },
    init: function() {
      t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
    },
    get: function(n) {
      const r = t(n);
      return r === null && Li("WebGLRenderer: " + n + " extension not supported."), r;
    }
  };
}
function _p(i, e, t, n) {
  const r = {}, s = /* @__PURE__ */ new WeakMap();
  function o(f) {
    const u = f.target;
    u.index !== null && e.remove(u.index);
    for (const _ in u.attributes)
      e.remove(u.attributes[_]);
    u.removeEventListener("dispose", o), delete r[u.id];
    const m = s.get(u);
    m && (e.remove(m), s.delete(u)), n.releaseStatesOfGeometry(u), u.isInstancedBufferGeometry === !0 && delete u._maxInstanceCount, t.memory.geometries--;
  }
  function a(f, u) {
    return r[u.id] === !0 || (u.addEventListener("dispose", o), r[u.id] = !0, t.memory.geometries++), u;
  }
  function c(f) {
    const u = f.attributes;
    for (const m in u)
      e.update(u[m], i.ARRAY_BUFFER);
  }
  function l(f) {
    const u = [], m = f.index, _ = f.attributes.position;
    let y = 0;
    if (_ === void 0)
      return;
    if (m !== null) {
      const C = m.array;
      y = m.version;
      for (let w = 0, S = C.length; w < S; w += 3) {
        const M = C[w + 0], E = C[w + 1], R = C[w + 2];
        u.push(M, E, E, R, R, M);
      }
    } else {
      const C = _.array;
      y = _.version;
      for (let w = 0, S = C.length / 3 - 1; w < S; w += 3) {
        const M = w + 0, E = w + 1, R = w + 2;
        u.push(M, E, E, R, R, M);
      }
    }
    const p = new (_.count >= 65535 ? ic : nc)(u, 1);
    p.version = y;
    const g = s.get(f);
    g && e.remove(g), s.set(f, p);
  }
  function d(f) {
    const u = s.get(f);
    if (u) {
      const m = f.index;
      m !== null && u.version < m.version && l(f);
    } else
      l(f);
    return s.get(f);
  }
  return {
    get: a,
    update: c,
    getWireframeAttribute: d
  };
}
function xp(i, e, t) {
  let n;
  function r(f) {
    n = f;
  }
  let s, o;
  function a(f) {
    s = f.type, o = f.bytesPerElement;
  }
  function c(f, u) {
    i.drawElements(n, u, s, f * o), t.update(u, n, 1);
  }
  function l(f, u, m) {
    m !== 0 && (i.drawElementsInstanced(n, u, s, f * o, m), t.update(u, n, m));
  }
  function d(f, u, m) {
    if (m === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, u, 0, s, f, 0, m);
    let y = 0;
    for (let p = 0; p < m; p++)
      y += u[p];
    t.update(y, n, 1);
  }
  this.setMode = r, this.setIndex = a, this.render = c, this.renderInstances = l, this.renderMultiDraw = d;
}
function Sp(i) {
  const e = {
    geometries: 0,
    textures: 0
  }, t = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0
  };
  function n(s, o, a) {
    switch (t.calls++, o) {
      case i.TRIANGLES:
        t.triangles += a * (s / 3);
        break;
      case i.LINES:
        t.lines += a * (s / 2);
        break;
      case i.LINE_STRIP:
        t.lines += a * (s - 1);
        break;
      case i.LINE_LOOP:
        t.lines += a * s;
        break;
      case i.POINTS:
        t.points += a * s;
        break;
      default:
        at("WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function r() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return {
    memory: e,
    render: t,
    programs: null,
    autoReset: !0,
    reset: r,
    update: n
  };
}
function Mp(i, e, t) {
  const n = /* @__PURE__ */ new WeakMap(), r = new bt();
  function s(o, a, c) {
    const l = o.morphTargetInfluences, d = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, f = d !== void 0 ? d.length : 0;
    let u = n.get(a);
    if (u === void 0 || u.count !== f) {
      let A = function() {
        R.dispose(), n.delete(a), a.removeEventListener("dispose", A);
      };
      u !== void 0 && u.texture.dispose();
      const m = a.morphAttributes.position !== void 0, _ = a.morphAttributes.normal !== void 0, y = a.morphAttributes.color !== void 0, p = a.morphAttributes.position || [], g = a.morphAttributes.normal || [], C = a.morphAttributes.color || [];
      let w = 0;
      m === !0 && (w = 1), _ === !0 && (w = 2), y === !0 && (w = 3);
      let S = a.attributes.position.count * w, M = 1;
      S > e.maxTextureSize && (M = Math.ceil(S / e.maxTextureSize), S = e.maxTextureSize);
      const E = new Float32Array(S * M * 4 * f), R = new Ql(E, S, M, f);
      R.type = _n, R.needsUpdate = !0;
      const v = w * 4;
      for (let O = 0; O < f; O++) {
        const U = p[O], D = g[O], q = C[O], Y = S * M * 4 * O;
        for (let B = 0; B < U.count; B++) {
          const W = B * v;
          m === !0 && (r.fromBufferAttribute(U, B), E[Y + W + 0] = r.x, E[Y + W + 1] = r.y, E[Y + W + 2] = r.z, E[Y + W + 3] = 0), _ === !0 && (r.fromBufferAttribute(D, B), E[Y + W + 4] = r.x, E[Y + W + 5] = r.y, E[Y + W + 6] = r.z, E[Y + W + 7] = 0), y === !0 && (r.fromBufferAttribute(q, B), E[Y + W + 8] = r.x, E[Y + W + 9] = r.y, E[Y + W + 10] = r.z, E[Y + W + 11] = q.itemSize === 4 ? r.w : 1);
        }
      }
      u = {
        count: f,
        texture: R,
        size: new Ue(S, M)
      }, n.set(a, u), a.addEventListener("dispose", A);
    }
    if (o.isInstancedMesh === !0 && o.morphTexture !== null)
      c.getUniforms().setValue(i, "morphTexture", o.morphTexture, t);
    else {
      let m = 0;
      for (let y = 0; y < l.length; y++)
        m += l[y];
      const _ = a.morphTargetsRelative ? 1 : 1 - m;
      c.getUniforms().setValue(i, "morphTargetBaseInfluence", _), c.getUniforms().setValue(i, "morphTargetInfluences", l);
    }
    c.getUniforms().setValue(i, "morphTargetsTexture", u.texture, t), c.getUniforms().setValue(i, "morphTargetsTextureSize", u.size);
  }
  return {
    update: s
  };
}
function yp(i, e, t, n, r) {
  let s = /* @__PURE__ */ new WeakMap();
  function o(l) {
    const d = r.render.frame, f = l.geometry, u = e.get(l, f);
    if (s.get(u) !== d && (e.update(u), s.set(u, d)), l.isInstancedMesh && (l.hasEventListener("dispose", c) === !1 && l.addEventListener("dispose", c), s.get(l) !== d && (t.update(l.instanceMatrix, i.ARRAY_BUFFER), l.instanceColor !== null && t.update(l.instanceColor, i.ARRAY_BUFFER), s.set(l, d))), l.isSkinnedMesh) {
      const m = l.skeleton;
      s.get(m) !== d && (m.update(), s.set(m, d));
    }
    return u;
  }
  function a() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function c(l) {
    const d = l.target;
    d.removeEventListener("dispose", c), n.releaseStatesOfObject(d), t.remove(d.instanceMatrix), d.instanceColor !== null && t.remove(d.instanceColor);
  }
  return {
    update: o,
    dispose: a
  };
}
const Ep = {
  [Fl]: "LINEAR_TONE_MAPPING",
  [Ol]: "REINHARD_TONE_MAPPING",
  [Bl]: "CINEON_TONE_MAPPING",
  [zl]: "ACES_FILMIC_TONE_MAPPING",
  [Vl]: "AGX_TONE_MAPPING",
  [kl]: "NEUTRAL_TONE_MAPPING",
  [Gl]: "CUSTOM_TONE_MAPPING"
};
function bp(i, e, t, n, r, s) {
  const o = new Mn(e, t, {
    type: i,
    depthBuffer: r,
    stencilBuffer: s,
    samples: n ? 4 : 0,
    depthTexture: r ? new Ni(e, t) : void 0
  }), a = new Mn(e, t, {
    type: On,
    depthBuffer: !1,
    stencilBuffer: !1
  }), c = new bn();
  c.setAttribute("position", new tn([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), c.setAttribute("uv", new tn([0, 2, 0, 0, 2, 0], 2));
  const l = new _f({
    uniforms: {
      tDiffuse: { value: null }
    },
    vertexShader: (
      /* glsl */
      `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`
    ),
    fragmentShader: (
      /* glsl */
      `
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
			}`
    ),
    depthTest: !1,
    depthWrite: !1
  }), d = new hn(c, l), f = new Qr(-1, 1, 1, -1, 0, 1);
  let u = null, m = null, _ = !1, y, p = null, g = [], C = !1;
  this.setSize = function(w, S) {
    o.setSize(w, S), a.setSize(w, S);
    for (let M = 0; M < g.length; M++) {
      const E = g[M];
      E.setSize && E.setSize(w, S);
    }
  }, this.setEffects = function(w) {
    g = w, C = g.length > 0 && g[0].isRenderPass === !0;
    const S = o.width, M = o.height;
    for (let E = 0; E < g.length; E++) {
      const R = g[E];
      R.setSize && R.setSize(S, M);
    }
  }, this.begin = function(w, S) {
    if (_ || w.toneMapping === Sn && g.length === 0) return !1;
    if (p = S, S !== null) {
      const M = S.width, E = S.height;
      (o.width !== M || o.height !== E) && this.setSize(M, E);
    }
    return C === !1 && w.setRenderTarget(o), y = w.toneMapping, w.toneMapping = Sn, !0;
  }, this.hasRenderPass = function() {
    return C;
  }, this.end = function(w, S) {
    w.toneMapping = y, _ = !0;
    let M = o, E = a;
    for (let R = 0; R < g.length; R++) {
      const v = g[R];
      if (v.enabled !== !1 && (v.render(w, E, M, S), v.needsSwap !== !1)) {
        const A = M;
        M = E, E = A;
      }
    }
    if (u !== w.outputColorSpace || m !== w.toneMapping) {
      u = w.outputColorSpace, m = w.toneMapping, l.defines = {}, st.getTransfer(u) === mt && (l.defines.SRGB_TRANSFER = "");
      const R = Ep[m];
      R && (l.defines[R] = ""), l.needsUpdate = !0;
    }
    l.uniforms.tDiffuse.value = M.texture, w.setRenderTarget(p), w.render(d, f), p = null, _ = !1;
  }, this.isCompositing = function() {
    return _;
  }, this.dispose = function() {
    o.depthTexture && o.depthTexture.dispose(), o.dispose(), a.dispose(), c.dispose(), l.dispose();
  };
}
const mc = /* @__PURE__ */ new kt(), Fo = /* @__PURE__ */ new Ni(1, 1), gc = /* @__PURE__ */ new Ql(), vc = /* @__PURE__ */ new Du(), _c = /* @__PURE__ */ new oc(), Ka = [], $a = [], Za = new Float32Array(16), Ja = new Float32Array(9), Qa = new Float32Array(4);
function Bi(i, e, t) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const r = e * t;
  let s = Ka[r];
  if (s === void 0 && (s = new Float32Array(r), Ka[r] = s), e !== 0) {
    n.toArray(s, 0);
    for (let o = 1, a = 0; o !== e; ++o)
      a += t, i[o].toArray(s, a);
  }
  return s;
}
function Pt(i, e) {
  if (i.length !== e.length) return !1;
  for (let t = 0, n = i.length; t < n; t++)
    if (i[t] !== e[t]) return !1;
  return !0;
}
function Lt(i, e) {
  for (let t = 0, n = e.length; t < n; t++)
    i[t] = e[t];
}
function es(i, e) {
  let t = $a[e];
  t === void 0 && (t = new Int32Array(e), $a[e] = t);
  for (let n = 0; n !== e; ++n)
    t[n] = i.allocateTextureUnit();
  return t;
}
function Tp(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1f(this.addr, e), t[0] = e);
}
function Ap(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Pt(t, e)) return;
    i.uniform2fv(this.addr, e), Lt(t, e);
  }
}
function wp(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0)
    (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (i.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
  else {
    if (Pt(t, e)) return;
    i.uniform3fv(this.addr, e), Lt(t, e);
  }
}
function Rp(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Pt(t, e)) return;
    i.uniform4fv(this.addr, e), Lt(t, e);
  }
}
function Cp(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (Pt(t, e)) return;
    i.uniformMatrix2fv(this.addr, !1, e), Lt(t, e);
  } else {
    if (Pt(t, n)) return;
    Qa.set(n), i.uniformMatrix2fv(this.addr, !1, Qa), Lt(t, n);
  }
}
function Pp(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (Pt(t, e)) return;
    i.uniformMatrix3fv(this.addr, !1, e), Lt(t, e);
  } else {
    if (Pt(t, n)) return;
    Ja.set(n), i.uniformMatrix3fv(this.addr, !1, Ja), Lt(t, n);
  }
}
function Lp(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (Pt(t, e)) return;
    i.uniformMatrix4fv(this.addr, !1, e), Lt(t, e);
  } else {
    if (Pt(t, n)) return;
    Za.set(n), i.uniformMatrix4fv(this.addr, !1, Za), Lt(t, n);
  }
}
function Dp(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1i(this.addr, e), t[0] = e);
}
function Ip(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Pt(t, e)) return;
    i.uniform2iv(this.addr, e), Lt(t, e);
  }
}
function Up(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (Pt(t, e)) return;
    i.uniform3iv(this.addr, e), Lt(t, e);
  }
}
function Np(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Pt(t, e)) return;
    i.uniform4iv(this.addr, e), Lt(t, e);
  }
}
function Fp(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1ui(this.addr, e), t[0] = e);
}
function Op(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) && (i.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Pt(t, e)) return;
    i.uniform2uiv(this.addr, e), Lt(t, e);
  }
}
function Bp(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (Pt(t, e)) return;
    i.uniform3uiv(this.addr, e), Lt(t, e);
  }
}
function zp(i, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Pt(t, e)) return;
    i.uniform4uiv(this.addr, e), Lt(t, e);
  }
}
function Gp(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r);
  let s;
  this.type === i.SAMPLER_2D_SHADOW ? (Fo.compareFunction = t.isReversedDepthBuffer() ? Qo : Jo, s = Fo) : s = mc, t.setTexture2D(e || s, r);
}
function Vp(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTexture3D(e || vc, r);
}
function kp(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTextureCube(e || _c, r);
}
function Hp(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTexture2DArray(e || gc, r);
}
function Wp(i) {
  switch (i) {
    case 5126:
      return Tp;
    // FLOAT
    case 35664:
      return Ap;
    // _VEC2
    case 35665:
      return wp;
    // _VEC3
    case 35666:
      return Rp;
    // _VEC4
    case 35674:
      return Cp;
    // _MAT2
    case 35675:
      return Pp;
    // _MAT3
    case 35676:
      return Lp;
    // _MAT4
    case 5124:
    case 35670:
      return Dp;
    // INT, BOOL
    case 35667:
    case 35671:
      return Ip;
    // _VEC2
    case 35668:
    case 35672:
      return Up;
    // _VEC3
    case 35669:
    case 35673:
      return Np;
    // _VEC4
    case 5125:
      return Fp;
    // UINT
    case 36294:
      return Op;
    // _VEC2
    case 36295:
      return Bp;
    // _VEC3
    case 36296:
      return zp;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return Gp;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Vp;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return kp;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Hp;
  }
}
function qp(i, e) {
  i.uniform1fv(this.addr, e);
}
function Xp(i, e) {
  const t = Bi(e, this.size, 2);
  i.uniform2fv(this.addr, t);
}
function Yp(i, e) {
  const t = Bi(e, this.size, 3);
  i.uniform3fv(this.addr, t);
}
function Kp(i, e) {
  const t = Bi(e, this.size, 4);
  i.uniform4fv(this.addr, t);
}
function $p(i, e) {
  const t = Bi(e, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, t);
}
function Zp(i, e) {
  const t = Bi(e, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, t);
}
function Jp(i, e) {
  const t = Bi(e, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, t);
}
function Qp(i, e) {
  i.uniform1iv(this.addr, e);
}
function jp(i, e) {
  i.uniform2iv(this.addr, e);
}
function em(i, e) {
  i.uniform3iv(this.addr, e);
}
function tm(i, e) {
  i.uniform4iv(this.addr, e);
}
function nm(i, e) {
  i.uniform1uiv(this.addr, e);
}
function im(i, e) {
  i.uniform2uiv(this.addr, e);
}
function rm(i, e) {
  i.uniform3uiv(this.addr, e);
}
function sm(i, e) {
  i.uniform4uiv(this.addr, e);
}
function om(i, e, t) {
  const n = this.cache, r = e.length, s = es(t, r);
  Pt(n, s) || (i.uniform1iv(this.addr, s), Lt(n, s));
  let o;
  this.type === i.SAMPLER_2D_SHADOW ? o = Fo : o = mc;
  for (let a = 0; a !== r; ++a)
    t.setTexture2D(e[a] || o, s[a]);
}
function am(i, e, t) {
  const n = this.cache, r = e.length, s = es(t, r);
  Pt(n, s) || (i.uniform1iv(this.addr, s), Lt(n, s));
  for (let o = 0; o !== r; ++o)
    t.setTexture3D(e[o] || vc, s[o]);
}
function lm(i, e, t) {
  const n = this.cache, r = e.length, s = es(t, r);
  Pt(n, s) || (i.uniform1iv(this.addr, s), Lt(n, s));
  for (let o = 0; o !== r; ++o)
    t.setTextureCube(e[o] || _c, s[o]);
}
function cm(i, e, t) {
  const n = this.cache, r = e.length, s = es(t, r);
  Pt(n, s) || (i.uniform1iv(this.addr, s), Lt(n, s));
  for (let o = 0; o !== r; ++o)
    t.setTexture2DArray(e[o] || gc, s[o]);
}
function um(i) {
  switch (i) {
    case 5126:
      return qp;
    // FLOAT
    case 35664:
      return Xp;
    // _VEC2
    case 35665:
      return Yp;
    // _VEC3
    case 35666:
      return Kp;
    // _VEC4
    case 35674:
      return $p;
    // _MAT2
    case 35675:
      return Zp;
    // _MAT3
    case 35676:
      return Jp;
    // _MAT4
    case 5124:
    case 35670:
      return Qp;
    // INT, BOOL
    case 35667:
    case 35671:
      return jp;
    // _VEC2
    case 35668:
    case 35672:
      return em;
    // _VEC3
    case 35669:
    case 35673:
      return tm;
    // _VEC4
    case 5125:
      return nm;
    // UINT
    case 36294:
      return im;
    // _VEC2
    case 36295:
      return rm;
    // _VEC3
    case 36296:
      return sm;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return om;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return am;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return lm;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return cm;
  }
}
class fm {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = Wp(t.type);
  }
}
class dm {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = um(t.type);
  }
}
class hm {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, n) {
    const r = this.seq;
    for (let s = 0, o = r.length; s !== o; ++s) {
      const a = r[s];
      a.setValue(e, t[a.id], n);
    }
  }
}
const Ns = /(\w+)(\])?(\[|\.)?/g;
function ja(i, e) {
  i.seq.push(e), i.map[e.id] = e;
}
function pm(i, e, t) {
  const n = i.name, r = n.length;
  for (Ns.lastIndex = 0; ; ) {
    const s = Ns.exec(n), o = Ns.lastIndex;
    let a = s[1];
    const c = s[2] === "]", l = s[3];
    if (c && (a = a | 0), l === void 0 || l === "[" && o + 2 === r) {
      ja(t, l === void 0 ? new fm(a, i, e) : new dm(a, i, e));
      break;
    } else {
      let f = t.map[a];
      f === void 0 && (f = new hm(a), ja(t, f)), t = f;
    }
  }
}
class Gr {
  constructor(e, t) {
    this.seq = [], this.map = {};
    const n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let o = 0; o < n; ++o) {
      const a = e.getActiveUniform(t, o), c = e.getUniformLocation(t, a.name);
      pm(a, c, this);
    }
    const r = [], s = [];
    for (const o of this.seq)
      o.type === e.SAMPLER_2D_SHADOW || o.type === e.SAMPLER_CUBE_SHADOW || o.type === e.SAMPLER_2D_ARRAY_SHADOW ? r.push(o) : s.push(o);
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
    for (let s = 0, o = t.length; s !== o; ++s) {
      const a = t[s], c = n[a.id];
      c.needsUpdate !== !1 && a.setValue(e, c.value, r);
    }
  }
  static seqWithValue(e, t) {
    const n = [];
    for (let r = 0, s = e.length; r !== s; ++r) {
      const o = e[r];
      o.id in t && n.push(o);
    }
    return n;
  }
}
function el(i, e, t) {
  const n = i.createShader(e);
  return i.shaderSource(n, t), i.compileShader(n), n;
}
const mm = 37297;
let gm = 0;
function vm(i, e) {
  const t = i.split(`
`), n = [], r = Math.max(e - 6, 0), s = Math.min(e + 6, t.length);
  for (let o = r; o < s; o++) {
    const a = o + 1;
    n.push(`${a === e ? ">" : " "} ${a}: ${t[o]}`);
  }
  return n.join(`
`);
}
const tl = /* @__PURE__ */ new Xe();
function _m(i) {
  st._getMatrix(tl, st.workingColorSpace, i);
  const e = `mat3( ${tl.elements.map((t) => t.toFixed(4))} )`;
  switch (st.getTransfer(i)) {
    case Wr:
      return [e, "LinearTransferOETF"];
    case mt:
      return [e, "sRGBTransferOETF"];
    default:
      return Ve("WebGLProgram: Unsupported color space: ", i), [e, "LinearTransferOETF"];
  }
}
function nl(i, e, t) {
  const n = i.getShaderParameter(e, i.COMPILE_STATUS), s = (i.getShaderInfoLog(e) || "").trim();
  if (n && s === "") return "";
  const o = /ERROR: 0:(\d+)/.exec(s);
  if (o) {
    const a = parseInt(o[1]);
    return t.toUpperCase() + `

` + s + `

` + vm(i.getShaderSource(e), a);
  } else
    return s;
}
function xm(i, e) {
  const t = _m(e);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
const Sm = {
  [Fl]: "Linear",
  [Ol]: "Reinhard",
  [Bl]: "Cineon",
  [zl]: "ACESFilmic",
  [Vl]: "AgX",
  [kl]: "Neutral",
  [Gl]: "Custom"
};
function Mm(i, e) {
  const t = Sm[e];
  return t === void 0 ? (Ve("WebGLProgram: Unsupported toneMapping:", e), "vec3 " + i + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + i + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
const wr = /* @__PURE__ */ new G();
function ym() {
  st.getLuminanceCoefficients(wr);
  const i = wr.x.toFixed(4), e = wr.y.toFixed(4), t = wr.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function Em(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter($i).join(`
`);
}
function bm(i) {
  const e = [];
  for (const t in i) {
    const n = i[t];
    n !== !1 && e.push("#define " + t + " " + n);
  }
  return e.join(`
`);
}
function Tm(i, e) {
  const t = {}, n = i.getProgramParameter(e, i.ACTIVE_ATTRIBUTES);
  for (let r = 0; r < n; r++) {
    const s = i.getActiveAttrib(e, r), o = s.name;
    let a = 1;
    s.type === i.FLOAT_MAT2 && (a = 2), s.type === i.FLOAT_MAT3 && (a = 3), s.type === i.FLOAT_MAT4 && (a = 4), t[o] = {
      type: s.type,
      location: i.getAttribLocation(e, o),
      locationSize: a
    };
  }
  return t;
}
function $i(i) {
  return i !== "";
}
function il(i, e) {
  const t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
}
function rl(i, e) {
  return i.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
const Am = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Oo(i) {
  return i.replace(Am, Rm);
}
const wm = /* @__PURE__ */ new Map();
function Rm(i, e) {
  let t = Je[e];
  if (t === void 0) {
    const n = wm.get(e);
    if (n !== void 0)
      t = Je[n], Ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, n);
    else
      throw new Error("THREE.WebGLProgram: Can not resolve #include <" + e + ">");
  }
  return Oo(t);
}
const Cm = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function sl(i) {
  return i.replace(Cm, Pm);
}
function Pm(i, e, t, n) {
  let r = "";
  for (let s = parseInt(e); s < parseInt(t); s++)
    r += n.replace(/\[\s*i\s*\]/g, "[ " + s + " ]").replace(/UNROLLED_LOOP_INDEX/g, s);
  return r;
}
function ol(i) {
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
const Lm = {
  [Nr]: "SHADOWMAP_TYPE_PCF",
  [Ki]: "SHADOWMAP_TYPE_VSM"
};
function Dm(i) {
  return Lm[i.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
const Im = {
  [ci]: "ENVMAP_TYPE_CUBE",
  [Ui]: "ENVMAP_TYPE_CUBE",
  [Zr]: "ENVMAP_TYPE_CUBE_UV"
};
function Um(i) {
  return i.envMap === !1 ? "ENVMAP_TYPE_CUBE" : Im[i.envMapMode] || "ENVMAP_TYPE_CUBE";
}
const Nm = {
  [Ui]: "ENVMAP_MODE_REFRACTION"
};
function Fm(i) {
  return i.envMap === !1 ? "ENVMAP_MODE_REFLECTION" : Nm[i.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
const Om = {
  [Nl]: "ENVMAP_BLENDING_MULTIPLY",
  [fu]: "ENVMAP_BLENDING_MIX",
  [du]: "ENVMAP_BLENDING_ADD"
};
function Bm(i) {
  return i.envMap === !1 ? "ENVMAP_BLENDING_NONE" : Om[i.combine] || "ENVMAP_BLENDING_NONE";
}
function zm(i) {
  const e = i.envMapCubeUVHeight;
  if (e === null) return null;
  const t = Math.log2(e) - 2, n = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 112)), texelHeight: n, maxMip: t };
}
function Gm(i, e, t, n) {
  const r = i.getContext(), s = t.defines;
  let o = t.vertexShader, a = t.fragmentShader;
  const c = Dm(t), l = Um(t), d = Fm(t), f = Bm(t), u = zm(t), m = Em(t), _ = bm(s), y = r.createProgram();
  let p, g, C = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (p = [
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    _
  ].filter($i).join(`
`), p.length > 0 && (p += `
`), g = [
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    _
  ].filter($i).join(`
`), g.length > 0 && (g += `
`)) : (p = [
    ol(t),
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    _,
    t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
    t.batching ? "#define USE_BATCHING" : "",
    t.batchingColor ? "#define USE_BATCHING_COLOR" : "",
    t.instancing ? "#define USE_INSTANCING" : "",
    t.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
    t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
    t.useFog && t.fog ? "#define USE_FOG" : "",
    t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
    t.map ? "#define USE_MAP" : "",
    t.envMap ? "#define USE_ENVMAP" : "",
    t.envMap ? "#define " + d : "",
    t.lightMap ? "#define USE_LIGHTMAP" : "",
    t.aoMap ? "#define USE_AOMAP" : "",
    t.bumpMap ? "#define USE_BUMPMAP" : "",
    t.normalMap ? "#define USE_NORMALMAP" : "",
    t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
    t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    t.anisotropy ? "#define USE_ANISOTROPY" : "",
    t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    t.specularMap ? "#define USE_SPECULARMAP" : "",
    t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    t.metalnessMap ? "#define USE_METALNESSMAP" : "",
    t.alphaMap ? "#define USE_ALPHAMAP" : "",
    t.alphaHash ? "#define USE_ALPHAHASH" : "",
    t.transmission ? "#define USE_TRANSMISSION" : "",
    t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    //
    t.mapUv ? "#define MAP_UV " + t.mapUv : "",
    t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "",
    t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "",
    t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "",
    t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "",
    t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "",
    t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "",
    t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "",
    t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "",
    t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "",
    t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "",
    t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "",
    t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "",
    t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "",
    t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "",
    t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "",
    t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "",
    t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "",
    t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "",
    t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "",
    t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "",
    t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "",
    t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "",
    //
    t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
    t.vertexNormals ? "#define HAS_NORMAL" : "",
    t.vertexColors ? "#define USE_COLOR" : "",
    t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    t.vertexUv1s ? "#define USE_UV1" : "",
    t.vertexUv2s ? "#define USE_UV2" : "",
    t.vertexUv3s ? "#define USE_UV3" : "",
    t.pointsUvs ? "#define USE_POINTS_UV" : "",
    t.flatShading ? "#define FLAT_SHADED" : "",
    t.skinning ? "#define USE_SKINNING" : "",
    t.morphTargets ? "#define USE_MORPHTARGETS" : "",
    t.morphNormals && t.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
    t.morphColors ? "#define USE_MORPHCOLORS" : "",
    t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "",
    t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "",
    t.doubleSided ? "#define DOUBLE_SIDED" : "",
    t.flipSided ? "#define FLIP_SIDED" : "",
    t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    t.shadowMapEnabled ? "#define " + c : "",
    t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
    t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
    t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
    "uniform mat4 modelMatrix;",
    "uniform mat4 modelViewMatrix;",
    "uniform mat4 projectionMatrix;",
    "uniform mat4 viewMatrix;",
    "uniform mat3 normalMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    "#ifdef USE_INSTANCING",
    "	attribute mat4 instanceMatrix;",
    "#endif",
    "#ifdef USE_INSTANCING_COLOR",
    "	attribute vec3 instanceColor;",
    "#endif",
    "#ifdef USE_INSTANCING_MORPH",
    "	uniform sampler2D morphTexture;",
    "#endif",
    "attribute vec3 position;",
    "attribute vec3 normal;",
    "attribute vec2 uv;",
    "#ifdef USE_UV1",
    "	attribute vec2 uv1;",
    "#endif",
    "#ifdef USE_UV2",
    "	attribute vec2 uv2;",
    "#endif",
    "#ifdef USE_UV3",
    "	attribute vec2 uv3;",
    "#endif",
    "#ifdef USE_TANGENT",
    "	attribute vec4 tangent;",
    "#endif",
    "#if defined( USE_COLOR_ALPHA )",
    "	attribute vec4 color;",
    "#elif defined( USE_COLOR )",
    "	attribute vec3 color;",
    "#endif",
    "#ifdef USE_SKINNING",
    "	attribute vec4 skinIndex;",
    "	attribute vec4 skinWeight;",
    "#endif",
    `
`
  ].filter($i).join(`
`), g = [
    ol(t),
    "#define SHADER_TYPE " + t.shaderType,
    "#define SHADER_NAME " + t.shaderName,
    _,
    t.useFog && t.fog ? "#define USE_FOG" : "",
    t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
    t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
    t.map ? "#define USE_MAP" : "",
    t.matcap ? "#define USE_MATCAP" : "",
    t.envMap ? "#define USE_ENVMAP" : "",
    t.envMap ? "#define " + l : "",
    t.envMap ? "#define " + d : "",
    t.envMap ? "#define " + f : "",
    u ? "#define CUBEUV_TEXEL_WIDTH " + u.texelWidth : "",
    u ? "#define CUBEUV_TEXEL_HEIGHT " + u.texelHeight : "",
    u ? "#define CUBEUV_MAX_MIP " + u.maxMip + ".0" : "",
    t.lightMap ? "#define USE_LIGHTMAP" : "",
    t.aoMap ? "#define USE_AOMAP" : "",
    t.bumpMap ? "#define USE_BUMPMAP" : "",
    t.normalMap ? "#define USE_NORMALMAP" : "",
    t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    t.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "",
    t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    t.anisotropy ? "#define USE_ANISOTROPY" : "",
    t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    t.clearcoat ? "#define USE_CLEARCOAT" : "",
    t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    t.dispersion ? "#define USE_DISPERSION" : "",
    t.iridescence ? "#define USE_IRIDESCENCE" : "",
    t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    t.specularMap ? "#define USE_SPECULARMAP" : "",
    t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    t.metalnessMap ? "#define USE_METALNESSMAP" : "",
    t.alphaMap ? "#define USE_ALPHAMAP" : "",
    t.alphaTest ? "#define USE_ALPHATEST" : "",
    t.alphaHash ? "#define USE_ALPHAHASH" : "",
    t.sheen ? "#define USE_SHEEN" : "",
    t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    t.transmission ? "#define USE_TRANSMISSION" : "",
    t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
    t.vertexColors || t.instancingColor ? "#define USE_COLOR" : "",
    t.vertexAlphas || t.batchingColor ? "#define USE_COLOR_ALPHA" : "",
    t.vertexUv1s ? "#define USE_UV1" : "",
    t.vertexUv2s ? "#define USE_UV2" : "",
    t.vertexUv3s ? "#define USE_UV3" : "",
    t.pointsUvs ? "#define USE_POINTS_UV" : "",
    t.gradientMap ? "#define USE_GRADIENTMAP" : "",
    t.flatShading ? "#define FLAT_SHADED" : "",
    t.doubleSided ? "#define DOUBLE_SIDED" : "",
    t.flipSided ? "#define FLIP_SIDED" : "",
    t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    t.shadowMapEnabled ? "#define " + c : "",
    t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
    t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    t.numLightProbeGrids > 0 ? "#define USE_LIGHT_PROBES_GRID" : "",
    t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
    t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
    t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
    t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
    "uniform mat4 viewMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    t.toneMapping !== Sn ? "#define TONE_MAPPING" : "",
    t.toneMapping !== Sn ? Je.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    t.toneMapping !== Sn ? Mm("toneMapping", t.toneMapping) : "",
    t.dithering ? "#define DITHERING" : "",
    t.opaque ? "#define OPAQUE" : "",
    Je.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    xm("linearToOutputTexel", t.outputColorSpace),
    ym(),
    t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "",
    `
`
  ].filter($i).join(`
`)), o = Oo(o), o = il(o, t), o = rl(o, t), a = Oo(a), a = il(a, t), a = rl(a, t), o = sl(o), a = sl(a), t.isRawShaderMaterial !== !0 && (C = `#version 300 es
`, p = [
    m,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + p, g = [
    "#define varying in",
    t.glslVersion === va ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    t.glslVersion === va ? "" : "#define gl_FragColor pc_fragColor",
    "#define gl_FragDepthEXT gl_FragDepth",
    "#define texture2D texture",
    "#define textureCube texture",
    "#define texture2DProj textureProj",
    "#define texture2DLodEXT textureLod",
    "#define texture2DProjLodEXT textureProjLod",
    "#define textureCubeLodEXT textureLod",
    "#define texture2DGradEXT textureGrad",
    "#define texture2DProjGradEXT textureProjGrad",
    "#define textureCubeGradEXT textureGrad"
  ].join(`
`) + `
` + g);
  const w = C + p + o, S = C + g + a, M = el(r, r.VERTEX_SHADER, w), E = el(r, r.FRAGMENT_SHADER, S);
  r.attachShader(y, M), r.attachShader(y, E), t.index0AttributeName !== void 0 ? r.bindAttribLocation(y, 0, t.index0AttributeName) : t.hasPositionAttribute === !0 && r.bindAttribLocation(y, 0, "position"), r.linkProgram(y);
  function R(U) {
    if (i.debug.checkShaderErrors) {
      const D = r.getProgramInfoLog(y) || "", q = r.getShaderInfoLog(M) || "", Y = r.getShaderInfoLog(E) || "", B = D.trim(), W = q.trim(), H = Y.trim();
      let L = !0, ne = !0;
      if (r.getProgramParameter(y, r.LINK_STATUS) === !1)
        if (L = !1, typeof i.debug.onShaderError == "function")
          i.debug.onShaderError(r, y, M, E);
        else {
          const ie = nl(r, M, "vertex"), ae = nl(r, E, "fragment");
          at(
            "WebGLProgram: Shader Error " + r.getError() + " - VALIDATE_STATUS " + r.getProgramParameter(y, r.VALIDATE_STATUS) + `

Material Name: ` + U.name + `
Material Type: ` + U.type + `

Program Info Log: ` + B + `
` + ie + `
` + ae
          );
        }
      else B !== "" ? Ve("WebGLProgram: Program Info Log:", B) : (W === "" || H === "") && (ne = !1);
      ne && (U.diagnostics = {
        runnable: L,
        programLog: B,
        vertexShader: {
          log: W,
          prefix: p
        },
        fragmentShader: {
          log: H,
          prefix: g
        }
      });
    }
    r.deleteShader(M), r.deleteShader(E), v = new Gr(r, y), A = Tm(r, y);
  }
  let v;
  this.getUniforms = function() {
    return v === void 0 && R(this), v;
  };
  let A;
  this.getAttributes = function() {
    return A === void 0 && R(this), A;
  };
  let O = t.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return O === !1 && (O = r.getProgramParameter(y, mm)), O;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), r.deleteProgram(y), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = gm++, this.cacheKey = e, this.usedTimes = 1, this.program = y, this.vertexShader = M, this.fragmentShader = E, this;
}
let Vm = 0;
class km {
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
    return n === void 0 && (n = new Hm(e), t.set(e, n)), n;
  }
}
class Hm {
  constructor(e) {
    this.id = Vm++, this.code = e, this.usedTimes = 0;
  }
}
function Wm(i) {
  return i === ui || i === Vr || i === kr;
}
function qm(i, e, t, n, r, s) {
  const o = new jl(), a = new km(), c = /* @__PURE__ */ new Set(), l = [], d = /* @__PURE__ */ new Map(), f = n.logarithmicDepthBuffer;
  let u = n.precision;
  const m = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distance",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite"
  };
  function _(v) {
    return c.add(v), v === 0 ? "uv" : `uv${v}`;
  }
  function y(v, A, O, U, D, q) {
    const Y = U.fog, B = D.geometry, W = v.isMeshStandardMaterial || v.isMeshLambertMaterial || v.isMeshPhongMaterial ? U.environment : null, H = v.isMeshStandardMaterial || v.isMeshLambertMaterial && !v.envMap || v.isMeshPhongMaterial && !v.envMap, L = e.get(v.envMap || W, H), ne = L && L.mapping === Zr ? L.image.height : null, ie = m[v.type];
    v.precision !== null && (u = n.getMaxPrecision(v.precision), u !== v.precision && Ve("WebGLProgram.getParameters:", v.precision, "not supported, using", u, "instead."));
    const ae = B.morphAttributes.position || B.morphAttributes.normal || B.morphAttributes.color, oe = ae !== void 0 ? ae.length : 0;
    let ze = 0;
    B.morphAttributes.position !== void 0 && (ze = 1), B.morphAttributes.normal !== void 0 && (ze = 2), B.morphAttributes.color !== void 0 && (ze = 3);
    let Ne, Fe, Z, ce;
    if (ie) {
      const be = vn[ie];
      Ne = be.vertexShader, Fe = be.fragmentShader;
    } else {
      Ne = v.vertexShader, Fe = v.fragmentShader;
      const be = a.getVertexShaderStage(v), pt = a.getFragmentShaderStage(v);
      a.update(v, be, pt), Z = be.id, ce = pt.id;
    }
    const j = i.getRenderTarget(), Ee = i.state.buffers.depth.getReversed(), me = D.isInstancedMesh === !0, P = D.isBatchedMesh === !0, tt = !!v.map, Ge = !!v.matcap, Ye = !!L, He = !!v.aoMap, qe = !!v.lightMap, it = !!v.bumpMap && v.wireframe === !1, ft = !!v.normalMap, ht = !!v.displacementMap, ct = !!v.emissiveMap, ut = !!v.metalnessMap, Qe = !!v.roughnessMap, I = v.anisotropy > 0, dt = v.clearcoat > 0, Ze = v.dispersion > 0, b = v.iridescence > 0, h = v.sheen > 0, T = v.transmission > 0, N = I && !!v.anisotropyMap, V = dt && !!v.clearcoatMap, ee = dt && !!v.clearcoatNormalMap, re = dt && !!v.clearcoatRoughnessMap, k = b && !!v.iridescenceMap, J = b && !!v.iridescenceThicknessMap, le = h && !!v.sheenColorMap, ve = h && !!v.sheenRoughnessMap, fe = !!v.specularMap, he = !!v.specularColorMap, xe = !!v.specularIntensityMap, Ce = T && !!v.transmissionMap, Oe = T && !!v.thicknessMap, F = !!v.gradientMap, ue = !!v.alphaMap, te = v.alphaTest > 0, de = !!v.alphaHash, ge = !!v.extensions;
    let se = Sn;
    v.toneMapped && (j === null || j.isXRRenderTarget === !0) && (se = i.toneMapping);
    const we = {
      shaderID: ie,
      shaderType: v.type,
      shaderName: v.name,
      vertexShader: Ne,
      fragmentShader: Fe,
      defines: v.defines,
      customVertexShaderID: Z,
      customFragmentShaderID: ce,
      isRawShaderMaterial: v.isRawShaderMaterial === !0,
      glslVersion: v.glslVersion,
      precision: u,
      batching: P,
      batchingColor: P && D._colorsTexture !== null,
      instancing: me,
      instancingColor: me && D.instanceColor !== null,
      instancingMorph: me && D.morphTexture !== null,
      outputColorSpace: j === null ? i.outputColorSpace : j.isXRRenderTarget === !0 ? j.texture.colorSpace : st.workingColorSpace,
      alphaToCoverage: !!v.alphaToCoverage,
      map: tt,
      matcap: Ge,
      envMap: Ye,
      envMapMode: Ye && L.mapping,
      envMapCubeUVHeight: ne,
      aoMap: He,
      lightMap: qe,
      bumpMap: it,
      normalMap: ft,
      displacementMap: ht,
      emissiveMap: ct,
      normalMapObjectSpace: ft && v.normalMapType === mu,
      normalMapTangentSpace: ft && v.normalMapType === pa,
      packedNormalMap: ft && v.normalMapType === pa && Wm(v.normalMap.format),
      metalnessMap: ut,
      roughnessMap: Qe,
      anisotropy: I,
      anisotropyMap: N,
      clearcoat: dt,
      clearcoatMap: V,
      clearcoatNormalMap: ee,
      clearcoatRoughnessMap: re,
      dispersion: Ze,
      iridescence: b,
      iridescenceMap: k,
      iridescenceThicknessMap: J,
      sheen: h,
      sheenColorMap: le,
      sheenRoughnessMap: ve,
      specularMap: fe,
      specularColorMap: he,
      specularIntensityMap: xe,
      transmission: T,
      transmissionMap: Ce,
      thicknessMap: Oe,
      gradientMap: F,
      opaque: v.transparent === !1 && v.blending === li && v.alphaToCoverage === !1,
      alphaMap: ue,
      alphaTest: te,
      alphaHash: de,
      combine: v.combine,
      //
      mapUv: tt && _(v.map.channel),
      aoMapUv: He && _(v.aoMap.channel),
      lightMapUv: qe && _(v.lightMap.channel),
      bumpMapUv: it && _(v.bumpMap.channel),
      normalMapUv: ft && _(v.normalMap.channel),
      displacementMapUv: ht && _(v.displacementMap.channel),
      emissiveMapUv: ct && _(v.emissiveMap.channel),
      metalnessMapUv: ut && _(v.metalnessMap.channel),
      roughnessMapUv: Qe && _(v.roughnessMap.channel),
      anisotropyMapUv: N && _(v.anisotropyMap.channel),
      clearcoatMapUv: V && _(v.clearcoatMap.channel),
      clearcoatNormalMapUv: ee && _(v.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: re && _(v.clearcoatRoughnessMap.channel),
      iridescenceMapUv: k && _(v.iridescenceMap.channel),
      iridescenceThicknessMapUv: J && _(v.iridescenceThicknessMap.channel),
      sheenColorMapUv: le && _(v.sheenColorMap.channel),
      sheenRoughnessMapUv: ve && _(v.sheenRoughnessMap.channel),
      specularMapUv: fe && _(v.specularMap.channel),
      specularColorMapUv: he && _(v.specularColorMap.channel),
      specularIntensityMapUv: xe && _(v.specularIntensityMap.channel),
      transmissionMapUv: Ce && _(v.transmissionMap.channel),
      thicknessMapUv: Oe && _(v.thicknessMap.channel),
      alphaMapUv: ue && _(v.alphaMap.channel),
      //
      vertexTangents: !!B.attributes.tangent && (ft || I),
      vertexNormals: !!B.attributes.normal,
      vertexColors: v.vertexColors,
      vertexAlphas: v.vertexColors === !0 && !!B.attributes.color && B.attributes.color.itemSize === 4,
      pointsUvs: D.isPoints === !0 && !!B.attributes.uv && (tt || ue),
      fog: !!Y,
      useFog: v.fog === !0,
      fogExp2: !!Y && Y.isFogExp2,
      flatShading: v.wireframe === !1 && (v.flatShading === !0 || B.attributes.normal === void 0 && ft === !1 && (v.isMeshLambertMaterial || v.isMeshPhongMaterial || v.isMeshStandardMaterial || v.isMeshPhysicalMaterial)),
      sizeAttenuation: v.sizeAttenuation === !0,
      logarithmicDepthBuffer: f,
      reversedDepthBuffer: Ee,
      skinning: D.isSkinnedMesh === !0,
      hasPositionAttribute: B.attributes.position !== void 0,
      morphTargets: B.morphAttributes.position !== void 0,
      morphNormals: B.morphAttributes.normal !== void 0,
      morphColors: B.morphAttributes.color !== void 0,
      morphTargetsCount: oe,
      morphTextureStride: ze,
      numDirLights: A.directional.length,
      numPointLights: A.point.length,
      numSpotLights: A.spot.length,
      numSpotLightMaps: A.spotLightMap.length,
      numRectAreaLights: A.rectArea.length,
      numHemiLights: A.hemi.length,
      numDirLightShadows: A.directionalShadowMap.length,
      numPointLightShadows: A.pointShadowMap.length,
      numSpotLightShadows: A.spotShadowMap.length,
      numSpotLightShadowsWithMaps: A.numSpotLightShadowsWithMaps,
      numLightProbes: A.numLightProbes,
      numLightProbeGrids: q.length,
      numClippingPlanes: s.numPlanes,
      numClipIntersection: s.numIntersection,
      dithering: v.dithering,
      shadowMapEnabled: i.shadowMap.enabled && O.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: se,
      decodeVideoTexture: tt && v.map.isVideoTexture === !0 && st.getTransfer(v.map.colorSpace) === mt,
      decodeVideoTextureEmissive: ct && v.emissiveMap.isVideoTexture === !0 && st.getTransfer(v.emissiveMap.colorSpace) === mt,
      premultipliedAlpha: v.premultipliedAlpha,
      doubleSided: v.side === Ln,
      flipSided: v.side === qt,
      useDepthPacking: v.depthPacking >= 0,
      depthPacking: v.depthPacking || 0,
      index0AttributeName: v.index0AttributeName,
      extensionClipCullDistance: ge && v.extensions.clipCullDistance === !0 && t.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (ge && v.extensions.multiDraw === !0 || P) && t.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: t.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: v.customProgramCacheKey()
    };
    return we.vertexUv1s = c.has(1), we.vertexUv2s = c.has(2), we.vertexUv3s = c.has(3), c.clear(), we;
  }
  function p(v) {
    const A = [];
    if (v.shaderID ? A.push(v.shaderID) : (A.push(v.customVertexShaderID), A.push(v.customFragmentShaderID)), v.defines !== void 0)
      for (const O in v.defines)
        A.push(O), A.push(v.defines[O]);
    return v.isRawShaderMaterial === !1 && (g(A, v), C(A, v), A.push(i.outputColorSpace)), A.push(v.customProgramCacheKey), A.join();
  }
  function g(v, A) {
    v.push(A.precision), v.push(A.outputColorSpace), v.push(A.envMapMode), v.push(A.envMapCubeUVHeight), v.push(A.mapUv), v.push(A.alphaMapUv), v.push(A.lightMapUv), v.push(A.aoMapUv), v.push(A.bumpMapUv), v.push(A.normalMapUv), v.push(A.displacementMapUv), v.push(A.emissiveMapUv), v.push(A.metalnessMapUv), v.push(A.roughnessMapUv), v.push(A.anisotropyMapUv), v.push(A.clearcoatMapUv), v.push(A.clearcoatNormalMapUv), v.push(A.clearcoatRoughnessMapUv), v.push(A.iridescenceMapUv), v.push(A.iridescenceThicknessMapUv), v.push(A.sheenColorMapUv), v.push(A.sheenRoughnessMapUv), v.push(A.specularMapUv), v.push(A.specularColorMapUv), v.push(A.specularIntensityMapUv), v.push(A.transmissionMapUv), v.push(A.thicknessMapUv), v.push(A.combine), v.push(A.fogExp2), v.push(A.sizeAttenuation), v.push(A.morphTargetsCount), v.push(A.morphAttributeCount), v.push(A.numDirLights), v.push(A.numPointLights), v.push(A.numSpotLights), v.push(A.numSpotLightMaps), v.push(A.numHemiLights), v.push(A.numRectAreaLights), v.push(A.numDirLightShadows), v.push(A.numPointLightShadows), v.push(A.numSpotLightShadows), v.push(A.numSpotLightShadowsWithMaps), v.push(A.numLightProbes), v.push(A.shadowMapType), v.push(A.toneMapping), v.push(A.numClippingPlanes), v.push(A.numClipIntersection), v.push(A.depthPacking);
  }
  function C(v, A) {
    o.disableAll(), A.instancing && o.enable(0), A.instancingColor && o.enable(1), A.instancingMorph && o.enable(2), A.matcap && o.enable(3), A.envMap && o.enable(4), A.normalMapObjectSpace && o.enable(5), A.normalMapTangentSpace && o.enable(6), A.clearcoat && o.enable(7), A.iridescence && o.enable(8), A.alphaTest && o.enable(9), A.vertexColors && o.enable(10), A.vertexAlphas && o.enable(11), A.vertexUv1s && o.enable(12), A.vertexUv2s && o.enable(13), A.vertexUv3s && o.enable(14), A.vertexTangents && o.enable(15), A.anisotropy && o.enable(16), A.alphaHash && o.enable(17), A.batching && o.enable(18), A.dispersion && o.enable(19), A.batchingColor && o.enable(20), A.gradientMap && o.enable(21), A.packedNormalMap && o.enable(22), A.vertexNormals && o.enable(23), v.push(o.mask), o.disableAll(), A.fog && o.enable(0), A.useFog && o.enable(1), A.flatShading && o.enable(2), A.logarithmicDepthBuffer && o.enable(3), A.reversedDepthBuffer && o.enable(4), A.skinning && o.enable(5), A.morphTargets && o.enable(6), A.morphNormals && o.enable(7), A.morphColors && o.enable(8), A.premultipliedAlpha && o.enable(9), A.shadowMapEnabled && o.enable(10), A.doubleSided && o.enable(11), A.flipSided && o.enable(12), A.useDepthPacking && o.enable(13), A.dithering && o.enable(14), A.transmission && o.enable(15), A.sheen && o.enable(16), A.opaque && o.enable(17), A.pointsUvs && o.enable(18), A.decodeVideoTexture && o.enable(19), A.decodeVideoTextureEmissive && o.enable(20), A.alphaToCoverage && o.enable(21), A.numLightProbeGrids > 0 && o.enable(22), A.hasPositionAttribute && o.enable(23), v.push(o.mask);
  }
  function w(v) {
    const A = m[v.type];
    let O;
    if (A) {
      const U = vn[A];
      O = mf.clone(U.uniforms);
    } else
      O = v.uniforms;
    return O;
  }
  function S(v, A) {
    let O = d.get(A);
    return O !== void 0 ? ++O.usedTimes : (O = new Gm(i, A, v, r), l.push(O), d.set(A, O)), O;
  }
  function M(v) {
    if (--v.usedTimes === 0) {
      const A = l.indexOf(v);
      l[A] = l[l.length - 1], l.pop(), d.delete(v.cacheKey), v.destroy();
    }
  }
  function E(v) {
    a.remove(v);
  }
  function R() {
    a.dispose();
  }
  return {
    getParameters: y,
    getProgramCacheKey: p,
    getUniforms: w,
    acquireProgram: S,
    releaseProgram: M,
    releaseShaderCache: E,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: l,
    dispose: R
  };
}
function Xm() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(o) {
    return i.has(o);
  }
  function t(o) {
    let a = i.get(o);
    return a === void 0 && (a = {}, i.set(o, a)), a;
  }
  function n(o) {
    i.delete(o);
  }
  function r(o, a, c) {
    i.get(o)[a] = c;
  }
  function s() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    has: e,
    get: t,
    remove: n,
    update: r,
    dispose: s
  };
}
function Ym(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.material.id !== e.material.id ? i.material.id - e.material.id : i.materialVariant !== e.materialVariant ? i.materialVariant - e.materialVariant : i.z !== e.z ? i.z - e.z : i.id - e.id;
}
function al(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.z !== e.z ? e.z - i.z : i.id - e.id;
}
function ll() {
  const i = [];
  let e = 0;
  const t = [], n = [], r = [];
  function s() {
    e = 0, t.length = 0, n.length = 0, r.length = 0;
  }
  function o(u) {
    let m = 0;
    return u.isInstancedMesh && (m += 2), u.isSkinnedMesh && (m += 1), m;
  }
  function a(u, m, _, y, p, g) {
    let C = i[e];
    return C === void 0 ? (C = {
      id: u.id,
      object: u,
      geometry: m,
      material: _,
      materialVariant: o(u),
      groupOrder: y,
      renderOrder: u.renderOrder,
      z: p,
      group: g
    }, i[e] = C) : (C.id = u.id, C.object = u, C.geometry = m, C.material = _, C.materialVariant = o(u), C.groupOrder = y, C.renderOrder = u.renderOrder, C.z = p, C.group = g), e++, C;
  }
  function c(u, m, _, y, p, g) {
    const C = a(u, m, _, y, p, g);
    _.transmission > 0 ? n.push(C) : _.transparent === !0 ? r.push(C) : t.push(C);
  }
  function l(u, m, _, y, p, g) {
    const C = a(u, m, _, y, p, g);
    _.transmission > 0 ? n.unshift(C) : _.transparent === !0 ? r.unshift(C) : t.unshift(C);
  }
  function d(u, m, _) {
    t.length > 1 && t.sort(u || Ym), n.length > 1 && n.sort(m || al), r.length > 1 && r.sort(m || al), _ && (t.reverse(), n.reverse(), r.reverse());
  }
  function f() {
    for (let u = e, m = i.length; u < m; u++) {
      const _ = i[u];
      if (_.id === null) break;
      _.id = null, _.object = null, _.geometry = null, _.material = null, _.group = null;
    }
  }
  return {
    opaque: t,
    transmissive: n,
    transparent: r,
    init: s,
    push: c,
    unshift: l,
    finish: f,
    sort: d
  };
}
function Km() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(n, r) {
    const s = i.get(n);
    let o;
    return s === void 0 ? (o = new ll(), i.set(n, [o])) : r >= s.length ? (o = new ll(), s.push(o)) : o = s[r], o;
  }
  function t() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: t
  };
}
function $m() {
  const i = {};
  return {
    get: function(e) {
      if (i[e.id] !== void 0)
        return i[e.id];
      let t;
      switch (e.type) {
        case "DirectionalLight":
          t = {
            direction: new G(),
            color: new lt()
          };
          break;
        case "SpotLight":
          t = {
            position: new G(),
            direction: new G(),
            color: new lt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          t = {
            position: new G(),
            color: new lt(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          t = {
            direction: new G(),
            skyColor: new lt(),
            groundColor: new lt()
          };
          break;
        case "RectAreaLight":
          t = {
            color: new lt(),
            position: new G(),
            halfWidth: new G(),
            halfHeight: new G()
          };
          break;
      }
      return i[e.id] = t, t;
    }
  };
}
function Zm() {
  const i = {};
  return {
    get: function(e) {
      if (i[e.id] !== void 0)
        return i[e.id];
      let t;
      switch (e.type) {
        case "DirectionalLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Ue()
          };
          break;
        case "SpotLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Ue()
          };
          break;
        case "PointLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Ue(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return i[e.id] = t, t;
    }
  };
}
let Jm = 0;
function Qm(i, e) {
  return (e.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (i.map ? 1 : 0);
}
function jm(i) {
  const e = new $m(), t = Zm(), n = {
    version: 0,
    hash: {
      directionalLength: -1,
      pointLength: -1,
      spotLength: -1,
      rectAreaLength: -1,
      hemiLength: -1,
      numDirectionalShadows: -1,
      numPointShadows: -1,
      numSpotShadows: -1,
      numSpotMaps: -1,
      numLightProbes: -1
    },
    ambient: [0, 0, 0],
    probe: [],
    directional: [],
    directionalShadow: [],
    directionalShadowMap: [],
    directionalShadowMatrix: [],
    spot: [],
    spotLightMap: [],
    spotShadow: [],
    spotShadowMap: [],
    spotLightMatrix: [],
    rectArea: [],
    rectAreaLTC1: null,
    rectAreaLTC2: null,
    point: [],
    pointShadow: [],
    pointShadowMap: [],
    pointShadowMatrix: [],
    hemi: [],
    numSpotLightShadowsWithMaps: 0,
    numLightProbes: 0
  };
  for (let l = 0; l < 9; l++) n.probe.push(new G());
  const r = new G(), s = new Rt(), o = new Rt();
  function a(l) {
    let d = 0, f = 0, u = 0;
    for (let A = 0; A < 9; A++) n.probe[A].set(0, 0, 0);
    let m = 0, _ = 0, y = 0, p = 0, g = 0, C = 0, w = 0, S = 0, M = 0, E = 0, R = 0;
    l.sort(Qm);
    for (let A = 0, O = l.length; A < O; A++) {
      const U = l[A], D = U.color, q = U.intensity, Y = U.distance;
      let B = null;
      if (U.shadow && U.shadow.map && (U.shadow.map.texture.format === ui ? B = U.shadow.map.texture : B = U.shadow.map.depthTexture || U.shadow.map.texture), U.isAmbientLight)
        d += D.r * q, f += D.g * q, u += D.b * q;
      else if (U.isLightProbe) {
        for (let W = 0; W < 9; W++)
          n.probe[W].addScaledVector(U.sh.coefficients[W], q);
        R++;
      } else if (U.isDirectionalLight) {
        const W = e.get(U);
        if (W.color.copy(U.color).multiplyScalar(U.intensity), U.castShadow) {
          const H = U.shadow, L = t.get(U);
          L.shadowIntensity = H.intensity, L.shadowBias = H.bias, L.shadowNormalBias = H.normalBias, L.shadowRadius = H.radius, L.shadowMapSize = H.mapSize, n.directionalShadow[m] = L, n.directionalShadowMap[m] = B, n.directionalShadowMatrix[m] = U.shadow.matrix, C++;
        }
        n.directional[m] = W, m++;
      } else if (U.isSpotLight) {
        const W = e.get(U);
        W.position.setFromMatrixPosition(U.matrixWorld), W.color.copy(D).multiplyScalar(q), W.distance = Y, W.coneCos = Math.cos(U.angle), W.penumbraCos = Math.cos(U.angle * (1 - U.penumbra)), W.decay = U.decay, n.spot[y] = W;
        const H = U.shadow;
        if (U.map && (n.spotLightMap[M] = U.map, M++, H.updateMatrices(U), U.castShadow && E++), n.spotLightMatrix[y] = H.matrix, U.castShadow) {
          const L = t.get(U);
          L.shadowIntensity = H.intensity, L.shadowBias = H.bias, L.shadowNormalBias = H.normalBias, L.shadowRadius = H.radius, L.shadowMapSize = H.mapSize, n.spotShadow[y] = L, n.spotShadowMap[y] = B, S++;
        }
        y++;
      } else if (U.isRectAreaLight) {
        const W = e.get(U);
        W.color.copy(D).multiplyScalar(q), W.halfWidth.set(U.width * 0.5, 0, 0), W.halfHeight.set(0, U.height * 0.5, 0), n.rectArea[p] = W, p++;
      } else if (U.isPointLight) {
        const W = e.get(U);
        if (W.color.copy(U.color).multiplyScalar(U.intensity), W.distance = U.distance, W.decay = U.decay, U.castShadow) {
          const H = U.shadow, L = t.get(U);
          L.shadowIntensity = H.intensity, L.shadowBias = H.bias, L.shadowNormalBias = H.normalBias, L.shadowRadius = H.radius, L.shadowMapSize = H.mapSize, L.shadowCameraNear = H.camera.near, L.shadowCameraFar = H.camera.far, n.pointShadow[_] = L, n.pointShadowMap[_] = B, n.pointShadowMatrix[_] = U.shadow.matrix, w++;
        }
        n.point[_] = W, _++;
      } else if (U.isHemisphereLight) {
        const W = e.get(U);
        W.skyColor.copy(U.color).multiplyScalar(q), W.groundColor.copy(U.groundColor).multiplyScalar(q), n.hemi[g] = W, g++;
      }
    }
    p > 0 && (i.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = _e.LTC_FLOAT_1, n.rectAreaLTC2 = _e.LTC_FLOAT_2) : (n.rectAreaLTC1 = _e.LTC_HALF_1, n.rectAreaLTC2 = _e.LTC_HALF_2)), n.ambient[0] = d, n.ambient[1] = f, n.ambient[2] = u;
    const v = n.hash;
    (v.directionalLength !== m || v.pointLength !== _ || v.spotLength !== y || v.rectAreaLength !== p || v.hemiLength !== g || v.numDirectionalShadows !== C || v.numPointShadows !== w || v.numSpotShadows !== S || v.numSpotMaps !== M || v.numLightProbes !== R) && (n.directional.length = m, n.spot.length = y, n.rectArea.length = p, n.point.length = _, n.hemi.length = g, n.directionalShadow.length = C, n.directionalShadowMap.length = C, n.pointShadow.length = w, n.pointShadowMap.length = w, n.spotShadow.length = S, n.spotShadowMap.length = S, n.directionalShadowMatrix.length = C, n.pointShadowMatrix.length = w, n.spotLightMatrix.length = S + M - E, n.spotLightMap.length = M, n.numSpotLightShadowsWithMaps = E, n.numLightProbes = R, v.directionalLength = m, v.pointLength = _, v.spotLength = y, v.rectAreaLength = p, v.hemiLength = g, v.numDirectionalShadows = C, v.numPointShadows = w, v.numSpotShadows = S, v.numSpotMaps = M, v.numLightProbes = R, n.version = Jm++);
  }
  function c(l, d) {
    let f = 0, u = 0, m = 0, _ = 0, y = 0;
    const p = d.matrixWorldInverse;
    for (let g = 0, C = l.length; g < C; g++) {
      const w = l[g];
      if (w.isDirectionalLight) {
        const S = n.directional[f];
        S.direction.setFromMatrixPosition(w.matrixWorld), r.setFromMatrixPosition(w.target.matrixWorld), S.direction.sub(r), S.direction.transformDirection(p), f++;
      } else if (w.isSpotLight) {
        const S = n.spot[m];
        S.position.setFromMatrixPosition(w.matrixWorld), S.position.applyMatrix4(p), S.direction.setFromMatrixPosition(w.matrixWorld), r.setFromMatrixPosition(w.target.matrixWorld), S.direction.sub(r), S.direction.transformDirection(p), m++;
      } else if (w.isRectAreaLight) {
        const S = n.rectArea[_];
        S.position.setFromMatrixPosition(w.matrixWorld), S.position.applyMatrix4(p), o.identity(), s.copy(w.matrixWorld), s.premultiply(p), o.extractRotation(s), S.halfWidth.set(w.width * 0.5, 0, 0), S.halfHeight.set(0, w.height * 0.5, 0), S.halfWidth.applyMatrix4(o), S.halfHeight.applyMatrix4(o), _++;
      } else if (w.isPointLight) {
        const S = n.point[u];
        S.position.setFromMatrixPosition(w.matrixWorld), S.position.applyMatrix4(p), u++;
      } else if (w.isHemisphereLight) {
        const S = n.hemi[y];
        S.direction.setFromMatrixPosition(w.matrixWorld), S.direction.transformDirection(p), y++;
      }
    }
  }
  return {
    setup: a,
    setupView: c,
    state: n
  };
}
function cl(i) {
  const e = new jm(i), t = [], n = [], r = [];
  function s(u) {
    f.camera = u, t.length = 0, n.length = 0, r.length = 0;
  }
  function o(u) {
    t.push(u);
  }
  function a(u) {
    n.push(u);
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
  const f = {
    lightsArray: t,
    shadowsArray: n,
    lightProbeGridArray: r,
    camera: null,
    lights: e,
    transmissionRenderTarget: {},
    textureUnits: 0
  };
  return {
    init: s,
    state: f,
    setupLights: l,
    setupLightsView: d,
    pushLight: o,
    pushShadow: a,
    pushLightProbeGrid: c
  };
}
function e0(i) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(r, s = 0) {
    const o = e.get(r);
    let a;
    return o === void 0 ? (a = new cl(i), e.set(r, [a])) : s >= o.length ? (a = new cl(i), o.push(a)) : a = o[s], a;
  }
  function n() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: n
  };
}
const t0 = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, n0 = `uniform sampler2D shadow_pass;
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
}`, i0 = [
  /* @__PURE__ */ new G(1, 0, 0),
  /* @__PURE__ */ new G(-1, 0, 0),
  /* @__PURE__ */ new G(0, 1, 0),
  /* @__PURE__ */ new G(0, -1, 0),
  /* @__PURE__ */ new G(0, 0, 1),
  /* @__PURE__ */ new G(0, 0, -1)
], r0 = [
  /* @__PURE__ */ new G(0, -1, 0),
  /* @__PURE__ */ new G(0, -1, 0),
  /* @__PURE__ */ new G(0, 0, 1),
  /* @__PURE__ */ new G(0, 0, -1),
  /* @__PURE__ */ new G(0, -1, 0),
  /* @__PURE__ */ new G(0, -1, 0)
], ul = /* @__PURE__ */ new Rt(), Xi = /* @__PURE__ */ new G(), Fs = /* @__PURE__ */ new G();
function s0(i, e, t) {
  let n = new sc();
  const r = new Ue(), s = new Ue(), o = new bt(), a = new xf(), c = new Sf(), l = {}, d = t.maxTextureSize, f = { [Fn]: qt, [qt]: Fn, [Ln]: Ln }, u = new nn({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new Ue() },
      radius: { value: 4 }
    },
    vertexShader: t0,
    fragmentShader: n0
  }), m = u.clone();
  m.defines.HORIZONTAL_PASS = 1;
  const _ = new bn();
  _.setAttribute(
    "position",
    new yn(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const y = new hn(_, u), p = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = Nr;
  let g = this.type;
  this.render = function(E, R, v) {
    if (p.enabled === !1 || p.autoUpdate === !1 && p.needsUpdate === !1 || E.length === 0) return;
    this.type === Xc && (Ve("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."), this.type = Nr);
    const A = i.getRenderTarget(), O = i.getActiveCubeFace(), U = i.getActiveMipmapLevel(), D = i.state;
    D.setBlending(Un), D.buffers.depth.getReversed() === !0 ? D.buffers.color.setClear(0, 0, 0, 0) : D.buffers.color.setClear(1, 1, 1, 1), D.buffers.depth.setTest(!0), D.setScissorTest(!1);
    const q = g !== this.type;
    q && R.traverse(function(Y) {
      Y.material && (Array.isArray(Y.material) ? Y.material.forEach((B) => B.needsUpdate = !0) : Y.material.needsUpdate = !0);
    });
    for (let Y = 0, B = E.length; Y < B; Y++) {
      const W = E[Y], H = W.shadow;
      if (H === void 0) {
        Ve("WebGLShadowMap:", W, "has no shadow.");
        continue;
      }
      if (H.autoUpdate === !1 && H.needsUpdate === !1) continue;
      r.copy(H.mapSize);
      const L = H.getFrameExtents();
      r.multiply(L), s.copy(H.mapSize), (r.x > d || r.y > d) && (r.x > d && (s.x = Math.floor(d / L.x), r.x = s.x * L.x, H.mapSize.x = s.x), r.y > d && (s.y = Math.floor(d / L.y), r.y = s.y * L.y, H.mapSize.y = s.y));
      const ne = i.state.buffers.depth.getReversed();
      if (H.camera._reversedDepth = ne, H.map === null || q === !0) {
        if (H.map !== null && (H.map.depthTexture !== null && (H.map.depthTexture.dispose(), H.map.depthTexture = null), H.map.dispose()), this.type === Ki) {
          if (W.isPointLight) {
            Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
            continue;
          }
          H.map = new Mn(r.x, r.y, {
            format: ui,
            type: On,
            minFilter: Gt,
            magFilter: Gt,
            generateMipmaps: !1
          }), H.map.texture.name = W.name + ".shadowMap", H.map.depthTexture = new Ni(r.x, r.y, _n), H.map.depthTexture.name = W.name + ".shadowMapDepth", H.map.depthTexture.format = Bn, H.map.depthTexture.compareFunction = null, H.map.depthTexture.minFilter = Ut, H.map.depthTexture.magFilter = Ut;
        } else
          W.isPointLight ? (H.map = new pc(r.x), H.map.depthTexture = new Zu(r.x, En)) : (H.map = new Mn(r.x, r.y), H.map.depthTexture = new Ni(r.x, r.y, En)), H.map.depthTexture.name = W.name + ".shadowMap", H.map.depthTexture.format = Bn, this.type === Nr ? (H.map.depthTexture.compareFunction = ne ? Qo : Jo, H.map.depthTexture.minFilter = Gt, H.map.depthTexture.magFilter = Gt) : (H.map.depthTexture.compareFunction = null, H.map.depthTexture.minFilter = Ut, H.map.depthTexture.magFilter = Ut);
        H.camera.updateProjectionMatrix();
      }
      const ie = H.map.isWebGLCubeRenderTarget ? 6 : 1;
      for (let ae = 0; ae < ie; ae++) {
        if (H.map.isWebGLCubeRenderTarget)
          i.setRenderTarget(H.map, ae), i.clear();
        else {
          ae === 0 && (i.setRenderTarget(H.map), i.clear());
          const oe = H.getViewport(ae);
          o.set(
            s.x * oe.x,
            s.y * oe.y,
            s.x * oe.z,
            s.y * oe.w
          ), D.viewport(o);
        }
        if (W.isPointLight) {
          const oe = H.camera, ze = H.matrix, Ne = W.distance || oe.far;
          Ne !== oe.far && (oe.far = Ne, oe.updateProjectionMatrix()), Xi.setFromMatrixPosition(W.matrixWorld), oe.position.copy(Xi), Fs.copy(oe.position), Fs.add(i0[ae]), oe.up.copy(r0[ae]), oe.lookAt(Fs), oe.updateMatrixWorld(), ze.makeTranslation(-Xi.x, -Xi.y, -Xi.z), ul.multiplyMatrices(oe.projectionMatrix, oe.matrixWorldInverse), H._frustum.setFromProjectionMatrix(ul, oe.coordinateSystem, oe.reversedDepth);
        } else
          H.updateMatrices(W);
        n = H.getFrustum(), S(R, v, H.camera, W, this.type);
      }
      H.isPointLightShadow !== !0 && this.type === Ki && C(H, v), H.needsUpdate = !1;
    }
    g = this.type, p.needsUpdate = !1, i.setRenderTarget(A, O, U);
  };
  function C(E, R) {
    const v = e.update(y);
    u.defines.VSM_SAMPLES !== E.blurSamples && (u.defines.VSM_SAMPLES = E.blurSamples, m.defines.VSM_SAMPLES = E.blurSamples, u.needsUpdate = !0, m.needsUpdate = !0), E.mapPass === null && (E.mapPass = new Mn(r.x, r.y, {
      format: ui,
      type: On
    })), u.uniforms.shadow_pass.value = E.map.depthTexture, u.uniforms.resolution.value = E.mapSize, u.uniforms.radius.value = E.radius, i.setRenderTarget(E.mapPass), i.clear(), i.renderBufferDirect(R, null, v, u, y, null), m.uniforms.shadow_pass.value = E.mapPass.texture, m.uniforms.resolution.value = E.mapSize, m.uniforms.radius.value = E.radius, i.setRenderTarget(E.map), i.clear(), i.renderBufferDirect(R, null, v, m, y, null);
  }
  function w(E, R, v, A) {
    let O = null;
    const U = v.isPointLight === !0 ? E.customDistanceMaterial : E.customDepthMaterial;
    if (U !== void 0)
      O = U;
    else if (O = v.isPointLight === !0 ? c : a, i.localClippingEnabled && R.clipShadows === !0 && Array.isArray(R.clippingPlanes) && R.clippingPlanes.length !== 0 || R.displacementMap && R.displacementScale !== 0 || R.alphaMap && R.alphaTest > 0 || R.map && R.alphaTest > 0 || R.alphaToCoverage === !0) {
      const D = O.uuid, q = R.uuid;
      let Y = l[D];
      Y === void 0 && (Y = {}, l[D] = Y);
      let B = Y[q];
      B === void 0 && (B = O.clone(), Y[q] = B, R.addEventListener("dispose", M)), O = B;
    }
    if (O.visible = R.visible, O.wireframe = R.wireframe, A === Ki ? O.side = R.shadowSide !== null ? R.shadowSide : R.side : O.side = R.shadowSide !== null ? R.shadowSide : f[R.side], O.alphaMap = R.alphaMap, O.alphaTest = R.alphaToCoverage === !0 ? 0.5 : R.alphaTest, O.map = R.map, O.clipShadows = R.clipShadows, O.clippingPlanes = R.clippingPlanes, O.clipIntersection = R.clipIntersection, O.displacementMap = R.displacementMap, O.displacementScale = R.displacementScale, O.displacementBias = R.displacementBias, O.wireframeLinewidth = R.wireframeLinewidth, O.linewidth = R.linewidth, v.isPointLight === !0 && O.isMeshDistanceMaterial === !0) {
      const D = i.properties.get(O);
      D.light = v;
    }
    return O;
  }
  function S(E, R, v, A, O) {
    if (E.visible === !1) return;
    if (E.layers.test(R.layers) && (E.isMesh || E.isLine || E.isPoints) && (E.castShadow || E.receiveShadow && O === Ki) && (!E.frustumCulled || n.intersectsObject(E))) {
      E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse, E.matrixWorld);
      const q = e.update(E), Y = E.material;
      if (Array.isArray(Y)) {
        const B = q.groups;
        for (let W = 0, H = B.length; W < H; W++) {
          const L = B[W], ne = Y[L.materialIndex];
          if (ne && ne.visible) {
            const ie = w(E, ne, A, O);
            E.onBeforeShadow(i, E, R, v, q, ie, L), i.renderBufferDirect(v, null, q, ie, E, L), E.onAfterShadow(i, E, R, v, q, ie, L);
          }
        }
      } else if (Y.visible) {
        const B = w(E, Y, A, O);
        E.onBeforeShadow(i, E, R, v, q, B, null), i.renderBufferDirect(v, null, q, B, E, null), E.onAfterShadow(i, E, R, v, q, B, null);
      }
    }
    const D = E.children;
    for (let q = 0, Y = D.length; q < Y; q++)
      S(D[q], R, v, A, O);
  }
  function M(E) {
    E.target.removeEventListener("dispose", M);
    for (const v in l) {
      const A = l[v], O = E.target.uuid;
      O in A && (A[O].dispose(), delete A[O]);
    }
  }
}
function o0(i, e) {
  function t() {
    let F = !1;
    const ue = new bt();
    let te = null;
    const de = new bt(0, 0, 0, 0);
    return {
      setMask: function(ge) {
        te !== ge && !F && (i.colorMask(ge, ge, ge, ge), te = ge);
      },
      setLocked: function(ge) {
        F = ge;
      },
      setClear: function(ge, se, we, be, pt) {
        pt === !0 && (ge *= be, se *= be, we *= be), ue.set(ge, se, we, be), de.equals(ue) === !1 && (i.clearColor(ge, se, we, be), de.copy(ue));
      },
      reset: function() {
        F = !1, te = null, de.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let F = !1, ue = !1, te = null, de = null, ge = null;
    return {
      setReversed: function(se) {
        if (ue !== se) {
          const we = e.get("EXT_clip_control");
          se ? we.clipControlEXT(we.LOWER_LEFT_EXT, we.ZERO_TO_ONE_EXT) : we.clipControlEXT(we.LOWER_LEFT_EXT, we.NEGATIVE_ONE_TO_ONE_EXT), ue = se;
          const be = ge;
          ge = null, this.setClear(be);
        }
      },
      getReversed: function() {
        return ue;
      },
      setTest: function(se) {
        se ? j(i.DEPTH_TEST) : Ee(i.DEPTH_TEST);
      },
      setMask: function(se) {
        te !== se && !F && (i.depthMask(se), te = se);
      },
      setFunc: function(se) {
        if (ue && (se = Tu[se]), de !== se) {
          switch (se) {
            case $s:
              i.depthFunc(i.NEVER);
              break;
            case Zs:
              i.depthFunc(i.ALWAYS);
              break;
            case Js:
              i.depthFunc(i.LESS);
              break;
            case Ii:
              i.depthFunc(i.LEQUAL);
              break;
            case Qs:
              i.depthFunc(i.EQUAL);
              break;
            case js:
              i.depthFunc(i.GEQUAL);
              break;
            case eo:
              i.depthFunc(i.GREATER);
              break;
            case to:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          de = se;
        }
      },
      setLocked: function(se) {
        F = se;
      },
      setClear: function(se) {
        ge !== se && (ge = se, ue && (se = 1 - se), i.clearDepth(se));
      },
      reset: function() {
        F = !1, te = null, de = null, ge = null, ue = !1;
      }
    };
  }
  function r() {
    let F = !1, ue = null, te = null, de = null, ge = null, se = null, we = null, be = null, pt = null;
    return {
      setTest: function(Q) {
        F || (Q ? j(i.STENCIL_TEST) : Ee(i.STENCIL_TEST));
      },
      setMask: function(Q) {
        ue !== Q && !F && (i.stencilMask(Q), ue = Q);
      },
      setFunc: function(Q, pe, Se) {
        (te !== Q || de !== pe || ge !== Se) && (i.stencilFunc(Q, pe, Se), te = Q, de = pe, ge = Se);
      },
      setOp: function(Q, pe, Se) {
        (se !== Q || we !== pe || be !== Se) && (i.stencilOp(Q, pe, Se), se = Q, we = pe, be = Se);
      },
      setLocked: function(Q) {
        F = Q;
      },
      setClear: function(Q) {
        pt !== Q && (i.clearStencil(Q), pt = Q);
      },
      reset: function() {
        F = !1, ue = null, te = null, de = null, ge = null, se = null, we = null, be = null, pt = null;
      }
    };
  }
  const s = new t(), o = new n(), a = new r(), c = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap();
  let d = {}, f = {}, u = {}, m = /* @__PURE__ */ new WeakMap(), _ = [], y = null, p = !1, g = null, C = null, w = null, S = null, M = null, E = null, R = null, v = new lt(0, 0, 0), A = 0, O = !1, U = null, D = null, q = null, Y = null, B = null;
  const W = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let H = !1, L = 0;
  const ne = i.getParameter(i.VERSION);
  ne.indexOf("WebGL") !== -1 ? (L = parseFloat(/^WebGL (\d)/.exec(ne)[1]), H = L >= 1) : ne.indexOf("OpenGL ES") !== -1 && (L = parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]), H = L >= 2);
  let ie = null, ae = {};
  const oe = i.getParameter(i.SCISSOR_BOX), ze = i.getParameter(i.VIEWPORT), Ne = new bt().fromArray(oe), Fe = new bt().fromArray(ze);
  function Z(F, ue, te, de) {
    const ge = new Uint8Array(4), se = i.createTexture();
    i.bindTexture(F, se), i.texParameteri(F, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(F, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let we = 0; we < te; we++)
      F === i.TEXTURE_3D || F === i.TEXTURE_2D_ARRAY ? i.texImage3D(ue, 0, i.RGBA, 1, 1, de, 0, i.RGBA, i.UNSIGNED_BYTE, ge) : i.texImage2D(ue + we, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, ge);
    return se;
  }
  const ce = {};
  ce[i.TEXTURE_2D] = Z(i.TEXTURE_2D, i.TEXTURE_2D, 1), ce[i.TEXTURE_CUBE_MAP] = Z(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), ce[i.TEXTURE_2D_ARRAY] = Z(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), ce[i.TEXTURE_3D] = Z(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), s.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), j(i.DEPTH_TEST), o.setFunc(Ii), it(!1), ft(fa), j(i.CULL_FACE), He(Un);
  function j(F) {
    d[F] !== !0 && (i.enable(F), d[F] = !0);
  }
  function Ee(F) {
    d[F] !== !1 && (i.disable(F), d[F] = !1);
  }
  function me(F, ue) {
    return u[F] !== ue ? (i.bindFramebuffer(F, ue), u[F] = ue, F === i.DRAW_FRAMEBUFFER && (u[i.FRAMEBUFFER] = ue), F === i.FRAMEBUFFER && (u[i.DRAW_FRAMEBUFFER] = ue), !0) : !1;
  }
  function P(F, ue) {
    let te = _, de = !1;
    if (F) {
      te = m.get(ue), te === void 0 && (te = [], m.set(ue, te));
      const ge = F.textures;
      if (te.length !== ge.length || te[0] !== i.COLOR_ATTACHMENT0) {
        for (let se = 0, we = ge.length; se < we; se++)
          te[se] = i.COLOR_ATTACHMENT0 + se;
        te.length = ge.length, de = !0;
      }
    } else
      te[0] !== i.BACK && (te[0] = i.BACK, de = !0);
    de && i.drawBuffers(te);
  }
  function tt(F) {
    return y !== F ? (i.useProgram(F), y = F, !0) : !1;
  }
  const Ge = {
    [ri]: i.FUNC_ADD,
    [Kc]: i.FUNC_SUBTRACT,
    [$c]: i.FUNC_REVERSE_SUBTRACT
  };
  Ge[Zc] = i.MIN, Ge[Jc] = i.MAX;
  const Ye = {
    [Qc]: i.ZERO,
    [jc]: i.ONE,
    [eu]: i.SRC_COLOR,
    [Ys]: i.SRC_ALPHA,
    [ou]: i.SRC_ALPHA_SATURATE,
    [ru]: i.DST_COLOR,
    [nu]: i.DST_ALPHA,
    [tu]: i.ONE_MINUS_SRC_COLOR,
    [Ks]: i.ONE_MINUS_SRC_ALPHA,
    [su]: i.ONE_MINUS_DST_COLOR,
    [iu]: i.ONE_MINUS_DST_ALPHA,
    [au]: i.CONSTANT_COLOR,
    [lu]: i.ONE_MINUS_CONSTANT_COLOR,
    [cu]: i.CONSTANT_ALPHA,
    [uu]: i.ONE_MINUS_CONSTANT_ALPHA
  };
  function He(F, ue, te, de, ge, se, we, be, pt, Q) {
    if (F === Un) {
      p === !0 && (Ee(i.BLEND), p = !1);
      return;
    }
    if (p === !1 && (j(i.BLEND), p = !0), F !== Yc) {
      if (F !== g || Q !== O) {
        if ((C !== ri || M !== ri) && (i.blendEquation(i.FUNC_ADD), C = ri, M = ri), Q)
          switch (F) {
            case li:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case Xs:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case da:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case ha:
              i.blendFuncSeparate(i.DST_COLOR, i.ONE_MINUS_SRC_ALPHA, i.ZERO, i.ONE);
              break;
            default:
              at("WebGLState: Invalid blending: ", F);
              break;
          }
        else
          switch (F) {
            case li:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case Xs:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE);
              break;
            case da:
              at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
              break;
            case ha:
              at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
              break;
            default:
              at("WebGLState: Invalid blending: ", F);
              break;
          }
        w = null, S = null, E = null, R = null, v.set(0, 0, 0), A = 0, g = F, O = Q;
      }
      return;
    }
    ge = ge || ue, se = se || te, we = we || de, (ue !== C || ge !== M) && (i.blendEquationSeparate(Ge[ue], Ge[ge]), C = ue, M = ge), (te !== w || de !== S || se !== E || we !== R) && (i.blendFuncSeparate(Ye[te], Ye[de], Ye[se], Ye[we]), w = te, S = de, E = se, R = we), (be.equals(v) === !1 || pt !== A) && (i.blendColor(be.r, be.g, be.b, pt), v.copy(be), A = pt), g = F, O = !1;
  }
  function qe(F, ue) {
    F.side === Ln ? Ee(i.CULL_FACE) : j(i.CULL_FACE);
    let te = F.side === qt;
    ue && (te = !te), it(te), F.blending === li && F.transparent === !1 ? He(Un) : He(F.blending, F.blendEquation, F.blendSrc, F.blendDst, F.blendEquationAlpha, F.blendSrcAlpha, F.blendDstAlpha, F.blendColor, F.blendAlpha, F.premultipliedAlpha), o.setFunc(F.depthFunc), o.setTest(F.depthTest), o.setMask(F.depthWrite), s.setMask(F.colorWrite);
    const de = F.stencilWrite;
    a.setTest(de), de && (a.setMask(F.stencilWriteMask), a.setFunc(F.stencilFunc, F.stencilRef, F.stencilFuncMask), a.setOp(F.stencilFail, F.stencilZFail, F.stencilZPass)), ct(F.polygonOffset, F.polygonOffsetFactor, F.polygonOffsetUnits), F.alphaToCoverage === !0 ? j(i.SAMPLE_ALPHA_TO_COVERAGE) : Ee(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function it(F) {
    U !== F && (F ? i.frontFace(i.CW) : i.frontFace(i.CCW), U = F);
  }
  function ft(F) {
    F !== Wc ? (j(i.CULL_FACE), F !== D && (F === fa ? i.cullFace(i.BACK) : F === qc ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : Ee(i.CULL_FACE), D = F;
  }
  function ht(F) {
    F !== q && (H && i.lineWidth(F), q = F);
  }
  function ct(F, ue, te) {
    F ? (j(i.POLYGON_OFFSET_FILL), (Y !== ue || B !== te) && (Y = ue, B = te, o.getReversed() && (ue = -ue), i.polygonOffset(ue, te))) : Ee(i.POLYGON_OFFSET_FILL);
  }
  function ut(F) {
    F ? j(i.SCISSOR_TEST) : Ee(i.SCISSOR_TEST);
  }
  function Qe(F) {
    F === void 0 && (F = i.TEXTURE0 + W - 1), ie !== F && (i.activeTexture(F), ie = F);
  }
  function I(F, ue, te) {
    te === void 0 && (ie === null ? te = i.TEXTURE0 + W - 1 : te = ie);
    let de = ae[te];
    de === void 0 && (de = { type: void 0, texture: void 0 }, ae[te] = de), (de.type !== F || de.texture !== ue) && (ie !== te && (i.activeTexture(te), ie = te), i.bindTexture(F, ue || ce[F]), de.type = F, de.texture = ue);
  }
  function dt() {
    const F = ae[ie];
    F !== void 0 && F.type !== void 0 && (i.bindTexture(F.type, null), F.type = void 0, F.texture = void 0);
  }
  function Ze() {
    try {
      i.compressedTexImage2D(...arguments);
    } catch (F) {
      at("WebGLState:", F);
    }
  }
  function b() {
    try {
      i.compressedTexImage3D(...arguments);
    } catch (F) {
      at("WebGLState:", F);
    }
  }
  function h() {
    try {
      i.texSubImage2D(...arguments);
    } catch (F) {
      at("WebGLState:", F);
    }
  }
  function T() {
    try {
      i.texSubImage3D(...arguments);
    } catch (F) {
      at("WebGLState:", F);
    }
  }
  function N() {
    try {
      i.compressedTexSubImage2D(...arguments);
    } catch (F) {
      at("WebGLState:", F);
    }
  }
  function V() {
    try {
      i.compressedTexSubImage3D(...arguments);
    } catch (F) {
      at("WebGLState:", F);
    }
  }
  function ee() {
    try {
      i.texStorage2D(...arguments);
    } catch (F) {
      at("WebGLState:", F);
    }
  }
  function re() {
    try {
      i.texStorage3D(...arguments);
    } catch (F) {
      at("WebGLState:", F);
    }
  }
  function k() {
    try {
      i.texImage2D(...arguments);
    } catch (F) {
      at("WebGLState:", F);
    }
  }
  function J() {
    try {
      i.texImage3D(...arguments);
    } catch (F) {
      at("WebGLState:", F);
    }
  }
  function le(F) {
    return f[F] !== void 0 ? f[F] : i.getParameter(F);
  }
  function ve(F, ue) {
    f[F] !== ue && (i.pixelStorei(F, ue), f[F] = ue);
  }
  function fe(F) {
    Ne.equals(F) === !1 && (i.scissor(F.x, F.y, F.z, F.w), Ne.copy(F));
  }
  function he(F) {
    Fe.equals(F) === !1 && (i.viewport(F.x, F.y, F.z, F.w), Fe.copy(F));
  }
  function xe(F, ue) {
    let te = l.get(ue);
    te === void 0 && (te = /* @__PURE__ */ new WeakMap(), l.set(ue, te));
    let de = te.get(F);
    de === void 0 && (de = i.getUniformBlockIndex(ue, F.name), te.set(F, de));
  }
  function Ce(F, ue) {
    const de = l.get(ue).get(F);
    c.get(ue) !== de && (i.uniformBlockBinding(ue, de, F.__bindingPointIndex), c.set(ue, de));
  }
  function Oe() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), o.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), i.pixelStorei(i.PACK_ALIGNMENT, 4), i.pixelStorei(i.UNPACK_ALIGNMENT, 4), i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, !1), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, i.BROWSER_DEFAULT_WEBGL), i.pixelStorei(i.PACK_ROW_LENGTH, 0), i.pixelStorei(i.PACK_SKIP_PIXELS, 0), i.pixelStorei(i.PACK_SKIP_ROWS, 0), i.pixelStorei(i.UNPACK_ROW_LENGTH, 0), i.pixelStorei(i.UNPACK_IMAGE_HEIGHT, 0), i.pixelStorei(i.UNPACK_SKIP_PIXELS, 0), i.pixelStorei(i.UNPACK_SKIP_ROWS, 0), i.pixelStorei(i.UNPACK_SKIP_IMAGES, 0), d = {}, f = {}, ie = null, ae = {}, u = {}, m = /* @__PURE__ */ new WeakMap(), _ = [], y = null, p = !1, g = null, C = null, w = null, S = null, M = null, E = null, R = null, v = new lt(0, 0, 0), A = 0, O = !1, U = null, D = null, q = null, Y = null, B = null, Ne.set(0, 0, i.canvas.width, i.canvas.height), Fe.set(0, 0, i.canvas.width, i.canvas.height), s.reset(), o.reset(), a.reset();
  }
  return {
    buffers: {
      color: s,
      depth: o,
      stencil: a
    },
    enable: j,
    disable: Ee,
    bindFramebuffer: me,
    drawBuffers: P,
    useProgram: tt,
    setBlending: He,
    setMaterial: qe,
    setFlipSided: it,
    setCullFace: ft,
    setLineWidth: ht,
    setPolygonOffset: ct,
    setScissorTest: ut,
    activeTexture: Qe,
    bindTexture: I,
    unbindTexture: dt,
    compressedTexImage2D: Ze,
    compressedTexImage3D: b,
    texImage2D: k,
    texImage3D: J,
    pixelStorei: ve,
    getParameter: le,
    updateUBOMapping: xe,
    uniformBlockBinding: Ce,
    texStorage2D: ee,
    texStorage3D: re,
    texSubImage2D: h,
    texSubImage3D: T,
    compressedTexSubImage2D: N,
    compressedTexSubImage3D: V,
    scissor: fe,
    viewport: he,
    reset: Oe
  };
}
function a0(i, e, t, n, r, s, o) {
  const a = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), l = new Ue(), d = /* @__PURE__ */ new WeakMap(), f = /* @__PURE__ */ new Set();
  let u;
  const m = /* @__PURE__ */ new WeakMap();
  let _ = !1;
  try {
    _ = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function y(b, h) {
    return _ ? new OffscreenCanvas(b, h) : Xr("canvas");
  }
  function p(b, h, T) {
    let N = 1;
    const V = Ze(b);
    if ((V.width > T || V.height > T) && (N = T / Math.max(V.width, V.height)), N < 1)
      if (typeof HTMLImageElement < "u" && b instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && b instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && b instanceof ImageBitmap || typeof VideoFrame < "u" && b instanceof VideoFrame) {
        const ee = Math.floor(N * V.width), re = Math.floor(N * V.height);
        u === void 0 && (u = y(ee, re));
        const k = h ? y(ee, re) : u;
        return k.width = ee, k.height = re, k.getContext("2d").drawImage(b, 0, 0, ee, re), Ve("WebGLRenderer: Texture has been resized from (" + V.width + "x" + V.height + ") to (" + ee + "x" + re + ")."), k;
      } else
        return "data" in b && Ve("WebGLRenderer: Image in DataTexture is too big (" + V.width + "x" + V.height + ")."), b;
    return b;
  }
  function g(b) {
    return b.generateMipmaps;
  }
  function C(b) {
    i.generateMipmap(b);
  }
  function w(b) {
    return b.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : b.isWebGL3DRenderTarget ? i.TEXTURE_3D : b.isWebGLArrayRenderTarget || b.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
  }
  function S(b, h, T, N, V, ee = !1) {
    if (b !== null) {
      if (i[b] !== void 0) return i[b];
      Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + b + "'");
    }
    let re;
    N && (re = e.get("EXT_texture_norm16"), re || Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
    let k = h;
    if (h === i.RED && (T === i.FLOAT && (k = i.R32F), T === i.HALF_FLOAT && (k = i.R16F), T === i.UNSIGNED_BYTE && (k = i.R8), T === i.UNSIGNED_SHORT && re && (k = re.R16_EXT), T === i.SHORT && re && (k = re.R16_SNORM_EXT)), h === i.RED_INTEGER && (T === i.UNSIGNED_BYTE && (k = i.R8UI), T === i.UNSIGNED_SHORT && (k = i.R16UI), T === i.UNSIGNED_INT && (k = i.R32UI), T === i.BYTE && (k = i.R8I), T === i.SHORT && (k = i.R16I), T === i.INT && (k = i.R32I)), h === i.RG && (T === i.FLOAT && (k = i.RG32F), T === i.HALF_FLOAT && (k = i.RG16F), T === i.UNSIGNED_BYTE && (k = i.RG8), T === i.UNSIGNED_SHORT && re && (k = re.RG16_EXT), T === i.SHORT && re && (k = re.RG16_SNORM_EXT)), h === i.RG_INTEGER && (T === i.UNSIGNED_BYTE && (k = i.RG8UI), T === i.UNSIGNED_SHORT && (k = i.RG16UI), T === i.UNSIGNED_INT && (k = i.RG32UI), T === i.BYTE && (k = i.RG8I), T === i.SHORT && (k = i.RG16I), T === i.INT && (k = i.RG32I)), h === i.RGB_INTEGER && (T === i.UNSIGNED_BYTE && (k = i.RGB8UI), T === i.UNSIGNED_SHORT && (k = i.RGB16UI), T === i.UNSIGNED_INT && (k = i.RGB32UI), T === i.BYTE && (k = i.RGB8I), T === i.SHORT && (k = i.RGB16I), T === i.INT && (k = i.RGB32I)), h === i.RGBA_INTEGER && (T === i.UNSIGNED_BYTE && (k = i.RGBA8UI), T === i.UNSIGNED_SHORT && (k = i.RGBA16UI), T === i.UNSIGNED_INT && (k = i.RGBA32UI), T === i.BYTE && (k = i.RGBA8I), T === i.SHORT && (k = i.RGBA16I), T === i.INT && (k = i.RGBA32I)), h === i.RGB && (T === i.UNSIGNED_SHORT && re && (k = re.RGB16_EXT), T === i.SHORT && re && (k = re.RGB16_SNORM_EXT), T === i.UNSIGNED_INT_5_9_9_9_REV && (k = i.RGB9_E5), T === i.UNSIGNED_INT_10F_11F_11F_REV && (k = i.R11F_G11F_B10F)), h === i.RGBA) {
      const J = ee ? Wr : st.getTransfer(V);
      T === i.FLOAT && (k = i.RGBA32F), T === i.HALF_FLOAT && (k = i.RGBA16F), T === i.UNSIGNED_BYTE && (k = J === mt ? i.SRGB8_ALPHA8 : i.RGBA8), T === i.UNSIGNED_SHORT && re && (k = re.RGBA16_EXT), T === i.SHORT && re && (k = re.RGBA16_SNORM_EXT), T === i.UNSIGNED_SHORT_4_4_4_4 && (k = i.RGBA4), T === i.UNSIGNED_SHORT_5_5_5_1 && (k = i.RGB5_A1);
    }
    return (k === i.R16F || k === i.R32F || k === i.RG16F || k === i.RG32F || k === i.RGBA16F || k === i.RGBA32F) && e.get("EXT_color_buffer_float"), k;
  }
  function M(b, h) {
    let T;
    return b ? h === null || h === En || h === ji ? T = i.DEPTH24_STENCIL8 : h === _n ? T = i.DEPTH32F_STENCIL8 : h === Qi && (T = i.DEPTH24_STENCIL8, Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : h === null || h === En || h === ji ? T = i.DEPTH_COMPONENT24 : h === _n ? T = i.DEPTH_COMPONENT32F : h === Qi && (T = i.DEPTH_COMPONENT16), T;
  }
  function E(b, h) {
    return g(b) === !0 || b.isFramebufferTexture && b.minFilter !== Ut && b.minFilter !== Gt ? Math.log2(Math.max(h.width, h.height)) + 1 : b.mipmaps !== void 0 && b.mipmaps.length > 0 ? b.mipmaps.length : b.isCompressedTexture && Array.isArray(b.image) ? h.mipmaps.length : 1;
  }
  function R(b) {
    const h = b.target;
    h.removeEventListener("dispose", R), A(h), h.isVideoTexture && d.delete(h), h.isHTMLTexture && f.delete(h);
  }
  function v(b) {
    const h = b.target;
    h.removeEventListener("dispose", v), U(h);
  }
  function A(b) {
    const h = n.get(b);
    if (h.__webglInit === void 0) return;
    const T = b.source, N = m.get(T);
    if (N) {
      const V = N[h.__cacheKey];
      V.usedTimes--, V.usedTimes === 0 && O(b), Object.keys(N).length === 0 && m.delete(T);
    }
    n.remove(b);
  }
  function O(b) {
    const h = n.get(b);
    i.deleteTexture(h.__webglTexture);
    const T = b.source, N = m.get(T);
    delete N[h.__cacheKey], o.memory.textures--;
  }
  function U(b) {
    const h = n.get(b);
    if (b.depthTexture && (b.depthTexture.dispose(), n.remove(b.depthTexture)), b.isWebGLCubeRenderTarget)
      for (let N = 0; N < 6; N++) {
        if (Array.isArray(h.__webglFramebuffer[N]))
          for (let V = 0; V < h.__webglFramebuffer[N].length; V++) i.deleteFramebuffer(h.__webglFramebuffer[N][V]);
        else
          i.deleteFramebuffer(h.__webglFramebuffer[N]);
        h.__webglDepthbuffer && i.deleteRenderbuffer(h.__webglDepthbuffer[N]);
      }
    else {
      if (Array.isArray(h.__webglFramebuffer))
        for (let N = 0; N < h.__webglFramebuffer.length; N++) i.deleteFramebuffer(h.__webglFramebuffer[N]);
      else
        i.deleteFramebuffer(h.__webglFramebuffer);
      if (h.__webglDepthbuffer && i.deleteRenderbuffer(h.__webglDepthbuffer), h.__webglMultisampledFramebuffer && i.deleteFramebuffer(h.__webglMultisampledFramebuffer), h.__webglColorRenderbuffer)
        for (let N = 0; N < h.__webglColorRenderbuffer.length; N++)
          h.__webglColorRenderbuffer[N] && i.deleteRenderbuffer(h.__webglColorRenderbuffer[N]);
      h.__webglDepthRenderbuffer && i.deleteRenderbuffer(h.__webglDepthRenderbuffer);
    }
    const T = b.textures;
    for (let N = 0, V = T.length; N < V; N++) {
      const ee = n.get(T[N]);
      ee.__webglTexture && (i.deleteTexture(ee.__webglTexture), o.memory.textures--), n.remove(T[N]);
    }
    n.remove(b);
  }
  let D = 0;
  function q() {
    D = 0;
  }
  function Y() {
    return D;
  }
  function B(b) {
    D = b;
  }
  function W() {
    const b = D;
    return b >= r.maxTextures && Ve("WebGLTextures: Trying to use " + b + " texture units while this GPU supports only " + r.maxTextures), D += 1, b;
  }
  function H(b) {
    const h = [];
    return h.push(b.wrapS), h.push(b.wrapT), h.push(b.wrapR || 0), h.push(b.magFilter), h.push(b.minFilter), h.push(b.anisotropy), h.push(b.internalFormat), h.push(b.format), h.push(b.type), h.push(b.generateMipmaps), h.push(b.premultiplyAlpha), h.push(b.flipY), h.push(b.unpackAlignment), h.push(b.colorSpace), h.join();
  }
  function L(b, h) {
    const T = n.get(b);
    if (b.isVideoTexture && I(b), b.isRenderTargetTexture === !1 && b.isExternalTexture !== !0 && b.version > 0 && T.__version !== b.version) {
      const N = b.image;
      if (N === null)
        Ve("WebGLRenderer: Texture marked for update but no image data found.");
      else if (N.complete === !1)
        Ve("WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        Ee(T, b, h);
        return;
      }
    } else b.isExternalTexture && (T.__webglTexture = b.sourceTexture ? b.sourceTexture : null);
    t.bindTexture(i.TEXTURE_2D, T.__webglTexture, i.TEXTURE0 + h);
  }
  function ne(b, h) {
    const T = n.get(b);
    if (b.isRenderTargetTexture === !1 && b.version > 0 && T.__version !== b.version) {
      Ee(T, b, h);
      return;
    } else b.isExternalTexture && (T.__webglTexture = b.sourceTexture ? b.sourceTexture : null);
    t.bindTexture(i.TEXTURE_2D_ARRAY, T.__webglTexture, i.TEXTURE0 + h);
  }
  function ie(b, h) {
    const T = n.get(b);
    if (b.isRenderTargetTexture === !1 && b.version > 0 && T.__version !== b.version) {
      Ee(T, b, h);
      return;
    }
    t.bindTexture(i.TEXTURE_3D, T.__webglTexture, i.TEXTURE0 + h);
  }
  function ae(b, h) {
    const T = n.get(b);
    if (b.isCubeDepthTexture !== !0 && b.version > 0 && T.__version !== b.version) {
      me(T, b, h);
      return;
    }
    t.bindTexture(i.TEXTURE_CUBE_MAP, T.__webglTexture, i.TEXTURE0 + h);
  }
  const oe = {
    [no]: i.REPEAT,
    [Dn]: i.CLAMP_TO_EDGE,
    [io]: i.MIRRORED_REPEAT
  }, ze = {
    [Ut]: i.NEAREST,
    [hu]: i.NEAREST_MIPMAP_NEAREST,
    [sr]: i.NEAREST_MIPMAP_LINEAR,
    [Gt]: i.LINEAR,
    [is]: i.LINEAR_MIPMAP_NEAREST,
    [oi]: i.LINEAR_MIPMAP_LINEAR
  }, Ne = {
    [gu]: i.NEVER,
    [Mu]: i.ALWAYS,
    [vu]: i.LESS,
    [Jo]: i.LEQUAL,
    [_u]: i.EQUAL,
    [Qo]: i.GEQUAL,
    [xu]: i.GREATER,
    [Su]: i.NOTEQUAL
  };
  function Fe(b, h) {
    if (h.type === _n && e.has("OES_texture_float_linear") === !1 && (h.magFilter === Gt || h.magFilter === is || h.magFilter === sr || h.magFilter === oi || h.minFilter === Gt || h.minFilter === is || h.minFilter === sr || h.minFilter === oi) && Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(b, i.TEXTURE_WRAP_S, oe[h.wrapS]), i.texParameteri(b, i.TEXTURE_WRAP_T, oe[h.wrapT]), (b === i.TEXTURE_3D || b === i.TEXTURE_2D_ARRAY) && i.texParameteri(b, i.TEXTURE_WRAP_R, oe[h.wrapR]), i.texParameteri(b, i.TEXTURE_MAG_FILTER, ze[h.magFilter]), i.texParameteri(b, i.TEXTURE_MIN_FILTER, ze[h.minFilter]), h.compareFunction && (i.texParameteri(b, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(b, i.TEXTURE_COMPARE_FUNC, Ne[h.compareFunction])), e.has("EXT_texture_filter_anisotropic") === !0) {
      if (h.magFilter === Ut || h.minFilter !== sr && h.minFilter !== oi || h.type === _n && e.has("OES_texture_float_linear") === !1) return;
      if (h.anisotropy > 1 || n.get(h).__currentAnisotropy) {
        const T = e.get("EXT_texture_filter_anisotropic");
        i.texParameterf(b, T.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(h.anisotropy, r.getMaxAnisotropy())), n.get(h).__currentAnisotropy = h.anisotropy;
      }
    }
  }
  function Z(b, h) {
    let T = !1;
    b.__webglInit === void 0 && (b.__webglInit = !0, h.addEventListener("dispose", R));
    const N = h.source;
    let V = m.get(N);
    V === void 0 && (V = {}, m.set(N, V));
    const ee = H(h);
    if (ee !== b.__cacheKey) {
      V[ee] === void 0 && (V[ee] = {
        texture: i.createTexture(),
        usedTimes: 0
      }, o.memory.textures++, T = !0), V[ee].usedTimes++;
      const re = V[b.__cacheKey];
      re !== void 0 && (V[b.__cacheKey].usedTimes--, re.usedTimes === 0 && O(h)), b.__cacheKey = ee, b.__webglTexture = V[ee].texture;
    }
    return T;
  }
  function ce(b, h, T) {
    return Math.floor(Math.floor(b / T) / h);
  }
  function j(b, h, T, N) {
    const ee = b.updateRanges;
    if (ee.length === 0)
      t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, h.width, h.height, T, N, h.data);
    else {
      ee.sort((ve, fe) => ve.start - fe.start);
      let re = 0;
      for (let ve = 1; ve < ee.length; ve++) {
        const fe = ee[re], he = ee[ve], xe = fe.start + fe.count, Ce = ce(he.start, h.width, 4), Oe = ce(fe.start, h.width, 4);
        he.start <= xe + 1 && Ce === Oe && ce(he.start + he.count - 1, h.width, 4) === Ce ? fe.count = Math.max(
          fe.count,
          he.start + he.count - fe.start
        ) : (++re, ee[re] = he);
      }
      ee.length = re + 1;
      const k = t.getParameter(i.UNPACK_ROW_LENGTH), J = t.getParameter(i.UNPACK_SKIP_PIXELS), le = t.getParameter(i.UNPACK_SKIP_ROWS);
      t.pixelStorei(i.UNPACK_ROW_LENGTH, h.width);
      for (let ve = 0, fe = ee.length; ve < fe; ve++) {
        const he = ee[ve], xe = Math.floor(he.start / 4), Ce = Math.ceil(he.count / 4), Oe = xe % h.width, F = Math.floor(xe / h.width), ue = Ce, te = 1;
        t.pixelStorei(i.UNPACK_SKIP_PIXELS, Oe), t.pixelStorei(i.UNPACK_SKIP_ROWS, F), t.texSubImage2D(i.TEXTURE_2D, 0, Oe, F, ue, te, T, N, h.data);
      }
      b.clearUpdateRanges(), t.pixelStorei(i.UNPACK_ROW_LENGTH, k), t.pixelStorei(i.UNPACK_SKIP_PIXELS, J), t.pixelStorei(i.UNPACK_SKIP_ROWS, le);
    }
  }
  function Ee(b, h, T) {
    let N = i.TEXTURE_2D;
    (h.isDataArrayTexture || h.isCompressedArrayTexture) && (N = i.TEXTURE_2D_ARRAY), h.isData3DTexture && (N = i.TEXTURE_3D);
    const V = Z(b, h), ee = h.source;
    t.bindTexture(N, b.__webglTexture, i.TEXTURE0 + T);
    const re = n.get(ee);
    if (ee.version !== re.__version || V === !0) {
      if (t.activeTexture(i.TEXTURE0 + T), (typeof ImageBitmap < "u" && h.image instanceof ImageBitmap) === !1) {
        const te = st.getPrimaries(st.workingColorSpace), de = h.colorSpace === Zn ? null : st.getPrimaries(h.colorSpace), ge = h.colorSpace === Zn || te === de ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
        t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, h.flipY), t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, h.premultiplyAlpha), t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, ge);
      }
      t.pixelStorei(i.UNPACK_ALIGNMENT, h.unpackAlignment);
      let J = p(h.image, !1, r.maxTextureSize);
      J = dt(h, J);
      const le = s.convert(h.format, h.colorSpace), ve = s.convert(h.type);
      let fe = S(h.internalFormat, le, ve, h.normalized, h.colorSpace, h.isVideoTexture);
      Fe(N, h);
      let he;
      const xe = h.mipmaps, Ce = h.isVideoTexture !== !0, Oe = re.__version === void 0 || V === !0, F = ee.dataReady, ue = E(h, J);
      if (h.isDepthTexture)
        fe = M(h.format === ai, h.type), Oe && (Ce ? t.texStorage2D(i.TEXTURE_2D, 1, fe, J.width, J.height) : t.texImage2D(i.TEXTURE_2D, 0, fe, J.width, J.height, 0, le, ve, null));
      else if (h.isDataTexture)
        if (xe.length > 0) {
          Ce && Oe && t.texStorage2D(i.TEXTURE_2D, ue, fe, xe[0].width, xe[0].height);
          for (let te = 0, de = xe.length; te < de; te++)
            he = xe[te], Ce ? F && t.texSubImage2D(i.TEXTURE_2D, te, 0, 0, he.width, he.height, le, ve, he.data) : t.texImage2D(i.TEXTURE_2D, te, fe, he.width, he.height, 0, le, ve, he.data);
          h.generateMipmaps = !1;
        } else
          Ce ? (Oe && t.texStorage2D(i.TEXTURE_2D, ue, fe, J.width, J.height), F && j(h, J, le, ve)) : t.texImage2D(i.TEXTURE_2D, 0, fe, J.width, J.height, 0, le, ve, J.data);
      else if (h.isCompressedTexture)
        if (h.isCompressedArrayTexture) {
          Ce && Oe && t.texStorage3D(i.TEXTURE_2D_ARRAY, ue, fe, xe[0].width, xe[0].height, J.depth);
          for (let te = 0, de = xe.length; te < de; te++)
            if (he = xe[te], h.format !== fn)
              if (le !== null)
                if (Ce) {
                  if (F)
                    if (h.layerUpdates.size > 0) {
                      const ge = Va(he.width, he.height, h.format, h.type);
                      for (const se of h.layerUpdates) {
                        const we = he.data.subarray(
                          se * ge / he.data.BYTES_PER_ELEMENT,
                          (se + 1) * ge / he.data.BYTES_PER_ELEMENT
                        );
                        t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, te, 0, 0, se, he.width, he.height, 1, le, we);
                      }
                      h.clearLayerUpdates();
                    } else
                      t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, te, 0, 0, 0, he.width, he.height, J.depth, le, he.data);
                } else
                  t.compressedTexImage3D(i.TEXTURE_2D_ARRAY, te, fe, he.width, he.height, J.depth, 0, he.data, 0, 0);
              else
                Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              Ce ? F && t.texSubImage3D(i.TEXTURE_2D_ARRAY, te, 0, 0, 0, he.width, he.height, J.depth, le, ve, he.data) : t.texImage3D(i.TEXTURE_2D_ARRAY, te, fe, he.width, he.height, J.depth, 0, le, ve, he.data);
        } else {
          Ce && Oe && t.texStorage2D(i.TEXTURE_2D, ue, fe, xe[0].width, xe[0].height);
          for (let te = 0, de = xe.length; te < de; te++)
            he = xe[te], h.format !== fn ? le !== null ? Ce ? F && t.compressedTexSubImage2D(i.TEXTURE_2D, te, 0, 0, he.width, he.height, le, he.data) : t.compressedTexImage2D(i.TEXTURE_2D, te, fe, he.width, he.height, 0, he.data) : Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : Ce ? F && t.texSubImage2D(i.TEXTURE_2D, te, 0, 0, he.width, he.height, le, ve, he.data) : t.texImage2D(i.TEXTURE_2D, te, fe, he.width, he.height, 0, le, ve, he.data);
        }
      else if (h.isDataArrayTexture)
        if (Ce) {
          if (Oe && t.texStorage3D(i.TEXTURE_2D_ARRAY, ue, fe, J.width, J.height, J.depth), F)
            if (h.layerUpdates.size > 0) {
              const te = Va(J.width, J.height, h.format, h.type);
              for (const de of h.layerUpdates) {
                const ge = J.data.subarray(
                  de * te / J.data.BYTES_PER_ELEMENT,
                  (de + 1) * te / J.data.BYTES_PER_ELEMENT
                );
                t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, de, J.width, J.height, 1, le, ve, ge);
              }
              h.clearLayerUpdates();
            } else
              t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, J.width, J.height, J.depth, le, ve, J.data);
        } else
          t.texImage3D(i.TEXTURE_2D_ARRAY, 0, fe, J.width, J.height, J.depth, 0, le, ve, J.data);
      else if (h.isData3DTexture)
        Ce ? (Oe && t.texStorage3D(i.TEXTURE_3D, ue, fe, J.width, J.height, J.depth), F && t.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, J.width, J.height, J.depth, le, ve, J.data)) : t.texImage3D(i.TEXTURE_3D, 0, fe, J.width, J.height, J.depth, 0, le, ve, J.data);
      else if (h.isFramebufferTexture) {
        if (Oe)
          if (Ce)
            t.texStorage2D(i.TEXTURE_2D, ue, fe, J.width, J.height);
          else {
            let te = J.width, de = J.height;
            for (let ge = 0; ge < ue; ge++)
              t.texImage2D(i.TEXTURE_2D, ge, fe, te, de, 0, le, ve, null), te >>= 1, de >>= 1;
          }
      } else if (h.isHTMLTexture) {
        if ("texElementImage2D" in i) {
          const te = i.canvas;
          if (te.hasAttribute("layoutsubtree") || te.setAttribute("layoutsubtree", "true"), J.parentNode !== te) {
            te.appendChild(J), f.add(h), te.onpaint = (de) => {
              const ge = de.changedElements;
              for (const se of f)
                ge.includes(se.image) && (se.needsUpdate = !0);
            }, te.requestPaint();
            return;
          }
          if (i.texElementImage2D.length === 3)
            i.texElementImage2D(i.TEXTURE_2D, i.RGBA8, J);
          else {
            const ge = i.RGBA, se = i.RGBA, we = i.UNSIGNED_BYTE;
            i.texElementImage2D(i.TEXTURE_2D, 0, ge, se, we, J);
          }
          i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE);
        }
      } else if (xe.length > 0) {
        if (Ce && Oe) {
          const te = Ze(xe[0]);
          t.texStorage2D(i.TEXTURE_2D, ue, fe, te.width, te.height);
        }
        for (let te = 0, de = xe.length; te < de; te++)
          he = xe[te], Ce ? F && t.texSubImage2D(i.TEXTURE_2D, te, 0, 0, le, ve, he) : t.texImage2D(i.TEXTURE_2D, te, fe, le, ve, he);
        h.generateMipmaps = !1;
      } else if (Ce) {
        if (Oe) {
          const te = Ze(J);
          t.texStorage2D(i.TEXTURE_2D, ue, fe, te.width, te.height);
        }
        F && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, le, ve, J);
      } else
        t.texImage2D(i.TEXTURE_2D, 0, fe, le, ve, J);
      g(h) && C(N), re.__version = ee.version, h.onUpdate && h.onUpdate(h);
    }
    b.__version = h.version;
  }
  function me(b, h, T) {
    if (h.image.length !== 6) return;
    const N = Z(b, h), V = h.source;
    t.bindTexture(i.TEXTURE_CUBE_MAP, b.__webglTexture, i.TEXTURE0 + T);
    const ee = n.get(V);
    if (V.version !== ee.__version || N === !0) {
      t.activeTexture(i.TEXTURE0 + T);
      const re = st.getPrimaries(st.workingColorSpace), k = h.colorSpace === Zn ? null : st.getPrimaries(h.colorSpace), J = h.colorSpace === Zn || re === k ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, h.flipY), t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, h.premultiplyAlpha), t.pixelStorei(i.UNPACK_ALIGNMENT, h.unpackAlignment), t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, J);
      const le = h.isCompressedTexture || h.image[0].isCompressedTexture, ve = h.image[0] && h.image[0].isDataTexture, fe = [];
      for (let se = 0; se < 6; se++)
        !le && !ve ? fe[se] = p(h.image[se], !0, r.maxCubemapSize) : fe[se] = ve ? h.image[se].image : h.image[se], fe[se] = dt(h, fe[se]);
      const he = fe[0], xe = s.convert(h.format, h.colorSpace), Ce = s.convert(h.type), Oe = S(h.internalFormat, xe, Ce, h.normalized, h.colorSpace), F = h.isVideoTexture !== !0, ue = ee.__version === void 0 || N === !0, te = V.dataReady;
      let de = E(h, he);
      Fe(i.TEXTURE_CUBE_MAP, h);
      let ge;
      if (le) {
        F && ue && t.texStorage2D(i.TEXTURE_CUBE_MAP, de, Oe, he.width, he.height);
        for (let se = 0; se < 6; se++) {
          ge = fe[se].mipmaps;
          for (let we = 0; we < ge.length; we++) {
            const be = ge[we];
            h.format !== fn ? xe !== null ? F ? te && t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + se, we, 0, 0, be.width, be.height, xe, be.data) : t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + se, we, Oe, be.width, be.height, 0, be.data) : Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : F ? te && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + se, we, 0, 0, be.width, be.height, xe, Ce, be.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + se, we, Oe, be.width, be.height, 0, xe, Ce, be.data);
          }
        }
      } else {
        if (ge = h.mipmaps, F && ue) {
          ge.length > 0 && de++;
          const se = Ze(fe[0]);
          t.texStorage2D(i.TEXTURE_CUBE_MAP, de, Oe, se.width, se.height);
        }
        for (let se = 0; se < 6; se++)
          if (ve) {
            F ? te && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + se, 0, 0, 0, fe[se].width, fe[se].height, xe, Ce, fe[se].data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + se, 0, Oe, fe[se].width, fe[se].height, 0, xe, Ce, fe[se].data);
            for (let we = 0; we < ge.length; we++) {
              const pt = ge[we].image[se].image;
              F ? te && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + se, we + 1, 0, 0, pt.width, pt.height, xe, Ce, pt.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + se, we + 1, Oe, pt.width, pt.height, 0, xe, Ce, pt.data);
            }
          } else {
            F ? te && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + se, 0, 0, 0, xe, Ce, fe[se]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + se, 0, Oe, xe, Ce, fe[se]);
            for (let we = 0; we < ge.length; we++) {
              const be = ge[we];
              F ? te && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + se, we + 1, 0, 0, xe, Ce, be.image[se]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + se, we + 1, Oe, xe, Ce, be.image[se]);
            }
          }
      }
      g(h) && C(i.TEXTURE_CUBE_MAP), ee.__version = V.version, h.onUpdate && h.onUpdate(h);
    }
    b.__version = h.version;
  }
  function P(b, h, T, N, V, ee) {
    const re = s.convert(T.format, T.colorSpace), k = s.convert(T.type), J = S(T.internalFormat, re, k, T.normalized, T.colorSpace), le = n.get(h), ve = n.get(T);
    if (ve.__renderTarget = h, !le.__hasExternalTextures) {
      const fe = Math.max(1, h.width >> ee), he = Math.max(1, h.height >> ee);
      V === i.TEXTURE_3D || V === i.TEXTURE_2D_ARRAY ? t.texImage3D(V, ee, J, fe, he, h.depth, 0, re, k, null) : t.texImage2D(V, ee, J, fe, he, 0, re, k, null);
    }
    t.bindFramebuffer(i.FRAMEBUFFER, b), Qe(h) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, N, V, ve.__webglTexture, 0, ut(h)) : (V === i.TEXTURE_2D || V >= i.TEXTURE_CUBE_MAP_POSITIVE_X && V <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, N, V, ve.__webglTexture, ee), t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function tt(b, h, T) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, b), h.depthBuffer) {
      const N = h.depthTexture, V = N && N.isDepthTexture ? N.type : null, ee = M(h.stencilBuffer, V), re = h.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
      Qe(h) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ut(h), ee, h.width, h.height) : T ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ut(h), ee, h.width, h.height) : i.renderbufferStorage(i.RENDERBUFFER, ee, h.width, h.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, re, i.RENDERBUFFER, b);
    } else {
      const N = h.textures;
      for (let V = 0; V < N.length; V++) {
        const ee = N[V], re = s.convert(ee.format, ee.colorSpace), k = s.convert(ee.type), J = S(ee.internalFormat, re, k, ee.normalized, ee.colorSpace);
        Qe(h) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ut(h), J, h.width, h.height) : T ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ut(h), J, h.width, h.height) : i.renderbufferStorage(i.RENDERBUFFER, J, h.width, h.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function Ge(b, h, T) {
    const N = h.isWebGLCubeRenderTarget === !0;
    if (t.bindFramebuffer(i.FRAMEBUFFER, b), !(h.depthTexture && h.depthTexture.isDepthTexture))
      throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
    const V = n.get(h.depthTexture);
    if (V.__renderTarget = h, (!V.__webglTexture || h.depthTexture.image.width !== h.width || h.depthTexture.image.height !== h.height) && (h.depthTexture.image.width = h.width, h.depthTexture.image.height = h.height, h.depthTexture.needsUpdate = !0), N) {
      if (V.__webglInit === void 0 && (V.__webglInit = !0, h.depthTexture.addEventListener("dispose", R)), V.__webglTexture === void 0) {
        V.__webglTexture = i.createTexture(), t.bindTexture(i.TEXTURE_CUBE_MAP, V.__webglTexture), Fe(i.TEXTURE_CUBE_MAP, h.depthTexture);
        const le = s.convert(h.depthTexture.format), ve = s.convert(h.depthTexture.type);
        let fe;
        h.depthTexture.format === Bn ? fe = i.DEPTH_COMPONENT24 : h.depthTexture.format === ai && (fe = i.DEPTH24_STENCIL8);
        for (let he = 0; he < 6; he++)
          i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + he, 0, fe, h.width, h.height, 0, le, ve, null);
      }
    } else
      L(h.depthTexture, 0);
    const ee = V.__webglTexture, re = ut(h), k = N ? i.TEXTURE_CUBE_MAP_POSITIVE_X + T : i.TEXTURE_2D, J = h.depthTexture.format === ai ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
    if (h.depthTexture.format === Bn)
      Qe(h) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, J, k, ee, 0, re) : i.framebufferTexture2D(i.FRAMEBUFFER, J, k, ee, 0);
    else if (h.depthTexture.format === ai)
      Qe(h) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, J, k, ee, 0, re) : i.framebufferTexture2D(i.FRAMEBUFFER, J, k, ee, 0);
    else
      throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
  }
  function Ye(b) {
    const h = n.get(b), T = b.isWebGLCubeRenderTarget === !0;
    if (h.__boundDepthTexture !== b.depthTexture) {
      const N = b.depthTexture;
      if (h.__depthDisposeCallback && h.__depthDisposeCallback(), N) {
        const V = () => {
          delete h.__boundDepthTexture, delete h.__depthDisposeCallback, N.removeEventListener("dispose", V);
        };
        N.addEventListener("dispose", V), h.__depthDisposeCallback = V;
      }
      h.__boundDepthTexture = N;
    }
    if (b.depthTexture && !h.__autoAllocateDepthBuffer)
      if (T)
        for (let N = 0; N < 6; N++)
          Ge(h.__webglFramebuffer[N], b, N);
      else {
        const N = b.texture.mipmaps;
        N && N.length > 0 ? Ge(h.__webglFramebuffer[0], b, 0) : Ge(h.__webglFramebuffer, b, 0);
      }
    else if (T) {
      h.__webglDepthbuffer = [];
      for (let N = 0; N < 6; N++)
        if (t.bindFramebuffer(i.FRAMEBUFFER, h.__webglFramebuffer[N]), h.__webglDepthbuffer[N] === void 0)
          h.__webglDepthbuffer[N] = i.createRenderbuffer(), tt(h.__webglDepthbuffer[N], b, !1);
        else {
          const V = b.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, ee = h.__webglDepthbuffer[N];
          i.bindRenderbuffer(i.RENDERBUFFER, ee), i.framebufferRenderbuffer(i.FRAMEBUFFER, V, i.RENDERBUFFER, ee);
        }
    } else {
      const N = b.texture.mipmaps;
      if (N && N.length > 0 ? t.bindFramebuffer(i.FRAMEBUFFER, h.__webglFramebuffer[0]) : t.bindFramebuffer(i.FRAMEBUFFER, h.__webglFramebuffer), h.__webglDepthbuffer === void 0)
        h.__webglDepthbuffer = i.createRenderbuffer(), tt(h.__webglDepthbuffer, b, !1);
      else {
        const V = b.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, ee = h.__webglDepthbuffer;
        i.bindRenderbuffer(i.RENDERBUFFER, ee), i.framebufferRenderbuffer(i.FRAMEBUFFER, V, i.RENDERBUFFER, ee);
      }
    }
    t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function He(b, h, T) {
    const N = n.get(b);
    h !== void 0 && P(N.__webglFramebuffer, b, b.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), T !== void 0 && Ye(b);
  }
  function qe(b) {
    const h = b.texture, T = n.get(b), N = n.get(h);
    b.addEventListener("dispose", v);
    const V = b.textures, ee = b.isWebGLCubeRenderTarget === !0, re = V.length > 1;
    if (re || (N.__webglTexture === void 0 && (N.__webglTexture = i.createTexture()), N.__version = h.version, o.memory.textures++), ee) {
      T.__webglFramebuffer = [];
      for (let k = 0; k < 6; k++)
        if (h.mipmaps && h.mipmaps.length > 0) {
          T.__webglFramebuffer[k] = [];
          for (let J = 0; J < h.mipmaps.length; J++)
            T.__webglFramebuffer[k][J] = i.createFramebuffer();
        } else
          T.__webglFramebuffer[k] = i.createFramebuffer();
    } else {
      if (h.mipmaps && h.mipmaps.length > 0) {
        T.__webglFramebuffer = [];
        for (let k = 0; k < h.mipmaps.length; k++)
          T.__webglFramebuffer[k] = i.createFramebuffer();
      } else
        T.__webglFramebuffer = i.createFramebuffer();
      if (re)
        for (let k = 0, J = V.length; k < J; k++) {
          const le = n.get(V[k]);
          le.__webglTexture === void 0 && (le.__webglTexture = i.createTexture(), o.memory.textures++);
        }
      if (b.samples > 0 && Qe(b) === !1) {
        T.__webglMultisampledFramebuffer = i.createFramebuffer(), T.__webglColorRenderbuffer = [], t.bindFramebuffer(i.FRAMEBUFFER, T.__webglMultisampledFramebuffer);
        for (let k = 0; k < V.length; k++) {
          const J = V[k];
          T.__webglColorRenderbuffer[k] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, T.__webglColorRenderbuffer[k]);
          const le = s.convert(J.format, J.colorSpace), ve = s.convert(J.type), fe = S(J.internalFormat, le, ve, J.normalized, J.colorSpace, b.isXRRenderTarget === !0), he = ut(b);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, he, fe, b.width, b.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + k, i.RENDERBUFFER, T.__webglColorRenderbuffer[k]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), b.depthBuffer && (T.__webglDepthRenderbuffer = i.createRenderbuffer(), tt(T.__webglDepthRenderbuffer, b, !0)), t.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (ee) {
      t.bindTexture(i.TEXTURE_CUBE_MAP, N.__webglTexture), Fe(i.TEXTURE_CUBE_MAP, h);
      for (let k = 0; k < 6; k++)
        if (h.mipmaps && h.mipmaps.length > 0)
          for (let J = 0; J < h.mipmaps.length; J++)
            P(T.__webglFramebuffer[k][J], b, h, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + k, J);
        else
          P(T.__webglFramebuffer[k], b, h, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + k, 0);
      g(h) && C(i.TEXTURE_CUBE_MAP), t.unbindTexture();
    } else if (re) {
      for (let k = 0, J = V.length; k < J; k++) {
        const le = V[k], ve = n.get(le);
        let fe = i.TEXTURE_2D;
        (b.isWebGL3DRenderTarget || b.isWebGLArrayRenderTarget) && (fe = b.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(fe, ve.__webglTexture), Fe(fe, le), P(T.__webglFramebuffer, b, le, i.COLOR_ATTACHMENT0 + k, fe, 0), g(le) && C(fe);
      }
      t.unbindTexture();
    } else {
      let k = i.TEXTURE_2D;
      if ((b.isWebGL3DRenderTarget || b.isWebGLArrayRenderTarget) && (k = b.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(k, N.__webglTexture), Fe(k, h), h.mipmaps && h.mipmaps.length > 0)
        for (let J = 0; J < h.mipmaps.length; J++)
          P(T.__webglFramebuffer[J], b, h, i.COLOR_ATTACHMENT0, k, J);
      else
        P(T.__webglFramebuffer, b, h, i.COLOR_ATTACHMENT0, k, 0);
      g(h) && C(k), t.unbindTexture();
    }
    b.depthBuffer && Ye(b);
  }
  function it(b) {
    const h = b.textures;
    for (let T = 0, N = h.length; T < N; T++) {
      const V = h[T];
      if (g(V)) {
        const ee = w(b), re = n.get(V).__webglTexture;
        t.bindTexture(ee, re), C(ee), t.unbindTexture();
      }
    }
  }
  const ft = [], ht = [];
  function ct(b) {
    if (b.samples > 0) {
      if (Qe(b) === !1) {
        const h = b.textures, T = b.width, N = b.height;
        let V = i.COLOR_BUFFER_BIT;
        const ee = b.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, re = n.get(b), k = h.length > 1;
        if (k)
          for (let le = 0; le < h.length; le++)
            t.bindFramebuffer(i.FRAMEBUFFER, re.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + le, i.RENDERBUFFER, null), t.bindFramebuffer(i.FRAMEBUFFER, re.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + le, i.TEXTURE_2D, null, 0);
        t.bindFramebuffer(i.READ_FRAMEBUFFER, re.__webglMultisampledFramebuffer);
        const J = b.texture.mipmaps;
        J && J.length > 0 ? t.bindFramebuffer(i.DRAW_FRAMEBUFFER, re.__webglFramebuffer[0]) : t.bindFramebuffer(i.DRAW_FRAMEBUFFER, re.__webglFramebuffer);
        for (let le = 0; le < h.length; le++) {
          if (b.resolveDepthBuffer && (b.depthBuffer && (V |= i.DEPTH_BUFFER_BIT), b.stencilBuffer && b.resolveStencilBuffer && (V |= i.STENCIL_BUFFER_BIT)), k) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, re.__webglColorRenderbuffer[le]);
            const ve = n.get(h[le]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, ve, 0);
          }
          i.blitFramebuffer(0, 0, T, N, 0, 0, T, N, V, i.NEAREST), c === !0 && (ft.length = 0, ht.length = 0, ft.push(i.COLOR_ATTACHMENT0 + le), b.depthBuffer && b.resolveDepthBuffer === !1 && (ft.push(ee), ht.push(ee), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, ht)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, ft));
        }
        if (t.bindFramebuffer(i.READ_FRAMEBUFFER, null), t.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), k)
          for (let le = 0; le < h.length; le++) {
            t.bindFramebuffer(i.FRAMEBUFFER, re.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + le, i.RENDERBUFFER, re.__webglColorRenderbuffer[le]);
            const ve = n.get(h[le]).__webglTexture;
            t.bindFramebuffer(i.FRAMEBUFFER, re.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + le, i.TEXTURE_2D, ve, 0);
          }
        t.bindFramebuffer(i.DRAW_FRAMEBUFFER, re.__webglMultisampledFramebuffer);
      } else if (b.depthBuffer && b.resolveDepthBuffer === !1 && c) {
        const h = b.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [h]);
      }
    }
  }
  function ut(b) {
    return Math.min(r.maxSamples, b.samples);
  }
  function Qe(b) {
    const h = n.get(b);
    return b.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === !0 && h.__useRenderToTexture !== !1;
  }
  function I(b) {
    const h = o.render.frame;
    d.get(b) !== h && (d.set(b, h), b.update());
  }
  function dt(b, h) {
    const T = b.colorSpace, N = b.format, V = b.type;
    return b.isCompressedTexture === !0 || b.isVideoTexture === !0 || T !== Hr && T !== Zn && (st.getTransfer(T) === mt ? (N !== fn || V !== en) && Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : at("WebGLTextures: Unsupported texture color space:", T)), h;
  }
  function Ze(b) {
    return typeof HTMLImageElement < "u" && b instanceof HTMLImageElement ? (l.width = b.naturalWidth || b.width, l.height = b.naturalHeight || b.height) : typeof VideoFrame < "u" && b instanceof VideoFrame ? (l.width = b.displayWidth, l.height = b.displayHeight) : (l.width = b.width, l.height = b.height), l;
  }
  this.allocateTextureUnit = W, this.resetTextureUnits = q, this.getTextureUnits = Y, this.setTextureUnits = B, this.setTexture2D = L, this.setTexture2DArray = ne, this.setTexture3D = ie, this.setTextureCube = ae, this.rebindTextures = He, this.setupRenderTarget = qe, this.updateRenderTargetMipmap = it, this.updateMultisampleRenderTarget = ct, this.setupDepthRenderbuffer = Ye, this.setupFrameBufferTexture = P, this.useMultisampledRTT = Qe, this.isReversedDepthBuffer = function() {
    return t.buffers.depth.getReversed();
  };
}
function l0(i, e) {
  function t(n, r = Zn) {
    let s;
    const o = st.getTransfer(r);
    if (n === en) return i.UNSIGNED_BYTE;
    if (n === Xo) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === Yo) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === Xl) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === Yl) return i.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === Wl) return i.BYTE;
    if (n === ql) return i.SHORT;
    if (n === Qi) return i.UNSIGNED_SHORT;
    if (n === qo) return i.INT;
    if (n === En) return i.UNSIGNED_INT;
    if (n === _n) return i.FLOAT;
    if (n === On) return i.HALF_FLOAT;
    if (n === Kl) return i.ALPHA;
    if (n === $l) return i.RGB;
    if (n === fn) return i.RGBA;
    if (n === Bn) return i.DEPTH_COMPONENT;
    if (n === ai) return i.DEPTH_STENCIL;
    if (n === Zl) return i.RED;
    if (n === Ko) return i.RED_INTEGER;
    if (n === ui) return i.RG;
    if (n === $o) return i.RG_INTEGER;
    if (n === Zo) return i.RGBA_INTEGER;
    if (n === Fr || n === Or || n === Br || n === zr)
      if (o === mt)
        if (s = e.get("WEBGL_compressed_texture_s3tc_srgb"), s !== null) {
          if (n === Fr) return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === Or) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === Br) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === zr) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else
          return null;
      else if (s = e.get("WEBGL_compressed_texture_s3tc"), s !== null) {
        if (n === Fr) return s.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === Or) return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === Br) return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === zr) return s.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (n === ro || n === so || n === oo || n === ao)
      if (s = e.get("WEBGL_compressed_texture_pvrtc"), s !== null) {
        if (n === ro) return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === so) return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === oo) return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === ao) return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (n === lo || n === co || n === uo || n === fo || n === ho || n === Vr || n === po)
      if (s = e.get("WEBGL_compressed_texture_etc"), s !== null) {
        if (n === lo || n === co) return o === mt ? s.COMPRESSED_SRGB8_ETC2 : s.COMPRESSED_RGB8_ETC2;
        if (n === uo) return o === mt ? s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : s.COMPRESSED_RGBA8_ETC2_EAC;
        if (n === fo) return s.COMPRESSED_R11_EAC;
        if (n === ho) return s.COMPRESSED_SIGNED_R11_EAC;
        if (n === Vr) return s.COMPRESSED_RG11_EAC;
        if (n === po) return s.COMPRESSED_SIGNED_RG11_EAC;
      } else
        return null;
    if (n === mo || n === go || n === vo || n === _o || n === xo || n === So || n === Mo || n === yo || n === Eo || n === bo || n === To || n === Ao || n === wo || n === Ro)
      if (s = e.get("WEBGL_compressed_texture_astc"), s !== null) {
        if (n === mo) return o === mt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : s.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === go) return o === mt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : s.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === vo) return o === mt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : s.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === _o) return o === mt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : s.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === xo) return o === mt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : s.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === So) return o === mt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : s.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === Mo) return o === mt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : s.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === yo) return o === mt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : s.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === Eo) return o === mt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : s.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === bo) return o === mt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : s.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === To) return o === mt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : s.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === Ao) return o === mt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : s.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === wo) return o === mt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : s.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === Ro) return o === mt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : s.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === Co || n === Po || n === Lo)
      if (s = e.get("EXT_texture_compression_bptc"), s !== null) {
        if (n === Co) return o === mt ? s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : s.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === Po) return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === Lo) return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else
        return null;
    if (n === Do || n === Io || n === kr || n === Uo)
      if (s = e.get("EXT_texture_compression_rgtc"), s !== null) {
        if (n === Do) return s.COMPRESSED_RED_RGTC1_EXT;
        if (n === Io) return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === kr) return s.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === Uo) return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else
        return null;
    return n === ji ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: t };
}
const c0 = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, u0 = `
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
class f0 {
  /**
   * Constructs a new depth sensing module.
   */
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  /**
   * Inits the depth sensing module
   *
   * @param {XRWebGLDepthInformation} depthData - The XR depth data.
   * @param {XRRenderState} renderState - The XR render state.
   */
  init(e, t) {
    if (this.texture === null) {
      const n = new ac(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
    }
  }
  /**
   * Returns a plane mesh that visualizes the depth texture.
   *
   * @param {ArrayCamera} cameraXR - The XR camera.
   * @return {?Mesh} The plane mesh.
   */
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      const t = e.cameras[0].viewport, n = new nn({
        vertexShader: c0,
        fragmentShader: u0,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: t.z },
          depthHeight: { value: t.w }
        }
      });
      this.mesh = new hn(new ir(20, 20), n);
    }
    return this.mesh;
  }
  /**
   * Resets the module
   */
  reset() {
    this.texture = null, this.mesh = null;
  }
  /**
   * Returns a texture representing the depth of the user's environment.
   *
   * @return {?ExternalTexture} The depth texture.
   */
  getDepthTexture() {
    return this.texture;
  }
}
class d0 extends di {
  /**
   * Constructs a new WebGL renderer.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {WebGL2RenderingContext} gl - The rendering context.
   */
  constructor(e, t) {
    super();
    const n = this;
    let r = null, s = 1, o = null, a = "local-floor", c = 1, l = null, d = null, f = null, u = null, m = null, _ = null;
    const y = typeof XRWebGLBinding < "u", p = new f0(), g = {}, C = t.getContextAttributes();
    let w = null, S = null;
    const M = [], E = [], R = new Ue();
    let v = null;
    const A = new cn();
    A.viewport = new bt();
    const O = new cn();
    O.viewport = new bt();
    const U = [A, O], D = new yf();
    let q = null, Y = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(Z) {
      let ce = M[Z];
      return ce === void 0 && (ce = new fs(), M[Z] = ce), ce.getTargetRaySpace();
    }, this.getControllerGrip = function(Z) {
      let ce = M[Z];
      return ce === void 0 && (ce = new fs(), M[Z] = ce), ce.getGripSpace();
    }, this.getHand = function(Z) {
      let ce = M[Z];
      return ce === void 0 && (ce = new fs(), M[Z] = ce), ce.getHandSpace();
    };
    function B(Z) {
      const ce = E.indexOf(Z.inputSource);
      if (ce === -1)
        return;
      const j = M[ce];
      j !== void 0 && (j.update(Z.inputSource, Z.frame, l || o), j.dispatchEvent({ type: Z.type, data: Z.inputSource }));
    }
    function W() {
      r.removeEventListener("select", B), r.removeEventListener("selectstart", B), r.removeEventListener("selectend", B), r.removeEventListener("squeeze", B), r.removeEventListener("squeezestart", B), r.removeEventListener("squeezeend", B), r.removeEventListener("end", W), r.removeEventListener("inputsourceschange", H);
      for (let Z = 0; Z < M.length; Z++) {
        const ce = E[Z];
        ce !== null && (E[Z] = null, M[Z].disconnect(ce));
      }
      q = null, Y = null, p.reset();
      for (const Z in g)
        delete g[Z];
      e.setRenderTarget(w), m = null, u = null, f = null, r = null, S = null, Fe.stop(), n.isPresenting = !1, e.setPixelRatio(v), e.setSize(R.width, R.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(Z) {
      s = Z, n.isPresenting === !0 && Ve("WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(Z) {
      a = Z, n.isPresenting === !0 && Ve("WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return l || o;
    }, this.setReferenceSpace = function(Z) {
      l = Z;
    }, this.getBaseLayer = function() {
      return u !== null ? u : m;
    }, this.getBinding = function() {
      return f === null && y && (f = new XRWebGLBinding(r, t)), f;
    }, this.getFrame = function() {
      return _;
    }, this.getSession = function() {
      return r;
    }, this.setSession = async function(Z) {
      if (r = Z, r !== null) {
        if (w = e.getRenderTarget(), r.addEventListener("select", B), r.addEventListener("selectstart", B), r.addEventListener("selectend", B), r.addEventListener("squeeze", B), r.addEventListener("squeezestart", B), r.addEventListener("squeezeend", B), r.addEventListener("end", W), r.addEventListener("inputsourceschange", H), C.xrCompatible !== !0 && await t.makeXRCompatible(), v = e.getPixelRatio(), e.getSize(R), y && "createProjectionLayer" in XRWebGLBinding.prototype) {
          let j = null, Ee = null, me = null;
          C.depth && (me = C.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, j = C.stencil ? ai : Bn, Ee = C.stencil ? ji : En);
          const P = {
            colorFormat: t.RGBA8,
            depthFormat: me,
            scaleFactor: s
          };
          f = this.getBinding(), u = f.createProjectionLayer(P), r.updateRenderState({ layers: [u] }), e.setPixelRatio(1), e.setSize(u.textureWidth, u.textureHeight, !1), S = new Mn(
            u.textureWidth,
            u.textureHeight,
            {
              format: fn,
              type: en,
              depthTexture: new Ni(u.textureWidth, u.textureHeight, Ee, void 0, void 0, void 0, void 0, void 0, void 0, j),
              stencilBuffer: C.stencil,
              colorSpace: e.outputColorSpace,
              samples: C.antialias ? 4 : 0,
              resolveDepthBuffer: u.ignoreDepthValues === !1,
              resolveStencilBuffer: u.ignoreDepthValues === !1
            }
          );
        } else {
          const j = {
            antialias: C.antialias,
            alpha: !0,
            depth: C.depth,
            stencil: C.stencil,
            framebufferScaleFactor: s
          };
          m = new XRWebGLLayer(r, t, j), r.updateRenderState({ baseLayer: m }), e.setPixelRatio(1), e.setSize(m.framebufferWidth, m.framebufferHeight, !1), S = new Mn(
            m.framebufferWidth,
            m.framebufferHeight,
            {
              format: fn,
              type: en,
              colorSpace: e.outputColorSpace,
              stencilBuffer: C.stencil,
              resolveDepthBuffer: m.ignoreDepthValues === !1,
              resolveStencilBuffer: m.ignoreDepthValues === !1
            }
          );
        }
        S.isXRRenderTarget = !0, this.setFoveation(c), l = null, o = await r.requestReferenceSpace(a), Fe.setContext(r), Fe.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (r !== null)
        return r.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return p.getDepthTexture();
    };
    function H(Z) {
      for (let ce = 0; ce < Z.removed.length; ce++) {
        const j = Z.removed[ce], Ee = E.indexOf(j);
        Ee >= 0 && (E[Ee] = null, M[Ee].disconnect(j));
      }
      for (let ce = 0; ce < Z.added.length; ce++) {
        const j = Z.added[ce];
        let Ee = E.indexOf(j);
        if (Ee === -1) {
          for (let P = 0; P < M.length; P++)
            if (P >= E.length) {
              E.push(j), Ee = P;
              break;
            } else if (E[P] === null) {
              E[P] = j, Ee = P;
              break;
            }
          if (Ee === -1) break;
        }
        const me = M[Ee];
        me && me.connect(j);
      }
    }
    const L = new G(), ne = new G();
    function ie(Z, ce, j) {
      L.setFromMatrixPosition(ce.matrixWorld), ne.setFromMatrixPosition(j.matrixWorld);
      const Ee = L.distanceTo(ne), me = ce.projectionMatrix.elements, P = j.projectionMatrix.elements, tt = me[14] / (me[10] - 1), Ge = me[14] / (me[10] + 1), Ye = (me[9] + 1) / me[5], He = (me[9] - 1) / me[5], qe = (me[8] - 1) / me[0], it = (P[8] + 1) / P[0], ft = tt * qe, ht = tt * it, ct = Ee / (-qe + it), ut = ct * -qe;
      if (ce.matrixWorld.decompose(Z.position, Z.quaternion, Z.scale), Z.translateX(ut), Z.translateZ(ct), Z.matrixWorld.compose(Z.position, Z.quaternion, Z.scale), Z.matrixWorldInverse.copy(Z.matrixWorld).invert(), me[10] === -1)
        Z.projectionMatrix.copy(ce.projectionMatrix), Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse);
      else {
        const Qe = tt + ct, I = Ge + ct, dt = ft - ut, Ze = ht + (Ee - ut), b = Ye * Ge / I * Qe, h = He * Ge / I * Qe;
        Z.projectionMatrix.makePerspective(dt, Ze, b, h, Qe, I), Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert();
      }
    }
    function ae(Z, ce) {
      ce === null ? Z.matrixWorld.copy(Z.matrix) : Z.matrixWorld.multiplyMatrices(ce.matrixWorld, Z.matrix), Z.matrixWorldInverse.copy(Z.matrixWorld).invert();
    }
    this.updateCamera = function(Z) {
      if (r === null) return;
      let ce = Z.near, j = Z.far;
      p.texture !== null && (p.depthNear > 0 && (ce = p.depthNear), p.depthFar > 0 && (j = p.depthFar)), D.near = O.near = A.near = ce, D.far = O.far = A.far = j, (q !== D.near || Y !== D.far) && (r.updateRenderState({
        depthNear: D.near,
        depthFar: D.far
      }), q = D.near, Y = D.far), D.layers.mask = Z.layers.mask | 6, A.layers.mask = D.layers.mask & -5, O.layers.mask = D.layers.mask & -3;
      const Ee = Z.parent, me = D.cameras;
      ae(D, Ee);
      for (let P = 0; P < me.length; P++)
        ae(me[P], Ee);
      me.length === 2 ? ie(D, A, O) : D.projectionMatrix.copy(A.projectionMatrix), oe(Z, D, Ee);
    };
    function oe(Z, ce, j) {
      j === null ? Z.matrix.copy(ce.matrixWorld) : (Z.matrix.copy(j.matrixWorld), Z.matrix.invert(), Z.matrix.multiply(ce.matrixWorld)), Z.matrix.decompose(Z.position, Z.quaternion, Z.scale), Z.updateMatrixWorld(!0), Z.projectionMatrix.copy(ce.projectionMatrix), Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse), Z.isPerspectiveCamera && (Z.fov = No * 2 * Math.atan(1 / Z.projectionMatrix.elements[5]), Z.zoom = 1);
    }
    this.getCamera = function() {
      return D;
    }, this.getFoveation = function() {
      if (!(u === null && m === null))
        return c;
    }, this.setFoveation = function(Z) {
      c = Z, u !== null && (u.fixedFoveation = Z), m !== null && m.fixedFoveation !== void 0 && (m.fixedFoveation = Z);
    }, this.hasDepthSensing = function() {
      return p.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return p.getMesh(D);
    }, this.getCameraTexture = function(Z) {
      return g[Z];
    };
    let ze = null;
    function Ne(Z, ce) {
      if (d = ce.getViewerPose(l || o), _ = ce, d !== null) {
        const j = d.views;
        m !== null && (e.setRenderTargetFramebuffer(S, m.framebuffer), e.setRenderTarget(S));
        let Ee = !1;
        j.length !== D.cameras.length && (D.cameras.length = 0, Ee = !0);
        for (let Ge = 0; Ge < j.length; Ge++) {
          const Ye = j[Ge];
          let He = null;
          if (m !== null)
            He = m.getViewport(Ye);
          else {
            const it = f.getViewSubImage(u, Ye);
            He = it.viewport, Ge === 0 && (e.setRenderTargetTextures(
              S,
              it.colorTexture,
              it.depthStencilTexture
            ), e.setRenderTarget(S));
          }
          let qe = U[Ge];
          qe === void 0 && (qe = new cn(), qe.layers.enable(Ge), qe.viewport = new bt(), U[Ge] = qe), qe.matrix.fromArray(Ye.transform.matrix), qe.matrix.decompose(qe.position, qe.quaternion, qe.scale), qe.projectionMatrix.fromArray(Ye.projectionMatrix), qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(), qe.viewport.set(He.x, He.y, He.width, He.height), Ge === 0 && (D.matrix.copy(qe.matrix), D.matrix.decompose(D.position, D.quaternion, D.scale)), Ee === !0 && D.cameras.push(qe);
        }
        const me = r.enabledFeatures;
        if (me && me.includes("depth-sensing") && r.depthUsage == "gpu-optimized" && y) {
          f = n.getBinding();
          const Ge = f.getDepthInformation(j[0]);
          Ge && Ge.isValid && Ge.texture && p.init(Ge, r.renderState);
        }
        if (me && me.includes("camera-access") && y) {
          e.state.unbindTexture(), f = n.getBinding();
          for (let Ge = 0; Ge < j.length; Ge++) {
            const Ye = j[Ge].camera;
            if (Ye) {
              let He = g[Ye];
              He || (He = new ac(), g[Ye] = He);
              const qe = f.getCameraImage(Ye);
              He.sourceTexture = qe;
            }
          }
        }
      }
      for (let j = 0; j < M.length; j++) {
        const Ee = E[j], me = M[j];
        Ee !== null && me !== void 0 && me.update(Ee, ce, l || o);
      }
      ze && ze(Z, ce), ce.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: ce }), _ = null;
    }
    const Fe = new dc();
    Fe.setAnimationLoop(Ne), this.setAnimationLoop = function(Z) {
      ze = Z;
    }, this.dispose = function() {
    };
  }
}
const h0 = /* @__PURE__ */ new Rt(), xc = /* @__PURE__ */ new Xe();
xc.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function p0(i, e) {
  function t(p, g) {
    p.matrixAutoUpdate === !0 && p.updateMatrix(), g.value.copy(p.matrix);
  }
  function n(p, g) {
    g.color.getRGB(p.fogColor.value, uc(i)), g.isFog ? (p.fogNear.value = g.near, p.fogFar.value = g.far) : g.isFogExp2 && (p.fogDensity.value = g.density);
  }
  function r(p, g, C, w, S) {
    g.isNodeMaterial ? g.uniformsNeedUpdate = !1 : g.isMeshBasicMaterial ? s(p, g) : g.isMeshLambertMaterial ? (s(p, g), g.envMap && (p.envMapIntensity.value = g.envMapIntensity)) : g.isMeshToonMaterial ? (s(p, g), f(p, g)) : g.isMeshPhongMaterial ? (s(p, g), d(p, g), g.envMap && (p.envMapIntensity.value = g.envMapIntensity)) : g.isMeshStandardMaterial ? (s(p, g), u(p, g), g.isMeshPhysicalMaterial && m(p, g, S)) : g.isMeshMatcapMaterial ? (s(p, g), _(p, g)) : g.isMeshDepthMaterial ? s(p, g) : g.isMeshDistanceMaterial ? (s(p, g), y(p, g)) : g.isMeshNormalMaterial ? s(p, g) : g.isLineBasicMaterial ? (o(p, g), g.isLineDashedMaterial && a(p, g)) : g.isPointsMaterial ? c(p, g, C, w) : g.isSpriteMaterial ? l(p, g) : g.isShadowMaterial ? (p.color.value.copy(g.color), p.opacity.value = g.opacity) : g.isShaderMaterial && (g.uniformsNeedUpdate = !1);
  }
  function s(p, g) {
    p.opacity.value = g.opacity, g.color && p.diffuse.value.copy(g.color), g.emissive && p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity), g.map && (p.map.value = g.map, t(g.map, p.mapTransform)), g.alphaMap && (p.alphaMap.value = g.alphaMap, t(g.alphaMap, p.alphaMapTransform)), g.bumpMap && (p.bumpMap.value = g.bumpMap, t(g.bumpMap, p.bumpMapTransform), p.bumpScale.value = g.bumpScale, g.side === qt && (p.bumpScale.value *= -1)), g.normalMap && (p.normalMap.value = g.normalMap, t(g.normalMap, p.normalMapTransform), p.normalScale.value.copy(g.normalScale), g.side === qt && p.normalScale.value.negate()), g.displacementMap && (p.displacementMap.value = g.displacementMap, t(g.displacementMap, p.displacementMapTransform), p.displacementScale.value = g.displacementScale, p.displacementBias.value = g.displacementBias), g.emissiveMap && (p.emissiveMap.value = g.emissiveMap, t(g.emissiveMap, p.emissiveMapTransform)), g.specularMap && (p.specularMap.value = g.specularMap, t(g.specularMap, p.specularMapTransform)), g.alphaTest > 0 && (p.alphaTest.value = g.alphaTest);
    const C = e.get(g), w = C.envMap, S = C.envMapRotation;
    w && (p.envMap.value = w, p.envMapRotation.value.setFromMatrix4(h0.makeRotationFromEuler(S)).transpose(), w.isCubeTexture && w.isRenderTargetTexture === !1 && p.envMapRotation.value.premultiply(xc), p.reflectivity.value = g.reflectivity, p.ior.value = g.ior, p.refractionRatio.value = g.refractionRatio), g.lightMap && (p.lightMap.value = g.lightMap, p.lightMapIntensity.value = g.lightMapIntensity, t(g.lightMap, p.lightMapTransform)), g.aoMap && (p.aoMap.value = g.aoMap, p.aoMapIntensity.value = g.aoMapIntensity, t(g.aoMap, p.aoMapTransform));
  }
  function o(p, g) {
    p.diffuse.value.copy(g.color), p.opacity.value = g.opacity, g.map && (p.map.value = g.map, t(g.map, p.mapTransform));
  }
  function a(p, g) {
    p.dashSize.value = g.dashSize, p.totalSize.value = g.dashSize + g.gapSize, p.scale.value = g.scale;
  }
  function c(p, g, C, w) {
    p.diffuse.value.copy(g.color), p.opacity.value = g.opacity, p.size.value = g.size * C, p.scale.value = w * 0.5, g.map && (p.map.value = g.map, t(g.map, p.uvTransform)), g.alphaMap && (p.alphaMap.value = g.alphaMap, t(g.alphaMap, p.alphaMapTransform)), g.alphaTest > 0 && (p.alphaTest.value = g.alphaTest);
  }
  function l(p, g) {
    p.diffuse.value.copy(g.color), p.opacity.value = g.opacity, p.rotation.value = g.rotation, g.map && (p.map.value = g.map, t(g.map, p.mapTransform)), g.alphaMap && (p.alphaMap.value = g.alphaMap, t(g.alphaMap, p.alphaMapTransform)), g.alphaTest > 0 && (p.alphaTest.value = g.alphaTest);
  }
  function d(p, g) {
    p.specular.value.copy(g.specular), p.shininess.value = Math.max(g.shininess, 1e-4);
  }
  function f(p, g) {
    g.gradientMap && (p.gradientMap.value = g.gradientMap);
  }
  function u(p, g) {
    p.metalness.value = g.metalness, g.metalnessMap && (p.metalnessMap.value = g.metalnessMap, t(g.metalnessMap, p.metalnessMapTransform)), p.roughness.value = g.roughness, g.roughnessMap && (p.roughnessMap.value = g.roughnessMap, t(g.roughnessMap, p.roughnessMapTransform)), g.envMap && (p.envMapIntensity.value = g.envMapIntensity);
  }
  function m(p, g, C) {
    p.ior.value = g.ior, g.sheen > 0 && (p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen), p.sheenRoughness.value = g.sheenRoughness, g.sheenColorMap && (p.sheenColorMap.value = g.sheenColorMap, t(g.sheenColorMap, p.sheenColorMapTransform)), g.sheenRoughnessMap && (p.sheenRoughnessMap.value = g.sheenRoughnessMap, t(g.sheenRoughnessMap, p.sheenRoughnessMapTransform))), g.clearcoat > 0 && (p.clearcoat.value = g.clearcoat, p.clearcoatRoughness.value = g.clearcoatRoughness, g.clearcoatMap && (p.clearcoatMap.value = g.clearcoatMap, t(g.clearcoatMap, p.clearcoatMapTransform)), g.clearcoatRoughnessMap && (p.clearcoatRoughnessMap.value = g.clearcoatRoughnessMap, t(g.clearcoatRoughnessMap, p.clearcoatRoughnessMapTransform)), g.clearcoatNormalMap && (p.clearcoatNormalMap.value = g.clearcoatNormalMap, t(g.clearcoatNormalMap, p.clearcoatNormalMapTransform), p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale), g.side === qt && p.clearcoatNormalScale.value.negate())), g.dispersion > 0 && (p.dispersion.value = g.dispersion), g.iridescence > 0 && (p.iridescence.value = g.iridescence, p.iridescenceIOR.value = g.iridescenceIOR, p.iridescenceThicknessMinimum.value = g.iridescenceThicknessRange[0], p.iridescenceThicknessMaximum.value = g.iridescenceThicknessRange[1], g.iridescenceMap && (p.iridescenceMap.value = g.iridescenceMap, t(g.iridescenceMap, p.iridescenceMapTransform)), g.iridescenceThicknessMap && (p.iridescenceThicknessMap.value = g.iridescenceThicknessMap, t(g.iridescenceThicknessMap, p.iridescenceThicknessMapTransform))), g.transmission > 0 && (p.transmission.value = g.transmission, p.transmissionSamplerMap.value = C.texture, p.transmissionSamplerSize.value.set(C.width, C.height), g.transmissionMap && (p.transmissionMap.value = g.transmissionMap, t(g.transmissionMap, p.transmissionMapTransform)), p.thickness.value = g.thickness, g.thicknessMap && (p.thicknessMap.value = g.thicknessMap, t(g.thicknessMap, p.thicknessMapTransform)), p.attenuationDistance.value = g.attenuationDistance, p.attenuationColor.value.copy(g.attenuationColor)), g.anisotropy > 0 && (p.anisotropyVector.value.set(g.anisotropy * Math.cos(g.anisotropyRotation), g.anisotropy * Math.sin(g.anisotropyRotation)), g.anisotropyMap && (p.anisotropyMap.value = g.anisotropyMap, t(g.anisotropyMap, p.anisotropyMapTransform))), p.specularIntensity.value = g.specularIntensity, p.specularColor.value.copy(g.specularColor), g.specularColorMap && (p.specularColorMap.value = g.specularColorMap, t(g.specularColorMap, p.specularColorMapTransform)), g.specularIntensityMap && (p.specularIntensityMap.value = g.specularIntensityMap, t(g.specularIntensityMap, p.specularIntensityMapTransform));
  }
  function _(p, g) {
    g.matcap && (p.matcap.value = g.matcap);
  }
  function y(p, g) {
    const C = e.get(g).light;
    p.referencePosition.value.setFromMatrixPosition(C.matrixWorld), p.nearDistance.value = C.shadow.camera.near, p.farDistance.value = C.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: r
  };
}
function m0(i, e, t, n) {
  let r = {}, s = {}, o = [];
  const a = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function c(S, M) {
    const E = M.program;
    n.uniformBlockBinding(S, E);
  }
  function l(S, M) {
    let E = r[S.id];
    E === void 0 && (p(S), E = d(S), r[S.id] = E, S.addEventListener("dispose", C));
    const R = M.program;
    n.updateUBOMapping(S, R);
    const v = e.render.frame;
    s[S.id] !== v && (u(S), s[S.id] = v);
  }
  function d(S) {
    const M = f();
    S.__bindingPointIndex = M;
    const E = i.createBuffer(), R = S.__size, v = S.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, E), i.bufferData(i.UNIFORM_BUFFER, R, v), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, M, E), E;
  }
  function f() {
    for (let S = 0; S < a; S++)
      if (o.indexOf(S) === -1)
        return o.push(S), S;
    return at("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function u(S) {
    const M = r[S.id], E = S.uniforms, R = S.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, M);
    for (let v = 0, A = E.length; v < A; v++) {
      const O = E[v];
      if (Array.isArray(O))
        for (let U = 0, D = O.length; U < D; U++)
          m(O[U], v, U, R);
      else
        m(O, v, 0, R);
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function m(S, M, E, R) {
    if (y(S, M, E, R) === !0) {
      const v = S.__offset, A = S.value;
      if (Array.isArray(A)) {
        let O = 0;
        for (let U = 0; U < A.length; U++) {
          const D = A[U], q = g(D);
          _(D, S.__data, O), typeof D != "number" && typeof D != "boolean" && !D.isMatrix3 && !ArrayBuffer.isView(D) && (O += q.storage / Float32Array.BYTES_PER_ELEMENT);
        }
      } else
        _(A, S.__data, 0);
      i.bufferSubData(i.UNIFORM_BUFFER, v, S.__data);
    }
  }
  function _(S, M, E) {
    typeof S == "number" || typeof S == "boolean" ? M[0] = S : S.isMatrix3 ? (M[0] = S.elements[0], M[1] = S.elements[1], M[2] = S.elements[2], M[3] = 0, M[4] = S.elements[3], M[5] = S.elements[4], M[6] = S.elements[5], M[7] = 0, M[8] = S.elements[6], M[9] = S.elements[7], M[10] = S.elements[8], M[11] = 0) : ArrayBuffer.isView(S) ? M.set(new S.constructor(S.buffer, S.byteOffset, M.length)) : S.toArray(M, E);
  }
  function y(S, M, E, R) {
    const v = S.value, A = M + "_" + E;
    if (R[A] === void 0)
      return typeof v == "number" || typeof v == "boolean" ? R[A] = v : ArrayBuffer.isView(v) ? R[A] = v.slice() : R[A] = v.clone(), !0;
    {
      const O = R[A];
      if (typeof v == "number" || typeof v == "boolean") {
        if (O !== v)
          return R[A] = v, !0;
      } else {
        if (ArrayBuffer.isView(v))
          return !0;
        if (O.equals(v) === !1)
          return O.copy(v), !0;
      }
    }
    return !1;
  }
  function p(S) {
    const M = S.uniforms;
    let E = 0;
    const R = 16;
    for (let A = 0, O = M.length; A < O; A++) {
      const U = Array.isArray(M[A]) ? M[A] : [M[A]];
      for (let D = 0, q = U.length; D < q; D++) {
        const Y = U[D], B = Array.isArray(Y.value) ? Y.value : [Y.value];
        for (let W = 0, H = B.length; W < H; W++) {
          const L = B[W], ne = g(L), ie = E % R, ae = ie % ne.boundary, oe = ie + ae;
          E += ae, oe !== 0 && R - oe < ne.storage && (E += R - oe), Y.__data = new Float32Array(ne.storage / Float32Array.BYTES_PER_ELEMENT), Y.__offset = E, E += ne.storage;
        }
      }
    }
    const v = E % R;
    return v > 0 && (E += R - v), S.__size = E, S.__cache = {}, this;
  }
  function g(S) {
    const M = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof S == "number" || typeof S == "boolean" ? (M.boundary = 4, M.storage = 4) : S.isVector2 ? (M.boundary = 8, M.storage = 8) : S.isVector3 || S.isColor ? (M.boundary = 16, M.storage = 12) : S.isVector4 ? (M.boundary = 16, M.storage = 16) : S.isMatrix3 ? (M.boundary = 48, M.storage = 48) : S.isMatrix4 ? (M.boundary = 64, M.storage = 64) : S.isTexture ? Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(S) ? (M.boundary = 16, M.storage = S.byteLength) : Ve("WebGLRenderer: Unsupported uniform value type.", S), M;
  }
  function C(S) {
    const M = S.target;
    M.removeEventListener("dispose", C);
    const E = o.indexOf(M.__bindingPointIndex);
    o.splice(E, 1), i.deleteBuffer(r[M.id]), delete r[M.id], delete s[M.id];
  }
  function w() {
    for (const S in r)
      i.deleteBuffer(r[S]);
    o = [], r = {}, s = {};
  }
  return {
    bind: c,
    update: l,
    dispose: w
  };
}
const g0 = new Uint16Array([
  12469,
  15057,
  12620,
  14925,
  13266,
  14620,
  13807,
  14376,
  14323,
  13990,
  14545,
  13625,
  14713,
  13328,
  14840,
  12882,
  14931,
  12528,
  14996,
  12233,
  15039,
  11829,
  15066,
  11525,
  15080,
  11295,
  15085,
  10976,
  15082,
  10705,
  15073,
  10495,
  13880,
  14564,
  13898,
  14542,
  13977,
  14430,
  14158,
  14124,
  14393,
  13732,
  14556,
  13410,
  14702,
  12996,
  14814,
  12596,
  14891,
  12291,
  14937,
  11834,
  14957,
  11489,
  14958,
  11194,
  14943,
  10803,
  14921,
  10506,
  14893,
  10278,
  14858,
  9960,
  14484,
  14039,
  14487,
  14025,
  14499,
  13941,
  14524,
  13740,
  14574,
  13468,
  14654,
  13106,
  14743,
  12678,
  14818,
  12344,
  14867,
  11893,
  14889,
  11509,
  14893,
  11180,
  14881,
  10751,
  14852,
  10428,
  14812,
  10128,
  14765,
  9754,
  14712,
  9466,
  14764,
  13480,
  14764,
  13475,
  14766,
  13440,
  14766,
  13347,
  14769,
  13070,
  14786,
  12713,
  14816,
  12387,
  14844,
  11957,
  14860,
  11549,
  14868,
  11215,
  14855,
  10751,
  14825,
  10403,
  14782,
  10044,
  14729,
  9651,
  14666,
  9352,
  14599,
  9029,
  14967,
  12835,
  14966,
  12831,
  14963,
  12804,
  14954,
  12723,
  14936,
  12564,
  14917,
  12347,
  14900,
  11958,
  14886,
  11569,
  14878,
  11247,
  14859,
  10765,
  14828,
  10401,
  14784,
  10011,
  14727,
  9600,
  14660,
  9289,
  14586,
  8893,
  14508,
  8533,
  15111,
  12234,
  15110,
  12234,
  15104,
  12216,
  15092,
  12156,
  15067,
  12010,
  15028,
  11776,
  14981,
  11500,
  14942,
  11205,
  14902,
  10752,
  14861,
  10393,
  14812,
  9991,
  14752,
  9570,
  14682,
  9252,
  14603,
  8808,
  14519,
  8445,
  14431,
  8145,
  15209,
  11449,
  15208,
  11451,
  15202,
  11451,
  15190,
  11438,
  15163,
  11384,
  15117,
  11274,
  15055,
  10979,
  14994,
  10648,
  14932,
  10343,
  14871,
  9936,
  14803,
  9532,
  14729,
  9218,
  14645,
  8742,
  14556,
  8381,
  14461,
  8020,
  14365,
  7603,
  15273,
  10603,
  15272,
  10607,
  15267,
  10619,
  15256,
  10631,
  15231,
  10614,
  15182,
  10535,
  15118,
  10389,
  15042,
  10167,
  14963,
  9787,
  14883,
  9447,
  14800,
  9115,
  14710,
  8665,
  14615,
  8318,
  14514,
  7911,
  14411,
  7507,
  14279,
  7198,
  15314,
  9675,
  15313,
  9683,
  15309,
  9712,
  15298,
  9759,
  15277,
  9797,
  15229,
  9773,
  15166,
  9668,
  15084,
  9487,
  14995,
  9274,
  14898,
  8910,
  14800,
  8539,
  14697,
  8234,
  14590,
  7790,
  14479,
  7409,
  14367,
  7067,
  14178,
  6621,
  15337,
  8619,
  15337,
  8631,
  15333,
  8677,
  15325,
  8769,
  15305,
  8871,
  15264,
  8940,
  15202,
  8909,
  15119,
  8775,
  15022,
  8565,
  14916,
  8328,
  14804,
  8009,
  14688,
  7614,
  14569,
  7287,
  14448,
  6888,
  14321,
  6483,
  14088,
  6171,
  15350,
  7402,
  15350,
  7419,
  15347,
  7480,
  15340,
  7613,
  15322,
  7804,
  15287,
  7973,
  15229,
  8057,
  15148,
  8012,
  15046,
  7846,
  14933,
  7611,
  14810,
  7357,
  14682,
  7069,
  14552,
  6656,
  14421,
  6316,
  14251,
  5948,
  14007,
  5528,
  15356,
  5942,
  15356,
  5977,
  15353,
  6119,
  15348,
  6294,
  15332,
  6551,
  15302,
  6824,
  15249,
  7044,
  15171,
  7122,
  15070,
  7050,
  14949,
  6861,
  14818,
  6611,
  14679,
  6349,
  14538,
  6067,
  14398,
  5651,
  14189,
  5311,
  13935,
  4958,
  15359,
  4123,
  15359,
  4153,
  15356,
  4296,
  15353,
  4646,
  15338,
  5160,
  15311,
  5508,
  15263,
  5829,
  15188,
  6042,
  15088,
  6094,
  14966,
  6001,
  14826,
  5796,
  14678,
  5543,
  14527,
  5287,
  14377,
  4985,
  14133,
  4586,
  13869,
  4257,
  15360,
  1563,
  15360,
  1642,
  15358,
  2076,
  15354,
  2636,
  15341,
  3350,
  15317,
  4019,
  15273,
  4429,
  15203,
  4732,
  15105,
  4911,
  14981,
  4932,
  14836,
  4818,
  14679,
  4621,
  14517,
  4386,
  14359,
  4156,
  14083,
  3795,
  13808,
  3437,
  15360,
  122,
  15360,
  137,
  15358,
  285,
  15355,
  636,
  15344,
  1274,
  15322,
  2177,
  15281,
  2765,
  15215,
  3223,
  15120,
  3451,
  14995,
  3569,
  14846,
  3567,
  14681,
  3466,
  14511,
  3305,
  14344,
  3121,
  14037,
  2800,
  13753,
  2467,
  15360,
  0,
  15360,
  1,
  15359,
  21,
  15355,
  89,
  15346,
  253,
  15325,
  479,
  15287,
  796,
  15225,
  1148,
  15133,
  1492,
  15008,
  1749,
  14856,
  1882,
  14685,
  1886,
  14506,
  1783,
  14324,
  1608,
  13996,
  1398,
  13702,
  1183
]);
let gn = null;
function v0() {
  return gn === null && (gn = new Xu(g0, 16, 16, ui, On), gn.name = "DFG_LUT", gn.minFilter = Gt, gn.magFilter = Gt, gn.wrapS = Dn, gn.wrapT = Dn, gn.generateMipmaps = !1, gn.needsUpdate = !0), gn;
}
class Sc {
  /**
   * Constructs a new WebGL renderer.
   *
   * @param {WebGLRenderer~Options} [parameters] - The configuration parameter.
   */
  constructor(e = {}) {
    const {
      canvas: t = Eu(),
      context: n = null,
      depth: r = !0,
      stencil: s = !1,
      alpha: o = !1,
      antialias: a = !1,
      premultipliedAlpha: c = !0,
      preserveDrawingBuffer: l = !1,
      powerPreference: d = "default",
      failIfMajorPerformanceCaveat: f = !1,
      reversedDepthBuffer: u = !1,
      outputBufferType: m = en
    } = e;
    this.isWebGLRenderer = !0;
    let _;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      _ = n.getContextAttributes().alpha;
    } else
      _ = o;
    const y = m, p = /* @__PURE__ */ new Set([
      Zo,
      $o,
      Ko
    ]), g = /* @__PURE__ */ new Set([
      en,
      En,
      Qi,
      ji,
      Xo,
      Yo
    ]), C = new Uint32Array(4), w = new Int32Array(4), S = new G();
    let M = null, E = null;
    const R = [], v = [];
    let A = null;
    this.domElement = t, this.debug = {
      /**
       * Enables error checking and reporting when shader programs are being compiled.
       * @type {boolean}
       */
      checkShaderErrors: !0,
      /**
       * Callback for custom error reporting.
       * @type {?Function}
       */
      onShaderError: null
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = Sn, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    const O = this;
    let U = !1, D = null, q = null, Y = null, B = null;
    this._outputColorSpace = Zt;
    let W = 0, H = 0, L = null, ne = -1, ie = null;
    const ae = new bt(), oe = new bt();
    let ze = null;
    const Ne = new lt(0);
    let Fe = 0, Z = t.width, ce = t.height, j = 1, Ee = null, me = null;
    const P = new bt(0, 0, Z, ce), tt = new bt(0, 0, Z, ce);
    let Ge = !1;
    const Ye = new sc();
    let He = !1, qe = !1;
    const it = new Rt(), ft = new G(), ht = new bt(), ct = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let ut = !1;
    function Qe() {
      return L === null ? j : 1;
    }
    let I = n;
    function dt(x, z) {
      return t.getContext(x, z);
    }
    try {
      const x = {
        alpha: !0,
        depth: r,
        stencil: s,
        antialias: a,
        premultipliedAlpha: c,
        preserveDrawingBuffer: l,
        powerPreference: d,
        failIfMajorPerformanceCaveat: f
      };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${Wo}`), t.addEventListener("webglcontextlost", pt, !1), t.addEventListener("webglcontextrestored", Q, !1), t.addEventListener("webglcontextcreationerror", pe, !1), I === null) {
        const z = "webgl2";
        if (I = dt(z, x), I === null)
          throw dt(z) ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
      }
    } catch (x) {
      throw at("WebGLRenderer: " + x.message), x;
    }
    let Ze, b, h, T, N, V, ee, re, k, J, le, ve, fe, he, xe, Ce, Oe, F, ue, te, de, ge, se;
    function we() {
      Ze = new vp(I), Ze.init(), de = new l0(I, Ze), b = new cp(I, Ze, e, de), h = new o0(I, Ze), b.reversedDepthBuffer && u && h.buffers.depth.setReversed(!0), q = I.createFramebuffer(), Y = I.createFramebuffer(), B = I.createFramebuffer(), T = new Sp(I), N = new Xm(), V = new a0(I, Ze, h, N, b, de, T), ee = new gp(O), re = new bf(I), ge = new ap(I, re), k = new _p(I, re, T, ge), J = new yp(I, k, re, ge, T), F = new Mp(I, b, V), xe = new up(N), le = new qm(O, ee, Ze, b, ge, xe), ve = new p0(O, N), fe = new Km(), he = new e0(Ze), Oe = new op(O, ee, h, J, _, c), Ce = new s0(O, J, b), se = new m0(I, T, b, h), ue = new lp(I, Ze, T), te = new xp(I, Ze, T), T.programs = le.programs, O.capabilities = b, O.extensions = Ze, O.properties = N, O.renderLists = fe, O.shadowMap = Ce, O.state = h, O.info = T;
    }
    we(), y !== en && (A = new bp(y, t.width, t.height, a, r, s));
    const be = new d0(O, I);
    this.xr = be, this.getContext = function() {
      return I;
    }, this.getContextAttributes = function() {
      return I.getContextAttributes();
    }, this.forceContextLoss = function() {
      const x = Ze.get("WEBGL_lose_context");
      x && x.loseContext();
    }, this.forceContextRestore = function() {
      const x = Ze.get("WEBGL_lose_context");
      x && x.restoreContext();
    }, this.getPixelRatio = function() {
      return j;
    }, this.setPixelRatio = function(x) {
      x !== void 0 && (j = x, this.setSize(Z, ce, !1));
    }, this.getSize = function(x) {
      return x.set(Z, ce);
    }, this.setSize = function(x, z, $ = !0) {
      if (be.isPresenting) {
        Ve("WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      Z = x, ce = z, t.width = Math.floor(x * j), t.height = Math.floor(z * j), $ === !0 && (t.style.width = x + "px", t.style.height = z + "px"), A !== null && A.setSize(t.width, t.height), this.setViewport(0, 0, x, z);
    }, this.getDrawingBufferSize = function(x) {
      return x.set(Z * j, ce * j).floor();
    }, this.setDrawingBufferSize = function(x, z, $) {
      Z = x, ce = z, j = $, t.width = Math.floor(x * $), t.height = Math.floor(z * $), this.setViewport(0, 0, x, z);
    }, this.setEffects = function(x) {
      if (y === en) {
        at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
        return;
      }
      if (x) {
        for (let z = 0; z < x.length; z++)
          if (x[z].isOutputPass === !0) {
            Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
            break;
          }
      }
      A.setEffects(x || []);
    }, this.getCurrentViewport = function(x) {
      return x.copy(ae);
    }, this.getViewport = function(x) {
      return x.copy(P);
    }, this.setViewport = function(x, z, $, X) {
      x.isVector4 ? P.set(x.x, x.y, x.z, x.w) : P.set(x, z, $, X), h.viewport(ae.copy(P).multiplyScalar(j).round());
    }, this.getScissor = function(x) {
      return x.copy(tt);
    }, this.setScissor = function(x, z, $, X) {
      x.isVector4 ? tt.set(x.x, x.y, x.z, x.w) : tt.set(x, z, $, X), h.scissor(oe.copy(tt).multiplyScalar(j).round());
    }, this.getScissorTest = function() {
      return Ge;
    }, this.setScissorTest = function(x) {
      h.setScissorTest(Ge = x);
    }, this.setOpaqueSort = function(x) {
      Ee = x;
    }, this.setTransparentSort = function(x) {
      me = x;
    }, this.getClearColor = function(x) {
      return x.copy(Oe.getClearColor());
    }, this.setClearColor = function() {
      Oe.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Oe.getClearAlpha();
    }, this.setClearAlpha = function() {
      Oe.setClearAlpha(...arguments);
    }, this.clear = function(x = !0, z = !0, $ = !0) {
      let X = 0;
      if (x) {
        let K = !1;
        if (L !== null) {
          const ye = L.texture.format;
          K = p.has(ye);
        }
        if (K) {
          const ye = L.texture.type, Ae = g.has(ye), Me = Oe.getClearColor(), Re = Oe.getClearAlpha(), Pe = Me.r, $e = Me.g, je = Me.b;
          Ae ? (C[0] = Pe, C[1] = $e, C[2] = je, C[3] = Re, I.clearBufferuiv(I.COLOR, 0, C)) : (w[0] = Pe, w[1] = $e, w[2] = je, w[3] = Re, I.clearBufferiv(I.COLOR, 0, w));
        } else
          X |= I.COLOR_BUFFER_BIT;
      }
      z && (X |= I.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(!0)), $ && (X |= I.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), X !== 0 && I.clear(X);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.setNodesHandler = function(x) {
      x.setRenderer(this), D = x;
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", pt, !1), t.removeEventListener("webglcontextrestored", Q, !1), t.removeEventListener("webglcontextcreationerror", pe, !1), Oe.dispose(), fe.dispose(), he.dispose(), N.dispose(), ee.dispose(), J.dispose(), ge.dispose(), se.dispose(), le.dispose(), be.dispose(), be.removeEventListener("sessionstart", Mt), be.removeEventListener("sessionend", Ie), yt.stop();
    };
    function pt(x) {
      x.preventDefault(), xa("WebGLRenderer: Context Lost."), U = !0;
    }
    function Q() {
      xa("WebGLRenderer: Context Restored."), U = !1;
      const x = T.autoReset, z = Ce.enabled, $ = Ce.autoUpdate, X = Ce.needsUpdate, K = Ce.type;
      we(), T.autoReset = x, Ce.enabled = z, Ce.autoUpdate = $, Ce.needsUpdate = X, Ce.type = K;
    }
    function pe(x) {
      at("WebGLRenderer: A WebGL context could not be created. Reason: ", x.statusMessage);
    }
    function Se(x) {
      const z = x.target;
      z.removeEventListener("dispose", Se), Le(z);
    }
    function Le(x) {
      rt(x), N.remove(x);
    }
    function rt(x) {
      const z = N.get(x).programs;
      z !== void 0 && (z.forEach(function($) {
        le.releaseProgram($);
      }), x.isShaderMaterial && le.releaseShaderCache(x));
    }
    this.renderBufferDirect = function(x, z, $, X, K, ye) {
      z === null && (z = ct);
      const Ae = K.isMesh && K.matrixWorld.determinantAffine() < 0, Me = Oc(x, z, $, X, K);
      h.setMaterial(X, Ae);
      let Re = $.index, Pe = 1;
      if (X.wireframe === !0) {
        if (Re = k.getWireframeAttribute($), Re === void 0) return;
        Pe = 2;
      }
      const $e = $.drawRange, je = $.attributes.position;
      let De = $e.start * Pe, vt = ($e.start + $e.count) * Pe;
      ye !== null && (De = Math.max(De, ye.start * Pe), vt = Math.min(vt, (ye.start + ye.count) * Pe)), Re !== null ? (De = Math.max(De, 0), vt = Math.min(vt, Re.count)) : je != null && (De = Math.max(De, 0), vt = Math.min(vt, je.count));
      const At = vt - De;
      if (At < 0 || At === 1 / 0) return;
      ge.setup(K, X, Me, $, Re);
      let Et, _t = ue;
      if (Re !== null && (Et = re.get(Re), _t = te, _t.setIndex(Et)), K.isMesh)
        X.wireframe === !0 ? (h.setLineWidth(X.wireframeLinewidth * Qe()), _t.setMode(I.LINES)) : _t.setMode(I.TRIANGLES);
      else if (K.isLine) {
        let Ot = X.linewidth;
        Ot === void 0 && (Ot = 1), h.setLineWidth(Ot * Qe()), K.isLineSegments ? _t.setMode(I.LINES) : K.isLineLoop ? _t.setMode(I.LINE_LOOP) : _t.setMode(I.LINE_STRIP);
      } else K.isPoints ? _t.setMode(I.POINTS) : K.isSprite && _t.setMode(I.TRIANGLES);
      if (K.isBatchedMesh)
        if (Ze.get("WEBGL_multi_draw"))
          _t.renderMultiDraw(K._multiDrawStarts, K._multiDrawCounts, K._multiDrawCount);
        else {
          const Ot = K._multiDrawStarts, Te = K._multiDrawCounts, Xt = K._multiDrawCount, ot = Re ? re.get(Re).bytesPerElement : 1, Qt = N.get(X).currentProgram.getUniforms();
          for (let pn = 0; pn < Xt; pn++)
            Qt.setValue(I, "_gl_DrawID", pn), _t.render(Ot[pn] / ot, Te[pn]);
        }
      else if (K.isInstancedMesh)
        _t.renderInstances(De, At, K.count);
      else if ($.isInstancedBufferGeometry) {
        const Ot = $._maxInstanceCount !== void 0 ? $._maxInstanceCount : 1 / 0, Te = Math.min($.instanceCount, Ot);
        _t.renderInstances(De, At, Te);
      } else
        _t.render(De, At);
    };
    function ke(x, z, $) {
      x.transparent === !0 && x.side === Ln && x.forceSinglePass === !1 ? (x.side = qt, x.needsUpdate = !0, rr(x, z, $), x.side = Fn, x.needsUpdate = !0, rr(x, z, $), x.side = Ln) : rr(x, z, $);
    }
    this.compile = function(x, z, $ = null) {
      $ === null && ($ = x), E = he.get($), E.init(z), v.push(E), $.traverseVisible(function(K) {
        K.isLight && K.layers.test(z.layers) && (E.pushLight(K), K.castShadow && E.pushShadow(K));
      }), x !== $ && x.traverseVisible(function(K) {
        K.isLight && K.layers.test(z.layers) && (E.pushLight(K), K.castShadow && E.pushShadow(K));
      }), E.setupLights();
      const X = /* @__PURE__ */ new Set();
      return x.traverse(function(K) {
        if (!(K.isMesh || K.isPoints || K.isLine || K.isSprite))
          return;
        const ye = K.material;
        if (ye)
          if (Array.isArray(ye))
            for (let Ae = 0; Ae < ye.length; Ae++) {
              const Me = ye[Ae];
              ke(Me, $, K), X.add(Me);
            }
          else
            ke(ye, $, K), X.add(ye);
      }), E = v.pop(), X;
    }, this.compileAsync = function(x, z, $ = null) {
      const X = this.compile(x, z, $);
      return new Promise((K) => {
        function ye() {
          if (X.forEach(function(Ae) {
            N.get(Ae).currentProgram.isReady() && X.delete(Ae);
          }), X.size === 0) {
            K(x);
            return;
          }
          setTimeout(ye, 10);
        }
        Ze.get("KHR_parallel_shader_compile") !== null ? ye() : setTimeout(ye, 10);
      });
    };
    let Ke = null;
    function gt(x) {
      Ke && Ke(x);
    }
    function Mt() {
      yt.stop();
    }
    function Ie() {
      yt.start();
    }
    const yt = new dc();
    yt.setAnimationLoop(gt), typeof self < "u" && yt.setContext(self), this.setAnimationLoop = function(x) {
      Ke = x, be.setAnimationLoop(x), x === null ? yt.stop() : yt.start();
    }, be.addEventListener("sessionstart", Mt), be.addEventListener("sessionend", Ie), this.render = function(x, z) {
      if (z !== void 0 && z.isCamera !== !0) {
        at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (U === !0) return;
      D !== null && D.renderStart(x, z);
      const $ = be.enabled === !0 && be.isPresenting === !0, X = A !== null && (L === null || $) && A.begin(O, L);
      if (x.matrixWorldAutoUpdate === !0 && x.updateMatrixWorld(), z.parent === null && z.matrixWorldAutoUpdate === !0 && z.updateMatrixWorld(), be.enabled === !0 && be.isPresenting === !0 && (A === null || A.isCompositing() === !1) && (be.cameraAutoUpdate === !0 && be.updateCamera(z), z = be.getCamera()), x.isScene === !0 && x.onBeforeRender(O, x, z, L), E = he.get(x, v.length), E.init(z), E.state.textureUnits = V.getTextureUnits(), v.push(E), it.multiplyMatrices(z.projectionMatrix, z.matrixWorldInverse), Ye.setFromProjectionMatrix(it, xn, z.reversedDepth), qe = this.localClippingEnabled, He = xe.init(this.clippingPlanes, qe), M = fe.get(x, R.length), M.init(), R.push(M), be.enabled === !0 && be.isPresenting === !0) {
        const Ae = O.xr.getDepthSensingMesh();
        Ae !== null && Nt(Ae, z, -1 / 0, O.sortObjects);
      }
      Nt(x, z, 0, O.sortObjects), M.finish(), O.sortObjects === !0 && M.sort(Ee, me, z.reversedDepth), ut = be.enabled === !1 || be.isPresenting === !1 || be.hasDepthSensing() === !1, ut && Oe.addToRenderList(M, x), this.info.render.frame++, this.info.autoReset === !0 && this.info.reset(), He === !0 && xe.beginShadows();
      const K = E.state.shadowsArray;
      if (Ce.render(K, x, z), He === !0 && xe.endShadows(), (X && A.hasRenderPass()) === !1) {
        const Ae = M.opaque, Me = M.transmissive;
        if (E.setupLights(), z.isArrayCamera) {
          const Re = z.cameras;
          if (Me.length > 0)
            for (let Pe = 0, $e = Re.length; Pe < $e; Pe++) {
              const je = Re[Pe];
              Be(Ae, Me, x, je);
            }
          ut && Oe.render(x);
          for (let Pe = 0, $e = Re.length; Pe < $e; Pe++) {
            const je = Re[Pe];
            Tt(M, x, je, je.viewport);
          }
        } else
          Me.length > 0 && Be(Ae, Me, x, z), ut && Oe.render(x), Tt(M, x, z);
      }
      L !== null && H === 0 && (V.updateMultisampleRenderTarget(L), V.updateRenderTargetMipmap(L)), X && A.end(O), x.isScene === !0 && x.onAfterRender(O, x, z), ge.resetDefaultState(), ne = -1, ie = null, v.pop(), v.length > 0 ? (E = v[v.length - 1], V.setTextureUnits(E.state.textureUnits), He === !0 && xe.setGlobalState(O.clippingPlanes, E.state.camera)) : E = null, R.pop(), R.length > 0 ? M = R[R.length - 1] : M = null, D !== null && D.renderEnd();
    };
    function Nt(x, z, $, X) {
      if (x.visible === !1) return;
      if (x.layers.test(z.layers)) {
        if (x.isGroup)
          $ = x.renderOrder;
        else if (x.isLOD)
          x.autoUpdate === !0 && x.update(z);
        else if (x.isLightProbeGrid)
          E.pushLightProbeGrid(x);
        else if (x.isLight)
          E.pushLight(x), x.castShadow && E.pushShadow(x);
        else if (x.isSprite) {
          if (!x.frustumCulled || Ye.intersectsSprite(x)) {
            X && ht.setFromMatrixPosition(x.matrixWorld).applyMatrix4(it);
            const Ae = J.update(x), Me = x.material;
            Me.visible && M.push(x, Ae, Me, $, ht.z, null);
          }
        } else if ((x.isMesh || x.isLine || x.isPoints) && (!x.frustumCulled || Ye.intersectsObject(x))) {
          const Ae = J.update(x), Me = x.material;
          if (X && (x.boundingSphere !== void 0 ? (x.boundingSphere === null && x.computeBoundingSphere(), ht.copy(x.boundingSphere.center)) : (Ae.boundingSphere === null && Ae.computeBoundingSphere(), ht.copy(Ae.boundingSphere.center)), ht.applyMatrix4(x.matrixWorld).applyMatrix4(it)), Array.isArray(Me)) {
            const Re = Ae.groups;
            for (let Pe = 0, $e = Re.length; Pe < $e; Pe++) {
              const je = Re[Pe], De = Me[je.materialIndex];
              De && De.visible && M.push(x, Ae, De, $, ht.z, je);
            }
          } else Me.visible && M.push(x, Ae, Me, $, ht.z, null);
        }
      }
      const ye = x.children;
      for (let Ae = 0, Me = ye.length; Ae < Me; Ae++)
        Nt(ye[Ae], z, $, X);
    }
    function Tt(x, z, $, X) {
      const { opaque: K, transmissive: ye, transparent: Ae } = x;
      E.setupLightsView($), He === !0 && xe.setGlobalState(O.clippingPlanes, $), X && h.viewport(ae.copy(X)), K.length > 0 && Ft(K, z, $), ye.length > 0 && Ft(ye, z, $), Ae.length > 0 && Ft(Ae, z, $), h.buffers.depth.setTest(!0), h.buffers.depth.setMask(!0), h.buffers.color.setMask(!0), h.setPolygonOffset(!1);
    }
    function Be(x, z, $, X) {
      if (($.isScene === !0 ? $.overrideMaterial : null) !== null)
        return;
      if (E.state.transmissionRenderTarget[X.id] === void 0) {
        const De = Ze.has("EXT_color_buffer_half_float") || Ze.has("EXT_color_buffer_float");
        E.state.transmissionRenderTarget[X.id] = new Mn(1, 1, {
          generateMipmaps: !0,
          type: De ? On : en,
          minFilter: oi,
          samples: Math.max(4, b.samples),
          // to avoid feedback loops, the transmission render target requires a resolve, see #26177
          stencilBuffer: s,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          colorSpace: st.workingColorSpace
        });
      }
      const ye = E.state.transmissionRenderTarget[X.id], Ae = X.viewport || ae;
      ye.setSize(Ae.z * O.transmissionResolutionScale, Ae.w * O.transmissionResolutionScale);
      const Me = O.getRenderTarget(), Re = O.getActiveCubeFace(), Pe = O.getActiveMipmapLevel();
      O.setRenderTarget(ye), O.getClearColor(Ne), Fe = O.getClearAlpha(), Fe < 1 && O.setClearColor(16777215, 0.5), O.clear(), ut && Oe.render($);
      const $e = O.toneMapping;
      O.toneMapping = Sn;
      const je = X.viewport;
      if (X.viewport !== void 0 && (X.viewport = void 0), E.setupLightsView(X), He === !0 && xe.setGlobalState(O.clippingPlanes, X), Ft(x, $, X), V.updateMultisampleRenderTarget(ye), V.updateRenderTargetMipmap(ye), Ze.has("WEBGL_multisampled_render_to_texture") === !1) {
        let De = !1;
        for (let vt = 0, At = z.length; vt < At; vt++) {
          const Et = z[vt], { object: _t, geometry: Ot, material: Te, group: Xt } = Et;
          if (Te.side === Ln && _t.layers.test(X.layers)) {
            const ot = Te.side;
            Te.side = qt, Te.needsUpdate = !0, zi(_t, $, X, Ot, Te, Xt), Te.side = ot, Te.needsUpdate = !0, De = !0;
          }
        }
        De === !0 && (V.updateMultisampleRenderTarget(ye), V.updateRenderTargetMipmap(ye));
      }
      O.setRenderTarget(Me, Re, Pe), O.setClearColor(Ne, Fe), je !== void 0 && (X.viewport = je), O.toneMapping = $e;
    }
    function Ft(x, z, $) {
      const X = z.isScene === !0 ? z.overrideMaterial : null;
      for (let K = 0, ye = x.length; K < ye; K++) {
        const Ae = x[K], { object: Me, geometry: Re, group: Pe } = Ae;
        let $e = Ae.material;
        $e.allowOverride === !0 && X !== null && ($e = X), Me.layers.test($.layers) && zi(Me, z, $, Re, $e, Pe);
      }
    }
    function zi(x, z, $, X, K, ye) {
      x.onBeforeRender(O, z, $, X, K, ye), x.modelViewMatrix.multiplyMatrices($.matrixWorldInverse, x.matrixWorld), x.normalMatrix.getNormalMatrix(x.modelViewMatrix), K.onBeforeRender(O, z, $, X, x, ye), K.transparent === !0 && K.side === Ln && K.forceSinglePass === !1 ? (K.side = qt, K.needsUpdate = !0, O.renderBufferDirect($, z, X, K, x, ye), K.side = Fn, K.needsUpdate = !0, O.renderBufferDirect($, z, X, K, x, ye), K.side = Ln) : O.renderBufferDirect($, z, X, K, x, ye), x.onAfterRender(O, z, $, X, K, ye);
    }
    function rr(x, z, $) {
      z.isScene !== !0 && (z = ct);
      const X = N.get(x), K = E.state.lights, ye = E.state.shadowsArray, Ae = K.state.version, Me = le.getParameters(x, K.state, ye, z, $, E.state.lightProbeGridArray), Re = le.getProgramCacheKey(Me);
      let Pe = X.programs;
      X.environment = x.isMeshStandardMaterial || x.isMeshLambertMaterial || x.isMeshPhongMaterial ? z.environment : null, X.fog = z.fog;
      const $e = x.isMeshStandardMaterial || x.isMeshLambertMaterial && !x.envMap || x.isMeshPhongMaterial && !x.envMap;
      X.envMap = ee.get(x.envMap || X.environment, $e), X.envMapRotation = X.environment !== null && x.envMap === null ? z.environmentRotation : x.envMapRotation, Pe === void 0 && (x.addEventListener("dispose", Se), Pe = /* @__PURE__ */ new Map(), X.programs = Pe);
      let je = Pe.get(Re);
      if (je !== void 0) {
        if (X.currentProgram === je && X.lightsStateVersion === Ae)
          return ca(x, Me), je;
      } else
        Me.uniforms = le.getUniforms(x), D !== null && x.isNodeMaterial && D.build(x, $, Me), x.onBeforeCompile(Me, O), je = le.acquireProgram(Me, Re), Pe.set(Re, je), X.uniforms = Me.uniforms;
      const De = X.uniforms;
      return (!x.isShaderMaterial && !x.isRawShaderMaterial || x.clipping === !0) && (De.clippingPlanes = xe.uniform), ca(x, Me), X.needsLights = zc(x), X.lightsStateVersion = Ae, X.needsLights && (De.ambientLightColor.value = K.state.ambient, De.lightProbe.value = K.state.probe, De.directionalLights.value = K.state.directional, De.directionalLightShadows.value = K.state.directionalShadow, De.spotLights.value = K.state.spot, De.spotLightShadows.value = K.state.spotShadow, De.rectAreaLights.value = K.state.rectArea, De.ltc_1.value = K.state.rectAreaLTC1, De.ltc_2.value = K.state.rectAreaLTC2, De.pointLights.value = K.state.point, De.pointLightShadows.value = K.state.pointShadow, De.hemisphereLights.value = K.state.hemi, De.directionalShadowMatrix.value = K.state.directionalShadowMatrix, De.spotLightMatrix.value = K.state.spotLightMatrix, De.spotLightMap.value = K.state.spotLightMap, De.pointShadowMatrix.value = K.state.pointShadowMatrix), X.lightProbeGrid = E.state.lightProbeGridArray.length > 0, X.currentProgram = je, X.uniformsList = null, je;
    }
    function la(x) {
      if (x.uniformsList === null) {
        const z = x.currentProgram.getUniforms();
        x.uniformsList = Gr.seqWithValue(z.seq, x.uniforms);
      }
      return x.uniformsList;
    }
    function ca(x, z) {
      const $ = N.get(x);
      $.outputColorSpace = z.outputColorSpace, $.batching = z.batching, $.batchingColor = z.batchingColor, $.instancing = z.instancing, $.instancingColor = z.instancingColor, $.instancingMorph = z.instancingMorph, $.skinning = z.skinning, $.morphTargets = z.morphTargets, $.morphNormals = z.morphNormals, $.morphColors = z.morphColors, $.morphTargetsCount = z.morphTargetsCount, $.numClippingPlanes = z.numClippingPlanes, $.numIntersection = z.numClipIntersection, $.vertexAlphas = z.vertexAlphas, $.vertexTangents = z.vertexTangents, $.toneMapping = z.toneMapping;
    }
    function Fc(x, z) {
      if (x.length === 0) return null;
      if (x.length === 1)
        return x[0].texture !== null ? x[0] : null;
      S.setFromMatrixPosition(z.matrixWorld);
      for (let $ = 0, X = x.length; $ < X; $++) {
        const K = x[$];
        if (K.texture !== null && K.boundingBox.containsPoint(S)) return K;
      }
      return null;
    }
    function Oc(x, z, $, X, K) {
      z.isScene !== !0 && (z = ct), V.resetTextureUnits();
      const ye = z.fog, Ae = X.isMeshStandardMaterial || X.isMeshLambertMaterial || X.isMeshPhongMaterial ? z.environment : null, Me = L === null ? O.outputColorSpace : L.isXRRenderTarget === !0 ? L.texture.colorSpace : st.workingColorSpace, Re = X.isMeshStandardMaterial || X.isMeshLambertMaterial && !X.envMap || X.isMeshPhongMaterial && !X.envMap, Pe = ee.get(X.envMap || Ae, Re), $e = X.vertexColors === !0 && !!$.attributes.color && $.attributes.color.itemSize === 4, je = !!$.attributes.tangent && (!!X.normalMap || X.anisotropy > 0), De = !!$.morphAttributes.position, vt = !!$.morphAttributes.normal, At = !!$.morphAttributes.color;
      let Et = Sn;
      X.toneMapped && (L === null || L.isXRRenderTarget === !0) && (Et = O.toneMapping);
      const _t = $.morphAttributes.position || $.morphAttributes.normal || $.morphAttributes.color, Ot = _t !== void 0 ? _t.length : 0, Te = N.get(X), Xt = E.state.lights;
      if (He === !0 && (qe === !0 || x !== ie)) {
        const St = x === ie && X.id === ne;
        xe.setState(X, x, St);
      }
      let ot = !1;
      X.version === Te.__version ? (Te.needsLights && Te.lightsStateVersion !== Xt.state.version || Te.outputColorSpace !== Me || K.isBatchedMesh && Te.batching === !1 || !K.isBatchedMesh && Te.batching === !0 || K.isBatchedMesh && Te.batchingColor === !0 && K.colorTexture === null || K.isBatchedMesh && Te.batchingColor === !1 && K.colorTexture !== null || K.isInstancedMesh && Te.instancing === !1 || !K.isInstancedMesh && Te.instancing === !0 || K.isSkinnedMesh && Te.skinning === !1 || !K.isSkinnedMesh && Te.skinning === !0 || K.isInstancedMesh && Te.instancingColor === !0 && K.instanceColor === null || K.isInstancedMesh && Te.instancingColor === !1 && K.instanceColor !== null || K.isInstancedMesh && Te.instancingMorph === !0 && K.morphTexture === null || K.isInstancedMesh && Te.instancingMorph === !1 && K.morphTexture !== null || Te.envMap !== Pe || X.fog === !0 && Te.fog !== ye || Te.numClippingPlanes !== void 0 && (Te.numClippingPlanes !== xe.numPlanes || Te.numIntersection !== xe.numIntersection) || Te.vertexAlphas !== $e || Te.vertexTangents !== je || Te.morphTargets !== De || Te.morphNormals !== vt || Te.morphColors !== At || Te.toneMapping !== Et || Te.morphTargetsCount !== Ot || !!Te.lightProbeGrid != E.state.lightProbeGridArray.length > 0) && (ot = !0) : (ot = !0, Te.__version = X.version);
      let Qt = Te.currentProgram;
      ot === !0 && (Qt = rr(X, z, K), D && X.isNodeMaterial && D.onUpdateProgram(X, Qt, Te));
      let pn = !1, zn = !1, hi = !1;
      const xt = Qt.getUniforms(), wt = Te.uniforms;
      if (h.useProgram(Qt.program) && (pn = !0, zn = !0, hi = !0), X.id !== ne && (ne = X.id, zn = !0), Te.needsLights) {
        const St = Fc(E.state.lightProbeGridArray, K);
        Te.lightProbeGrid !== St && (Te.lightProbeGrid = St, zn = !0);
      }
      if (pn || ie !== x) {
        h.buffers.depth.getReversed() && x.reversedDepth !== !0 && (x._reversedDepth = !0, x.updateProjectionMatrix()), xt.setValue(I, "projectionMatrix", x.projectionMatrix), xt.setValue(I, "viewMatrix", x.matrixWorldInverse);
        const Vn = xt.map.cameraPosition;
        Vn !== void 0 && Vn.setValue(I, ft.setFromMatrixPosition(x.matrixWorld)), b.logarithmicDepthBuffer && xt.setValue(
          I,
          "logDepthBufFC",
          2 / (Math.log(x.far + 1) / Math.LN2)
        ), (X.isMeshPhongMaterial || X.isMeshToonMaterial || X.isMeshLambertMaterial || X.isMeshBasicMaterial || X.isMeshStandardMaterial || X.isShaderMaterial) && xt.setValue(I, "isOrthographic", x.isOrthographicCamera === !0), ie !== x && (ie = x, zn = !0, hi = !0);
      }
      if (Te.needsLights && (Xt.state.directionalShadowMap.length > 0 && xt.setValue(I, "directionalShadowMap", Xt.state.directionalShadowMap, V), Xt.state.spotShadowMap.length > 0 && xt.setValue(I, "spotShadowMap", Xt.state.spotShadowMap, V), Xt.state.pointShadowMap.length > 0 && xt.setValue(I, "pointShadowMap", Xt.state.pointShadowMap, V)), K.isSkinnedMesh) {
        xt.setOptional(I, K, "bindMatrix"), xt.setOptional(I, K, "bindMatrixInverse");
        const St = K.skeleton;
        St && (St.boneTexture === null && St.computeBoneTexture(), xt.setValue(I, "boneTexture", St.boneTexture, V));
      }
      K.isBatchedMesh && (xt.setOptional(I, K, "batchingTexture"), xt.setValue(I, "batchingTexture", K._matricesTexture, V), xt.setOptional(I, K, "batchingIdTexture"), xt.setValue(I, "batchingIdTexture", K._indirectTexture, V), xt.setOptional(I, K, "batchingColorTexture"), K._colorsTexture !== null && xt.setValue(I, "batchingColorTexture", K._colorsTexture, V));
      const Gn = $.morphAttributes;
      if ((Gn.position !== void 0 || Gn.normal !== void 0 || Gn.color !== void 0) && F.update(K, $, Qt), (zn || Te.receiveShadow !== K.receiveShadow) && (Te.receiveShadow = K.receiveShadow, xt.setValue(I, "receiveShadow", K.receiveShadow)), (X.isMeshStandardMaterial || X.isMeshLambertMaterial || X.isMeshPhongMaterial) && X.envMap === null && z.environment !== null && (wt.envMapIntensity.value = z.environmentIntensity), wt.dfgLUT !== void 0 && (wt.dfgLUT.value = v0()), zn) {
        if (xt.setValue(I, "toneMappingExposure", O.toneMappingExposure), Te.needsLights && Bc(wt, hi), ye && X.fog === !0 && ve.refreshFogUniforms(wt, ye), ve.refreshMaterialUniforms(wt, X, j, ce, E.state.transmissionRenderTarget[x.id]), Te.needsLights && Te.lightProbeGrid) {
          const St = Te.lightProbeGrid;
          wt.probesSH.value = St.texture, wt.probesMin.value.copy(St.boundingBox.min), wt.probesMax.value.copy(St.boundingBox.max), wt.probesResolution.value.copy(St.resolution);
        }
        Gr.upload(I, la(Te), wt, V);
      }
      if (X.isShaderMaterial && X.uniformsNeedUpdate === !0 && (Gr.upload(I, la(Te), wt, V), X.uniformsNeedUpdate = !1), X.isSpriteMaterial && xt.setValue(I, "center", K.center), xt.setValue(I, "modelViewMatrix", K.modelViewMatrix), xt.setValue(I, "normalMatrix", K.normalMatrix), xt.setValue(I, "modelMatrix", K.matrixWorld), X.uniformsGroups !== void 0) {
        const St = X.uniformsGroups;
        for (let Vn = 0, pi = St.length; Vn < pi; Vn++) {
          const ua = St[Vn];
          se.update(ua, Qt), se.bind(ua, Qt);
        }
      }
      return Qt;
    }
    function Bc(x, z) {
      x.ambientLightColor.needsUpdate = z, x.lightProbe.needsUpdate = z, x.directionalLights.needsUpdate = z, x.directionalLightShadows.needsUpdate = z, x.pointLights.needsUpdate = z, x.pointLightShadows.needsUpdate = z, x.spotLights.needsUpdate = z, x.spotLightShadows.needsUpdate = z, x.rectAreaLights.needsUpdate = z, x.hemisphereLights.needsUpdate = z;
    }
    function zc(x) {
      return x.isMeshLambertMaterial || x.isMeshToonMaterial || x.isMeshPhongMaterial || x.isMeshStandardMaterial || x.isShadowMaterial || x.isShaderMaterial && x.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return W;
    }, this.getActiveMipmapLevel = function() {
      return H;
    }, this.getRenderTarget = function() {
      return L;
    }, this.setRenderTargetTextures = function(x, z, $) {
      const X = N.get(x);
      X.__autoAllocateDepthBuffer = x.resolveDepthBuffer === !1, X.__autoAllocateDepthBuffer === !1 && (X.__useRenderToTexture = !1), N.get(x.texture).__webglTexture = z, N.get(x.depthTexture).__webglTexture = X.__autoAllocateDepthBuffer ? void 0 : $, X.__hasExternalTextures = !0;
    }, this.setRenderTargetFramebuffer = function(x, z) {
      const $ = N.get(x);
      $.__webglFramebuffer = z, $.__useDefaultFramebuffer = z === void 0;
    }, this.setRenderTarget = function(x, z = 0, $ = 0) {
      L = x, W = z, H = $;
      let X = null, K = !1, ye = !1;
      if (x) {
        const Me = N.get(x);
        if (Me.__useDefaultFramebuffer !== void 0) {
          h.bindFramebuffer(I.FRAMEBUFFER, Me.__webglFramebuffer), ae.copy(x.viewport), oe.copy(x.scissor), ze = x.scissorTest, h.viewport(ae), h.scissor(oe), h.setScissorTest(ze), ne = -1;
          return;
        } else if (Me.__webglFramebuffer === void 0)
          V.setupRenderTarget(x);
        else if (Me.__hasExternalTextures)
          V.rebindTextures(x, N.get(x.texture).__webglTexture, N.get(x.depthTexture).__webglTexture);
        else if (x.depthBuffer) {
          const $e = x.depthTexture;
          if (Me.__boundDepthTexture !== $e) {
            if ($e !== null && N.has($e) && (x.width !== $e.image.width || x.height !== $e.image.height))
              throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
            V.setupDepthRenderbuffer(x);
          }
        }
        const Re = x.texture;
        (Re.isData3DTexture || Re.isDataArrayTexture || Re.isCompressedArrayTexture) && (ye = !0);
        const Pe = N.get(x).__webglFramebuffer;
        x.isWebGLCubeRenderTarget ? (Array.isArray(Pe[z]) ? X = Pe[z][$] : X = Pe[z], K = !0) : x.samples > 0 && V.useMultisampledRTT(x) === !1 ? X = N.get(x).__webglMultisampledFramebuffer : Array.isArray(Pe) ? X = Pe[$] : X = Pe, ae.copy(x.viewport), oe.copy(x.scissor), ze = x.scissorTest;
      } else
        ae.copy(P).multiplyScalar(j).floor(), oe.copy(tt).multiplyScalar(j).floor(), ze = Ge;
      if ($ !== 0 && (X = q), h.bindFramebuffer(I.FRAMEBUFFER, X) && h.drawBuffers(x, X), h.viewport(ae), h.scissor(oe), h.setScissorTest(ze), K) {
        const Me = N.get(x.texture);
        I.framebufferTexture2D(I.FRAMEBUFFER, I.COLOR_ATTACHMENT0, I.TEXTURE_CUBE_MAP_POSITIVE_X + z, Me.__webglTexture, $);
      } else if (ye) {
        const Me = z;
        for (let Re = 0; Re < x.textures.length; Re++) {
          const Pe = N.get(x.textures[Re]);
          I.framebufferTextureLayer(I.FRAMEBUFFER, I.COLOR_ATTACHMENT0 + Re, Pe.__webglTexture, $, Me);
        }
      } else if (x !== null && $ !== 0) {
        const Me = N.get(x.texture);
        I.framebufferTexture2D(I.FRAMEBUFFER, I.COLOR_ATTACHMENT0, I.TEXTURE_2D, Me.__webglTexture, $);
      }
      ne = -1;
    }, this.readRenderTargetPixels = function(x, z, $, X, K, ye, Ae, Me = 0) {
      if (!(x && x.isWebGLRenderTarget)) {
        at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Re = N.get(x).__webglFramebuffer;
      if (x.isWebGLCubeRenderTarget && Ae !== void 0 && (Re = Re[Ae]), Re) {
        h.bindFramebuffer(I.FRAMEBUFFER, Re);
        try {
          const Pe = x.textures[Me], $e = Pe.format, je = Pe.type;
          if (x.textures.length > 1 && I.readBuffer(I.COLOR_ATTACHMENT0 + Me), !b.textureFormatReadable($e)) {
            at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!b.textureTypeReadable(je)) {
            at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          z >= 0 && z <= x.width - X && $ >= 0 && $ <= x.height - K && I.readPixels(z, $, X, K, de.convert($e), de.convert(je), ye);
        } finally {
          const Pe = L !== null ? N.get(L).__webglFramebuffer : null;
          h.bindFramebuffer(I.FRAMEBUFFER, Pe);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(x, z, $, X, K, ye, Ae, Me = 0) {
      if (!(x && x.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Re = N.get(x).__webglFramebuffer;
      if (x.isWebGLCubeRenderTarget && Ae !== void 0 && (Re = Re[Ae]), Re)
        if (z >= 0 && z <= x.width - X && $ >= 0 && $ <= x.height - K) {
          h.bindFramebuffer(I.FRAMEBUFFER, Re);
          const Pe = x.textures[Me], $e = Pe.format, je = Pe.type;
          if (x.textures.length > 1 && I.readBuffer(I.COLOR_ATTACHMENT0 + Me), !b.textureFormatReadable($e))
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
          if (!b.textureTypeReadable(je))
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
          const De = I.createBuffer();
          I.bindBuffer(I.PIXEL_PACK_BUFFER, De), I.bufferData(I.PIXEL_PACK_BUFFER, ye.byteLength, I.STREAM_READ), I.readPixels(z, $, X, K, de.convert($e), de.convert(je), 0);
          const vt = L !== null ? N.get(L).__webglFramebuffer : null;
          h.bindFramebuffer(I.FRAMEBUFFER, vt);
          const At = I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return I.flush(), await bu(I, At, 4), I.bindBuffer(I.PIXEL_PACK_BUFFER, De), I.getBufferSubData(I.PIXEL_PACK_BUFFER, 0, ye), I.deleteBuffer(De), I.deleteSync(At), ye;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(x, z = null, $ = 0) {
      const X = Math.pow(2, -$), K = Math.floor(x.image.width * X), ye = Math.floor(x.image.height * X), Ae = z !== null ? z.x : 0, Me = z !== null ? z.y : 0;
      V.setTexture2D(x, 0), I.copyTexSubImage2D(I.TEXTURE_2D, $, 0, 0, Ae, Me, K, ye), h.unbindTexture();
    }, this.copyTextureToTexture = function(x, z, $ = null, X = null, K = 0, ye = 0) {
      let Ae, Me, Re, Pe, $e, je, De, vt, At;
      const Et = x.isCompressedTexture ? x.mipmaps[ye] : x.image;
      if ($ !== null)
        Ae = $.max.x - $.min.x, Me = $.max.y - $.min.y, Re = $.isBox3 ? $.max.z - $.min.z : 1, Pe = $.min.x, $e = $.min.y, je = $.isBox3 ? $.min.z : 0;
      else {
        const wt = Math.pow(2, -K);
        Ae = Math.floor(Et.width * wt), Me = Math.floor(Et.height * wt), x.isDataArrayTexture ? Re = Et.depth : x.isData3DTexture ? Re = Math.floor(Et.depth * wt) : Re = 1, Pe = 0, $e = 0, je = 0;
      }
      X !== null ? (De = X.x, vt = X.y, At = X.z) : (De = 0, vt = 0, At = 0);
      const _t = de.convert(z.format), Ot = de.convert(z.type);
      let Te;
      z.isData3DTexture ? (V.setTexture3D(z, 0), Te = I.TEXTURE_3D) : z.isDataArrayTexture || z.isCompressedArrayTexture ? (V.setTexture2DArray(z, 0), Te = I.TEXTURE_2D_ARRAY) : (V.setTexture2D(z, 0), Te = I.TEXTURE_2D), h.activeTexture(I.TEXTURE0), h.pixelStorei(I.UNPACK_FLIP_Y_WEBGL, z.flipY), h.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL, z.premultiplyAlpha), h.pixelStorei(I.UNPACK_ALIGNMENT, z.unpackAlignment);
      const Xt = h.getParameter(I.UNPACK_ROW_LENGTH), ot = h.getParameter(I.UNPACK_IMAGE_HEIGHT), Qt = h.getParameter(I.UNPACK_SKIP_PIXELS), pn = h.getParameter(I.UNPACK_SKIP_ROWS), zn = h.getParameter(I.UNPACK_SKIP_IMAGES);
      h.pixelStorei(I.UNPACK_ROW_LENGTH, Et.width), h.pixelStorei(I.UNPACK_IMAGE_HEIGHT, Et.height), h.pixelStorei(I.UNPACK_SKIP_PIXELS, Pe), h.pixelStorei(I.UNPACK_SKIP_ROWS, $e), h.pixelStorei(I.UNPACK_SKIP_IMAGES, je);
      const hi = x.isDataArrayTexture || x.isData3DTexture, xt = z.isDataArrayTexture || z.isData3DTexture;
      if (x.isDepthTexture) {
        const wt = N.get(x), Gn = N.get(z), St = N.get(wt.__renderTarget), Vn = N.get(Gn.__renderTarget);
        h.bindFramebuffer(I.READ_FRAMEBUFFER, St.__webglFramebuffer), h.bindFramebuffer(I.DRAW_FRAMEBUFFER, Vn.__webglFramebuffer);
        for (let pi = 0; pi < Re; pi++)
          hi && (I.framebufferTextureLayer(I.READ_FRAMEBUFFER, I.COLOR_ATTACHMENT0, N.get(x).__webglTexture, K, je + pi), I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER, I.COLOR_ATTACHMENT0, N.get(z).__webglTexture, ye, At + pi)), I.blitFramebuffer(Pe, $e, Ae, Me, De, vt, Ae, Me, I.DEPTH_BUFFER_BIT, I.NEAREST);
        h.bindFramebuffer(I.READ_FRAMEBUFFER, null), h.bindFramebuffer(I.DRAW_FRAMEBUFFER, null);
      } else if (K !== 0 || x.isRenderTargetTexture || N.has(x)) {
        const wt = N.get(x), Gn = N.get(z);
        h.bindFramebuffer(I.READ_FRAMEBUFFER, Y), h.bindFramebuffer(I.DRAW_FRAMEBUFFER, B);
        for (let St = 0; St < Re; St++)
          hi ? I.framebufferTextureLayer(I.READ_FRAMEBUFFER, I.COLOR_ATTACHMENT0, wt.__webglTexture, K, je + St) : I.framebufferTexture2D(I.READ_FRAMEBUFFER, I.COLOR_ATTACHMENT0, I.TEXTURE_2D, wt.__webglTexture, K), xt ? I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER, I.COLOR_ATTACHMENT0, Gn.__webglTexture, ye, At + St) : I.framebufferTexture2D(I.DRAW_FRAMEBUFFER, I.COLOR_ATTACHMENT0, I.TEXTURE_2D, Gn.__webglTexture, ye), K !== 0 ? I.blitFramebuffer(Pe, $e, Ae, Me, De, vt, Ae, Me, I.COLOR_BUFFER_BIT, I.NEAREST) : xt ? I.copyTexSubImage3D(Te, ye, De, vt, At + St, Pe, $e, Ae, Me) : I.copyTexSubImage2D(Te, ye, De, vt, Pe, $e, Ae, Me);
        h.bindFramebuffer(I.READ_FRAMEBUFFER, null), h.bindFramebuffer(I.DRAW_FRAMEBUFFER, null);
      } else
        xt ? x.isDataTexture || x.isData3DTexture ? I.texSubImage3D(Te, ye, De, vt, At, Ae, Me, Re, _t, Ot, Et.data) : z.isCompressedArrayTexture ? I.compressedTexSubImage3D(Te, ye, De, vt, At, Ae, Me, Re, _t, Et.data) : I.texSubImage3D(Te, ye, De, vt, At, Ae, Me, Re, _t, Ot, Et) : x.isDataTexture ? I.texSubImage2D(I.TEXTURE_2D, ye, De, vt, Ae, Me, _t, Ot, Et.data) : x.isCompressedTexture ? I.compressedTexSubImage2D(I.TEXTURE_2D, ye, De, vt, Et.width, Et.height, _t, Et.data) : I.texSubImage2D(I.TEXTURE_2D, ye, De, vt, Ae, Me, _t, Ot, Et);
      h.pixelStorei(I.UNPACK_ROW_LENGTH, Xt), h.pixelStorei(I.UNPACK_IMAGE_HEIGHT, ot), h.pixelStorei(I.UNPACK_SKIP_PIXELS, Qt), h.pixelStorei(I.UNPACK_SKIP_ROWS, pn), h.pixelStorei(I.UNPACK_SKIP_IMAGES, zn), ye === 0 && z.generateMipmaps && I.generateMipmap(Te), h.unbindTexture();
    }, this.initRenderTarget = function(x) {
      N.get(x).__webglFramebuffer === void 0 && V.setupRenderTarget(x);
    }, this.initTexture = function(x) {
      x.isCubeTexture ? V.setTextureCube(x, 0) : x.isData3DTexture ? V.setTexture3D(x, 0) : x.isDataArrayTexture || x.isCompressedArrayTexture ? V.setTexture2DArray(x, 0) : V.setTexture2D(x, 0), h.unbindTexture();
    }, this.resetState = function() {
      W = 0, H = 0, L = null, h.reset(), ge.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  /**
   * Defines the coordinate system of the renderer.
   *
   * In `WebGLRenderer`, the value is always `WebGLCoordinateSystem`.
   *
   * @type {WebGLCoordinateSystem|WebGPUCoordinateSystem}
   * @default WebGLCoordinateSystem
   * @readonly
   */
  get coordinateSystem() {
    return xn;
  }
  /**
   * Defines the output color space of the renderer.
   *
   * @type {SRGBColorSpace|LinearSRGBColorSpace}
   * @default SRGBColorSpace
   */
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const t = this.getContext();
    t.drawingBufferColorSpace = st._getDrawingBufferColorSpace(e), t.unpackColorSpace = st._getUnpackColorSpace();
  }
}
const _0 = ({
  topColor: i = "#5227FF",
  bottomColor: e = "#FF9FFC",
  intensity: t = 1,
  rotationSpeed: n = 0.3,
  interactive: r = !1,
  className: s = "",
  glowAmount: o = 5e-3,
  pillarWidth: a = 3,
  pillarHeight: c = 0.4,
  noiseIntensity: l = 0.5,
  mixBlendMode: d = "screen",
  pillarRotation: f = 0,
  quality: u = "high"
}) => {
  const m = et.useRef(null), _ = et.useRef(null), y = et.useRef(null), p = et.useRef(null), g = et.useRef(null), C = et.useRef(null), w = et.useRef(null), S = et.useRef(new Ue(0, 0)), M = et.useRef(new Ue(0, 0)), E = et.useRef(0), R = et.useRef(0), v = et.useRef(0), A = et.useRef(n), [O, U] = et.useState(!0);
  return et.useEffect(() => {
    const D = document.createElement("canvas");
    D.getContext("webgl") || D.getContext("experimental-webgl") || U(!1);
  }, []), et.useEffect(() => {
    if (!m.current || !O) return;
    const D = m.current, q = D.clientWidth, Y = D.clientHeight, B = new tc();
    g.current = B;
    const W = new Qr(-1, 1, 1, -1, 0, 1);
    C.current = W;
    const H = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    ) || window.matchMedia("(max-width: 767px)").matches, L = H || navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
    let ne = u;
    L && u === "high" && (ne = "medium"), H && u !== "low" && (ne = "low");
    const ie = {
      low: {
        iterations: 24,
        waveIterations: 1,
        pixelRatio: 0.5,
        precision: "mediump",
        stepMultiplier: 1.5
      },
      medium: {
        iterations: 40,
        waveIterations: 3,
        pixelRatio: 0.65,
        precision: "mediump",
        stepMultiplier: 1.2
      },
      high: {
        iterations: 80,
        waveIterations: 4,
        pixelRatio: Math.min(window.devicePixelRatio, 2),
        precision: "highp",
        stepMultiplier: 1
      }
    }, ae = ie[ne] || ie.medium;
    let oe;
    try {
      oe = new Sc({
        antialias: !1,
        alpha: !0,
        powerPreference: ne === "high" ? "high-performance" : "low-power",
        precision: ae.precision,
        stencil: !1,
        depth: !1
      });
    } catch {
      U(!1);
      return;
    }
    oe.setSize(q, Y), oe.setPixelRatio(ae.pixelRatio), oe.domElement.setAttribute("aria-hidden", "true"), D.appendChild(oe.domElement), y.current = oe;
    const ze = (b) => {
      const h = new lt(b);
      return new G(h.r, h.g, h.b);
    }, Ne = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `, Fe = `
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
    `, Z = f * Math.PI / 180, ce = Math.sin(0.4), j = Math.cos(0.4), Ee = new nn({
      vertexShader: Ne,
      fragmentShader: Fe,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new Ue(q, Y) },
        uMouse: { value: S.current },
        uTopColor: { value: ze(i) },
        uBottomColor: { value: ze(e) },
        uIntensity: { value: t },
        uInteractive: { value: r },
        uGlowAmount: { value: o },
        uPillarWidth: { value: a },
        uPillarHeight: { value: c },
        uNoiseIntensity: { value: l },
        uRotCos: { value: 1 },
        uRotSin: { value: 0 },
        uPillarRotCos: { value: Math.cos(Z) },
        uPillarRotSin: { value: Math.sin(Z) },
        uWaveSin: { value: ce },
        uWaveCos: { value: j }
      },
      transparent: !0,
      depthWrite: !1,
      depthTest: !1
    });
    p.current = Ee;
    const me = new ir(2, 2);
    w.current = me;
    const P = new hn(me, Ee);
    B.add(P);
    let tt = null;
    const Ge = () => {
      r && (R.current = 1, D.classList.add("is-light-pillar-hovered"));
    }, Ye = () => {
      r && (R.current = 0, M.current.set(0, 0), D.classList.remove("is-light-pillar-hovered"));
    }, He = (b) => {
      if (!r || tt) return;
      R.current = 1, D.classList.add("is-light-pillar-hovered"), tt = window.setTimeout(() => {
        tt = null;
      }, 16);
      const h = D.getBoundingClientRect(), T = (b.clientX - h.left) / h.width * 2 - 1, N = -((b.clientY - h.top) / h.height) * 2 + 1;
      M.current.set(T, N);
    }, qe = (b) => {
      if (!r) return;
      const h = D.getBoundingClientRect();
      b.clientX >= h.left && b.clientX <= h.right && b.clientY >= h.top && b.clientY <= h.bottom || Ye();
    };
    r && (D.addEventListener("mouseenter", Ge, {
      passive: !0
    }), D.addEventListener("mouseleave", Ye, {
      passive: !0
    }), D.addEventListener("mousemove", He, {
      passive: !0
    }), window.addEventListener("mousemove", qe, {
      passive: !0
    }));
    let it = performance.now();
    const ht = 1e3 / (ne === "low" ? 30 : 60);
    let ct = !0;
    const ut = (b) => {
      if (_.current = null, !p.current || !y.current || !g.current || !C.current)
        return;
      const h = b - it;
      if (h >= ht) {
        E.current += (R.current - E.current) * 0.075, S.current.lerp(M.current, 0.085);
        const T = E.current, N = 1 + T * 1.45;
        v.current += 0.016 * A.current * N;
        const V = v.current, ee = (S.current.x * 0.58 + S.current.y * 0.12) * T, re = V * 0.3 + ee;
        p.current.uniforms.uTime.value = V, p.current.uniforms.uRotCos.value = Math.cos(re), p.current.uniforms.uRotSin.value = Math.sin(re), y.current.render(
          g.current,
          C.current
        ), it = b - h % ht;
      }
      _.current = requestAnimationFrame(ut);
    }, Qe = () => {
      !ct || document.hidden ? (_.current !== null && cancelAnimationFrame(_.current), _.current = null, Ye()) : _.current === null && (it = performance.now() - ht, _.current = requestAnimationFrame(ut));
    }, I = new IntersectionObserver(([b]) => {
      ct = b.isIntersecting, Qe();
    });
    I.observe(D), document.addEventListener("visibilitychange", Qe), Qe();
    let dt = null;
    const Ze = () => {
      dt && clearTimeout(dt), dt = window.setTimeout(() => {
        if (!y.current || !p.current || !m.current)
          return;
        const b = m.current.clientWidth, h = m.current.clientHeight;
        y.current.setSize(b, h), p.current.uniforms.uResolution.value.set(
          b,
          h
        );
      }, 150);
    };
    return window.addEventListener("resize", Ze, { passive: !0 }), () => {
      I.disconnect(), document.removeEventListener("visibilitychange", Qe), window.removeEventListener("resize", Ze), r && (D.removeEventListener(
        "mouseenter",
        Ge
      ), D.removeEventListener(
        "mouseleave",
        Ye
      ), D.removeEventListener("mousemove", He), window.removeEventListener(
        "mousemove",
        qe
      )), D.classList.remove("is-light-pillar-hovered"), E.current = 0, R.current = 0, S.current.set(0, 0), M.current.set(0, 0), dt && clearTimeout(dt), tt && clearTimeout(tt), _.current !== null && cancelAnimationFrame(_.current), y.current && (y.current.dispose(), y.current.forceContextLoss(), D.contains(y.current.domElement) && D.removeChild(y.current.domElement)), p.current && p.current.dispose(), w.current && w.current.dispose(), y.current = null, p.current = null, g.current = null, C.current = null, w.current = null, _.current = null;
    };
  }, [
    e,
    o,
    t,
    r,
    l,
    c,
    f,
    a,
    u,
    i,
    O
  ]), et.useEffect(() => {
    A.current = n;
  }, [n]), et.useEffect(() => {
    if (!p.current) return;
    const D = new lt(i);
    p.current.uniforms.uTopColor.value.set(
      D.r,
      D.g,
      D.b
    );
  }, [i]), et.useEffect(() => {
    if (!p.current) return;
    const D = new lt(e);
    p.current.uniforms.uBottomColor.value.set(
      D.r,
      D.g,
      D.b
    );
  }, [e]), et.useEffect(() => {
    p.current && (p.current.uniforms.uIntensity.value = t);
  }, [t]), et.useEffect(() => {
    p.current && (p.current.uniforms.uInteractive.value = r);
  }, [r]), et.useEffect(() => {
    p.current && (p.current.uniforms.uGlowAmount.value = o);
  }, [o]), et.useEffect(() => {
    p.current && (p.current.uniforms.uPillarWidth.value = a);
  }, [a]), et.useEffect(() => {
    p.current && (p.current.uniforms.uPillarHeight.value = c);
  }, [c]), et.useEffect(() => {
    p.current && (p.current.uniforms.uNoiseIntensity.value = l);
  }, [l]), et.useEffect(() => {
    if (!p.current) return;
    const D = f * Math.PI / 180;
    p.current.uniforms.uPillarRotCos.value = Math.cos(D), p.current.uniforms.uPillarRotSin.value = Math.sin(D);
  }, [f]), O ? /* @__PURE__ */ dn.jsx(
    "div",
    {
      ref: m,
      className: `light-pillar-container ${s}`,
      style: { mixBlendMode: d }
    }
  ) : /* @__PURE__ */ dn.jsx(
    "div",
    {
      className: `light-pillar-fallback ${s}`,
      style: { mixBlendMode: d },
      children: "WebGL not supported"
    }
  );
}, x0 = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`, S0 = `#version 300 es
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
}`, fl = [
  [0, 1],
  [-11.5, 0.77],
  [9.5, 0.95],
  [-53.5, 0.79],
  [39.5, 0.77],
  [16, 0.81],
  [-16.3, 0.92],
  [13.3, 0.96],
  [3, 1.01],
  [1, 0.68],
  [1, 1.15],
  [142.5, 0.51],
  [113.6, 0.28],
  [-7.5, 0.13],
  [-2.7, 0.32],
  [7.5, 0.81]
], dl = 0.78, hl = 2048, Os = 1.25, Rr = 5, ln = (i, e, t) => Math.min(t, Math.max(e, i)), M0 = (i) => 1 - Math.pow(1 - ln(i, 0, 1), 3), y0 = (i) => {
  const n = 8 * Math.sqrt(0.6155999999999999);
  return 1 - Math.exp(-0.62 * 8 * i) * (Math.cos(n * i) + 0.62 * 8 / n * Math.sin(n * i));
}, E0 = ([i, e, t]) => {
  const n = Math.max(i, e, t), r = Math.min(i, e, t), s = n - r;
  let o = 0;
  return s > 0 && (n === i ? o = (e - t) / s % 6 : n === e ? o = (t - i) / s + 2 : o = (i - e) / s + 4), [(o * 60 + 360) % 360, n > 0 ? s / n : 0];
}, b0 = (i, e) => {
  const t = (i % 360 + 360) % 360 / 60, n = e, r = n * (1 - Math.abs(t % 2 - 1)), s = 1 - n, [o, a, c] = t < 1 ? [n, r, 0] : t < 2 ? [r, n, 0] : t < 3 ? [0, n, r] : t < 4 ? [0, r, n] : t < 5 ? [r, 0, n] : [n, 0, r];
  return [o + s, a + s, c + s];
}, pl = (i) => {
  const [e, t] = E0(i), n = t / dl, r = new Float32Array(fl.length * 3);
  return fl.forEach(([s, o], a) => {
    r.set(b0(e + s, ln(dl * o * n, 0, 1)), a * 3);
  }), r;
}, ml = (i, e, t) => {
  const n = i.createShader(e);
  return n ? (i.shaderSource(n, t), i.compileShader(n), i.getShaderParameter(n, i.COMPILE_STATUS) ? n : (i.deleteShader(n), null)) : null;
}, T0 = (i, e, t) => {
  const n = ml(i, i.VERTEX_SHADER, e), r = ml(i, i.FRAGMENT_SHADER, t), s = i.createProgram();
  return !n || !r || !s ? null : (i.attachShader(s, n), i.attachShader(s, r), i.linkProgram(s), i.deleteShader(n), i.deleteShader(r), i.getProgramParameter(s, i.LINK_STATUS) ? s : (i.deleteProgram(s), null));
}, A0 = (i, e, t) => {
  const n = {};
  for (const r of t) n[r] = i.getUniformLocation(e, r);
  return n;
}, w0 = ({
  surfaceRef: i,
  beamPosition: e = 0.6,
  surfaceLevel: t = 1,
  color: n = "#3847ff",
  intensity: r = 1.8,
  beamWidth: s = 1.5,
  flare: o = 1.5,
  spread: a = 1.5,
  spill: c = 1,
  fog: l = 0.2,
  dust: d = 1.6,
  streaks: f = 1.5,
  dots: u = 1,
  pulse: m = 1.5,
  speed: _ = 1.5,
  seed: y = 3,
  mouseInteraction: p = !0,
  revealImage: g,
  revealRadius: C = 220,
  revealOpacity: w = 0.6,
  intro: S = !0,
  theme: M = "dark",
  paused: E = !1,
  dpr: R,
  ...v
}) => {
  const A = et.useRef(null), O = et.useRef(null), U = et.useRef(null), D = {
    surfaceRef: i,
    beamPosition: ln(e, 0, 1),
    surfaceLevel: ln(t, 0, 1),
    color: String(n),
    intensity: Math.max(0, r),
    beamWidth: ln(s, 0.2, 5),
    flare: ln(o, 0.2, 4),
    spread: ln(a, 0.1, 4),
    spill: Math.max(0, c),
    fog: Math.max(0, l),
    dust: Math.max(0, d),
    streaks: Math.max(0, f),
    dots: Math.max(0, u),
    pulse: Math.max(0, m),
    speed: _,
    seed: y,
    mouseInteraction: p,
    revealImage: g,
    revealRadius: Math.max(1, C),
    revealOpacity: ln(w, 0, 1),
    intro: S,
    theme: M,
    paused: E,
    dpr: R
  }, q = et.useRef(D);
  q.current = D, et.useEffect(() => {
    var b;
    const W = A.current, H = O.current, L = H == null ? void 0 : H.getContext("webgl2", {
      alpha: !0,
      premultipliedAlpha: !0,
      antialias: !1,
      depth: !1,
      stencil: !1
    });
    if (!W || !H || !L) return;
    const ne = T0(L, x0, S0);
    if (!ne) return;
    const ie = A0(L, ne, [
      "uResolution",
      "uDpr",
      "uScale",
      "uTime",
      "uBeamX",
      "uSurface",
      "uRadius",
      "uIntro",
      "uPour",
      "uRun",
      "uLens",
      "uReveal",
      "uRevealMap",
      "uRevealInfo",
      "uAtmosphere",
      "uAmount",
      "uShape",
      "uExtra",
      "uTheme",
      "uTint"
    ]), ae = L.createVertexArray(), oe = L.createBuffer();
    L.bindVertexArray(ae), L.bindBuffer(L.ARRAY_BUFFER, oe), L.bufferData(L.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), L.STATIC_DRAW);
    const ze = L.getAttribLocation(ne, "aPosition");
    L.enableVertexAttribArray(ze), L.vertexAttribPointer(ze, 2, L.FLOAT, !1, 0, 0), L.bindVertexArray(null);
    const Ne = L.createTexture();
    L.bindTexture(L.TEXTURE_2D, Ne), L.texImage2D(L.TEXTURE_2D, 0, L.RGBA, 1, 1, 0, L.RGBA, L.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0])), L.texParameteri(L.TEXTURE_2D, L.TEXTURE_MIN_FILTER, L.LINEAR), L.texParameteri(L.TEXTURE_2D, L.TEXTURE_MAG_FILTER, L.LINEAR), L.texParameteri(L.TEXTURE_2D, L.TEXTURE_WRAP_S, L.CLAMP_TO_EDGE), L.texParameteri(L.TEXTURE_2D, L.TEXTURE_WRAP_T, L.CLAMP_TO_EDGE);
    const Fe = document.createElement("canvas");
    Fe.width = 1, Fe.height = 1;
    const Z = Fe.getContext("2d", { willReadFrequently: !0 }), ce = ((b = window.matchMedia) == null ? void 0 : b.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, j = {
      time: 0,
      introTime: q.current.intro && !ce ? 0 : Rr,
      width: 1,
      height: 1,
      ratio: 1,
      colorKey: "",
      tints: pl([0.22, 0.28, 1]),
      observed: null,
      pointer: { x: 0, y: 0, inside: !1 },
      lens: { x: 0, y: 0, vx: 0, vy: 0, strength: 0, placed: !1 },
      reveal: { src: "", ready: !1, width: 1, height: 1, image: null }
    };
    let Ee = 0, me = 0, P = !0, tt = !0;
    const Ge = (h) => {
      if (!Z) return [0.22, 0.28, 1];
      Z.clearRect(0, 0, 1, 1), Z.fillStyle = "#3847ff", Z.fillStyle = h, Z.fillRect(0, 0, 1, 1);
      const [T, N, V] = Z.getImageData(0, 0, 1, 1).data;
      return [T / 255, N / 255, V / 255];
    }, Ye = (h) => {
      h.color !== j.colorKey && (j.colorKey = h.color, j.tints = pl(Ge(h.color)));
    }, He = (h) => {
      const T = h.revealImage ? String(h.revealImage) : "", N = j.reveal;
      if (T === N.src || (N.src = T, N.ready = !1, N.image && (N.image.onload = null), !T)) return;
      const V = new Image();
      V.crossOrigin = "anonymous", V.decoding = "async", V.onload = () => {
        var le, ve;
        if (!tt || N.src !== T) return;
        const ee = V.naturalWidth || V.width || 1, re = V.naturalHeight || V.height || 1, k = Math.min(1, 2048 / Math.max(ee, re)), J = document.createElement("canvas");
        J.width = Math.max(1, Math.round(ee * k)), J.height = Math.max(1, Math.round(re * k)), (le = J.getContext("2d")) == null || le.drawImage(V, 0, 0, J.width, J.height), L.bindTexture(L.TEXTURE_2D, Ne), L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), L.texImage2D(L.TEXTURE_2D, 0, L.RGBA, L.RGBA, L.UNSIGNED_BYTE, J), L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), N.width = J.width, N.height = J.height, N.ready = !0, (ve = U.current) == null || ve.call(U);
      }, V.src = T, N.image = V;
    }, qe = (h, T, N) => {
      var ee;
      const V = ((ee = h.surfaceRef) == null ? void 0 : ee.current) ?? null;
      if (V !== j.observed && (j.observed && dt.unobserve(j.observed), V && dt.observe(V), j.observed = V), V) {
        const re = W.getBoundingClientRect(), k = V.getBoundingClientRect();
        if (k.width > 0) {
          const J = getComputedStyle(V), le = Math.max(
            parseFloat(J.borderTopLeftRadius) || 0,
            parseFloat(J.borderTopRightRadius) || 0
          );
          return {
            left: k.left - re.left,
            top: k.top - re.top,
            right: k.right - re.left,
            bottom: k.bottom - re.top,
            radius: Math.min(le, k.width / 2, k.height / 2),
            real: !0
          };
        }
      }
      return {
        left: -T * 2,
        top: h.surfaceLevel * N,
        right: T * 3,
        bottom: N * 3,
        radius: 0,
        real: !1
      };
    }, it = () => {
      const h = Math.max(1, W.clientWidth), T = Math.max(1, W.clientHeight), N = q.current, V = Math.min(N.dpr || window.devicePixelRatio || 1, 2), ee = Math.max(h, T) * V, re = ee > hl ? V * hl / ee : V, k = Math.max(1, Math.round(h * re)), J = Math.max(1, Math.round(T * re));
      (H.width !== k || H.height !== J) && (H.width = k, H.height = J), j.width = h, j.height = T, j.ratio = H.width / h, ft();
    }, ft = () => {
      const h = q.current;
      Ye(h);
      const { width: T, height: N } = j, V = Math.max(0.2, Math.min(T / 585, N / 507));
      let ee = qe(h, T, N), re = h.beamPosition * T;
      if (ee.real) {
        const ke = ee.radius + 6;
        re >= ee.left && re <= ee.right ? re = ln(re, ee.left + ke, ee.right - ke) : ee = { left: -T * 2, top: N, right: T * 3, bottom: N * 3, radius: 0, real: !1 };
      }
      const k = -0.15 * N, J = ee.top - k + 0.3 * N, le = j.introTime, ve = le >= Rr, fe = ve ? ee.top + 0.3 * N : k + J * Math.pow(ln(le / Os, 0, 1), 1.3), he = Os * Math.pow(Math.max(0, ee.top - k) / J, 1 / 1.3), xe = le - he, Ce = ve ? 1 : xe <= 0 ? 0 : y0(xe), Oe = ve || xe <= 0 ? 0 : Math.exp(-xe / 0.35) * (1 - Math.exp(-xe / 0.05)), F = h.spread * 250 * 1.3 + 80, ue = ve ? 1e5 : xe <= 0 ? -40 : F * (1 - Math.exp(-1.15 * xe)), te = ve || xe <= 0 ? 0 : Math.exp(-1.15 * xe) * (1 - Math.exp(-xe / 0.08)), de = (ke) => {
        if (ve) return [1e3, 1];
        if (xe <= 0) return [-ke, 0];
        const Ke = Math.min(ke, F * 0.97), gt = -Math.log(1 - Ke / F) / 1.15, Mt = xe - gt, Ie = ln((Mt + 0.15) / 0.8, 0, 1), yt = Ie * Ie * Ie * (Ie * (Ie * 6 - 15) + 10);
        return Mt <= 0 ? [ue - Ke, yt] : [1.15 * (F - Ke) * Mt + 260 * Mt * Mt, yt];
      }, [ge, se] = de((re - ee.left) / V), [we, be] = de((ee.right - re) / V), pt = ve ? 1 : xe <= 0 ? 0.3 * M0(le / Os) : 0.3 + 0.7 * (1 - Math.exp(-1.3 * xe)), Q = Number(h.seed) || 0;
      L.viewport(0, 0, H.width, H.height), L.clearColor(0, 0, 0, 0), L.clear(L.COLOR_BUFFER_BIT), L.useProgram(ne), L.uniform2f(ie.uResolution, T, N), L.uniform1f(ie.uDpr, j.ratio), L.uniform1f(ie.uScale, V), L.uniform1f(ie.uTime, j.time), L.uniform1f(ie.uBeamX, re), L.uniform4f(ie.uSurface, ee.left, ee.top, ee.right, ee.bottom), L.uniform1f(ie.uRadius, ee.radius), L.uniform3f(ie.uIntro, fe, Ce, Oe), L.uniform4f(ie.uPour, ge, we, se, be), L.uniform2f(ie.uRun, ue, te), L.uniform4f(ie.uLens, j.lens.x, j.lens.y, 95 * V, j.lens.strength), He(h);
      const { reveal: pe } = j, Se = Math.max(T / pe.width, N / pe.height), Le = pe.width * Se, rt = pe.height * Se;
      L.activeTexture(L.TEXTURE0), L.bindTexture(L.TEXTURE_2D, Ne), L.uniform1i(ie.uReveal, 0), L.uniform4f(
        ie.uRevealMap,
        1 / Le,
        1 / rt,
        (Le - T) / 2 / Le,
        (rt - N) / 2 / rt
      ), L.uniform2f(ie.uRevealInfo, h.revealRadius, pe.ready ? h.revealOpacity : 0), L.uniform1f(ie.uAtmosphere, pt), L.uniform4f(ie.uAmount, h.intensity, h.fog, h.dust, h.streaks), L.uniform4f(ie.uShape, h.beamWidth, h.flare, h.spread, h.spill), L.uniform4f(ie.uExtra, h.pulse, h.dots, 34.34 + Q * 7.31, 11.58 + Q * 3.17), L.uniform1f(ie.uTheme, h.theme === "light" ? 1 : 0), L.uniform3fv(ie.uTint, j.tints), L.bindVertexArray(ae), L.drawArrays(L.TRIANGLES, 0, 3), L.bindVertexArray(null);
    }, ht = (h) => {
      if (Ee = 0, !tt || !P || document.hidden) return;
      const T = q.current, N = me ? Math.min(0.05, (h - me) / 1e3) : 1 / 60;
      me = h;
      const V = !T.paused && !ce;
      V && (j.time += N * T.speed);
      const ee = j.introTime < Rr;
      ee && (j.introTime = Math.min(Rr, j.introTime + N));
      const { pointer: re, lens: k } = j, J = T.mouseInteraction && re.inside && !ce;
      J && !k.placed && (k.x = re.x, k.y = re.y, k.vx = 0, k.vy = 0, k.placed = !0);
      const le = 120 * (re.x - k.x) - 19 * k.vx, ve = 120 * (re.y - k.y) - 19 * k.vy;
      k.vx += le * N, k.vy += ve * N, k.x += k.vx * N, k.y += k.vy * N;
      const fe = J ? 1 : 0;
      k.strength += (fe - k.strength) * (1 - Math.exp(-N / (fe > k.strength ? 0.3 : 0.55))), k.strength < 1e-3 && !J && (k.placed = !1), ft();
      const he = Math.abs(j.lens.strength - (T.mouseInteraction && j.pointer.inside ? 1 : 0)) > 2e-3 || Math.hypot(j.lens.vx, j.lens.vy) > 0.5;
      V || ee || he ? Ee = requestAnimationFrame(ht) : me = 0;
    }, ct = () => {
      !Ee && tt && P && !document.hidden && (Ee = requestAnimationFrame(ht));
    }, ut = (h) => {
      const T = W.getBoundingClientRect(), N = h.clientX - T.left, V = h.clientY - T.top;
      j.pointer.x = N, j.pointer.y = V, j.pointer.inside = N >= 0 && V >= 0 && N <= T.width && V <= T.height, ct();
    }, Qe = () => {
      j.pointer.inside = !1, ct();
    }, I = () => {
      me = 0, ct();
    }, dt = new ResizeObserver(it);
    dt.observe(W);
    const Ze = new IntersectionObserver((h) => {
      P = h.some((T) => T.isIntersecting), P && (me = 0, ct());
    });
    return Ze.observe(W), window.addEventListener("pointermove", ut, { passive: !0 }), document.documentElement.addEventListener("pointerleave", Qe), document.addEventListener("visibilitychange", I), it(), ct(), U.current = () => {
      Ee || ft(), ct();
    }, () => {
      tt = !1, cancelAnimationFrame(Ee), U.current = null, dt.disconnect(), Ze.disconnect(), window.removeEventListener("pointermove", ut), document.documentElement.removeEventListener("pointerleave", Qe), document.removeEventListener("visibilitychange", I), L.deleteTexture(Ne), L.deleteBuffer(oe), L.deleteVertexArray(ae), L.deleteProgram(ne);
    };
  }, []), et.useEffect(() => {
    var W;
    (W = U.current) == null || W.call(U);
  });
  const { className: Y = "", ...B } = v;
  return /* @__PURE__ */ dn.jsx("div", { ref: A, className: `laser-flow-container${Y ? ` ${Y}` : ""}`, ...B, children: /* @__PURE__ */ dn.jsx("canvas", { ref: O, className: "laser-flow-canvas", "aria-hidden": "true" }) });
};
function R0({ page: i }) {
  const e = et.useRef(i.querySelector(".project-laser-surface"));
  return /* @__PURE__ */ dn.jsx("div", { className: "project-laser-stage", children: /* @__PURE__ */ dn.jsx(
    w0,
    {
      surfaceRef: e,
      beamPosition: 0.6,
      color: "#193ee8",
      intensity: 1.8,
      flare: 1.5,
      spread: 1.5,
      spill: 1,
      fog: 0.2,
      dust: 1.6,
      revealRadius: 260,
      revealOpacity: 0,
      pulse: 1.4
    }
  ) });
}
const gl = 2400, Bs = 5, Cr = 2.6, Yi = 7.5, Mc = 0.56, Bo = 24, C0 = { focus: 0, part: 1, none: 2 }, P0 = { dots: 0, dashes: 0.45, lines: 1 }, L0 = { depth: 0, along: 1, across: 2 }, D0 = [0, 0.75, 0.35], vl = [
  [0, 0, 0, 0],
  [1.9, -4.6, -0.08, 2.4],
  [-1.05, 2, 0.12, 4.1]
], I0 = [1, 0.5, 0.55], U0 = Math.PI / 180, N0 = 1 / (2 * Math.tan(Mc / 2)), Qn = `#version 300 es
precision highp float;
`, F0 = `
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
  float x = s * ${Bo.toFixed(1)};
  float y = uWaves * (0.52 * sin(x * 0.43 + t * 0.31 + ph) + 0.26 * sin(x * 0.79 - t * 0.23 + 1.3 + ph * 0.7)) + uPlace.x + x * uPlace.z;
  float z = uWaves * 0.65 * sin(x * 0.33 + t * 0.19 + 0.7 + ph * 1.3) + uPlace.y;
  return vec3(x, y, z);
}

float twistAt(float s, float layer) {
  float x = s * ${Bo.toFixed(1)};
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
`, O0 = `${Qn}
${F0}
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
  float focalPx = uViewport.y * ${N0.toFixed(5)} / max(depth, 0.1);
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
}`, B0 = `${Qn}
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
}`, _l = `${Qn}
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
}`, Pr = `${Qn}
out vec2 vUv;
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}`, z0 = `${Qn}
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
}`, G0 = `${Qn}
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
}`, V0 = `${Qn}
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
}`, k0 = `${Qn}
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
}`, H0 = [
  "uTime",
  "uTwist",
  "uRoll",
  "uWaves",
  "uWidth",
  "uRibbon",
  "uOrient",
  "uScale",
  "uPlace",
  "uVolume"
], W0 = [
  ...H0,
  "uViewProj",
  "uEye",
  "uViewport",
  "uDpr",
  "uFibers",
  "uDots",
  "uFlow",
  "uSize",
  "uFocus",
  "uDof",
  "uMaxCoc",
  "uFocal",
  "uIntro",
  "uPulse",
  "uHover",
  "uPart",
  "uDotLength",
  "uSparkle",
  "uDepthSpread",
  "uGain",
  "uTips",
  "uTint",
  "uGradient",
  "uFold",
  "uGlowColor",
  "uLineColor",
  "uSecondaryColor"
], q0 = [
  "uViewProj",
  "uViewport",
  "uDpr",
  "uTime",
  "uSize",
  "uFocus",
  "uDof",
  "uMaxCoc",
  "uFocal",
  "uIntro",
  "uSparkle",
  "uScale",
  "uGradient",
  "uGain",
  "uGlowColor",
  "uLineColor",
  "uSecondaryColor"
], zs = ["uSource", "uTexel"], X0 = [
  "uScene",
  "uBloom",
  "uGlow",
  "uBrightness",
  "uLightMode",
  "uGrain",
  "uVignette",
  "uFrame",
  "uView",
  "uDpr"
], It = (i, e, t) => Math.min(t, Math.max(e, i)), xl = (i, e, t) => {
  const n = i.createShader(e);
  return n ? (i.shaderSource(n, t), i.compileShader(n), i.getShaderParameter(n, i.COMPILE_STATUS) ? n : (i.deleteShader(n), null)) : null;
}, Ci = (i, e, t, n) => {
  const r = xl(i, i.VERTEX_SHADER, e), s = xl(i, i.FRAGMENT_SHADER, t), o = i.createProgram();
  if (!r || !s || !o) return null;
  if (i.attachShader(o, r), i.attachShader(o, s), i.linkProgram(o), i.deleteShader(r), i.deleteShader(s), !i.getProgramParameter(o, i.LINK_STATUS))
    return i.deleteProgram(o), null;
  const a = {};
  for (const c of n) a[c] = i.getUniformLocation(o, c);
  return { program: o, uniforms: a };
}, Y0 = (i, e, t, n) => {
  const r = 1 / Math.tan(i / 2), s = 1 / (t - n);
  return [r / e, 0, 0, 0, 0, r, 0, 0, 0, 0, (n + t) * s, -1, 0, 0, 2 * n * t * s, 0];
}, K0 = (i, e) => {
  const t = new Array(16);
  for (let n = 0; n < 4; n += 1)
    for (let r = 0; r < 4; r += 1)
      t[n * 4 + r] = i[r] * e[n * 4] + i[4 + r] * e[n * 4 + 1] + i[8 + r] * e[n * 4 + 2] + i[12 + r] * e[n * 4 + 3];
  return t;
}, $0 = (i, e, t) => {
  const n = Math.cos(i), r = Math.sin(i), s = Math.cos(e), o = Math.sin(e), a = Math.cos(t), c = Math.sin(t), l = [n, 0, -r, 0, 1, 0, r, 0, n], d = [1, 0, 0, 0, s, o, 0, -o, s], f = [a, c, 0, -c, a, 0, 0, 0, 1], u = (m, _) => {
    const y = new Array(9);
    for (let p = 0; p < 3; p += 1)
      for (let g = 0; g < 3; g += 1)
        y[p * 3 + g] = m[g] * _[p * 3] + m[3 + g] * _[p * 3 + 1] + m[6 + g] * _[p * 3 + 2];
    return y;
  };
  return u(f, u(d, l));
}, Z0 = (i, e) => [
  i[0] * e[0] + i[3] * e[1] + i[6] * e[2],
  i[1] * e[0] + i[4] * e[1] + i[7] * e[2],
  i[2] * e[0] + i[5] * e[1] + i[8] * e[2]
], J0 = ({
  glowColor: i = "#8b5cf6",
  lineColor: e,
  secondaryColor: t,
  gradient: n = "depth",
  speed: r = 0.5,
  scale: s = 1,
  rotation: o = 18,
  rollSpeed: a = 0.15,
  layers: c = 3,
  waves: l = 1,
  twist: d = 1.2,
  threads: f = 72,
  volume: u = 0.7,
  spread: m = 1,
  density: _ = 1,
  thickness: y = 1,
  flow: p = 0.4,
  fiberStyle: g = "dots",
  tips: C = 0,
  foldGlow: w = 1,
  perspective: S = 0.65,
  depthOfField: M = 0.85,
  focusDepth: E = 0,
  particles: R = 0.5,
  sparkle: v = 0.5,
  glow: A = 0.8,
  brightness: O = 1,
  vignette: U = 0.3,
  grain: D = 0.06,
  mouseInteraction: q = !0,
  hoverEffect: Y = "focus",
  mouseStrength: B = 1,
  pulseOnClick: W = !0,
  intro: H = !0,
  lightMode: L = !1,
  paused: ne = !1,
  dpr: ie,
  ...ae
}) => {
  const oe = et.useRef(null), ze = et.useRef(null), Ne = et.useRef(null), Fe = {
    glowColor: String(i),
    lineColor: e ? String(e) : "",
    secondaryColor: t ? String(t) : "",
    gradient: L0[n] ?? 0,
    speed: Math.max(0, r),
    scale: It(s, 0.3, 3),
    rotation: o * U0,
    rollSpeed: a,
    layers: It(Math.round(c), 1, 3),
    waves: Math.max(0, l),
    twist: Math.max(0, d),
    threads: It(Math.round(f), 6, 180),
    volume: It(u, 0, 2),
    spread: It(m, 0.2, 3),
    density: It(_, 0.2, 3),
    thickness: It(y, 0.2, 4),
    flow: p,
    dotLength: P0[g] ?? 0,
    tips: It(C, 0, 1),
    foldGlow: It(w, 0, 3),
    perspective: It(S, 0, 1),
    depthOfField: It(M, 0, 2),
    focusDepth: It(E, -1, 1),
    particles: It(R, 0, 2),
    sparkle: It(v, 0, 2),
    glow: Math.max(0, A),
    brightness: Math.max(0, O),
    vignette: It(U, 0, 1),
    grain: Math.max(0, D),
    mouseInteraction: q,
    hover: C0[Y] ?? 0,
    mouseStrength: Math.max(0, B),
    pulseOnClick: W,
    intro: H,
    lightMode: L,
    paused: ne,
    dpr: ie
  }, Z = et.useRef(Fe);
  Z.current = Fe, et.useEffect(() => {
    var pt;
    const Ee = oe.current, me = ze.current, P = me == null ? void 0 : me.getContext("webgl2", {
      alpha: !0,
      premultipliedAlpha: !0,
      antialias: !1,
      depth: !1,
      stencil: !1
    });
    if (!Ee || !me || !P) return;
    const tt = !!P.getExtension("EXT_color_buffer_float"), Ge = Ci(P, O0, _l, W0), Ye = Ci(P, B0, _l, q0), He = Ci(P, Pr, z0, zs), qe = Ci(P, Pr, G0, zs), it = Ci(P, Pr, V0, zs), ft = Ci(P, Pr, k0, X0);
    if (!Ge || !Ye || !He || !qe || !it || !ft) return;
    const ht = tt ? P.RGBA16F : P.RGBA8, ct = () => ({ texture: null, framebuffer: P.createFramebuffer(), width: 0, height: 0 }), ut = (Q, pe, Se) => {
      if (Q.texture && Q.width === pe && Q.height === Se) return;
      Q.texture && P.deleteTexture(Q.texture);
      const Le = P.createTexture();
      P.bindTexture(P.TEXTURE_2D, Le), P.texStorage2D(P.TEXTURE_2D, 1, ht, pe, Se), P.texParameteri(P.TEXTURE_2D, P.TEXTURE_MIN_FILTER, P.LINEAR), P.texParameteri(P.TEXTURE_2D, P.TEXTURE_MAG_FILTER, P.LINEAR), P.texParameteri(P.TEXTURE_2D, P.TEXTURE_WRAP_S, P.CLAMP_TO_EDGE), P.texParameteri(P.TEXTURE_2D, P.TEXTURE_WRAP_T, P.CLAMP_TO_EDGE), P.bindFramebuffer(P.FRAMEBUFFER, Q.framebuffer), P.framebufferTexture2D(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, Le, 0), Q.texture = Le, Q.width = pe, Q.height = Se;
    }, Qe = ct(), I = Array.from({ length: Bs }, ct), dt = P.createVertexArray(), Ze = document.createElement("canvas");
    Ze.width = 1, Ze.height = 1;
    const b = Ze.getContext("2d", { willReadFrequently: !0 }), h = ((pt = window.matchMedia) == null ? void 0 : pt.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1, T = {
      time: 0,
      roll: 0,
      flow: 0,
      frame: 0,
      intro: Z.current.intro && !h ? 0 : Cr,
      width: 1,
      height: 1,
      fit: 1,
      colorKey: "",
      glow: [0.55, 0.36, 0.96],
      line: [1, 0.85, 0.98],
      secondary: [0.44, 0.29, 0.77],
      pointer: { x: 0, y: 0, inside: !1 },
      hover: { x: 0, y: 0, presence: 0, placed: !1 },
      look: { x: 0, y: 0, vx: 0, vy: 0 },
      focus: Yi + Z.current.focusDepth * 3,
      pulse: { s: 0, age: 9, strength: 0, ribbon: 0 },
      camera: null
    };
    let N = 0, V = 0, ee = !0, re = !0;
    const k = (Q, pe) => {
      if (!b || !Q) return pe;
      const Se = /^[0-9a-f]{3,8}$/i.test(Q) ? `#${Q}` : Q;
      b.clearRect(0, 0, 1, 1), b.fillStyle = "#000000", b.fillStyle = Se, b.fillRect(0, 0, 1, 1);
      const [Le, rt, ke] = b.getImageData(0, 0, 1, 1).data;
      return [Le / 255, rt / 255, ke / 255];
    }, J = (Q) => {
      const pe = `${Q.glowColor}|${Q.lineColor}|${Q.secondaryColor}|${Q.lightMode}`;
      pe !== T.colorKey && (T.colorKey = pe, T.glow = k(Q.glowColor, [0.55, 0.36, 0.96]), T.secondary = Q.secondaryColor ? k(Q.secondaryColor, T.glow) : T.glow.map((Se) => Se * 0.8), Q.lineColor ? T.line = k(Q.lineColor, T.glow) : T.line = Q.lightMode ? T.glow : T.glow.map((Se) => Se + (1 - Se) * 0.72));
    }, le = (Q, pe, Se, Le) => {
      const rt = vl[Se], ke = rt[3], Ke = Q * Bo, gt = Le * (0.52 * Math.sin(Ke * 0.43 + pe * 0.31 + ke) + 0.26 * Math.sin(Ke * 0.79 - pe * 0.23 + 1.3 + ke * 0.7)) + rt[0] + Ke * rt[2], Mt = Le * 0.65 * Math.sin(Ke * 0.33 + pe * 0.19 + 0.7 + ke * 1.3) + rt[1];
      return [Ke, gt, Mt];
    }, ve = (Q) => {
      const pe = T.width / Math.max(T.height, 1), Se = [0, 0, Yi], Le = Y0(Mc, pe, 0.1, 60), rt = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -Se[0], -Se[1], -Se[2], 1], ke = $0(Q.perspective * 0.85 + T.look.x * 0.22, 0.12 - T.look.y * 0.14, Q.rotation);
      return { eye: Se, viewProj: K0(Le, rt), orient: ke };
    }, fe = (Q, pe) => {
      const Se = Q.viewProj, Le = Se[0] * pe[0] + Se[4] * pe[1] + Se[8] * pe[2] + Se[12], rt = Se[1] * pe[0] + Se[5] * pe[1] + Se[9] * pe[2] + Se[13], ke = Se[3] * pe[0] + Se[7] * pe[1] + Se[11] * pe[2] + Se[15];
      return { x: (Le / ke * 0.5 + 0.5) * T.width, y: (0.5 - rt / ke * 0.5) * T.height, depth: ke };
    }, he = (Q, pe, Se) => {
      const Le = T.camera;
      if (!Le) return null;
      let rt = null;
      for (let ke = 0; ke < Q.layers; ke += 1)
        for (let Ke = 0; Ke <= 96; Ke += 1) {
          const gt = Ke / 96 - 0.5, Mt = le(gt, T.time, ke, Q.waves).map((Tt) => Tt * Q.scale * T.fit), Ie = Z0(Le.orient, Mt), yt = fe(Le, Ie), Nt = Math.hypot(yt.x - pe, yt.y - Se);
          (!rt || Nt < rt.gap) && (rt = { gap: Nt, s: gt, ribbon: ke, depth: yt.depth });
        }
      return rt;
    }, xe = () => {
      const Q = Z.current, pe = Math.max(1, Ee.clientWidth), Se = Math.max(1, Ee.clientHeight), Le = Math.min(Q.dpr || window.devicePixelRatio || 1, 2), rt = Math.max(pe, Se) * Le, ke = rt > gl ? Le * gl / rt : Le, Ke = Math.max(1, Math.round(pe * ke)), gt = Math.max(1, Math.round(Se * ke));
      (me.width !== Ke || me.height !== gt) && (me.width = Ke, me.height = gt), T.width = pe, T.height = Se, T.fit = It(pe / Se / 1.5, 0.6, 1), Oe();
    }, Ce = (Q, pe, Se, Le) => {
      P.bindFramebuffer(P.FRAMEBUFFER, pe.framebuffer), P.viewport(0, 0, pe.width, pe.height), P.useProgram(Q.program), P.activeTexture(P.TEXTURE0), P.bindTexture(P.TEXTURE_2D, Se.texture), P.uniform1i(Q.uniforms.uSource, 0), P.uniform2f(Q.uniforms.uTexel, Le[0], Le[1]), P.drawArrays(P.TRIANGLES, 0, 3);
    }, Oe = () => {
      const Q = Z.current;
      J(Q);
      const pe = ve(Q);
      T.camera = pe;
      const Se = me.height / Math.max(T.height, 1), Le = Q.paused || h ? 1 : It(T.intro / Cr, 0, 1), rt = 1 - (1 - Le) * (1 - Le) * (1 - Le);
      ut(Qe, me.width, me.height), P.bindVertexArray(dt), P.bindFramebuffer(P.FRAMEBUFFER, Qe.framebuffer), P.viewport(0, 0, me.width, me.height), P.clearColor(0, 0, 0, 0), P.clear(P.COLOR_BUFFER_BIT), P.enable(P.BLEND), P.blendFunc(P.ONE, P.ONE);
      const ke = Math.round(260 * Q.density), Ke = 22 * It(Math.sqrt(56e3 / (Q.threads * ke * Q.layers)), 0.45, 1), gt = Math.max(0.8 * Q.thickness, 0.45) ** 2 / 0.64, Mt = Math.pow(Q.threads / 72 * Q.density * gt, -0.75);
      P.useProgram(Ge.program);
      const Ie = Ge.uniforms;
      P.uniform1f(Ie.uTime, T.time), P.uniform1f(Ie.uTwist, Q.twist), P.uniform1f(Ie.uRoll, T.roll), P.uniform1f(Ie.uWaves, Q.waves), P.uniform1f(Ie.uWidth, 0.62 * Q.spread), P.uniformMatrix3fv(Ie.uOrient, !1, pe.orient), P.uniform1f(Ie.uScale, Q.scale * T.fit), P.uniformMatrix4fv(Ie.uViewProj, !1, pe.viewProj), P.uniform3f(Ie.uEye, pe.eye[0], pe.eye[1], pe.eye[2]), P.uniform2f(Ie.uViewport, me.width, me.height), P.uniform1f(Ie.uDpr, Se), P.uniform1f(Ie.uFibers, Q.threads), P.uniform1f(Ie.uDots, ke), P.uniform1f(Ie.uFlow, T.flow), P.uniform1f(Ie.uSize, 1.6 * Q.thickness), P.uniform1f(Ie.uFocus, T.focus), P.uniform1f(Ie.uDof, Q.depthOfField), P.uniform1f(Ie.uMaxCoc, Ke), P.uniform1f(Ie.uFocal, Yi), P.uniform1f(Ie.uIntro, rt), P.uniform4f(Ie.uPulse, T.pulse.s, T.pulse.age, T.pulse.strength, T.pulse.ribbon), P.uniform4f(
        Ie.uHover,
        T.hover.x * Se,
        (T.height - T.hover.y) * Se,
        140 * Se,
        T.hover.presence * Q.mouseStrength
      ), P.uniform1f(Ie.uPart, Q.hover === 1 ? 1 : 0), P.uniform1f(Ie.uDotLength, Q.dotLength), P.uniform1f(Ie.uSparkle, Q.sparkle), P.uniform1f(Ie.uDepthSpread, 0.12), P.uniform1f(Ie.uVolume, Q.volume), P.uniform3f(Ie.uGlowColor, T.glow[0], T.glow[1], T.glow[2]), P.uniform3f(Ie.uLineColor, T.line[0], T.line[1], T.line[2]), P.uniform3f(Ie.uSecondaryColor, T.secondary[0], T.secondary[1], T.secondary[2]), P.uniform1f(Ie.uTips, Q.tips), P.uniform1f(Ie.uGradient, Q.gradient), P.uniform1f(Ie.uFold, Q.foldGlow);
      for (let Be = 0; Be < Q.layers; Be += 1) {
        const Ft = vl[Be];
        P.uniform1f(Ie.uRibbon, Be), P.uniform4f(Ie.uPlace, Ft[0], Ft[1], Ft[2], Ft[3]), P.uniform1f(Ie.uGain, I0[Be] * Mt), P.uniform1f(Ie.uTint, D0[Be]), P.drawArraysInstanced(P.TRIANGLE_STRIP, 0, 4, Q.threads * ke);
      }
      const yt = Math.round(420 * Q.particles);
      if (yt > 0) {
        P.useProgram(Ye.program);
        const Be = Ye.uniforms;
        P.uniformMatrix4fv(Be.uViewProj, !1, pe.viewProj), P.uniform2f(Be.uViewport, me.width, me.height), P.uniform1f(Be.uDpr, Se), P.uniform1f(Be.uTime, T.time), P.uniform1f(Be.uSize, 2.2 * Q.thickness), P.uniform1f(Be.uFocus, T.focus), P.uniform1f(Be.uDof, Q.depthOfField), P.uniform1f(Be.uMaxCoc, 22), P.uniform1f(Be.uFocal, Yi), P.uniform1f(Be.uIntro, rt), P.uniform1f(Be.uSparkle, Q.sparkle), P.uniform1f(Be.uScale, Q.scale * T.fit), P.uniform1f(Be.uGradient, Q.gradient), P.uniform1f(Be.uGain, 1 / Q.thickness), P.uniform3f(Be.uGlowColor, T.glow[0], T.glow[1], T.glow[2]), P.uniform3f(Be.uLineColor, T.line[0], T.line[1], T.line[2]), P.uniform3f(Be.uSecondaryColor, T.secondary[0], T.secondary[1], T.secondary[2]), P.drawArraysInstanced(P.TRIANGLE_STRIP, 0, 4, yt);
      }
      P.disable(P.BLEND);
      const Nt = Q.glow > 1e-3 && !Q.lightMode;
      if (P.bindVertexArray(dt), Nt) {
        I.forEach((Be, Ft) => {
          ut(
            Be,
            Math.max(1, Math.round(me.width / 2 ** (Ft + 1))),
            Math.max(1, Math.round(me.height / 2 ** (Ft + 1)))
          );
        }), Ce(He, I[0], Qe, [0.5 / Qe.width, 0.5 / Qe.height]);
        for (let Be = 1; Be < Bs; Be += 1)
          Ce(qe, I[Be], I[Be - 1], [1 / I[Be - 1].width, 1 / I[Be - 1].height]);
        P.enable(P.BLEND), P.blendFunc(P.ONE, P.ONE);
        for (let Be = Bs - 1; Be > 0; Be -= 1)
          Ce(it, I[Be - 1], I[Be], [0.5 / I[Be].width, 0.5 / I[Be].height]);
        P.disable(P.BLEND);
      }
      P.bindFramebuffer(P.FRAMEBUFFER, null), P.viewport(0, 0, me.width, me.height), P.clearColor(0, 0, 0, 0), P.clear(P.COLOR_BUFFER_BIT), P.useProgram(ft.program);
      const Tt = ft.uniforms;
      P.activeTexture(P.TEXTURE0), P.bindTexture(P.TEXTURE_2D, Qe.texture), P.activeTexture(P.TEXTURE1), P.bindTexture(P.TEXTURE_2D, Nt ? I[0].texture : Qe.texture), P.uniform1i(Tt.uScene, 0), P.uniform1i(Tt.uBloom, 1), P.uniform1f(Tt.uGlow, Nt ? Q.glow : 0), P.uniform1f(Tt.uBrightness, Q.brightness), P.uniform1f(Tt.uLightMode, Q.lightMode ? 1 : 0), P.uniform1f(Tt.uGrain, Q.grain), P.uniform1f(Tt.uVignette, Q.vignette), P.uniform1f(Tt.uFrame, T.frame % 977), P.uniform2f(Tt.uView, me.width, me.height), P.uniform1f(Tt.uDpr, Se), P.drawArrays(P.TRIANGLES, 0, 3), P.activeTexture(P.TEXTURE1), P.bindTexture(P.TEXTURE_2D, null), P.activeTexture(P.TEXTURE0), P.bindTexture(P.TEXTURE_2D, null), P.bindVertexArray(null);
    }, F = (Q) => {
      if (N = 0, !re || !ee || document.hidden) return;
      const pe = Z.current, Se = V ? (Q - V) / 1e3 : 1 / 60, Le = Math.min(0.05, Se);
      V = Q;
      const rt = !pe.paused && !h;
      rt ? (T.frame += 1, T.time += Le * pe.speed, T.roll += Le * pe.speed * pe.rollSpeed, T.flow += Le * pe.flow * 12, T.intro += Math.min(Se, 1)) : T.intro < Cr && (T.intro = Cr), T.pulse.age += Le, T.pulse.strength = Math.max(0, 1 - T.pulse.age / 1.8) ** 2;
      const { pointer: ke, hover: Ke, look: gt } = T, Mt = pe.mouseInteraction && ke.inside && !h;
      Mt && !Ke.placed && (Ke.x = ke.x, Ke.y = ke.y, Ke.placed = !0), Ke.x += (ke.x - Ke.x) * (1 - Math.exp(-Le / 0.08)), Ke.y += (ke.y - Ke.y) * (1 - Math.exp(-Le / 0.08));
      const Ie = Mt ? 1 : 0;
      Ke.presence += (Ie - Ke.presence) * (1 - Math.exp(-Le / (Ie > Ke.presence ? 0.3 : 0.6))), !Mt && Ke.presence < 1e-3 && (Ke.placed = !1);
      const yt = Mt ? (ke.x / T.width - 0.5) * 0.5 : 0, Nt = Mt ? (0.5 - ke.y / T.height) * 0.5 : 0;
      gt.vx += (30 * (yt - gt.x) - 11 * gt.vx) * Le, gt.vy += (30 * (Nt - gt.y) - 11 * gt.vy) * Le, gt.x += gt.vx * Le, gt.y += gt.vy * Le;
      const Tt = Yi + pe.focusDepth * 3;
      let Be = Tt;
      if (Mt && pe.hover === 0) {
        const zi = he(pe, Ke.x, Ke.y);
        zi && (Be = Tt + (zi.depth - Tt) * Ke.presence * Math.min(1, pe.mouseStrength));
      }
      T.focus += (Be - T.focus) * (1 - Math.exp(-Le / 0.35)), Oe();
      const Ft = Math.abs(Ie - Ke.presence) > 2e-3 || Math.abs(yt - gt.x) > 2e-4 || Math.abs(Nt - gt.y) > 2e-4 || Math.abs(Be - T.focus) > 1e-3 || T.pulse.strength > 1e-3;
      rt || Ft ? N = requestAnimationFrame(F) : V = 0;
    }, ue = () => {
      !N && re && ee && !document.hidden && (N = requestAnimationFrame(F));
    }, te = (Q) => {
      const pe = Ee.getBoundingClientRect(), Se = Q.clientX - pe.left, Le = Q.clientY - pe.top;
      T.pointer.x = Se, T.pointer.y = Le, T.pointer.inside = Se >= 0 && Le >= 0 && Se <= pe.width && Le <= pe.height, ue();
    }, de = (Q) => {
      const pe = Z.current;
      if (!pe.mouseInteraction || !pe.pulseOnClick || Q.button !== 0 || h || Q.target instanceof Element && Q.target.closest('a, button, input, textarea, select, label, [role="button"]'))
        return;
      const Se = Ee.getBoundingClientRect(), Le = Q.clientX - Se.left, rt = Q.clientY - Se.top;
      if (Le < 0 || rt < 0 || Le > Se.width || rt > Se.height) return;
      const ke = he(pe, Le, rt);
      ke && (T.pulse = { s: ke.s, age: 0, strength: 1, ribbon: ke.ribbon }), ue();
    }, ge = () => {
      T.pointer.inside = !1, ue();
    }, se = () => {
      V = 0, ue();
    }, we = new ResizeObserver(xe);
    we.observe(Ee);
    const be = new IntersectionObserver((Q) => {
      ee = Q.some((pe) => pe.isIntersecting), ee && (V = 0, ue());
    });
    return be.observe(Ee), window.addEventListener("pointermove", te, { passive: !0 }), window.addEventListener("pointerdown", de), document.documentElement.addEventListener("pointerleave", ge), document.addEventListener("visibilitychange", se), xe(), ue(), Ne.current = () => {
      N || Oe(), ue();
    }, () => {
      re = !1, cancelAnimationFrame(N), Ne.current = null, we.disconnect(), be.disconnect(), window.removeEventListener("pointermove", te), window.removeEventListener("pointerdown", de), document.documentElement.removeEventListener("pointerleave", ge), document.removeEventListener("visibilitychange", se), P.deleteVertexArray(dt), [Qe, ...I].forEach((Q) => {
        Q.texture && P.deleteTexture(Q.texture), P.deleteFramebuffer(Q.framebuffer);
      }), [Ge, Ye, He, qe, it, ft].forEach((Q) => P.deleteProgram(Q.program));
    };
  }, []), et.useEffect(() => {
    var Ee;
    (Ee = Ne.current) == null || Ee.call(Ne);
  });
  const { className: ce = "", ...j } = ae;
  return /* @__PURE__ */ dn.jsx("div", { ref: oe, className: `ghost-fibers-container${ce ? ` ${ce}` : ""}`, ...j, children: /* @__PURE__ */ dn.jsx("canvas", { ref: ze, className: "ghost-fibers-canvas", "aria-hidden": "true" }) });
};
let an = null;
const Sl = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])'
].join(","), Kn = (i, e, t) => {
  i.getAttribute(e) !== t && i.setAttribute(e, t);
}, Lr = (i) => {
  if (i.tabIndex < 0 || i.closest("[inert]") || i.getAttribute("aria-disabled") === "true") return !1;
  const e = window.getComputedStyle(i);
  return e.display !== "none" && e.visibility !== "hidden" && i.getClientRects().length > 0;
};
function Q0() {
  const i = document.querySelector(".header");
  if ((an == null ? void 0 : an.header) === i && (i != null && i.isConnected))
    return an.sync(), an.destroy;
  if (an == null || an.destroy(), !i) return () => {
  };
  const e = i.querySelector(".header-dropdown"), t = i.querySelector(".header-menu"), n = i.querySelector(".header-menu-list"), r = Array.from(i.querySelectorAll(".header-menu-toggle"));
  if (!e || !t || !r.length) return () => {
  };
  e.id || (e.id = "personal-navigation-dropdown"), Kn(e, "aria-label", "网站导航");
  const s = window.matchMedia("(max-width: 767px)");
  let o = !1, a = !1, c = !1, l = !1, d = null, f = r[0];
  const u = () => i.classList.contains("on-open-nav") || t.classList.contains("active") || r.some((w) => w.classList.contains("active")), m = () => {
    const w = f != null && f.isConnected && Lr(f) ? f : r.find(Lr);
    w == null || w.focus({ preventScroll: !0 });
  }, _ = () => {
    const w = u(), S = !s.matches && i.classList.contains("show-menu") && !w;
    r.forEach((M) => {
      Kn(M, "type", "button"), Kn(M, "aria-controls", e.id), Kn(M, "aria-expanded", String(w)), Kn(M, "aria-label", w ? "关闭导航菜单" : "打开导航菜单"), Kn(M, "tabindex", S ? "-1" : "0");
    }), !w && o && !l && (c || e.contains(document.activeElement)) && m(), e.inert = !w, Kn(e, "aria-hidden", String(!w)), n && (n.inert = !S, Kn(n, "aria-hidden", String(!S))), w && !o && a && (d = window.requestAnimationFrame(() => {
      var M;
      d = null, u() && i.isConnected && ((M = Array.from(e.querySelectorAll(Sl)).find(Lr)) == null || M.focus({ preventScroll: !0 }));
    })), w || (c = !1, o && (l = !1)), o = w;
  }, y = (w) => {
    var M, E, R, v;
    const S = (E = (M = w.target).closest) == null ? void 0 : E.call(M, ".header-menu-toggle");
    if (S && i.contains(S))
      f = S, u() || (a = w.detail === 0, l = !1);
    else if (u()) {
      const A = (v = (R = w.target).closest) == null ? void 0 : v.call(R, "a[href]");
      l = !!(A && /^https?:$/.test(A.protocol));
    }
  }, p = (w) => {
    if (!u()) return;
    if (w.key === "Escape") {
      w.preventDefault(), w.stopPropagation(), c = !0, l = !1, (f != null && f.isConnected ? f : r[0]).click();
      return;
    }
    if (w.key !== "Tab" || !s.matches) return;
    const S = [
      ...r,
      ...e.querySelectorAll(Sl)
    ].filter(Lr);
    if (!S.length) return;
    const M = S.indexOf(document.activeElement);
    (M < 0 || w.shiftKey && M === 0 || !w.shiftKey && M === S.length - 1) && (w.preventDefault(), S[w.shiftKey ? S.length - 1 : 0].focus({ preventScroll: !0 }));
  }, g = new MutationObserver(_);
  g.observe(i, {
    attributes: !0,
    attributeFilter: ["class"],
    childList: !0,
    subtree: !0
  }), i.addEventListener("click", y, !0), document.addEventListener("keydown", p, !0), s.addEventListener("change", _);
  const C = {
    header: i,
    sync: _,
    destroy() {
      g.disconnect(), i.removeEventListener("click", y, !0), document.removeEventListener("keydown", p, !0), s.removeEventListener("change", _), d !== null && window.cancelAnimationFrame(d), an === C && (an = null);
    }
  };
  return an = C, _(), C.destroy;
}
function j0(i) {
  const e = i.querySelector(".career-hero-description .txt"), t = i.querySelector(".career-hero-button"), n = t == null ? void 0 : t.querySelector(".btn"), r = i.querySelector("#career-history");
  if (!e || !n || !r) return () => {
  };
  const s = e.textContent, o = window.matchMedia("(prefers-reduced-motion: reduce)");
  let a = !1, c, l, d, f = 0, u = 0;
  const m = async (p = !1) => {
    var w, S, M, E;
    const g = ++u;
    if ((w = c == null ? void 0 : c.animation) == null || w.kill(), e.textContent = s, e.removeAttribute("style"), o.matches) return;
    const C = new Vc({ el: e, isDisableRevert: !0, paused: !0 });
    if (c = C, await Promise.resolve(), a || g !== u) {
      (S = C.animation) == null || S.kill();
      return;
    }
    p ? (M = C.animation) == null || M.delay(0.1).play() : (E = C.animation) == null || E.progress(1).pause();
  }, _ = (p) => {
    if (p.button !== 0 || p.metaKey || p.ctrlKey || p.shiftKey || p.altKey) return;
    p.preventDefault();
    const g = () => r.focus({ preventScroll: !0 });
    In.lenis ? In.scrollTo(r, { immediate: o.matches, onComplete: g }) : (r.scrollIntoView({ behavior: o.matches ? "instant" : "smooth", block: "start" }), g());
  }, y = () => {
    var p;
    (p = l == null ? void 0 : l.animation) == null || p.progress(1).kill(), m();
  };
  return t.addEventListener("click", _), o.addEventListener("change", y), document.fonts.ready.then(async () => {
    a || !i.isConnected || (await m(!0), !(a || !i.isConnected) && (o.matches || (l = new Gc({
      el: n,
      from: { y: 10 * parseFloat(getComputedStyle(document.documentElement).fontSize) },
      paused: !0
    }), l.animation.delay(0.2).play()), i.classList.add("career-content-ready"), f = e.getBoundingClientRect().width, d = new ResizeObserver(() => {
      const p = e.getBoundingClientRect().width;
      Math.abs(p - f) < 0.5 || (f = p, m());
    }), d.observe(e)));
  }), () => {
    var p, g;
    a = !0, u++, d == null || d.disconnect(), (p = c == null ? void 0 : c.animation) == null || p.kill(), (g = l == null ? void 0 : l.animation) == null || g.kill(), t.removeEventListener("click", _), o.removeEventListener("change", y);
  };
}
const zo = (i, e = 0, t = 1) => Math.min(t, Math.max(e, i)), Ml = (i, e, t, n, r) => {
  const s = 1 - r;
  return s * s * s * i + 3 * s * s * r * e + 3 * s * r * r * t + r * r * r * n;
};
function Go(i, e, t) {
  const n = zo(i);
  if (e < 992)
    return {
      x: e * (0.115 + Math.sin(n * Math.PI * 2 - 0.5) * 0.027 + n * 0.025),
      y: t * (0.025 + 0.95 * n)
    };
  const r = [
    [[0.76, 0.02], [0.85, 0.075], [0.78, 0.17], [0.58, 0.25]],
    [[0.58, 0.25], [0.34, 0.35], [0.3, 0.48], [0.43, 0.58]],
    [[0.43, 0.58], [0.55, 0.69], [0.73, 0.82], [0.84, 0.96]]
  ], s = [0, 0.29, 0.64, 1], o = n < s[1] ? 0 : n < s[2] ? 1 : 2, a = (n - s[o]) / (s[o + 1] - s[o]), c = r[o];
  return {
    x: e * Ml(c[0][0], c[1][0], c[2][0], c[3][0], a),
    y: t * Ml(c[0][1], c[1][1], c[2][1], c[3][1], a)
  };
}
class eg extends Tn {
  constructor(e, t) {
    super(), this.width = e, this.height = t, this.arcLengthDivisions = 1600;
  }
  getPoint(e, t = new G()) {
    const n = Go(e, this.width, this.height);
    return t.set(n.x - this.width / 2, this.height / 2 - n.y, Math.sin(e * Math.PI) * 9);
  }
}
const tg = `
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
`, ng = `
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
function ig(i, { onReady: e } = {}) {
  let t;
  try {
    t = new Sc({ alpha: !0, antialias: !0, powerPreference: "low-power" });
  } catch {
    return i.dataset.renderer = "unavailable", { setProgress() {
    }, resize() {
    }, dispose() {
    } };
  }
  t.setClearColor(0, 0), t.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)), t.outputColorSpace = Zt, t.domElement.setAttribute("aria-hidden", "true"), t.domElement.style.cssText = "display:block;width:100%;height:100%;pointer-events:none", i.appendChild(t.domElement);
  const n = new tc(), r = new Qr(-1, 1, 1, -1, 0.1, 2e3);
  r.position.z = 1e3;
  const s = window.matchMedia("(prefers-reduced-motion: reduce)"), o = [];
  let a = 0, c = 0, l = 0, d = 0, f = !1, u = !1, m = !1, _ = 0, y = 0, p = 0, g = !0;
  const C = () => {
    for (const D of o)
      n.remove(D), D.geometry.dispose(), D.material.dispose();
    o.length = 0;
  }, w = () => {
    if (u || !i.isConnected) return;
    const D = Math.max(1, i.clientWidth), q = Math.max(1, i.clientHeight);
    if (D === a && q === c) return;
    a = D, c = q, t.setSize(a, c, !1), r.left = -a / 2, r.right = a / 2, r.top = c / 2, r.bottom = -c / 2, r.updateProjectionMatrix(), C();
    const Y = new eg(a, c), B = a < 992 ? 3.15 : Math.min(6.4, Math.max(4.4, a * 325e-5));
    for (const [W, H] of [[2, 3.8], [1, 0.39], [0, 1]]) {
      const L = new na(Y, 640, B * H, W === 2 ? 12 : 16, !1), ne = L.getAttribute("uv");
      for (let oe = 0; oe < ne.count; oe++) ne.setX(oe, Y.getUtoTmapping(ne.getX(oe)));
      const ie = new nn({
        vertexShader: tg.replace("RADIUS", (B * H).toFixed(6)),
        fragmentShader: ng,
        transparent: !0,
        depthWrite: !1,
        side: Fn,
        blending: W === 2 ? Xs : li,
        uniforms: {
          uTime: { value: p },
          uProgress: { value: l },
          uPointer: { value: d },
          uMotion: { value: s.matches ? 0 : 1 },
          uLayer: { value: W }
        }
      }), ae = new hn(L, ie);
      ae.renderOrder = 3 - W, o.push(ae), n.add(ae);
    }
    g = !0, M();
  }, S = (D) => {
    if (_ = 0, u || m || !f || document.hidden) return;
    const q = D - y;
    if (q >= 24 || g) {
      p += Math.min(q || 24, 50) / 1e3, y = D;
      for (const Y of o) {
        const B = Y.material.uniforms;
        B.uTime.value = s.matches ? 0 : p, B.uProgress.value = l, B.uPointer.value = d, B.uMotion.value = s.matches ? 0 : 1;
      }
      t.render(n, r), g = !1;
    }
    s.matches || M();
  };
  function M() {
    !_ && !u && !m && f && !document.hidden && (_ = requestAnimationFrame(S));
  }
  const E = () => {
    document.hidden ? (cancelAnimationFrame(_), _ = 0) : (g = !0, M());
  }, R = () => {
    g = !0, M();
  }, v = (D) => {
    D.preventDefault(), m = !0, cancelAnimationFrame(_), _ = 0;
  }, A = () => {
    m = !1, g = !0, M();
  }, O = new IntersectionObserver(([D]) => {
    f = D.isIntersecting, f ? (g = !0, M()) : (cancelAnimationFrame(_), _ = 0);
  }, { rootMargin: "160px" });
  O.observe(i);
  const U = new ResizeObserver(w);
  return U.observe(i), document.addEventListener("visibilitychange", E), s.addEventListener("change", R), t.domElement.addEventListener("webglcontextlost", v), t.domElement.addEventListener("webglcontextrestored", A), w(), i.dataset.renderer = "webgl", e == null || e(), {
    setProgress(D, q = 0.5, Y = 0.5) {
      const B = zo(D), W = zo(Math.hypot(q - 0.5, Y - 0.5) * 1.4);
      Math.abs(l - B) < 3e-5 && Math.abs(d - W) < 1e-3 || (l = B, d = W, g = !0, M());
    },
    resize: w,
    dispose() {
      u = !0, cancelAnimationFrame(_), O.disconnect(), U.disconnect(), document.removeEventListener("visibilitychange", E), s.removeEventListener("change", R), t.domElement.removeEventListener("webglcontextlost", v), t.domElement.removeEventListener("webglcontextrestored", A), C(), t.dispose(), t.forceContextLoss(), t.domElement.remove();
    }
  };
}
const yc = (i, e = 0, t = 1) => Math.min(t, Math.max(e, i)), Gs = (i) => {
  const e = yc(i);
  return e * e * (3 - 2 * e);
};
function rg(i) {
  const e = i.querySelector(".career-timeline"), t = e == null ? void 0 : e.querySelector(".career-timeline-tube");
  if (!t) return () => {
  };
  const n = [...e.querySelectorAll(".career-timeline-entry")], r = matchMedia("(prefers-reduced-motion: reduce)"), s = matchMedia("(pointer: coarse)"), o = ig(t);
  let a = [], c = 0, l = 0, d = !1, f = 0, u = !1, m = !1, _ = 0.5, y = 0.58, p = 0, g = 0;
  const C = (q) => {
    let Y = 0, B = 1;
    for (let W = 0; W < 18; W++) {
      const H = (Y + B) / 2;
      Go(H, c, l).y < q ? Y = H : B = H;
    }
    return (Y + B) / 2;
  }, w = (q) => {
    if (f = 0, u || !d || document.hidden) return;
    const Y = t.getBoundingClientRect(), B = innerHeight, W = Gs(-e.getBoundingClientRect().top / (B * 0.35)), H = m && !s.matches ? yc(y, 0.16, 0.9) * B : B * 0.61, L = C(H - Y.top), ne = Math.min(q - g || 16.7, 80);
    g = q, p = r.matches ? L : p + (L - p) * (1 - Math.exp(-ne / 125)), o.setProgress(r.matches ? 1 : p, _, y), e.style.setProperty("--timeline-progress", p.toFixed(4)), n.forEach((ie, ae) => {
      const oe = a[ae];
      if (!oe) return;
      const ze = Y.top + oe.y, Ne = Gs((p - oe.t + 0.075) / 0.12), Fe = r.matches ? 0 : Gs((B * 0.31 - ze) / (B * 0.4)) * W, Z = ie.matches(":hover, :focus-within"), ce = Z || r.matches ? 1 : (0.74 + 0.26 * Ne) * (1 - Fe);
      ie.style.setProperty("--node-opacity", ce.toFixed(3)), ie.style.setProperty("--node-blur", `${Z ? 0 : (Fe * 8).toFixed(2)}px`), ie.style.setProperty("--node-scale", Z ? 1 : (1 - Fe * 0.16).toFixed(3)), ie.style.setProperty("--node-recede", `${Z ? 0 : (-Fe * 44).toFixed(2)}px`), ie.style.setProperty("--node-light", Ne.toFixed(3)), ie.classList.toggle("is-reached", Ne > 0.5);
    }), Math.abs(p - L) > 1e-4 && S();
  };
  function S() {
    !f && !u && d && !document.hidden && (f = requestAnimationFrame(w));
  }
  const M = () => {
    c = t.clientWidth, l = t.clientHeight;
    const q = c < 992;
    a = n.map((Y) => {
      const B = Number(Y.dataset.progress), W = Go(B, c, l);
      Y.style.setProperty("--node-x", `${W.x}px`), Y.style.setProperty("--node-y", `${W.y}px`);
      const H = !q && Y.dataset.side === "left", L = H ? W.x - c * 0.045 : c * 0.965 - W.x, ne = q ? 23 : B > 0.64 && !H ? c * 0.125 : c * 0.02;
      return Y.style.setProperty("--node-gap", `${ne}px`), Y.style.setProperty("--node-width", `${Math.min(q ? c * 0.76 : c * 0.275, L - ne)}px`), { ...W, t: B };
    }), o.resize(), S();
  }, E = (q) => {
    q.pointerType !== "touch" && (m = !0, _ = q.clientX / innerWidth, y = q.clientY / innerHeight, S());
  }, R = () => {
    m = !1, S();
  }, v = () => {
    m = !1, S();
  }, A = () => S(), O = () => {
    document.hidden ? (cancelAnimationFrame(f), f = 0) : S();
  }, U = new IntersectionObserver(([q]) => {
    d = q.isIntersecting, d ? (g = 0, S()) : (cancelAnimationFrame(f), f = 0);
  }, { rootMargin: "100px" }), D = new ResizeObserver(M);
  return U.observe(e), D.observe(e), document.addEventListener("scroll", v, { passive: !0, capture: !0 }), window.addEventListener("resize", M, { passive: !0 }), e.addEventListener("pointermove", E, { passive: !0 }), e.addEventListener("pointerleave", R), e.addEventListener("focusin", A), e.addEventListener("focusout", A), document.addEventListener("visibilitychange", O), r.addEventListener("change", M), M(), e.classList.add("timeline-ready"), () => {
    u = !0, cancelAnimationFrame(f), U.disconnect(), D.disconnect(), document.removeEventListener("scroll", v, !0), window.removeEventListener("resize", M), e.removeEventListener("pointermove", E), e.removeEventListener("pointerleave", R), e.removeEventListener("focusin", A), e.removeEventListener("focusout", A), document.removeEventListener("visibilitychange", O), r.removeEventListener("change", M), o.dispose();
  };
}
let $n;
function Ec() {
  const i = document.querySelector(".home-hero-title"), e = document.querySelector(".home-hero-desc"), t = e == null ? void 0 : e.querySelector(".personal-hero-summary");
  if (($n == null ? void 0 : $n.title) === i && (i != null && i.isConnected) || ($n == null || $n.dispose(), $n = null, !i || !e || !t)) return;
  let n = !1, r, s = 0, o = 0;
  const a = () => {
    if (n || !t.isConnected) return;
    const d = [...t.querySelectorAll(".split-line")];
    if (!d.length) return;
    if (d.some((u) => parseFloat(getComputedStyle(u).getPropertyValue("--bg-progress")) < 99.99)) {
      r = window.setTimeout(a, 120);
      return;
    }
    t.textContent = t.getAttribute("aria-label");
    const f = kc({ selector: t, type: "lines", isMask: !1 });
    f == null || f.elements.forEach((u) => {
      u.classList.add("split-line-p"), u.style.setProperty("--bg-progress", "100"), u.style.setProperty("--color-final", getComputedStyle(t).color);
    });
  }, c = () => {
    if (n || !i.isConnected) return;
    const d = i.getBoundingClientRect().width;
    d > 0 && Math.abs(d - o) >= 0.5 && (o = d, e.style.setProperty("--personal-hero-summary-width", `${d}px`));
    const f = t.getBoundingClientRect().width;
    f <= 0 || Math.abs(f - s) < 0.5 || (s = f, window.clearTimeout(r), r = window.setTimeout(a, 120));
  }, l = new ResizeObserver(c);
  l.observe(i), l.observe(e), c(), document.fonts.ready.then(c), $n = {
    title: i,
    dispose() {
      n = !0, l.disconnect(), window.clearTimeout(r);
    }
  };
}
const Dr = /* @__PURE__ */ new Map(), bc = "portfolioProjectScroll";
var Dl, Il;
let yl = ((Dl = performance.getEntriesByType("navigation")[0]) == null ? void 0 : Dl.type) === "back_forward" ? (Il = window.history.state) == null ? void 0 : Il[bc] : void 0;
document.addEventListener("click", (i) => {
  var n, r, s;
  if (i.button !== 0 || i.metaKey || i.ctrlKey || i.shiftKey || i.altKey) return;
  const e = (r = (n = i.target).closest) == null ? void 0 : r.call(n, ".portfolio-project-tile[href]");
  if (!e || !e.pathname.startsWith("/projects/")) return;
  const t = ((s = In.lenis) == null ? void 0 : s.actualScroll) ?? window.scrollY;
  window.history.replaceState({ ...window.history.state, [bc]: t }, "");
}, !0);
function sg(i) {
  const e = window.location.hash.slice(1), t = [...i.querySelectorAll(".portfolio-project-showcase")].find((s) => e && (s.id === e || s.getAttribute("aria-labelledby") === e)), n = yl;
  yl = void 0;
  const r = !e && Number.isFinite(n);
  !t && !r || requestAnimationFrame(() => {
    if (!i.isConnected || window.location.hash.slice(1) !== e) return;
    const { lenis: s } = In;
    if (r) {
      s ? (s.resize(), In.scrollTo(n, { immediate: !0, force: !0 })) : window.scrollTo({ top: n, behavior: "instant" });
      return;
    }
    if (!s) {
      t.scrollIntoView({ block: "start" });
      return;
    }
    const o = s.options.wrapper, a = o === window || o === document.documentElement, c = a ? document.scrollingElement : o, l = a ? 0 : c.getBoundingClientRect().top, d = parseFloat(getComputedStyle(t).scrollMarginBlockStart), f = c.scrollTop + t.getBoundingClientRect().top - l - d;
    s.resize(), In.scrollTo(f, { immediate: !0, force: !0 });
  });
}
function og() {
  for (const [i, e] of Dr)
    i.isConnected || (e.disconnect(), Dr.delete(i));
  typeof IntersectionObserver != "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.querySelectorAll(".portfolio-project-showcase").forEach((i) => {
    if (Dr.has(i)) return;
    const e = new IntersectionObserver((t) => {
      const n = t.filter(({ isIntersecting: s }) => s), r = [...i.querySelectorAll("[data-project-reveal]")];
      n.sort((s, o) => r.indexOf(s.target) - r.indexOf(o.target)), n.forEach(({ target: s }, o) => {
        s.style.setProperty("--project-reveal-delay", `${o * 150}ms`), s.classList.replace("project-reveal-pending", "project-reveal-visible"), e.unobserve(s);
      });
    }, { rootMargin: "0px 0px -15% 0px" });
    i.querySelectorAll("[data-project-reveal]").forEach((t) => {
      t.classList.add("project-reveal-pending"), e.observe(t);
    }), Dr.set(i, e);
  });
}
const Vo = "Zhu Yan's Visual Works", Tc = "/runtime/media/zhu-yan-visual-works-logo.svg", Ac = "/runtime/media/china-loader-map.png", ag = [
  [409.4, 199, "Shanghai"],
  [399.4, 195.2, "Suzhou"],
  [387.3, 181.3, "Nanjing"]
], lg = [
  [
    [377.375, 140.6],
    [202.665, 134.85],
    [181.705, 116.56],
    [356.415, 219.53],
    [380.375, 114.99]
  ],
  [
    [184.195, 212.21],
    [362.405, 173.53],
    [231.615, 94.08],
    [280.535, 113.42],
    [189.685, 185.03]
  ],
  [
    [318.475, 158.9],
    [441.275, 97.74],
    [207.155, 101.92],
    [401.335, 74.22]
  ],
  [
    [266.565, 217.44],
    [397.845, 44.95],
    [387.855, 237.3],
    [372.385, 88.33]
  ],
  [
    [270.055, 175.1],
    [225.625, 128.06],
    [338.445, 261.87],
    [160.235, 143.74]
  ],
  [
    [364.895, 247.23],
    [149.255, 189.21],
    [255.575, 150.01],
    [273.545, 244.62]
  ]
], El = (i, { office: e = !1 } = {}) => {
  const t = "http://www.w3.org/2000/svg", n = document.createElementNS(t, "svg");
  return n.setAttribute("width", "100%"), n.setAttribute("viewBox", "0 0 606 311"), n.setAttribute("fill", "none"), n.setAttribute("aria-hidden", "true"), n.classList.add("svg"), i.forEach(([r, s, o]) => {
    const a = document.createElementNS(t, "circle");
    a.setAttribute("cx", String(r)), a.setAttribute("cy", String(s)), a.setAttribute("r", e ? "4.57278" : "5"), a.setAttribute("fill", e ? "#0016CB" : "#111111"), e || a.setAttribute("fill-opacity", "0.16"), o && (a.dataset.location = o), n.append(a);
  }), n;
}, cg = (i) => {
  const e = i == null ? void 0 : i.querySelector(".footer-main-map"), t = e == null ? void 0 : e.querySelector(".contact-hero-map-img"), n = t == null ? void 0 : t.querySelector(
    "img:not(.personal-footer-map-density-layer)"
  );
  if (!e || !t || !n) return;
  e.classList.add("personal-footer-china-map"), e.dataset.mapRegion = "china", e.setAttribute(
    "aria-label",
    "中国点阵地图，标注上海、苏州与南京"
  ), t.querySelectorAll(".personal-footer-map-density-layer").forEach((a) => a.remove()), n.removeAttribute("srcset"), n.removeAttribute("sizes"), n.setAttribute("src", Ac), n.setAttribute("alt", "中国点阵地图，标注上海、苏州与南京"), n.classList.add("personal-footer-map-base");
  const r = n.cloneNode(!1);
  r.removeAttribute("loading"), r.setAttribute("alt", ""), r.setAttribute("aria-hidden", "true"), r.classList.remove("personal-footer-map-base"), r.classList.add("personal-footer-map-density-layer"), t.append(r);
  const s = e.querySelector(".contact-hero-map-dot.office");
  s == null || s.replaceChildren(
    El(ag, { office: !0 })
  ), e.querySelectorAll(
    ".contact-hero-map-dot.world-wide"
  ).forEach((a, c) => {
    a.replaceChildren(
      El(
        lg[c] || []
      )
    );
  });
}, We = (i, e, { chinese: t = !1 } = {}) => {
  if (!i) return;
  const n = i.querySelectorAll(".txt");
  n.length ? n.forEach((r) => {
    r.textContent = e, r.dataset.originalText = e, r.style.width = "", r.classList.toggle("personal-font-misans", t);
  }) : (i.textContent = e, i.classList.toggle("personal-font-misans", t)), i.setAttribute("aria-label", e);
}, Pi = (i, e, t) => {
  if (!i) return null;
  let n = i;
  if (i.tagName !== "A") {
    for (n = document.createElement("a"), [...i.attributes].forEach(({ name: r, value: s }) => {
      ["role", "aria-disabled", "tabindex"].includes(r) || n.setAttribute(r, s);
    }); i.firstChild; ) n.appendChild(i.firstChild);
    i.replaceWith(n);
  }
  return n.setAttribute("href", e), n.setAttribute("aria-label", t), n.removeAttribute("role"), n.removeAttribute("aria-disabled"), n.removeAttribute("tabindex"), n.classList.remove("personal-static-route"), n;
}, ug = () => {
  document.querySelectorAll(
    ".personal-copy-review-outline, .personal-review-outline"
  ).forEach((i) => {
    i.classList.remove(
      "personal-copy-review-outline",
      "personal-review-outline"
    );
  });
}, fg = () => {
  document.documentElement.lang = "zh-CN", document.body.classList.add("personal-language-zh");
}, bl = (i) => {
  if (!i || i.querySelector(":scope > .personal-brand-wordmark"))
    return;
  const e = document.createElement("span");
  e.className = "personal-brand-wordmark", e.textContent = Vo, e.setAttribute("aria-hidden", "true"), i.append(e);
}, wc = () => {
  document.querySelectorAll(".header-logo").forEach((i) => {
    bl(i), i.setAttribute("aria-label", Vo);
  }), document.querySelectorAll(".loader-logo-ic").forEach(bl), document.querySelectorAll(".footer-logo-placeholder img, #source-image-footer").forEach((i) => {
    i.removeAttribute("srcset"), i.removeAttribute("sizes"), i.setAttribute("src", Tc), i.setAttribute("alt", Vo), i.id === "source-image-footer" && i.setAttribute("loading", "eager");
  });
};
let Tl = !1;
const Vs = (i) => {
  var s;
  const e = (s = i == null ? void 0 : i.closest) == null ? void 0 : s.call(i, '[data-cursor="link"]'), t = !!(e && (e.matches('a[href^="mailto:"]') || e.querySelector('a[href^="mailto:"]'))), n = t ? ["EMAIL", "ME"] : ["VIEW", "MY WORK"], r = n.join(" ");
  document.querySelectorAll(".cursor-hover-txt").forEach((o) => {
    o.dataset.originalText !== r && (o.replaceChildren(
      document.createTextNode(n[0]),
      document.createElement("br"),
      document.createTextNode(n[1])
    ), o.dataset.originalText = r, o.setAttribute("aria-label", t ? "发送邮件" : r));
  });
}, dg = () => {
  Vs(document.querySelector('[data-cursor="link"]:hover')), !Tl && (document.addEventListener("pointerover", (i) => {
    Vs(i.target);
  }, { passive: !0 }), document.addEventListener("pointerout", (i) => {
    Vs(i.relatedTarget);
  }, { passive: !0 }), Tl = !0);
}, Al = () => {
  const i = document.querySelector(".personal-capability-title-zh"), e = document.querySelector(
    ".personal-capability-description-zh"
  ), t = document.querySelector(
    ".home-testi-title .heading"
  );
  if (!i || !e || !t) return;
  const n = window.getComputedStyle(i), r = window.getComputedStyle(e), s = window.getComputedStyle(t), o = document.documentElement.style;
  o.setProperty("--personal-peer-title-size", n.fontSize), o.setProperty(
    "--personal-peer-title-line-height",
    n.lineHeight
  ), o.setProperty(
    "--personal-peer-description-size",
    r.fontSize
  ), o.setProperty(
    "--personal-peer-description-line-height",
    r.lineHeight
  ), o.setProperty(
    "--personal-upstream-main-title-size",
    s.fontSize
  ), o.setProperty(
    "--personal-upstream-main-title-line-height",
    s.lineHeight
  );
}, hg = () => {
  if (Al(), window.__personalPeerTypographyResizeHandler) return;
  let i = null;
  const e = () => {
    i && window.cancelAnimationFrame(i), i = window.requestAnimationFrame(() => {
      i = null, Al();
    });
  };
  window.addEventListener("resize", e, { passive: !0 }), window.__personalPeerTypographyResizeHandler = e;
}, pg = (i) => {
  document.querySelectorAll(i).forEach((e) => {
    (e.closest(".header-link-wrap") || e).remove();
  });
}, wl = (i, e) => {
  const t = document.querySelector(i), n = document.querySelector(e), r = (t == null ? void 0 : t.closest(".header-link-wrap")) || t, s = (n == null ? void 0 : n.closest(".header-link-wrap")) || n;
  r && s && r.parentElement === s.parentElement && s.parentElement.insertBefore(r, s);
}, mg = () => {
  const i = document.querySelector(
    '.related-news-link[href*="carboncare.org"]'
  );
  if (!i) return;
  const e = i.nextElementSibling;
  (e == null ? void 0 : e.textContent.trim()) === "|" && e.remove(), i.remove();
}, gg = () => {
  const i = document.querySelector(
    '.related-news-link[href*="wisegrid.net"], .personal-date-utility'
  );
  i && (i.removeAttribute("href"), i.removeAttribute("target"), i.removeAttribute("rel"), i.classList.add("personal-date-utility"), i.setAttribute("role", "text"), We(i, "AUGUST 2026"));
}, vg = () => {
  const i = "LOOKING FOR A ROLE THAT'S A BETTER FIT";
  document.querySelectorAll(".header-linkedin-item").forEach((e) => {
    e.removeAttribute("href"), e.removeAttribute("target"), e.removeAttribute("rel"), e.classList.add("personal-status-utility"), e.setAttribute("role", "text"), We(e, i);
  });
}, _g = () => {
  const i = document.querySelector(".header-dropdown-bot-label");
  We(i, "My Email Address");
  const e = document.querySelector(".header-dropdown-bot-link");
  e && (e.setAttribute("href", "mailto:www.zhuyan321@qq.com"), We(e, "www.zhuyan321@qq.com"));
}, xg = () => {
  var a, c;
  const i = document.querySelector(".home-intro");
  if (!i) return;
  const e = i.closest(".home-intro-wrap"), t = e == null ? void 0 : e.querySelector(
    ":scope > .personal-intro-feather"
  );
  t && ((a = t.__personalIntroBoundaryObserver) == null || a.disconnect(), t.remove()), e == null || e.style.removeProperty("--personal-intro-overlap-height");
  const n = i.querySelector(".home-intro-thumb img");
  n && (n.src = "/runtime/media/portfolio-hmi-cockpit-unbranded-v2.png", n.removeAttribute("srcset"), n.removeAttribute("sizes"), n.setAttribute("width", "3200"), n.setAttribute("height", "1811"), n.loading = "lazy", n.decoding = "async", n.alt = "智能座舱 HMI 设计系统与驾驶舱体验", (c = n.closest(".home-intro-thumb")) == null || c.classList.add("personal-hmi-cockpit-thumb"));
  const r = i.querySelector(".home-intro-title .heading");
  if (r) {
    const l = document.createElement("span");
    l.className = "cl-note personal-font-misans", l.textContent = "构建设计系统。", r.replaceChildren(
      l,
      document.createElement("br"),
      document.createTextNode("塑造"),
      document.createElement("br"),
      document.createTextNode("用户体验。")
    ), r.classList.add("personal-font-misans", "personal-intro-title-zh"), r.setAttribute("aria-label", "构建设计系统。塑造用户体验。");
  }
  We(
    i.querySelector(".home-intro-desc"),
    "聚焦智能座舱与数字仪表，以下三项数据概括我的专业积累。",
    { chinese: !0 }
  );
  const s = i.querySelector(".home-intro-btn");
  s && (s.setAttribute("href", "/insights"), We(s, "项目经历", { chinese: !0 })), We(
    i.querySelector(".home-intro-label"),
    "从复杂系统中，提炼清晰体验",
    { chinese: !0 }
  );
  const o = [
    { value: "9", suffix: "+", label: "年视觉与产品设计经验" },
    { value: "10", suffix: "+", label: "参与的智能座舱与智能终端项目" },
    { value: "5", suffix: "+", label: "个 HMI 项目组件库独立搭建" }
  ];
  i.querySelectorAll(".home-intro-stats-item").forEach((l, d) => {
    const f = o[d];
    if (!f) return;
    const u = l.querySelector(".home-intro-stats-item-val .heading");
    if (u) {
      const m = document.createElement("span");
      m.setAttribute("data-count", ""), m.textContent = f.value, u.replaceChildren(m, document.createTextNode(f.suffix)), u.setAttribute("aria-label", `${f.value}${f.suffix}`);
    }
    We(
      l.querySelector(".home-intro-stats-item-desc"),
      f.label,
      { chinese: !0 }
    );
  });
}, Sg = () => {
  const i = document.querySelector(".home-testi");
  if (!i) return;
  i.classList.add("personal-selected-projects");
  const e = i.querySelector(".home-testi-title .heading");
  if (e) {
    const s = document.createElement("span");
    s.className = "cl-note personal-font-misans", s.textContent = "规模化落地", e.replaceChildren(
      document.createTextNode("精选项目"),
      document.createElement("br"),
      document.createTextNode("智能座舱系统"),
      document.createElement("br"),
      s
    ), e.classList.add("personal-font-misans", "personal-projects-title"), e.setAttribute(
      "aria-label",
      "精选项目，智能座舱系统，规模化落地"
    );
  }
  We(
    i.querySelector(".home-testi-desc"),
    "四个代表项目，覆盖系统搭建、多车型交付、从零到一落地与座舱仪表设计。",
    { chinese: !0 }
  );
  const t = [
    {
      number: "01",
      category: "系统搭建",
      icon: "/runtime/media/portfolio-projects/system-foundations-v1.png",
      iconAlt: "模块组件与规范组成的设计系统点阵图标",
      name: "岚图",
      role: "牵头设计系统从 0 到 1",
      label: "组件库与规范 · 500+ 图标",
      description: "建立变量、组件、样式与资源库，为后续版本迭代提供统一基础。"
    },
    {
      number: "02",
      category: "规模交付",
      icon: "/runtime/media/portfolio-projects/multi-model-delivery-v1.png",
      iconAlt: "共享平台连接多车型的协同交付点阵图标",
      name: "多车型智能座舱",
      role: "负责设计统筹与质量交付",
      label: "5 个车型 · 2,000+ 界面",
      description: "协调约 5 人团队完成深浅色界面、车型适配与量产维护。"
    },
    {
      number: "03",
      category: "产品落地",
      icon: "/runtime/media/portfolio-projects/product-launch-v1.png",
      iconAlt: "连接提案与上线节点的产品落地点阵图标",
      name: "广汽丰田",
      role: "负责视觉方向与系统框架",
      label: "核心系统应用全覆盖",
      description: "推进设置、多媒体、互联、智能体、语音与桌面等核心体验从提案走向上线。"
    },
    {
      number: "04",
      category: "跨屏体验",
      icon: "/runtime/media/portfolio-projects/cockpit-cluster-v1.png",
      iconAlt: "中控与数字仪表相互连接的跨屏体验点阵图标",
      name: "北汽中控与数字仪表",
      role: "负责组件库与仪表主设计",
      label: "中控与仪表 · 深浅色适配",
      description: "覆盖桌面、车辆设置、车机管家与智能语音，梳理中控与仪表的信息层级和视觉语言。"
    }
  ], n = i.querySelector(".home-testi-list"), r = n == null ? void 0 : n.querySelector(".home-testi-item");
  if (n && r)
    for (; n.children.length < t.length; ) {
      const s = r.cloneNode(!0);
      s.removeAttribute("style"), s.querySelectorAll("[id]").forEach((o) => o.removeAttribute("id")), n.appendChild(s);
    }
  i.querySelectorAll(".home-testi-item").forEach((s, o) => {
    const a = t[o];
    if (!a) return;
    if (s.classList.add("personal-project-item"), s.setAttribute("data-hover-card", ""), !s.querySelector(".personal-project-decor")) {
      const f = document.createElement("div");
      f.className = "personal-project-decor", f.setAttribute("aria-hidden", "true");
      const u = document.createElement("div");
      u.className = "halftone hover-card", f.appendChild(u), s.appendChild(f);
    }
    const c = s.querySelector(".home-testi-item-thumb");
    if (c) {
      c.classList.add("personal-project-thumb");
      const f = c.querySelector("img");
      f && (f.src = a.icon, f.removeAttribute("srcset"), f.removeAttribute("sizes"), f.alt = a.iconAlt, f.removeAttribute("aria-hidden"));
      let u = c.querySelector(".personal-project-index");
      u || (u = document.createElement("div"), u.className = "personal-project-index personal-font-misans", u.setAttribute("aria-hidden", "true"), c.appendChild(u));
      const m = document.createElement("span");
      m.className = "personal-project-index-number", m.textContent = a.number;
      const _ = document.createElement("span");
      _.className = "personal-project-index-label", _.textContent = a.category, u.replaceChildren(_, m);
    }
    We(
      s.querySelector(".home-testi-item-name"),
      a.name,
      { chinese: !0 }
    ), We(
      s.querySelector(".home-testi-item-pos"),
      a.role,
      { chinese: !0 }
    ), s.querySelectorAll(
      ".home-testi-item-company .txt"
    ).forEach((f, u) => {
      f.textContent = u === 0 ? a.label : "", f.dataset.originalText = f.textContent, f.classList.add("personal-font-misans");
    });
    const d = s.querySelector(".home-testi-item-content .txt");
    if (d) {
      const f = document.createElement("p");
      f.textContent = a.description, d.replaceChildren(f), d.classList.add("personal-font-misans"), d.setAttribute("aria-label", a.description);
    }
  }), i.dataset.personalProjectHover || (i.dataset.personalProjectHover = "true", i.addEventListener("mousemove", (s) => {
    const o = s.target.closest(".personal-project-item");
    if (!o) return;
    const a = o.getBoundingClientRect(), c = o.querySelector(".halftone");
    c.style.setProperty("--x", `${(s.clientX - a.left) / a.width * 100}%`), c.style.setProperty("--y", `${(s.clientY - a.top) / a.height * 100}%`);
  }), i.addEventListener("mouseover", (s) => {
    const o = s.target.closest(".personal-project-item");
    o && !o.contains(s.relatedTarget) && o.querySelector(".halftone").style.setProperty("--size", "20%");
  }), i.addEventListener("mouseout", (s) => {
    const o = s.target.closest(".personal-project-item");
    o && !o.contains(s.relatedTarget) && o.querySelector(".halftone").style.setProperty("--size", "0%");
  }));
}, Mg = () => {
  const i = document.querySelector(".home-service-label");
  if (!i) return;
  let e = i.querySelector(".personal-service-label-text");
  e || (e = document.createElement("div"), e.className = "personal-service-label-text", i.replaceChildren(e)), e.textContent = "HOW I WORK", i.setAttribute("aria-label", "HOW I WORK");
}, yg = () => {
  const i = document.querySelector(".home-service-main");
  if (!i) return;
  const e = i.querySelector(".home-service-text-wrap .home-service-title .heading");
  if (e) {
    const l = document.createElement("span");
    l.className = "cl-note", l.textContent = "连接视觉方向、设计系统、原型验证与团队交付。", e.replaceChildren(
      document.createTextNode("以系统化方法，"),
      l
    ), e.classList.add("personal-font-misans", "personal-service-title-zh"), e.setAttribute(
      "aria-label",
      "以系统化方法，连接视觉方向、设计系统、原型验证与团队交付。"
    );
  }
  const t = i.querySelector(".home-service-text-wrap .home-service-sub .txt");
  t && (t.replaceChildren(
    document.createTextNode(
      "从需求梳理到视觉方向，我先建立清晰的体验原则与产品语言。"
    ),
    document.createElement("br"),
    document.createElement("br"),
    document.createTextNode(
      "再以设计系统、AI 辅助、网页原型与三维工作流完成验证，并协同团队推进交付。"
    )
  ), t.classList.add("personal-font-misans", "personal-service-summary-zh"), t.setAttribute(
    "aria-label",
    "从需求梳理到视觉方向，我先建立清晰的体验原则与产品语言。再以设计系统、AI 辅助、网页原型与三维工作流完成验证，并协同团队推进交付。"
  ));
  const n = [
    {
      title: ["复杂体验", "系统思维"],
      description: "梳理目标、场景与约束，明确问题边界。",
      icon: "/runtime/media/portfolio-capabilities/system-thinking-v2.png",
      iconAlt: "表达系统化思维的连接节点图标"
    },
    {
      title: ["视觉语言", "与方向"],
      description: "定义层级、节奏与风格，统一视觉判断。",
      icon: "/runtime/media/portfolio-capabilities/visual-direction-v2.png",
      iconAlt: "表达视觉方向的眼睛图标"
    },
    {
      title: ["可扩展", "设计系统"],
      description: "明确复用边界与变化规则，支持后续扩展。",
      icon: "/runtime/media/portfolio-capabilities/design-systems-v2.png",
      iconAlt: "表达设计系统的模块化网格图标"
    },
    {
      title: ["AI辅助", "设计"],
      description: "快速探索和比较方案，把精力留给关键判断。",
      icon: "/runtime/media/portfolio-capabilities/ai-assisted-creation-v2.png",
      iconAlt: "表达人工智能辅助创作的闪光图标"
    },
    {
      title: ["交互原型", "与验证"],
      description: "用网页与三维原型，提前验证交互和状态。",
      icon: "/runtime/media/portfolio-capabilities/rapid-prototyping-v2.png",
      iconAlt: "表达快速原型的界面窗口图标"
    },
    {
      title: ["团队协作", "与交付"],
      description: "对齐产品、研发与客户，推动关键决策落地。",
      icon: "/runtime/media/portfolio-capabilities/team-delivery-v2.png",
      iconAlt: "表达团队协作与项目交付的连接图标"
    }
  ], r = (l) => {
    l == null || l.querySelectorAll(".home-service-item").forEach((d, f) => {
      const u = n[f % n.length];
      if (!u) return;
      const m = d.querySelector(".home-service-item-title h3");
      m && (m.replaceChildren(
        document.createTextNode(u.title[0]),
        document.createElement("br"),
        document.createTextNode(u.title[1])
      ), m.classList.add(
        "personal-font-misans",
        "personal-capability-title-zh"
      ), m.setAttribute("aria-label", u.title.join(" ")));
      const _ = d.querySelector(".home-service-item-desc .txt");
      _ && (_.textContent = u.description, _.classList.add(
        "personal-font-misans",
        "personal-capability-description-zh"
      ), _.classList.toggle(
        "personal-capability-balanced-description",
        f % n.length === 3 || f % n.length === 5
      ));
      const y = d.querySelector(".home-service-item-ic img");
      y && (y.src = u.icon, y.removeAttribute("srcset"), y.removeAttribute("sizes"), y.alt = u.iconAlt);
    });
  };
  r(i);
  const s = document.querySelector(
    ".home-service-mb-second-screen"
  ), o = s == null ? void 0 : s.querySelector(
    ".home-service-mb-title .heading"
  );
  if (o) {
    const l = document.createElement("span");
    l.className = "cl-note", l.textContent = "连接视觉方向、设计系统、原型验证与团队交付。", o.replaceChildren(
      document.createTextNode("以系统化方法，"),
      l
    ), o.classList.add(
      "personal-font-misans",
      "personal-service-title-zh"
    ), o.setAttribute(
      "aria-label",
      "以系统化方法，连接视觉方向、设计系统、原型验证与团队交付。"
    );
  }
  const a = s == null ? void 0 : s.querySelector(
    ".home-service-mb-desc .txt"
  );
  a && (a.replaceChildren(
    document.createTextNode(
      "从需求梳理到视觉方向，我先建立清晰的体验原则与产品语言。"
    ),
    document.createElement("br"),
    document.createElement("br"),
    document.createTextNode(
      "再以设计系统、AI 辅助、网页原型与三维工作流完成验证，并协同团队推进交付。"
    )
  ), a.classList.add(
    "personal-font-misans",
    "personal-service-summary-zh"
  )), r(s), hg();
  const c = i.querySelector(".home-service-btn");
  c && (c.setAttribute("href", "/insights"), We(c, "VIEW PROJECTS"));
}, Eg = () => {
  const i = document.querySelector(".home-service-sub-content"), e = document.querySelectorAll(
    ".home-service-mb-second-screen .home-service-mb-text-wrap"
  ), t = e[1] || e[0] || null;
  if (!i && !t) return;
  const n = [
    {
      title: ["统一体验", "清晰表达"],
      description: "让页面、主题与状态保持一致，帮助用户更快理解并完成操作。",
      icon: "/runtime/media/portfolio-product-values/coherent-product-language-v2.png",
      iconAlt: "表达统一产品视觉语言的信息框图标"
    },
    {
      title: ["规模复用", "高效协作"],
      description: "减少重复设计与适配成本，让多项目协作更高效。",
      icon: "/runtime/media/portfolio-product-values/scalable-across-programs-v2.png",
      iconAlt: "表达跨项目规模扩展的共享模块图标"
    },
    {
      title: ["稳定交付", "持续演进"],
      description: "降低返工与质量波动，为后续版本保留演进空间。",
      icon: "/runtime/media/portfolio-product-values/proposal-to-production-v2.png",
      iconAlt: "表达设计提案走向量产交付的文档图标"
    }
  ], r = (c, l) => {
    if (!c) return;
    const d = document.createElement("span");
    d.className = "cl-note", d.textContent = "让设计", l ? c.replaceChildren(
      d,
      document.createElement("br"),
      document.createTextNode("成为产品"),
      document.createElement("br"),
      document.createTextNode("持续进化的"),
      document.createElement("br"),
      document.createTextNode("驱动力。")
    ) : c.replaceChildren(
      d,
      document.createTextNode("成为产品持续进化的驱动力。")
    ), c.classList.add(
      "personal-font-misans",
      "personal-downstream-main-title-zh"
    ), c.setAttribute(
      "aria-label",
      "让设计成为产品持续进化的驱动力。"
    );
  }, s = (c, l) => {
    c == null || c.querySelectorAll(".home-service-sub-item").forEach((d, f) => {
      const u = n[f];
      if (!u) return;
      const m = d.querySelector(".home-service-sub-title .heading");
      if (m) {
        if (l) {
          const p = [];
          u.title.forEach((g, C) => {
            C && p.push(document.createElement("br")), p.push(document.createTextNode(g));
          }), m.replaceChildren(...p);
        } else
          m.textContent = u.title.join(" ");
        m.classList.add(
          "personal-font-misans",
          "personal-downstream-card-title-zh"
        ), m.setAttribute("aria-label", u.title.join(" "));
      }
      const _ = d.querySelector(".home-service-sub-desc .txt");
      _ && (_.textContent = u.description, _.classList.add(
        "personal-font-misans",
        "personal-downstream-card-description-zh"
      ));
      const y = d.querySelector(".home-service-sub-ic img");
      y && (y.src = u.icon, y.removeAttribute("srcset"), y.removeAttribute("sizes"), y.alt = u.iconAlt);
    });
  };
  r(
    i == null ? void 0 : i.querySelector(".home-service-title.sub .heading"),
    !0
  );
  const o = i == null ? void 0 : i.querySelector(
    ".home-service-desc.sub .txt"
  );
  o && (o.textContent = "设计的价值，不止在完成界面，更在于降低理解、协作与迭代成本。", o.classList.add(
    "personal-font-misans",
    "personal-downstream-overview-zh"
  )), s(i, !0), r(
    t == null ? void 0 : t.querySelector(".home-service-mb-title .heading"),
    !1
  );
  const a = t == null ? void 0 : t.querySelector(
    ".home-service-mb-desc .txt"
  );
  a && (a.textContent = "设计的价值，不止在完成界面，更在于降低理解、协作与迭代成本。", a.classList.add(
    "personal-font-misans",
    "personal-downstream-overview-zh"
  )), s(t, !1);
}, bg = () => {
  const i = document.querySelector(".home-why");
  if (!i) return;
  const e = i.querySelector(".home-why-label");
  e && We(e, "我能带来什么", { chinese: !0 });
  const t = i.querySelector(".home-why-title .heading");
  if (t) {
    const s = [
      "复杂产品交付中",
      "我能承担的关键职责。"
    ].map((o) => {
      const a = document.createElement("span");
      return a.className = "personal-display-title-line", a.textContent = o, a;
    });
    t.replaceChildren(...s), t.classList.add(
      "personal-font-misans",
      "personal-downstream-main-title-zh"
    ), t.setAttribute(
      "aria-label",
      "复杂产品交付中，我能承担的关键职责。"
    );
  }
  const n = [
    {
      title: "设计系统建设维护",
      description: "负责组件库搭建、规范维护与版本更新，明确团队的复用范围。",
      icon: "/runtime/media/portfolio-what-i-bring/platform-foundations-v1.png",
      iconAlt: "表达设计系统建设维护的分层平台图标"
    },
    {
      title: "多车型交付统筹",
      description: "协调车型差异与交付节点，跟进并行项目的设计进度。",
      icon: "/runtime/media/portfolio-what-i-bring/multi-model-delivery-v1.png",
      iconAlt: "表达多车型交付统筹的连接模块图标"
    },
    {
      title: "从零到一设计参与",
      description: "从视觉提案到详细设计，持续参与方案确认与上线支持。",
      icon: "/runtime/media/portfolio-what-i-bring/zero-to-one-ownership-v1.png",
      iconAlt: "表达从零到一设计参与的路径图标"
    },
    {
      title: "中控仪表跨屏设计",
      description: "负责中控与仪表的视觉衔接，梳理信息层级与关键状态。",
      icon: "/runtime/media/portfolio-what-i-bring/cockpit-cluster-depth-v1.png",
      iconAlt: "表达中控仪表跨屏设计的图标"
    },
    {
      title: "量产质量闭环",
      description: "核对研发实现与设计方案，跟进偏差修正及验收问题。",
      icon: "/runtime/media/portfolio-what-i-bring/ai-enabled-execution-v1.png",
      iconAlt: "表达量产质量闭环的协作网络图标"
    }
  ];
  i.querySelectorAll(".home-why-main-item").forEach((r, s) => {
    const o = n[s];
    if (!o) return;
    const a = r.querySelector(".home-why-main-item-title .heading");
    a && (a.textContent = o.title, a.classList.add(
      "personal-font-misans",
      "personal-downstream-card-title-zh"
    ), a.setAttribute("aria-label", o.title));
    const c = r.querySelector(".home-why-main-item-desc .txt");
    c && (c.textContent = o.description, c.classList.add(
      "personal-font-misans",
      "personal-downstream-card-description-zh"
    ));
    const l = r.querySelector(".home-why-main-item-ic img");
    l && (l.src = o.icon, l.removeAttribute("srcset"), l.removeAttribute("sizes"), l.alt = o.iconAlt);
  });
}, Rl = /* @__PURE__ */ new WeakSet(), Tg = (i, e, t) => {
  if (!t.length || Rl.has(i)) return;
  Rl.add(i);
  const n = () => {
    const s = Math.max(0, [...e].findIndex((o) => o.classList.contains("active")));
    e.forEach((o, a) => {
      o.setAttribute("aria-pressed", String(a === s));
    }), t.forEach((o, a) => {
      o.setAttribute("aria-hidden", String(a !== s)), o.querySelectorAll('[data-marquee="item"]').forEach((c, l) => {
        l > 0 && c.setAttribute("aria-hidden", "true");
      });
    });
  }, r = new MutationObserver(n);
  if (e.forEach((s) => r.observe(s, { attributes: !0, attributeFilter: ["class"] })), t.forEach((s) => r.observe(s, { childList: !0 })), i.closest('[data-barba-namespace="projects"]')) {
    const s = i.querySelector(".footer-info-active");
    s && s.classList.add("personal-footer-info-indicator"), e.forEach((o, a) => {
      o.addEventListener("click", () => {
        e.forEach((c, l) => c.classList.toggle("active", l === a)), t.forEach((c, l) => c.classList.toggle("active", l === a)), s && (s.style.transform = `translateX(${a * 100}%)`);
      });
    });
  }
  n();
}, Ag = () => {
  const i = document.querySelector("footer.footer");
  if (!i) return;
  i.classList.add("personal-portfolio-footer"), We(
    i.querySelector(".footer-sub"),
    "一个设计师，贯穿产品全流程。",
    { chinese: !0 }
  );
  const e = i.querySelector(".footer-socials"), t = e == null ? void 0 : e.querySelector(".footer-label");
  We(t, "邮箱", { chinese: !0 });
  const n = Pi(
    i.querySelector(".footer-socials .footer-link"),
    "mailto:www.zhuyan321@qq.com",
    "发送邮件至 www.zhuyan321@qq.com"
  );
  if (n == null || n.removeAttribute("target"), n == null || n.removeAttribute("rel"), n == null || n.classList.add("personal-footer-contact-link"), n == null || n.classList.remove("is-linkedin"), n == null || n.querySelectorAll(".personal-footer-contact-glyph").forEach((M) => M.remove()), n && !n.querySelector(":scope > .link")) {
    const M = i.querySelector(
      ".footer-main-contact .footer-link .link, .footer-menu-list .footer-link .link"
    );
    if (M) {
      const E = M.cloneNode(!0);
      E.querySelectorAll("[id]").forEach((R) => R.removeAttribute("id")), n.replaceChildren(E);
    }
  }
  if (We(n, "www.zhuyan321@qq.com"), n == null || n.querySelectorAll(".txt.fs-14-mb").forEach((M) => M.classList.remove("fs-14-mb")), n == null || n.setAttribute(
    "aria-label",
    "发送邮件至 www.zhuyan321@qq.com"
  ), e && !e.querySelector(".personal-footer-actions")) {
    const M = document.createElement("div");
    M.className = "personal-footer-actions personal-font-misans";
    const E = document.createElement("a");
    E.href = "mailto:www.zhuyan321@qq.com", E.textContent = "发送邮件 ↗";
    const R = document.createElement("button");
    R.type = "button", R.textContent = "复制邮箱";
    const v = document.createElement("span");
    v.className = "personal-footer-copy-feedback personal-font-misans", v.setAttribute("role", "status"), v.setAttribute("aria-live", "polite"), R.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("www.zhuyan321@qq.com"), v.textContent = "邮箱已复制";
      } catch {
        v.textContent = "未能复制，请选择上方邮箱复制";
      }
    }), M.append(E, R), e.append(M, v);
  }
  if (t && n && !e.querySelector(".personal-footer-phone")) {
    const M = t.parentElement.cloneNode(!1);
    M.classList.add("personal-footer-phone");
    const E = t.cloneNode(!0), R = n.cloneNode(!0), v = "18605175440";
    We(E, "联系电话", { chinese: !0 }), We(R, v), R.href = `tel:${v}`, R.setAttribute("aria-label", `拨打电话 ${v}`), M.append(E, R), M.removeAttribute("id"), M.querySelectorAll("[id]").forEach((A) => A.removeAttribute("id")), e.append(M);
  }
  We(
    i.querySelector(".footer-menu .footer-label"),
    "作品集",
    { chinese: !0 }
  );
  const r = i.querySelector(".footer-menu-list");
  if (r)
    for (; r.querySelectorAll(":scope > .footer-link").length < 9; ) {
      const M = r.querySelector(".footer-link");
      if (!M) break;
      const E = M.cloneNode(!0);
      E.removeAttribute("id"), E.removeAttribute("aria-current"), E.classList.remove("w--current"), E.querySelectorAll("[id]").forEach((R) => R.removeAttribute("id")), r.append(E);
    }
  const s = i.querySelectorAll(
    ".footer-menu-list > .footer-link"
  ), o = [
    { label: "首页", href: "/" },
    { label: "项目经历", href: "/insights" },
    { label: "工作履历", href: "/careers" },
    { label: "视觉方向" },
    { label: "设计系统" },
    { label: "原型验证" },
    { label: "AI辅助设计" },
    { label: "三维视觉" },
    { label: "邮件联系", href: "mailto:www.zhuyan321@qq.com" }
  ];
  s.forEach((M, E) => {
    const R = o[E];
    if (!R) return;
    const v = R.href ? Pi(M, R.href, R.label) : M;
    v && (R.href ? R.href.startsWith("/") && (v.removeAttribute("target"), v.removeAttribute("rel")) : (v.removeAttribute("href"), v.removeAttribute("target"), v.removeAttribute("rel"), v.setAttribute("role", "text"), v.setAttribute("aria-disabled", "true"), v.classList.add("personal-static-route")), v.classList.toggle("personal-footer-unused", !R.href), R.href || (v.setAttribute("aria-hidden", "true"), v.setAttribute("tabindex", "-1")), We(v, R.label, { chinese: !0 }));
  });
  const a = i.querySelector(".footer-content-payment");
  a && (a.classList.add("personal-footer-status"), We(
    a.querySelector(".footer-label"),
    "关于本站",
    { chinese: !0 }
  ), We(
    a.querySelector(".footer-content-payment-desc"),
    "这里记录我的项目实践、设计思考与视觉探索。",
    { chinese: !0 }
  ));
  const c = i.querySelectorAll(".footer-info-btn");
  We(c[0], "能力方向", { chinese: !0 }), We(c[1], "工作方式", { chinese: !0 });
  const l = i.querySelectorAll(".footer-info-text-inner");
  Tg(i, c, l);
  const d = [
    [
      "智能座舱",
      "数字仪表",
      "视觉方向",
      "设计系统",
      "组件规范",
      "多车型适配",
      "交互原型",
      "三维视觉",
      "用户体验",
      "AI辅助设计",
      "设计管理",
      "量产交付"
    ],
    [
      "需求梳理",
      "信息架构",
      "视觉提案",
      "方向对齐",
      "变量定义",
      "组件搭建",
      "原型验证",
      "多端适配",
      "研发协同",
      "质量验收",
      "上线支持",
      "持续迭代"
    ]
  ];
  l.forEach((M, E) => {
    M.querySelectorAll(".footer-info-text-item").forEach((R, v) => {
      var O;
      const A = (O = d[E]) == null ? void 0 : O[v];
      A && We(R, A, { chinese: !0 });
    });
  });
  const f = i.querySelectorAll(
    ".footer-main-address > .footer-content-item"
  ), u = f[0];
  if (u) {
    We(u.querySelector(".footer-label"), "专业方向", {
      chinese: !0
    }), We(
      u.querySelector(".w-richtext"),
      "资深 HMI 视觉设计师",
      { chinese: !0 }
    );
    const M = Pi(
      u.querySelector(".footer-link"),
      "/careers",
      "查看工作履历"
    );
    M == null || M.removeAttribute("target"), M == null || M.removeAttribute("rel"), We(M, "查看工作履历", { chinese: !0 });
  }
  const m = f[1];
  if (m) {
    We(m.querySelector(".footer-label"), "欢迎交流", {
      chinese: !0
    });
    const M = ["岗位职责", "项目目标", "合作范围", "交付计划"];
    m.querySelectorAll(".footer-main-address-item").forEach((E, R) => {
      const v = E.querySelector(".footer-link"), A = M[R];
      !v || !A || (v.removeAttribute("href"), v.removeAttribute("target"), v.removeAttribute("rel"), v.setAttribute("role", "text"), v.setAttribute("aria-disabled", "true"), v.classList.add("personal-static-route"), v.setAttribute("tabindex", "-1"), We(v, A, { chinese: !0 }));
    });
  }
  const _ = i.querySelectorAll(
    ".footer-main-contact > .footer-content-item"
  ), y = _[0];
  if (y) {
    We(y.querySelector(".footer-label"), "邮箱", {
      chinese: !0
    });
    const M = Pi(
      y.querySelector(".footer-link"),
      "mailto:www.zhuyan321@qq.com",
      "发送邮件至 www.zhuyan321@qq.com"
    );
    We(M, "www.zhuyan321@qq.com");
  }
  const p = _[1];
  if (p) {
    We(
      p.querySelector(".footer-label"),
      "求职状态",
      { chinese: !0 }
    );
    const M = p.querySelector(".footer-link");
    M && (["href", "target", "rel", "aria-label", "aria-disabled"].forEach((E) => M.removeAttribute(E)), M.setAttribute("role", "text"), M.setAttribute("tabindex", "-1"), M.classList.add("personal-static-route", "personal-footer-availability"), We(M, "开放资深 HMI 视觉设计机会", { chinese: !0 }), M.querySelectorAll(".txt").forEach((E) => {
      const R = document.createElement("span");
      R.textContent = "开放资深 HMI";
      const v = document.createElement("span");
      v.textContent = "视觉设计机会", E.replaceChildren(R, document.createTextNode(" "), v);
    }));
  }
  const g = _[2];
  g && (We(
    g.querySelector(".footer-label"),
    "合作方式",
    { chinese: !0 }
  ), We(
    g.querySelector(".footer-content"),
    "全职机会 / 项目合作 / 设计交流",
    { chinese: !0 }
  )), cg(i);
  const C = i.querySelector(".footer-thumb img");
  C && (C.alt = "连接海洋与天空叙事的飞机视觉"), i.querySelectorAll(
    ".footer-gb-copyright .footer-copyright-text p, .footer-legal-mb .footer-copyright-text p"
  ).forEach((M) => {
    We(M, "© 2026 Zhu Yan. All rights reserved.");
  });
  const w = [
    "视觉设计",
    "智能座舱",
    "设计系统",
    "原型验证",
    "AI辅助",
    "项目交付"
  ];
  i.querySelectorAll(".footer-legal-item").forEach((M, E) => {
    const R = M.querySelector("a");
    R && (R.removeAttribute("href"), R.removeAttribute("target"), R.removeAttribute("rel"), R.setAttribute("role", "text"), R.setAttribute("aria-disabled", "true"), M.classList.add("personal-footer-unused"), M.setAttribute("aria-hidden", "true"), R.setAttribute("tabindex", "-1"), We(R, w[E] || "作品集", { chinese: !0 }));
  }), i.querySelectorAll(".footer-legal-payment").forEach((M) => {
    We(
      M,
      "设计实践与项目记录",
      { chinese: !0 }
    );
  });
  const S = i.querySelector(
    ".footer-legal-mb > .txt:not(.footer-copyright-text)"
  );
  S && We(S, "设计实践与项目记录", { chinese: !0 });
}, wg = () => {
  const i = document.querySelector(".home-partners-wrap"), e = document.querySelector(".home-ins-wrap"), t = document.querySelector(".home-faq-wrap"), n = document.querySelector(".home-cta-wrap");
  if (!n) return;
  const r = n.querySelector(".cta-title .heading");
  if (r) {
    const l = [
      "一起把复杂产品",
      "做得更清晰。"
    ].map((d) => {
      const f = document.createElement("span");
      return f.className = "personal-display-title-line", f.textContent = d, f;
    });
    r.replaceChildren(...l), r.classList.add(
      "personal-font-misans",
      "personal-downstream-main-title-zh",
      "personal-home-cta-title-zh"
    ), r.setAttribute(
      "aria-label",
      "一起把复杂产品做得更清晰。"
    );
  }
  const s = n.querySelector(".cta-desc .txt");
  if (s) {
    const c = [
      "如果你正在寻找一位能够连接",
      "视觉方向、系统搭建与量产交付的设计师，",
      "欢迎通过邮件联系我。"
    ], l = [];
    c.forEach((d, f) => {
      f && l.push(document.createElement("br")), l.push(document.createTextNode(d));
    }), s.replaceChildren(...l), s.classList.add(
      "personal-font-misans",
      "personal-downstream-card-description-zh",
      "personal-home-cta-description-zh"
    );
  }
  const o = Pi(
    n.querySelector(".cta-btn-wrap"),
    "mailto:www.zhuyan321@qq.com",
    "发送邮件至 www.zhuyan321@qq.com"
  );
  o && We(o, "发送邮件", { chinese: !0 }), Pi(
    n.querySelector(".cta-link"),
    "mailto:www.zhuyan321@qq.com",
    "发送邮件至 www.zhuyan321@qq.com"
  ), e && e.replaceWith(n);
  let a = document.querySelector(
    ".personal-home-closing-gradient"
  );
  a || (a = document.createElement("div"), a.className = "personal-home-closing-gradient", a.setAttribute("aria-hidden", "true")), n.before(a), i == null || i.remove(), t == null || t.remove();
}, Cl = () => {
  document.querySelectorAll(
    [
      'a[href="/community"]',
      'a[href^="/community/"]'
    ].join(",")
  ).forEach((i) => {
    (i.closest(".header-link-wrap") || i).remove();
  });
}, Rg = () => {
  if (Cl(), window.__personalCommunityObserver) return;
  const i = new MutationObserver(() => {
    Cl();
  });
  i.observe(document.documentElement, {
    childList: !0,
    subtree: !0
  }), window.__personalCommunityObserver = i;
}, ks = (i, e, t) => {
  document.querySelectorAll(`header .header-link[href="${i}"]`).forEach((n) => {
    n.querySelectorAll(".personal-nav-subtitle").forEach((o) => o.remove());
    const r = n.querySelector(".txt");
    if (!r) return;
    We(n, e, { chinese: !0 }), r.classList.add("personal-nav-title");
    const s = document.createElement("div");
    s.className = "personal-nav-subtitle txt", s.dataset.originalText = t, s.textContent = t, n.appendChild(s), n.setAttribute("aria-label", `${e} — ${t}`);
  });
}, Cg = () => {
  document.querySelectorAll(
    [
      'a[href="/about"]',
      'a[href="/services"]',
      'a[href="/industries"]',
      'a[href="/contact"]',
      'a[href^="/about/"]',
      'a[href^="/services/"]',
      'a[href^="/industries/"]',
      'a[href^="/contact/"]',
      'a[href^="/articles"]',
      'a[href^="/ai-news"]',
      'a[href^="/insights/"]',
      'a[href="/linkedin"]'
    ].join(",")
  ).forEach((i) => {
    if (i.matches('header .header-link[href="/contact"]')) {
      i.removeAttribute("href"), i.classList.add("personal-hover-only-nav"), i.setAttribute("role", "text"), i.setAttribute("aria-disabled", "true"), i.setAttribute("tabindex", "-1");
      return;
    }
    const e = document.createElement("span");
    for (e.className = `${i.className} personal-static-route`, e.setAttribute("role", "text"), e.setAttribute("aria-disabled", "true"); i.firstChild; )
      e.appendChild(i.firstChild);
    i.replaceWith(e);
  });
}, Hs = "I DESIGN COHERENT COCKPITS.", Ir = "Senior HMI visual designer with 9+ years of experience specializing in visual direction, scalable design systems, and production-ready cockpit experiences.", Pg = () => {
  var t, n;
  const i = document.querySelector(".home-hero-title .heading"), e = document.querySelector(".home-hero-desc .txt");
  i && i.getAttribute("aria-label") !== Hs && (i.innerHTML = "I DESIGN<br>COHERENT<br>COCKPITS.", i.setAttribute("aria-label", Hs), i.dataset.originalText = Hs), e && (e.getAttribute("aria-label") !== Ir && (e.textContent = Ir, e.setAttribute("aria-label", Ir), e.dataset.originalText = Ir), e.classList.add("personal-hero-summary")), Ec(), (t = document.querySelector(".home-hero-title")) == null || t.classList.remove(
    "personal-review-outline"
  ), (n = document.querySelector(".home-hero-desc")) == null || n.classList.remove(
    "personal-review-outline"
  );
}, Lg = () => {
  const i = document.querySelector(
    '.home-hero-btn[href="/contact"], .home-hero-btn[href="/careers"]'
  );
  i && (i.setAttribute("href", "/careers"), We(i, "工作履历", { chinese: !0 }));
  const e = document.querySelector(
    '.home-hero-btn[href="/services"], .home-hero-btn[href="/insights"]'
  );
  e && (e.setAttribute("href", "/insights"), We(e, "项目经历", { chinese: !0 }));
}, Rc = /* @__PURE__ */ new WeakSet(), Cc = () => {
  fg(), ug(), dg(), mg(), gg(), vg(), _g(), xg(), Sg(), Mg(), yg(), Eg(), bg(), wg(), Ag(), Rg(), Pg(), Lg(), pg(
    [
      'header .header-link[href="/about"]',
      'header .header-link[href="/services"]',
      'header .header-link[href="/industries"]',
      'header .header-dropdown-link[href="/about"]',
      'header .header-dropdown-link[href="/services"]',
      'header .header-dropdown-link[href="/industries"]'
    ].join(",")
  ), wl(
    'header .header-link[href="/careers"]',
    'header .header-link[href="/insights"]'
  ), wl(
    'header .header-dropdown-link[href="/careers"]',
    'header .header-dropdown-link[href="/insights"]'
  ), ks("/careers", "工作履历", "WORK EXPERIENCE"), ks("/insights", "项目经历", "PROJECT EXPERIENCE"), ks("/contact", "联系我吧", "CONTACT ME");
  const i = {
    "/": "首页",
    "/careers": "工作履历",
    "/insights": "项目经历",
    "/contact": "联系我吧"
  };
  document.querySelectorAll("header .header-dropdown-link").forEach((t) => {
    const n = i[t.getAttribute("href")];
    n && We(t, n, { chinese: !0 });
  }), document.querySelectorAll("header .header-btn").forEach((t) => {
    t.remove();
  }), Cg(), Q0();
  const e = document.querySelector(".home-hero-globe");
  e && Rc.add(e);
}, Dg = (i) => {
  const e = document.querySelector(".header"), t = i.querySelector(".personal-career-copy"), n = i.querySelector(".career-title-word:last-child > span");
  if (!e || !t || !n) return () => {
  };
  const r = window.matchMedia("(min-width: 992px)"), s = window.matchMedia("(prefers-reduced-motion: reduce)"), o = t.querySelector(".career-hero-button");
  let a = !1;
  const c = () => {
    const u = a && r.matches && e.classList.contains("on-scroll");
    t.classList.toggle("on-hidden", u), o && (o.tabIndex = u ? -1 : 0, o.setAttribute("aria-hidden", String(u)));
  }, l = (u) => {
    u && (u.target !== n || u.animationName !== "project-title-enter") || (a = !0, n.removeEventListener("animationend", l), c());
  }, d = () => {
    s.matches && l();
  }, f = new MutationObserver(c);
  return f.observe(e, { attributes: !0, attributeFilter: ["class"] }), n.addEventListener("animationend", l), r.addEventListener("change", c), s.addEventListener("change", d), d(), () => {
    f.disconnect(), n.removeEventListener("animationend", l), r.removeEventListener("change", c), s.removeEventListener("change", d), t.classList.remove("on-hidden");
  };
}, Ur = /* @__PURE__ */ new Map(), Pc = () => {
  Ur.forEach(({ root: i, cleanup: e }, t) => {
    t.isConnected || (e(), i.unmount(), Ur.delete(t));
  }), document.querySelectorAll('[data-barba-namespace="career"]').forEach((i) => {
    const e = i.querySelector(".personal-career-fibers");
    if (!e || i.dataset.careerHeroBound) return;
    i.dataset.careerHeroBound = "true";
    const t = () => {
      if (!i.isConnected || Ur.has(i)) return;
      const n = Ho.createRoot(e), r = Dg(i), s = j0(i), o = rg(i);
      Ur.set(i, { root: n, cleanup: () => {
        r(), s(), o();
      } }), n.render(/* @__PURE__ */ dn.jsx(
        J0,
        {
          glowColor: "#2e60ff",
          layers: 3,
          twist: 1.2,
          threads: 72,
          fiberStyle: "dots",
          depthOfField: 0.85,
          hoverEffect: "focus",
          intro: !0,
          mouseInteraction: !0,
          lineColor: "#54b0ff",
          secondaryColor: "#0051f2",
          waves: 1.6,
          spread: 1.4,
          scale: 1.35,
          perspective: 0.7,
          density: 1.05,
          thickness: 0.9,
          foldGlow: 1.5,
          rollSpeed: 0.58,
          particles: 1.2,
          sparkle: 0.7,
          brightness: 1.85
        }
      )), i.classList.add("career-hero-ready");
    };
    i.addEventListener("oncePlay", t, { once: !0 }), i.addEventListener("enterPlay", t, { once: !0 });
  });
}, Yr = /* @__PURE__ */ new Map(), Lc = () => {
  const i = window.location.pathname === "/" ? 1 : 0;
  document.documentElement.classList.toggle("personal-page-scrolled", window.scrollY > i);
}, Ig = (i) => {
  const e = i == null ? void 0 : i.querySelector(".header-inner .header-act");
  if (!e || e.querySelector(".personal-back-to-top")) return;
  const t = document.createElement("button");
  t.type = "button", t.className = "personal-back-to-top personal-font-misans", t.textContent = "返回顶部", t.addEventListener("click", () => {
    var n;
    window.location.hash && window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search), (n = i.querySelector(".header-logo")) == null || n.focus({ preventScroll: !0 }), Hc();
  }), e.append(t);
}, Dc = () => {
  const i = window.location.pathname.replace(/\/+$/, "") || "/", e = i === "/careers" || i.startsWith("/projects/"), t = document.querySelector(".header");
  t == null || t.classList.add("personal-glass-header"), t == null || t.classList.toggle("personal-dark-header", e), Ig(t), Lc();
}, Ug = () => {
  Yr.forEach((i, e) => {
    e.isConnected || (i.unmount(), Yr.delete(e));
  });
}, Ic = () => {
  og(), document.querySelectorAll(".personal-project-page").forEach((i) => {
    if (i.dataset.heroBound) return;
    i.dataset.heroBound = "true";
    const e = () => {
      i.classList.add("project-hero-ready"), sg(i);
      const t = i.querySelector(".personal-project-light");
      if (!t || Yr.has(i)) return;
      const n = Ho.createRoot(t);
      Yr.set(i, n), n.render(/* @__PURE__ */ dn.jsx(R0, { page: i }));
    };
    i.addEventListener("oncePlay", e, { once: !0 }), i.addEventListener("enterPlay", e, { once: !0 }), i.classList.contains("project-hero-ready") && e();
  });
}, Uc = () => {
  var n;
  document.querySelectorAll(".home-hero-globe #globe").forEach((r) => {
    r.removeAttribute("id"), r.dataset.replacedBy = "light-pillar";
  });
  const i = document.querySelector(".home-hero-globe");
  if (!i || i.querySelector("#personal-light-pillar-root")) return;
  window.__personalLightPillarRoot && window.__personalLightPillarElement && !window.__personalLightPillarElement.isConnected && (window.__personalLightPillarRoot.unmount(), window.__personalLightPillarRoot = null, window.__personalLightPillarElement = null), window.__personalLightPillarRoot && ((n = window.__personalLightPillarElement) != null && n.isConnected) && (window.__retiredLightPillars || (window.__retiredLightPillars = [])).push({
    root: window.__personalLightPillarRoot,
    element: window.__personalLightPillarElement
  });
  const e = document.createElement("div");
  e.id = "personal-light-pillar-root", e.setAttribute("aria-hidden", "true"), i.append(e);
  const t = Ho.createRoot(e);
  t.render(
    /* @__PURE__ */ dn.jsx(
      _0,
      {
        topColor: "#0016ff",
        bottomColor: "#49ddff",
        intensity: 0.95,
        rotationSpeed: 0.12,
        glowAmount: 4e-3,
        pillarWidth: 2.7,
        pillarHeight: 0.18,
        noiseIntensity: 0.5,
        pillarRotation: 42,
        interactive: !0,
        mixBlendMode: "normal",
        quality: "medium",
        className: "personal-hero-light-pillar"
      }
    )
  ), window.__personalLightPillarRoot = t, window.__personalLightPillarElement = e;
}, Kr = (i) => Math.min(1, Math.max(0, i)), Wt = (i, e, t) => {
  const n = Kr((i - e) / (t - e));
  return n * n * (3 - 2 * n);
}, $t = (i, e, t) => i + (e - i) * t, Ng = 177, ko = 8, Fg = 6, Pl = ko * Fg, Og = Array.from(
  { length: 4 },
  (i, e) => `/runtime/media/portfolio-tesla/turn-sheets/${String(e).padStart(2, "0")}.webp?v=taillight-red-v33`
), Bg = (i) => {
  const e = i.getContext("2d", { alpha: !0 }), t = Og.map((l) => {
    const d = new Image();
    return d.decoding = "async", d.src = l, d;
  });
  let n = !1, r = -1, s, o;
  Promise.all(
    t.map(
      (l) => new Promise((d) => {
        const f = () => {
          typeof l.decode == "function" ? l.decode().catch(() => {
          }).finally(d) : d();
        };
        if (l.complete && l.naturalWidth) {
          f();
          return;
        }
        l.addEventListener("load", f, { once: !0 }), l.addEventListener("error", d, { once: !0 });
      })
    )
  ).then(() => {
    n = t.every(
      (l) => l.complete && l.naturalWidth
    );
  });
  const a = (l, d, f) => {
    const u = Math.max(1, Math.round(l * f)), m = Math.max(1, Math.round(d * f));
    (i.width !== u || i.height !== m) && (i.width = u, i.height = m), i.style.width = `${l}px`, i.style.height = `${d}px`, e.setTransform(f, 0, 0, f, 0, 0);
  }, c = (l, d, f, u) => {
    const m = Math.floor(
      l / Pl
    ), _ = l % Pl, y = _ % ko * 720, p = Math.floor(_ / ko) * 432, g = t[m];
    !(g != null && g.complete) || !g.naturalWidth || (e.globalAlpha = d, e.drawImage(
      g,
      y,
      p,
      720,
      432,
      0,
      0,
      f,
      u
    ));
  };
  return {
    isReady() {
      return n;
    },
    render(l, d) {
      if (!n) return !1;
      const f = d * 0.6, u = Kr(l), m = Math.round(
        u * (Ng - 1)
      ), _ = Math.min(window.devicePixelRatio || 1, 2);
      return m === r && d === s && _ === o || (a(d, f, _), e.clearRect(0, 0, d, f), e.save(), e.globalCompositeOperation = "source-over", e.imageSmoothingEnabled = !0, e.imageSmoothingQuality = "high", e.filter = "none", c(m, 1, d, f), e.restore(), r = m, s = d, o = _), !0;
    }
  };
}, Nc = () => {
  var _, y, p, g, C, w, S, M, E;
  const i = document.querySelector(".home-service-second-screen"), e = i == null ? void 0 : i.querySelector(".home-service-truck"), t = i == null ? void 0 : i.querySelector(".home-service-truck-inner"), n = document.querySelector(".home-service-third-screen"), r = n == null ? void 0 : n.querySelector(
    ".home-service-new-truck-inner.only-car"
  ), s = n == null ? void 0 : n.closest(".home-service");
  if (!i || !e || !t || !n || !r || (y = (_ = window.__personalCarHandoff) == null ? void 0 : _.root) != null && y.isConnected && ((g = (p = window.__personalCarHandoff) == null ? void 0 : p.cameraRoot) != null && g.isConnected) && ((w = (C = window.__personalCarHandoff) == null ? void 0 : C.routeRoot) != null && w.isConnected))
    return;
  (S = window.__personalCarHandoff) != null && S.raf && window.cancelAnimationFrame(window.__personalCarHandoff.raf), (E = (M = window.__personalCarHandoff) == null ? void 0 : M.cameraRoot) == null || E.remove();
  const o = document.createElement("div");
  o.className = "portfolio-car-handoff", o.setAttribute("aria-hidden", "true"), o.innerHTML = `
    <div class="portfolio-car-side-layer">
      <img class="portfolio-car-side-body" src="/runtime/media/portfolio-tesla/side-body.webp?v=taillight-red-v33" alt="" />
      <img class="portfolio-car-wheel portfolio-car-wheel--front" src="/runtime/media/portfolio-tesla/side-wheel-front.webp?v=taillight-red-v33" alt="" />
      <img class="portfolio-car-wheel portfolio-car-wheel--rear" src="/runtime/media/portfolio-tesla/side-wheel-rear.webp?v=taillight-red-v33" alt="" />
    </div>
    <div class="portfolio-loading-ramp">
      <img src="/runtime/media/portfolio-car/loading-ramp-silver.png" alt="" />
    </div>
  `, e.insertBefore(o, t);
  const a = document.createElement("div");
  a.className = "portfolio-car-camera-overlay", a.setAttribute("aria-hidden", "true"), a.innerHTML = `
    <canvas class="portfolio-car-camera-sequence"></canvas>
  `, document.body.append(a);
  const c = a.querySelector(
    ".portfolio-car-camera-sequence"
  ), l = Bg(c), d = document.createElement("div");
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
  `, r.append(d), i.classList.add("portfolio-car-scene"), n.classList.add("portfolio-car-route-scene");
  const f = {
    root: o,
    cameraRoot: a,
    routeRoot: d,
    cameraSequence: l,
    raf: null,
    visualProgress: null,
    lastFrameTime: null
  }, u = (R, v) => {
    o.style.setProperty(R, v), a.style.setProperty(R, v);
  }, m = (R) => {
    if (!o.isConnected || !d.isConnected) {
      a.remove(), window.__personalCarHandoff = null;
      return;
    }
    const v = window.innerWidth, A = window.innerHeight, U = i.getBoundingClientRect().top + window.scrollY, D = Math.max(
      1,
      i.offsetHeight - A
    ), q = Kr(
      (window.scrollY - U) / D
    );
    if (f.visualProgress === null || f.lastFrameTime === null)
      f.visualProgress = q;
    else {
      const Tt = Math.min(
        0.05,
        Math.max(0, (R - f.lastFrameTime) / 1e3)
      ), Be = q > 0.87 && q < 0.97 ? 8.5 : 13.5, Ft = 1 - Math.exp(-Tt * Be);
      f.visualProgress = $t(
        f.visualProgress,
        q,
        Ft
      ), Math.abs(q - f.visualProgress) < 2e-5 && (f.visualProgress = q);
    }
    f.lastFrameTime = R;
    const Y = Kr(f.visualProgress), B = Wt(Y, 0.775, 0.798), W = Wt(Y, 0.786, 0.822), H = Wt(Y, 0.82, 0.864), L = Wt(Y, 0.858, 0.906), ne = Wt(Y, 0.842, 0.878), ie = Wt(Y, 0.886, 0.958), ae = Wt(Y, 0.952, 0.966), oe = t.getBoundingClientRect(), ze = r.getBoundingClientRect(), Ne = Math.min(
      v * 0.215,
      Math.max(v * 0.15, oe.width * 0.42)
    ), Fe = Ne * (380 / 1255), Z = oe.left + oe.width * 0.125, ce = Z + Math.max(12, oe.width * 0.012), j = oe.top + oe.height * 0.93, Ee = oe.top + oe.height * 0.735, me = Z + Ne * 0.02, P = Math.max(12, Z - Ne * 1.18), tt = Math.min(
      v * 0.46,
      Z + Ne * 1.24
    ), Ge = $t(me, P, H), Ye = $t(Ge, tt, L), He = Math.max(Ne * 1.58, oe.width * 0.29), qe = Math.max(1, j - Ee), it = -Math.min(
      12,
      Math.max(
        4,
        Math.asin(Math.min(0.98, qe / He)) * (180 / Math.PI)
      )
    ), ft = Ye + Ne * 0.5, ht = Math.max(
      0,
      Math.min(He, ce - ft)
    ), ct = Math.min(
      j,
      Ee + ht * Math.tan(Math.abs(it) * (Math.PI / 180))
    ), Qe = He * (97 / 1534) * 0.335, I = 0.968, dt = Math.abs(it) * (Math.PI / 180), Ze = 0.5 + (I - 0.5) * Math.cos(dt), h = ct - Qe - Fe * Ze - 0, T = Wt(L, 0.14, 0.72), N = Math.max(2, Fe * 0.018), V = $t(
      h,
      j - Fe * I - N,
      T
    ), ee = ze.left + ze.width * 0.5, re = ze.top + ze.height * 0.5, k = d.getBoundingClientRect(), J = (s == null ? void 0 : s.getBoundingClientRect().bottom) ?? A, le = Math.max(1, k.height), ve = Math.max(
      0,
      Math.min(
        1,
        (k.bottom - J) / le
      )
    ), fe = Wt(ve, 0, 1), he = Wt(ve, 0.16, 0.96), xe = $t(0, 34, fe), Ce = $t(1, 0.44, fe), Oe = $t(1, 0.74, fe), F = $t(0, 0.8, fe), ue = Ye + Ne * 0.5, te = V + Fe * 0.52, de = Wt(Y, 0.902, 0.95), ge = $t(
      ue,
      ee,
      de
    ), se = $t(te, re, de), we = Ne * 0.92, be = ze.width * 0.46 * 0.96 * 0.92, pt = Wt(Y, 0.942, 0.952), pe = $t(
      we,
      be,
      pt
    ) / 0.92, Se = Math.max(1, Ne * 0.1689), Le = (P - me) * H, rt = (tt - P) * L, ke = (ee - (tt + Ne * 0.5)) * de, Ke = (Le + rt + ke) / (Math.PI * Se) * 360, gt = 1 - T, Mt = it * gt, Ie = B * (1 - ae);
    u("--portfolio-scene-opacity", String(B));
    const yt = Wt(ie, 0, 0.045) * (l.isReady() ? 1 : 0);
    u(
      "--portfolio-side-opacity",
      String(Ie * (1 - yt))
    ), u(
      "--portfolio-sequence-opacity",
      String(Ie * yt)
    ), u(
      "--portfolio-ramp-opacity",
      String(B * (1 - ne))
    ), u("--portfolio-ramp-open", String(W)), u(
      "--portfolio-car-x",
      `${Ye}px`
    ), u(
      "--portfolio-car-y",
      `${V}px`
    ), u("--portfolio-car-width", `${Ne}px`), u(
      "--portfolio-car-bob",
      `${Math.sin(L * Math.PI * 3) * 1.25 * (1 - ie)}px`
    ), u("--portfolio-car-ramp-tilt", `${Mt}deg`), u(
      "--portfolio-wheel-turn",
      `${-Ke}deg`
    ), u(
      "--portfolio-side-blur",
      "0px"
    ), u(
      "--portfolio-transition-blur",
      "0px"
    ), u(
      "--portfolio-oblique-blur",
      "0px"
    ), u(
      "--portfolio-low-oblique-blur",
      "0px"
    ), u(
      "--portfolio-high-oblique-blur",
      "0px"
    ), u(
      "--portfolio-near-top-blur",
      "0px"
    ), u(
      "--portfolio-transition-x",
      `${ge}px`
    ), u(
      "--portfolio-transition-y",
      `${se}px`
    ), u(
      "--portfolio-transition-width",
      `${pe}px`
    ), l.render(ie, pe, -Ke), u(
      "--portfolio-ramp-hinge-x",
      `${ce}px`
    ), u(
      "--portfolio-ramp-hinge-y",
      `${Ee}px`
    ), u("--portfolio-ramp-width", `${He}px`), u(
      "--portfolio-ramp-angle",
      `${$t(90, it, W)}deg`
    ), u(
      "--portfolio-ramp-extension",
      String($t(0.34, 1, W))
    ), i.style.setProperty(
      "--portfolio-source-truck-opacity",
      String(1 - ne)
    ), i.classList.toggle(
      "portfolio-truck-fading",
      ne > 1e-3
    ), n.style.setProperty(
      "--portfolio-route-car-entry-opacity",
      String(1 - he)
    ), n.style.setProperty(
      "--portfolio-route-car-entry-advance",
      `${xe}%`
    ), n.style.setProperty(
      "--portfolio-route-car-entry-scale-x",
      String(Ce)
    ), n.style.setProperty(
      "--portfolio-route-car-entry-scale-y",
      String(Oe)
    ), n.style.setProperty(
      "--portfolio-route-car-entry-blur",
      `${F}px`
    ), n.style.setProperty(
      "--portfolio-route-car-opacity",
      String(ae)
    );
    const Nt = Wt(ae, 0.08, 0.72);
    n.style.setProperty(
      "--portfolio-route-headlight-power",
      String(Nt)
    ), f.raf = window.requestAnimationFrame(m);
  };
  f.raf = window.requestAnimationFrame(m), window.__personalCarHandoff = f;
}, zg = () => {
  const i = document.querySelector(".home-hero-globe");
  return !!(i && !Rc.has(i));
}, Gg = () => {
  window.__retiredLightPillars = (window.__retiredLightPillars || []).filter(({ root: i, element: e }) => e.isConnected ? !0 : (i.unmount(), !1)), !(!window.__personalLightPillarRoot || !window.__personalLightPillarElement || window.__personalLightPillarElement.isConnected) && (window.__personalLightPillarRoot.unmount(), window.__personalLightPillarRoot = null, window.__personalLightPillarElement = null);
}, Vg = () => {
  const i = document.querySelector("footer.footer"), e = document.querySelector("#source-image-footer"), t = i == null ? void 0 : i.querySelector(".footer-main-map"), n = t == null ? void 0 : t.querySelector(
    ".contact-hero-map-img img:not(.personal-footer-map-density-layer)"
  ), r = document.querySelector(
    'header .header-link[href="/careers"]'
  ), s = document.querySelector(
    'header .header-link[href="/insights"]'
  ), o = document.querySelector(
    [
      'a[href="/about"]',
      'a[href="/services"]',
      'a[href="/industries"]',
      'a[href^="/articles"]',
      'a[href^="/ai-news"]',
      'a[href^="/insights/"]'
    ].join(",")
  );
  return !!([
    ...document.querySelectorAll(".header-logo, .loader-logo-ic")
  ].some(
    (c) => !c.querySelector(":scope > .personal-brand-wordmark")
  ) || e && e.getAttribute("src") !== Tc || i && !i.classList.contains("personal-portfolio-footer") || t && t.dataset.mapRegion !== "china" || n && n.getAttribute("src") !== Ac || r && !r.querySelector(".personal-nav-subtitle") || s && !s.querySelector(".personal-nav-subtitle") || o);
};
let Ws = null;
const kg = () => {
  Ec(), Dc(), Ic(), Pc(), Ul(), Gg(), Ug();
  const i = zg();
  (Vg() || i) && (wc(), Cc()), Uc(), document.querySelector(".home-hero-globe") && Nc();
}, qs = () => {
  Ws === null && (Ws = window.requestAnimationFrame(() => {
    Ws = null, kg();
  }));
}, Hg = () => {
  if (window.__personalRouteObserver) return;
  const i = new MutationObserver(qs);
  i.observe(document.documentElement, {
    childList: !0,
    subtree: !0
  }), window.addEventListener("pageshow", qs), window.addEventListener("popstate", qs), window.__personalRouteObserver = i;
}, Wg = (i) => {
  var n, r;
  if (i.defaultPrevented || i.button !== 0 || i.altKey || i.ctrlKey || i.metaKey || i.shiftKey) return;
  const e = (r = (n = i.target).closest) == null ? void 0 : r.call(n, 'a[href="#page-bottom"]'), t = e && document.getElementById("page-bottom");
  t && (i.preventDefault(), i.stopPropagation(), window.location.hash !== e.hash && window.history.pushState(window.history.state, "", e.hash), In.lenis ? (In.lenis.resize(), In.scrollTo("bottom", { immediate: !0, force: !0 })) : t.scrollIntoView({ behavior: "instant", block: "end" }), t.focus({ preventScroll: !0 }));
}, Ll = () => {
  Dc(), window.addEventListener("scroll", Lc, { passive: !0 }), document.addEventListener("click", Wg, !0), Ic(), Pc(), Ul(), wc(), Cc(), Uc(), Nc(), Hg();
};
document.readyState === "loading" ? document.addEventListener(
  "DOMContentLoaded",
  Ll,
  { once: !0 }
) : Ll();
document.addEventListener("click", (i) => {
  var c, l, d;
  const e = (l = (c = i.target).closest) == null ? void 0 : l.call(c, "[data-cockpit-start],[data-cockpit-close]");
  if (!e || i.metaKey || i.ctrlKey || i.shiftKey || i.altKey || i.button !== 0) return;
  const t = e.closest(".personal-project-hero");
  if (!t) return;
  i.preventDefault();
  const n = t.querySelector(".project-laser-surface"), r = n.querySelector("img"), s = t.querySelector("[data-cockpit-start]"), o = t.querySelector("[data-cockpit-close]"), a = t.querySelector("[data-cockpit-expand]");
  if (e === s) {
    if (n.querySelector("iframe")) return;
    const f = document.createElement("iframe");
    f.title = "智能座舱 · 实时 3D 体验", f.hidden = !0, f.addEventListener("load", () => {
      f.parentElement === n && (f.hidden = !1, r.setAttribute("aria-hidden", "true"));
    }, { once: !0 }), f.src = "/hmi/?mode=single&capture", n.append(f), s.hidden = !0, o.hidden = !1, a.hidden = !1, o.focus({ preventScroll: !0 });
  } else
    (d = n.querySelector("iframe")) == null || d.remove(), r.removeAttribute("aria-hidden"), s.hidden = !1, o.hidden = !0, a.hidden = !0, s.focus({ preventScroll: !0 });
});

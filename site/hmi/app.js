function Rg(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var uo = { exports: {} }, rn = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var jh;
function Lg() {
  if (jh) return rn;
  jh = 1;
  var c = Symbol.for("react.transitional.element"), u = Symbol.for("react.fragment");
  function f(r, d, m) {
    var p = null;
    if (m !== void 0 && (p = "" + m), d.key !== void 0 && (p = "" + d.key), "key" in d) {
      m = {};
      for (var v in d)
        v !== "key" && (m[v] = d[v]);
    } else m = d;
    return d = m.ref, {
      $$typeof: c,
      type: r,
      key: p,
      ref: d !== void 0 ? d : null,
      props: m
    };
  }
  return rn.Fragment = u, rn.jsx = f, rn.jsxs = f, rn;
}
var wh;
function Og() {
  return wh || (wh = 1, uo.exports = Lg()), uo.exports;
}
var s = Og(), ro = { exports: {} }, ge = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Eh;
function _g() {
  if (Eh) return ge;
  Eh = 1;
  var c = Symbol.for("react.transitional.element"), u = Symbol.for("react.portal"), f = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), m = Symbol.for("react.consumer"), p = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), E = Symbol.for("react.lazy"), x = Symbol.for("react.activity"), z = Symbol.iterator;
  function M(j) {
    return j === null || typeof j != "object" ? null : (j = z && j[z] || j["@@iterator"], typeof j == "function" ? j : null);
  }
  var Z = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, I = Object.assign, $ = {};
  function O(j, Q, ae) {
    this.props = j, this.context = Q, this.refs = $, this.updater = ae || Z;
  }
  O.prototype.isReactComponent = {}, O.prototype.setState = function(j, Q) {
    if (typeof j != "object" && typeof j != "function" && j != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, j, Q, "setState");
  }, O.prototype.forceUpdate = function(j) {
    this.updater.enqueueForceUpdate(this, j, "forceUpdate");
  };
  function U() {
  }
  U.prototype = O.prototype;
  function te(j, Q, ae) {
    this.props = j, this.context = Q, this.refs = $, this.updater = ae || Z;
  }
  var le = te.prototype = new U();
  le.constructor = te, I(le, O.prototype), le.isPureReactComponent = !0;
  var J = Array.isArray;
  function de() {
  }
  var Y = { H: null, A: null, T: null, S: null }, L = Object.prototype.hasOwnProperty;
  function P(j, Q, ae) {
    var ee = ae.ref;
    return {
      $$typeof: c,
      type: j,
      key: Q,
      ref: ee !== void 0 ? ee : null,
      props: ae
    };
  }
  function V(j, Q) {
    return P(j.type, Q, j.props);
  }
  function B(j) {
    return typeof j == "object" && j !== null && j.$$typeof === c;
  }
  function q(j) {
    var Q = { "=": "=0", ":": "=2" };
    return "$" + j.replace(/[=:]/g, function(ae) {
      return Q[ae];
    });
  }
  var W = /\/+/g;
  function oe(j, Q) {
    return typeof j == "object" && j !== null && j.key != null ? q("" + j.key) : Q.toString(36);
  }
  function Se(j) {
    switch (j.status) {
      case "fulfilled":
        return j.value;
      case "rejected":
        throw j.reason;
      default:
        switch (typeof j.status == "string" ? j.then(de, de) : (j.status = "pending", j.then(
          function(Q) {
            j.status === "pending" && (j.status = "fulfilled", j.value = Q);
          },
          function(Q) {
            j.status === "pending" && (j.status = "rejected", j.reason = Q);
          }
        )), j.status) {
          case "fulfilled":
            return j.value;
          case "rejected":
            throw j.reason;
        }
    }
    throw j;
  }
  function k(j, Q, ae, ee, me) {
    var ye = typeof j;
    (ye === "undefined" || ye === "boolean") && (j = null);
    var Te = !1;
    if (j === null) Te = !0;
    else
      switch (ye) {
        case "bigint":
        case "string":
        case "number":
          Te = !0;
          break;
        case "object":
          switch (j.$$typeof) {
            case c:
            case u:
              Te = !0;
              break;
            case E:
              return Te = j._init, k(
                Te(j._payload),
                Q,
                ae,
                ee,
                me
              );
          }
      }
    if (Te)
      return me = me(j), Te = ee === "" ? "." + oe(j, 0) : ee, J(me) ? (ae = "", Te != null && (ae = Te.replace(W, "$&/") + "/"), k(me, Q, ae, "", function(ul) {
        return ul;
      })) : me != null && (B(me) && (me = V(
        me,
        ae + (me.key == null || j && j.key === me.key ? "" : ("" + me.key).replace(
          W,
          "$&/"
        ) + "/") + Te
      )), Q.push(me)), 1;
    Te = 0;
    var ct = ee === "" ? "." : ee + ":";
    if (J(j))
      for (var Ne = 0; Ne < j.length; Ne++)
        ee = j[Ne], ye = ct + oe(ee, Ne), Te += k(
          ee,
          Q,
          ae,
          ye,
          me
        );
    else if (Ne = M(j), typeof Ne == "function")
      for (j = Ne.call(j), Ne = 0; !(ee = j.next()).done; )
        ee = ee.value, ye = ct + oe(ee, Ne++), Te += k(
          ee,
          Q,
          ae,
          ye,
          me
        );
    else if (ye === "object") {
      if (typeof j.then == "function")
        return k(
          Se(j),
          Q,
          ae,
          ee,
          me
        );
      throw Q = String(j), Error(
        "Objects are not valid as a React child (found: " + (Q === "[object Object]" ? "object with keys {" + Object.keys(j).join(", ") + "}" : Q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Te;
  }
  function F(j, Q, ae) {
    if (j == null) return j;
    var ee = [], me = 0;
    return k(j, ee, "", "", function(ye) {
      return Q.call(ae, ye, me++);
    }), ee;
  }
  function ue(j) {
    if (j._status === -1) {
      var Q = j._result;
      Q = Q(), Q.then(
        function(ae) {
          (j._status === 0 || j._status === -1) && (j._status = 1, j._result = ae);
        },
        function(ae) {
          (j._status === 0 || j._status === -1) && (j._status = 2, j._result = ae);
        }
      ), j._status === -1 && (j._status = 0, j._result = Q);
    }
    if (j._status === 1) return j._result.default;
    throw j._result;
  }
  var je = typeof reportError == "function" ? reportError : function(j) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Q = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof j == "object" && j !== null && typeof j.message == "string" ? String(j.message) : String(j),
        error: j
      });
      if (!window.dispatchEvent(Q)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", j);
      return;
    }
    console.error(j);
  }, pe = {
    map: F,
    forEach: function(j, Q, ae) {
      F(
        j,
        function() {
          Q.apply(this, arguments);
        },
        ae
      );
    },
    count: function(j) {
      var Q = 0;
      return F(j, function() {
        Q++;
      }), Q;
    },
    toArray: function(j) {
      return F(j, function(Q) {
        return Q;
      }) || [];
    },
    only: function(j) {
      if (!B(j))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return j;
    }
  };
  return ge.Activity = x, ge.Children = pe, ge.Component = O, ge.Fragment = f, ge.Profiler = d, ge.PureComponent = te, ge.StrictMode = r, ge.Suspense = g, ge.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Y, ge.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(j) {
      return Y.H.useMemoCache(j);
    }
  }, ge.cache = function(j) {
    return function() {
      return j.apply(null, arguments);
    };
  }, ge.cacheSignal = function() {
    return null;
  }, ge.cloneElement = function(j, Q, ae) {
    if (j == null)
      throw Error(
        "The argument must be a React element, but you passed " + j + "."
      );
    var ee = I({}, j.props), me = j.key;
    if (Q != null)
      for (ye in Q.key !== void 0 && (me = "" + Q.key), Q)
        !L.call(Q, ye) || ye === "key" || ye === "__self" || ye === "__source" || ye === "ref" && Q.ref === void 0 || (ee[ye] = Q[ye]);
    var ye = arguments.length - 2;
    if (ye === 1) ee.children = ae;
    else if (1 < ye) {
      for (var Te = Array(ye), ct = 0; ct < ye; ct++)
        Te[ct] = arguments[ct + 2];
      ee.children = Te;
    }
    return P(j.type, me, ee);
  }, ge.createContext = function(j) {
    return j = {
      $$typeof: p,
      _currentValue: j,
      _currentValue2: j,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, j.Provider = j, j.Consumer = {
      $$typeof: m,
      _context: j
    }, j;
  }, ge.createElement = function(j, Q, ae) {
    var ee, me = {}, ye = null;
    if (Q != null)
      for (ee in Q.key !== void 0 && (ye = "" + Q.key), Q)
        L.call(Q, ee) && ee !== "key" && ee !== "__self" && ee !== "__source" && (me[ee] = Q[ee]);
    var Te = arguments.length - 2;
    if (Te === 1) me.children = ae;
    else if (1 < Te) {
      for (var ct = Array(Te), Ne = 0; Ne < Te; Ne++)
        ct[Ne] = arguments[Ne + 2];
      me.children = ct;
    }
    if (j && j.defaultProps)
      for (ee in Te = j.defaultProps, Te)
        me[ee] === void 0 && (me[ee] = Te[ee]);
    return P(j, ye, me);
  }, ge.createRef = function() {
    return { current: null };
  }, ge.forwardRef = function(j) {
    return { $$typeof: v, render: j };
  }, ge.isValidElement = B, ge.lazy = function(j) {
    return {
      $$typeof: E,
      _payload: { _status: -1, _result: j },
      _init: ue
    };
  }, ge.memo = function(j, Q) {
    return {
      $$typeof: y,
      type: j,
      compare: Q === void 0 ? null : Q
    };
  }, ge.startTransition = function(j) {
    var Q = Y.T, ae = {};
    Y.T = ae;
    try {
      var ee = j(), me = Y.S;
      me !== null && me(ae, ee), typeof ee == "object" && ee !== null && typeof ee.then == "function" && ee.then(de, je);
    } catch (ye) {
      je(ye);
    } finally {
      Q !== null && ae.types !== null && (Q.types = ae.types), Y.T = Q;
    }
  }, ge.unstable_useCacheRefresh = function() {
    return Y.H.useCacheRefresh();
  }, ge.use = function(j) {
    return Y.H.use(j);
  }, ge.useActionState = function(j, Q, ae) {
    return Y.H.useActionState(j, Q, ae);
  }, ge.useCallback = function(j, Q) {
    return Y.H.useCallback(j, Q);
  }, ge.useContext = function(j) {
    return Y.H.useContext(j);
  }, ge.useDebugValue = function() {
  }, ge.useDeferredValue = function(j, Q) {
    return Y.H.useDeferredValue(j, Q);
  }, ge.useEffect = function(j, Q) {
    return Y.H.useEffect(j, Q);
  }, ge.useEffectEvent = function(j) {
    return Y.H.useEffectEvent(j);
  }, ge.useId = function() {
    return Y.H.useId();
  }, ge.useImperativeHandle = function(j, Q, ae) {
    return Y.H.useImperativeHandle(j, Q, ae);
  }, ge.useInsertionEffect = function(j, Q) {
    return Y.H.useInsertionEffect(j, Q);
  }, ge.useLayoutEffect = function(j, Q) {
    return Y.H.useLayoutEffect(j, Q);
  }, ge.useMemo = function(j, Q) {
    return Y.H.useMemo(j, Q);
  }, ge.useOptimistic = function(j, Q) {
    return Y.H.useOptimistic(j, Q);
  }, ge.useReducer = function(j, Q, ae) {
    return Y.H.useReducer(j, Q, ae);
  }, ge.useRef = function(j) {
    return Y.H.useRef(j);
  }, ge.useState = function(j) {
    return Y.H.useState(j);
  }, ge.useSyncExternalStore = function(j, Q, ae) {
    return Y.H.useSyncExternalStore(
      j,
      Q,
      ae
    );
  }, ge.useTransition = function() {
    return Y.H.useTransition();
  }, ge.version = "19.2.0", ge;
}
var Ah;
function Lo() {
  return Ah || (Ah = 1, ro.exports = _g()), ro.exports;
}
var _ = Lo();
const vi = /* @__PURE__ */ Rg(_);
var oo = { exports: {} }, on = {}, fo = { exports: {} }, mo = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Dh;
function Ug() {
  return Dh || (Dh = 1, (function(c) {
    function u(k, F) {
      var ue = k.length;
      k.push(F);
      e: for (; 0 < ue; ) {
        var je = ue - 1 >>> 1, pe = k[je];
        if (0 < d(pe, F))
          k[je] = F, k[ue] = pe, ue = je;
        else break e;
      }
    }
    function f(k) {
      return k.length === 0 ? null : k[0];
    }
    function r(k) {
      if (k.length === 0) return null;
      var F = k[0], ue = k.pop();
      if (ue !== F) {
        k[0] = ue;
        e: for (var je = 0, pe = k.length, j = pe >>> 1; je < j; ) {
          var Q = 2 * (je + 1) - 1, ae = k[Q], ee = Q + 1, me = k[ee];
          if (0 > d(ae, ue))
            ee < pe && 0 > d(me, ae) ? (k[je] = me, k[ee] = ue, je = ee) : (k[je] = ae, k[Q] = ue, je = Q);
          else if (ee < pe && 0 > d(me, ue))
            k[je] = me, k[ee] = ue, je = ee;
          else break e;
        }
      }
      return F;
    }
    function d(k, F) {
      var ue = k.sortIndex - F.sortIndex;
      return ue !== 0 ? ue : k.id - F.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var m = performance;
      c.unstable_now = function() {
        return m.now();
      };
    } else {
      var p = Date, v = p.now();
      c.unstable_now = function() {
        return p.now() - v;
      };
    }
    var g = [], y = [], E = 1, x = null, z = 3, M = !1, Z = !1, I = !1, $ = !1, O = typeof setTimeout == "function" ? setTimeout : null, U = typeof clearTimeout == "function" ? clearTimeout : null, te = typeof setImmediate < "u" ? setImmediate : null;
    function le(k) {
      for (var F = f(y); F !== null; ) {
        if (F.callback === null) r(y);
        else if (F.startTime <= k)
          r(y), F.sortIndex = F.expirationTime, u(g, F);
        else break;
        F = f(y);
      }
    }
    function J(k) {
      if (I = !1, le(k), !Z)
        if (f(g) !== null)
          Z = !0, de || (de = !0, q());
        else {
          var F = f(y);
          F !== null && Se(J, F.startTime - k);
        }
    }
    var de = !1, Y = -1, L = 5, P = -1;
    function V() {
      return $ ? !0 : !(c.unstable_now() - P < L);
    }
    function B() {
      if ($ = !1, de) {
        var k = c.unstable_now();
        P = k;
        var F = !0;
        try {
          e: {
            Z = !1, I && (I = !1, U(Y), Y = -1), M = !0;
            var ue = z;
            try {
              t: {
                for (le(k), x = f(g); x !== null && !(x.expirationTime > k && V()); ) {
                  var je = x.callback;
                  if (typeof je == "function") {
                    x.callback = null, z = x.priorityLevel;
                    var pe = je(
                      x.expirationTime <= k
                    );
                    if (k = c.unstable_now(), typeof pe == "function") {
                      x.callback = pe, le(k), F = !0;
                      break t;
                    }
                    x === f(g) && r(g), le(k);
                  } else r(g);
                  x = f(g);
                }
                if (x !== null) F = !0;
                else {
                  var j = f(y);
                  j !== null && Se(
                    J,
                    j.startTime - k
                  ), F = !1;
                }
              }
              break e;
            } finally {
              x = null, z = ue, M = !1;
            }
            F = void 0;
          }
        } finally {
          F ? q() : de = !1;
        }
      }
    }
    var q;
    if (typeof te == "function")
      q = function() {
        te(B);
      };
    else if (typeof MessageChannel < "u") {
      var W = new MessageChannel(), oe = W.port2;
      W.port1.onmessage = B, q = function() {
        oe.postMessage(null);
      };
    } else
      q = function() {
        O(B, 0);
      };
    function Se(k, F) {
      Y = O(function() {
        k(c.unstable_now());
      }, F);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(k) {
      k.callback = null;
    }, c.unstable_forceFrameRate = function(k) {
      0 > k || 125 < k ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : L = 0 < k ? Math.floor(1e3 / k) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return z;
    }, c.unstable_next = function(k) {
      switch (z) {
        case 1:
        case 2:
        case 3:
          var F = 3;
          break;
        default:
          F = z;
      }
      var ue = z;
      z = F;
      try {
        return k();
      } finally {
        z = ue;
      }
    }, c.unstable_requestPaint = function() {
      $ = !0;
    }, c.unstable_runWithPriority = function(k, F) {
      switch (k) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          k = 3;
      }
      var ue = z;
      z = k;
      try {
        return F();
      } finally {
        z = ue;
      }
    }, c.unstable_scheduleCallback = function(k, F, ue) {
      var je = c.unstable_now();
      switch (typeof ue == "object" && ue !== null ? (ue = ue.delay, ue = typeof ue == "number" && 0 < ue ? je + ue : je) : ue = je, k) {
        case 1:
          var pe = -1;
          break;
        case 2:
          pe = 250;
          break;
        case 5:
          pe = 1073741823;
          break;
        case 4:
          pe = 1e4;
          break;
        default:
          pe = 5e3;
      }
      return pe = ue + pe, k = {
        id: E++,
        callback: F,
        priorityLevel: k,
        startTime: ue,
        expirationTime: pe,
        sortIndex: -1
      }, ue > je ? (k.sortIndex = ue, u(y, k), f(g) === null && k === f(y) && (I ? (U(Y), Y = -1) : I = !0, Se(J, ue - je))) : (k.sortIndex = pe, u(g, k), Z || M || (Z = !0, de || (de = !0, q()))), k;
    }, c.unstable_shouldYield = V, c.unstable_wrapCallback = function(k) {
      var F = z;
      return function() {
        var ue = z;
        z = F;
        try {
          return k.apply(this, arguments);
        } finally {
          z = ue;
        }
      };
    };
  })(mo)), mo;
}
var Ch;
function qg() {
  return Ch || (Ch = 1, fo.exports = Ug()), fo.exports;
}
var ho = { exports: {} }, kt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Th;
function Hg() {
  if (Th) return kt;
  Th = 1;
  var c = Lo();
  function u(g) {
    var y = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var E = 2; E < arguments.length; E++)
        y += "&args[]=" + encodeURIComponent(arguments[E]);
    }
    return "Minified React error #" + g + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f() {
  }
  var r = {
    d: {
      f,
      r: function() {
        throw Error(u(522));
      },
      D: f,
      C: f,
      L: f,
      m: f,
      X: f,
      S: f,
      M: f
    },
    p: 0,
    findDOMNode: null
  }, d = Symbol.for("react.portal");
  function m(g, y, E) {
    var x = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: x == null ? null : "" + x,
      children: g,
      containerInfo: y,
      implementation: E
    };
  }
  var p = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function v(g, y) {
    if (g === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return kt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, kt.createPortal = function(g, y) {
    var E = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(u(299));
    return m(g, y, null, E);
  }, kt.flushSync = function(g) {
    var y = p.T, E = r.p;
    try {
      if (p.T = null, r.p = 2, g) return g();
    } finally {
      p.T = y, r.p = E, r.d.f();
    }
  }, kt.preconnect = function(g, y) {
    typeof g == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, r.d.C(g, y));
  }, kt.prefetchDNS = function(g) {
    typeof g == "string" && r.d.D(g);
  }, kt.preinit = function(g, y) {
    if (typeof g == "string" && y && typeof y.as == "string") {
      var E = y.as, x = v(E, y.crossOrigin), z = typeof y.integrity == "string" ? y.integrity : void 0, M = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      E === "style" ? r.d.S(
        g,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: x,
          integrity: z,
          fetchPriority: M
        }
      ) : E === "script" && r.d.X(g, {
        crossOrigin: x,
        integrity: z,
        fetchPriority: M,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, kt.preinitModule = function(g, y) {
    if (typeof g == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var E = v(
            y.as,
            y.crossOrigin
          );
          r.d.M(g, {
            crossOrigin: E,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0
          });
        }
      } else y == null && r.d.M(g);
  }, kt.preload = function(g, y) {
    if (typeof g == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var E = y.as, x = v(E, y.crossOrigin);
      r.d.L(g, E, {
        crossOrigin: x,
        integrity: typeof y.integrity == "string" ? y.integrity : void 0,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0,
        type: typeof y.type == "string" ? y.type : void 0,
        fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
        referrerPolicy: typeof y.referrerPolicy == "string" ? y.referrerPolicy : void 0,
        imageSrcSet: typeof y.imageSrcSet == "string" ? y.imageSrcSet : void 0,
        imageSizes: typeof y.imageSizes == "string" ? y.imageSizes : void 0,
        media: typeof y.media == "string" ? y.media : void 0
      });
    }
  }, kt.preloadModule = function(g, y) {
    if (typeof g == "string")
      if (y) {
        var E = v(y.as, y.crossOrigin);
        r.d.m(g, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: E,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0
        });
      } else r.d.m(g);
  }, kt.requestFormReset = function(g) {
    r.d.r(g);
  }, kt.unstable_batchedUpdates = function(g, y) {
    return g(y);
  }, kt.useFormState = function(g, y, E) {
    return p.H.useFormState(g, y, E);
  }, kt.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, kt.version = "19.2.0", kt;
}
var Nh;
function Yg() {
  if (Nh) return ho.exports;
  Nh = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (u) {
        console.error(u);
      }
  }
  return c(), ho.exports = Hg(), ho.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zh;
function Gg() {
  if (zh) return on;
  zh = 1;
  var c = qg(), u = Lo(), f = Yg();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function m(e) {
    var t = e, a = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (a = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? a : null;
  }
  function p(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function v(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (m(e) !== e)
      throw Error(r(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = m(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var a = e, l = t; ; ) {
      var i = a.return;
      if (i === null) break;
      var n = i.alternate;
      if (n === null) {
        if (l = i.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (i.child === n.child) {
        for (n = i.child; n; ) {
          if (n === a) return g(i), e;
          if (n === l) return g(i), t;
          n = n.sibling;
        }
        throw Error(r(188));
      }
      if (a.return !== l.return) a = i, l = n;
      else {
        for (var o = !1, h = i.child; h; ) {
          if (h === a) {
            o = !0, a = i, l = n;
            break;
          }
          if (h === l) {
            o = !0, l = i, a = n;
            break;
          }
          h = h.sibling;
        }
        if (!o) {
          for (h = n.child; h; ) {
            if (h === a) {
              o = !0, a = n, l = i;
              break;
            }
            if (h === l) {
              o = !0, l = n, a = i;
              break;
            }
            h = h.sibling;
          }
          if (!o) throw Error(r(189));
        }
      }
      if (a.alternate !== l) throw Error(r(190));
    }
    if (a.tag !== 3) throw Error(r(188));
    return a.stateNode.current === a ? e : t;
  }
  function E(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = E(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var x = Object.assign, z = Symbol.for("react.element"), M = Symbol.for("react.transitional.element"), Z = Symbol.for("react.portal"), I = Symbol.for("react.fragment"), $ = Symbol.for("react.strict_mode"), O = Symbol.for("react.profiler"), U = Symbol.for("react.consumer"), te = Symbol.for("react.context"), le = Symbol.for("react.forward_ref"), J = Symbol.for("react.suspense"), de = Symbol.for("react.suspense_list"), Y = Symbol.for("react.memo"), L = Symbol.for("react.lazy"), P = Symbol.for("react.activity"), V = Symbol.for("react.memo_cache_sentinel"), B = Symbol.iterator;
  function q(e) {
    return e === null || typeof e != "object" ? null : (e = B && e[B] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var W = Symbol.for("react.client.reference");
  function oe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === W ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case I:
        return "Fragment";
      case O:
        return "Profiler";
      case $:
        return "StrictMode";
      case J:
        return "Suspense";
      case de:
        return "SuspenseList";
      case P:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Z:
          return "Portal";
        case te:
          return e.displayName || "Context";
        case U:
          return (e._context.displayName || "Context") + ".Consumer";
        case le:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case Y:
          return t = e.displayName || null, t !== null ? t : oe(e.type) || "Memo";
        case L:
          t = e._payload, e = e._init;
          try {
            return oe(e(t));
          } catch {
          }
      }
    return null;
  }
  var Se = Array.isArray, k = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, F = f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ue = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, je = [], pe = -1;
  function j(e) {
    return { current: e };
  }
  function Q(e) {
    0 > pe || (e.current = je[pe], je[pe] = null, pe--);
  }
  function ae(e, t) {
    pe++, je[pe] = e.current, e.current = t;
  }
  var ee = j(null), me = j(null), ye = j(null), Te = j(null);
  function ct(e, t) {
    switch (ae(ye, t), ae(me, e), ae(ee, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Xm(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Xm(t), e = Zm(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    Q(ee), ae(ee, e);
  }
  function Ne() {
    Q(ee), Q(me), Q(ye);
  }
  function ul(e) {
    e.memoizedState !== null && ae(Te, e);
    var t = ee.current, a = Zm(t, e.type);
    t !== a && (ae(me, e), ae(ee, a));
  }
  function _t(e) {
    me.current === e && (Q(ee), Q(me)), Te.current === e && (Q(Te), sn._currentValue = ue);
  }
  var Ql, pa;
  function mt(e) {
    if (Ql === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        Ql = t && t[1] || "", pa = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ql + e + pa;
  }
  var Yt = !1;
  function Ra(e, t) {
    if (!e || Yt) return "";
    Yt = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var X = function() {
                throw Error();
              };
              if (Object.defineProperty(X.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(X, []);
                } catch (R) {
                  var N = R;
                }
                Reflect.construct(e, [], X);
              } else {
                try {
                  X.call();
                } catch (R) {
                  N = R;
                }
                e.call(X.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (R) {
                N = R;
              }
              (X = e()) && typeof X.catch == "function" && X.catch(function() {
              });
            }
          } catch (R) {
            if (R && N && typeof R.stack == "string")
              return [R.stack, N.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var i = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      i && i.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = l.DetermineComponentFrameRoot(), o = n[0], h = n[1];
      if (o && h) {
        var S = o.split(`
`), T = h.split(`
`);
        for (i = l = 0; l < S.length && !S[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; i < T.length && !T[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (l === S.length || i === T.length)
          for (l = S.length - 1, i = T.length - 1; 1 <= l && 0 <= i && S[l] !== T[i]; )
            i--;
        for (; 1 <= l && 0 <= i; l--, i--)
          if (S[l] !== T[i]) {
            if (l !== 1 || i !== 1)
              do
                if (l--, i--, 0 > i || S[l] !== T[i]) {
                  var H = `
` + S[l].replace(" at new ", " at ");
                  return e.displayName && H.includes("<anonymous>") && (H = H.replace("<anonymous>", e.displayName)), H;
                }
              while (1 <= l && 0 <= i);
            break;
          }
      }
    } finally {
      Yt = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? mt(a) : "";
  }
  function wt(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return mt(e.type);
      case 16:
        return mt("Lazy");
      case 13:
        return e.child !== t && t !== null ? mt("Suspense Fallback") : mt("Suspense");
      case 19:
        return mt("SuspenseList");
      case 0:
      case 15:
        return Ra(e.type, !1);
      case 11:
        return Ra(e.type.render, !1);
      case 1:
        return Ra(e.type, !0);
      case 31:
        return mt("Activity");
      default:
        return "";
    }
  }
  function En(e) {
    try {
      var t = "", a = null;
      do
        t += wt(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var Fe = Object.prototype.hasOwnProperty, bi = c.unstable_scheduleCallback, hs = c.unstable_cancelCallback, La = c.unstable_shouldYield, Oa = c.unstable_requestPaint, Et = c.unstable_now, Wc = c.unstable_getCurrentPriorityLevel, ps = c.unstable_ImmediatePriority, xi = c.unstable_UserBlockingPriority, Si = c.unstable_NormalPriority, An = c.unstable_LowPriority, gs = c.unstable_IdlePriority, Ic = c.log, Pc = c.unstable_setDisableYieldValue, rl = null, xt = null;
  function ga(e) {
    if (typeof Ic == "function" && Pc(e), xt && typeof xt.setStrictMode == "function")
      try {
        xt.setStrictMode(rl, e);
      } catch {
      }
  }
  var ht = Math.clz32 ? Math.clz32 : _a, Dn = Math.log, eu = Math.LN2;
  function _a(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Dn(e) / eu | 0) | 0;
  }
  var St = 256, Vl = 262144, Ua = 4194304;
  function Wt(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function ji(e, t, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var i = 0, n = e.suspendedLanes, o = e.pingedLanes;
    e = e.warmLanes;
    var h = l & 134217727;
    return h !== 0 ? (l = h & ~n, l !== 0 ? i = Wt(l) : (o &= h, o !== 0 ? i = Wt(o) : a || (a = h & ~e, a !== 0 && (i = Wt(a))))) : (h = l & ~n, h !== 0 ? i = Wt(h) : o !== 0 ? i = Wt(o) : a || (a = l & ~e, a !== 0 && (i = Wt(a)))), i === 0 ? 0 : t !== 0 && t !== i && (t & n) === 0 && (n = i & -i, a = t & -t, n >= a || n === 32 && (a & 4194048) !== 0) ? t : i;
  }
  function Mt(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Xl(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Bt() {
    var e = Ua;
    return Ua <<= 1, (Ua & 62914560) === 0 && (Ua = 4194304), e;
  }
  function ol(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function qa(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Cn(e, t, a, l, i, n) {
    var o = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var h = e.entanglements, S = e.expirationTimes, T = e.hiddenUpdates;
    for (a = o & ~a; 0 < a; ) {
      var H = 31 - ht(a), X = 1 << H;
      h[H] = 0, S[H] = -1;
      var N = T[H];
      if (N !== null)
        for (T[H] = null, H = 0; H < N.length; H++) {
          var R = N[H];
          R !== null && (R.lane &= -536870913);
        }
      a &= ~X;
    }
    l !== 0 && Ke(e, l, 0), n !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= n & ~(o & ~t));
  }
  function Ke(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - ht(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
  }
  function Ge(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var l = 31 - ht(a), i = 1 << l;
      i & t | e[l] & t && (e[l] |= t), a &= ~i;
    }
  }
  function Tn(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : At(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function At(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Zl(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function fl() {
    var e = F.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : ph(e.type));
  }
  function ys(e, t) {
    var a = F.p;
    try {
      return F.p = e, t();
    } finally {
      F.p = a;
    }
  }
  var ya = Math.random().toString(36).slice(2), ut = "__reactFiber$" + ya, pt = "__reactProps$" + ya, Gt = "__reactContainer$" + ya, vs = "__reactEvents$" + ya, tu = "__reactListeners$" + ya, wi = "__reactHandles$" + ya, Nn = "__reactResources$" + ya, $l = "__reactMarker$" + ya;
  function We(e) {
    delete e[ut], delete e[pt], delete e[vs], delete e[tu], delete e[wi];
  }
  function Ca(e) {
    var t = e[ut];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[Gt] || a[ut]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = Pm(e); e !== null; ) {
            if (a = e[ut]) return a;
            e = Pm(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function dl(e) {
    if (e = e[ut] || e[Gt]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Kl(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function ml(e) {
    var t = e[Nn];
    return t || (t = e[Nn] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Ie(e) {
    e[$l] = !0;
  }
  var zn = /* @__PURE__ */ new Set(), Jl = {};
  function va(e, t) {
    ba(e, t), ba(e + "Capture", t);
  }
  function ba(e, t) {
    for (Jl[e] = t, e = 0; e < t.length; e++)
      zn.add(t[e]);
  }
  var au = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), bs = {}, Mn = {};
  function Ei(e) {
    return Fe.call(Mn, e) ? !0 : Fe.call(bs, e) ? !1 : au.test(e) ? Mn[e] = !0 : (bs[e] = !0, !1);
  }
  function Ai(e, t, a) {
    if (Ei(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var l = t.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + a);
      }
  }
  function Fl(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + a);
    }
  }
  function xa(e, t, a, l) {
    if (l === null) e.removeAttribute(a);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, "" + l);
    }
  }
  function Qt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Bn(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function lu(e, t, a) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var i = l.get, n = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(o) {
          a = "" + o, n.call(this, o);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(o) {
          a = "" + o;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function xs(e) {
    if (!e._valueTracker) {
      var t = Bn(e) ? "checked" : "value";
      e._valueTracker = lu(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function hl(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = Bn(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  function b(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var D = /[\n"\\]/g;
  function K(e) {
    return e.replace(
      D,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ie(e, t, a, l, i, n, o, h) {
    e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t != null ? o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Qt(t)) : e.value !== "" + Qt(t) && (e.value = "" + Qt(t)) : o !== "submit" && o !== "reset" || e.removeAttribute("value"), t != null ? he(e, o, Qt(t)) : a != null ? he(e, o, Qt(a)) : l != null && e.removeAttribute("value"), i == null && n != null && (e.defaultChecked = !!n), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.name = "" + Qt(h) : e.removeAttribute("name");
  }
  function ve(e, t, a, l, i, n, o, h) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (e.type = n), t != null || a != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        xs(e);
        return;
      }
      a = a != null ? "" + Qt(a) : "", t = t != null ? "" + Qt(t) : a, h || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? i, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = h ? e.checked : !!l, e.defaultChecked = !!l, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), xs(e);
  }
  function he(e, t, a) {
    t === "number" && b(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
  }
  function ce(e, t, a, l) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < a.length; i++)
        t["$" + a[i]] = !0;
      for (a = 0; a < e.length; a++)
        i = t.hasOwnProperty("$" + e[a].value), e[a].selected !== i && (e[a].selected = i), i && l && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + Qt(a), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === a) {
          e[i].selected = !0, l && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ve(e, t, a) {
    if (t != null && (t = "" + Qt(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + Qt(a) : "";
  }
  function at(e, t, a, l) {
    if (t == null) {
      if (l != null) {
        if (a != null) throw Error(r(92));
        if (Se(l)) {
          if (1 < l.length) throw Error(r(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), t = a;
    }
    a = Qt(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), xs(e);
  }
  function lt(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var It = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Yo(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || It.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function Go(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
      for (var i in t)
        l = t[i], t.hasOwnProperty(i) && a[i] !== l && Yo(e, i, l);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && Yo(e, n, t[n]);
  }
  function iu(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var z0 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), M0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function kn(e) {
    return M0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Ha() {
  }
  var su = null;
  function nu(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Di = null, Ci = null;
  function Qo(e) {
    var t = dl(e);
    if (t && (e = t.stateNode)) {
      var a = e[pt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (ie(
            e,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), t = a.name, a.type === "radio" && t != null) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + K(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var l = a[t];
              if (l !== e && l.form === e.form) {
                var i = l[pt] || null;
                if (!i) throw Error(r(90));
                ie(
                  l,
                  i.value,
                  i.defaultValue,
                  i.defaultValue,
                  i.checked,
                  i.defaultChecked,
                  i.type,
                  i.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              l = a[t], l.form === e.form && hl(l);
          }
          break e;
        case "textarea":
          Ve(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && ce(e, !!a.multiple, t, !1);
      }
    }
  }
  var cu = !1;
  function Vo(e, t, a) {
    if (cu) return e(t, a);
    cu = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (cu = !1, (Di !== null || Ci !== null) && (xc(), Di && (t = Di, e = Ci, Ci = Di = null, Qo(t), e)))
        for (t = 0; t < e.length; t++) Qo(e[t]);
    }
  }
  function Ss(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[pt] || null;
    if (l === null) return null;
    a = l[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) || (e = e.type, l = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !l;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function")
      throw Error(
        r(231, t, typeof a)
      );
    return a;
  }
  var Ya = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), uu = !1;
  if (Ya)
    try {
      var js = {};
      Object.defineProperty(js, "passive", {
        get: function() {
          uu = !0;
        }
      }), window.addEventListener("test", js, js), window.removeEventListener("test", js, js);
    } catch {
      uu = !1;
    }
  var pl = null, ru = null, Rn = null;
  function Xo() {
    if (Rn) return Rn;
    var e, t = ru, a = t.length, l, i = "value" in pl ? pl.value : pl.textContent, n = i.length;
    for (e = 0; e < a && t[e] === i[e]; e++) ;
    var o = a - e;
    for (l = 1; l <= o && t[a - l] === i[n - l]; l++) ;
    return Rn = i.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Ln(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function On() {
    return !0;
  }
  function Zo() {
    return !1;
  }
  function Vt(e) {
    function t(a, l, i, n, o) {
      this._reactName = a, this._targetInst = i, this.type = l, this.nativeEvent = n, this.target = o, this.currentTarget = null;
      for (var h in e)
        e.hasOwnProperty(h) && (a = e[h], this[h] = a ? a(n) : n[h]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? On : Zo, this.isPropagationStopped = Zo, this;
    }
    return x(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = On);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = On);
      },
      persist: function() {
      },
      isPersistent: On
    }), t;
  }
  var Wl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, _n = Vt(Wl), ws = x({}, Wl, { view: 0, detail: 0 }), B0 = Vt(ws), ou, fu, Es, Un = x({}, ws, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: mu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Es && (Es && e.type === "mousemove" ? (ou = e.screenX - Es.screenX, fu = e.screenY - Es.screenY) : fu = ou = 0, Es = e), ou);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : fu;
    }
  }), $o = Vt(Un), k0 = x({}, Un, { dataTransfer: 0 }), R0 = Vt(k0), L0 = x({}, ws, { relatedTarget: 0 }), du = Vt(L0), O0 = x({}, Wl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), _0 = Vt(O0), U0 = x({}, Wl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), q0 = Vt(U0), H0 = x({}, Wl, { data: 0 }), Ko = Vt(H0), Y0 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, G0 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Q0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function V0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Q0[e]) ? !!t[e] : !1;
  }
  function mu() {
    return V0;
  }
  var X0 = x({}, ws, {
    key: function(e) {
      if (e.key) {
        var t = Y0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Ln(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? G0[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: mu,
    charCode: function(e) {
      return e.type === "keypress" ? Ln(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Ln(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Z0 = Vt(X0), $0 = x({}, Un, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Jo = Vt($0), K0 = x({}, ws, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: mu
  }), J0 = Vt(K0), F0 = x({}, Wl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), W0 = Vt(F0), I0 = x({}, Un, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), P0 = Vt(I0), ep = x({}, Wl, {
    newState: 0,
    oldState: 0
  }), tp = Vt(ep), ap = [9, 13, 27, 32], hu = Ya && "CompositionEvent" in window, As = null;
  Ya && "documentMode" in document && (As = document.documentMode);
  var lp = Ya && "TextEvent" in window && !As, Fo = Ya && (!hu || As && 8 < As && 11 >= As), Wo = " ", Io = !1;
  function Po(e, t) {
    switch (e) {
      case "keyup":
        return ap.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function ef(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Ti = !1;
  function ip(e, t) {
    switch (e) {
      case "compositionend":
        return ef(t);
      case "keypress":
        return t.which !== 32 ? null : (Io = !0, Wo);
      case "textInput":
        return e = t.data, e === Wo && Io ? null : e;
      default:
        return null;
    }
  }
  function sp(e, t) {
    if (Ti)
      return e === "compositionend" || !hu && Po(e, t) ? (e = Xo(), Rn = ru = pl = null, Ti = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Fo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var np = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function tf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!np[e.type] : t === "textarea";
  }
  function af(e, t, a, l) {
    Di ? Ci ? Ci.push(l) : Ci = [l] : Di = l, t = Cc(t, "onChange"), 0 < t.length && (a = new _n(
      "onChange",
      "change",
      null,
      a,
      l
    ), e.push({ event: a, listeners: t }));
  }
  var Ds = null, Cs = null;
  function cp(e) {
    qm(e, 0);
  }
  function qn(e) {
    var t = Kl(e);
    if (hl(t)) return e;
  }
  function lf(e, t) {
    if (e === "change") return t;
  }
  var sf = !1;
  if (Ya) {
    var pu;
    if (Ya) {
      var gu = "oninput" in document;
      if (!gu) {
        var nf = document.createElement("div");
        nf.setAttribute("oninput", "return;"), gu = typeof nf.oninput == "function";
      }
      pu = gu;
    } else pu = !1;
    sf = pu && (!document.documentMode || 9 < document.documentMode);
  }
  function cf() {
    Ds && (Ds.detachEvent("onpropertychange", uf), Cs = Ds = null);
  }
  function uf(e) {
    if (e.propertyName === "value" && qn(Cs)) {
      var t = [];
      af(
        t,
        Cs,
        e,
        nu(e)
      ), Vo(cp, t);
    }
  }
  function up(e, t, a) {
    e === "focusin" ? (cf(), Ds = t, Cs = a, Ds.attachEvent("onpropertychange", uf)) : e === "focusout" && cf();
  }
  function rp(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return qn(Cs);
  }
  function op(e, t) {
    if (e === "click") return qn(t);
  }
  function fp(e, t) {
    if (e === "input" || e === "change")
      return qn(t);
  }
  function dp(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Pt = typeof Object.is == "function" ? Object.is : dp;
  function Ts(e, t) {
    if (Pt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var i = a[l];
      if (!Fe.call(t, i) || !Pt(e[i], t[i]))
        return !1;
    }
    return !0;
  }
  function rf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function of(e, t) {
    var a = rf(e);
    e = 0;
    for (var l; a; ) {
      if (a.nodeType === 3) {
        if (l = e + a.textContent.length, e <= t && l >= t)
          return { node: a, offset: t - e };
        e = l;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = rf(a);
    }
  }
  function ff(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ff(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function df(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = b(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = b(e.document);
    }
    return t;
  }
  function yu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var mp = Ya && "documentMode" in document && 11 >= document.documentMode, Ni = null, vu = null, Ns = null, bu = !1;
  function mf(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    bu || Ni == null || Ni !== b(l) || (l = Ni, "selectionStart" in l && yu(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Ns && Ts(Ns, l) || (Ns = l, l = Cc(vu, "onSelect"), 0 < l.length && (t = new _n(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: l }), t.target = Ni)));
  }
  function Il(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var zi = {
    animationend: Il("Animation", "AnimationEnd"),
    animationiteration: Il("Animation", "AnimationIteration"),
    animationstart: Il("Animation", "AnimationStart"),
    transitionrun: Il("Transition", "TransitionRun"),
    transitionstart: Il("Transition", "TransitionStart"),
    transitioncancel: Il("Transition", "TransitionCancel"),
    transitionend: Il("Transition", "TransitionEnd")
  }, xu = {}, hf = {};
  Ya && (hf = document.createElement("div").style, "AnimationEvent" in window || (delete zi.animationend.animation, delete zi.animationiteration.animation, delete zi.animationstart.animation), "TransitionEvent" in window || delete zi.transitionend.transition);
  function Pl(e) {
    if (xu[e]) return xu[e];
    if (!zi[e]) return e;
    var t = zi[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in hf)
        return xu[e] = t[a];
    return e;
  }
  var pf = Pl("animationend"), gf = Pl("animationiteration"), yf = Pl("animationstart"), hp = Pl("transitionrun"), pp = Pl("transitionstart"), gp = Pl("transitioncancel"), vf = Pl("transitionend"), bf = /* @__PURE__ */ new Map(), Su = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Su.push("scrollEnd");
  function Sa(e, t) {
    bf.set(e, t), va(t, [e]);
  }
  var Hn = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, ca = [], Mi = 0, ju = 0;
  function Yn() {
    for (var e = Mi, t = ju = Mi = 0; t < e; ) {
      var a = ca[t];
      ca[t++] = null;
      var l = ca[t];
      ca[t++] = null;
      var i = ca[t];
      ca[t++] = null;
      var n = ca[t];
      if (ca[t++] = null, l !== null && i !== null) {
        var o = l.pending;
        o === null ? i.next = i : (i.next = o.next, o.next = i), l.pending = i;
      }
      n !== 0 && xf(a, i, n);
    }
  }
  function Gn(e, t, a, l) {
    ca[Mi++] = e, ca[Mi++] = t, ca[Mi++] = a, ca[Mi++] = l, ju |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function wu(e, t, a, l) {
    return Gn(e, t, a, l), Qn(e);
  }
  function ei(e, t) {
    return Gn(e, null, null, t), Qn(e);
  }
  function xf(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var i = !1, n = e.return; n !== null; )
      n.childLanes |= a, l = n.alternate, l !== null && (l.childLanes |= a), n.tag === 22 && (e = n.stateNode, e === null || e._visibility & 1 || (i = !0)), e = n, n = n.return;
    return e.tag === 3 ? (n = e.stateNode, i && t !== null && (i = 31 - ht(a), e = n.hiddenUpdates, l = e[i], l === null ? e[i] = [t] : l.push(t), t.lane = a | 536870912), n) : null;
  }
  function Qn(e) {
    if (50 < Ws)
      throw Ws = 0, Br = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Bi = {};
  function yp(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ea(e, t, a, l) {
    return new yp(e, t, a, l);
  }
  function Eu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ga(e, t) {
    var a = e.alternate;
    return a === null ? (a = ea(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function Sf(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Vn(e, t, a, l, i, n) {
    var o = 0;
    if (l = e, typeof e == "function") Eu(e) && (o = 1);
    else if (typeof e == "string")
      o = jg(
        e,
        a,
        ee.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case P:
          return e = ea(31, a, t, i), e.elementType = P, e.lanes = n, e;
        case I:
          return ti(a.children, i, n, t);
        case $:
          o = 8, i |= 24;
          break;
        case O:
          return e = ea(12, a, t, i | 2), e.elementType = O, e.lanes = n, e;
        case J:
          return e = ea(13, a, t, i), e.elementType = J, e.lanes = n, e;
        case de:
          return e = ea(19, a, t, i), e.elementType = de, e.lanes = n, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case te:
                o = 10;
                break e;
              case U:
                o = 9;
                break e;
              case le:
                o = 11;
                break e;
              case Y:
                o = 14;
                break e;
              case L:
                o = 16, l = null;
                break e;
            }
          o = 29, a = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = ea(o, a, t, i), t.elementType = e, t.type = l, t.lanes = n, t;
  }
  function ti(e, t, a, l) {
    return e = ea(7, e, l, t), e.lanes = a, e;
  }
  function Au(e, t, a) {
    return e = ea(6, e, null, t), e.lanes = a, e;
  }
  function jf(e) {
    var t = ea(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Du(e, t, a) {
    return t = ea(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = a, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var wf = /* @__PURE__ */ new WeakMap();
  function ua(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = wf.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: En(t)
      }, wf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: En(t)
    };
  }
  var ki = [], Ri = 0, Xn = null, zs = 0, ra = [], oa = 0, gl = null, Ta = 1, Na = "";
  function Qa(e, t) {
    ki[Ri++] = zs, ki[Ri++] = Xn, Xn = e, zs = t;
  }
  function Ef(e, t, a) {
    ra[oa++] = Ta, ra[oa++] = Na, ra[oa++] = gl, gl = e;
    var l = Ta;
    e = Na;
    var i = 32 - ht(l) - 1;
    l &= ~(1 << i), a += 1;
    var n = 32 - ht(t) + i;
    if (30 < n) {
      var o = i - i % 5;
      n = (l & (1 << o) - 1).toString(32), l >>= o, i -= o, Ta = 1 << 32 - ht(t) + i | a << i | l, Na = n + e;
    } else
      Ta = 1 << n | a << i | l, Na = e;
  }
  function Cu(e) {
    e.return !== null && (Qa(e, 1), Ef(e, 1, 0));
  }
  function Tu(e) {
    for (; e === Xn; )
      Xn = ki[--Ri], ki[Ri] = null, zs = ki[--Ri], ki[Ri] = null;
    for (; e === gl; )
      gl = ra[--oa], ra[oa] = null, Na = ra[--oa], ra[oa] = null, Ta = ra[--oa], ra[oa] = null;
  }
  function Af(e, t) {
    ra[oa++] = Ta, ra[oa++] = Na, ra[oa++] = gl, Ta = t.id, Na = t.overflow, gl = e;
  }
  var Dt = null, Xe = null, Ce = !1, yl = null, fa = !1, Nu = Error(r(519));
  function vl(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ms(ua(t, e)), Nu;
  }
  function Df(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[ut] = e, t[pt] = l, a) {
      case "dialog":
        Ee("cancel", t), Ee("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ee("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Ps.length; a++)
          Ee(Ps[a], t);
        break;
      case "source":
        Ee("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ee("error", t), Ee("load", t);
        break;
      case "details":
        Ee("toggle", t);
        break;
      case "input":
        Ee("invalid", t), ve(
          t,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        );
        break;
      case "select":
        Ee("invalid", t);
        break;
      case "textarea":
        Ee("invalid", t), at(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || Qm(t.textContent, a) ? (l.popover != null && (Ee("beforetoggle", t), Ee("toggle", t)), l.onScroll != null && Ee("scroll", t), l.onScrollEnd != null && Ee("scrollend", t), l.onClick != null && (t.onclick = Ha), t = !0) : t = !1, t || vl(e, !0);
  }
  function Cf(e) {
    for (Dt = e.return; Dt; )
      switch (Dt.tag) {
        case 5:
        case 31:
        case 13:
          fa = !1;
          return;
        case 27:
        case 3:
          fa = !0;
          return;
        default:
          Dt = Dt.return;
      }
  }
  function Li(e) {
    if (e !== Dt) return !1;
    if (!Ce) return Cf(e), Ce = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || $r(e.type, e.memoizedProps)), a = !a), a && Xe && vl(e), Cf(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Xe = Im(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Xe = Im(e);
    } else
      t === 27 ? (t = Xe, Bl(e.type) ? (e = Ir, Ir = null, Xe = e) : Xe = t) : Xe = Dt ? ma(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ai() {
    Xe = Dt = null, Ce = !1;
  }
  function zu() {
    var e = yl;
    return e !== null && (Kt === null ? Kt = e : Kt.push.apply(
      Kt,
      e
    ), yl = null), e;
  }
  function Ms(e) {
    yl === null ? yl = [e] : yl.push(e);
  }
  var Mu = j(null), li = null, Va = null;
  function bl(e, t, a) {
    ae(Mu, t._currentValue), t._currentValue = a;
  }
  function Xa(e) {
    e._currentValue = Mu.current, Q(Mu);
  }
  function Bu(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function ku(e, t, a, l) {
    var i = e.child;
    for (i !== null && (i.return = e); i !== null; ) {
      var n = i.dependencies;
      if (n !== null) {
        var o = i.child;
        n = n.firstContext;
        e: for (; n !== null; ) {
          var h = n;
          n = i;
          for (var S = 0; S < t.length; S++)
            if (h.context === t[S]) {
              n.lanes |= a, h = n.alternate, h !== null && (h.lanes |= a), Bu(
                n.return,
                a,
                e
              ), l || (o = null);
              break e;
            }
          n = h.next;
        }
      } else if (i.tag === 18) {
        if (o = i.return, o === null) throw Error(r(341));
        o.lanes |= a, n = o.alternate, n !== null && (n.lanes |= a), Bu(o, a, e), o = null;
      } else o = i.child;
      if (o !== null) o.return = i;
      else
        for (o = i; o !== null; ) {
          if (o === e) {
            o = null;
            break;
          }
          if (i = o.sibling, i !== null) {
            i.return = o.return, o = i;
            break;
          }
          o = o.return;
        }
      i = o;
    }
  }
  function Oi(e, t, a, l) {
    e = null;
    for (var i = t, n = !1; i !== null; ) {
      if (!n) {
        if ((i.flags & 524288) !== 0) n = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var o = i.alternate;
        if (o === null) throw Error(r(387));
        if (o = o.memoizedProps, o !== null) {
          var h = i.type;
          Pt(i.pendingProps.value, o.value) || (e !== null ? e.push(h) : e = [h]);
        }
      } else if (i === Te.current) {
        if (o = i.alternate, o === null) throw Error(r(387));
        o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(sn) : e = [sn]);
      }
      i = i.return;
    }
    e !== null && ku(
      t,
      e,
      a,
      l
    ), t.flags |= 262144;
  }
  function Zn(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Pt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function ii(e) {
    li = e, Va = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Ct(e) {
    return Tf(li, e);
  }
  function $n(e, t) {
    return li === null && ii(e), Tf(e, t);
  }
  function Tf(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, Va === null) {
      if (e === null) throw Error(r(308));
      Va = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Va = Va.next = t;
    return a;
  }
  var vp = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, l) {
        e.push(l);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(a) {
        return a();
      });
    };
  }, bp = c.unstable_scheduleCallback, xp = c.unstable_NormalPriority, rt = {
    $$typeof: te,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ru() {
    return {
      controller: new vp(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Bs(e) {
    e.refCount--, e.refCount === 0 && bp(xp, function() {
      e.controller.abort();
    });
  }
  var ks = null, Lu = 0, _i = 0, Ui = null;
  function Sp(e, t) {
    if (ks === null) {
      var a = ks = [];
      Lu = 0, _i = Ur(), Ui = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return Lu++, t.then(Nf, Nf), t;
  }
  function Nf() {
    if (--Lu === 0 && ks !== null) {
      Ui !== null && (Ui.status = "fulfilled");
      var e = ks;
      ks = null, _i = 0, Ui = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function jp(e, t) {
    var a = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(i) {
        a.push(i);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var i = 0; i < a.length; i++) (0, a[i])(t);
      },
      function(i) {
        for (l.status = "rejected", l.reason = i, i = 0; i < a.length; i++)
          (0, a[i])(void 0);
      }
    ), l;
  }
  var zf = k.S;
  k.S = function(e, t) {
    mm = Et(), typeof t == "object" && t !== null && typeof t.then == "function" && Sp(e, t), zf !== null && zf(e, t);
  };
  var si = j(null);
  function Ou() {
    var e = si.current;
    return e !== null ? e : Qe.pooledCache;
  }
  function Kn(e, t) {
    t === null ? ae(si, si.current) : ae(si, t.pool);
  }
  function Mf() {
    var e = Ou();
    return e === null ? null : { parent: rt._currentValue, pool: e };
  }
  var qi = Error(r(460)), _u = Error(r(474)), Jn = Error(r(542)), Fn = { then: function() {
  } };
  function Bf(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function kf(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Ha, Ha), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Lf(e), e;
      default:
        if (typeof t.status == "string") t.then(Ha, Ha);
        else {
          if (e = Qe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
          e = t, e.status = "pending", e.then(
            function(l) {
              if (t.status === "pending") {
                var i = t;
                i.status = "fulfilled", i.value = l;
              }
            },
            function(l) {
              if (t.status === "pending") {
                var i = t;
                i.status = "rejected", i.reason = l;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Lf(e), e;
        }
        throw ci = t, qi;
    }
  }
  function ni(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (ci = a, qi) : a;
    }
  }
  var ci = null;
  function Rf() {
    if (ci === null) throw Error(r(459));
    var e = ci;
    return ci = null, e;
  }
  function Lf(e) {
    if (e === qi || e === Jn)
      throw Error(r(483));
  }
  var Hi = null, Rs = 0;
  function Wn(e) {
    var t = Rs;
    return Rs += 1, Hi === null && (Hi = []), kf(Hi, e, t);
  }
  function Ls(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function In(e, t) {
    throw t.$$typeof === z ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Of(e) {
    function t(A, w) {
      if (e) {
        var C = A.deletions;
        C === null ? (A.deletions = [w], A.flags |= 16) : C.push(w);
      }
    }
    function a(A, w) {
      if (!e) return null;
      for (; w !== null; )
        t(A, w), w = w.sibling;
      return null;
    }
    function l(A) {
      for (var w = /* @__PURE__ */ new Map(); A !== null; )
        A.key !== null ? w.set(A.key, A) : w.set(A.index, A), A = A.sibling;
      return w;
    }
    function i(A, w) {
      return A = Ga(A, w), A.index = 0, A.sibling = null, A;
    }
    function n(A, w, C) {
      return A.index = C, e ? (C = A.alternate, C !== null ? (C = C.index, C < w ? (A.flags |= 67108866, w) : C) : (A.flags |= 67108866, w)) : (A.flags |= 1048576, w);
    }
    function o(A) {
      return e && A.alternate === null && (A.flags |= 67108866), A;
    }
    function h(A, w, C, G) {
      return w === null || w.tag !== 6 ? (w = Au(C, A.mode, G), w.return = A, w) : (w = i(w, C), w.return = A, w);
    }
    function S(A, w, C, G) {
      var re = C.type;
      return re === I ? H(
        A,
        w,
        C.props.children,
        G,
        C.key
      ) : w !== null && (w.elementType === re || typeof re == "object" && re !== null && re.$$typeof === L && ni(re) === w.type) ? (w = i(w, C.props), Ls(w, C), w.return = A, w) : (w = Vn(
        C.type,
        C.key,
        C.props,
        null,
        A.mode,
        G
      ), Ls(w, C), w.return = A, w);
    }
    function T(A, w, C, G) {
      return w === null || w.tag !== 4 || w.stateNode.containerInfo !== C.containerInfo || w.stateNode.implementation !== C.implementation ? (w = Du(C, A.mode, G), w.return = A, w) : (w = i(w, C.children || []), w.return = A, w);
    }
    function H(A, w, C, G, re) {
      return w === null || w.tag !== 7 ? (w = ti(
        C,
        A.mode,
        G,
        re
      ), w.return = A, w) : (w = i(w, C), w.return = A, w);
    }
    function X(A, w, C) {
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return w = Au(
          "" + w,
          A.mode,
          C
        ), w.return = A, w;
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case M:
            return C = Vn(
              w.type,
              w.key,
              w.props,
              null,
              A.mode,
              C
            ), Ls(C, w), C.return = A, C;
          case Z:
            return w = Du(
              w,
              A.mode,
              C
            ), w.return = A, w;
          case L:
            return w = ni(w), X(A, w, C);
        }
        if (Se(w) || q(w))
          return w = ti(
            w,
            A.mode,
            C,
            null
          ), w.return = A, w;
        if (typeof w.then == "function")
          return X(A, Wn(w), C);
        if (w.$$typeof === te)
          return X(
            A,
            $n(A, w),
            C
          );
        In(A, w);
      }
      return null;
    }
    function N(A, w, C, G) {
      var re = w !== null ? w.key : null;
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return re !== null ? null : h(A, w, "" + C, G);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case M:
            return C.key === re ? S(A, w, C, G) : null;
          case Z:
            return C.key === re ? T(A, w, C, G) : null;
          case L:
            return C = ni(C), N(A, w, C, G);
        }
        if (Se(C) || q(C))
          return re !== null ? null : H(A, w, C, G, null);
        if (typeof C.then == "function")
          return N(
            A,
            w,
            Wn(C),
            G
          );
        if (C.$$typeof === te)
          return N(
            A,
            w,
            $n(A, C),
            G
          );
        In(A, C);
      }
      return null;
    }
    function R(A, w, C, G, re) {
      if (typeof G == "string" && G !== "" || typeof G == "number" || typeof G == "bigint")
        return A = A.get(C) || null, h(w, A, "" + G, re);
      if (typeof G == "object" && G !== null) {
        switch (G.$$typeof) {
          case M:
            return A = A.get(
              G.key === null ? C : G.key
            ) || null, S(w, A, G, re);
          case Z:
            return A = A.get(
              G.key === null ? C : G.key
            ) || null, T(w, A, G, re);
          case L:
            return G = ni(G), R(
              A,
              w,
              C,
              G,
              re
            );
        }
        if (Se(G) || q(G))
          return A = A.get(C) || null, H(w, A, G, re, null);
        if (typeof G.then == "function")
          return R(
            A,
            w,
            C,
            Wn(G),
            re
          );
        if (G.$$typeof === te)
          return R(
            A,
            w,
            C,
            $n(w, G),
            re
          );
        In(w, G);
      }
      return null;
    }
    function se(A, w, C, G) {
      for (var re = null, Me = null, ne = w, xe = w = 0, De = null; ne !== null && xe < C.length; xe++) {
        ne.index > xe ? (De = ne, ne = null) : De = ne.sibling;
        var Be = N(
          A,
          ne,
          C[xe],
          G
        );
        if (Be === null) {
          ne === null && (ne = De);
          break;
        }
        e && ne && Be.alternate === null && t(A, ne), w = n(Be, w, xe), Me === null ? re = Be : Me.sibling = Be, Me = Be, ne = De;
      }
      if (xe === C.length)
        return a(A, ne), Ce && Qa(A, xe), re;
      if (ne === null) {
        for (; xe < C.length; xe++)
          ne = X(A, C[xe], G), ne !== null && (w = n(
            ne,
            w,
            xe
          ), Me === null ? re = ne : Me.sibling = ne, Me = ne);
        return Ce && Qa(A, xe), re;
      }
      for (ne = l(ne); xe < C.length; xe++)
        De = R(
          ne,
          A,
          xe,
          C[xe],
          G
        ), De !== null && (e && De.alternate !== null && ne.delete(
          De.key === null ? xe : De.key
        ), w = n(
          De,
          w,
          xe
        ), Me === null ? re = De : Me.sibling = De, Me = De);
      return e && ne.forEach(function(_l) {
        return t(A, _l);
      }), Ce && Qa(A, xe), re;
    }
    function fe(A, w, C, G) {
      if (C == null) throw Error(r(151));
      for (var re = null, Me = null, ne = w, xe = w = 0, De = null, Be = C.next(); ne !== null && !Be.done; xe++, Be = C.next()) {
        ne.index > xe ? (De = ne, ne = null) : De = ne.sibling;
        var _l = N(A, ne, Be.value, G);
        if (_l === null) {
          ne === null && (ne = De);
          break;
        }
        e && ne && _l.alternate === null && t(A, ne), w = n(_l, w, xe), Me === null ? re = _l : Me.sibling = _l, Me = _l, ne = De;
      }
      if (Be.done)
        return a(A, ne), Ce && Qa(A, xe), re;
      if (ne === null) {
        for (; !Be.done; xe++, Be = C.next())
          Be = X(A, Be.value, G), Be !== null && (w = n(Be, w, xe), Me === null ? re = Be : Me.sibling = Be, Me = Be);
        return Ce && Qa(A, xe), re;
      }
      for (ne = l(ne); !Be.done; xe++, Be = C.next())
        Be = R(ne, A, xe, Be.value, G), Be !== null && (e && Be.alternate !== null && ne.delete(Be.key === null ? xe : Be.key), w = n(Be, w, xe), Me === null ? re = Be : Me.sibling = Be, Me = Be);
      return e && ne.forEach(function(kg) {
        return t(A, kg);
      }), Ce && Qa(A, xe), re;
    }
    function Ye(A, w, C, G) {
      if (typeof C == "object" && C !== null && C.type === I && C.key === null && (C = C.props.children), typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case M:
            e: {
              for (var re = C.key; w !== null; ) {
                if (w.key === re) {
                  if (re = C.type, re === I) {
                    if (w.tag === 7) {
                      a(
                        A,
                        w.sibling
                      ), G = i(
                        w,
                        C.props.children
                      ), G.return = A, A = G;
                      break e;
                    }
                  } else if (w.elementType === re || typeof re == "object" && re !== null && re.$$typeof === L && ni(re) === w.type) {
                    a(
                      A,
                      w.sibling
                    ), G = i(w, C.props), Ls(G, C), G.return = A, A = G;
                    break e;
                  }
                  a(A, w);
                  break;
                } else t(A, w);
                w = w.sibling;
              }
              C.type === I ? (G = ti(
                C.props.children,
                A.mode,
                G,
                C.key
              ), G.return = A, A = G) : (G = Vn(
                C.type,
                C.key,
                C.props,
                null,
                A.mode,
                G
              ), Ls(G, C), G.return = A, A = G);
            }
            return o(A);
          case Z:
            e: {
              for (re = C.key; w !== null; ) {
                if (w.key === re)
                  if (w.tag === 4 && w.stateNode.containerInfo === C.containerInfo && w.stateNode.implementation === C.implementation) {
                    a(
                      A,
                      w.sibling
                    ), G = i(w, C.children || []), G.return = A, A = G;
                    break e;
                  } else {
                    a(A, w);
                    break;
                  }
                else t(A, w);
                w = w.sibling;
              }
              G = Du(C, A.mode, G), G.return = A, A = G;
            }
            return o(A);
          case L:
            return C = ni(C), Ye(
              A,
              w,
              C,
              G
            );
        }
        if (Se(C))
          return se(
            A,
            w,
            C,
            G
          );
        if (q(C)) {
          if (re = q(C), typeof re != "function") throw Error(r(150));
          return C = re.call(C), fe(
            A,
            w,
            C,
            G
          );
        }
        if (typeof C.then == "function")
          return Ye(
            A,
            w,
            Wn(C),
            G
          );
        if (C.$$typeof === te)
          return Ye(
            A,
            w,
            $n(A, C),
            G
          );
        In(A, C);
      }
      return typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint" ? (C = "" + C, w !== null && w.tag === 6 ? (a(A, w.sibling), G = i(w, C), G.return = A, A = G) : (a(A, w), G = Au(C, A.mode, G), G.return = A, A = G), o(A)) : a(A, w);
    }
    return function(A, w, C, G) {
      try {
        Rs = 0;
        var re = Ye(
          A,
          w,
          C,
          G
        );
        return Hi = null, re;
      } catch (ne) {
        if (ne === qi || ne === Jn) throw ne;
        var Me = ea(29, ne, null, A.mode);
        return Me.lanes = G, Me.return = A, Me;
      } finally {
      }
    };
  }
  var ui = Of(!0), _f = Of(!1), xl = !1;
  function Uu(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function qu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Sl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function jl(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Re & 2) !== 0) {
      var i = l.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), l.pending = t, t = Qn(e), xf(e, null, a), t;
    }
    return Gn(e, l, t, a), Qn(e);
  }
  function Os(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, Ge(e, a);
    }
  }
  function Hu(e, t) {
    var a = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var i = null, n = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var o = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          n === null ? i = n = o : n = n.next = o, a = a.next;
        } while (a !== null);
        n === null ? i = n = t : n = n.next = t;
      } else i = n = t;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: n,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var Yu = !1;
  function _s() {
    if (Yu) {
      var e = Ui;
      if (e !== null) throw e;
    }
  }
  function Us(e, t, a, l) {
    Yu = !1;
    var i = e.updateQueue;
    xl = !1;
    var n = i.firstBaseUpdate, o = i.lastBaseUpdate, h = i.shared.pending;
    if (h !== null) {
      i.shared.pending = null;
      var S = h, T = S.next;
      S.next = null, o === null ? n = T : o.next = T, o = S;
      var H = e.alternate;
      H !== null && (H = H.updateQueue, h = H.lastBaseUpdate, h !== o && (h === null ? H.firstBaseUpdate = T : h.next = T, H.lastBaseUpdate = S));
    }
    if (n !== null) {
      var X = i.baseState;
      o = 0, H = T = S = null, h = n;
      do {
        var N = h.lane & -536870913, R = N !== h.lane;
        if (R ? (Ae & N) === N : (l & N) === N) {
          N !== 0 && N === _i && (Yu = !0), H !== null && (H = H.next = {
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: null,
            next: null
          });
          e: {
            var se = e, fe = h;
            N = t;
            var Ye = a;
            switch (fe.tag) {
              case 1:
                if (se = fe.payload, typeof se == "function") {
                  X = se.call(Ye, X, N);
                  break e;
                }
                X = se;
                break e;
              case 3:
                se.flags = se.flags & -65537 | 128;
              case 0:
                if (se = fe.payload, N = typeof se == "function" ? se.call(Ye, X, N) : se, N == null) break e;
                X = x({}, X, N);
                break e;
              case 2:
                xl = !0;
            }
          }
          N = h.callback, N !== null && (e.flags |= 64, R && (e.flags |= 8192), R = i.callbacks, R === null ? i.callbacks = [N] : R.push(N));
        } else
          R = {
            lane: N,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          }, H === null ? (T = H = R, S = X) : H = H.next = R, o |= N;
        if (h = h.next, h === null) {
          if (h = i.shared.pending, h === null)
            break;
          R = h, h = R.next, R.next = null, i.lastBaseUpdate = R, i.shared.pending = null;
        }
      } while (!0);
      H === null && (S = X), i.baseState = S, i.firstBaseUpdate = T, i.lastBaseUpdate = H, n === null && (i.shared.lanes = 0), Cl |= o, e.lanes = o, e.memoizedState = X;
    }
  }
  function Uf(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function qf(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        Uf(a[e], t);
  }
  var Yi = j(null), Pn = j(0);
  function Hf(e, t) {
    e = el, ae(Pn, e), ae(Yi, t), el = e | t.baseLanes;
  }
  function Gu() {
    ae(Pn, el), ae(Yi, Yi.current);
  }
  function Qu() {
    el = Pn.current, Q(Yi), Q(Pn);
  }
  var ta = j(null), da = null;
  function wl(e) {
    var t = e.alternate;
    ae(it, it.current & 1), ae(ta, e), da === null && (t === null || Yi.current !== null || t.memoizedState !== null) && (da = e);
  }
  function Vu(e) {
    ae(it, it.current), ae(ta, e), da === null && (da = e);
  }
  function Yf(e) {
    e.tag === 22 ? (ae(it, it.current), ae(ta, e), da === null && (da = e)) : El();
  }
  function El() {
    ae(it, it.current), ae(ta, ta.current);
  }
  function aa(e) {
    Q(ta), da === e && (da = null), Q(it);
  }
  var it = j(0);
  function ec(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Fr(a) || Wr(a)))
          return t;
      } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Za = 0, be = null, qe = null, ot = null, tc = !1, Gi = !1, ri = !1, ac = 0, qs = 0, Qi = null, wp = 0;
  function Pe() {
    throw Error(r(321));
  }
  function Xu(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!Pt(e[a], t[a])) return !1;
    return !0;
  }
  function Zu(e, t, a, l, i, n) {
    return Za = n, be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, k.H = e === null || e.memoizedState === null ? Ed : cr, ri = !1, n = a(l, i), ri = !1, Gi && (n = Qf(
      t,
      a,
      l,
      i
    )), Gf(e), n;
  }
  function Gf(e) {
    k.H = Gs;
    var t = qe !== null && qe.next !== null;
    if (Za = 0, ot = qe = be = null, tc = !1, qs = 0, Qi = null, t) throw Error(r(300));
    e === null || ft || (e = e.dependencies, e !== null && Zn(e) && (ft = !0));
  }
  function Qf(e, t, a, l) {
    be = e;
    var i = 0;
    do {
      if (Gi && (Qi = null), qs = 0, Gi = !1, 25 <= i) throw Error(r(301));
      if (i += 1, ot = qe = null, e.updateQueue != null) {
        var n = e.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      k.H = Ad, n = t(a, l);
    } while (Gi);
    return n;
  }
  function Ep() {
    var e = k.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Hs(t) : t, e = e.useState()[0], (qe !== null ? qe.memoizedState : null) !== e && (be.flags |= 1024), t;
  }
  function $u() {
    var e = ac !== 0;
    return ac = 0, e;
  }
  function Ku(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function Ju(e) {
    if (tc) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      tc = !1;
    }
    Za = 0, ot = qe = be = null, Gi = !1, qs = ac = 0, Qi = null;
  }
  function Ut() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ot === null ? be.memoizedState = ot = e : ot = ot.next = e, ot;
  }
  function st() {
    if (qe === null) {
      var e = be.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = qe.next;
    var t = ot === null ? be.memoizedState : ot.next;
    if (t !== null)
      ot = t, qe = e;
    else {
      if (e === null)
        throw be.alternate === null ? Error(r(467)) : Error(r(310));
      qe = e, e = {
        memoizedState: qe.memoizedState,
        baseState: qe.baseState,
        baseQueue: qe.baseQueue,
        queue: qe.queue,
        next: null
      }, ot === null ? be.memoizedState = ot = e : ot = ot.next = e;
    }
    return ot;
  }
  function lc() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Hs(e) {
    var t = qs;
    return qs += 1, Qi === null && (Qi = []), e = kf(Qi, e, t), t = be, (ot === null ? t.memoizedState : ot.next) === null && (t = t.alternate, k.H = t === null || t.memoizedState === null ? Ed : cr), e;
  }
  function ic(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Hs(e);
      if (e.$$typeof === te) return Ct(e);
    }
    throw Error(r(438, String(e)));
  }
  function Fu(e) {
    var t = null, a = be.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var l = be.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = lc(), be.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), l = 0; l < e; l++)
        a[l] = V;
    return t.index++, a;
  }
  function $a(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function sc(e) {
    var t = st();
    return Wu(t, qe, e);
  }
  function Wu(e, t, a) {
    var l = e.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = a;
    var i = e.baseQueue, n = l.pending;
    if (n !== null) {
      if (i !== null) {
        var o = i.next;
        i.next = n.next, n.next = o;
      }
      t.baseQueue = i = n, l.pending = null;
    }
    if (n = e.baseState, i === null) e.memoizedState = n;
    else {
      t = i.next;
      var h = o = null, S = null, T = t, H = !1;
      do {
        var X = T.lane & -536870913;
        if (X !== T.lane ? (Ae & X) === X : (Za & X) === X) {
          var N = T.revertLane;
          if (N === 0)
            S !== null && (S = S.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: T.action,
              hasEagerState: T.hasEagerState,
              eagerState: T.eagerState,
              next: null
            }), X === _i && (H = !0);
          else if ((Za & N) === N) {
            T = T.next, N === _i && (H = !0);
            continue;
          } else
            X = {
              lane: 0,
              revertLane: T.revertLane,
              gesture: null,
              action: T.action,
              hasEagerState: T.hasEagerState,
              eagerState: T.eagerState,
              next: null
            }, S === null ? (h = S = X, o = n) : S = S.next = X, be.lanes |= N, Cl |= N;
          X = T.action, ri && a(n, X), n = T.hasEagerState ? T.eagerState : a(n, X);
        } else
          N = {
            lane: X,
            revertLane: T.revertLane,
            gesture: T.gesture,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          }, S === null ? (h = S = N, o = n) : S = S.next = N, be.lanes |= X, Cl |= X;
        T = T.next;
      } while (T !== null && T !== t);
      if (S === null ? o = n : S.next = h, !Pt(n, e.memoizedState) && (ft = !0, H && (a = Ui, a !== null)))
        throw a;
      e.memoizedState = n, e.baseState = o, e.baseQueue = S, l.lastRenderedState = n;
    }
    return i === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function Iu(e) {
    var t = st(), a = t.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch, i = a.pending, n = t.memoizedState;
    if (i !== null) {
      a.pending = null;
      var o = i = i.next;
      do
        n = e(n, o.action), o = o.next;
      while (o !== i);
      Pt(n, t.memoizedState) || (ft = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), a.lastRenderedState = n;
    }
    return [n, l];
  }
  function Vf(e, t, a) {
    var l = be, i = st(), n = Ce;
    if (n) {
      if (a === void 0) throw Error(r(407));
      a = a();
    } else a = t();
    var o = !Pt(
      (qe || i).memoizedState,
      a
    );
    if (o && (i.memoizedState = a, ft = !0), i = i.queue, tr($f.bind(null, l, i, e), [
      e
    ]), i.getSnapshot !== t || o || ot !== null && ot.memoizedState.tag & 1) {
      if (l.flags |= 2048, Vi(
        9,
        { destroy: void 0 },
        Zf.bind(
          null,
          l,
          i,
          a,
          t
        ),
        null
      ), Qe === null) throw Error(r(349));
      n || (Za & 127) !== 0 || Xf(l, t, a);
    }
    return a;
  }
  function Xf(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = be.updateQueue, t === null ? (t = lc(), be.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function Zf(e, t, a, l) {
    t.value = a, t.getSnapshot = l, Kf(t) && Jf(e);
  }
  function $f(e, t, a) {
    return a(function() {
      Kf(t) && Jf(e);
    });
  }
  function Kf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !Pt(e, a);
    } catch {
      return !0;
    }
  }
  function Jf(e) {
    var t = ei(e, 2);
    t !== null && Jt(t, e, 2);
  }
  function Pu(e) {
    var t = Ut();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), ri) {
        ga(!0);
        try {
          a();
        } finally {
          ga(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: $a,
      lastRenderedState: e
    }, t;
  }
  function Ff(e, t, a, l) {
    return e.baseState = a, Wu(
      e,
      qe,
      typeof l == "function" ? l : $a
    );
  }
  function Ap(e, t, a, l, i) {
    if (uc(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var n = {
        payload: i,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(o) {
          n.listeners.push(o);
        }
      };
      k.T !== null ? a(!0) : n.isTransition = !1, l(n), a = t.pending, a === null ? (n.next = t.pending = n, Wf(t, n)) : (n.next = a.next, t.pending = a.next = n);
    }
  }
  function Wf(e, t) {
    var a = t.action, l = t.payload, i = e.state;
    if (t.isTransition) {
      var n = k.T, o = {};
      k.T = o;
      try {
        var h = a(i, l), S = k.S;
        S !== null && S(o, h), If(e, t, h);
      } catch (T) {
        er(e, t, T);
      } finally {
        n !== null && o.types !== null && (n.types = o.types), k.T = n;
      }
    } else
      try {
        n = a(i, l), If(e, t, n);
      } catch (T) {
        er(e, t, T);
      }
  }
  function If(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        Pf(e, t, l);
      },
      function(l) {
        return er(e, t, l);
      }
    ) : Pf(e, t, a);
  }
  function Pf(e, t, a) {
    t.status = "fulfilled", t.value = a, ed(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, Wf(e, a)));
  }
  function er(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, ed(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function ed(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function td(e, t) {
    return t;
  }
  function ad(e, t) {
    if (Ce) {
      var a = Qe.formState;
      if (a !== null) {
        e: {
          var l = be;
          if (Ce) {
            if (Xe) {
              t: {
                for (var i = Xe, n = fa; i.nodeType !== 8; ) {
                  if (!n) {
                    i = null;
                    break t;
                  }
                  if (i = ma(
                    i.nextSibling
                  ), i === null) {
                    i = null;
                    break t;
                  }
                }
                n = i.data, i = n === "F!" || n === "F" ? i : null;
              }
              if (i) {
                Xe = ma(
                  i.nextSibling
                ), l = i.data === "F!";
                break e;
              }
            }
            vl(l);
          }
          l = !1;
        }
        l && (t = a[0]);
      }
    }
    return a = Ut(), a.memoizedState = a.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: td,
      lastRenderedState: t
    }, a.queue = l, a = Sd.bind(
      null,
      be,
      l
    ), l.dispatch = a, l = Pu(!1), n = nr.bind(
      null,
      be,
      !1,
      l.queue
    ), l = Ut(), i = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = i, a = Ap.bind(
      null,
      be,
      i,
      n,
      a
    ), i.dispatch = a, l.memoizedState = e, [t, a, !1];
  }
  function ld(e) {
    var t = st();
    return id(t, qe, e);
  }
  function id(e, t, a) {
    if (t = Wu(
      e,
      t,
      td
    )[0], e = sc($a)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = Hs(t);
      } catch (o) {
        throw o === qi ? Jn : o;
      }
    else l = t;
    t = st();
    var i = t.queue, n = i.dispatch;
    return a !== t.memoizedState && (be.flags |= 2048, Vi(
      9,
      { destroy: void 0 },
      Dp.bind(null, i, a),
      null
    )), [l, n, e];
  }
  function Dp(e, t) {
    e.action = t;
  }
  function sd(e) {
    var t = st(), a = qe;
    if (a !== null)
      return id(t, a, e);
    st(), t = t.memoizedState, a = st();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [t, l, !1];
  }
  function Vi(e, t, a, l) {
    return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = be.updateQueue, t === null && (t = lc(), be.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function nd() {
    return st().memoizedState;
  }
  function nc(e, t, a, l) {
    var i = Ut();
    be.flags |= e, i.memoizedState = Vi(
      1 | t,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function cc(e, t, a, l) {
    var i = st();
    l = l === void 0 ? null : l;
    var n = i.memoizedState.inst;
    qe !== null && l !== null && Xu(l, qe.memoizedState.deps) ? i.memoizedState = Vi(t, n, a, l) : (be.flags |= e, i.memoizedState = Vi(
      1 | t,
      n,
      a,
      l
    ));
  }
  function cd(e, t) {
    nc(8390656, 8, e, t);
  }
  function tr(e, t) {
    cc(2048, 8, e, t);
  }
  function Cp(e) {
    be.flags |= 4;
    var t = be.updateQueue;
    if (t === null)
      t = lc(), be.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function ud(e) {
    var t = st().memoizedState;
    return Cp({ ref: t, nextImpl: e }), function() {
      if ((Re & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function rd(e, t) {
    return cc(4, 2, e, t);
  }
  function od(e, t) {
    return cc(4, 4, e, t);
  }
  function fd(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function() {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function dd(e, t, a) {
    a = a != null ? a.concat([e]) : null, cc(4, 4, fd.bind(null, t, e), a);
  }
  function ar() {
  }
  function md(e, t) {
    var a = st();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && Xu(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function hd(e, t) {
    var a = st();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && Xu(t, l[1]))
      return l[0];
    if (l = e(), ri) {
      ga(!0);
      try {
        e();
      } finally {
        ga(!1);
      }
    }
    return a.memoizedState = [l, t], l;
  }
  function lr(e, t, a) {
    return a === void 0 || (Za & 1073741824) !== 0 && (Ae & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = pm(), be.lanes |= e, Cl |= e, a);
  }
  function pd(e, t, a, l) {
    return Pt(a, t) ? a : Yi.current !== null ? (e = lr(e, a, l), Pt(e, t) || (ft = !0), e) : (Za & 42) === 0 || (Za & 1073741824) !== 0 && (Ae & 261930) === 0 ? (ft = !0, e.memoizedState = a) : (e = pm(), be.lanes |= e, Cl |= e, t);
  }
  function gd(e, t, a, l, i) {
    var n = F.p;
    F.p = n !== 0 && 8 > n ? n : 8;
    var o = k.T, h = {};
    k.T = h, nr(e, !1, t, a);
    try {
      var S = i(), T = k.S;
      if (T !== null && T(h, S), S !== null && typeof S == "object" && typeof S.then == "function") {
        var H = jp(
          S,
          l
        );
        Ys(
          e,
          t,
          H,
          sa(e)
        );
      } else
        Ys(
          e,
          t,
          l,
          sa(e)
        );
    } catch (X) {
      Ys(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: X },
        sa()
      );
    } finally {
      F.p = n, o !== null && h.types !== null && (o.types = h.types), k.T = o;
    }
  }
  function Tp() {
  }
  function ir(e, t, a, l) {
    if (e.tag !== 5) throw Error(r(476));
    var i = yd(e).queue;
    gd(
      e,
      i,
      t,
      ue,
      a === null ? Tp : function() {
        return vd(e), a(l);
      }
    );
  }
  function yd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ue,
      baseState: ue,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: $a,
        lastRenderedState: ue
      },
      next: null
    };
    var a = {};
    return t.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: $a,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function vd(e) {
    var t = yd(e);
    t.next === null && (t = e.alternate.memoizedState), Ys(
      e,
      t.next.queue,
      {},
      sa()
    );
  }
  function sr() {
    return Ct(sn);
  }
  function bd() {
    return st().memoizedState;
  }
  function xd() {
    return st().memoizedState;
  }
  function Np(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = sa();
          e = Sl(a);
          var l = jl(t, e, a);
          l !== null && (Jt(l, t, a), Os(l, t, a)), t = { cache: Ru() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function zp(e, t, a) {
    var l = sa();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, uc(e) ? jd(t, a) : (a = wu(e, t, a, l), a !== null && (Jt(a, e, l), wd(a, t, l)));
  }
  function Sd(e, t, a) {
    var l = sa();
    Ys(e, t, a, l);
  }
  function Ys(e, t, a, l) {
    var i = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (uc(e)) jd(t, i);
    else {
      var n = e.alternate;
      if (e.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var o = t.lastRenderedState, h = n(o, a);
          if (i.hasEagerState = !0, i.eagerState = h, Pt(h, o))
            return Gn(e, t, i, 0), Qe === null && Yn(), !1;
        } catch {
        } finally {
        }
      if (a = wu(e, t, i, l), a !== null)
        return Jt(a, e, l), wd(a, t, l), !0;
    }
    return !1;
  }
  function nr(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: Ur(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, uc(e)) {
      if (t) throw Error(r(479));
    } else
      t = wu(
        e,
        a,
        l,
        2
      ), t !== null && Jt(t, e, 2);
  }
  function uc(e) {
    var t = e.alternate;
    return e === be || t !== null && t === be;
  }
  function jd(e, t) {
    Gi = tc = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function wd(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, Ge(e, a);
    }
  }
  var Gs = {
    readContext: Ct,
    use: ic,
    useCallback: Pe,
    useContext: Pe,
    useEffect: Pe,
    useImperativeHandle: Pe,
    useLayoutEffect: Pe,
    useInsertionEffect: Pe,
    useMemo: Pe,
    useReducer: Pe,
    useRef: Pe,
    useState: Pe,
    useDebugValue: Pe,
    useDeferredValue: Pe,
    useTransition: Pe,
    useSyncExternalStore: Pe,
    useId: Pe,
    useHostTransitionStatus: Pe,
    useFormState: Pe,
    useActionState: Pe,
    useOptimistic: Pe,
    useMemoCache: Pe,
    useCacheRefresh: Pe
  };
  Gs.useEffectEvent = Pe;
  var Ed = {
    readContext: Ct,
    use: ic,
    useCallback: function(e, t) {
      return Ut().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Ct,
    useEffect: cd,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, nc(
        4194308,
        4,
        fd.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return nc(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      nc(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = Ut();
      t = t === void 0 ? null : t;
      var l = e();
      if (ri) {
        ga(!0);
        try {
          e();
        } finally {
          ga(!1);
        }
      }
      return a.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, a) {
      var l = Ut();
      if (a !== void 0) {
        var i = a(t);
        if (ri) {
          ga(!0);
          try {
            a(t);
          } finally {
            ga(!1);
          }
        }
      } else i = t;
      return l.memoizedState = l.baseState = i, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i
      }, l.queue = e, e = e.dispatch = zp.bind(
        null,
        be,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = Ut();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Pu(e);
      var t = e.queue, a = Sd.bind(null, be, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: ar,
    useDeferredValue: function(e, t) {
      var a = Ut();
      return lr(a, e, t);
    },
    useTransition: function() {
      var e = Pu(!1);
      return e = gd.bind(
        null,
        be,
        e.queue,
        !0,
        !1
      ), Ut().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var l = be, i = Ut();
      if (Ce) {
        if (a === void 0)
          throw Error(r(407));
        a = a();
      } else {
        if (a = t(), Qe === null)
          throw Error(r(349));
        (Ae & 127) !== 0 || Xf(l, t, a);
      }
      i.memoizedState = a;
      var n = { value: a, getSnapshot: t };
      return i.queue = n, cd($f.bind(null, l, n, e), [
        e
      ]), l.flags |= 2048, Vi(
        9,
        { destroy: void 0 },
        Zf.bind(
          null,
          l,
          n,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = Ut(), t = Qe.identifierPrefix;
      if (Ce) {
        var a = Na, l = Ta;
        a = (l & ~(1 << 32 - ht(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = ac++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = wp++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: sr,
    useFormState: ad,
    useActionState: ad,
    useOptimistic: function(e) {
      var t = Ut();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = nr.bind(
        null,
        be,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: Fu,
    useCacheRefresh: function() {
      return Ut().memoizedState = Np.bind(
        null,
        be
      );
    },
    useEffectEvent: function(e) {
      var t = Ut(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((Re & 2) !== 0)
          throw Error(r(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, cr = {
    readContext: Ct,
    use: ic,
    useCallback: md,
    useContext: Ct,
    useEffect: tr,
    useImperativeHandle: dd,
    useInsertionEffect: rd,
    useLayoutEffect: od,
    useMemo: hd,
    useReducer: sc,
    useRef: nd,
    useState: function() {
      return sc($a);
    },
    useDebugValue: ar,
    useDeferredValue: function(e, t) {
      var a = st();
      return pd(
        a,
        qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = sc($a)[0], t = st().memoizedState;
      return [
        typeof e == "boolean" ? e : Hs(e),
        t
      ];
    },
    useSyncExternalStore: Vf,
    useId: bd,
    useHostTransitionStatus: sr,
    useFormState: ld,
    useActionState: ld,
    useOptimistic: function(e, t) {
      var a = st();
      return Ff(a, qe, e, t);
    },
    useMemoCache: Fu,
    useCacheRefresh: xd
  };
  cr.useEffectEvent = ud;
  var Ad = {
    readContext: Ct,
    use: ic,
    useCallback: md,
    useContext: Ct,
    useEffect: tr,
    useImperativeHandle: dd,
    useInsertionEffect: rd,
    useLayoutEffect: od,
    useMemo: hd,
    useReducer: Iu,
    useRef: nd,
    useState: function() {
      return Iu($a);
    },
    useDebugValue: ar,
    useDeferredValue: function(e, t) {
      var a = st();
      return qe === null ? lr(a, e, t) : pd(
        a,
        qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Iu($a)[0], t = st().memoizedState;
      return [
        typeof e == "boolean" ? e : Hs(e),
        t
      ];
    },
    useSyncExternalStore: Vf,
    useId: bd,
    useHostTransitionStatus: sr,
    useFormState: sd,
    useActionState: sd,
    useOptimistic: function(e, t) {
      var a = st();
      return qe !== null ? Ff(a, qe, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: Fu,
    useCacheRefresh: xd
  };
  Ad.useEffectEvent = ud;
  function ur(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : x({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var rr = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = sa(), i = Sl(l);
      i.payload = t, a != null && (i.callback = a), t = jl(e, i, l), t !== null && (Jt(t, e, l), Os(t, e, l));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = sa(), i = Sl(l);
      i.tag = 1, i.payload = t, a != null && (i.callback = a), t = jl(e, i, l), t !== null && (Jt(t, e, l), Os(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = sa(), l = Sl(a);
      l.tag = 2, t != null && (l.callback = t), t = jl(e, l, a), t !== null && (Jt(t, e, a), Os(t, e, a));
    }
  };
  function Dd(e, t, a, l, i, n, o) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, n, o) : t.prototype && t.prototype.isPureReactComponent ? !Ts(a, l) || !Ts(i, n) : !0;
  }
  function Cd(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && rr.enqueueReplaceState(t, t.state, null);
  }
  function oi(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var l in t)
        l !== "ref" && (a[l] = t[l]);
    }
    if (e = e.defaultProps) {
      a === t && (a = x({}, a));
      for (var i in e)
        a[i] === void 0 && (a[i] = e[i]);
    }
    return a;
  }
  function Td(e) {
    Hn(e);
  }
  function Nd(e) {
    console.error(e);
  }
  function zd(e) {
    Hn(e);
  }
  function rc(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Md(e, t, a) {
    try {
      var l = e.onCaughtError;
      l(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function or(e, t, a) {
    return a = Sl(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      rc(e, t);
    }, a;
  }
  function Bd(e) {
    return e = Sl(e), e.tag = 3, e;
  }
  function kd(e, t, a, l) {
    var i = a.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var n = l.value;
      e.payload = function() {
        return i(n);
      }, e.callback = function() {
        Md(t, a, l);
      };
    }
    var o = a.stateNode;
    o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
      Md(t, a, l), typeof i != "function" && (Tl === null ? Tl = /* @__PURE__ */ new Set([this]) : Tl.add(this));
      var h = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: h !== null ? h : ""
      });
    });
  }
  function Mp(e, t, a, l, i) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = a.alternate, t !== null && Oi(
        t,
        a,
        i,
        !0
      ), a = ta.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return da === null ? Sc() : a.alternate === null && et === 0 && (et = 3), a.flags &= -257, a.flags |= 65536, a.lanes = i, l === Fn ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Lr(e, l, i)), !1;
          case 22:
            return a.flags |= 65536, l === Fn ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), Lr(e, l, i)), !1;
        }
        throw Error(r(435, a.tag));
      }
      return Lr(e, l, i), Sc(), !1;
    }
    if (Ce)
      return t = ta.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = i, l !== Nu && (e = Error(r(422), { cause: l }), Ms(ua(e, a)))) : (l !== Nu && (t = Error(r(423), {
        cause: l
      }), Ms(
        ua(t, a)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, l = ua(l, a), i = or(
        e.stateNode,
        l,
        i
      ), Hu(e, i), et !== 4 && (et = 2)), !1;
    var n = Error(r(520), { cause: l });
    if (n = ua(n, a), Fs === null ? Fs = [n] : Fs.push(n), et !== 4 && (et = 2), t === null) return !0;
    l = ua(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = i & -i, a.lanes |= e, e = or(a.stateNode, l, e), Hu(a, e), !1;
        case 1:
          if (t = a.type, n = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Tl === null || !Tl.has(n))))
            return a.flags |= 65536, i &= -i, a.lanes |= i, i = Bd(i), kd(
              i,
              e,
              a,
              l
            ), Hu(a, i), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var fr = Error(r(461)), ft = !1;
  function Tt(e, t, a, l) {
    t.child = e === null ? _f(t, null, a, l) : ui(
      t,
      e.child,
      a,
      l
    );
  }
  function Rd(e, t, a, l, i) {
    a = a.render;
    var n = t.ref;
    if ("ref" in l) {
      var o = {};
      for (var h in l)
        h !== "ref" && (o[h] = l[h]);
    } else o = l;
    return ii(t), l = Zu(
      e,
      t,
      a,
      o,
      n,
      i
    ), h = $u(), e !== null && !ft ? (Ku(e, t, i), Ka(e, t, i)) : (Ce && h && Cu(t), t.flags |= 1, Tt(e, t, l, i), t.child);
  }
  function Ld(e, t, a, l, i) {
    if (e === null) {
      var n = a.type;
      return typeof n == "function" && !Eu(n) && n.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = n, Od(
        e,
        t,
        n,
        l,
        i
      )) : (e = Vn(
        a.type,
        null,
        l,
        t,
        t.mode,
        i
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (n = e.child, !br(e, i)) {
      var o = n.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Ts, a(o, l) && e.ref === t.ref)
        return Ka(e, t, i);
    }
    return t.flags |= 1, e = Ga(n, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Od(e, t, a, l, i) {
    if (e !== null) {
      var n = e.memoizedProps;
      if (Ts(n, l) && e.ref === t.ref)
        if (ft = !1, t.pendingProps = l = n, br(e, i))
          (e.flags & 131072) !== 0 && (ft = !0);
        else
          return t.lanes = e.lanes, Ka(e, t, i);
    }
    return dr(
      e,
      t,
      a,
      l,
      i
    );
  }
  function _d(e, t, a, l) {
    var i = l.children, n = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | a : a, e !== null) {
          for (l = t.child = e.child, i = 0; l !== null; )
            i = i | l.lanes | l.childLanes, l = l.sibling;
          l = i & ~n;
        } else l = 0, t.child = null;
        return Ud(
          e,
          t,
          n,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Kn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? Hf(t, n) : Gu(), Yf(t);
      else
        return l = t.lanes = 536870912, Ud(
          e,
          t,
          n !== null ? n.baseLanes | a : a,
          a,
          l
        );
    } else
      n !== null ? (Kn(t, n.cachePool), Hf(t, n), El(), t.memoizedState = null) : (e !== null && Kn(t, null), Gu(), El());
    return Tt(e, t, i, a), t.child;
  }
  function Qs(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Ud(e, t, a, l, i) {
    var n = Ou();
    return n = n === null ? null : { parent: rt._currentValue, pool: n }, t.memoizedState = {
      baseLanes: a,
      cachePool: n
    }, e !== null && Kn(t, null), Gu(), Yf(t), e !== null && Oi(e, t, l, !0), t.childLanes = i, null;
  }
  function oc(e, t) {
    return t = dc(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function qd(e, t, a) {
    return ui(t, e.child, null, a), e = oc(t, t.pendingProps), e.flags |= 2, aa(t), t.memoizedState = null, e;
  }
  function Bp(e, t, a) {
    var l = t.pendingProps, i = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Ce) {
        if (l.mode === "hidden")
          return e = oc(t, l), t.lanes = 536870912, Qs(null, e);
        if (Vu(t), (e = Xe) ? (e = Wm(
          e,
          fa
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: gl !== null ? { id: Ta, overflow: Na } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = jf(e), a.return = t, t.child = a, Dt = t, Xe = null)) : e = null, e === null) throw vl(t);
        return t.lanes = 536870912, null;
      }
      return oc(t, l);
    }
    var n = e.memoizedState;
    if (n !== null) {
      var o = n.dehydrated;
      if (Vu(t), i)
        if (t.flags & 256)
          t.flags &= -257, t = qd(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (ft || Oi(e, t, a, !1), i = (a & e.childLanes) !== 0, ft || i) {
        if (l = Qe, l !== null && (o = Tn(l, a), o !== 0 && o !== n.retryLane))
          throw n.retryLane = o, ei(e, o), Jt(l, e, o), fr;
        Sc(), t = qd(
          e,
          t,
          a
        );
      } else
        e = n.treeContext, Xe = ma(o.nextSibling), Dt = t, Ce = !0, yl = null, fa = !1, e !== null && Af(t, e), t = oc(t, l), t.flags |= 4096;
      return t;
    }
    return e = Ga(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function fc(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(r(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function dr(e, t, a, l, i) {
    return ii(t), a = Zu(
      e,
      t,
      a,
      l,
      void 0,
      i
    ), l = $u(), e !== null && !ft ? (Ku(e, t, i), Ka(e, t, i)) : (Ce && l && Cu(t), t.flags |= 1, Tt(e, t, a, i), t.child);
  }
  function Hd(e, t, a, l, i, n) {
    return ii(t), t.updateQueue = null, a = Qf(
      t,
      l,
      a,
      i
    ), Gf(e), l = $u(), e !== null && !ft ? (Ku(e, t, n), Ka(e, t, n)) : (Ce && l && Cu(t), t.flags |= 1, Tt(e, t, a, n), t.child);
  }
  function Yd(e, t, a, l, i) {
    if (ii(t), t.stateNode === null) {
      var n = Bi, o = a.contextType;
      typeof o == "object" && o !== null && (n = Ct(o)), n = new a(l, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = rr, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = l, n.state = t.memoizedState, n.refs = {}, Uu(t), o = a.contextType, n.context = typeof o == "object" && o !== null ? Ct(o) : Bi, n.state = t.memoizedState, o = a.getDerivedStateFromProps, typeof o == "function" && (ur(
        t,
        a,
        o,
        l
      ), n.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (o = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), o !== n.state && rr.enqueueReplaceState(n, n.state, null), Us(t, l, n, i), _s(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      n = t.stateNode;
      var h = t.memoizedProps, S = oi(a, h);
      n.props = S;
      var T = n.context, H = a.contextType;
      o = Bi, typeof H == "object" && H !== null && (o = Ct(H));
      var X = a.getDerivedStateFromProps;
      H = typeof X == "function" || typeof n.getSnapshotBeforeUpdate == "function", h = t.pendingProps !== h, H || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (h || T !== o) && Cd(
        t,
        n,
        l,
        o
      ), xl = !1;
      var N = t.memoizedState;
      n.state = N, Us(t, l, n, i), _s(), T = t.memoizedState, h || N !== T || xl ? (typeof X == "function" && (ur(
        t,
        a,
        X,
        l
      ), T = t.memoizedState), (S = xl || Dd(
        t,
        a,
        S,
        l,
        N,
        T,
        o
      )) ? (H || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = T), n.props = l, n.state = T, n.context = o, l = S) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      n = t.stateNode, qu(e, t), o = t.memoizedProps, H = oi(a, o), n.props = H, X = t.pendingProps, N = n.context, T = a.contextType, S = Bi, typeof T == "object" && T !== null && (S = Ct(T)), h = a.getDerivedStateFromProps, (T = typeof h == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (o !== X || N !== S) && Cd(
        t,
        n,
        l,
        S
      ), xl = !1, N = t.memoizedState, n.state = N, Us(t, l, n, i), _s();
      var R = t.memoizedState;
      o !== X || N !== R || xl || e !== null && e.dependencies !== null && Zn(e.dependencies) ? (typeof h == "function" && (ur(
        t,
        a,
        h,
        l
      ), R = t.memoizedState), (H = xl || Dd(
        t,
        a,
        H,
        l,
        N,
        R,
        S
      ) || e !== null && e.dependencies !== null && Zn(e.dependencies)) ? (T || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(l, R, S), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        l,
        R,
        S
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || o === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = R), n.props = l, n.state = R, n.context = S, l = H) : (typeof n.componentDidUpdate != "function" || o === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return n = l, fc(e, t), l = (t.flags & 128) !== 0, n || l ? (n = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, e !== null && l ? (t.child = ui(
      t,
      e.child,
      null,
      i
    ), t.child = ui(
      t,
      null,
      a,
      i
    )) : Tt(e, t, a, i), t.memoizedState = n.state, e = t.child) : e = Ka(
      e,
      t,
      i
    ), e;
  }
  function Gd(e, t, a, l) {
    return ai(), t.flags |= 256, Tt(e, t, a, l), t.child;
  }
  var mr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function hr(e) {
    return { baseLanes: e, cachePool: Mf() };
  }
  function pr(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= ia), e;
  }
  function Qd(e, t, a) {
    var l = t.pendingProps, i = !1, n = (t.flags & 128) !== 0, o;
    if ((o = n) || (o = e !== null && e.memoizedState === null ? !1 : (it.current & 2) !== 0), o && (i = !0, t.flags &= -129), o = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Ce) {
        if (i ? wl(t) : El(), (e = Xe) ? (e = Wm(
          e,
          fa
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: gl !== null ? { id: Ta, overflow: Na } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = jf(e), a.return = t, t.child = a, Dt = t, Xe = null)) : e = null, e === null) throw vl(t);
        return Wr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var h = l.children;
      return l = l.fallback, i ? (El(), i = t.mode, h = dc(
        { mode: "hidden", children: h },
        i
      ), l = ti(
        l,
        i,
        a,
        null
      ), h.return = t, l.return = t, h.sibling = l, t.child = h, l = t.child, l.memoizedState = hr(a), l.childLanes = pr(
        e,
        o,
        a
      ), t.memoizedState = mr, Qs(null, l)) : (wl(t), gr(t, h));
    }
    var S = e.memoizedState;
    if (S !== null && (h = S.dehydrated, h !== null)) {
      if (n)
        t.flags & 256 ? (wl(t), t.flags &= -257, t = yr(
          e,
          t,
          a
        )) : t.memoizedState !== null ? (El(), t.child = e.child, t.flags |= 128, t = null) : (El(), h = l.fallback, i = t.mode, l = dc(
          { mode: "visible", children: l.children },
          i
        ), h = ti(
          h,
          i,
          a,
          null
        ), h.flags |= 2, l.return = t, h.return = t, l.sibling = h, t.child = l, ui(
          t,
          e.child,
          null,
          a
        ), l = t.child, l.memoizedState = hr(a), l.childLanes = pr(
          e,
          o,
          a
        ), t.memoizedState = mr, t = Qs(null, l));
      else if (wl(t), Wr(h)) {
        if (o = h.nextSibling && h.nextSibling.dataset, o) var T = o.dgst;
        o = T, l = Error(r(419)), l.stack = "", l.digest = o, Ms({ value: l, source: null, stack: null }), t = yr(
          e,
          t,
          a
        );
      } else if (ft || Oi(e, t, a, !1), o = (a & e.childLanes) !== 0, ft || o) {
        if (o = Qe, o !== null && (l = Tn(o, a), l !== 0 && l !== S.retryLane))
          throw S.retryLane = l, ei(e, l), Jt(o, e, l), fr;
        Fr(h) || Sc(), t = yr(
          e,
          t,
          a
        );
      } else
        Fr(h) ? (t.flags |= 192, t.child = e.child, t = null) : (e = S.treeContext, Xe = ma(
          h.nextSibling
        ), Dt = t, Ce = !0, yl = null, fa = !1, e !== null && Af(t, e), t = gr(
          t,
          l.children
        ), t.flags |= 4096);
      return t;
    }
    return i ? (El(), h = l.fallback, i = t.mode, S = e.child, T = S.sibling, l = Ga(S, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = S.subtreeFlags & 65011712, T !== null ? h = Ga(
      T,
      h
    ) : (h = ti(
      h,
      i,
      a,
      null
    ), h.flags |= 2), h.return = t, l.return = t, l.sibling = h, t.child = l, Qs(null, l), l = t.child, h = e.child.memoizedState, h === null ? h = hr(a) : (i = h.cachePool, i !== null ? (S = rt._currentValue, i = i.parent !== S ? { parent: S, pool: S } : i) : i = Mf(), h = {
      baseLanes: h.baseLanes | a,
      cachePool: i
    }), l.memoizedState = h, l.childLanes = pr(
      e,
      o,
      a
    ), t.memoizedState = mr, Qs(e.child, l)) : (wl(t), a = e.child, e = a.sibling, a = Ga(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function gr(e, t) {
    return t = dc(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function dc(e, t) {
    return e = ea(22, e, null, t), e.lanes = 0, e;
  }
  function yr(e, t, a) {
    return ui(t, e.child, null, a), e = gr(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Vd(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), Bu(e.return, t, a);
  }
  function vr(e, t, a, l, i, n) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: i,
      treeForkCount: n
    } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = l, o.tail = a, o.tailMode = i, o.treeForkCount = n);
  }
  function Xd(e, t, a) {
    var l = t.pendingProps, i = l.revealOrder, n = l.tail;
    l = l.children;
    var o = it.current, h = (o & 2) !== 0;
    if (h ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, ae(it, o), Tt(e, t, l, a), l = Ce ? zs : 0, !h && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Vd(e, a, t);
        else if (e.tag === 19)
          Vd(e, a, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (i) {
      case "forwards":
        for (a = t.child, i = null; a !== null; )
          e = a.alternate, e !== null && ec(e) === null && (i = a), a = a.sibling;
        a = i, a === null ? (i = t.child, t.child = null) : (i = a.sibling, a.sibling = null), vr(
          t,
          !1,
          i,
          a,
          n,
          l
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && ec(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = a, a = i, i = e;
        }
        vr(
          t,
          !0,
          a,
          null,
          n,
          l
        );
        break;
      case "together":
        vr(
          t,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Ka(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), Cl |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (Oi(
          e,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (e = t.child, a = Ga(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = Ga(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function br(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Zn(e)));
  }
  function kp(e, t, a) {
    switch (t.tag) {
      case 3:
        ct(t, t.stateNode.containerInfo), bl(t, rt, e.memoizedState.cache), ai();
        break;
      case 27:
      case 5:
        ul(t);
        break;
      case 4:
        ct(t, t.stateNode.containerInfo);
        break;
      case 10:
        bl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Vu(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null)
          return l.dehydrated !== null ? (wl(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? Qd(e, t, a) : (wl(t), e = Ka(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        wl(t);
        break;
      case 19:
        var i = (e.flags & 128) !== 0;
        if (l = (a & t.childLanes) !== 0, l || (Oi(
          e,
          t,
          a,
          !1
        ), l = (a & t.childLanes) !== 0), i) {
          if (l)
            return Xd(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), ae(it, it.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, _d(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        bl(t, rt, e.memoizedState.cache);
    }
    return Ka(e, t, a);
  }
  function Zd(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ft = !0;
      else {
        if (!br(e, a) && (t.flags & 128) === 0)
          return ft = !1, kp(
            e,
            t,
            a
          );
        ft = (e.flags & 131072) !== 0;
      }
    else
      ft = !1, Ce && (t.flags & 1048576) !== 0 && Ef(t, zs, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = ni(t.elementType), t.type = e, typeof e == "function")
            Eu(e) ? (l = oi(e, l), t.tag = 1, t = Yd(
              null,
              t,
              e,
              l,
              a
            )) : (t.tag = 0, t = dr(
              null,
              t,
              e,
              l,
              a
            ));
          else {
            if (e != null) {
              var i = e.$$typeof;
              if (i === le) {
                t.tag = 11, t = Rd(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (i === Y) {
                t.tag = 14, t = Ld(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              }
            }
            throw t = oe(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return dr(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return l = t.type, i = oi(
          l,
          t.pendingProps
        ), Yd(
          e,
          t,
          l,
          i,
          a
        );
      case 3:
        e: {
          if (ct(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          l = t.pendingProps;
          var n = t.memoizedState;
          i = n.element, qu(e, t), Us(t, l, null, a);
          var o = t.memoizedState;
          if (l = o.cache, bl(t, rt, l), l !== n.cache && ku(
            t,
            [rt],
            a,
            !0
          ), _s(), l = o.element, n.isDehydrated)
            if (n = {
              element: l,
              isDehydrated: !1,
              cache: o.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = Gd(
                e,
                t,
                l,
                a
              );
              break e;
            } else if (l !== i) {
              i = ua(
                Error(r(424)),
                t
              ), Ms(i), t = Gd(
                e,
                t,
                l,
                a
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (Xe = ma(e.firstChild), Dt = t, Ce = !0, yl = null, fa = !0, a = _f(
                t,
                null,
                l,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if (ai(), l === i) {
              t = Ka(
                e,
                t,
                a
              );
              break e;
            }
            Tt(e, t, l, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return fc(e, t), e === null ? (a = lh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : Ce || (a = t.type, e = t.pendingProps, l = Tc(
          ye.current
        ).createElement(a), l[ut] = t, l[pt] = e, Nt(l, a, e), Ie(l), t.stateNode = l) : t.memoizedState = lh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ul(t), e === null && Ce && (l = t.stateNode = eh(
          t.type,
          t.pendingProps,
          ye.current
        ), Dt = t, fa = !0, i = Xe, Bl(t.type) ? (Ir = i, Xe = ma(l.firstChild)) : Xe = i), Tt(
          e,
          t,
          t.pendingProps.children,
          a
        ), fc(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Ce && ((i = l = Xe) && (l = rg(
          l,
          t.type,
          t.pendingProps,
          fa
        ), l !== null ? (t.stateNode = l, Dt = t, Xe = ma(l.firstChild), fa = !1, i = !0) : i = !1), i || vl(t)), ul(t), i = t.type, n = t.pendingProps, o = e !== null ? e.memoizedProps : null, l = n.children, $r(i, n) ? l = null : o !== null && $r(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = Zu(
          e,
          t,
          Ep,
          null,
          null,
          a
        ), sn._currentValue = i), fc(e, t), Tt(e, t, l, a), t.child;
      case 6:
        return e === null && Ce && ((e = a = Xe) && (a = og(
          a,
          t.pendingProps,
          fa
        ), a !== null ? (t.stateNode = a, Dt = t, Xe = null, e = !0) : e = !1), e || vl(t)), null;
      case 13:
        return Qd(e, t, a);
      case 4:
        return ct(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = ui(
          t,
          null,
          l,
          a
        ) : Tt(e, t, l, a), t.child;
      case 11:
        return Rd(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return Tt(
          e,
          t,
          t.pendingProps,
          a
        ), t.child;
      case 8:
        return Tt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return Tt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return l = t.pendingProps, bl(t, t.type, l.value), Tt(e, t, l.children, a), t.child;
      case 9:
        return i = t.type._context, l = t.pendingProps.children, ii(t), i = Ct(i), l = l(i), t.flags |= 1, Tt(e, t, l, a), t.child;
      case 14:
        return Ld(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Od(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return Xd(e, t, a);
      case 31:
        return Bp(e, t, a);
      case 22:
        return _d(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return ii(t), l = Ct(rt), e === null ? (i = Ou(), i === null && (i = Qe, n = Ru(), i.pooledCache = n, n.refCount++, n !== null && (i.pooledCacheLanes |= a), i = n), t.memoizedState = { parent: l, cache: i }, Uu(t), bl(t, rt, i)) : ((e.lanes & a) !== 0 && (qu(e, t), Us(t, null, null, a), _s()), i = e.memoizedState, n = t.memoizedState, i.parent !== l ? (i = { parent: l, cache: l }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), bl(t, rt, l)) : (l = n.cache, bl(t, rt, l), l !== i.cache && ku(
          t,
          [rt],
          a,
          !0
        ))), Tt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function Ja(e) {
    e.flags |= 4;
  }
  function xr(e, t, a, l, i) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (i & 335544128) === i)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (bm()) e.flags |= 8192;
        else
          throw ci = Fn, _u;
    } else e.flags &= -16777217;
  }
  function $d(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !uh(t))
      if (bm()) e.flags |= 8192;
      else
        throw ci = Fn, _u;
  }
  function mc(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Bt() : 536870912, e.lanes |= t, Ki |= t);
  }
  function Vs(e, t) {
    if (!Ce)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? e.tail = null : a.sibling = null;
          break;
        case "collapsed":
          a = e.tail;
          for (var l = null; a !== null; )
            a.alternate !== null && (l = a), a = a.sibling;
          l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
      }
  }
  function Ze(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, l = 0;
    if (t)
      for (var i = e.child; i !== null; )
        a |= i.lanes | i.childLanes, l |= i.subtreeFlags & 65011712, l |= i.flags & 65011712, i.return = e, i = i.sibling;
    else
      for (i = e.child; i !== null; )
        a |= i.lanes | i.childLanes, l |= i.subtreeFlags, l |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= l, e.childLanes = a, t;
  }
  function Rp(e, t, a) {
    var l = t.pendingProps;
    switch (Tu(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ze(t), null;
      case 1:
        return Ze(t), null;
      case 3:
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Xa(rt), Ne(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (Li(t) ? Ja(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, zu())), Ze(t), null;
      case 26:
        var i = t.type, n = t.memoizedState;
        return e === null ? (Ja(t), n !== null ? (Ze(t), $d(t, n)) : (Ze(t), xr(
          t,
          i,
          null,
          l,
          a
        ))) : n ? n !== e.memoizedState ? (Ja(t), Ze(t), $d(t, n)) : (Ze(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && Ja(t), Ze(t), xr(
          t,
          i,
          e,
          l,
          a
        )), null;
      case 27:
        if (_t(t), a = ye.current, i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Ja(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ze(t), null;
          }
          e = ee.current, Li(t) ? Df(t) : (e = eh(i, l, a), t.stateNode = e, Ja(t));
        }
        return Ze(t), null;
      case 5:
        if (_t(t), i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Ja(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ze(t), null;
          }
          if (n = ee.current, Li(t))
            Df(t);
          else {
            var o = Tc(
              ye.current
            );
            switch (n) {
              case 1:
                n = o.createElementNS(
                  "http://www.w3.org/2000/svg",
                  i
                );
                break;
              case 2:
                n = o.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  i
                );
                break;
              default:
                switch (i) {
                  case "svg":
                    n = o.createElementNS(
                      "http://www.w3.org/2000/svg",
                      i
                    );
                    break;
                  case "math":
                    n = o.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
                    );
                    break;
                  case "script":
                    n = o.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof l.is == "string" ? o.createElement("select", {
                      is: l.is
                    }) : o.createElement("select"), l.multiple ? n.multiple = !0 : l.size && (n.size = l.size);
                    break;
                  default:
                    n = typeof l.is == "string" ? o.createElement(i, { is: l.is }) : o.createElement(i);
                }
            }
            n[ut] = t, n[pt] = l;
            e: for (o = t.child; o !== null; ) {
              if (o.tag === 5 || o.tag === 6)
                n.appendChild(o.stateNode);
              else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                o.child.return = o, o = o.child;
                continue;
              }
              if (o === t) break e;
              for (; o.sibling === null; ) {
                if (o.return === null || o.return === t)
                  break e;
                o = o.return;
              }
              o.sibling.return = o.return, o = o.sibling;
            }
            t.stateNode = n;
            e: switch (Nt(n, i, l), i) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break e;
              case "img":
                l = !0;
                break e;
              default:
                l = !1;
            }
            l && Ja(t);
          }
        }
        return Ze(t), xr(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && Ja(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = ye.current, Li(t)) {
            if (e = t.stateNode, a = t.memoizedProps, l = null, i = Dt, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  l = i.memoizedProps;
              }
            e[ut] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || Qm(e.nodeValue, a)), e || vl(t, !0);
          } else
            e = Tc(e).createTextNode(
              l
            ), e[ut] = t, t.stateNode = e;
        }
        return Ze(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = Li(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[ut] = t;
            } else
              ai(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ze(t), e = !1;
          } else
            a = zu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (aa(t), t) : (aa(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Ze(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = Li(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(r(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(r(317));
              i[ut] = t;
            } else
              ai(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ze(t), i = !1;
          } else
            i = zu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return t.flags & 256 ? (aa(t), t) : (aa(t), null);
        }
        return aa(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, i = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (i = l.alternate.memoizedState.cachePool.pool), n = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (n = l.memoizedState.cachePool.pool), n !== i && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), mc(t, t.updateQueue), Ze(t), null);
      case 4:
        return Ne(), e === null && Gr(t.stateNode.containerInfo), Ze(t), null;
      case 10:
        return Xa(t.type), Ze(t), null;
      case 19:
        if (Q(it), l = t.memoizedState, l === null) return Ze(t), null;
        if (i = (t.flags & 128) !== 0, n = l.rendering, n === null)
          if (i) Vs(l, !1);
          else {
            if (et !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (n = ec(e), n !== null) {
                  for (t.flags |= 128, Vs(l, !1), e = n.updateQueue, t.updateQueue = e, mc(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    Sf(a, e), a = a.sibling;
                  return ae(
                    it,
                    it.current & 1 | 2
                  ), Ce && Qa(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && Et() > vc && (t.flags |= 128, i = !0, Vs(l, !1), t.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = ec(n), e !== null) {
              if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, mc(t, e), Vs(l, !0), l.tail === null && l.tailMode === "hidden" && !n.alternate && !Ce)
                return Ze(t), null;
            } else
              2 * Et() - l.renderingStartTime > vc && a !== 536870912 && (t.flags |= 128, i = !0, Vs(l, !1), t.lanes = 4194304);
          l.isBackwards ? (n.sibling = t.child, t.child = n) : (e = l.last, e !== null ? e.sibling = n : t.child = n, l.last = n);
        }
        return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Et(), e.sibling = null, a = it.current, ae(
          it,
          i ? a & 1 | 2 : a & 1
        ), Ce && Qa(t, l.treeForkCount), e) : (Ze(t), null);
      case 22:
      case 23:
        return aa(t), Qu(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Ze(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ze(t), a = t.updateQueue, a !== null && mc(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && Q(si), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Xa(rt), Ze(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(r(156, t.tag));
  }
  function Lp(e, t) {
    switch (Tu(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Xa(rt), Ne(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return _t(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (aa(t), t.alternate === null)
            throw Error(r(340));
          ai();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (aa(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          ai();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Q(it), null;
      case 4:
        return Ne(), null;
      case 10:
        return Xa(t.type), null;
      case 22:
      case 23:
        return aa(t), Qu(), e !== null && Q(si), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Xa(rt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Kd(e, t) {
    switch (Tu(t), t.tag) {
      case 3:
        Xa(rt), Ne();
        break;
      case 26:
      case 27:
      case 5:
        _t(t);
        break;
      case 4:
        Ne();
        break;
      case 31:
        t.memoizedState !== null && aa(t);
        break;
      case 13:
        aa(t);
        break;
      case 19:
        Q(it);
        break;
      case 10:
        Xa(t.type);
        break;
      case 22:
      case 23:
        aa(t), Qu(), e !== null && Q(si);
        break;
      case 24:
        Xa(rt);
    }
  }
  function Xs(e, t) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var i = l.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var n = a.create, o = a.inst;
            l = n(), o.destroy = l;
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (h) {
      Ue(t, t.return, h);
    }
  }
  function Al(e, t, a) {
    try {
      var l = t.updateQueue, i = l !== null ? l.lastEffect : null;
      if (i !== null) {
        var n = i.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            var o = l.inst, h = o.destroy;
            if (h !== void 0) {
              o.destroy = void 0, i = t;
              var S = a, T = h;
              try {
                T();
              } catch (H) {
                Ue(
                  i,
                  S,
                  H
                );
              }
            }
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (H) {
      Ue(t, t.return, H);
    }
  }
  function Jd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        qf(t, a);
      } catch (l) {
        Ue(e, e.return, l);
      }
    }
  }
  function Fd(e, t, a) {
    a.props = oi(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      Ue(e, t, l);
    }
  }
  function Zs(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var l = e.stateNode;
            break;
          case 30:
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof a == "function" ? e.refCleanup = a(l) : a.current = l;
      }
    } catch (i) {
      Ue(e, t, i);
    }
  }
  function za(e, t) {
    var a = e.ref, l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (i) {
          Ue(e, t, i);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (i) {
          Ue(e, t, i);
        }
      else a.current = null;
  }
  function Wd(e) {
    var t = e.type, a = e.memoizedProps, l = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && l.focus();
          break e;
        case "img":
          a.src ? l.src = a.src : a.srcSet && (l.srcset = a.srcSet);
      }
    } catch (i) {
      Ue(e, e.return, i);
    }
  }
  function Sr(e, t, a) {
    try {
      var l = e.stateNode;
      lg(l, e.type, a, t), l[pt] = t;
    } catch (i) {
      Ue(e, e.return, i);
    }
  }
  function Id(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Bl(e.type) || e.tag === 4;
  }
  function jr(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Id(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Bl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function wr(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Ha));
    else if (l !== 4 && (l === 27 && Bl(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
      for (wr(e, t, a), e = e.sibling; e !== null; )
        wr(e, t, a), e = e.sibling;
  }
  function hc(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (l !== 4 && (l === 27 && Bl(e.type) && (a = e.stateNode), e = e.child, e !== null))
      for (hc(e, t, a), e = e.sibling; e !== null; )
        hc(e, t, a), e = e.sibling;
  }
  function Pd(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, i = t.attributes; i.length; )
        t.removeAttributeNode(i[0]);
      Nt(t, l, a), t[ut] = e, t[pt] = a;
    } catch (n) {
      Ue(e, e.return, n);
    }
  }
  var Fa = !1, dt = !1, Er = !1, em = typeof WeakSet == "function" ? WeakSet : Set, jt = null;
  function Op(e, t) {
    if (e = e.containerInfo, Xr = Lc, e = df(e), yu(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var l = a.getSelection && a.getSelection();
          if (l && l.rangeCount !== 0) {
            a = l.anchorNode;
            var i = l.anchorOffset, n = l.focusNode;
            l = l.focusOffset;
            try {
              a.nodeType, n.nodeType;
            } catch {
              a = null;
              break e;
            }
            var o = 0, h = -1, S = -1, T = 0, H = 0, X = e, N = null;
            t: for (; ; ) {
              for (var R; X !== a || i !== 0 && X.nodeType !== 3 || (h = o + i), X !== n || l !== 0 && X.nodeType !== 3 || (S = o + l), X.nodeType === 3 && (o += X.nodeValue.length), (R = X.firstChild) !== null; )
                N = X, X = R;
              for (; ; ) {
                if (X === e) break t;
                if (N === a && ++T === i && (h = o), N === n && ++H === l && (S = o), (R = X.nextSibling) !== null) break;
                X = N, N = X.parentNode;
              }
              X = R;
            }
            a = h === -1 || S === -1 ? null : { start: h, end: S };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Zr = { focusedElem: e, selectionRange: a }, Lc = !1, jt = t; jt !== null; )
      if (t = jt, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, jt = e;
      else
        for (; jt !== null; ) {
          switch (t = jt, n = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (a = 0; a < e.length; a++)
                  i = e[a], i.ref.impl = i.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && n !== null) {
                e = void 0, a = t, i = n.memoizedProps, n = n.memoizedState, l = a.stateNode;
                try {
                  var se = oi(
                    a.type,
                    i
                  );
                  e = l.getSnapshotBeforeUpdate(
                    se,
                    n
                  ), l.__reactInternalSnapshotBeforeUpdate = e;
                } catch (fe) {
                  Ue(
                    a,
                    a.return,
                    fe
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, a = e.nodeType, a === 9)
                  Jr(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Jr(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(r(163));
          }
          if (e = t.sibling, e !== null) {
            e.return = t.return, jt = e;
            break;
          }
          jt = t.return;
        }
  }
  function tm(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Ia(e, a), l & 4 && Xs(5, a);
        break;
      case 1:
        if (Ia(e, a), l & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (o) {
              Ue(a, a.return, o);
            }
          else {
            var i = oi(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                i,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (o) {
              Ue(
                a,
                a.return,
                o
              );
            }
          }
        l & 64 && Jd(a), l & 512 && Zs(a, a.return);
        break;
      case 3:
        if (Ia(e, a), l & 64 && (e = a.updateQueue, e !== null)) {
          if (t = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            qf(e, t);
          } catch (o) {
            Ue(a, a.return, o);
          }
        }
        break;
      case 27:
        t === null && l & 4 && Pd(a);
      case 26:
      case 5:
        Ia(e, a), t === null && l & 4 && Wd(a), l & 512 && Zs(a, a.return);
        break;
      case 12:
        Ia(e, a);
        break;
      case 31:
        Ia(e, a), l & 4 && im(e, a);
        break;
      case 13:
        Ia(e, a), l & 4 && sm(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = Xp.bind(
          null,
          a
        ), fg(e, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || Fa, !l) {
          t = t !== null && t.memoizedState !== null || dt, i = Fa;
          var n = dt;
          Fa = l, (dt = t) && !n ? Pa(
            e,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : Ia(e, a), Fa = i, dt = n;
        }
        break;
      case 30:
        break;
      default:
        Ia(e, a);
    }
  }
  function am(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, am(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && We(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var $e = null, Xt = !1;
  function Wa(e, t, a) {
    for (a = a.child; a !== null; )
      lm(e, t, a), a = a.sibling;
  }
  function lm(e, t, a) {
    if (xt && typeof xt.onCommitFiberUnmount == "function")
      try {
        xt.onCommitFiberUnmount(rl, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        dt || za(a, t), Wa(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        dt || za(a, t);
        var l = $e, i = Xt;
        Bl(a.type) && ($e = a.stateNode, Xt = !1), Wa(
          e,
          t,
          a
        ), tn(a.stateNode), $e = l, Xt = i;
        break;
      case 5:
        dt || za(a, t);
      case 6:
        if (l = $e, i = Xt, $e = null, Wa(
          e,
          t,
          a
        ), $e = l, Xt = i, $e !== null)
          if (Xt)
            try {
              ($e.nodeType === 9 ? $e.body : $e.nodeName === "HTML" ? $e.ownerDocument.body : $e).removeChild(a.stateNode);
            } catch (n) {
              Ue(
                a,
                t,
                n
              );
            }
          else
            try {
              $e.removeChild(a.stateNode);
            } catch (n) {
              Ue(
                a,
                t,
                n
              );
            }
        break;
      case 18:
        $e !== null && (Xt ? (e = $e, Jm(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), as(e)) : Jm($e, a.stateNode));
        break;
      case 4:
        l = $e, i = Xt, $e = a.stateNode.containerInfo, Xt = !0, Wa(
          e,
          t,
          a
        ), $e = l, Xt = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Al(2, a, t), dt || Al(4, a, t), Wa(
          e,
          t,
          a
        );
        break;
      case 1:
        dt || (za(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && Fd(
          a,
          t,
          l
        )), Wa(
          e,
          t,
          a
        );
        break;
      case 21:
        Wa(
          e,
          t,
          a
        );
        break;
      case 22:
        dt = (l = dt) || a.memoizedState !== null, Wa(
          e,
          t,
          a
        ), dt = l;
        break;
      default:
        Wa(
          e,
          t,
          a
        );
    }
  }
  function im(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        as(e);
      } catch (a) {
        Ue(t, t.return, a);
      }
    }
  }
  function sm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        as(e);
      } catch (a) {
        Ue(t, t.return, a);
      }
  }
  function _p(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new em()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new em()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function pc(e, t) {
    var a = _p(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var i = Zp.bind(null, e, l);
        l.then(i, i);
      }
    });
  }
  function Zt(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var i = a[l], n = e, o = t, h = o;
        e: for (; h !== null; ) {
          switch (h.tag) {
            case 27:
              if (Bl(h.type)) {
                $e = h.stateNode, Xt = !1;
                break e;
              }
              break;
            case 5:
              $e = h.stateNode, Xt = !1;
              break e;
            case 3:
            case 4:
              $e = h.stateNode.containerInfo, Xt = !0;
              break e;
          }
          h = h.return;
        }
        if ($e === null) throw Error(r(160));
        lm(n, o, i), $e = null, Xt = !1, n = i.alternate, n !== null && (n.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        nm(t, e), t = t.sibling;
  }
  var ja = null;
  function nm(e, t) {
    var a = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Zt(t, e), $t(e), l & 4 && (Al(3, e, e.return), Xs(3, e), Al(5, e, e.return));
        break;
      case 1:
        Zt(t, e), $t(e), l & 512 && (dt || a === null || za(a, a.return)), l & 64 && Fa && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? l : a.concat(l))));
        break;
      case 26:
        var i = ja;
        if (Zt(t, e), $t(e), l & 512 && (dt || a === null || za(a, a.return)), l & 4) {
          var n = a !== null ? a.memoizedState : null;
          if (l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  l = e.type, a = e.memoizedProps, i = i.ownerDocument || i;
                  t: switch (l) {
                    case "title":
                      n = i.getElementsByTagName("title")[0], (!n || n[$l] || n[ut] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = i.createElement(l), i.head.insertBefore(
                        n,
                        i.querySelector("head > title")
                      )), Nt(n, l, a), n[ut] = e, Ie(n), l = n;
                      break e;
                    case "link":
                      var o = nh(
                        "link",
                        "href",
                        i
                      ).get(l + (a.href || ""));
                      if (o) {
                        for (var h = 0; h < o.length; h++)
                          if (n = o[h], n.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && n.getAttribute("rel") === (a.rel == null ? null : a.rel) && n.getAttribute("title") === (a.title == null ? null : a.title) && n.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            o.splice(h, 1);
                            break t;
                          }
                      }
                      n = i.createElement(l), Nt(n, l, a), i.head.appendChild(n);
                      break;
                    case "meta":
                      if (o = nh(
                        "meta",
                        "content",
                        i
                      ).get(l + (a.content || ""))) {
                        for (h = 0; h < o.length; h++)
                          if (n = o[h], n.getAttribute("content") === (a.content == null ? null : "" + a.content) && n.getAttribute("name") === (a.name == null ? null : a.name) && n.getAttribute("property") === (a.property == null ? null : a.property) && n.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && n.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            o.splice(h, 1);
                            break t;
                          }
                      }
                      n = i.createElement(l), Nt(n, l, a), i.head.appendChild(n);
                      break;
                    default:
                      throw Error(r(468, l));
                  }
                  n[ut] = e, Ie(n), l = n;
                }
                e.stateNode = l;
              } else
                ch(
                  i,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = sh(
                i,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : n.count--, l === null ? ch(
              i,
              e.type,
              e.stateNode
            ) : sh(
              i,
              l,
              e.memoizedProps
            )) : l === null && e.stateNode !== null && Sr(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        Zt(t, e), $t(e), l & 512 && (dt || a === null || za(a, a.return)), a !== null && l & 4 && Sr(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (Zt(t, e), $t(e), l & 512 && (dt || a === null || za(a, a.return)), e.flags & 32) {
          i = e.stateNode;
          try {
            lt(i, "");
          } catch (se) {
            Ue(e, e.return, se);
          }
        }
        l & 4 && e.stateNode != null && (i = e.memoizedProps, Sr(
          e,
          i,
          a !== null ? a.memoizedProps : i
        )), l & 1024 && (Er = !0);
        break;
      case 6:
        if (Zt(t, e), $t(e), l & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          l = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = l;
          } catch (se) {
            Ue(e, e.return, se);
          }
        }
        break;
      case 3:
        if (Mc = null, i = ja, ja = Nc(t.containerInfo), Zt(t, e), ja = i, $t(e), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            as(t.containerInfo);
          } catch (se) {
            Ue(e, e.return, se);
          }
        Er && (Er = !1, cm(e));
        break;
      case 4:
        l = ja, ja = Nc(
          e.stateNode.containerInfo
        ), Zt(t, e), $t(e), ja = l;
        break;
      case 12:
        Zt(t, e), $t(e);
        break;
      case 31:
        Zt(t, e), $t(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, pc(e, l)));
        break;
      case 13:
        Zt(t, e), $t(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (yc = Et()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, pc(e, l)));
        break;
      case 22:
        i = e.memoizedState !== null;
        var S = a !== null && a.memoizedState !== null, T = Fa, H = dt;
        if (Fa = T || i, dt = H || S, Zt(t, e), dt = H, Fa = T, $t(e), l & 8192)
          e: for (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (a === null || S || Fa || dt || fi(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                S = a = t;
                try {
                  if (n = S.stateNode, i)
                    o = n.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none";
                  else {
                    h = S.stateNode;
                    var X = S.memoizedProps.style, N = X != null && X.hasOwnProperty("display") ? X.display : null;
                    h.style.display = N == null || typeof N == "boolean" ? "" : ("" + N).trim();
                  }
                } catch (se) {
                  Ue(S, S.return, se);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                S = t;
                try {
                  S.stateNode.nodeValue = i ? "" : S.memoizedProps;
                } catch (se) {
                  Ue(S, S.return, se);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                S = t;
                try {
                  var R = S.stateNode;
                  i ? Fm(R, !0) : Fm(S.stateNode, !1);
                } catch (se) {
                  Ue(S, S.return, se);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              a === t && (a = null), t = t.return;
            }
            a === t && (a = null), t.sibling.return = t.return, t = t.sibling;
          }
        l & 4 && (l = e.updateQueue, l !== null && (a = l.retryQueue, a !== null && (l.retryQueue = null, pc(e, a))));
        break;
      case 19:
        Zt(t, e), $t(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, pc(e, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Zt(t, e), $t(e);
    }
  }
  function $t(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, l = e.return; l !== null; ) {
          if (Id(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        if (a == null) throw Error(r(160));
        switch (a.tag) {
          case 27:
            var i = a.stateNode, n = jr(e);
            hc(e, n, i);
            break;
          case 5:
            var o = a.stateNode;
            a.flags & 32 && (lt(o, ""), a.flags &= -33);
            var h = jr(e);
            hc(e, h, o);
            break;
          case 3:
          case 4:
            var S = a.stateNode.containerInfo, T = jr(e);
            wr(
              e,
              T,
              S
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (H) {
        Ue(e, e.return, H);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function cm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        cm(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function Ia(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        tm(e, t.alternate, t), t = t.sibling;
  }
  function fi(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Al(4, t, t.return), fi(t);
          break;
        case 1:
          za(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && Fd(
            t,
            t.return,
            a
          ), fi(t);
          break;
        case 27:
          tn(t.stateNode);
        case 26:
        case 5:
          za(t, t.return), fi(t);
          break;
        case 22:
          t.memoizedState === null && fi(t);
          break;
        case 30:
          fi(t);
          break;
        default:
          fi(t);
      }
      e = e.sibling;
    }
  }
  function Pa(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var l = t.alternate, i = e, n = t, o = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Pa(
            i,
            n,
            a
          ), Xs(4, n);
          break;
        case 1:
          if (Pa(
            i,
            n,
            a
          ), l = n, i = l.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (T) {
              Ue(l, l.return, T);
            }
          if (l = n, i = l.updateQueue, i !== null) {
            var h = l.stateNode;
            try {
              var S = i.shared.hiddenCallbacks;
              if (S !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < S.length; i++)
                  Uf(S[i], h);
            } catch (T) {
              Ue(l, l.return, T);
            }
          }
          a && o & 64 && Jd(n), Zs(n, n.return);
          break;
        case 27:
          Pd(n);
        case 26:
        case 5:
          Pa(
            i,
            n,
            a
          ), a && l === null && o & 4 && Wd(n), Zs(n, n.return);
          break;
        case 12:
          Pa(
            i,
            n,
            a
          );
          break;
        case 31:
          Pa(
            i,
            n,
            a
          ), a && o & 4 && im(i, n);
          break;
        case 13:
          Pa(
            i,
            n,
            a
          ), a && o & 4 && sm(i, n);
          break;
        case 22:
          n.memoizedState === null && Pa(
            i,
            n,
            a
          ), Zs(n, n.return);
          break;
        case 30:
          break;
        default:
          Pa(
            i,
            n,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Ar(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && Bs(a));
  }
  function Dr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Bs(e));
  }
  function wa(e, t, a, l) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        um(
          e,
          t,
          a,
          l
        ), t = t.sibling;
  }
  function um(e, t, a, l) {
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        wa(
          e,
          t,
          a,
          l
        ), i & 2048 && Xs(9, t);
        break;
      case 1:
        wa(
          e,
          t,
          a,
          l
        );
        break;
      case 3:
        wa(
          e,
          t,
          a,
          l
        ), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Bs(e)));
        break;
      case 12:
        if (i & 2048) {
          wa(
            e,
            t,
            a,
            l
          ), e = t.stateNode;
          try {
            var n = t.memoizedProps, o = n.id, h = n.onPostCommit;
            typeof h == "function" && h(
              o,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (S) {
            Ue(t, t.return, S);
          }
        } else
          wa(
            e,
            t,
            a,
            l
          );
        break;
      case 31:
        wa(
          e,
          t,
          a,
          l
        );
        break;
      case 13:
        wa(
          e,
          t,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        n = t.stateNode, o = t.alternate, t.memoizedState !== null ? n._visibility & 2 ? wa(
          e,
          t,
          a,
          l
        ) : $s(e, t) : n._visibility & 2 ? wa(
          e,
          t,
          a,
          l
        ) : (n._visibility |= 2, Xi(
          e,
          t,
          a,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), i & 2048 && Ar(o, t);
        break;
      case 24:
        wa(
          e,
          t,
          a,
          l
        ), i & 2048 && Dr(t.alternate, t);
        break;
      default:
        wa(
          e,
          t,
          a,
          l
        );
    }
  }
  function Xi(e, t, a, l, i) {
    for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = e, o = t, h = a, S = l, T = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Xi(
            n,
            o,
            h,
            S,
            i
          ), Xs(8, o);
          break;
        case 23:
          break;
        case 22:
          var H = o.stateNode;
          o.memoizedState !== null ? H._visibility & 2 ? Xi(
            n,
            o,
            h,
            S,
            i
          ) : $s(
            n,
            o
          ) : (H._visibility |= 2, Xi(
            n,
            o,
            h,
            S,
            i
          )), i && T & 2048 && Ar(
            o.alternate,
            o
          );
          break;
        case 24:
          Xi(
            n,
            o,
            h,
            S,
            i
          ), i && T & 2048 && Dr(o.alternate, o);
          break;
        default:
          Xi(
            n,
            o,
            h,
            S,
            i
          );
      }
      t = t.sibling;
    }
  }
  function $s(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, l = t, i = l.flags;
        switch (l.tag) {
          case 22:
            $s(a, l), i & 2048 && Ar(
              l.alternate,
              l
            );
            break;
          case 24:
            $s(a, l), i & 2048 && Dr(l.alternate, l);
            break;
          default:
            $s(a, l);
        }
        t = t.sibling;
      }
  }
  var Ks = 8192;
  function Zi(e, t, a) {
    if (e.subtreeFlags & Ks)
      for (e = e.child; e !== null; )
        rm(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function rm(e, t, a) {
    switch (e.tag) {
      case 26:
        Zi(
          e,
          t,
          a
        ), e.flags & Ks && e.memoizedState !== null && wg(
          a,
          ja,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        Zi(
          e,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var l = ja;
        ja = Nc(e.stateNode.containerInfo), Zi(
          e,
          t,
          a
        ), ja = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Ks, Ks = 16777216, Zi(
          e,
          t,
          a
        ), Ks = l) : Zi(
          e,
          t,
          a
        ));
        break;
      default:
        Zi(
          e,
          t,
          a
        );
    }
  }
  function om(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Js(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          jt = l, dm(
            l,
            e
          );
        }
      om(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        fm(e), e = e.sibling;
  }
  function fm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Js(e), e.flags & 2048 && Al(9, e, e.return);
        break;
      case 3:
        Js(e);
        break;
      case 12:
        Js(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, gc(e)) : Js(e);
        break;
      default:
        Js(e);
    }
  }
  function gc(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          jt = l, dm(
            l,
            e
          );
        }
      om(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Al(8, t, t.return), gc(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, gc(t));
          break;
        default:
          gc(t);
      }
      e = e.sibling;
    }
  }
  function dm(e, t) {
    for (; jt !== null; ) {
      var a = jt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Al(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Bs(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, jt = l;
      else
        e: for (a = e; jt !== null; ) {
          l = jt;
          var i = l.sibling, n = l.return;
          if (am(l), l === a) {
            jt = null;
            break e;
          }
          if (i !== null) {
            i.return = n, jt = i;
            break e;
          }
          jt = n;
        }
    }
  }
  var Up = {
    getCacheForType: function(e) {
      var t = Ct(rt), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return Ct(rt).controller.signal;
    }
  }, qp = typeof WeakMap == "function" ? WeakMap : Map, Re = 0, Qe = null, we = null, Ae = 0, _e = 0, la = null, Dl = !1, $i = !1, Cr = !1, el = 0, et = 0, Cl = 0, di = 0, Tr = 0, ia = 0, Ki = 0, Fs = null, Kt = null, Nr = !1, yc = 0, mm = 0, vc = 1 / 0, bc = null, Tl = null, gt = 0, Nl = null, Ji = null, tl = 0, zr = 0, Mr = null, hm = null, Ws = 0, Br = null;
  function sa() {
    return (Re & 2) !== 0 && Ae !== 0 ? Ae & -Ae : k.T !== null ? Ur() : fl();
  }
  function pm() {
    if (ia === 0)
      if ((Ae & 536870912) === 0 || Ce) {
        var e = Vl;
        Vl <<= 1, (Vl & 3932160) === 0 && (Vl = 262144), ia = e;
      } else ia = 536870912;
    return e = ta.current, e !== null && (e.flags |= 32), ia;
  }
  function Jt(e, t, a) {
    (e === Qe && (_e === 2 || _e === 9) || e.cancelPendingCommit !== null) && (Fi(e, 0), zl(
      e,
      Ae,
      ia,
      !1
    )), qa(e, a), ((Re & 2) === 0 || e !== Qe) && (e === Qe && ((Re & 2) === 0 && (di |= a), et === 4 && zl(
      e,
      Ae,
      ia,
      !1
    )), Ma(e));
  }
  function gm(e, t, a) {
    if ((Re & 6) !== 0) throw Error(r(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Mt(e, t), i = l ? Gp(e, t) : Rr(e, t, !0), n = l;
    do {
      if (i === 0) {
        $i && !l && zl(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, n && !Hp(a)) {
          i = Rr(e, t, !1), n = !1;
          continue;
        }
        if (i === 2) {
          if (n = t, e.errorRecoveryDisabledLanes & n)
            var o = 0;
          else
            o = e.pendingLanes & -536870913, o = o !== 0 ? o : o & 536870912 ? 536870912 : 0;
          if (o !== 0) {
            t = o;
            e: {
              var h = e;
              i = Fs;
              var S = h.current.memoizedState.isDehydrated;
              if (S && (Fi(h, o).flags |= 256), o = Rr(
                h,
                o,
                !1
              ), o !== 2) {
                if (Cr && !S) {
                  h.errorRecoveryDisabledLanes |= n, di |= n, i = 4;
                  break e;
                }
                n = Kt, Kt = i, n !== null && (Kt === null ? Kt = n : Kt.push.apply(
                  Kt,
                  n
                ));
              }
              i = o;
            }
            if (n = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          Fi(e, 0), zl(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, n = i, n) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              zl(
                l,
                t,
                ia,
                !Dl
              );
              break e;
            case 2:
              Kt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (i = yc + 300 - Et(), 10 < i)) {
            if (zl(
              l,
              t,
              ia,
              !Dl
            ), ji(l, 0, !0) !== 0) break e;
            tl = t, l.timeoutHandle = $m(
              ym.bind(
                null,
                l,
                a,
                Kt,
                bc,
                Nr,
                t,
                ia,
                di,
                Ki,
                Dl,
                n,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break e;
          }
          ym(
            l,
            a,
            Kt,
            bc,
            Nr,
            t,
            ia,
            di,
            Ki,
            Dl,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Ma(e);
  }
  function ym(e, t, a, l, i, n, o, h, S, T, H, X, N, R) {
    if (e.timeoutHandle = -1, X = t.subtreeFlags, X & 8192 || (X & 16785408) === 16785408) {
      X = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Ha
      }, rm(
        t,
        n,
        X
      );
      var se = (n & 62914560) === n ? yc - Et() : (n & 4194048) === n ? mm - Et() : 0;
      if (se = Eg(
        X,
        se
      ), se !== null) {
        tl = n, e.cancelPendingCommit = se(
          Am.bind(
            null,
            e,
            t,
            n,
            a,
            l,
            i,
            o,
            h,
            S,
            H,
            X,
            null,
            N,
            R
          )
        ), zl(e, n, o, !T);
        return;
      }
    }
    Am(
      e,
      t,
      n,
      a,
      l,
      i,
      o,
      h,
      S
    );
  }
  function Hp(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var i = a[l], n = i.getSnapshot;
          i = i.value;
          try {
            if (!Pt(n(), i)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null)
        a.return = t, t = a;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function zl(e, t, a, l) {
    t &= ~Tr, t &= ~di, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var i = t; 0 < i; ) {
      var n = 31 - ht(i), o = 1 << n;
      l[n] = -1, i &= ~o;
    }
    a !== 0 && Ke(e, a, t);
  }
  function xc() {
    return (Re & 6) === 0 ? (Is(0), !1) : !0;
  }
  function kr() {
    if (we !== null) {
      if (_e === 0)
        var e = we.return;
      else
        e = we, Va = li = null, Ju(e), Hi = null, Rs = 0, e = we;
      for (; e !== null; )
        Kd(e.alternate, e), e = e.return;
      we = null;
    }
  }
  function Fi(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && (e.timeoutHandle = -1, ng(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), tl = 0, kr(), Qe = e, we = a = Ga(e.current, null), Ae = t, _e = 0, la = null, Dl = !1, $i = Mt(e, t), Cr = !1, Ki = ia = Tr = di = Cl = et = 0, Kt = Fs = null, Nr = !1, (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var i = 31 - ht(l), n = 1 << i;
        t |= e[i], l &= ~n;
      }
    return el = t, Yn(), a;
  }
  function vm(e, t) {
    be = null, k.H = Gs, t === qi || t === Jn ? (t = Rf(), _e = 3) : t === _u ? (t = Rf(), _e = 4) : _e = t === fr ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, la = t, we === null && (et = 1, rc(
      e,
      ua(t, e.current)
    ));
  }
  function bm() {
    var e = ta.current;
    return e === null ? !0 : (Ae & 4194048) === Ae ? da === null : (Ae & 62914560) === Ae || (Ae & 536870912) !== 0 ? e === da : !1;
  }
  function xm() {
    var e = k.H;
    return k.H = Gs, e === null ? Gs : e;
  }
  function Sm() {
    var e = k.A;
    return k.A = Up, e;
  }
  function Sc() {
    et = 4, Dl || (Ae & 4194048) !== Ae && ta.current !== null || ($i = !0), (Cl & 134217727) === 0 && (di & 134217727) === 0 || Qe === null || zl(
      Qe,
      Ae,
      ia,
      !1
    );
  }
  function Rr(e, t, a) {
    var l = Re;
    Re |= 2;
    var i = xm(), n = Sm();
    (Qe !== e || Ae !== t) && (bc = null, Fi(e, t)), t = !1;
    var o = et;
    e: do
      try {
        if (_e !== 0 && we !== null) {
          var h = we, S = la;
          switch (_e) {
            case 8:
              kr(), o = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              ta.current === null && (t = !0);
              var T = _e;
              if (_e = 0, la = null, Wi(e, h, S, T), a && $i) {
                o = 0;
                break e;
              }
              break;
            default:
              T = _e, _e = 0, la = null, Wi(e, h, S, T);
          }
        }
        Yp(), o = et;
        break;
      } catch (H) {
        vm(e, H);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Va = li = null, Re = l, k.H = i, k.A = n, we === null && (Qe = null, Ae = 0, Yn()), o;
  }
  function Yp() {
    for (; we !== null; ) jm(we);
  }
  function Gp(e, t) {
    var a = Re;
    Re |= 2;
    var l = xm(), i = Sm();
    Qe !== e || Ae !== t ? (bc = null, vc = Et() + 500, Fi(e, t)) : $i = Mt(
      e,
      t
    );
    e: do
      try {
        if (_e !== 0 && we !== null) {
          t = we;
          var n = la;
          t: switch (_e) {
            case 1:
              _e = 0, la = null, Wi(e, t, n, 1);
              break;
            case 2:
            case 9:
              if (Bf(n)) {
                _e = 0, la = null, wm(t);
                break;
              }
              t = function() {
                _e !== 2 && _e !== 9 || Qe !== e || (_e = 7), Ma(e);
              }, n.then(t, t);
              break e;
            case 3:
              _e = 7;
              break e;
            case 4:
              _e = 5;
              break e;
            case 7:
              Bf(n) ? (_e = 0, la = null, wm(t)) : (_e = 0, la = null, Wi(e, t, n, 7));
              break;
            case 5:
              var o = null;
              switch (we.tag) {
                case 26:
                  o = we.memoizedState;
                case 5:
                case 27:
                  var h = we;
                  if (o ? uh(o) : h.stateNode.complete) {
                    _e = 0, la = null;
                    var S = h.sibling;
                    if (S !== null) we = S;
                    else {
                      var T = h.return;
                      T !== null ? (we = T, jc(T)) : we = null;
                    }
                    break t;
                  }
              }
              _e = 0, la = null, Wi(e, t, n, 5);
              break;
            case 6:
              _e = 0, la = null, Wi(e, t, n, 6);
              break;
            case 8:
              kr(), et = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        Qp();
        break;
      } catch (H) {
        vm(e, H);
      }
    while (!0);
    return Va = li = null, k.H = l, k.A = i, Re = a, we !== null ? 0 : (Qe = null, Ae = 0, Yn(), et);
  }
  function Qp() {
    for (; we !== null && !La(); )
      jm(we);
  }
  function jm(e) {
    var t = Zd(e.alternate, e, el);
    e.memoizedProps = e.pendingProps, t === null ? jc(e) : we = t;
  }
  function wm(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Hd(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ae
        );
        break;
      case 11:
        t = Hd(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ae
        );
        break;
      case 5:
        Ju(t);
      default:
        Kd(a, t), t = we = Sf(t, el), t = Zd(a, t, el);
    }
    e.memoizedProps = e.pendingProps, t === null ? jc(e) : we = t;
  }
  function Wi(e, t, a, l) {
    Va = li = null, Ju(t), Hi = null, Rs = 0;
    var i = t.return;
    try {
      if (Mp(
        e,
        i,
        t,
        a,
        Ae
      )) {
        et = 1, rc(
          e,
          ua(a, e.current)
        ), we = null;
        return;
      }
    } catch (n) {
      if (i !== null) throw we = i, n;
      et = 1, rc(
        e,
        ua(a, e.current)
      ), we = null;
      return;
    }
    t.flags & 32768 ? (Ce || l === 1 ? e = !0 : $i || (Ae & 536870912) !== 0 ? e = !1 : (Dl = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = ta.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Em(t, e)) : jc(t);
  }
  function jc(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Em(
          t,
          Dl
        );
        return;
      }
      e = t.return;
      var a = Rp(
        t.alternate,
        t,
        el
      );
      if (a !== null) {
        we = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        we = t;
        return;
      }
      we = t = e;
    } while (t !== null);
    et === 0 && (et = 5);
  }
  function Em(e, t) {
    do {
      var a = Lp(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, we = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        we = e;
        return;
      }
      we = e = a;
    } while (e !== null);
    et = 6, we = null;
  }
  function Am(e, t, a, l, i, n, o, h, S) {
    e.cancelPendingCommit = null;
    do
      wc();
    while (gt !== 0);
    if ((Re & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      if (n = t.lanes | t.childLanes, n |= ju, Cn(
        e,
        a,
        n,
        o,
        h,
        S
      ), e === Qe && (we = Qe = null, Ae = 0), Ji = t, Nl = e, tl = a, zr = n, Mr = i, hm = l, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, $p(Si, function() {
        return zm(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
        l = k.T, k.T = null, i = F.p, F.p = 2, o = Re, Re |= 4;
        try {
          Op(e, t, a);
        } finally {
          Re = o, F.p = i, k.T = l;
        }
      }
      gt = 1, Dm(), Cm(), Tm();
    }
  }
  function Dm() {
    if (gt === 1) {
      gt = 0;
      var e = Nl, t = Ji, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = k.T, k.T = null;
        var l = F.p;
        F.p = 2;
        var i = Re;
        Re |= 4;
        try {
          nm(t, e);
          var n = Zr, o = df(e.containerInfo), h = n.focusedElem, S = n.selectionRange;
          if (o !== h && h && h.ownerDocument && ff(
            h.ownerDocument.documentElement,
            h
          )) {
            if (S !== null && yu(h)) {
              var T = S.start, H = S.end;
              if (H === void 0 && (H = T), "selectionStart" in h)
                h.selectionStart = T, h.selectionEnd = Math.min(
                  H,
                  h.value.length
                );
              else {
                var X = h.ownerDocument || document, N = X && X.defaultView || window;
                if (N.getSelection) {
                  var R = N.getSelection(), se = h.textContent.length, fe = Math.min(S.start, se), Ye = S.end === void 0 ? fe : Math.min(S.end, se);
                  !R.extend && fe > Ye && (o = Ye, Ye = fe, fe = o);
                  var A = of(
                    h,
                    fe
                  ), w = of(
                    h,
                    Ye
                  );
                  if (A && w && (R.rangeCount !== 1 || R.anchorNode !== A.node || R.anchorOffset !== A.offset || R.focusNode !== w.node || R.focusOffset !== w.offset)) {
                    var C = X.createRange();
                    C.setStart(A.node, A.offset), R.removeAllRanges(), fe > Ye ? (R.addRange(C), R.extend(w.node, w.offset)) : (C.setEnd(w.node, w.offset), R.addRange(C));
                  }
                }
              }
            }
            for (X = [], R = h; R = R.parentNode; )
              R.nodeType === 1 && X.push({
                element: R,
                left: R.scrollLeft,
                top: R.scrollTop
              });
            for (typeof h.focus == "function" && h.focus(), h = 0; h < X.length; h++) {
              var G = X[h];
              G.element.scrollLeft = G.left, G.element.scrollTop = G.top;
            }
          }
          Lc = !!Xr, Zr = Xr = null;
        } finally {
          Re = i, F.p = l, k.T = a;
        }
      }
      e.current = t, gt = 2;
    }
  }
  function Cm() {
    if (gt === 2) {
      gt = 0;
      var e = Nl, t = Ji, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = k.T, k.T = null;
        var l = F.p;
        F.p = 2;
        var i = Re;
        Re |= 4;
        try {
          tm(e, t.alternate, t);
        } finally {
          Re = i, F.p = l, k.T = a;
        }
      }
      gt = 3;
    }
  }
  function Tm() {
    if (gt === 4 || gt === 3) {
      gt = 0, Oa();
      var e = Nl, t = Ji, a = tl, l = hm;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? gt = 5 : (gt = 0, Ji = Nl = null, Nm(e, e.pendingLanes));
      var i = e.pendingLanes;
      if (i === 0 && (Tl = null), Zl(a), t = t.stateNode, xt && typeof xt.onCommitFiberRoot == "function")
        try {
          xt.onCommitFiberRoot(
            rl,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        t = k.T, i = F.p, F.p = 2, k.T = null;
        try {
          for (var n = e.onRecoverableError, o = 0; o < l.length; o++) {
            var h = l[o];
            n(h.value, {
              componentStack: h.stack
            });
          }
        } finally {
          k.T = t, F.p = i;
        }
      }
      (tl & 3) !== 0 && wc(), Ma(e), i = e.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? e === Br ? Ws++ : (Ws = 0, Br = e) : Ws = 0, Is(0);
    }
  }
  function Nm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Bs(t)));
  }
  function wc() {
    return Dm(), Cm(), Tm(), zm();
  }
  function zm() {
    if (gt !== 5) return !1;
    var e = Nl, t = zr;
    zr = 0;
    var a = Zl(tl), l = k.T, i = F.p;
    try {
      F.p = 32 > a ? 32 : a, k.T = null, a = Mr, Mr = null;
      var n = Nl, o = tl;
      if (gt = 0, Ji = Nl = null, tl = 0, (Re & 6) !== 0) throw Error(r(331));
      var h = Re;
      if (Re |= 4, fm(n.current), um(
        n,
        n.current,
        o,
        a
      ), Re = h, Is(0, !1), xt && typeof xt.onPostCommitFiberRoot == "function")
        try {
          xt.onPostCommitFiberRoot(rl, n);
        } catch {
        }
      return !0;
    } finally {
      F.p = i, k.T = l, Nm(e, t);
    }
  }
  function Mm(e, t, a) {
    t = ua(a, t), t = or(e.stateNode, t, 2), e = jl(e, t, 2), e !== null && (qa(e, 2), Ma(e));
  }
  function Ue(e, t, a) {
    if (e.tag === 3)
      Mm(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Mm(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Tl === null || !Tl.has(l))) {
            e = ua(a, e), a = Bd(2), l = jl(t, a, 2), l !== null && (kd(
              a,
              l,
              t,
              e
            ), qa(l, 2), Ma(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Lr(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new qp();
      var i = /* @__PURE__ */ new Set();
      l.set(t, i);
    } else
      i = l.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), l.set(t, i));
    i.has(a) || (Cr = !0, i.add(a), e = Vp.bind(null, e, t, a), t.then(e, e));
  }
  function Vp(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, Qe === e && (Ae & a) === a && (et === 4 || et === 3 && (Ae & 62914560) === Ae && 300 > Et() - yc ? (Re & 2) === 0 && Fi(e, 0) : Tr |= a, Ki === Ae && (Ki = 0)), Ma(e);
  }
  function Bm(e, t) {
    t === 0 && (t = Bt()), e = ei(e, t), e !== null && (qa(e, t), Ma(e));
  }
  function Xp(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Bm(e, a);
  }
  function Zp(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, i = e.memoizedState;
        i !== null && (a = i.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    l !== null && l.delete(t), Bm(e, a);
  }
  function $p(e, t) {
    return bi(e, t);
  }
  var Ec = null, Ii = null, Or = !1, Ac = !1, _r = !1, Ml = 0;
  function Ma(e) {
    e !== Ii && e.next === null && (Ii === null ? Ec = Ii = e : Ii = Ii.next = e), Ac = !0, Or || (Or = !0, Jp());
  }
  function Is(e, t) {
    if (!_r && Ac) {
      _r = !0;
      do
        for (var a = !1, l = Ec; l !== null; ) {
          if (e !== 0) {
            var i = l.pendingLanes;
            if (i === 0) var n = 0;
            else {
              var o = l.suspendedLanes, h = l.pingedLanes;
              n = (1 << 31 - ht(42 | e) + 1) - 1, n &= i & ~(o & ~h), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (a = !0, Om(l, n));
          } else
            n = Ae, n = ji(
              l,
              l === Qe ? n : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (n & 3) === 0 || Mt(l, n) || (a = !0, Om(l, n));
          l = l.next;
        }
      while (a);
      _r = !1;
    }
  }
  function Kp() {
    km();
  }
  function km() {
    Ac = Or = !1;
    var e = 0;
    Ml !== 0 && sg() && (e = Ml);
    for (var t = Et(), a = null, l = Ec; l !== null; ) {
      var i = l.next, n = Rm(l, t);
      n === 0 ? (l.next = null, a === null ? Ec = i : a.next = i, i === null && (Ii = a)) : (a = l, (e !== 0 || (n & 3) !== 0) && (Ac = !0)), l = i;
    }
    gt !== 0 && gt !== 5 || Is(e), Ml !== 0 && (Ml = 0);
  }
  function Rm(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, i = e.expirationTimes, n = e.pendingLanes & -62914561; 0 < n; ) {
      var o = 31 - ht(n), h = 1 << o, S = i[o];
      S === -1 ? ((h & a) === 0 || (h & l) !== 0) && (i[o] = Xl(h, t)) : S <= t && (e.expiredLanes |= h), n &= ~h;
    }
    if (t = Qe, a = Ae, a = ji(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, a === 0 || e === t && (_e === 2 || _e === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && hs(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || Mt(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (l !== null && hs(l), Zl(a)) {
        case 2:
        case 8:
          a = xi;
          break;
        case 32:
          a = Si;
          break;
        case 268435456:
          a = gs;
          break;
        default:
          a = Si;
      }
      return l = Lm.bind(null, e), a = bi(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && hs(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Lm(e, t) {
    if (gt !== 0 && gt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (wc() && e.callbackNode !== a)
      return null;
    var l = Ae;
    return l = ji(
      e,
      e === Qe ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (gm(e, l, t), Rm(e, Et()), e.callbackNode != null && e.callbackNode === a ? Lm.bind(null, e) : null);
  }
  function Om(e, t) {
    if (wc()) return null;
    gm(e, t, !0);
  }
  function Jp() {
    cg(function() {
      (Re & 6) !== 0 ? bi(
        ps,
        Kp
      ) : km();
    });
  }
  function Ur() {
    if (Ml === 0) {
      var e = _i;
      e === 0 && (e = St, St <<= 1, (St & 261888) === 0 && (St = 256)), Ml = e;
    }
    return Ml;
  }
  function _m(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : kn("" + e);
  }
  function Um(e, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
  }
  function Fp(e, t, a, l, i) {
    if (t === "submit" && a && a.stateNode === i) {
      var n = _m(
        (i[pt] || null).action
      ), o = l.submitter;
      o && (t = (t = o[pt] || null) ? _m(t.formAction) : o.getAttribute("formAction"), t !== null && (n = t, o = null));
      var h = new _n(
        "action",
        "action",
        null,
        l,
        i
      );
      e.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (Ml !== 0) {
                  var S = o ? Um(i, o) : new FormData(i);
                  ir(
                    a,
                    {
                      pending: !0,
                      data: S,
                      method: i.method,
                      action: n
                    },
                    null,
                    S
                  );
                }
              } else
                typeof n == "function" && (h.preventDefault(), S = o ? Um(i, o) : new FormData(i), ir(
                  a,
                  {
                    pending: !0,
                    data: S,
                    method: i.method,
                    action: n
                  },
                  n,
                  S
                ));
            },
            currentTarget: i
          }
        ]
      });
    }
  }
  for (var qr = 0; qr < Su.length; qr++) {
    var Hr = Su[qr], Wp = Hr.toLowerCase(), Ip = Hr[0].toUpperCase() + Hr.slice(1);
    Sa(
      Wp,
      "on" + Ip
    );
  }
  Sa(pf, "onAnimationEnd"), Sa(gf, "onAnimationIteration"), Sa(yf, "onAnimationStart"), Sa("dblclick", "onDoubleClick"), Sa("focusin", "onFocus"), Sa("focusout", "onBlur"), Sa(hp, "onTransitionRun"), Sa(pp, "onTransitionStart"), Sa(gp, "onTransitionCancel"), Sa(vf, "onTransitionEnd"), ba("onMouseEnter", ["mouseout", "mouseover"]), ba("onMouseLeave", ["mouseout", "mouseover"]), ba("onPointerEnter", ["pointerout", "pointerover"]), ba("onPointerLeave", ["pointerout", "pointerover"]), va(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), va(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), va("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), va(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), va(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), va(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Ps = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Pp = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ps)
  );
  function qm(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], i = l.event;
      l = l.listeners;
      e: {
        var n = void 0;
        if (t)
          for (var o = l.length - 1; 0 <= o; o--) {
            var h = l[o], S = h.instance, T = h.currentTarget;
            if (h = h.listener, S !== n && i.isPropagationStopped())
              break e;
            n = h, i.currentTarget = T;
            try {
              n(i);
            } catch (H) {
              Hn(H);
            }
            i.currentTarget = null, n = S;
          }
        else
          for (o = 0; o < l.length; o++) {
            if (h = l[o], S = h.instance, T = h.currentTarget, h = h.listener, S !== n && i.isPropagationStopped())
              break e;
            n = h, i.currentTarget = T;
            try {
              n(i);
            } catch (H) {
              Hn(H);
            }
            i.currentTarget = null, n = S;
          }
      }
    }
  }
  function Ee(e, t) {
    var a = t[vs];
    a === void 0 && (a = t[vs] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || (Hm(t, e, 2, !1), a.add(l));
  }
  function Yr(e, t, a) {
    var l = 0;
    t && (l |= 4), Hm(
      a,
      e,
      l,
      t
    );
  }
  var Dc = "_reactListening" + Math.random().toString(36).slice(2);
  function Gr(e) {
    if (!e[Dc]) {
      e[Dc] = !0, zn.forEach(function(a) {
        a !== "selectionchange" && (Pp.has(a) || Yr(a, !1, e), Yr(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Dc] || (t[Dc] = !0, Yr("selectionchange", !1, t));
    }
  }
  function Hm(e, t, a, l) {
    switch (ph(t)) {
      case 2:
        var i = Cg;
        break;
      case 8:
        i = Tg;
        break;
      default:
        i = lo;
    }
    a = i.bind(
      null,
      t,
      a,
      e
    ), i = void 0, !uu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), l ? i !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: i
    }) : e.addEventListener(t, a, !0) : i !== void 0 ? e.addEventListener(t, a, {
      passive: i
    }) : e.addEventListener(t, a, !1);
  }
  function Qr(e, t, a, l, i) {
    var n = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var o = l.tag;
        if (o === 3 || o === 4) {
          var h = l.stateNode.containerInfo;
          if (h === i) break;
          if (o === 4)
            for (o = l.return; o !== null; ) {
              var S = o.tag;
              if ((S === 3 || S === 4) && o.stateNode.containerInfo === i)
                return;
              o = o.return;
            }
          for (; h !== null; ) {
            if (o = Ca(h), o === null) return;
            if (S = o.tag, S === 5 || S === 6 || S === 26 || S === 27) {
              l = n = o;
              continue e;
            }
            h = h.parentNode;
          }
        }
        l = l.return;
      }
    Vo(function() {
      var T = n, H = nu(a), X = [];
      e: {
        var N = bf.get(e);
        if (N !== void 0) {
          var R = _n, se = e;
          switch (e) {
            case "keypress":
              if (Ln(a) === 0) break e;
            case "keydown":
            case "keyup":
              R = Z0;
              break;
            case "focusin":
              se = "focus", R = du;
              break;
            case "focusout":
              se = "blur", R = du;
              break;
            case "beforeblur":
            case "afterblur":
              R = du;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              R = $o;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              R = R0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              R = J0;
              break;
            case pf:
            case gf:
            case yf:
              R = _0;
              break;
            case vf:
              R = W0;
              break;
            case "scroll":
            case "scrollend":
              R = B0;
              break;
            case "wheel":
              R = P0;
              break;
            case "copy":
            case "cut":
            case "paste":
              R = q0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              R = Jo;
              break;
            case "toggle":
            case "beforetoggle":
              R = tp;
          }
          var fe = (t & 4) !== 0, Ye = !fe && (e === "scroll" || e === "scrollend"), A = fe ? N !== null ? N + "Capture" : null : N;
          fe = [];
          for (var w = T, C; w !== null; ) {
            var G = w;
            if (C = G.stateNode, G = G.tag, G !== 5 && G !== 26 && G !== 27 || C === null || A === null || (G = Ss(w, A), G != null && fe.push(
              en(w, G, C)
            )), Ye) break;
            w = w.return;
          }
          0 < fe.length && (N = new R(
            N,
            se,
            null,
            a,
            H
          ), X.push({ event: N, listeners: fe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", R = e === "mouseout" || e === "pointerout", N && a !== su && (se = a.relatedTarget || a.fromElement) && (Ca(se) || se[Gt]))
            break e;
          if ((R || N) && (N = H.window === H ? H : (N = H.ownerDocument) ? N.defaultView || N.parentWindow : window, R ? (se = a.relatedTarget || a.toElement, R = T, se = se ? Ca(se) : null, se !== null && (Ye = m(se), fe = se.tag, se !== Ye || fe !== 5 && fe !== 27 && fe !== 6) && (se = null)) : (R = null, se = T), R !== se)) {
            if (fe = $o, G = "onMouseLeave", A = "onMouseEnter", w = "mouse", (e === "pointerout" || e === "pointerover") && (fe = Jo, G = "onPointerLeave", A = "onPointerEnter", w = "pointer"), Ye = R == null ? N : Kl(R), C = se == null ? N : Kl(se), N = new fe(
              G,
              w + "leave",
              R,
              a,
              H
            ), N.target = Ye, N.relatedTarget = C, G = null, Ca(H) === T && (fe = new fe(
              A,
              w + "enter",
              se,
              a,
              H
            ), fe.target = C, fe.relatedTarget = Ye, G = fe), Ye = G, R && se)
              t: {
                for (fe = eg, A = R, w = se, C = 0, G = A; G; G = fe(G))
                  C++;
                G = 0;
                for (var re = w; re; re = fe(re))
                  G++;
                for (; 0 < C - G; )
                  A = fe(A), C--;
                for (; 0 < G - C; )
                  w = fe(w), G--;
                for (; C--; ) {
                  if (A === w || w !== null && A === w.alternate) {
                    fe = A;
                    break t;
                  }
                  A = fe(A), w = fe(w);
                }
                fe = null;
              }
            else fe = null;
            R !== null && Ym(
              X,
              N,
              R,
              fe,
              !1
            ), se !== null && Ye !== null && Ym(
              X,
              Ye,
              se,
              fe,
              !0
            );
          }
        }
        e: {
          if (N = T ? Kl(T) : window, R = N.nodeName && N.nodeName.toLowerCase(), R === "select" || R === "input" && N.type === "file")
            var Me = lf;
          else if (tf(N))
            if (sf)
              Me = fp;
            else {
              Me = rp;
              var ne = up;
            }
          else
            R = N.nodeName, !R || R.toLowerCase() !== "input" || N.type !== "checkbox" && N.type !== "radio" ? T && iu(T.elementType) && (Me = lf) : Me = op;
          if (Me && (Me = Me(e, T))) {
            af(
              X,
              Me,
              a,
              H
            );
            break e;
          }
          ne && ne(e, N, T), e === "focusout" && T && N.type === "number" && T.memoizedProps.value != null && he(N, "number", N.value);
        }
        switch (ne = T ? Kl(T) : window, e) {
          case "focusin":
            (tf(ne) || ne.contentEditable === "true") && (Ni = ne, vu = T, Ns = null);
            break;
          case "focusout":
            Ns = vu = Ni = null;
            break;
          case "mousedown":
            bu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            bu = !1, mf(X, a, H);
            break;
          case "selectionchange":
            if (mp) break;
          case "keydown":
          case "keyup":
            mf(X, a, H);
        }
        var xe;
        if (hu)
          e: {
            switch (e) {
              case "compositionstart":
                var De = "onCompositionStart";
                break e;
              case "compositionend":
                De = "onCompositionEnd";
                break e;
              case "compositionupdate":
                De = "onCompositionUpdate";
                break e;
            }
            De = void 0;
          }
        else
          Ti ? Po(e, a) && (De = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (De = "onCompositionStart");
        De && (Fo && a.locale !== "ko" && (Ti || De !== "onCompositionStart" ? De === "onCompositionEnd" && Ti && (xe = Xo()) : (pl = H, ru = "value" in pl ? pl.value : pl.textContent, Ti = !0)), ne = Cc(T, De), 0 < ne.length && (De = new Ko(
          De,
          e,
          null,
          a,
          H
        ), X.push({ event: De, listeners: ne }), xe ? De.data = xe : (xe = ef(a), xe !== null && (De.data = xe)))), (xe = lp ? ip(e, a) : sp(e, a)) && (De = Cc(T, "onBeforeInput"), 0 < De.length && (ne = new Ko(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          H
        ), X.push({
          event: ne,
          listeners: De
        }), ne.data = xe)), Fp(
          X,
          e,
          T,
          a,
          H
        );
      }
      qm(X, t);
    });
  }
  function en(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function Cc(e, t) {
    for (var a = t + "Capture", l = []; e !== null; ) {
      var i = e, n = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || n === null || (i = Ss(e, a), i != null && l.unshift(
        en(e, i, n)
      ), i = Ss(e, t), i != null && l.push(
        en(e, i, n)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function eg(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Ym(e, t, a, l, i) {
    for (var n = t._reactName, o = []; a !== null && a !== l; ) {
      var h = a, S = h.alternate, T = h.stateNode;
      if (h = h.tag, S !== null && S === l) break;
      h !== 5 && h !== 26 && h !== 27 || T === null || (S = T, i ? (T = Ss(a, n), T != null && o.unshift(
        en(a, T, S)
      )) : i || (T = Ss(a, n), T != null && o.push(
        en(a, T, S)
      ))), a = a.return;
    }
    o.length !== 0 && e.push({ event: t, listeners: o });
  }
  var tg = /\r\n?/g, ag = /\u0000|\uFFFD/g;
  function Gm(e) {
    return (typeof e == "string" ? e : "" + e).replace(tg, `
`).replace(ag, "");
  }
  function Qm(e, t) {
    return t = Gm(t), Gm(e) === t;
  }
  function He(e, t, a, l, i, n) {
    switch (a) {
      case "children":
        typeof l == "string" ? t === "body" || t === "textarea" && l === "" || lt(e, l) : (typeof l == "number" || typeof l == "bigint") && t !== "body" && lt(e, "" + l);
        break;
      case "className":
        Fl(e, "class", l);
        break;
      case "tabIndex":
        Fl(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Fl(e, a, l);
        break;
      case "style":
        Go(e, l, n);
        break;
      case "data":
        if (t !== "object") {
          Fl(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = kn("" + l), e.setAttribute(a, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (a === "formAction" ? (t !== "input" && He(e, t, "name", i.name, i, null), He(
            e,
            t,
            "formEncType",
            i.formEncType,
            i,
            null
          ), He(
            e,
            t,
            "formMethod",
            i.formMethod,
            i,
            null
          ), He(
            e,
            t,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (He(e, t, "encType", i.encType, i, null), He(e, t, "method", i.method, i, null), He(e, t, "target", i.target, i, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = kn("" + l), e.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (e.onclick = Ha);
        break;
      case "onScroll":
        l != null && Ee("scroll", e);
        break;
      case "onScrollEnd":
        l != null && Ee("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(r(61));
          if (a = l.__html, a != null) {
            if (i.children != null) throw Error(r(60));
            e.innerHTML = a;
          }
        }
        break;
      case "multiple":
        e.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        e.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        a = kn("" + l), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, "" + l) : e.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        l === !0 ? e.setAttribute(a, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, l) : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(a, l) : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(a) : e.setAttribute(a, l);
        break;
      case "popover":
        Ee("beforetoggle", e), Ee("toggle", e), Ai(e, "popover", l);
        break;
      case "xlinkActuate":
        xa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        xa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        xa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        xa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        xa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        xa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        xa(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        xa(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        xa(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        Ai(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = z0.get(a) || a, Ai(e, a, l));
    }
  }
  function Vr(e, t, a, l, i, n) {
    switch (a) {
      case "style":
        Go(e, l, n);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(r(61));
          if (a = l.__html, a != null) {
            if (i.children != null) throw Error(r(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof l == "string" ? lt(e, l) : (typeof l == "number" || typeof l == "bigint") && lt(e, "" + l);
        break;
      case "onScroll":
        l != null && Ee("scroll", e);
        break;
      case "onScrollEnd":
        l != null && Ee("scrollend", e);
        break;
      case "onClick":
        l != null && (e.onclick = Ha);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Jl.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (i = a.endsWith("Capture"), t = a.slice(2, i ? a.length - 7 : void 0), n = e[pt] || null, n = n != null ? n[a] : null, typeof n == "function" && e.removeEventListener(t, n, i), typeof l == "function")) {
              typeof n != "function" && n !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, l, i);
              break e;
            }
            a in e ? e[a] = l : l === !0 ? e.setAttribute(a, "") : Ai(e, a, l);
          }
    }
  }
  function Nt(e, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Ee("error", e), Ee("load", e);
        var l = !1, i = !1, n;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var o = a[n];
            if (o != null)
              switch (n) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  He(e, t, n, o, a, null);
              }
          }
        i && He(e, t, "srcSet", a.srcSet, a, null), l && He(e, t, "src", a.src, a, null);
        return;
      case "input":
        Ee("invalid", e);
        var h = n = o = i = null, S = null, T = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var H = a[l];
            if (H != null)
              switch (l) {
                case "name":
                  i = H;
                  break;
                case "type":
                  o = H;
                  break;
                case "checked":
                  S = H;
                  break;
                case "defaultChecked":
                  T = H;
                  break;
                case "value":
                  n = H;
                  break;
                case "defaultValue":
                  h = H;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (H != null)
                    throw Error(r(137, t));
                  break;
                default:
                  He(e, t, l, H, a, null);
              }
          }
        ve(
          e,
          n,
          h,
          S,
          T,
          o,
          i,
          !1
        );
        return;
      case "select":
        Ee("invalid", e), l = o = n = null;
        for (i in a)
          if (a.hasOwnProperty(i) && (h = a[i], h != null))
            switch (i) {
              case "value":
                n = h;
                break;
              case "defaultValue":
                o = h;
                break;
              case "multiple":
                l = h;
              default:
                He(e, t, i, h, a, null);
            }
        t = n, a = o, e.multiple = !!l, t != null ? ce(e, !!l, t, !1) : a != null && ce(e, !!l, a, !0);
        return;
      case "textarea":
        Ee("invalid", e), n = i = l = null;
        for (o in a)
          if (a.hasOwnProperty(o) && (h = a[o], h != null))
            switch (o) {
              case "value":
                l = h;
                break;
              case "defaultValue":
                i = h;
                break;
              case "children":
                n = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(r(91));
                break;
              default:
                He(e, t, o, h, a, null);
            }
        at(e, l, i, n);
        return;
      case "option":
        for (S in a)
          if (a.hasOwnProperty(S) && (l = a[S], l != null))
            switch (S) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                He(e, t, S, l, a, null);
            }
        return;
      case "dialog":
        Ee("beforetoggle", e), Ee("toggle", e), Ee("cancel", e), Ee("close", e);
        break;
      case "iframe":
      case "object":
        Ee("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Ps.length; l++)
          Ee(Ps[l], e);
        break;
      case "image":
        Ee("error", e), Ee("load", e);
        break;
      case "details":
        Ee("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ee("error", e), Ee("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (T in a)
          if (a.hasOwnProperty(T) && (l = a[T], l != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                He(e, t, T, l, a, null);
            }
        return;
      default:
        if (iu(t)) {
          for (H in a)
            a.hasOwnProperty(H) && (l = a[H], l !== void 0 && Vr(
              e,
              t,
              H,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (h in a)
      a.hasOwnProperty(h) && (l = a[h], l != null && He(e, t, h, l, a, null));
  }
  function lg(e, t, a, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var i = null, n = null, o = null, h = null, S = null, T = null, H = null;
        for (R in a) {
          var X = a[R];
          if (a.hasOwnProperty(R) && X != null)
            switch (R) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                S = X;
              default:
                l.hasOwnProperty(R) || He(e, t, R, null, l, X);
            }
        }
        for (var N in l) {
          var R = l[N];
          if (X = a[N], l.hasOwnProperty(N) && (R != null || X != null))
            switch (N) {
              case "type":
                n = R;
                break;
              case "name":
                i = R;
                break;
              case "checked":
                T = R;
                break;
              case "defaultChecked":
                H = R;
                break;
              case "value":
                o = R;
                break;
              case "defaultValue":
                h = R;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (R != null)
                  throw Error(r(137, t));
                break;
              default:
                R !== X && He(
                  e,
                  t,
                  N,
                  R,
                  l,
                  X
                );
            }
        }
        ie(
          e,
          o,
          h,
          S,
          T,
          H,
          n,
          i
        );
        return;
      case "select":
        R = o = h = N = null;
        for (n in a)
          if (S = a[n], a.hasOwnProperty(n) && S != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                R = S;
              default:
                l.hasOwnProperty(n) || He(
                  e,
                  t,
                  n,
                  null,
                  l,
                  S
                );
            }
        for (i in l)
          if (n = l[i], S = a[i], l.hasOwnProperty(i) && (n != null || S != null))
            switch (i) {
              case "value":
                N = n;
                break;
              case "defaultValue":
                h = n;
                break;
              case "multiple":
                o = n;
              default:
                n !== S && He(
                  e,
                  t,
                  i,
                  n,
                  l,
                  S
                );
            }
        t = h, a = o, l = R, N != null ? ce(e, !!a, N, !1) : !!l != !!a && (t != null ? ce(e, !!a, t, !0) : ce(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        R = N = null;
        for (h in a)
          if (i = a[h], a.hasOwnProperty(h) && i != null && !l.hasOwnProperty(h))
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                He(e, t, h, null, l, i);
            }
        for (o in l)
          if (i = l[o], n = a[o], l.hasOwnProperty(o) && (i != null || n != null))
            switch (o) {
              case "value":
                N = i;
                break;
              case "defaultValue":
                R = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(r(91));
                break;
              default:
                i !== n && He(e, t, o, i, l, n);
            }
        Ve(e, N, R);
        return;
      case "option":
        for (var se in a)
          if (N = a[se], a.hasOwnProperty(se) && N != null && !l.hasOwnProperty(se))
            switch (se) {
              case "selected":
                e.selected = !1;
                break;
              default:
                He(
                  e,
                  t,
                  se,
                  null,
                  l,
                  N
                );
            }
        for (S in l)
          if (N = l[S], R = a[S], l.hasOwnProperty(S) && N !== R && (N != null || R != null))
            switch (S) {
              case "selected":
                e.selected = N && typeof N != "function" && typeof N != "symbol";
                break;
              default:
                He(
                  e,
                  t,
                  S,
                  N,
                  l,
                  R
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var fe in a)
          N = a[fe], a.hasOwnProperty(fe) && N != null && !l.hasOwnProperty(fe) && He(e, t, fe, null, l, N);
        for (T in l)
          if (N = l[T], R = a[T], l.hasOwnProperty(T) && N !== R && (N != null || R != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(r(137, t));
                break;
              default:
                He(
                  e,
                  t,
                  T,
                  N,
                  l,
                  R
                );
            }
        return;
      default:
        if (iu(t)) {
          for (var Ye in a)
            N = a[Ye], a.hasOwnProperty(Ye) && N !== void 0 && !l.hasOwnProperty(Ye) && Vr(
              e,
              t,
              Ye,
              void 0,
              l,
              N
            );
          for (H in l)
            N = l[H], R = a[H], !l.hasOwnProperty(H) || N === R || N === void 0 && R === void 0 || Vr(
              e,
              t,
              H,
              N,
              l,
              R
            );
          return;
        }
    }
    for (var A in a)
      N = a[A], a.hasOwnProperty(A) && N != null && !l.hasOwnProperty(A) && He(e, t, A, null, l, N);
    for (X in l)
      N = l[X], R = a[X], !l.hasOwnProperty(X) || N === R || N == null && R == null || He(e, t, X, N, l, R);
  }
  function Vm(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function ig() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var i = a[l], n = i.transferSize, o = i.initiatorType, h = i.duration;
        if (n && h && Vm(o)) {
          for (o = 0, h = i.responseEnd, l += 1; l < a.length; l++) {
            var S = a[l], T = S.startTime;
            if (T > h) break;
            var H = S.transferSize, X = S.initiatorType;
            H && Vm(X) && (S = S.responseEnd, o += H * (S < h ? 1 : (h - T) / (S - T)));
          }
          if (--l, t += 8 * (n + o) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Xr = null, Zr = null;
  function Tc(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Xm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Zm(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function $r(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Kr = null;
  function sg() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Kr ? !1 : (Kr = e, !0) : (Kr = null, !1);
  }
  var $m = typeof setTimeout == "function" ? setTimeout : void 0, ng = typeof clearTimeout == "function" ? clearTimeout : void 0, Km = typeof Promise == "function" ? Promise : void 0, cg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Km < "u" ? function(e) {
    return Km.resolve(null).then(e).catch(ug);
  } : $m;
  function ug(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Bl(e) {
    return e === "head";
  }
  function Jm(e, t) {
    var a = t, l = 0;
    do {
      var i = a.nextSibling;
      if (e.removeChild(a), i && i.nodeType === 8)
        if (a = i.data, a === "/$" || a === "/&") {
          if (l === 0) {
            e.removeChild(i), as(t);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          tn(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, tn(a);
          for (var n = a.firstChild; n; ) {
            var o = n.nextSibling, h = n.nodeName;
            n[$l] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && n.rel.toLowerCase() === "stylesheet" || a.removeChild(n), n = o;
          }
        } else
          a === "body" && tn(e.ownerDocument.body);
      a = i;
    } while (a);
    as(t);
  }
  function Fm(e, t) {
    var a = e;
    e = 0;
    do {
      var l = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), l && l.nodeType === 8)
        if (a = l.data, a === "/$") {
          if (e === 0) break;
          e--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
      a = l;
    } while (a);
  }
  function Jr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Jr(a), We(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function rg(e, t, a, l) {
    for (; e.nodeType === 1; ) {
      var i = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[$l])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (n = e.getAttribute("rel"), n === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (n !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (n = e.getAttribute("src"), (n !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && n && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var n = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && e.getAttribute("name") === n)
          return e;
      } else return e;
      if (e = ma(e.nextSibling), e === null) break;
    }
    return null;
  }
  function og(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = ma(e.nextSibling), e === null)) return null;
    return e;
  }
  function Wm(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ma(e.nextSibling), e === null)) return null;
    return e;
  }
  function Fr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Wr(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function fg(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var l = function() {
        t(), a.removeEventListener("DOMContentLoaded", l);
      };
      a.addEventListener("DOMContentLoaded", l), e._reactRetry = l;
    }
  }
  function ma(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Ir = null;
  function Im(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return ma(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Pm(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else a !== "/$" && a !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function eh(e, t, a) {
    switch (t = Tc(a), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(r(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(r(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(r(454));
        return e;
      default:
        throw Error(r(451));
    }
  }
  function tn(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    We(e);
  }
  var ha = /* @__PURE__ */ new Map(), th = /* @__PURE__ */ new Set();
  function Nc(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var al = F.d;
  F.d = {
    f: dg,
    r: mg,
    D: hg,
    C: pg,
    L: gg,
    m: yg,
    X: bg,
    S: vg,
    M: xg
  };
  function dg() {
    var e = al.f(), t = xc();
    return e || t;
  }
  function mg(e) {
    var t = dl(e);
    t !== null && t.tag === 5 && t.type === "form" ? vd(t) : al.r(e);
  }
  var Pi = typeof document > "u" ? null : document;
  function ah(e, t, a) {
    var l = Pi;
    if (l && typeof t == "string" && t) {
      var i = K(t);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof a == "string" && (i += '[crossorigin="' + a + '"]'), th.has(i) || (th.add(i), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(i) === null && (t = l.createElement("link"), Nt(t, "link", e), Ie(t), l.head.appendChild(t)));
    }
  }
  function hg(e) {
    al.D(e), ah("dns-prefetch", e, null);
  }
  function pg(e, t) {
    al.C(e, t), ah("preconnect", e, t);
  }
  function gg(e, t, a) {
    al.L(e, t, a);
    var l = Pi;
    if (l && e && t) {
      var i = 'link[rel="preload"][as="' + K(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (i += '[imagesrcset="' + K(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (i += '[imagesizes="' + K(
        a.imageSizes
      ) + '"]')) : i += '[href="' + K(e) + '"]';
      var n = i;
      switch (t) {
        case "style":
          n = es(e);
          break;
        case "script":
          n = ts(e);
      }
      ha.has(n) || (e = x(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), ha.set(n, e), l.querySelector(i) !== null || t === "style" && l.querySelector(an(n)) || t === "script" && l.querySelector(ln(n)) || (t = l.createElement("link"), Nt(t, "link", e), Ie(t), l.head.appendChild(t)));
    }
  }
  function yg(e, t) {
    al.m(e, t);
    var a = Pi;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", i = 'link[rel="modulepreload"][as="' + K(l) + '"][href="' + K(e) + '"]', n = i;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = ts(e);
      }
      if (!ha.has(n) && (e = x({ rel: "modulepreload", href: e }, t), ha.set(n, e), a.querySelector(i) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(ln(n)))
              return;
        }
        l = a.createElement("link"), Nt(l, "link", e), Ie(l), a.head.appendChild(l);
      }
    }
  }
  function vg(e, t, a) {
    al.S(e, t, a);
    var l = Pi;
    if (l && e) {
      var i = ml(l).hoistableStyles, n = es(e);
      t = t || "default";
      var o = i.get(n);
      if (!o) {
        var h = { loading: 0, preload: null };
        if (o = l.querySelector(
          an(n)
        ))
          h.loading = 5;
        else {
          e = x(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = ha.get(n)) && Pr(e, a);
          var S = o = l.createElement("link");
          Ie(S), Nt(S, "link", e), S._p = new Promise(function(T, H) {
            S.onload = T, S.onerror = H;
          }), S.addEventListener("load", function() {
            h.loading |= 1;
          }), S.addEventListener("error", function() {
            h.loading |= 2;
          }), h.loading |= 4, zc(o, t, l);
        }
        o = {
          type: "stylesheet",
          instance: o,
          count: 1,
          state: h
        }, i.set(n, o);
      }
    }
  }
  function bg(e, t) {
    al.X(e, t);
    var a = Pi;
    if (a && e) {
      var l = ml(a).hoistableScripts, i = ts(e), n = l.get(i);
      n || (n = a.querySelector(ln(i)), n || (e = x({ src: e, async: !0 }, t), (t = ha.get(i)) && eo(e, t), n = a.createElement("script"), Ie(n), Nt(n, "link", e), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, l.set(i, n));
    }
  }
  function xg(e, t) {
    al.M(e, t);
    var a = Pi;
    if (a && e) {
      var l = ml(a).hoistableScripts, i = ts(e), n = l.get(i);
      n || (n = a.querySelector(ln(i)), n || (e = x({ src: e, async: !0, type: "module" }, t), (t = ha.get(i)) && eo(e, t), n = a.createElement("script"), Ie(n), Nt(n, "link", e), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, l.set(i, n));
    }
  }
  function lh(e, t, a, l) {
    var i = (i = ye.current) ? Nc(i) : null;
    if (!i) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = es(a.href), a = ml(
          i
        ).hoistableStyles, l = a.get(t), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = es(a.href);
          var n = ml(
            i
          ).hoistableStyles, o = n.get(e);
          if (o || (i = i.ownerDocument || i, o = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(e, o), (n = i.querySelector(
            an(e)
          )) && !n._p && (o.instance = n, o.state.loading = 5), ha.has(e) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, ha.set(e, a), n || Sg(
            i,
            e,
            a,
            o.state
          ))), t && l === null)
            throw Error(r(528, ""));
          return o;
        }
        if (t && l !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = ts(a), a = ml(
          i
        ).hoistableScripts, l = a.get(t), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, e));
    }
  }
  function es(e) {
    return 'href="' + K(e) + '"';
  }
  function an(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function ih(e) {
    return x({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Sg(e, t, a, l) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"), l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    }), Nt(t, "link", a), Ie(t), e.head.appendChild(t));
  }
  function ts(e) {
    return '[src="' + K(e) + '"]';
  }
  function ln(e) {
    return "script[async]" + e;
  }
  function sh(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + K(a.href) + '"]'
          );
          if (l)
            return t.instance = l, Ie(l), l;
          var i = x({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), Ie(l), Nt(l, "style", i), zc(l, a.precedence, e), t.instance = l;
        case "stylesheet":
          i = es(a.href);
          var n = e.querySelector(
            an(i)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Ie(n), n;
          l = ih(a), (i = ha.get(i)) && Pr(l, i), n = (e.ownerDocument || e).createElement("link"), Ie(n);
          var o = n;
          return o._p = new Promise(function(h, S) {
            o.onload = h, o.onerror = S;
          }), Nt(n, "link", l), t.state.loading |= 4, zc(n, a.precedence, e), t.instance = n;
        case "script":
          return n = ts(a.src), (i = e.querySelector(
            ln(n)
          )) ? (t.instance = i, Ie(i), i) : (l = a, (i = ha.get(n)) && (l = x({}, a), eo(l, i)), e = e.ownerDocument || e, i = e.createElement("script"), Ie(i), Nt(i, "link", l), e.head.appendChild(i), t.instance = i);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, zc(l, a.precedence, e));
    return t.instance;
  }
  function zc(e, t, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = l.length ? l[l.length - 1] : null, n = i, o = 0; o < l.length; o++) {
      var h = l[o];
      if (h.dataset.precedence === t) n = h;
      else if (n !== i) break;
    }
    n ? n.parentNode.insertBefore(e, n.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function Pr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function eo(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Mc = null;
  function nh(e, t, a) {
    if (Mc === null) {
      var l = /* @__PURE__ */ new Map(), i = Mc = /* @__PURE__ */ new Map();
      i.set(a, l);
    } else
      i = Mc, l = i.get(a), l || (l = /* @__PURE__ */ new Map(), i.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), i = 0; i < a.length; i++) {
      var n = a[i];
      if (!(n[$l] || n[ut] || e === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var o = n.getAttribute(t) || "";
        o = e + o;
        var h = l.get(o);
        h ? h.push(n) : l.set(o, [n]);
      }
    }
    return l;
  }
  function ch(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function jg(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function uh(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function wg(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var i = es(l.href), n = t.querySelector(
          an(i)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Bc.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = n, Ie(n);
          return;
        }
        n = t.ownerDocument || t, l = ih(l), (i = ha.get(i)) && Pr(l, i), n = n.createElement("link"), Ie(n);
        var o = n;
        o._p = new Promise(function(h, S) {
          o.onload = h, o.onerror = S;
        }), Nt(n, "link", l), a.instance = n;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = Bc.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var to = 0;
  function Eg(e, t) {
    return e.stylesheets && e.count === 0 && Rc(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && Rc(e, e.stylesheets), e.unsuspend) {
          var n = e.unsuspend;
          e.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < e.imgBytes && to === 0 && (to = 62500 * ig());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Rc(e, e.stylesheets), e.unsuspend)) {
            var n = e.unsuspend;
            e.unsuspend = null, n();
          }
        },
        (e.imgBytes > to ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(i);
      };
    } : null;
  }
  function Bc() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Rc(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var kc = null;
  function Rc(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, kc = /* @__PURE__ */ new Map(), t.forEach(Ag, e), kc = null, Bc.call(e));
  }
  function Ag(e, t) {
    if (!(t.state.loading & 4)) {
      var a = kc.get(e);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), kc.set(e, a);
        for (var i = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < i.length; n++) {
          var o = i[n];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (a.set(o.dataset.precedence, o), l = o);
        }
        l && a.set(null, l);
      }
      i = t.instance, o = i.getAttribute("data-precedence"), n = a.get(o) || l, n === l && a.set(null, i), a.set(o, i), this.count++, l = Bc.bind(this), i.addEventListener("load", l), i.addEventListener("error", l), n ? n.parentNode.insertBefore(i, n.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
    }
  }
  var sn = {
    $$typeof: te,
    Provider: null,
    Consumer: null,
    _currentValue: ue,
    _currentValue2: ue,
    _threadCount: 0
  };
  function Dg(e, t, a, l, i, n, o, h, S) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ol(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ol(0), this.hiddenUpdates = ol(null), this.identifierPrefix = l, this.onUncaughtError = i, this.onCaughtError = n, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = S, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function rh(e, t, a, l, i, n, o, h, S, T, H, X) {
    return e = new Dg(
      e,
      t,
      a,
      o,
      S,
      T,
      H,
      X,
      h
    ), t = 1, n === !0 && (t |= 24), n = ea(3, null, null, t), e.current = n, n.stateNode = e, t = Ru(), t.refCount++, e.pooledCache = t, t.refCount++, n.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, Uu(n), e;
  }
  function oh(e) {
    return e ? (e = Bi, e) : Bi;
  }
  function fh(e, t, a, l, i, n) {
    i = oh(i), l.context === null ? l.context = i : l.pendingContext = i, l = Sl(t), l.payload = { element: a }, n = n === void 0 ? null : n, n !== null && (l.callback = n), a = jl(e, l, t), a !== null && (Jt(a, e, t), Os(a, e, t));
  }
  function dh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function ao(e, t) {
    dh(e, t), (e = e.alternate) && dh(e, t);
  }
  function mh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ei(e, 67108864);
      t !== null && Jt(t, e, 67108864), ao(e, 67108864);
    }
  }
  function hh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = sa();
      t = At(t);
      var a = ei(e, t);
      a !== null && Jt(a, e, t), ao(e, t);
    }
  }
  var Lc = !0;
  function Cg(e, t, a, l) {
    var i = k.T;
    k.T = null;
    var n = F.p;
    try {
      F.p = 2, lo(e, t, a, l);
    } finally {
      F.p = n, k.T = i;
    }
  }
  function Tg(e, t, a, l) {
    var i = k.T;
    k.T = null;
    var n = F.p;
    try {
      F.p = 8, lo(e, t, a, l);
    } finally {
      F.p = n, k.T = i;
    }
  }
  function lo(e, t, a, l) {
    if (Lc) {
      var i = io(l);
      if (i === null)
        Qr(
          e,
          t,
          l,
          Oc,
          a
        ), gh(e, l);
      else if (zg(
        i,
        e,
        t,
        a,
        l
      ))
        l.stopPropagation();
      else if (gh(e, l), t & 4 && -1 < Ng.indexOf(e)) {
        for (; i !== null; ) {
          var n = dl(i);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var o = Wt(n.pendingLanes);
                  if (o !== 0) {
                    var h = n;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; o; ) {
                      var S = 1 << 31 - ht(o);
                      h.entanglements[1] |= S, o &= ~S;
                    }
                    Ma(n), (Re & 6) === 0 && (vc = Et() + 500, Is(0));
                  }
                }
                break;
              case 31:
              case 13:
                h = ei(n, 2), h !== null && Jt(h, n, 2), xc(), ao(n, 2);
            }
          if (n = io(l), n === null && Qr(
            e,
            t,
            l,
            Oc,
            a
          ), n === i) break;
          i = n;
        }
        i !== null && l.stopPropagation();
      } else
        Qr(
          e,
          t,
          l,
          null,
          a
        );
    }
  }
  function io(e) {
    return e = nu(e), so(e);
  }
  var Oc = null;
  function so(e) {
    if (Oc = null, e = Ca(e), e !== null) {
      var t = m(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = p(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = v(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Oc = e, null;
  }
  function ph(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Wc()) {
          case ps:
            return 2;
          case xi:
            return 8;
          case Si:
          case An:
            return 32;
          case gs:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var no = !1, kl = null, Rl = null, Ll = null, nn = /* @__PURE__ */ new Map(), cn = /* @__PURE__ */ new Map(), Ol = [], Ng = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function gh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        kl = null;
        break;
      case "dragenter":
      case "dragleave":
        Rl = null;
        break;
      case "mouseover":
      case "mouseout":
        Ll = null;
        break;
      case "pointerover":
      case "pointerout":
        nn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        cn.delete(t.pointerId);
    }
  }
  function un(e, t, a, l, i, n) {
    return e === null || e.nativeEvent !== n ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: n,
      targetContainers: [i]
    }, t !== null && (t = dl(t), t !== null && mh(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function zg(e, t, a, l, i) {
    switch (t) {
      case "focusin":
        return kl = un(
          kl,
          e,
          t,
          a,
          l,
          i
        ), !0;
      case "dragenter":
        return Rl = un(
          Rl,
          e,
          t,
          a,
          l,
          i
        ), !0;
      case "mouseover":
        return Ll = un(
          Ll,
          e,
          t,
          a,
          l,
          i
        ), !0;
      case "pointerover":
        var n = i.pointerId;
        return nn.set(
          n,
          un(
            nn.get(n) || null,
            e,
            t,
            a,
            l,
            i
          )
        ), !0;
      case "gotpointercapture":
        return n = i.pointerId, cn.set(
          n,
          un(
            cn.get(n) || null,
            e,
            t,
            a,
            l,
            i
          )
        ), !0;
    }
    return !1;
  }
  function yh(e) {
    var t = Ca(e.target);
    if (t !== null) {
      var a = m(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = p(a), t !== null) {
            e.blockedOn = t, ys(e.priority, function() {
              hh(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = v(a), t !== null) {
            e.blockedOn = t, ys(e.priority, function() {
              hh(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function _c(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = io(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        su = l, a.target.dispatchEvent(l), su = null;
      } else
        return t = dl(a), t !== null && mh(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function vh(e, t, a) {
    _c(e) && a.delete(t);
  }
  function Mg() {
    no = !1, kl !== null && _c(kl) && (kl = null), Rl !== null && _c(Rl) && (Rl = null), Ll !== null && _c(Ll) && (Ll = null), nn.forEach(vh), cn.forEach(vh);
  }
  function Uc(e, t) {
    e.blockedOn === t && (e.blockedOn = null, no || (no = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      Mg
    )));
  }
  var qc = null;
  function bh(e) {
    qc !== e && (qc = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        qc === e && (qc = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], i = e[t + 2];
          if (typeof l != "function") {
            if (so(l || a) === null)
              continue;
            break;
          }
          var n = dl(a);
          n !== null && (e.splice(t, 3), t -= 3, ir(
            n,
            {
              pending: !0,
              data: i,
              method: a.method,
              action: l
            },
            l,
            i
          ));
        }
      }
    ));
  }
  function as(e) {
    function t(S) {
      return Uc(S, e);
    }
    kl !== null && Uc(kl, e), Rl !== null && Uc(Rl, e), Ll !== null && Uc(Ll, e), nn.forEach(t), cn.forEach(t);
    for (var a = 0; a < Ol.length; a++) {
      var l = Ol[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Ol.length && (a = Ol[0], a.blockedOn === null); )
      yh(a), a.blockedOn === null && Ol.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var i = a[l], n = a[l + 1], o = i[pt] || null;
        if (typeof n == "function")
          o || bh(a);
        else if (o) {
          var h = null;
          if (n && n.hasAttribute("formAction")) {
            if (i = n, o = n[pt] || null)
              h = o.formAction;
            else if (so(i) !== null) continue;
          } else h = o.action;
          typeof h == "function" ? a[l + 1] = h : (a.splice(l, 3), l -= 3), bh(a);
        }
      }
  }
  function xh() {
    function e(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(o) {
            return i = o;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      i !== null && (i(), i = null), l || setTimeout(a, 20);
    }
    function a() {
      if (!l && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, i = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
      };
    }
  }
  function co(e) {
    this._internalRoot = e;
  }
  Hc.prototype.render = co.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var a = t.current, l = sa();
    fh(a, l, e, t, null, null);
  }, Hc.prototype.unmount = co.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      fh(e.current, 2, null, e, null, null), xc(), t[Gt] = null;
    }
  };
  function Hc(e) {
    this._internalRoot = e;
  }
  Hc.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = fl();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Ol.length && t !== 0 && t < Ol[a].priority; a++) ;
      Ol.splice(a, 0, e), a === 0 && yh(e);
    }
  };
  var Sh = u.version;
  if (Sh !== "19.2.0")
    throw Error(
      r(
        527,
        Sh,
        "19.2.0"
      )
    );
  F.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = y(t), e = e !== null ? E(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Bg = {
    bundleType: 0,
    version: "19.2.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: k,
    reconcilerVersion: "19.2.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Yc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Yc.isDisabled && Yc.supportsFiber)
      try {
        rl = Yc.inject(
          Bg
        ), xt = Yc;
      } catch {
      }
  }
  return on.createRoot = function(e, t) {
    if (!d(e)) throw Error(r(299));
    var a = !1, l = "", i = Td, n = Nd, o = zd;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = rh(
      e,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      i,
      n,
      o,
      xh
    ), e[Gt] = t.current, Gr(e), new co(t);
  }, on.hydrateRoot = function(e, t, a) {
    if (!d(e)) throw Error(r(299));
    var l = !1, i = "", n = Td, o = Nd, h = zd, S = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (i = a.identifierPrefix), a.onUncaughtError !== void 0 && (n = a.onUncaughtError), a.onCaughtError !== void 0 && (o = a.onCaughtError), a.onRecoverableError !== void 0 && (h = a.onRecoverableError), a.formState !== void 0 && (S = a.formState)), t = rh(
      e,
      1,
      !0,
      t,
      a ?? null,
      l,
      i,
      S,
      n,
      o,
      h,
      xh
    ), t.context = oh(null), a = t.current, l = sa(), l = At(l), i = Sl(l), i.callback = null, jl(a, i, l), a = l, t.current.lanes = a, qa(t, a), Ma(t), e[Gt] = t.current, Gr(e), new Hc(t);
  }, on.version = "19.2.0", on;
}
var Mh;
function Qg() {
  if (Mh) return oo.exports;
  Mh = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (u) {
        console.error(u);
      }
  }
  return c(), oo.exports = Gg(), oo.exports;
}
var Vg = Qg();
const cs = { v: "vehicle", m: "map", s: "media" }, Xg = { vvv: "single", mvv: "dual", vms: "triple", mmm: "map", sss: "music" }, u0 = {}, r0 = {}, Co = [0, 637, 1283, 1920], Zg = [0, 628, 1274, 1920], o0 = (c) => Xg[c] ?? c, Bh = (c, u, f, r) => ({ x: c, y: 0, width: u, height: 980, opacity: f, radius: r });
for (const c of Object.keys(cs)) for (const u of Object.keys(cs)) for (const f of Object.keys(cs)) {
  if (c === f && c !== u) continue;
  const r = c + u + f, d = o0(r), m = c === f, p = {};
  for (const [z, M] of Object.entries(cs)) {
    const Z = r.indexOf(z), I = r.split(z).length - 1;
    p[M] = Z < 0 ? Bh(z === "m" ? -646 : 1938, 628, 0, m ? 0 : 24) : Bh(Z * 646, Zg[I], 1, m ? 0 : 24);
  }
  const v = p.vehicle, g = +(v.opacity === 1 && v.width === 628), y = +(d === "single"), E = +(d === "map");
  let x = Co[1];
  m ? x = d === "map" ? 1920 : 0 : c === u && (x = Co[2]), u0[d] = r, r0[d] = {
    panes: p,
    split: { position: x, second: u !== f && c !== u ? 1283 : 1920 },
    weights: { single: y, dual: 1 - g - y - E, triple: g, map: E },
    camera: { homeWeight: 1 - g, topWeight: g, framingWidth: v.width }
  };
}
const qt = Object.freeze(r0);
function f0(c, u = "main") {
  const f = u0[c], r = [...new Set(f)], [d, m, p] = r;
  let v, g, y;
  if (p)
    v = r, u === "second" ? (y = 2, g = [p + p + p, m + p + p, f, d + m + m]) : (y = 1, g = [m + m + p, f, d + d + m, d + d + d]);
  else if (u === "left" || u === "right" || !m) {
    const x = u === "left" || u === "main" && qt[c].split.position === 0, z = m ? Object.keys(cs).find((M) => !r.includes(M)) : d === "m" ? x ? "s" : "v" : "m";
    y = x ? 0 : 3, v = x ? [z, ...r] : [...r, z], x ? g = [f, z + d + (m ?? d), z + z + d, z.repeat(3)] : g = [z.repeat(3), (m ?? d) + z + z, d + (m ?? d) + z, f];
  } else
    y = f[0] === f[1] ? 2 : 1, v = r, g = [m + m + m, d + m + m, d + d + m, d + d + d];
  return { frames: g.map((x, z) => {
    const M = o0(x), Z = qt[M], I = { ...Z.panes };
    for (const $ of v) {
      if (x.includes($)) continue;
      const O = cs[$], U = v.indexOf($) < v.indexOf(x[0]);
      I[O] = { ...I[O], x: U ? -646 : 1938 };
    }
    return { mode: M, position: Co[z], layout: { ...Z, panes: I } };
  }), start: y, fromThreePanes: r.length === 3 };
}
function $g(c, u, f = 0, r = c.frames[c.start].position) {
  const d = (v) => c.frames.reduce((g, y) => Math.abs(v - y.position) < Math.abs(v - g.position) ? y : g), m = d(u), p = Math.abs(u - m.position) < 96 ? m : d(u + Math.max(-240, Math.min(240, f * 0.16)));
  return c.fromThreePanes && p === c.frames[c.start] && r - u >= 64 ? c.frames[c.start - 1] : p;
}
const Ul = (c) => JSON.parse(JSON.stringify(c)), is = (c) => Math.max(0, Math.min(1, c));
function d0(c, u, f = []) {
  for (const [r, d] of Object.entries(c))
    typeof d == "number" ? u([...f, r], d) : d0(d, u, [...f, r]);
}
function Rt(c, u) {
  return u.reduce((f, r) => f[r], c);
}
function Ea(c, u, f) {
  const r = u.slice(0, -1).reduce((d, m) => d[m], c);
  r[u.at(-1)] = f;
}
function kh(c, u) {
  const f = u <= 637 ? 0 : u <= 1283 ? 1 : 2, r = c.frames[f], d = c.frames[f + 1];
  return { from: r.layout, to: d.layout, t: is((u - r.position) / (d.position - r.position)) };
}
function Oo(c, u, f, r, d = 13) {
  const m = c - f, p = u + d * m, v = Math.exp(-d * r);
  return {
    position: f + (m + p * r) * v,
    velocity: (u - d * p * r) * v
  };
}
function Kg({
  onFrame: c = () => {
  },
  initialMode: u = "single",
  reducedMotion: f = !1,
  continuous: r = !1,
  frequency: d = 12,
  requestFrame: m = (g) => requestAnimationFrame(g),
  cancelFrame: p = (g) => cancelAnimationFrame(g),
  now: v = () => performance.now()
} = {}) {
  if (!qt[u]) throw new RangeError(`Unknown HMI layout: ${u}`);
  let g = u, y = qt[g], E = Ul(qt[g]);
  const x = Ul(E), z = [];
  d0(x, (V) => {
    z.push(V), Ea(x, V, 0);
  });
  let M = null, Z = null, I = !1, $ = !1, O = !0, U = !1, te = v(), le = 0, J = null;
  function de() {
    const V = Ul(E);
    for (const W of Object.values(V.panes))
      W.opacity = is(W.opacity), W.width = Math.max(1, W.width), W.radius = Math.max(0, W.radius);
    V.split.position = Math.max(0, Math.min(1920, V.split.position));
    for (const W of Object.keys(V.weights)) V.weights[W] = is(V.weights[W]);
    const B = Object.values(V.weights).reduce((W, oe) => W + oe, 0) || 1;
    for (const W of Object.keys(V.weights)) V.weights[W] /= B;
    V.camera.topWeight = is(V.camera.topWeight);
    const q = is((V.camera.topWeight - 0.28) / 0.72);
    return V.camera.topWeight = q * q * (3 - 2 * q), V.camera.homeWeight = 1 - V.camera.topWeight, { ...V, mode: g, settled: O, time: te, delta: le, dragging: !!J, grab: J && { handle: J.handle, position: J.previous } };
  }
  function Y() {
    !I && !$ && M === null && (!O && !J || r || U) && (M = m(L));
  }
  function L(V) {
    if (M = null, I || $) return;
    if (U = !1, te = V, le = Z === null ? 0 : Math.max(0, Math.min(64, V - Z)), Z = V, J) {
      c(de()), Y();
      return;
    }
    const B = y;
    let q = 0, W = 0;
    for (const oe of z) {
      const Se = f ? { position: Rt(B, oe), velocity: 0 } : Oo(Rt(E, oe), Rt(x, oe), Rt(B, oe), le / 1e3, d);
      Ea(E, oe, Se.position), Ea(x, oe, Se.velocity), q = Math.max(q, Math.abs(Se.position - Rt(B, oe))), W = Math.max(W, Math.abs(Se.velocity));
    }
    O = q < 0.18 && W < 2, O && (y = qt[g], E = Ul(y), z.forEach((oe) => Ea(x, oe, 0))), c(de()), Y();
  }
  const P = {
    setMode(V, B = qt[V]) {
      if (!I) {
        if (!qt[V]) throw new RangeError(`Unknown HMI layout: ${V}`);
        V === g && !J && O || (J = null, g = V, y = B, O = !1, M === null && (Z = v()), f && (y = qt[g], E = Ul(y), z.forEach((q) => Ea(x, q, 0)), O = !0), c(de()), Y());
      }
    },
    /** Freeze the exact live sample, even if a previous snap is still moving. */
    beginSplitDrag(V, B = v(), q = "main", W) {
      if (I || J || !Number.isFinite(V)) return !1;
      const oe = f0(g, q);
      let Se = oe.frames[oe.start].position;
      q === "main" && (Se = E.split.position), q === "second" && (Se = E.split.second), Se = Math.max(0, Math.min(1920, W ?? Se));
      const { from: k, to: F, t: ue } = kh(oe, Se), je = Ul(k);
      for (const pe of z) Ea(je, pe, Rt(k, pe) + (Rt(F, pe) - Rt(k, pe)) * ue);
      J = { pointerX: V, base: Se, previous: Se, timestamp: B, velocity: 0, handle: q, track: oe, startMode: g, start: Ul(E), pathStart: je };
      for (const pe of Object.keys(E.panes))
        E.panes[pe].opacity === 0 && je.panes[pe].opacity === 0 && (J.start.panes[pe] = { ...je.panes[pe] });
      return z.forEach((pe) => Ea(x, pe, 0)), O = !1, M !== null && p(M), M = null, Z = B, c(de()), Y(), !0;
    },
    /** Pointer positions are unscaled design pixels; pointer capture belongs to UI. */
    updateSplitDrag(V, B = v()) {
      if (!J || I || !Number.isFinite(V)) return;
      const q = Math.max(0, Math.min(1920, J.base + V - J.pointerX));
      if (q === J.previous) return;
      const W = Math.max(1, B - J.timestamp), oe = (q - J.previous) / W * 1e3, Se = 1 - Math.exp(-W / 40);
      J.velocity += (oe - J.velocity) * Se, J.velocity = Math.max(-4500, Math.min(4500, J.velocity));
      const { from: k, to: F, t: ue } = kh(J.track, q), je = q >= J.base ? 1920 - J.base : J.base, pe = 1 - is(Math.abs(q - J.base) / Math.max(1, je));
      for (const j of z) {
        const Q = Rt(k, j), ae = Q + (Rt(F, j) - Q) * ue + (Rt(J.start, j) - Rt(J.pathStart, j)) * pe, ee = Rt(E, j);
        Ea(E, j, ae);
        const me = q - J.previous, ye = Math.abs(me) > 1e-3 ? (ae - ee) / me : 0;
        Ea(x, j, ye * J.velocity);
      }
      if (J.handle === "main" || J.handle === "second") {
        const j = J.handle === "main" ? "position" : "second";
        E.split[j] = q, x.split[j] = J.velocity;
      }
      J.previous = q, J.timestamp = B, te = B, le = W, f ? c(de()) : (U = !0, Y());
    },
    /** Project the last velocity and snap to a real source layout. */
    endSplitDrag({ cancel: V = !1 } = {}) {
      if (!J || I) return g;
      const B = Math.max(0, v() - J.timestamp), q = J.velocity * Math.exp(-B / 80), W = V ? J.track.frames[J.track.start] : $g(J.track, J.previous, q, J.base), oe = W.mode, Se = Math.exp(-B / 80);
      for (const k of z) {
        const F = Rt(W.layout, k) - Rt(E, k), ue = Math.sign(F), je = Rt(x, k) * Se * ue, pe = Math.min(Math.max(0, je), d * Math.abs(F));
        Ea(x, k, ue * pe);
      }
      return Z = v(), J = null, P.setMode(oe, W.layout), oe;
    },
    getSnapshot: de,
    // State, pointer or environment changes at rest can request one render on
    // this clock without starting a permanent background animation loop.
    invalidate() {
      I || (U = !0, Y());
    },
    setReducedMotion(V) {
      I || (f = !!V, f && !O && !J && (y = qt[g], E = Ul(y), z.forEach((B) => Ea(x, B, 0)), O = !0, c(de())), Y());
    },
    setContinuous(V) {
      r = !!V, Y();
    },
    pause() {
      $ = !0, M !== null && p(M), M = null, Z = null;
    },
    resume() {
      I || ($ = !1, Z = v(), Y());
    },
    dispose() {
      I = !0, J = null, M !== null && p(M), M = null;
    }
  };
  return c(de()), Y(), P;
}
const Jg = 1080, po = (c) => Math.max(0, Math.min(1, c));
function Fg({
  onFrame: c = () => {
  },
  reducedMotion: u = !1,
  requestFrame: f = (p) => requestAnimationFrame(p),
  cancelFrame: r = (p) => cancelAnimationFrame(p),
  now: d = () => performance.now(),
  initialOpen: m = !1
} = {}) {
  let p = m ? 1 : 0, v = p, g = 0, y = !1, E = !0, x = !1, z = !1, M = null, Z = d(), I = 0, $ = p, O = v, U = 0, te = 0;
  const le = () => ({ progress: po(p), target: v, dragging: y, settled: E }), J = () => c(le()), de = () => {
    M !== null && r(M), M = null;
  }, Y = () => {
    !x && !z && !y && !E && M === null && (M = f(L));
  };
  function L(V) {
    if (M = null, x || z || y) return;
    const B = Oo(p, g, v, Math.min(64, Math.max(0, V - Z)) / 1e3, 17);
    Z = V, p = po(B.position), g = B.velocity, (p === 0 && g < 0 || p === 1 && g > 0) && (g = 0), E = Math.abs(p - v) < 15e-5 && Math.abs(g) < 2e-3, E && (p = v, g = 0), J(), Y();
  }
  function P(V, B = !1) {
    v = V, y = !1, B || (g = 0), E = u || Math.abs(p - v) < 15e-5 && Math.abs(g) < 2e-3, E && (p = v, g = 0), Z = d(), J(), Y();
  }
  return {
    getSnapshot: le,
    setOpen(V) {
      x || P(V ? 1 : 0, !0);
    },
    begin(V, B = d()) {
      x || (de(), y = !0, E = !1, I = U = V, te = B, $ = p, O = v, g = 0, J());
    },
    move(V, B = d()) {
      if (!y || x) return;
      const q = po($ + (V - I) / Jg);
      if (q === p) return;
      const W = Math.max(1, B - te), oe = (q - p) / (W / 1e3);
      g += (oe - g) * (1 - Math.exp(-W / 40)), p = q, U = V, te = B, J();
    },
    release(V = d()) {
      if (!y || x) return v === 1;
      g *= Math.exp(-Math.max(0, V - te) / 80), g = Math.max(-3, Math.min(3, g));
      const B = Math.abs(U - I), q = p + g * 0.18, W = B <= 24 ? O : Math.abs(g) > 0.65 ? +(g > 0) : +(q > (O ? 0.65 : 0.35));
      return P(W, !0), W === 1;
    },
    cancel() {
      y && !x && P(O);
    },
    setReducedMotion(V) {
      u = !!V, u && !y && P(v);
    },
    pause() {
      z = !0, de();
    },
    resume() {
      z = !1, Z = d(), Y();
    },
    dispose() {
      x = !0, de();
    }
  };
}
const us = {
  "/hmi-assets/app-center/background@2x.png": ["/hmi-assets/screen-images/app-center-background@2x-05fda7d11a.webp", 2560],
  "/hmi-assets/apps-20261112/climate/background-light.webp": ["/hmi-assets/screen-images/apps-20261112-climate-background-light-0596e4e88e.avif", 2880],
  "/hmi-assets/apps-20261112/climate/background-light.webp?size=screen": ["/hmi-assets/screen-images/apps-20261112-climate-background-light-63395ca61d.avif", 1536],
  "/hmi-assets/apps-20261112/climate/background.png": ["/hmi-assets/screen-images/apps-20261112-climate-background-9a8b43c621.avif", 1920],
  "/hmi-assets/apps-20261112/climate/face.png": ["/hmi-assets/screen-images/apps-20261112-climate-face-a8d255872d.avif", 2400],
  "/hmi-assets/apps-20261112/climate/face.png?size=screen": ["/hmi-assets/screen-images/apps-20261112-climate-face-7564c849ca.avif", 1536],
  "/hmi-assets/apps-20261112/climate/foot.png": ["/hmi-assets/screen-images/apps-20261112-climate-foot-e03e6a3652.avif", 2400],
  "/hmi-assets/apps-20261112/climate/foot.png?size=screen": ["/hmi-assets/screen-images/apps-20261112-climate-foot-627c34772a.avif", 1536],
  "/hmi-assets/apps-20261112/climate/overlay-light.webp": ["/hmi-assets/screen-images/apps-20261112-climate-overlay-light-6fff89ad06.avif", 1920],
  "/hmi-assets/apps-20261112/climate/windshield.png": ["/hmi-assets/screen-images/apps-20261112-climate-windshield-1727ac785a.avif", 2400],
  "/hmi-assets/apps-20261112/climate/windshield.png?size=screen": ["/hmi-assets/screen-images/apps-20261112-climate-windshield-287df7f3a6.avif", 1536],
  "/hmi-assets/apps-20261112/music/images/current-cover.png": ["/hmi-assets/screen-images/apps-20261112-music-images-current-cover-6b9e4335cc.avif", 1080],
  "/hmi-assets/apps-20261112/music/images/current-cover.png?size=dock": ["/hmi-assets/screen-images/apps-20261112-music-images-current-cover-b576d00109.avif", 160],
  "/hmi-assets/apps-20261112/music/images/current-cover.png?size=screen": ["/hmi-assets/screen-images/apps-20261112-music-images-current-cover-a791c69f0b.avif", 480],
  "/hmi-assets/apps-20261112/music/images/playlist-01.png": ["/hmi-assets/screen-images/apps-20261112-music-images-playlist-01-4f8cc9335b.avif", 173],
  "/hmi-assets/apps-20261112/music/images/playlist-02.png": ["/hmi-assets/screen-images/apps-20261112-music-images-playlist-02-79952eab0e.avif", 173],
  "/hmi-assets/apps-20261112/music/images/playlist-03.png": ["/hmi-assets/screen-images/apps-20261112-music-images-playlist-03-c312653772.avif", 173],
  "/hmi-assets/apps-20261112/music/images/playlist-04.png": ["/hmi-assets/screen-images/apps-20261112-music-images-playlist-04-12babb1894.avif", 396],
  "/hmi-assets/apps-20261112/music/images/playlist-05.png": ["/hmi-assets/screen-images/apps-20261112-music-images-playlist-05-db9286c6b1.avif", 182],
  "/hmi-assets/apps-20261112/music/images/playlist-06.png": ["/hmi-assets/screen-images/apps-20261112-music-images-playlist-06-bec1a79740.avif", 184],
  "/hmi-assets/apps-20261112/music/images/playlist-07.jpg": ["/hmi-assets/screen-images/apps-20261112-music-images-playlist-07-dd5e4d1c6e.avif", 396],
  "/hmi-assets/apps-20261112/music/images/playlist-08.jpg": ["/hmi-assets/screen-images/apps-20261112-music-images-playlist-08-d61711df79.avif", 396],
  "/hmi-assets/apps-20261112/music/immersive/lyric-poster.webp": ["/hmi-assets/screen-images/apps-20261112-music-immersive-lyric-poster-ae4b0d5c83.avif", 1920],
  "/hmi-assets/apps-20261112/music/immersive/stupid-love.webp": ["/hmi-assets/screen-images/apps-20261112-music-immersive-stupid-love-f9963cbd45.avif", 432],
  "/hmi-assets/apps-20261112/seat/background-light.webp": ["/hmi-assets/screen-images/apps-20261112-seat-background-light-ed42adc3b2.avif", 1672],
  "/hmi-assets/apps-20261112/seat/background.png": ["/hmi-assets/screen-images/apps-20261112-seat-background-b30630aeef.avif", 1920],
  "/hmi-assets/apps-20261112/seat/seats-1724.png": ["/hmi-assets/screen-images/apps-20261112-seat-seats-1724-3a95db265c.avif", 1724],
  "/hmi-assets/apps-20261112/seat/seats-3840.png": ["/hmi-assets/screen-images/apps-20261112-seat-seats-3840-165e67b656.avif", 3e3],
  "/hmi-assets/apps-20261112/seat/seats-light.webp": ["/hmi-assets/screen-images/apps-20261112-seat-seats-light-67d9214174.avif", 1724],
  "/hmi-assets/apps-20261112/surround/camera-front.png": ["/hmi-assets/screen-images/apps-20261112-surround-camera-front-b0b7d10a1d.avif", 1406],
  "/hmi-assets/apps-20261112/surround/ground.png": ["/hmi-assets/screen-images/apps-20261112-surround-ground-a84dbaca4e.avif", 1464],
  "/hmi-assets/apps-20261112/surround/ground.png?size=screen": ["/hmi-assets/screen-images/apps-20261112-surround-ground-31646c0c1a.avif", 670],
  "/hmi-assets/apps-20261112/surround/wheel-left-ground.png": ["/hmi-assets/screen-images/apps-20261112-surround-wheel-left-ground-5b9c343275.avif", 611],
  "/hmi-assets/apps-20261112/surround/wheel-right-ground.png": ["/hmi-assets/screen-images/apps-20261112-surround-wheel-right-ground-35f7294206.avif", 632],
  "/hmi-assets/apps-20261112/weather/background-2254.png": ["/hmi-assets/screen-images/apps-20261112-weather-background-2254-0ee84b1543.avif", 2254],
  "/hmi-assets/apps-20261112/weather/background-4508.png": ["/hmi-assets/screen-images/apps-20261112-weather-background-4508-b7b9006efb.avif", 4508],
  "/hmi-assets/apps-20261112/weather/background.png": ["/hmi-assets/screen-images/apps-20261112-weather-background-f73116f6df.avif", 5600],
  "/hmi-assets/apps-20261112/weather/cloudy.png": ["/hmi-assets/screen-images/apps-20261112-weather-cloudy-a4700303b6.avif", 224],
  "/hmi-assets/apps-20261112/weather/fog.png": ["/hmi-assets/screen-images/apps-20261112-weather-fog-206f9d9b69.avif", 224],
  "/hmi-assets/apps-20261112/weather/hurricane.png": ["/hmi-assets/screen-images/apps-20261112-weather-hurricane-6d0afaa183.avif", 224],
  "/hmi-assets/apps-20261112/weather/night-cloudy.png": ["/hmi-assets/screen-images/apps-20261112-weather-night-cloudy-ed8661bd81.avif", 224],
  "/hmi-assets/apps-20261112/weather/night-heavy-rain.png": ["/hmi-assets/screen-images/apps-20261112-weather-night-heavy-rain-a6dfbb872d.avif", 224],
  "/hmi-assets/apps-20261112/weather/night-rain.png": ["/hmi-assets/screen-images/apps-20261112-weather-night-rain-2fdefce15e.avif", 224],
  "/hmi-assets/apps-20261112/weather/rain.png": ["/hmi-assets/screen-images/apps-20261112-weather-rain-214ac90a75.avif", 224],
  "/hmi-assets/apps-20261112/weather/snow.png": ["/hmi-assets/screen-images/apps-20261112-weather-snow-aca31335b7.avif", 224],
  "/hmi-assets/apps-20261112/weather/sunny.png": ["/hmi-assets/screen-images/apps-20261112-weather-sunny-35367b252f.avif", 224],
  "/hmi-assets/apps-20261112/weather/thunder-hail.png": ["/hmi-assets/screen-images/apps-20261112-weather-thunder-hail-94e8103851.avif", 224],
  "/hmi-assets/apps/center-360@4x.png": ["/hmi-assets/screen-images/apps-center-360@4x-d2efff2268.avif", 400],
  "/hmi-assets/apps/center-360@8x.png": ["/hmi-assets/screen-images/apps-center-360@8x-70e3948b53.avif", 800],
  "/hmi-assets/apps/center-album@4x.png": ["/hmi-assets/screen-images/apps-center-album@4x-7b2e2cf827.avif", 400],
  "/hmi-assets/apps/center-album@8x.png": ["/hmi-assets/screen-images/apps-center-album@8x-cd93ff706b.avif", 800],
  "/hmi-assets/apps/center-dashcam@4x.png": ["/hmi-assets/screen-images/apps-center-dashcam@4x-ee976f9b68.avif", 400],
  "/hmi-assets/apps/center-dashcam@8x.png": ["/hmi-assets/screen-images/apps-center-dashcam@8x-52ac665295.avif", 800],
  "/hmi-assets/apps/center-driving-assist@4x.png": ["/hmi-assets/screen-images/apps-center-driving-assist@4x-57f10ecf6b.avif", 400],
  "/hmi-assets/apps/center-driving-assist@8x.png": ["/hmi-assets/screen-images/apps-center-driving-assist@8x-047a4bd680.avif", 800],
  "/hmi-assets/apps/center-energy@4x.png": ["/hmi-assets/screen-images/apps-center-energy@4x-69b9d61632.avif", 400],
  "/hmi-assets/apps/center-energy@8x.png": ["/hmi-assets/screen-images/apps-center-energy@8x-8abaef1201.avif", 800],
  "/hmi-assets/apps/center-games@4x.png": ["/hmi-assets/screen-images/apps-center-games@4x-d7e0ced57a.avif", 400],
  "/hmi-assets/apps/center-games@8x.png": ["/hmi-assets/screen-images/apps-center-games@8x-be6aaea2c5.avif", 800],
  "/hmi-assets/apps/center-karaoke@4x.png": ["/hmi-assets/screen-images/apps-center-karaoke@4x-a2850edf88.avif", 400],
  "/hmi-assets/apps/center-karaoke@8x.png": ["/hmi-assets/screen-images/apps-center-karaoke@8x-efd049c5a8.avif", 800],
  "/hmi-assets/apps/center-navigation@4x.png": ["/hmi-assets/screen-images/apps-center-navigation@4x-0565d4533e.avif", 400],
  "/hmi-assets/apps/center-navigation@8x.png": ["/hmi-assets/screen-images/apps-center-navigation@8x-b860b5cbdd.avif", 800],
  "/hmi-assets/apps/center-netease-music@4x.png": ["/hmi-assets/screen-images/apps-center-netease-music@4x-1bdb5d2afc.avif", 400],
  "/hmi-assets/apps/center-netease-music@8x.png": ["/hmi-assets/screen-images/apps-center-netease-music@8x-cf42a19a96.avif", 800],
  "/hmi-assets/apps/center-phone@4x.png": ["/hmi-assets/screen-images/apps-center-phone@4x-d5d9356daa.avif", 400],
  "/hmi-assets/apps/center-phone@8x.png": ["/hmi-assets/screen-images/apps-center-phone@8x-21b55e9528.avif", 800],
  "/hmi-assets/apps/center-qq-music@4x.png": ["/hmi-assets/screen-images/apps-center-qq-music@4x-2ac62c19c7.avif", 400],
  "/hmi-assets/apps/center-qq-music@8x.png": ["/hmi-assets/screen-images/apps-center-qq-music@8x-4894c8a114.avif", 800],
  "/hmi-assets/apps/center-scene-mode@4x.png": ["/hmi-assets/screen-images/apps-center-scene-mode@4x-018c798577.avif", 400],
  "/hmi-assets/apps/center-scene-mode@8x.png": ["/hmi-assets/screen-images/apps-center-scene-mode@8x-1a8472fce9.avif", 800],
  "/hmi-assets/apps/center-settings@4x.png": ["/hmi-assets/screen-images/apps-center-settings@4x-6c5b451e07.avif", 400],
  "/hmi-assets/apps/center-settings@8x.png": ["/hmi-assets/screen-images/apps-center-settings@8x-662d4140c1.avif", 800],
  "/hmi-assets/apps/center-weather@4x.png": ["/hmi-assets/screen-images/apps-center-weather@4x-45c53bd4b8.avif", 400],
  "/hmi-assets/apps/center-weather@8x.png": ["/hmi-assets/screen-images/apps-center-weather@8x-6003ca0f45.avif", 800],
  "/hmi-assets/apps/center-wechat@4x.png": ["/hmi-assets/screen-images/apps-center-wechat@4x-9889f853ab.avif", 400],
  "/hmi-assets/apps/center-wechat@8x.png": ["/hmi-assets/screen-images/apps-center-wechat@8x-16ec5bc665.avif", 800],
  "/hmi-assets/apps/dock-360@4x.png": ["/hmi-assets/screen-images/apps-dock-360@4x-01aa2aa7be.avif", 224],
  "/hmi-assets/apps/dock-360@8x.png": ["/hmi-assets/screen-images/apps-dock-360@8x-8054ab3b51.avif", 448],
  "/hmi-assets/apps/dock-apps@4x.png": ["/hmi-assets/screen-images/apps-dock-apps@4x-a6ec37c922.avif", 224],
  "/hmi-assets/apps/dock-apps@8x.png": ["/hmi-assets/screen-images/apps-dock-apps@8x-10d1c0e36c.avif", 448],
  "/hmi-assets/apps/dock-navigation@4x.png": ["/hmi-assets/screen-images/apps-dock-navigation@4x-20b66fa8ca.avif", 224],
  "/hmi-assets/apps/dock-navigation@8x.png": ["/hmi-assets/screen-images/apps-dock-navigation@8x-d72b5675a0.avif", 448],
  "/hmi-assets/apps/dock-qq-music@4x.png": ["/hmi-assets/screen-images/apps-dock-qq-music@4x-5b338692db.avif", 224],
  "/hmi-assets/apps/dock-qq-music@8x.png": ["/hmi-assets/screen-images/apps-dock-qq-music@8x-d82cf02207.avif", 448],
  "/hmi-assets/apps/dock-settings@4x.png": ["/hmi-assets/screen-images/apps-dock-settings@4x-7feadced19.avif", 224],
  "/hmi-assets/apps/dock-settings@8x.png": ["/hmi-assets/screen-images/apps-dock-settings@8x-fd00ad28ff.avif", 448],
  "/hmi-assets/apps/dock-weather@4x.png": ["/hmi-assets/screen-images/apps-dock-weather@4x-2a2ee43fac.avif", 224],
  "/hmi-assets/apps/dock-weather@8x.png": ["/hmi-assets/screen-images/apps-dock-weather@8x-31da0bbc7f.avif", 448],
  "/hmi-assets/apps/media-qq-music@8x.png": ["/hmi-assets/screen-images/apps-media-qq-music@8x-0cb232f7f3.avif", 320],
  "/hmi-assets/bitmaps/album-1.png": ["/hmi-assets/screen-images/apps-20261112-music-images-playlist-01-4f8cc9335b.avif", 173],
  "/hmi-assets/bitmaps/album-2.png": ["/hmi-assets/screen-images/apps-20261112-music-images-playlist-02-79952eab0e.avif", 173],
  "/hmi-assets/bitmaps/album-3.png": ["/hmi-assets/screen-images/apps-20261112-music-images-playlist-03-c312653772.avif", 173],
  "/hmi-assets/bitmaps/album-4.png": ["/hmi-assets/screen-images/apps-20261112-music-images-playlist-04-12babb1894.avif", 396],
  "/hmi-assets/bitmaps/album-5.png": ["/hmi-assets/screen-images/apps-20261112-music-images-playlist-05-db9286c6b1.avif", 182],
  "/hmi-assets/bitmaps/album-6.png": ["/hmi-assets/screen-images/apps-20261112-music-images-playlist-06-bec1a79740.avif", 184],
  "/hmi-assets/bitmaps/album-current.png": ["/hmi-assets/screen-images/bitmaps-album-current-3a8d93d5a5.avif", 256],
  "/hmi-assets/bitmaps/map-light.webp": ["/hmi-assets/screen-images/bitmaps-map-light-e0c54b7e4a.avif", 1672],
  "/hmi-assets/bitmaps/map-position.png": ["/hmi-assets/screen-images/bitmaps-map-position-d971678bc6.avif", 360],
  "/hmi-assets/bitmaps/map.png": ["/hmi-assets/screen-images/bitmaps-map-bc8f1a4baa.avif", 1920],
  "/hmi-assets/control-center/background.png": ["/hmi-assets/screen-images/control-center-background-80ba63921f.avif", 1920],
  "/hmi-assets/control-center/phone-artwork.png": ["/hmi-assets/screen-images/control-center-phone-artwork-934569cfb5.avif", 612],
  "/hmi-assets/settings/cars/charge-light.webp": ["/hmi-assets/screen-images/settings-cars-charge-light-9752616deb.avif", 2172],
  "/hmi-assets/settings/cars/charge-light.webp?size=screen": ["/hmi-assets/screen-images/settings-cars-charge-light-40896f0be9.avif", 1200],
  "/hmi-assets/settings/cars/charge.webp": ["/hmi-assets/screen-images/settings-cars-charge-5b153f0bb4.avif", 2172],
  "/hmi-assets/settings/cars/charge.webp?size=screen": ["/hmi-assets/screen-images/settings-cars-charge-ee70d90250.avif", 1200],
  "/hmi-assets/settings/cars/comfort-light.webp": ["/hmi-assets/screen-images/settings-cars-comfort-light-cb158122c6.avif", 2172],
  "/hmi-assets/settings/cars/comfort.webp": ["/hmi-assets/screen-images/settings-cars-comfort-ccb903062b.avif", 2172],
  "/hmi-assets/settings/cars/discharge-light.webp": ["/hmi-assets/screen-images/settings-cars-discharge-light-11a08405cc.avif", 2172],
  "/hmi-assets/settings/cars/discharge-light.webp?size=screen": ["/hmi-assets/screen-images/settings-cars-discharge-light-4eda7381fe.avif", 1200],
  "/hmi-assets/settings/cars/discharge.webp": ["/hmi-assets/screen-images/settings-cars-discharge-2a08bc1b2b.avif", 2172],
  "/hmi-assets/settings/cars/discharge.webp?size=screen": ["/hmi-assets/screen-images/settings-cars-discharge-cf69434902.avif", 1200],
  "/hmi-assets/settings/cars/eco-light.webp": ["/hmi-assets/screen-images/settings-cars-eco-light-b0c4dd26ea.avif", 2172],
  "/hmi-assets/settings/cars/eco.webp": ["/hmi-assets/screen-images/settings-cars-eco-d2bd6377fd.avif", 2172],
  "/hmi-assets/settings/cars/performance-light.webp": ["/hmi-assets/screen-images/settings-cars-performance-light-9aab938e7e.avif", 2172],
  "/hmi-assets/settings/cars/performance.webp": ["/hmi-assets/screen-images/settings-cars-performance-e5d7f42045.avif", 2172],
  "/hmi-assets/settings/cars/snow-light.webp": ["/hmi-assets/screen-images/settings-cars-snow-light-351e1e1410.avif", 2172],
  "/hmi-assets/settings/cars/snow.webp": ["/hmi-assets/screen-images/settings-cars-snow-37468ae3b9.avif", 2172],
  "/hmi-assets/settings/cars/sport-light.webp": ["/hmi-assets/screen-images/settings-cars-sport-light-300a406516.avif", 2172],
  "/hmi-assets/settings/cars/sport.webp": ["/hmi-assets/screen-images/settings-cars-sport-07e49f7bb3.avif", 2172],
  "/hmi-assets/settings/cars/system-light.webp": ["/hmi-assets/screen-images/settings-cars-system-light-1a7028147c.avif", 2172],
  "/hmi-assets/settings/cars/system.webp": ["/hmi-assets/screen-images/settings-cars-system-0d7c6ab864.avif", 2172],
  "/hmi-assets/settings/detail-driving/emergency-braking-light.webp": ["/hmi-assets/screen-images/settings-detail-driving-emergency-braking-light-743a62b93a.avif", 714],
  "/hmi-assets/settings/detail-driving/emergency-braking.png": ["/hmi-assets/screen-images/settings-detail-driving-emergency-braking-feb73be81c.avif", 952],
  "/hmi-assets/settings/detail-driving/emergency-steering-light.webp": ["/hmi-assets/screen-images/settings-detail-driving-emergency-steering-light-f37cd2add0.avif", 714],
  "/hmi-assets/settings/detail-driving/emergency-steering.png": ["/hmi-assets/screen-images/settings-detail-driving-emergency-steering-095eb92035.avif", 952],
  "/hmi-assets/settings/detail-driving/forward-collision-light.webp": ["/hmi-assets/screen-images/settings-detail-driving-forward-collision-light-e169b856c1.avif", 714],
  "/hmi-assets/settings/detail-driving/forward-collision.png": ["/hmi-assets/screen-images/settings-detail-driving-forward-collision-2b2a33d52e.avif", 952],
  "/hmi-assets/settings/detail-driving/lane-departure-light.webp": ["/hmi-assets/screen-images/settings-detail-driving-lane-departure-light-678eea1d96.avif", 714],
  "/hmi-assets/settings/detail-driving/lane-departure.png": ["/hmi-assets/screen-images/settings-detail-driving-lane-departure-b96671b303.avif", 952],
  "/hmi-assets/settings/detail-driving/lane-keeping-light.webp": ["/hmi-assets/screen-images/settings-detail-driving-lane-keeping-light-38edf5eb3e.avif", 714],
  "/hmi-assets/settings/detail-driving/lane-keeping.png": ["/hmi-assets/screen-images/settings-detail-driving-lane-keeping-a00ad3893b.avif", 952],
  "/hmi-assets/settings/detail-driving/low-speed-braking-light.webp": ["/hmi-assets/screen-images/settings-detail-driving-low-speed-braking-light-1970c6339c.avif", 714],
  "/hmi-assets/settings/detail-driving/low-speed-braking.png": ["/hmi-assets/screen-images/settings-detail-driving-low-speed-braking-8b9771c8d0.avif", 952],
  "/hmi-assets/settings/detail-driving/rear-collision-light.webp": ["/hmi-assets/screen-images/settings-detail-driving-rear-collision-light-2a27b87920.avif", 714],
  "/hmi-assets/settings/detail-driving/rear-collision.png": ["/hmi-assets/screen-images/settings-detail-driving-rear-collision-1a3df88313.avif", 952],
  "/hmi-assets/settings/detail-driving/word-comfort-light.webp": ["/hmi-assets/screen-images/settings-detail-driving-word-comfort-light-c39a98d0fd.avif", 550],
  "/hmi-assets/settings/detail-driving/word-comfort.png": ["/hmi-assets/screen-images/settings-detail-driving-word-comfort-4385156147.avif", 330],
  "/hmi-assets/settings/detail-driving/word-eco-light.webp": ["/hmi-assets/screen-images/settings-detail-driving-word-eco-light-3d7e7e98c5.avif", 380],
  "/hmi-assets/settings/detail-driving/word-eco.png": ["/hmi-assets/screen-images/settings-detail-driving-word-eco-11af6087df.avif", 196],
  "/hmi-assets/settings/detail-driving/word-performance-light.webp": ["/hmi-assets/screen-images/settings-detail-driving-word-performance-light-ec6d48d203.avif", 550],
  "/hmi-assets/settings/detail-driving/word-performance.png": ["/hmi-assets/screen-images/settings-detail-driving-word-performance-a59038ca0b.avif", 266],
  "/hmi-assets/settings/detail-driving/word-snow-light.webp": ["/hmi-assets/screen-images/settings-detail-driving-word-snow-light-185ca66b0b.avif", 550],
  "/hmi-assets/settings/detail-driving/word-snow.png": ["/hmi-assets/screen-images/settings-detail-driving-word-snow-b456bcb706.avif", 274],
  "/hmi-assets/settings/detail-driving/word-sport-light.webp": ["/hmi-assets/screen-images/settings-detail-driving-word-sport-light-132d2ea32b.avif", 550],
  "/hmi-assets/settings/detail-driving/word-sport.png": ["/hmi-assets/screen-images/settings-detail-driving-word-sport-3d57b84baf.avif", 270],
  "/hmi-assets/settings/detail-light-energy/cabin-light.webp": ["/hmi-assets/screen-images/settings-detail-light-energy-cabin-light-c3a840c568.avif", 2172],
  "/hmi-assets/settings/detail-light-energy/cabin.png": ["/hmi-assets/screen-images/settings-detail-light-energy-cabin-66243af083.avif", 2400],
  "/hmi-assets/settings/detail-sound/device-fragrance.png": ["/hmi-assets/screen-images/settings-detail-sound-device-fragrance-a44639140c.avif", 288],
  "/hmi-assets/settings/detail-sound/device-fridge.png": ["/hmi-assets/screen-images/settings-detail-sound-device-fridge-34c623632b.avif", 285],
  "/hmi-assets/settings/detail-sound/device-lamp.png": ["/hmi-assets/screen-images/settings-detail-sound-device-lamp-a1b376383a.avif", 288],
  "/hmi-assets/settings/detail-sound/device-tv.png": ["/hmi-assets/screen-images/settings-detail-sound-device-tv-68c203cd61.avif", 288],
  "/hmi-assets/settings/detail-sound/device-vacuum.png": ["/hmi-assets/screen-images/settings-detail-sound-device-vacuum-b769e56eb5.avif", 288],
  "/hmi-assets/settings/detail-sound/devices-interior-light.webp": ["/hmi-assets/screen-images/settings-detail-sound-devices-interior-light-c577a7bf15.avif", 1820],
  "/hmi-assets/settings/detail-sound/devices-interior.png": ["/hmi-assets/screen-images/settings-detail-sound-devices-interior-d1b16df22b.avif", 2400],
  "/hmi-assets/settings/detail-sound/devices-shadow-light.webp": ["/hmi-assets/screen-images/settings-detail-sound-devices-shadow-light-c98aaa642e.avif", 1820],
  "/hmi-assets/settings/detail-sound/devices-shadow.png": ["/hmi-assets/screen-images/settings-detail-sound-devices-shadow-a3160965cb.avif", 2400],
  "/hmi-assets/settings/detail-sound/sound-glow.png": ["/hmi-assets/screen-images/settings-detail-sound-sound-glow-a2d3467dd0.avif", 742],
  "/hmi-assets/settings/detail-sound/sound-interior-light.webp": ["/hmi-assets/screen-images/settings-detail-sound-sound-interior-light-ca45dbc43b.avif", 1632],
  "/hmi-assets/settings/detail-sound/sound-interior.png": ["/hmi-assets/screen-images/settings-detail-sound-sound-interior-4d9c0fea49.avif", 2389],
  "/hmi-assets/settings/detail-sound/sound-wave.png": ["/hmi-assets/screen-images/settings-detail-sound-sound-wave-5675ad8f79.webp", 768]
}, m0 = _.createContext(!1);
function xn(c, u) {
  return _.useContext(m0) && u ? u : c;
}
function nl(c) {
  var u;
  return ((u = us[c]) == null ? void 0 : u[0]) ?? c;
}
function _o(c) {
  return c == null ? void 0 : c.map(([u, f]) => {
    var r;
    return `${nl(u)} ${((r = us[u]) == null ? void 0 : r[1]) ?? f}w`;
  }).join(", ");
}
function h0(c) {
  const u = `${c}?size=screen`;
  return us[u] && us[c] ? [[u, us[u][1]], [c, us[c][1]]] : void 0;
}
function p0(c) {
  return `min(${c / 19.2}vw, ${c / 10.8}vh)`;
}
function Rh(c) {
  const u = new Image();
  return u.src = nl(c), u.decode().catch((f) => {
    if (nl(c) === c) throw f;
    return u.src = c, u.decode();
  }).then(() => u);
}
const Lh = /* @__PURE__ */ new Set();
function Oh(c, u) {
  const f = navigator.connection;
  if (!(f != null && f.saveData || ["slow-2g", "2g"].includes(f == null ? void 0 : f.effectiveType)))
    for (const r of c) {
      if (Lh.has(r)) continue;
      Lh.add(r);
      const d = new Image();
      d.fetchPriority = "low";
      const m = h0(r);
      m && (d.sizes = p0(u), d.srcset = _o(m)), d.src = nl(r);
    }
}
function Le({ src: c, srcSet: u, candidates: f, designWidth: r, ...d }) {
  const m = r ? h0(c) : f;
  function p({ currentTarget: v }) {
    v.getAttribute("src") === c && !v.srcset || (v.removeAttribute("srcset"), v.src = c);
  }
  return /* @__PURE__ */ s.jsx(
    "img",
    {
      decoding: "async",
      onError: p,
      src: nl(c),
      srcSet: u ?? _o(m),
      sizes: m && r ? p0(r) : void 0,
      ...d
    }
  );
}
const _h = (c) => `/hmi-assets/bitmaps/${c}.png`, fn = (c) => `/hmi-assets/navigation-20261112/${c}.svg`, Uh = (c) => Math.max(0, Math.min(1, c || 0)), Wg = _.memo(function({ pane: u, onFeedback: f }) {
  const [r, d] = _.useState(""), [m, p] = _.useState(!0), v = xn(_h("map"), "/hmi-assets/bitmaps/map-light.webp"), g = Uh((u.width - 628) / 646), y = Uh((u.width - 1274) / 646), E = y > 0.98, x = g > 0.98;
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-navigation-pane", "data-map-full": E, children: [
    /* @__PURE__ */ s.jsx(
      Le,
      {
        className: "hmi-navigation-image",
        src: v,
        alt: "原稿地图视觉参考",
        draggable: "false",
        style: { left: -821 + 399 * g + 422 * y, top: -50 * (g - y), width: 1742 + 178 * g, height: 980 + 100 * g }
      }
    ),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-navigation-shade hmi-navigation-shade-top" }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-navigation-shade hmi-navigation-shade-bottom", style: { top: 440 + 100 * y } }),
    /* @__PURE__ */ s.jsx(
      Le,
      {
        className: "hmi-navigation-position",
        src: _h("map-position"),
        alt: "当前位置",
        draggable: "false",
        style: { left: 363 + 516 * g + 422 * y, top: 589 - 31 * g + 50 * y, width: 100 + 20 * g, height: 100 + 20 * g }
      }
    ),
    /* @__PURE__ */ s.jsxs("form", { className: "hmi-navigation-search", style: { left: 40 + 20 * g, top: 108 + 40 * g }, onSubmit: (z) => {
      z.preventDefault(), f(r.trim() ? `已输入目的地「${r.trim()}」；真实导航服务待接入。` : "请输入目的地。");
    }, children: [
      /* @__PURE__ */ s.jsx("img", { src: fn("search"), alt: "" }),
      /* @__PURE__ */ s.jsx("input", { "aria-label": "搜索目的地", placeholder: "搜索目的地", value: r, onChange: (z) => d(z.target.value) })
    ] }),
    /* @__PURE__ */ s.jsxs(
      "nav",
      {
        className: "hmi-navigation-tools",
        "aria-label": "地图工具",
        "aria-hidden": !x,
        inert: !x,
        style: { opacity: g, transform: `translateY(${20 * (1 - g)}px)` },
        children: [
          /* @__PURE__ */ s.jsxs("button", { "aria-label": "地图朝向：正北", onClick: () => f("当前地图为正北朝向；真实地图服务待接入。"), children: [
            /* @__PURE__ */ s.jsx("img", { src: fn("north"), alt: "" }),
            /* @__PURE__ */ s.jsx("span", { children: "正北" })
          ] }),
          /* @__PURE__ */ s.jsxs("button", { "aria-label": "路况显示", "aria-pressed": m, onClick: () => {
            p(!m), f(m ? "路况显示状态已关闭；实时路况服务待接入。" : "路况显示状态已开启；实时路况服务待接入。");
          }, children: [
            /* @__PURE__ */ s.jsx("img", { src: fn("traffic"), alt: "" }),
            /* @__PURE__ */ s.jsx("span", { children: "路况" })
          ] }),
          /* @__PURE__ */ s.jsxs("button", { "aria-label": "查找充电站", onClick: () => f("充电站查询入口已响应；真实地图与充电站数据待接入。"), children: [
            /* @__PURE__ */ s.jsx("img", { src: fn("charge"), alt: "" }),
            /* @__PURE__ */ s.jsx("span", { children: "充电" })
          ] }),
          /* @__PURE__ */ s.jsxs("button", { "aria-label": "地图设置", onClick: () => f("地图设置入口已响应；原稿未提供后续设置页面。"), children: [
            /* @__PURE__ */ s.jsx("img", { src: fn("settings"), alt: "" }),
            /* @__PURE__ */ s.jsx("span", { children: "设置" })
          ] })
        ]
      }
    )
  ] });
}), pi = "/hmi-assets/apps-20261112/seat/", qh = [[`${pi}seats-1724.png`, 1724], [`${pi}seats-3840.png`, 3840]], Hh = /* @__PURE__ */ new WeakMap(), Ig = [
  ["ventilation", "座椅通风"],
  ["heating", "座椅加热"],
  ["massage", "座椅按摩"],
  ["adjust", "座椅调节"]
], g0 = [
  { key: "frontRight", name: "副驾", x: 708, y: 326 },
  { key: "frontLeft", name: "主驾", x: 708, y: 700 },
  { key: "rearRight", name: "右后排", x: 1158, y: 346 },
  { key: "rearLeft", name: "左后排", x: 1158, y: 686 }
], Pg = () => Object.fromEntries(g0.map((c) => [c.key, { automatic: !1, level: 0 }]));
function go({ name: c }) {
  return /* @__PURE__ */ s.jsx("img", { src: `${pi}${c}.svg`, alt: "", draggable: "false" });
}
function e1({ settings: c, onClimate: u, onFeedback: f }) {
  const r = xn(`${pi}background.png`, `${pi}background-light.webp`), d = xn(`${pi}seats-1724.png`, `${pi}seats-light.webp`), [m, p] = _.useState(() => Hh.get(c) || Pg()), v = (x, z) => {
    p((M) => {
      const Z = { ...M, [x.key]: { ...M[x.key], ...z } };
      return c && typeof c == "object" && Hh.set(c, Z), Z;
    });
  }, g = (x) => {
    const z = !m[x.key].automatic;
    v(x, { automatic: z }), f == null || f(`${x.name}座椅自动通风${z ? "已开启" : "已关闭"}；当前为原型状态。`);
  }, y = (x) => {
    const z = (m[x.key].level + 1) % 4;
    v(x, { level: z, automatic: !1 }), f == null || f(`${x.name}座椅通风：${z ? `${z}档` : "关闭"}。`);
  }, E = (x) => f == null ? void 0 : f(`已选择${x}；该详细界面尚未接入，当前保留座椅通风页。`);
  return /* @__PURE__ */ s.jsxs("section", { className: "hmi-seat-app", "aria-label": "座椅", children: [
    /* @__PURE__ */ s.jsx(Le, { className: "hmi-seat-background", src: r, alt: "", draggable: "false" }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-seat-artwork", role: "img", "aria-label": "原稿座舱座椅示意", children: /* @__PURE__ */ s.jsx(
      Le,
      {
        src: d,
        candidates: d === qh[0][0] ? qh : void 0,
        sizes: "(min-aspect-ratio: 16/9) 159.63vh, 89.8vw",
        alt: "",
        draggable: "false",
        fetchPriority: "high"
      }
    ) }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-seat-tabs", role: "tablist", "aria-label": "舒适功能", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: u, children: "空调" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", role: "tab", "aria-selected": "true", "aria-controls": "hmi-seat-ventilation", id: "hmi-seat-tab", onClick: () => f == null ? void 0 : f("当前为座椅通风界面。"), children: "座椅" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: () => E("香氛"), children: "香氛" })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-seat-menu", role: "group", "aria-label": "座椅功能", children: Ig.map(([x, z], M) => /* @__PURE__ */ s.jsxs(
      "button",
      {
        type: "button",
        style: { top: 16 + M * 112 },
        "aria-pressed": x === "ventilation",
        onClick: () => x === "ventilation" ? f == null ? void 0 : f("可独立调节四个座椅的通风或自动通风。") : E(z),
        children: [
          /* @__PURE__ */ s.jsx("span", { className: "hmi-seat-menu-icon", children: /* @__PURE__ */ s.jsx(go, { name: x }) }),
          /* @__PURE__ */ s.jsx("span", { className: "hmi-seat-menu-label", children: z })
        ]
      },
      x
    )) }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-seat-controls", id: "hmi-seat-ventilation", role: "tabpanel", "aria-labelledby": "hmi-seat-tab", children: g0.map((x) => /* @__PURE__ */ s.jsxs("div", { className: "hmi-seat-control-pair", role: "group", "aria-label": `${x.name}座椅通风`, style: { left: x.x, top: x.y }, children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-seat-auto", "aria-label": `${x.name}座椅自动通风`, "aria-pressed": m[x.key].automatic, onClick: () => g(x), children: /* @__PURE__ */ s.jsx(go, { name: "auto" }) }),
      /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          className: "hmi-seat-level",
          "aria-label": `${x.name}座椅通风档位`,
          "aria-pressed": m[x.key].level > 0 && !m[x.key].automatic,
          "aria-description": m[x.key].automatic ? "自动模式，点击切换手动档位" : m[x.key].level ? `${m[x.key].level}档，点击切换下一档` : "关闭，点击开启1档",
          title: `${x.name}通风${m[x.key].automatic ? "：自动" : m[x.key].level ? `：${m[x.key].level}档` : "：关闭"}`,
          onClick: () => y(x),
          children: /* @__PURE__ */ s.jsx(go, { name: `fan-${m[x.key].automatic ? 0 : m[x.key].level}` })
        }
      )
    ] }, x.key)) })
  ] });
}
const ss = "/hmi-assets/apps-20261112/climate/", Yh = [18, 109.5, 201, 292.25, 384], Gc = ({ name: c, className: u = "" }) => /* @__PURE__ */ s.jsx("img", { className: u, src: `${ss}${c}.svg`, alt: "", draggable: "false" });
function t1({ store: c, snapshot: u, onSeat: f, onFeedback: r }) {
  const d = xn(`${ss}background.png`, `${ss}background-light.webp`), m = xn(`${ss}overlay.svg`, `${ss}overlay-light.webp`), [p, v] = _.useState(!0), [g, y] = _.useState(3), [E, x] = _.useState({ left: !1, right: !1 }), [z, M] = _.useState(!1), [Z, I] = _.useState(!1), [$, O] = _.useState(null), { values: U, session: te } = u;
  _.useEffect(() => {
    $ && te.temperature !== ($ === "cool" ? 16 : 30) && O(null);
  }, [te.temperature, $]);
  const le = (q) => r == null ? void 0 : r(q), J = () => {
    v((q) => !q), le(`空调${p ? "已关闭" : "已开启"}；温度保持 ${te.temperature.toFixed(1)}°。`);
  }, de = (q) => {
    const W = Math.max(1, Math.min(5, Number(q)));
    y(W), v(!0), x({ left: !1, right: !1 }), O(null), le(`空调风量已调至 ${W} 档。`);
  }, Y = (q) => {
    const W = !E[q];
    x((oe) => z ? { left: W, right: W } : { ...oe, [q]: W }), W && v(!0), O(null), le(`${q === "left" ? "主驾" : "副驾"}自动空调${W ? "已开启" : "已关闭"}。`);
  }, L = () => {
    const q = !z;
    M(q), q && x({ left: E.left, right: E.left }), le(`空调同步${q ? "已开启" : "已关闭"}。`);
  }, P = (q, W) => {
    c.toggle(q), le(`${W}${U[q] ? "已关闭" : "已开启"}。`);
  }, V = (q) => {
    const W = $ === q ? null : q;
    O(W), W && (v(!0), y(5), x({ left: !1, right: !1 }), c.setSession("temperature", W === "cool" ? 16 : 30)), le(W ? `最大制${W === "cool" ? "冷" : "热"}已开启，温度与底栏同步。` : "已退出最大制冷/制热。");
  }, B = (q, W, oe, Se, k) => /* @__PURE__ */ s.jsx(
    "button",
    {
      type: "button",
      className: "hmi-climate-icon-button",
      style: { left: k },
      "aria-label": W,
      "aria-pressed": !!oe,
      onClick: Se,
      children: /* @__PURE__ */ s.jsx(Gc, { name: q })
    }
  );
  return /* @__PURE__ */ s.jsxs("section", { className: "hmi-climate-app", "aria-label": "空调", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-climate-artwork", "aria-hidden": "true", children: [
      /* @__PURE__ */ s.jsx(Le, { className: "hmi-climate-background", src: d, designWidth: 1920, alt: "", draggable: "false", fetchPriority: "high" }),
      ["foot", "face", "windshield"].map((q) => /* @__PURE__ */ s.jsx(Le, { className: "hmi-climate-airflow", style: { opacity: p ? 0.8 : 0 }, src: `${ss}${q}.png`, designWidth: 1920, alt: "", draggable: "false" }, q)),
      /* @__PURE__ */ s.jsx(Le, { className: "hmi-climate-overlay", src: m, alt: "", draggable: "false" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-climate-tabs", role: "tablist", "aria-label": "舒适功能", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", role: "tab", "aria-selected": "true", "aria-controls": "hmi-climate-controls", id: "hmi-climate-tab", onClick: () => le("当前为空调界面。"), children: "空调" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: f, children: "座椅" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", role: "tab", "aria-selected": "false", onClick: () => le("香氛详细界面尚未接入；可使用下方香氛开关。"), children: "香氛" })
    ] }),
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-climate-vehicle hmi-climate-glass", "aria-label": "空调设置", onClick: () => le("空调设置展开界面尚未接入。"), children: /* @__PURE__ */ s.jsx(Gc, { name: "vehicle" }) }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-climate-air-quality", "aria-label": "原稿示意空气质量，PM2.5 为13", children: [
      /* @__PURE__ */ s.jsx("span", { children: "PM2.5" }),
      /* @__PURE__ */ s.jsx("strong", { children: "13" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { id: "hmi-climate-controls", role: "tabpanel", "aria-labelledby": "hmi-climate-tab", children: [
      /* @__PURE__ */ s.jsx(Gc, { name: "fan", className: "hmi-climate-fan-icon" }),
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-climate-fan-track hmi-climate-glass", children: [
        /* @__PURE__ */ s.jsx("div", { className: "hmi-climate-fan-fill", style: { width: p ? Yh[g - 1] + 12 : 0 } }),
        Yh.map((q, W) => /* @__PURE__ */ s.jsx("i", { className: p && W === g - 1 ? "is-current" : "", style: { left: q, visibility: p && W < g - 1 ? "hidden" : "visible" } }, W)),
        /* @__PURE__ */ s.jsx("input", { "aria-label": "空调风量", "aria-valuetext": p ? `${g}档` : "空调已关闭，调节风量可开启", type: "range", min: "1", max: "5", step: "1", value: g, onChange: (q) => de(q.target.value) })
      ] }),
      /* @__PURE__ */ s.jsx("output", { className: "hmi-climate-fan-value", "aria-live": "polite", children: p ? g : 0 }),
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-climate-toolbar", children: [
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 0 }, "aria-label": "主驾空调同步", "aria-pressed": z, onClick: L, children: "同步" }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 200 }, "aria-label": "主驾自动空调", "aria-pressed": E.left, onClick: () => Y("left"), children: "自动" }),
        /* @__PURE__ */ s.jsxs("div", { className: "hmi-climate-icon-group hmi-climate-glass", style: { left: 400 }, role: "group", "aria-label": "除雾与循环", children: [
          B("rear-defog", "后挡风除雾", U.climateRearDefog, () => P("climateRearDefog", "后挡风除雾"), 40),
          B("front-defog", "前挡风除雾", U.climateFrontDefog, () => P("climateFrontDefog", "前挡风除雾"), 138),
          B("recirc", "内循环", Z, () => {
            I(!Z), le(`内循环${Z ? "已关闭" : "已开启"}。`);
          }, 236)
        ] }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-climate-power hmi-climate-glass", "aria-label": "空调电源", "aria-pressed": p, "data-off": !p, onClick: J, children: /* @__PURE__ */ s.jsx(Gc, { name: "power" }) }),
        /* @__PURE__ */ s.jsxs("div", { className: "hmi-climate-icon-group hmi-climate-glass", style: { left: 914 }, role: "group", "aria-label": "制冷制热与香氛", children: [
          B("maxcool", "最大制冷", $ === "cool", () => V("cool"), 40),
          B("maxheat", "最大制热", $ === "heat", () => V("heat"), 138),
          B("fragrance", "香氛开关", U.fragrancePower, () => P("fragrancePower", "香氛"), 236)
        ] }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 1288 }, "aria-label": "副驾自动空调", "aria-pressed": E.right, onClick: () => Y("right"), children: "自动" }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-climate-text-button hmi-climate-glass", style: { left: 1488 }, "aria-label": "副驾空调同步", "aria-pressed": z, onClick: L, children: "同步" })
      ] })
    ] })
  ] });
}
const a1 = /* @__PURE__ */ JSON.parse('{"dock-settings":{"name":"车辆设置","category":"dock","symbolID":"941BD5D6-556F-4A9E-9FD1-20793E26223E","sourceSymbolName":"首页/dock/icon/设置","sourceMasterLayerId":"C00AEBCD-235E-40DF-BFF7-306E43759ABC","sourceInstanceLayerId":"009AD800-A16B-4028-B407-E16DB3169044","nativeSize":[56,56],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"1116C118-8A23-4361-85D9-DD09FD8A2E1A","archiveRef":"images/cca12c120cf619285fd067d72103412ff14d831e.png","pixelSize":[1000,1000],"nativeLayerSize":[56,56],"sha256":"71003c36419dca5e4448000c967d0d54a8637306185097b98e54b673ecce253e"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/dock-settings@4x.png","size":[224,224],"scale":4,"bytes":25591,"colorProfile":"Display P3","sha256":"31b63fdee5a0cbd6ff92dff711e0bb7d2b12937b69a7a9d255b1d03cb32d6172"},"8":{"url":"/hmi-assets/apps/dock-settings@8x.png","size":[448,448],"scale":8,"bytes":72013,"colorProfile":"Display P3","sha256":"b0c30fd52a1fa839bac22243ec43ceae645851dcb406bc917046019ebf0250bf"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-settings@4x.png","srcSet":"/hmi-assets/apps/dock-settings@4x.png 4x, /hmi-assets/apps/dock-settings@8x.png 8x"},"dock-navigation":{"name":"导航","category":"dock","symbolID":"BA118CA5-5B6D-4170-95A5-64C0E64B9DBB","sourceSymbolName":"首页/dock/icon/导航","sourceMasterLayerId":"3A23AC17-A8F5-4FDE-856D-E69F94C4A4CB","sourceInstanceLayerId":"6A06EE1E-0F7D-42BA-9688-1F79587D45E7","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":11,"variants":{"4":{"url":"/hmi-assets/apps/dock-navigation@4x.png","size":[224,224],"scale":4,"bytes":26642,"colorProfile":"Display P3","sha256":"01dcc63f9308e6e4bfa932ee5e1f53be50a90cfebe10550fa2686330c1b72d57"},"8":{"url":"/hmi-assets/apps/dock-navigation@8x.png","size":[448,448],"scale":8,"bytes":75454,"colorProfile":"Display P3","sha256":"8575ca89a6a3145e4c3a7f52f7a36cb6b9817311233a9e0e4573f416c3575aa1"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-navigation@4x.png","srcSet":"/hmi-assets/apps/dock-navigation@4x.png 4x, /hmi-assets/apps/dock-navigation@8x.png 8x"},"dock-360":{"name":"360全景","category":"dock","symbolID":"6477060D-1E4D-48AE-AEA9-DA77A2890256","sourceSymbolName":"首页/dock/icon/360","sourceMasterLayerId":"163455B2-E48D-44C0-ADC9-AB9BCF147C23","sourceInstanceLayerId":"D87B9023-6541-432E-B987-C36A129CCD63","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":22,"variants":{"4":{"url":"/hmi-assets/apps/dock-360@4x.png","size":[224,224],"scale":4,"bytes":38777,"colorProfile":"Display P3","sha256":"0f83697ceb8df399049e3843d90f942d3af0cc5d83de94bbc437b0edf2c8a1e3"},"8":{"url":"/hmi-assets/apps/dock-360@8x.png","size":[448,448],"scale":8,"bytes":118539,"colorProfile":"Display P3","sha256":"d9421917821ab2432defbf374b5e356e17f9752faf644c6afc6855de63dd1e45"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-360@4x.png","srcSet":"/hmi-assets/apps/dock-360@4x.png 4x, /hmi-assets/apps/dock-360@8x.png 8x"},"dock-qq-music":{"name":"QQ音乐","category":"dock","symbolID":"ADE0DF51-5487-426D-8C46-252E17F36DC0","sourceSymbolName":"首页/dock/icon/QQ音乐","sourceMasterLayerId":"C3D61FEA-8492-4813-8140-AD66D690AFFC","sourceInstanceLayerId":"CD58ED0B-6BAA-4D35-9FF0-412E26CB0987","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":5,"variants":{"4":{"url":"/hmi-assets/apps/dock-qq-music@4x.png","size":[224,224],"scale":4,"bytes":12132,"colorProfile":"Display P3","sha256":"0cc3c417209a19f1adf73a1e7d98462859224cbbf7e9afdbc58b7658eb332509"},"8":{"url":"/hmi-assets/apps/dock-qq-music@8x.png","size":[448,448],"scale":8,"bytes":26606,"colorProfile":"Display P3","sha256":"f1048df0676157c8e3704b795bd7179af5ee1a0750805f8b094bd29a38a8b588"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-qq-music@4x.png","srcSet":"/hmi-assets/apps/dock-qq-music@4x.png 4x, /hmi-assets/apps/dock-qq-music@8x.png 8x"},"dock-weather":{"name":"天气","category":"dock","symbolID":"491D6CFD-3BFB-4818-896D-6DE17401B5D5","sourceSymbolName":"首页/dock/icon/天气","sourceMasterLayerId":"A926EA74-86B8-4CC2-B942-07F88D4FF8E1","sourceInstanceLayerId":"5570B04A-60D3-4BF6-82A9-DF6C20A80205","nativeSize":[56,56],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"A1341AA1-98A2-420C-879C-BF62BCA939E4","archiveRef":"images/8467a77d90e963e38f1947b75cdd5add8e70aa81.png","pixelSize":[1000,1000],"nativeLayerSize":[56,56],"sha256":"eb7867a51b70bb9c48f36c10b8daf3be16a14408e7e67d3b4c275d34d30ac747"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/dock-weather@4x.png","size":[224,224],"scale":4,"bytes":19032,"colorProfile":"Display P3","sha256":"f2420df95baf567a84c56353f69fa95fcded87ded789c5398db77ba6c5b1541c"},"8":{"url":"/hmi-assets/apps/dock-weather@8x.png","size":[448,448],"scale":8,"bytes":50742,"colorProfile":"Display P3","sha256":"5aab6eaaab8b5e6ed880aa4e93de206e05777b0a47f8bb3ffbe5387c9542ced7"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-weather@4x.png","srcSet":"/hmi-assets/apps/dock-weather@4x.png 4x, /hmi-assets/apps/dock-weather@8x.png 8x"},"dock-apps":{"name":"应用中心","category":"dock","symbolID":"AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4","sourceSymbolName":"首页/dock/icon/融合","sourceMasterLayerId":"0FD87AF1-C496-41DD-A1AF-BA33DEB88C3F","sourceInstanceLayerId":"BCE75B5E-A04E-4992-B41B-1B805690EB07","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":28,"variants":{"4":{"url":"/hmi-assets/apps/dock-apps@4x.png","size":[224,224],"scale":4,"bytes":25970,"colorProfile":"Display P3","sha256":"0509973e40ec7b590f7d55093a39ad3eccb3e4aed9c5dcdaf654219d7f8a6ea7"},"8":{"url":"/hmi-assets/apps/dock-apps@8x.png","size":[448,448],"scale":8,"bytes":69915,"colorProfile":"Display P3","sha256":"5ef15396b8db5ea60bf9e50e6e821725dee94372e9af76dc337d501c629b4ab0"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/dock-apps@4x.png","srcSet":"/hmi-assets/apps/dock-apps@4x.png 4x, /hmi-assets/apps/dock-apps@8x.png 8x"},"media-qq-music":{"name":"QQ音乐品牌","category":"media","symbolID":"C42661EE-6C64-4E2D-A496-E1057D4C49D7","sourceSymbolName":"icon/图标库/听服务/QQ音乐","sourceMasterLayerId":"39FD11F4-41AD-4A67-BBAD-8517E43F5D3F","sourceInstanceLayerId":"5EE85545-800C-4444-BEB4-05F5912B67EB","nativeSize":[40,40],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":4,"variants":{"4":{"url":"/hmi-assets/apps/media-qq-music@4x.png","size":[160,160],"scale":4,"bytes":7637,"colorProfile":"Display P3","sha256":"d5fb4085fb1094ad91e842c4aeccfe9b89677bc189f2ea4473dc1a0de8d56830"},"8":{"url":"/hmi-assets/apps/media-qq-music@8x.png","size":[320,320],"scale":8,"bytes":16486,"colorProfile":"Display P3","sha256":"dd2029bb8aec0370b8ab482d626b8d297a24f664d1db26e3acf2a6456a15c0aa"}},"runtimeStatus":"replacement-for-existing-icon","url":"/hmi-assets/apps/media-qq-music@4x.png","srcSet":"/hmi-assets/apps/media-qq-music@4x.png 4x, /hmi-assets/apps/media-qq-music@8x.png 8x"},"center-settings":{"name":"设置","category":"app-center","symbolID":"6546099E-70B8-4AA7-B660-C44A07CE833E","sourceSymbolName":"首页/应用中心图标/设置","sourceMasterLayerId":"90769081-BB8E-418B-B0AA-50CDD1030E7A","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"F882E690-370D-4BDE-867A-420DB1B705D7","archiveRef":"images/6e310096ed3271a0a0d7b1ddc1fedc53633a10e3.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"55c498ea364274d094d8fde285608f3455652a05880ee96d6d23080c86bec813"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-settings@4x.png","size":[400,400],"scale":4,"bytes":59694,"colorProfile":"Display P3","sha256":"9872f1bc8c5b1ae5f0b83aa491aa698a2c590c829d4a30dc8f38e4e9d5a28452"},"8":{"url":"/hmi-assets/apps/center-settings@8x.png","size":[800,800],"scale":8,"bytes":180425,"colorProfile":"Display P3","sha256":"c897adb61adfe5bc64066bbe9448a343a85c1a5d4f38481f474b1c8d9d8f9078"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":0},"url":"/hmi-assets/apps/center-settings@4x.png","srcSet":"/hmi-assets/apps/center-settings@4x.png 4x, /hmi-assets/apps/center-settings@8x.png 8x"},"center-navigation":{"name":"导航","category":"app-center","symbolID":"3483D304-7F38-4B9B-B286-33AD42CF3E0B","sourceSymbolName":"首页/应用中心图标/导航","sourceMasterLayerId":"B7D5723D-F39F-4C4A-802C-76320704305E","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":10,"variants":{"4":{"url":"/hmi-assets/apps/center-navigation@4x.png","size":[400,400],"scale":4,"bytes":63821,"colorProfile":"Display P3","sha256":"26fcd781249bfcd1d762d44cc08d25a6e93baf40cb7b8b4a567bdb97e96317e1"},"8":{"url":"/hmi-assets/apps/center-navigation@8x.png","size":[800,800],"scale":8,"bytes":190206,"colorProfile":"Display P3","sha256":"8fec5e5f0efe6175cf116bb937810610551305a16bbd3a40e8e88d9a382b24b3"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":1},"url":"/hmi-assets/apps/center-navigation@4x.png","srcSet":"/hmi-assets/apps/center-navigation@4x.png 4x, /hmi-assets/apps/center-navigation@8x.png 8x"},"center-phone":{"name":"电话","category":"app-center","symbolID":"DA1ADD93-702C-4BAA-AC00-388CBDA6692D","sourceSymbolName":"首页/应用中心图标/电话","sourceMasterLayerId":"09DB8646-9367-43EC-9BD3-FEDA15AFBD59","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"5A607305-2B21-4A87-BD38-E7C43FDF02F5","archiveRef":"images/ab968d0e81d011f779fa9af1278e4a754d3288ce.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"42dfaa6993ab59fae78b6e5bedf28dbfdbc17baaefcab0315e8fff1252c554f2"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-phone@4x.png","size":[400,400],"scale":4,"bytes":25477,"colorProfile":"Display P3","sha256":"cf49c26d72dcfd77f256933370f5c3c5da0cf5e8c5c7f9fb8712551fd1b8c10c"},"8":{"url":"/hmi-assets/apps/center-phone@8x.png","size":[800,800],"scale":8,"bytes":70031,"colorProfile":"Display P3","sha256":"d4512e40d65fde54dab0a9b686d9f5e227bb4ffa4c8a133331c472ed31bcc004"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":2},"url":"/hmi-assets/apps/center-phone@4x.png","srcSet":"/hmi-assets/apps/center-phone@4x.png 4x, /hmi-assets/apps/center-phone@8x.png 8x"},"center-weather":{"name":"天气","category":"app-center","symbolID":"89670628-F628-4BC4-99EC-9E5C013208AB","sourceSymbolName":"首页/应用中心图标/天气","sourceMasterLayerId":"11434DAA-9526-46C7-A896-4F22C79474E7","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"5E03D3E2-D4AC-4E0E-896C-5C7BD6DA75FF","archiveRef":"images/3c253d0a2e7c1375e691eec71a054ae5e3310baa.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"cdd81bcc5aef11ac7ead546d592ec8cc294dd5a7a0cdc9296fa62b4cd6b56968"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-weather@4x.png","size":[400,400],"scale":4,"bytes":42023,"colorProfile":"Display P3","sha256":"7af3363f93824e0b068dbdbb4011243639bd78bfad0a396b873ee945e49b0519"},"8":{"url":"/hmi-assets/apps/center-weather@8x.png","size":[800,800],"scale":8,"bytes":115815,"colorProfile":"Display P3","sha256":"71cfa585a77527709ae08cf691e009a976ca208269d26a9fd71529b5bf54215b"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":3},"url":"/hmi-assets/apps/center-weather@4x.png","srcSet":"/hmi-assets/apps/center-weather@4x.png 4x, /hmi-assets/apps/center-weather@8x.png 8x"},"center-album":{"name":"相册","category":"app-center","symbolID":"B8F1A305-CCE7-4253-B82B-3E5493355702","sourceSymbolName":"首页/应用中心图标/相册","sourceMasterLayerId":"40405BB6-27D9-4A1F-A635-DF97BF00576E","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"39CF9EE9-5780-468B-BD6D-6435940F17BC","archiveRef":"images/f625b6380f3a539ba325952ba2e834bb10baf712.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"bdf9aaa9e7e2a8230af3f8d0d6db3e00ef1ef08b7a5a7ac9c948e0211eab1cc6"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-album@4x.png","size":[400,400],"scale":4,"bytes":90600,"colorProfile":"Display P3","sha256":"cf5a4ac64e6b312f9e12f8a9e1fa2f4576f41b51fa1394fd2b3322329c9b3b82"},"8":{"url":"/hmi-assets/apps/center-album@8x.png","size":[800,800],"scale":8,"bytes":280318,"colorProfile":"Display P3","sha256":"b859d6ebdd38dc0843bcd948914ebc1dac62fcb96762acf6f079a26fd5a44a12"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":4},"url":"/hmi-assets/apps/center-album@4x.png","srcSet":"/hmi-assets/apps/center-album@4x.png 4x, /hmi-assets/apps/center-album@8x.png 8x"},"center-energy":{"name":"能量中心","category":"app-center","symbolID":"7EA5D0F1-5E42-4D05-9BE8-4F06F1320AA1","sourceSymbolName":"首页/应用中心图标/能量中心","sourceMasterLayerId":"80FE737E-56A3-46A2-BD68-DEEB8BCBAA60","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"F96F2BDE-A9FE-4382-978B-3CF13A8E8A15","archiveRef":"images/67c0e5776f83828c81c1a5a4b6a906b4b7f2943c.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"d4bbd19931e544b05531948d696799012a52d971fd1f1c63b03e5d0f439dcae5"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-energy@4x.png","size":[400,400],"scale":4,"bytes":27353,"colorProfile":"Display P3","sha256":"46c5131d6f9b87f264d649b0ac43bd5eaf4cb64c0c7b6b894e9aa676a879b78f"},"8":{"url":"/hmi-assets/apps/center-energy@8x.png","size":[800,800],"scale":8,"bytes":74939,"colorProfile":"Display P3","sha256":"011c715958889122cde00614a950919769006420925d68d2ecfd6097b490be4a"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":0},"url":"/hmi-assets/apps/center-energy@4x.png","srcSet":"/hmi-assets/apps/center-energy@4x.png 4x, /hmi-assets/apps/center-energy@8x.png 8x"},"center-karaoke":{"name":"全民K歌","category":"app-center","symbolID":"7E348343-BE96-47BD-A776-1542243A99A7","sourceSymbolName":"首页/应用中心图标/全民K歌","sourceMasterLayerId":"D453C095-22C9-4927-9362-BB272CB4310C","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"1841D042-B6B3-4156-B597-E4951EB1B77B","archiveRef":"images/b346c43edaf1f052d1768392724101216fe52495.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"b912902d6942e4c4f79f586cdfd1c61567cb9debfc798d314573b5730b009022"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-karaoke@4x.png","size":[400,400],"scale":4,"bytes":62656,"colorProfile":"Display P3","sha256":"690f171473257af08600ef3c0745b2365948380120cf6bc137dd6dce2123ed08"},"8":{"url":"/hmi-assets/apps/center-karaoke@8x.png","size":[800,800],"scale":8,"bytes":167820,"colorProfile":"Display P3","sha256":"9a3f7da69e546470d1c09092e450dccffb7d79f05670ee50d63423ef598a4a34"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":1},"url":"/hmi-assets/apps/center-karaoke@4x.png","srcSet":"/hmi-assets/apps/center-karaoke@4x.png 4x, /hmi-assets/apps/center-karaoke@8x.png 8x"},"center-driving-assist":{"name":"全域智驾","category":"app-center","symbolID":"82F87378-7131-415F-8F5F-4D0E12CBD456","sourceSymbolName":"首页/应用中心图标/全域智驾","sourceMasterLayerId":"75B38FDC-6E39-4D03-84A1-95C7346BF068","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"0C9B0BE2-5760-4DB6-AFB3-14ABE13092A3","archiveRef":"images/7b8fe87cb77057cf16e859a0311d9a0de17a9984.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"a94dc9a2c65d78e1102f4d49b2fbddadfad0ee8e66c5ec2d69d39de2bad1311a"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-driving-assist@4x.png","size":[400,400],"scale":4,"bytes":92386,"colorProfile":"Display P3","sha256":"b07b4fc5cac90ed106204219e34f7cf750cf6edf341c3ad641d4bed6e0a5237e"},"8":{"url":"/hmi-assets/apps/center-driving-assist@8x.png","size":[800,800],"scale":8,"bytes":293738,"colorProfile":"Display P3","sha256":"bb26406329cbbd12fc4e3c242e0f3203fcdd00e67ad5e80c31b8b49b91ee1469"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":2},"url":"/hmi-assets/apps/center-driving-assist@4x.png","srcSet":"/hmi-assets/apps/center-driving-assist@4x.png 4x, /hmi-assets/apps/center-driving-assist@8x.png 8x"},"center-games":{"name":"游戏大厅","category":"app-center","symbolID":"4624BD47-8803-4A1F-A1DB-1C2B83EF3CD0","sourceSymbolName":"首页/应用中心图标/游戏大厅","sourceMasterLayerId":"B96FEE68-5F09-4D83-8532-AAA032B7B761","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"13ABBADC-8DAD-49A2-AEC7-9E886EF0AD7E","archiveRef":"images/db152416f209c02ad7b2366342581b5604aef205.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"6c799ef5a6692299aed97af0d610ae4fc4638a4636122793cc365f395bab5d33"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-games@4x.png","size":[400,400],"scale":4,"bytes":70827,"colorProfile":"Display P3","sha256":"12aea92b3de3604e059b91fe1193afa13852007ed349c9daa0ee2d99b6c244e3"},"8":{"url":"/hmi-assets/apps/center-games@8x.png","size":[800,800],"scale":8,"bytes":211617,"colorProfile":"Display P3","sha256":"fc5f3909d02e86c2a71850c2c75a73d796c8bdf339279920aea96949b0f4b7eb"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":3},"url":"/hmi-assets/apps/center-games@4x.png","srcSet":"/hmi-assets/apps/center-games@4x.png 4x, /hmi-assets/apps/center-games@8x.png 8x"},"center-netease-music":{"name":"网易云音乐","category":"app-center","symbolID":"7141A2BF-2105-476B-9C0D-EFF6BEBAC60A","sourceSymbolName":"首页/应用中心图标/网易云音乐","sourceMasterLayerId":"1B474B63-946B-4CBB-86BA-4AA13121A246","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"279C4F8A-91B0-4450-90A0-BE464241831E","archiveRef":"images/542db066c88b2a486fdb7b62372fb81a847b7614.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"a626d04ec480c3935b1be487cf228347a7e9fb50ced9a7086f94bb01d97dbb7d"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-netease-music@4x.png","size":[400,400],"scale":4,"bytes":60137,"colorProfile":"Display P3","sha256":"019cdd20162b9d42ab3d60b7bf39eefb72c5505da907fb6c7cfc7cab7fa40985"},"8":{"url":"/hmi-assets/apps/center-netease-music@8x.png","size":[800,800],"scale":8,"bytes":184634,"colorProfile":"Display P3","sha256":"8b88ccacb9ea57e6fac23556a3420d16c125d160422439011baee476e293a0b9"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":4},"url":"/hmi-assets/apps/center-netease-music@4x.png","srcSet":"/hmi-assets/apps/center-netease-music@4x.png 4x, /hmi-assets/apps/center-netease-music@8x.png 8x"},"center-qq-music":{"name":"QQ音乐","category":"app-center","symbolID":"43402E51-DE44-44BD-9C81-D164155E6D7F","sourceSymbolName":"首页/应用中心图标/QQ音乐","sourceMasterLayerId":"D9A5CD48-158F-4D14-AF76-05A127CD05A4","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"4E3CBD72-C853-4053-85B0-80FF67216A56","archiveRef":"images/6e1ad8ca362b383d70d200a76b99e80e30ce2a98.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"332ba19cbec87c5e5990777e849687c437e0d747e7964d6990fcc431d6a3129a"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-qq-music@4x.png","size":[400,400],"scale":4,"bytes":32048,"colorProfile":"Display P3","sha256":"a5faa0273b7c2c9ced9eddb5529bc1c5557b228672224f57dabce7a43c8698f2"},"8":{"url":"/hmi-assets/apps/center-qq-music@8x.png","size":[800,800],"scale":8,"bytes":74579,"colorProfile":"Display P3","sha256":"86b9c488a7d9c3871c63bb8f7563fdcd2fbe800ab4b566db02022a6552b70d3a"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":0},"url":"/hmi-assets/apps/center-qq-music@4x.png","srcSet":"/hmi-assets/apps/center-qq-music@4x.png 4x, /hmi-assets/apps/center-qq-music@8x.png 8x"},"center-scene-mode":{"name":"情景模式","category":"app-center","symbolID":"D1881AF3-BFC3-496B-8A31-3C501FB70AB6","sourceSymbolName":"首页/应用中心图标/情景模式","sourceMasterLayerId":"C167A7D7-9BC2-48FD-AFF4-CEAB12771AF7","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"834652B9-E088-4177-A45C-F81A680A4663","archiveRef":"images/bdc0d0e5b124f48c85b5dbea2658e796ded0b3df.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"8f2e4f1d2d1f1792be25e9af711ea05faa30b73cd52ae49cf553f6b047134c60"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-scene-mode@4x.png","size":[400,400],"scale":4,"bytes":62108,"colorProfile":"Display P3","sha256":"061a52565d0b24b93866476d9209c2e854301a7e0378e4943e180277c0134c10"},"8":{"url":"/hmi-assets/apps/center-scene-mode@8x.png","size":[800,800],"scale":8,"bytes":187719,"colorProfile":"Display P3","sha256":"9d2bc3b3b8a846d64ebb7d65bdff715d0d2dfe9fe2f1aa496e1d4c8fce6e7e74"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":1},"url":"/hmi-assets/apps/center-scene-mode@4x.png","srcSet":"/hmi-assets/apps/center-scene-mode@4x.png 4x, /hmi-assets/apps/center-scene-mode@8x.png 8x"},"center-360":{"name":"360全景","category":"app-center","symbolID":"9F73E896-A87C-4FC1-AF81-4D7366C2621F","sourceSymbolName":"首页/应用中心图标/360","sourceMasterLayerId":"E1B0804F-D5B7-4956-A5DE-9321FABD5C21","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"107DF804-D86E-4117-8309-C0D0736A4729","archiveRef":"images/f77814ed41639fd32a48b8cbc911134c0b461e41.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"c865de5a2385a4dd69690be778fb3575caf321b18c3b1c9ab5457c14f765361d"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-360@4x.png","size":[400,400],"scale":4,"bytes":57910,"colorProfile":"Display P3","sha256":"0ae8e9479c354c0a0c8247dd427fa81ea71c03820ac7520c02221e8352f98539"},"8":{"url":"/hmi-assets/apps/center-360@8x.png","size":[800,800],"scale":8,"bytes":156173,"colorProfile":"Display P3","sha256":"21eac315015577f2251fd14bd133e9d2a660358411821fbefd58cd97cdee3881"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":2},"url":"/hmi-assets/apps/center-360@4x.png","srcSet":"/hmi-assets/apps/center-360@4x.png 4x, /hmi-assets/apps/center-360@8x.png 8x"},"center-wechat":{"name":"微信","category":"app-center","symbolID":"9621B9D7-DB91-4639-BDF7-C09DE44216C2","sourceSymbolName":"首页/应用中心图标/微信","sourceMasterLayerId":"D16FC9C4-CB0F-4110-BB28-1E7D3925071C","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"4A688346-6931-4620-B081-6E60EB28DAE5","archiveRef":"images/34967030284b0c892a5772a5b7b4b46e69a356e0.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"967e7ffedb62ff53f36fb2b6eb46d6ad9fce86d29e873859239d0db746961d61"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-wechat@4x.png","size":[400,400],"scale":4,"bytes":31849,"colorProfile":"Display P3","sha256":"c4078664c5d30adbb4542ad9db8b24da6990b6397b2922a398051c257afb3d3d"},"8":{"url":"/hmi-assets/apps/center-wechat@8x.png","size":[800,800],"scale":8,"bytes":83223,"colorProfile":"Display P3","sha256":"5bfb3785e30a35801f4e5b151574fa03eeb4d856c3579a57945f31214019e3ac"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":3},"url":"/hmi-assets/apps/center-wechat@4x.png","srcSet":"/hmi-assets/apps/center-wechat@4x.png 4x, /hmi-assets/apps/center-wechat@8x.png 8x"},"center-dashcam":{"name":"行车记录仪","category":"app-center","symbolID":"6E42A1E5-358D-4027-9308-922281979D68","sourceSymbolName":"首页/应用中心图标/行车记录仪","sourceMasterLayerId":"628782C4-281C-4F22-8A94-59DD69794795","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"02E91D80-3728-45B4-BFEB-9A6A71BBC0B3","archiveRef":"images/d05f2f460a56bd3302aac711172909fc9842cb38.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"7a551ac7d51b44383e4916658812809dfad781ef3007a7e3e5e7d2c2c2421afa"}],"vectorLayerCount":0,"variants":{"4":{"url":"/hmi-assets/apps/center-dashcam@4x.png","size":[400,400],"scale":4,"bytes":73804,"colorProfile":"Display P3","sha256":"f6fbbce70c62a4c1d913a66a0213a2406ba304bfa1025198d7de29608b769a3a"},"8":{"url":"/hmi-assets/apps/center-dashcam@8x.png","size":[800,800],"scale":8,"bytes":247568,"colorProfile":"Display P3","sha256":"8583245ce50604e1a8b7882109b189f1090caa927e3295dbfeac2c9a175e17fc"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":4},"url":"/hmi-assets/apps/center-dashcam@4x.png","srcSet":"/hmi-assets/apps/center-dashcam@4x.png 4x, /hmi-assets/apps/center-dashcam@8x.png 8x"}}'), l1 = { "941BD5D6-556F-4A9E-9FD1-20793E26223E": { name: "dock-settings", url: "/hmi-assets/apps/dock-settings@4x.png", srcSet: "/hmi-assets/apps/dock-settings@4x.png 4x, /hmi-assets/apps/dock-settings@8x.png 8x", nativeSize: [56, 56] }, "BA118CA5-5B6D-4170-95A5-64C0E64B9DBB": { name: "dock-navigation", url: "/hmi-assets/apps/dock-navigation@4x.png", srcSet: "/hmi-assets/apps/dock-navigation@4x.png 4x, /hmi-assets/apps/dock-navigation@8x.png 8x", nativeSize: [56, 56] }, "6477060D-1E4D-48AE-AEA9-DA77A2890256": { name: "dock-360", url: "/hmi-assets/apps/dock-360@4x.png", srcSet: "/hmi-assets/apps/dock-360@4x.png 4x, /hmi-assets/apps/dock-360@8x.png 8x", nativeSize: [56, 56] }, "ADE0DF51-5487-426D-8C46-252E17F36DC0": { name: "dock-qq-music", url: "/hmi-assets/apps/dock-qq-music@4x.png", srcSet: "/hmi-assets/apps/dock-qq-music@4x.png 4x, /hmi-assets/apps/dock-qq-music@8x.png 8x", nativeSize: [56, 56] }, "491D6CFD-3BFB-4818-896D-6DE17401B5D5": { name: "dock-weather", url: "/hmi-assets/apps/dock-weather@4x.png", srcSet: "/hmi-assets/apps/dock-weather@4x.png 4x, /hmi-assets/apps/dock-weather@8x.png 8x", nativeSize: [56, 56] }, "AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4": { name: "dock-apps", url: "/hmi-assets/apps/dock-apps@4x.png", srcSet: "/hmi-assets/apps/dock-apps@4x.png 4x, /hmi-assets/apps/dock-apps@8x.png 8x", nativeSize: [56, 56] }, "C42661EE-6C64-4E2D-A496-E1057D4C49D7": { name: "media-qq-music", url: "/hmi-assets/apps/media-qq-music@4x.png", srcSet: "/hmi-assets/apps/media-qq-music@4x.png 4x, /hmi-assets/apps/media-qq-music@8x.png 8x", nativeSize: [40, 40] }, "6546099E-70B8-4AA7-B660-C44A07CE833E": { name: "center-settings", url: "/hmi-assets/apps/center-settings@4x.png", srcSet: "/hmi-assets/apps/center-settings@4x.png 4x, /hmi-assets/apps/center-settings@8x.png 8x", nativeSize: [100, 100] }, "3483D304-7F38-4B9B-B286-33AD42CF3E0B": { name: "center-navigation", url: "/hmi-assets/apps/center-navigation@4x.png", srcSet: "/hmi-assets/apps/center-navigation@4x.png 4x, /hmi-assets/apps/center-navigation@8x.png 8x", nativeSize: [100, 100] }, "DA1ADD93-702C-4BAA-AC00-388CBDA6692D": { name: "center-phone", url: "/hmi-assets/apps/center-phone@4x.png", srcSet: "/hmi-assets/apps/center-phone@4x.png 4x, /hmi-assets/apps/center-phone@8x.png 8x", nativeSize: [100, 100] }, "89670628-F628-4BC4-99EC-9E5C013208AB": { name: "center-weather", url: "/hmi-assets/apps/center-weather@4x.png", srcSet: "/hmi-assets/apps/center-weather@4x.png 4x, /hmi-assets/apps/center-weather@8x.png 8x", nativeSize: [100, 100] }, "B8F1A305-CCE7-4253-B82B-3E5493355702": { name: "center-album", url: "/hmi-assets/apps/center-album@4x.png", srcSet: "/hmi-assets/apps/center-album@4x.png 4x, /hmi-assets/apps/center-album@8x.png 8x", nativeSize: [100, 100] }, "7EA5D0F1-5E42-4D05-9BE8-4F06F1320AA1": { name: "center-energy", url: "/hmi-assets/apps/center-energy@4x.png", srcSet: "/hmi-assets/apps/center-energy@4x.png 4x, /hmi-assets/apps/center-energy@8x.png 8x", nativeSize: [100, 100] }, "7E348343-BE96-47BD-A776-1542243A99A7": { name: "center-karaoke", url: "/hmi-assets/apps/center-karaoke@4x.png", srcSet: "/hmi-assets/apps/center-karaoke@4x.png 4x, /hmi-assets/apps/center-karaoke@8x.png 8x", nativeSize: [100, 100] }, "82F87378-7131-415F-8F5F-4D0E12CBD456": { name: "center-driving-assist", url: "/hmi-assets/apps/center-driving-assist@4x.png", srcSet: "/hmi-assets/apps/center-driving-assist@4x.png 4x, /hmi-assets/apps/center-driving-assist@8x.png 8x", nativeSize: [100, 100] }, "4624BD47-8803-4A1F-A1DB-1C2B83EF3CD0": { name: "center-games", url: "/hmi-assets/apps/center-games@4x.png", srcSet: "/hmi-assets/apps/center-games@4x.png 4x, /hmi-assets/apps/center-games@8x.png 8x", nativeSize: [100, 100] }, "7141A2BF-2105-476B-9C0D-EFF6BEBAC60A": { name: "center-netease-music", url: "/hmi-assets/apps/center-netease-music@4x.png", srcSet: "/hmi-assets/apps/center-netease-music@4x.png 4x, /hmi-assets/apps/center-netease-music@8x.png 8x", nativeSize: [100, 100] }, "43402E51-DE44-44BD-9C81-D164155E6D7F": { name: "center-qq-music", url: "/hmi-assets/apps/center-qq-music@4x.png", srcSet: "/hmi-assets/apps/center-qq-music@4x.png 4x, /hmi-assets/apps/center-qq-music@8x.png 8x", nativeSize: [100, 100] }, "D1881AF3-BFC3-496B-8A31-3C501FB70AB6": { name: "center-scene-mode", url: "/hmi-assets/apps/center-scene-mode@4x.png", srcSet: "/hmi-assets/apps/center-scene-mode@4x.png 4x, /hmi-assets/apps/center-scene-mode@8x.png 8x", nativeSize: [100, 100] }, "9F73E896-A87C-4FC1-AF81-4D7366C2621F": { name: "center-360", url: "/hmi-assets/apps/center-360@4x.png", srcSet: "/hmi-assets/apps/center-360@4x.png 4x, /hmi-assets/apps/center-360@8x.png 8x", nativeSize: [100, 100] }, "9621B9D7-DB91-4639-BDF7-C09DE44216C2": { name: "center-wechat", url: "/hmi-assets/apps/center-wechat@4x.png", srcSet: "/hmi-assets/apps/center-wechat@4x.png 4x, /hmi-assets/apps/center-wechat@8x.png 8x", nativeSize: [100, 100] }, "6E42A1E5-358D-4027-9308-922281979D68": { name: "center-dashcam", url: "/hmi-assets/apps/center-dashcam@4x.png", srcSet: "/hmi-assets/apps/center-dashcam@4x.png 4x, /hmi-assets/apps/center-dashcam@8x.png 8x", nativeSize: [100, 100] } }, Gh = {
  icons: a1,
  symbolMap: l1
};
function i1(c, u) {
  const f = Number.isFinite(c) && c > 0 ? c : 1, r = Number.isFinite(u) && u > 0 ? u : 1;
  return f * r > 4 ? 8 : 4;
}
const y0 = _.createContext({ scale: 1, pixelRatio: 1 });
function Jc({ name: c, symbolId: u, className: f = "", ...r }) {
  var E;
  const { scale: d, pixelRatio: m } = _.useContext(y0), p = c || ((E = Gh.symbolMap[u]) == null ? void 0 : E.name), v = Gh.icons[p];
  if (!v) throw new Error(`Missing source App icon: ${c || u}`);
  const g = i1(d, m), y = v.variants[g];
  return /* @__PURE__ */ s.jsx(
    Le,
    {
      alt: "",
      draggable: "false",
      ...r,
      className: f,
      "data-hmi-app-icon": p,
      "data-icon-design-width": v.nativeSize[0],
      "data-icon-asset-scale": g,
      width: v.nativeSize[0],
      height: v.nativeSize[1],
      src: y.url,
      srcSet: _o([[y.url, y.size[0]]]),
      sizes: `${v.nativeSize[0] * d}px`
    }
  );
}
const s1 = [
  ["settings", "设置", "settings", "quick"],
  ["navigation", "导航", "map"],
  ["phone", "电话"],
  ["weather", "天气", "app", "weather"],
  ["album", "相册"],
  ["energy", "能量中心", "settings", "energy"],
  ["karaoke", "全民K歌"],
  ["driving-assist", "全域智驾", "settings", "assist"],
  ["games", "游戏大厅"],
  ["netease-music", "网易云音乐"],
  ["qq-music", "QQ音乐", "app", "music"],
  ["scene-mode", "情景模式"],
  ["360", "360全景", "app", "surround"],
  ["wechat", "微信"],
  ["dashcam", "行车记录仪"]
];
function n1({ onOpenApp: c, onOpenSettings: u, onMap: f, onFeedback: r }) {
  const d = ([, m, p, v]) => {
    p === "app" ? c(v) : p === "settings" ? u(v) : p === "map" ? f() : r(`${m}服务待接入`);
  };
  return /* @__PURE__ */ s.jsxs(
    "section",
    {
      className: "hmi-app-center",
      "aria-label": "应用中心",
      style: { backgroundImage: `url('${nl("/hmi-assets/app-center/background@2x.png")}')` },
      children: [
        /* @__PURE__ */ s.jsx("div", { className: "hmi-app-center-grid", children: s1.map((m) => /* @__PURE__ */ s.jsxs(
          "button",
          {
            type: "button",
            className: "hmi-app-center-item",
            onClick: () => d(m),
            children: [
              /* @__PURE__ */ s.jsx(Jc, { name: `center-${m[0]}` }),
              /* @__PURE__ */ s.jsx("span", { children: m[1] })
            ]
          },
          m[0]
        )) }),
        /* @__PURE__ */ s.jsx("img", { className: "hmi-app-center-pagination", src: "/hmi-assets/app-center/pagination.svg", alt: "第1页", draggable: "false" })
      ]
    }
  );
}
const dn = (c) => `/hmi-assets/control-center/${c}.svg`, Qh = /* @__PURE__ */ new WeakMap(), c1 = [
  ["lock", "车锁", 200, 128],
  ["charge", "充电口", 432, 128],
  ["windows", "门窗锁", 664, 128, !0],
  ["child-lock", "儿童锁", 896, 128, !0],
  ["trunk", "后尾门调节", 200, 320, !0],
  ["mirror", "后视镜调节", 432, 320, !0],
  ["seat", "座椅舒适", 664, 320, !0],
  ["wireless", "无线充电", 896, 320],
  ["front-defog", "前挡风除雾", 200, 512],
  ["rear-defog", "后挡风除雾", 432, 512],
  ["hud", "HUD调节", 664, 512],
  ["clean", "屏幕清洁", 896, 512],
  ["fragrance", "香氛", 200, 704],
  ["rear-screen", "后排娱乐屏", 432, 704]
], u1 = [
  ["off", "关闭车外灯光", "OFF"],
  ["position", "位置灯", null, "position-light"],
  ["lowBeam", "近光灯", null, "low-beam"],
  ["auto", "自动灯光", "AUTO"]
];
function r1({ settings: c, scene: u, vehicle: f, onFeedback: r, onOpenSettings: d, onOpenApp: m, progress: p = 1 }) {
  const { values: v } = _.useSyncExternalStore(c.subscribe, c.getSnapshot), [g, y] = _.useState(() => Qh.get(c) || {
    "rear-screen": !1
  }), E = ($) => r == null ? void 0 : r($), x = ($, O) => {
    const U = { ...g, [$]: !g[$] };
    Qh.set(c, U), y(U), E(`${O}：${U[$] ? "开启" : "关闭"}。当前为界面状态预览。`);
  }, z = ($, O) => {
    if ($ === "lock")
      u.setState({ locked: !f.locked }), E(`车辆状态：${f.locked ? "已解锁" : "已锁定"}。`);
    else if ($ === "charge")
      u.setState({ chargePort: !f.chargePort }), E(`充电口状态：${f.chargePort ? "关闭" : "打开"}。`);
    else if ($ === "windows" || $ === "child-lock" || $ === "trunk")
      d == null || d("doors");
    else if ($ === "seat")
      m == null || m("seat");
    else if (["wireless", "fragrance", "front-defog", "rear-defog"].includes($)) {
      const U = { wireless: "wirelessCharging", fragrance: "fragrancePower", "front-defog": "climateFrontDefog", "rear-defog": "climateRearDefog" }[$];
      c.toggle(U), E(`${O}：${v[U] ? "关闭" : "开启"}。`);
    } else $ === "hud" ? d == null || d("display", "hud") : Object.hasOwn(g, $) ? x($, O) : E(`${O}：原稿未提供展开界面，待后续接入。`);
  }, M = ($) => $ === "lock" ? f.locked : $ === "charge" ? f.chargePort : $ === "wireless" ? v.wirelessCharging : $ === "fragrance" ? v.fragrancePower : $ === "front-defog" ? v.climateFrontDefog : $ === "rear-defog" ? v.climateRearDefog : Object.hasOwn(g, $) ? g[$] : void 0, Z = v.centerBrightness, I = 48 + 254 * Z / 100;
  return /* @__PURE__ */ s.jsxs("section", { className: "hmi-control-center", "aria-label": "负一屏快捷控制", "data-progress": p, children: [
    /* @__PURE__ */ s.jsx("div", { className: "hmi-control-center-backdrop", "aria-hidden": "true", children: /* @__PURE__ */ s.jsx(Le, { src: "/hmi-assets/control-center/background.png", alt: "", draggable: "false" }) }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-control-center-content", children: [
      c1.map(([$, O, U, te, le]) => /* @__PURE__ */ s.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-tile",
          style: { left: U, top: te },
          "aria-label": O,
          "aria-pressed": M($),
          onClick: () => z($, O),
          children: [
            /* @__PURE__ */ s.jsx("span", { children: O }),
            /* @__PURE__ */ s.jsx("img", { className: "hmi-control-tile-icon", src: dn($), alt: "", draggable: "false" }),
            le && /* @__PURE__ */ s.jsx("img", { className: "hmi-control-tile-corner", src: dn("corner"), alt: "", draggable: "false" })
          ]
        },
        $
      )),
      /* @__PURE__ */ s.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-phone",
          "aria-label": "手机互联",
          onClick: () => E("手机互联：当前展示原稿示意，设备连接服务待接入。"),
          children: [
            /* @__PURE__ */ s.jsx("span", { children: "手机互联" }),
            /* @__PURE__ */ s.jsx(Le, { src: "/hmi-assets/control-center/phone-artwork.png", alt: "", draggable: "false" })
          ]
        }
      ),
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-control-wide hmi-control-lights", role: "group", "aria-label": "灯光调节", children: [
        /* @__PURE__ */ s.jsx("span", { children: "灯光调节" }),
        /* @__PURE__ */ s.jsx("div", { className: "hmi-control-light-options", children: u1.map(([$, O, U, te], le) => /* @__PURE__ */ s.jsx(
          "button",
          {
            type: "button",
            style: { left: 8 + 92 * le },
            "aria-label": O,
            "aria-pressed": f.lights.mode === $,
            onClick: () => u.setState({ lights: { mode: $ } }),
            children: te ? /* @__PURE__ */ s.jsx("img", { src: dn(te), alt: "", draggable: "false" }) : U
          },
          $
        )) })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-control-wide hmi-control-brightness", children: [
        /* @__PURE__ */ s.jsx("span", { children: "亮度调节" }),
        /* @__PURE__ */ s.jsx("img", { src: dn("brightness"), alt: "", draggable: "false" }),
        /* @__PURE__ */ s.jsxs("div", { className: "hmi-control-brightness-track", children: [
          /* @__PURE__ */ s.jsx("div", { style: { width: I }, children: /* @__PURE__ */ s.jsx("i", {}) }),
          /* @__PURE__ */ s.jsx(
            "input",
            {
              type: "range",
              "aria-label": "中控屏亮度",
              "aria-valuetext": `${Z}%`,
              min: "0",
              max: "100",
              step: "1",
              value: Z,
              onChange: ($) => c.set("centerBrightness", Number($.target.value))
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-custom",
          "aria-label": "自定义快捷控制",
          onClick: () => E("自定义快捷控制：原稿未提供编辑界面，当前保持已设计的功能顺序。"),
          children: [
            /* @__PURE__ */ s.jsx("img", { src: dn("custom"), alt: "", draggable: "false" }),
            /* @__PURE__ */ s.jsx("span", { children: "自定义" })
          ]
        }
      ),
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-control-pagination", "aria-label": "快捷控制第1页，共2页", children: [
        /* @__PURE__ */ s.jsx("i", {}),
        /* @__PURE__ */ s.jsx("i", {})
      ] })
    ] })
  ] });
}
const o1 = [
  ["frontLeft", "DoorFrLeft", "y", -62, 10],
  ["frontRight", "DoorFrRight", "y", 62, 10],
  ["rearLeft", "DoorRearLeft", "y", -65, 11],
  ["rearRight", "DoorRearRight", "y", 65, 11],
  ["chargePort", "ChargingCover", "z", 100, 14],
  ["trunk", "DoorTrunk", "x", 90, 7]
];
function f1(c) {
  const u = o1.map(([d, m, p, v, g]) => ({
    key: d,
    name: m,
    axis: p,
    radians: v * Math.PI / 180,
    frequency: g,
    position: 0,
    velocity: 0,
    target: 0,
    nodes: []
  }));
  function f(d) {
    const m = u.map((p) => Object.entries(d).map(([v, g]) => {
      const y = g.getObjectByName(v + "__" + p.name);
      if (!y) throw new Error("缺少车身活动部件 " + v + "__" + p.name);
      return p.key === "trunk" && y.attach(g.getObjectByName(v + "__TaillightsTrunk")), { node: y, closed: y.rotation[p.axis] };
    }));
    u.forEach((p, v) => {
      p.nodes = m[v];
      for (const { node: g, closed: y } of p.nodes) g.rotation[p.axis] = y + p.radians * p.position;
    });
  }
  f(c);
  let r = null;
  return {
    setGroups: f,
    setTargets(d) {
      for (const m of u) {
        let p = m.key === "chargePort" ? Number(d.chargePort) : d.doors[m.key];
        m.key === "trunk" && (p *= d.trunkHeight), p !== m.target && r === null && (r = performance.now()), m.target = p;
      }
    },
    advance(d) {
      if (r === null) return { changed: !1, moving: !1 };
      const m = Math.max(0, (d - r) / 1e3);
      let p = !1, v = !1;
      for (const g of u) {
        if (g.position === g.target && g.velocity === 0) continue;
        const y = Oo(g.position, g.velocity, g.target, m, g.frequency);
        Math.abs(y.position - g.target) < 6e-4 && Math.abs(y.velocity) < 6e-3 ? (g.position = g.target, g.velocity = 0) : (g.position = y.position, g.velocity = y.velocity, p = !0);
        for (const { node: E, closed: x } of g.nodes) E.rotation[g.axis] = x + g.radians * g.position;
        v = !0;
      }
      return r = p ? d : null, { changed: v, moving: p };
    }
  };
}
let d1 = 1;
const yt = (c) => JSON.parse(JSON.stringify(c)), Zc = (c, u, f) => Math.max(u, Math.min(f, c)), m1 = () => ({
  locked: !0,
  doors: { frontLeft: 0, frontRight: 0, rearLeft: 0, rearRight: 0, trunk: 0, hood: 0 },
  windows: { frontLeft: 0, frontRight: 0, rearLeft: 0, rearRight: 0 },
  lights: {
    mode: "off",
    lowBeam: !1,
    highBeam: !1,
    position: !1,
    daytimeRunning: !0,
    hazard: !1,
    cabin: !1,
    rearFog: !1,
    ambientEnabled: !0,
    ambientMode: "static",
    ambientBrightness: 0.5,
    ambientColorMode: "single",
    ambientHuePosition: 0.5
  },
  chargePort: !1,
  // Values are normalized physical-state intents, not a renderer animation.
  // Roof ventilation is distinct from sliding the glass partly open.
  sunroof: 0.5,
  sunroofVent: !1,
  sunshade: 0.5,
  trunkHeight: 0.6
}), v0 = {
  "lights.mode": ["off", "lowBeam", "position", "auto"],
  "lights.ambientMode": ["static", "music"],
  "lights.ambientColorMode": ["single", "multiple"]
};
function To(c, u, f = "") {
  var r;
  for (const [d, m] of Object.entries(u || {})) {
    if (!Object.hasOwn(c, d)) continue;
    const p = f ? `${f}.${d}` : d;
    c[d] && typeof c[d] == "object" && !Array.isArray(c[d]) ? To(c[d], m, p) : typeof c[d] == "number" && Number.isFinite(m) ? c[d] = Zc(m, 0, 1) : (typeof c[d] == "boolean" && typeof m == "boolean" || typeof c[d] == "string" && ((r = v0[p]) != null && r.includes(m))) && (c[d] = m);
  }
}
function Vh(c, u) {
  if (!(u != null && u.lights)) return;
  const f = c.lights;
  if (Object.hasOwn(u.lights, "mode") && v0["lights.mode"].includes(u.lights.mode)) {
    if (f.mode === "auto") return;
    f.lowBeam = f.mode === "lowBeam", f.position = f.mode === "position", f.highBeam = !1;
  } else f.mode !== "auto" && (Object.hasOwn(u.lights, "lowBeam") || Object.hasOwn(u.lights, "position")) && (f.mode = f.lowBeam ? "lowBeam" : f.position ? "position" : "off");
}
class Xh {
  constructor({ initialState: u, invalidate: f = null } = {}) {
    this.id = `hmi-vehicle-scene-${d1++}`, this.state = m1(), To(this.state, u), Vh(this.state, u), this.environment = {
      sky: null,
      ground: null,
      reflections: null,
      exposure: 1,
      shadows: { enabled: !0, dynamic: !0 }
    }, this.pointerState = { dragging: !1, x: 0, y: 0, deltaX: 0, deltaY: 0, orbit: { yaw: 0, pitch: 0 } }, this.adapter = null, this.frame = null, this.listeners = /* @__PURE__ */ new Set(), this.disposed = !1, this.invalidate = f, this.lastViewport = null, this.lastCamera = null;
  }
  /**
   * Optional real-renderer hooks:
   * initialize(snapshot), setVehicleState(state), setEnvironment(environment),
   * resize(viewport), setCamera(composition), setPointer(pointer), render(frame),
   * dispose(). Adapter owns a persistent model, not one model per layout.
   */
  connect(u) {
    var f, r, d, m, p, v, g, y, E, x;
    if (this.disposed) throw new Error("VehicleScene has been disposed");
    return u === this.adapter ? () => {
    } : ((r = (f = this.adapter) == null ? void 0 : f.dispose) == null || r.call(f), this.adapter = u || null, this.lastViewport = null, this.lastCamera = null, this.adapter && ((m = (d = this.adapter).initialize) == null || m.call(d, this.getSnapshot()), (v = (p = this.adapter).setVehicleState) == null || v.call(p, yt(this.state)), (y = (g = this.adapter).setEnvironment) == null || y.call(g, yt(this.environment)), (x = (E = this.adapter).setPointer) == null || x.call(E, yt(this.pointerState)), this.frame && this.updateFrame(this.frame)), this.notify(), () => {
      var z, M;
      this.adapter === u && ((M = (z = this.adapter) == null ? void 0 : z.dispose) == null || M.call(z), this.adapter = null, this.notify());
    });
  }
  updateFrame(u) {
    var m, p, v, g, y, E, x;
    if (this.disposed) return;
    this.frame = yt(u);
    const f = (m = u.panes) == null ? void 0 : m.vehicle, r = f ? JSON.stringify(f) : null;
    f && r !== this.lastViewport && ((v = (p = this.adapter) == null ? void 0 : p.resize) == null || v.call(p, yt(f)), this.lastViewport = r);
    const d = u.camera ? JSON.stringify(u.camera) : null;
    u.camera && d !== this.lastCamera && ((y = (g = this.adapter) == null ? void 0 : g.setCamera) == null || y.call(g, yt(u.camera)), this.lastCamera = d), (x = (E = this.adapter) == null ? void 0 : E.render) == null || x.call(E, yt(u));
  }
  setState(u) {
    var f, r;
    if (!this.disposed)
      return To(this.state, u), Vh(this.state, u), (r = (f = this.adapter) == null ? void 0 : f.setVehicleState) == null || r.call(f, yt(this.state)), this.notify(), this.requestRender(), yt(this.state);
  }
  setEnvironment(u = {}) {
    var r, d;
    if (this.disposed) return;
    const f = ["sky", "ground", "reflections", "exposure", "shadows"];
    for (const m of f)
      !Object.hasOwn(u, m) || u[m] === void 0 || (m === "shadows" && u.shadows && typeof u.shadows == "object" ? this.environment.shadows = { ...this.environment.shadows, ...yt(u.shadows) } : this.environment[m] = yt(u[m]));
    (d = (r = this.adapter) == null ? void 0 : r.setEnvironment) == null || d.call(r, yt(this.environment)), this.notify(), this.requestRender();
  }
  /** x/y are normalized pane coordinates. No placeholder artwork is rotated. */
  pointer({ phase: u, x: f = this.pointerState.x, y: r = this.pointerState.y } = {}) {
    var v, g;
    if (this.disposed) return;
    const d = this.pointerState, m = Zc(Number.isFinite(f) ? f : d.x, -1, 1), p = Zc(Number.isFinite(r) ? r : d.y, -1, 1);
    return d.deltaX = u === "move" && d.dragging ? m - d.x : 0, d.deltaY = u === "move" && d.dragging ? p - d.y : 0, u === "start" && (d.dragging = !0), (u === "end" || u === "cancel") && (d.dragging = !1), d.x = m, d.y = p, d.orbit.yaw += d.deltaX, d.orbit.pitch = Zc(d.orbit.pitch + d.deltaY, -1, 1), (g = (v = this.adapter) == null ? void 0 : v.setPointer) == null || g.call(v, yt(d)), this.requestRender(), yt(d);
  }
  /** Bind controller.invalidate after creating the shared layout clock. */
  setInvalidator(u) {
    this.invalidate = u;
  }
  requestRender() {
    var u, f;
    this.disposed || (this.invalidate ? this.invalidate() : this.frame && ((f = (u = this.adapter) == null ? void 0 : u.render) == null || f.call(u, yt(this.frame))));
  }
  getSnapshot() {
    return {
      id: this.id,
      status: this.disposed ? "disposed" : this.adapter ? "connected" : "awaiting-vehicle-assets",
      state: yt(this.state),
      environment: yt(this.environment),
      pointer: yt(this.pointerState),
      frame: this.frame ? yt(this.frame) : null
    };
  }
  subscribe(u) {
    return this.listeners.add(u), u(this.getSnapshot()), () => this.listeners.delete(u);
  }
  notify() {
    for (const u of this.listeners) u(this.getSnapshot());
  }
  dispose() {
    var u, f;
    this.disposed || (this.disposed = !0, (f = (u = this.adapter) == null ? void 0 : u.dispose) == null || f.call(u), this.adapter = null, this.notify(), this.listeners.clear(), this.invalidate = null);
  }
}
const rs = "/hmi-assets/", Zh = {
  home: "509A478C-6CDC-491D-AE25-4DC4E4B0E0D3",
  arrow: "5E89F55E-C012-4530-B245-E48B005016EA",
  vehicle: "941BD5D6-556F-4A9E-9FD1-20793E26223E",
  map: "BA118CA5-5B6D-4170-95A5-64C0E64B9DBB",
  surround: "6477060D-1E4D-48AE-AEA9-DA77A2890256",
  music: "ADE0DF51-5487-426D-8C46-252E17F36DC0",
  weather: "491D6CFD-3BFB-4818-896D-6DE17401B5D5",
  apps: "AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4",
  volume: "D12E0B1E-7EB7-42FA-AAA5-061B6CC78F25",
  seat: "C626371D-5590-4361-A7E6-47CA6EA72606",
  play: "3A02D405-99C2-42DF-9CCA-B56804B457F3",
  next: "35ABACF6-B1E5-4057-9ED4-CC166C8D75DB",
  wireless: "5E948316-B439-45E2-AAF3-511882F33ED0",
  hotspot: "AAF01DB1-486D-491A-B65D-CC16EAFA9DD1",
  wifi: "E9F2086B-1BFB-4DA4-8461-E200A0360D10",
  signal: "ED812415-BFAD-4A52-B2BE-2ED601289075",
  battery: "947DCB8D-5B50-4AA1-827A-FC04446DBB4B",
  switch: "DCA6F526-E052-4D5F-A177-8CEB7AAC38AC",
  message: "C11B68B1-4C37-4B2A-8415-673BFE18A4A5"
};
function Kc({ name: c, className: u = "" }) {
  const f = `hmi-source-icon ${u}`;
  return c === "pause" ? /* @__PURE__ */ s.jsx("img", { draggable: "false", className: f, "data-chrome-icon": c, src: "/hmi-assets/apps-20261112/music/icons/pause.svg", alt: "" }) : ["vehicle", "map", "surround", "music", "weather", "apps"].includes(c) ? /* @__PURE__ */ s.jsx(Jc, { symbolId: Zh[c], className: f }) : /* @__PURE__ */ s.jsx("img", { draggable: "false", className: f, "data-chrome-icon": c, src: `${rs}icons/${Zh[c]}.svg`, alt: "" });
}
function Ba({ name: c, label: u, x: f, y: r, size: d, onClick: m, children: p, ...v }) {
  return /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-chrome-button", style: { left: f, top: r, width: d, height: d }, "aria-label": u, onClick: m, ...v, children: p || /* @__PURE__ */ s.jsx(Kc, { name: c }) });
}
function h1({ playing: c = !1, onTogglePlay: u, muted: f = !1, onVolume: r, track: d, progress: m = 55, onNext: p, temperature: v = 23, onTemperatureChange: g, onHome: y, onMap: E, onMedia: x, onSurround: z, onWeather: M, onVehicle: Z, onSeat: I, onClimate: $, onApps: O }) {
  const U = Number.isFinite(Number(v)) ? Number(v) : 23, te = (d == null ? void 0 : d.id) === 0 ? `${d.image}?size=dock` : (d == null ? void 0 : d.image) || `${rs}bitmaps/album-current.png`, le = (de) => g == null ? void 0 : g(Math.min(30, Math.max(16, U + de))), J = [
    ["vehicle", "车辆控制", Z],
    ["map", "地图", E],
    ["surround", "全景影像", z],
    ["music", "QQ音乐", x],
    ["weather", "天气", M],
    ["apps", "更多应用", O]
  ];
  return /* @__PURE__ */ s.jsxs("nav", { className: "hmi-dock", "aria-label": "快捷操作", children: [
    /* @__PURE__ */ s.jsx(Ba, { name: "home", label: "返回首页", x: 40, y: 10, size: 80, onClick: y }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-dock-player", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-dock-cover-button", onClick: x, "aria-label": "打开音乐", children: /* @__PURE__ */ s.jsx(Le, { src: te, alt: "", draggable: "false" }) }),
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-dock-track", onClick: x, children: d != null && d.id ? d.title : "The Clouds In …" }),
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-dock-progress", role: "progressbar", "aria-label": "音乐进度", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(m), children: [
        /* @__PURE__ */ s.jsx("span", { style: { width: `${m}%` } }),
        /* @__PURE__ */ s.jsx("i", { style: { left: `calc(${m}% - 4px)` } })
      ] }),
      /* @__PURE__ */ s.jsx(Ba, { name: "play", label: c ? "暂停播放" : "播放音乐", x: 285, y: 20, size: 32, onClick: u, "aria-pressed": c, children: /* @__PURE__ */ s.jsx(Kc, { name: c ? "pause" : "play" }) }),
      /* @__PURE__ */ s.jsx(Ba, { name: "next", label: "下一首", x: 357, y: 20, size: 32, onClick: p })
    ] }),
    J.map(([de, Y, L], P) => /* @__PURE__ */ s.jsx(Ba, { name: de, label: Y, x: 652 + P * 116, y: 22, size: 56, onClick: L }, de)),
    /* @__PURE__ */ s.jsx(Ba, { label: "降低温度", x: 1348, y: 30, size: 40, onClick: () => le(-0.5), children: /* @__PURE__ */ s.jsx(Kc, { name: "arrow", className: "hmi-arrow-left" }) }),
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-dock-temperature", "aria-label": "空调", "aria-description": `当前温度${U.toFixed(1)}度，点击打开空调界面`, onClick: $, children: /* @__PURE__ */ s.jsx("output", { "aria-label": "空调温度", "aria-live": "polite", children: U.toFixed(1) }) }),
    /* @__PURE__ */ s.jsx(Ba, { name: "arrow", label: "升高温度", x: 1560, y: 30, size: 40, onClick: () => le(0.5) }),
    /* @__PURE__ */ s.jsx(Ba, { name: "seat", label: "座椅", x: 1660, y: 10, size: 80, onClick: I }),
    /* @__PURE__ */ s.jsx(Ba, { name: "volume", label: "音量调节", x: 1800, y: 10, size: 80, "aria-haspopup": "dialog", "data-muted": f, onClick: r })
  ] });
}
function p1({ singleWeight: c = 1, wirelessEnabled: u = !0, darkArtwork: f = !1, onSwitch: r, onFeedback: d }) {
  const m = Math.max(0, Math.min(1, c)), p = m < 0.01, v = m < 0.99, g = (y, E, x, z = 1) => /* @__PURE__ */ s.jsx("div", { className: "hmi-status-icon", style: { left: E, opacity: z }, role: "img", "aria-label": x, "aria-hidden": z < 0.01, children: /* @__PURE__ */ s.jsx(Kc, { name: y }) }, y);
  return /* @__PURE__ */ s.jsxs("header", { className: "hmi-status-bar", "data-dark-artwork": f, "aria-label": "车辆状态", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-status-home", style: { opacity: m, pointerEvents: p ? "none" : "auto" }, inert: p, "aria-hidden": p, children: [
      /* @__PURE__ */ s.jsxs("button", { type: "button", className: "hmi-status-login", onClick: () => d == null ? void 0 : d("账户服务待接入"), "aria-label": "登录", children: [
        /* @__PURE__ */ s.jsx("span", { className: "hmi-status-avatar", children: /* @__PURE__ */ s.jsx("img", { src: `${rs}icons/login-avatar.svg`, alt: "", draggable: "false" }) }),
        /* @__PURE__ */ s.jsx("span", { className: "hmi-status-login-label", children: "登录" })
      ] }),
      /* @__PURE__ */ s.jsx(Ba, { name: "message", label: "消息", x: 200, y: 20, size: 48, onClick: () => d == null ? void 0 : d("暂无新消息") }),
      /* @__PURE__ */ s.jsx(Ba, { name: "switch", label: "切换桌面布局", x: 288, y: 20, size: 48, onClick: r }),
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-status-showroom", onClick: () => d == null ? void 0 : d("当前为展车模式"), children: "展车模式" })
    ] }),
    g("wireless", 1305 - 8 * m, u ? "无线充电" : "无线充电已关闭", u ? 1 : 0.35),
    g("hotspot", 1385, "个人热点", m),
    g("wifi", 1393 + 80 * m, "无线网络已连接"),
    g("signal", 1481 + 80 * m, "5G信号"),
    g("battery", 1569 + 80 * m, "电量"),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-status-value", style: { left: 1625 + 80 * m, width: 51 }, children: "50%" }),
    /* @__PURE__ */ s.jsx("time", { className: "hmi-status-value", style: { left: 1716 + 80 * m, width: 64 }, dateTime: "10:30", children: "10:30" }),
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-status-split-profile", style: { opacity: 1 - m, pointerEvents: m > 0.99 ? "none" : "auto" }, tabIndex: m > 0.99 ? -1 : 0, "aria-label": "账户", "aria-hidden": m > 0.99, onClick: () => d == null ? void 0 : d("账户服务待接入"), children: v && /* @__PURE__ */ s.jsx(
      "img",
      {
        src: `${rs}bitmaps/profile-160.webp`,
        srcSet: `${rs}bitmaps/profile-160.webp 160w, ${rs}bitmaps/profile.webp 400w`,
        sizes: "40px",
        decoding: "async",
        alt: "",
        draggable: "false"
      }
    ) })
  ] });
}
const $h = (c, u = "png") => `/hmi-assets/apps-20261112/music/images/${c}.${u}`, g1 = [
  "华语佳作200首让听歌成为享受",
  `百首精选粤语歌
经典仍依旧`,
  "抖音热歌：超好听的BGM",
  "抖音热门精选：每首都超级好听",
  "车载DJ：假期神曲一路好心情",
  "国语经典|带你回到老歌时代",
  "抖音热歌：超好听的BGM",
  "华语佳作200首让听歌成为享受",
  `百首精选粤语歌
经典仍依旧`,
  "车载DJ：假期神曲一路好心情",
  "国语经典|带你回到老歌时代",
  "抖音热门精选：每首都超级好听"
], y1 = [
  [0, 0, 180, 180],
  [-4.00049425287398, -4, 188, 188],
  [-4, -4, 188, 188],
  [0, 0, 180, 180],
  [-9, -7.94382022471928, 198, 196.887640449438],
  [0, 0, 180, 180]
], na = Object.freeze([
  Object.freeze({ id: 0, kind: "track", title: "The Clouds In Camarillo", artist: "Arkins / Epiik / Christopher", image: $h("current-cover"), durationSeconds: 299, vip: !0, artworkSize: 360, artworkRect: Object.freeze([0, 0, 360, 360]) }),
  ...g1.map((c, u) => Object.freeze({ id: u + 1, kind: "playlist", title: c, artist: "", image: $h(`playlist-${String(u + 1).padStart(2, "0")}`, u < 6 ? "png" : "jpg"), durationSeconds: null, vip: !1, artworkSize: 180, artworkRect: Object.freeze(y1[u] || [0, 0, 180, 180]) }))
]), No = "/hmi-assets/apps-20261112/music/icons/", b0 = "/hmi-assets/", v1 = {
  qq: "C42661EE-6C64-4E2D-A496-E1057D4C49D7",
  dropdown: "7E594BFB-2DD2-42D3-BE0B-4C42557FE070",
  play: "3A02D405-99C2-42DF-9CCA-B56804B457F3",
  next: "35ABACF6-B1E5-4057-9ED4-CC166C8D75DB"
}, b1 = [
  { title: "华语佳作200首让听歌成为享受", image: "album-1.png", rect: [0, 0, 172, 172] },
  { title: `百首精选粤语歌
经典仍依旧`, image: "album-2.png", rect: [0, 0, 172, 172] },
  { title: "抖音热歌:超好听的BGM", image: "album-3.png", rect: [-3, -3, 178, 178] },
  { title: "华语佳作200首让听歌成为享受", image: "album-4.png", rect: [0, 0, 172, 172] },
  { title: `百首精选粤语歌
经典仍依旧`, image: "album-5.png", rect: [-3, -2, 178, 177] },
  { title: "抖音热歌:超好听的BGM", image: "album-6.png", rect: [-4, -4, 180, 180] }
];
function mn({ name: c, className: u = "" }) {
  const f = `hmi-media-icon ${u}`;
  return c === "pause" ? /* @__PURE__ */ s.jsx("img", { className: f, src: "/hmi-assets/apps-20261112/music/icons/pause.svg", alt: "", draggable: "false" }) : c === "qq" ? /* @__PURE__ */ s.jsx(Jc, { name: "media-qq-music", className: f }) : /* @__PURE__ */ s.jsx("img", { className: f, src: `${b0}icons/${v1[c]}.svg`, alt: "", draggable: "false" });
}
function x1({ playing: c = !1, onTogglePlay: u, onSelectTrack: f, trackIndex: r = 0, onExpand: d, onFeedback: m }) {
  const [p, v] = _.useState("推荐"), g = Math.max(0, Math.min(na.length - 1, r)), y = na[g], E = (M) => {
    f == null || f(M), m == null || m("已选择歌单；当前为界面原型，尚未连接音频资源。");
  }, x = (M) => {
    v(M), M !== "推荐" && (m == null || m(`已选择「${M}」；原稿尚未提供此列表，暂保留已有歌单。`));
  }, z = () => {
    u == null || u();
  };
  return /* @__PURE__ */ s.jsxs("section", { className: "hmi-media", "aria-label": "多媒体", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-media-header", children: [
      /* @__PURE__ */ s.jsxs("button", { className: "hmi-media-source", onClick: d, "aria-label": "打开全屏QQ音乐", children: [
        /* @__PURE__ */ s.jsx(mn, { name: "qq" }),
        /* @__PURE__ */ s.jsx("span", { children: "QQ音乐" }),
        /* @__PURE__ */ s.jsx(mn, { name: "dropdown" })
      ] }),
      /* @__PURE__ */ s.jsx("div", { className: "hmi-media-tabs", role: "tablist", "aria-label": "音乐分类", children: ["我的", "推荐", "音乐馆"].map((M, Z) => /* @__PURE__ */ s.jsx(
        "button",
        {
          className: `hmi-media-tab${p === M ? " is-active" : ""}`,
          style: { left: [298, 394, 490][Z], width: Z === 2 ? 84 : 56 },
          role: "tab",
          "aria-selected": p === M,
          "aria-controls": "hmi-music-library",
          onClick: () => x(M),
          children: M
        },
        M
      )) })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-media-scroll", id: "hmi-music-library", role: "tabpanel", "aria-label": `${p}歌单`, tabIndex: 0, children: /* @__PURE__ */ s.jsxs("div", { className: "hmi-media-library", children: [
      /* @__PURE__ */ s.jsxs("button", { className: "hmi-media-card hmi-media-card-cyan", onClick: () => E(1), children: [
        /* @__PURE__ */ s.jsx("strong", { children: "猜你喜欢" }),
        /* @__PURE__ */ s.jsx("span", { children: "尽享私人音乐珍藏" })
      ] }),
      /* @__PURE__ */ s.jsxs("button", { className: "hmi-media-card hmi-media-card-blue", onClick: () => E(2), children: [
        /* @__PURE__ */ s.jsx("strong", { children: "每日30首" }),
        /* @__PURE__ */ s.jsx("span", { children: "你爱的歌值得反复聆听" })
      ] }),
      /* @__PURE__ */ s.jsxs("button", { className: "hmi-media-card hmi-media-card-purple", onClick: () => E(3), children: [
        /* @__PURE__ */ s.jsx("strong", { children: "我的收藏" }),
        /* @__PURE__ */ s.jsx("span", { children: "从你喜欢的音乐开始" }),
        /* @__PURE__ */ s.jsx("span", { className: "hmi-media-card-play", children: /* @__PURE__ */ s.jsx(mn, { name: "play" }) })
      ] }),
      /* @__PURE__ */ s.jsx("h2", { className: "hmi-media-heading", children: "推荐歌单" }),
      /* @__PURE__ */ s.jsx("div", { className: "hmi-media-albums", children: b1.map((M, Z) => /* @__PURE__ */ s.jsxs(
        "button",
        {
          className: "hmi-media-album",
          onClick: () => E(Z + 1),
          "aria-label": `选择歌单：${M.title.replace(`
`, " ")}`,
          "aria-pressed": g === Z + 1,
          children: [
            /* @__PURE__ */ s.jsx("span", { className: "hmi-media-artwork", children: /* @__PURE__ */ s.jsx(Le, { src: `${b0}bitmaps/${M.image}`, alt: "", draggable: "false", style: { left: M.rect[0], top: M.rect[1], width: M.rect[2], height: M.rect[3] } }) }),
            /* @__PURE__ */ s.jsx("span", { className: "hmi-media-album-title", children: M.title })
          ]
        },
        M.image
      )) })
    ] }) }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-media-player", "aria-label": "当前音乐", children: [
      /* @__PURE__ */ s.jsx(Le, { className: "hmi-media-current-cover", src: y.id === 0 ? `${y.image}?size=dock` : y.image, alt: "当前专辑封面", draggable: "false" }),
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-media-current-copy", children: [
        /* @__PURE__ */ s.jsx("strong", { children: y.title.replace(`
`, " ") }),
        /* @__PURE__ */ s.jsx("span", { children: y.artist })
      ] }),
      /* @__PURE__ */ s.jsx("button", { className: `hmi-media-play${c ? " is-playing" : ""}`, onClick: z, "aria-label": c ? "暂停" : "播放", "aria-pressed": c, children: /* @__PURE__ */ s.jsx(mn, { name: c ? "pause" : "play" }) }),
      /* @__PURE__ */ s.jsx("button", { className: "hmi-media-next", onClick: () => E((g + 1) % na.length), "aria-label": "下一首", children: /* @__PURE__ */ s.jsx(mn, { name: "next" }) })
    ] })
  ] });
}
const Oe = (c = 408, u = 128, f, r) => ({
  position: "absolute",
  left: c - 408,
  top: `calc(${u}px - var(--hmi-settings-origin-y, 128px))`,
  width: f,
  height: r
}), S1 = (c, u) => c != null && c.startsWith("/") ? c : `/hmi-assets/settings/${u ? "common/" : ""}icons/${c}.svg`, Uo = _.createContext(!1);
function fs(c, u) {
  return _.useContext(Uo) && u ? u : c;
}
function Ht({ name: c, common: u = !1, ...f }) {
  return /* @__PURE__ */ s.jsx("img", { "data-settings-icon": !0, src: S1(c, u), alt: "", draggable: "false", ...f });
}
function x0({ src: c, lightSrc: u, x: f, y: r, width: d, height: m, style: p, ...v }) {
  const g = fs(c, u);
  return /* @__PURE__ */ s.jsx(Le, { alt: "", draggable: "false", src: g, style: { ...Oe(f, r, d, m), ...p }, ...v });
}
function ms({ x: c = 408, y: u, width: f = 1448, height: r, radius: d = 32, style: m, children: p, ...v }) {
  return /* @__PURE__ */ s.jsx("div", { className: "hmi-detail-card", style: { ...Oe(c, u, f, r), borderRadius: d, ...m }, ...v, children: p });
}
function Ot({ x: c = 440, y: u, width: f, height: r, size: d = 24, lineHeight: m = 36, weight: p = 400, color: v, children: g, style: y, as: E = "p", ...x }) {
  return /* @__PURE__ */ s.jsx(E, { className: "hmi-detail-text", style: { ...Oe(c, u, f, r), fontSize: d, lineHeight: `${m}px`, fontWeight: p, color: v, ...y }, ...x, children: g });
}
function ke({ x: c = 440, y: u, info: f = !0, children: r, style: d }) {
  return /* @__PURE__ */ s.jsxs("h3", { className: "hmi-setting-title", style: { ...Oe(c, u), ...d }, children: [
    r,
    f && /* @__PURE__ */ s.jsx(Ht, { name: "info" })
  ] });
}
function qo({ name: c, src: u, label: f }) {
  const r = fs(`/hmi-assets/settings/cars/${c}.webp`, `/hmi-assets/settings/cars/${c}-light.webp`);
  return /* @__PURE__ */ s.jsx(
    Le,
    {
      className: "hmi-settings-car-art",
      src: u ?? r,
      designWidth: u ? void 0 : 1448,
      alt: f,
      draggable: "false",
      fetchPriority: "high"
    }
  );
}
function bt({ title: c, y: u, height: f, children: r }) {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(Ot, { as: "h2", x: 408, y: u, width: 1448, height: 36, color: "var(--hmi-text-secondary)", children: c }),
    /* @__PURE__ */ s.jsx(ms, { y: u + 60, height: f, children: r })
  ] });
}
function tt({ x: c = 440, y: u, width: f = 1384, style: r }) {
  return /* @__PURE__ */ s.jsx("div", { className: "hmi-settings-divider", style: { ...Oe(c, u - 0.5, f, 1), ...r } });
}
function Je({ x: c = 440, y: u, width: f = 1384, value: r, onChange: d, children: m, label: p, description: v, icon: g, disabled: y = !1, style: E }) {
  return /* @__PURE__ */ s.jsxs("div", { className: `hmi-setting-toggle-row hmi-detail-toggle ${v ? "has-description" : ""}`, style: { ...Oe(c, u, f, 128), ...E }, children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-setting-toggle", role: "switch", "aria-label": p || m, "aria-checked": !!r, disabled: y, onClick: () => d(!r), children: /* @__PURE__ */ s.jsx("span", {}) }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-setting-toggle-copy", children: [
      /* @__PURE__ */ s.jsxs("span", { className: "hmi-setting-toggle-label", children: [
        g && /* @__PURE__ */ s.jsx("span", { className: "hmi-setting-row-icon", children: /* @__PURE__ */ s.jsx(Ht, { name: typeof g == "string" ? g : "wiper-row" }) }),
        m
      ] }),
      v && /* @__PURE__ */ s.jsx("p", { children: v })
    ] })
  ] });
}
function zt({ x: c = 440, y: u, width: f = 1384, height: r = 80, items: d, value: m, onChange: p, label: v, disabled: g = !1, style: y }) {
  const E = d.map((x, z) => typeof x == "string" ? { value: z, label: x } : x);
  return /* @__PURE__ */ s.jsx("div", { className: "hmi-setting-segments hmi-detail-segments", role: "group", "aria-label": v, style: { ...Oe(c, u, f, r), ...y }, children: E.map((x) => /* @__PURE__ */ s.jsxs("button", { type: "button", "aria-label": x.ariaLabel || void 0, disabled: g || x.disabled, "aria-pressed": m === x.value, onClick: () => p(x.value), children: [
    x.icon && /* @__PURE__ */ s.jsx(Ht, { name: x.icon, common: x.common ?? !0 }),
    /* @__PURE__ */ s.jsx("span", { children: x.label })
  ] }, x.value)) });
}
function j1({ x: c = 440, y: u, width: f = 676, value: r, onChange: d, label: m, min: p = 0, max: v = 100, step: g = 1, minLabel: y = "小", maxLabel: E = "大", suffix: x = "", hideValue: z = !1, disabled: M = !1, style: Z, thumbWidth: I = 145 }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-setting-slider hmi-detail-slider", style: { ...Oe(c, u, f, 80), "--hmi-detail-thumb-width": `${I}px`, ...Z }, children: [
    /* @__PURE__ */ s.jsx("span", { className: "hmi-slider-min", children: y }),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-slider-max", children: E }),
    /* @__PURE__ */ s.jsx("output", { "aria-hidden": "true", style: { left: (f - I) / 2, width: I }, children: z ? "" : `${r}${x}` }),
    /* @__PURE__ */ s.jsx("input", { type: "range", "aria-label": m, "aria-valuetext": z ? void 0 : `${r}${x}`, min: p, max: v, step: g, disabled: M, value: r, onChange: ($) => d(Number($.target.value)) })
  ] });
}
function Gl({ x: c = 440, y: u, width: f = 320, height: r = 80, children: d, label: m, icon: p, common: v = !1, corner: g = !1, onClick: y, disabled: E = !1, style: x }) {
  return /* @__PURE__ */ s.jsxs("button", { type: "button", className: "hmi-setting-action hmi-detail-action", "aria-label": m || (typeof d == "string" ? d : void 0), disabled: E, style: { ...Oe(c, u, f, r), ...x }, onClick: y, children: [
    p && /* @__PURE__ */ s.jsx(Ht, { name: p, common: v }),
    /* @__PURE__ */ s.jsx("span", { children: d }),
    g && /* @__PURE__ */ s.jsx(Ht, { name: "dropdown-corner", className: "hmi-setting-corner" })
  ] });
}
const w1 = "/hmi-assets/settings/icons/info.svg", E1 = { mediaVolume: "volume-media", callVolume: "volume-call", voiceVolume: "volume-voice", navigationVolume: "volume-navigation", headlightHeight: "headlight-height" };
function A1(c, u) {
  return c.enabledWhen ? (Array.isArray(c.enabledWhen) ? c.enabledWhen : [c.enabledWhen]).every((r) => u[r.key] === r.value) : !0;
}
function D1({ control: c, values: u, session: f, store: r, onFeedback: d }) {
  var $, O;
  const { type: m, key: p, label: v } = c, g = A1(c, u), y = c.sessionKey ? f[c.sessionKey] : u[p], E = (($ = c.descriptionLabels) == null ? void 0 : $[String(y)]) ?? c.description, x = c.icon || E1[p], z = ((O = c.valueLabels) == null ? void 0 : O[String(y)]) ?? c.value ?? (typeof y == "boolean" ? y ? "已开启" : "已关闭" : y) ?? "—", M = (U) => {
    c.sessionKey ? r.setSession(c.sessionKey, U) : r.set(p, U), c.feedback && d(c.feedback);
  }, Z = (c.options || []).map((U) => typeof U == "object" ? U : { value: U, label: String(U) }), I = () => {
    c.command && r.command(c.command), d(c.feedback || `${v}：相关服务待接入。`);
  };
  return /* @__PURE__ */ s.jsx("div", { className: `hmi-framework-control hmi-framework-control--${m}`, "data-setting": p, children: m === "toggle" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        className: "hmi-setting-toggle",
        role: "switch",
        "aria-label": v,
        "aria-checked": !!y,
        disabled: !g,
        onClick: () => M(!y),
        children: /* @__PURE__ */ s.jsx("span", {})
      }
    ),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-framework-toggle-copy", children: [
      /* @__PURE__ */ s.jsx("span", { children: v }),
      E && /* @__PURE__ */ s.jsx("p", { children: E })
    ] })
  ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    (m !== "action" || c.buttonLabel && c.buttonLabel !== v) && /* @__PURE__ */ s.jsxs("div", { className: "hmi-framework-label", children: [
      x && /* @__PURE__ */ s.jsx("img", { className: "hmi-framework-control-icon", src: `/hmi-assets/settings/common/icons/${x}.svg`, alt: "" }),
      /* @__PURE__ */ s.jsx("h3", { children: v }),
      c.info && /* @__PURE__ */ s.jsx("img", { src: w1, alt: "" })
    ] }),
    E && /* @__PURE__ */ s.jsx("p", { className: "hmi-framework-description", children: E }),
    m === "segments" && /* @__PURE__ */ s.jsx("div", { className: "hmi-framework-segments", role: "group", "aria-label": v, children: Z.map((U) => /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        disabled: !g,
        "aria-pressed": y === U.value,
        onClick: () => M(U.value),
        children: U.label
      },
      String(U.value)
    )) }),
    m === "range" && /* @__PURE__ */ s.jsxs("div", { className: `hmi-framework-range${c.key === "ambientHuePosition" ? " is-color" : ""}`, children: [
      /* @__PURE__ */ s.jsx("span", { children: c.minLabel ?? c.min ?? 0 }),
      /* @__PURE__ */ s.jsx(
        "input",
        {
          type: "range",
          "aria-label": v,
          "aria-valuetext": `${y}${c.unit || ""}`,
          disabled: !g,
          min: c.min ?? 0,
          max: c.max ?? 100,
          step: c.step ?? 1,
          value: y,
          onChange: (U) => M(Number(U.target.value))
        }
      ),
      /* @__PURE__ */ s.jsx("span", { children: c.maxLabel ?? c.max ?? 100 }),
      !c.hideValue && /* @__PURE__ */ s.jsxs("output", { "aria-hidden": "true", children: [
        y,
        c.unit || ""
      ] })
    ] }),
    m === "action" && /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        className: "hmi-framework-action",
        disabled: !g,
        onClick: I,
        children: c.buttonLabel || v
      }
    ),
    m === "status" && /* @__PURE__ */ s.jsx("output", { className: "hmi-framework-value", children: z })
  ] }) });
}
function C1({ page: c, snapshot: u, store: f, onFeedback: r }) {
  return c ? c.pending ? /* @__PURE__ */ s.jsx("div", { className: "hmi-settings-framework", children: /* @__PURE__ */ s.jsxs("section", { className: "hmi-framework-section", children: [
    /* @__PURE__ */ s.jsx("h2", { children: c.title }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-framework-card hmi-framework-empty", children: [
      /* @__PURE__ */ s.jsx("h3", { children: "暂无可用内容" }),
      /* @__PURE__ */ s.jsx("p", { children: "此页面将在后续完善。" })
    ] })
  ] }) }) : /* @__PURE__ */ s.jsx("div", { className: "hmi-settings-framework", "data-framework-page": c.sourceId, children: c.sections.map((d, m) => /* @__PURE__ */ s.jsxs("section", { className: "hmi-framework-section", children: [
    /* @__PURE__ */ s.jsx("h2", { children: d.title }),
    d.description && /* @__PURE__ */ s.jsx("p", { className: "hmi-framework-description", children: d.description }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-framework-card", children: d.controls.map((p, v) => /* @__PURE__ */ s.jsx(
      D1,
      {
        control: p,
        values: u.values,
        session: u.session,
        store: f,
        onFeedback: r
      },
      `${p.key || p.label}-${p.type}-${v}`
    )) })
  ] }, `${d.title}-${m}`)) }) : null;
}
const yi = [
  {
    key: "quick",
    title: "快捷",
    tabs: [
      {
        key: "main",
        title: "快捷"
      }
    ]
  },
  {
    key: "doors",
    title: "门窗",
    tabs: [
      {
        key: "main",
        title: "门窗"
      }
    ]
  },
  {
    key: "lights",
    title: "灯光",
    tabs: [
      {
        key: "exterior",
        title: "车外灯光"
      },
      {
        key: "ambient",
        title: "氛围灯"
      }
    ]
  },
  {
    key: "energy",
    title: "能量中心",
    tabs: [
      {
        key: "charge",
        title: "充电"
      },
      {
        key: "discharge",
        title: "放电"
      }
    ]
  },
  {
    key: "driving",
    title: "驾驶偏好",
    tabs: [
      {
        key: "main",
        title: "驾驶偏好"
      }
    ]
  },
  {
    key: "assist",
    title: "辅助驾驶",
    tabs: [
      {
        key: "active",
        title: "主动安全"
      },
      {
        key: "blindSpot",
        title: "盲区辅助"
      },
      {
        key: "intelligent",
        title: "智能行车"
      }
    ]
  },
  {
    key: "display",
    title: "显示",
    tabs: [
      {
        key: "center",
        title: "中控屏"
      },
      {
        key: "cluster",
        title: "仪表屏"
      },
      {
        key: "hud",
        title: "HUD"
      }
    ]
  },
  {
    key: "sound",
    title: "声音",
    tabs: [
      {
        key: "volume",
        title: "声音"
      },
      {
        key: "effects",
        title: "音效"
      }
    ]
  },
  {
    key: "devices",
    title: "智能设备",
    tabs: [
      {
        key: "main",
        title: "智能设备"
      }
    ]
  },
  {
    key: "system",
    title: "系统",
    tabs: [
      {
        key: "main",
        title: "系统"
      }
    ]
  }
], T1 = {
  "quick/main": {
    sourceId: "C04012A1-1D00-4C72-B9D8-F8CBFBDEC427",
    title: "快捷",
    sections: []
  },
  "doors/main": {
    sourceId: "DED20482-D6D4-49B0-AF1C-798816AFDA96",
    title: "门窗",
    sections: []
  },
  "lights/exterior": {
    sourceId: "59E2842E-13E3-41B8-B6F8-53491694F82E",
    title: "车外灯光",
    sections: [
      {
        title: "车外灯光",
        controls: [
          {
            type: "segments",
            key: "exteriorLightMode",
            label: "车外灯光",
            options: [
              {
                value: "off",
                label: "关闭"
              },
              {
                value: "lowBeam",
                label: "近光灯"
              },
              {
                value: "position",
                label: "位置灯"
              },
              {
                value: "auto",
                label: "自动"
              }
            ],
            sourceIconOnlyOptions: [
              "lowBeam",
              "position"
            ]
          },
          {
            type: "toggle",
            key: "rearFogLight",
            label: "后雾灯",
            icon: "rear-fog"
          },
          {
            type: "segments",
            key: "headlightHeight",
            label: "前照明灯高度调节",
            options: [
              {
                value: "lowest",
                label: "最低"
              },
              {
                value: "low",
                label: "低"
              },
              {
                value: "middle",
                label: "中"
              },
              {
                value: "high",
                label: "高"
              },
              {
                value: "highest",
                label: "最高"
              }
            ],
            icon: "headlight-height"
          },
          {
            type: "toggle",
            key: "intelligentHighBeam",
            label: "智能远光辅助",
            description: "根据路况信息自动切换远近光或调整远光光型"
          },
          {
            type: "toggle",
            key: "rearPositionWithDrl",
            label: "后位置灯随日行灯开启",
            description: "白天日行灯点亮时，后位置灯同步点亮"
          }
        ]
      },
      {
        title: "场景灯光",
        controls: [
          {
            type: "segments",
            key: "followMeHome",
            label: "伴我回家",
            options: [
              {
                value: "off",
                label: "关闭"
              },
              {
                value: "15",
                label: "15s"
              },
              {
                value: "30",
                label: "30s"
              },
              {
                value: "60",
                label: "60s"
              }
            ],
            description: "锁车后大灯开启，照亮回家的路"
          },
          {
            type: "segments",
            key: "welcomeLighting",
            label: "迎送宾灯光",
            options: [
              {
                value: "off",
                label: "关闭"
              },
              {
                value: "cheerful",
                label: "欢快"
              },
              {
                value: "comfort",
                label: "舒适"
              },
              {
                value: "free",
                label: "自由"
              }
            ]
          },
          {
            type: "toggle",
            key: "chargingLightEffect",
            label: "充电光效"
          },
          {
            type: "toggle",
            key: "automaticDomeLight",
            label: "顶灯自动开启"
          }
        ]
      }
    ]
  },
  "lights/ambient": {
    sourceId: "DA5CF9B2-5E94-4020-B406-118E3FC4B908",
    title: "氛围灯",
    sections: [
      {
        title: "氛围灯",
        controls: [
          {
            type: "toggle",
            key: "ambientEnabled",
            label: "氛围灯电源"
          }
        ]
      },
      {
        title: "模式设置",
        controls: [
          {
            type: "segments",
            key: "ambientMode",
            label: "模式设置",
            options: [
              {
                value: "static",
                label: "静态"
              },
              {
                value: "music",
                label: "音乐律动"
              }
            ],
            enabledWhen: {
              key: "ambientEnabled",
              value: !0
            }
          },
          {
            type: "range",
            key: "ambientBrightness",
            label: "氛围灯亮度",
            unit: "",
            min: 0,
            max: 1,
            step: 0.01,
            rangeIsPrototype: !0,
            hideValue: !0,
            minLabel: "暗",
            maxLabel: "亮",
            enabledWhen: {
              key: "ambientEnabled",
              value: !0
            }
          }
        ]
      },
      {
        title: "颜色选择",
        controls: [
          {
            type: "segments",
            key: "ambientColorMode",
            label: "颜色选择",
            options: [
              {
                value: "single",
                label: "单色"
              },
              {
                value: "multiple",
                label: "多色"
              }
            ],
            enabledWhen: {
              key: "ambientEnabled",
              value: !0
            }
          },
          {
            type: "range",
            key: "ambientHuePosition",
            label: "颜色",
            unit: "",
            min: 0,
            max: 1,
            step: 0.01,
            rangeIsPrototype: !0,
            hideValue: !0,
            minLabel: "",
            maxLabel: "",
            enabledWhen: {
              key: "ambientEnabled",
              value: !0
            }
          }
        ]
      }
    ],
    dependencies: [
      "源内饰位图/遮罩尚待核对；本轮无需公开车辆图",
      "亮度与颜色条未印数值，其0..1只作原型位置比例，不能标成真实百分比或色温"
    ]
  },
  "sound/volume": {
    sourceId: "0DC2A89D-51B6-4AC1-90C1-BCE0C4D2137B",
    title: "声音",
    sections: [
      {
        title: "音源",
        controls: [
          {
            type: "range",
            key: "mediaVolume",
            label: "媒体",
            unit: "",
            icon: "volume-media",
            min: 0,
            max: 100,
            step: 1,
            rangeIsPrototype: !0,
            minLabel: "小",
            maxLabel: "大"
          },
          {
            type: "range",
            key: "callVolume",
            label: "通话",
            unit: "",
            icon: "volume-call",
            min: 0,
            max: 100,
            step: 1,
            rangeIsPrototype: !0,
            minLabel: "小",
            maxLabel: "大"
          },
          {
            type: "range",
            key: "voiceVolume",
            label: "语音",
            unit: "",
            icon: "volume-voice",
            min: 0,
            max: 100,
            step: 1,
            rangeIsPrototype: !0,
            minLabel: "小",
            maxLabel: "大"
          },
          {
            type: "range",
            key: "navigationVolume",
            label: "导航",
            unit: "",
            icon: "volume-navigation",
            min: 0,
            max: 100,
            step: 1,
            rangeIsPrototype: !0,
            minLabel: "小",
            maxLabel: "大"
          },
          {
            type: "status",
            label: "媒体声音",
            sessionKey: "muted",
            valueLabels: {
              true: "已静音",
              false: "未静音"
            }
          }
        ]
      },
      {
        title: "舱内声音",
        controls: [
          {
            type: "toggle",
            key: "systemPromptSound",
            label: "系统提示音",
            description: "屏幕按键反馈音、相机拍照提示音、通知提示音"
          },
          {
            type: "toggle",
            key: "rearSeatbeltReminder",
            label: "后排安全带未系提醒",
            description: "为保障行车安全请系好安全带"
          },
          {
            type: "toggle",
            key: "speedAdaptiveVolume",
            label: "音量随速",
            description: "车内媒体类应用音量，会随车速快慢自动调高或调低"
          },
          {
            type: "toggle",
            key: "autoHoldPromptSound",
            label: "自动驻车激活提示音",
            description: "自动驻车功能激活时发出提示音"
          },
          {
            type: "toggle",
            key: "gearPromptSound",
            label: "换挡提示音",
            description: "功能关闭后，切换挡位时不会发出提示音"
          },
          {
            type: "segments",
            key: "clusterPromptVolume",
            label: "仪表提示音",
            options: [
              {
                value: "low",
                label: "低"
              },
              {
                value: "middle",
                label: "中"
              },
              {
                value: "high",
                label: "高"
              }
            ],
            description: "可控制转向灯提示音、智驾报警提示音、智驾播报音等"
          }
        ]
      },
      {
        title: "媒体音量压低设置",
        controls: [
          {
            type: "toggle",
            key: "duckMediaForNavigation",
            label: "导航播报压低媒体音量"
          },
          {
            type: "toggle",
            key: "duckMediaForAssist",
            label: "驾驶辅助播报压低媒体音量"
          },
          {
            type: "toggle",
            key: "duckMediaForDoor",
            label: "开门时压低媒体音量"
          },
          {
            type: "toggle",
            key: "duckMediaForReverse",
            label: "倒车时压低媒体音量"
          }
        ]
      },
      {
        title: "舱外声音",
        controls: [
          {
            type: "toggle",
            key: "pedestrianWarning",
            label: "低速行人警示",
            description: "附近无行人时可临时关闭，根据法规，下次上电默认开启"
          }
        ]
      },
      {
        title: "其他",
        controls: [
          {
            type: "segments",
            key: "assistAnnouncement",
            label: "驾驶辅助播报",
            options: [
              {
                value: "off",
                label: "关闭"
              },
              {
                value: "simple",
                label: "简洁"
              },
              {
                value: "detailed",
                label: "详细"
              }
            ]
          },
          {
            type: "toggle",
            key: "smartKeyReminder",
            label: "智能钥匙状态提醒",
            description: "检测钥匙不在车内或电量低时将进行语音播报"
          }
        ]
      }
    ],
    notes: [
      "所有音量条仅印50，无数值端点；0..100为可操作框架假定范围，需明确原型性质，非设计证据。"
    ]
  },
  "sound/effects": {
    sourceId: "218E38E6-43A3-408A-AA1D-B8CD28350117",
    title: "音效",
    sections: [
      {
        title: "音效设置",
        controls: [
          {
            type: "segments",
            key: "soundEffectMode",
            label: "音效模式",
            options: [
              {
                value: "hifi",
                label: "HIFI原声"
              },
              {
                value: "hall",
                label: "音乐厅"
              },
              {
                value: "cinema",
                label: "影院"
              },
              {
                value: "livehouse",
                label: "LiveHouse"
              },
              {
                value: "surround",
                label: "3D环绕"
              }
            ],
            description: "根据您选择的模式，自动适应音场宽度，营造虚拟氛围"
          },
          {
            type: "toggle",
            key: "intelligentSoundFocus",
            label: "智能声场",
            description: "副驾和后排座位无人时，最佳听感区域自动调整为主驾"
          },
          {
            type: "segments",
            key: "soundFocus",
            label: "声场聚焦",
            options: [
              {
                value: "driver",
                label: "主驾"
              },
              {
                value: "passenger",
                label: "副驾"
              },
              {
                value: "front",
                label: "前排"
              },
              {
                value: "rear",
                label: "后排"
              },
              {
                value: "all",
                label: "全部"
              },
              {
                value: "custom",
                label: "自定义"
              }
            ],
            enabledWhen: {
              key: "intelligentSoundFocus",
              value: !1
            }
          },
          {
            type: "toggle",
            key: "aiMusicStyleAdaptation",
            label: "AI音乐曲风自动适配",
            description: "开启后，智能识别当前播放歌曲曲风并调整音效均衡器"
          },
          {
            type: "segments",
            key: "soundTone",
            label: "声场音色",
            options: [
              {
                value: "standard",
                label: "标准"
              },
              {
                value: "pop",
                label: "流行"
              },
              {
                value: "folk",
                label: "民谣"
              },
              {
                value: "electronic",
                label: "电子"
              },
              {
                value: "rock",
                label: "摇滚"
              },
              {
                value: "classic",
                label: "古典"
              },
              {
                value: "jazz",
                label: "爵士"
              },
              {
                value: "equalizer",
                label: "均衡器"
              }
            ],
            enabledWhen: {
              key: "aiMusicStyleAdaptation",
              value: !1
            }
          }
        ]
      }
    ],
    notes: [
      "自定义声场与均衡器显示为带角标入口；原稿没有展开面板，不应生成频段/参数。"
    ]
  },
  "display/center": {
    sourceId: "E774F988-391D-4062-868D-1BF6DF3384B8",
    title: "中控屏",
    sections: [
      {
        title: "中控屏",
        controls: [
          {
            type: "range",
            key: "centerBrightness",
            label: "中控屏亮度调节",
            unit: "",
            min: 0,
            max: 100,
            step: 1,
            rangeIsPrototype: !0,
            minLabel: "暗",
            maxLabel: "亮"
          },
          {
            type: "action",
            label: "自动",
            buttonLabel: "自动",
            feedback: "亮度自动模式的进一步规则原稿未定义。"
          },
          {
            type: "segments",
            key: "systemTheme",
            label: "系统主题",
            options: [
              {
                value: "auto",
                label: "自动"
              },
              {
                value: "light",
                label: "浅色"
              },
              {
                value: "dark",
                label: "深色"
              }
            ],
            description: "“自动”选项将根据日出日落时间自动切换深浅主题"
          },
          {
            type: "segments",
            key: "timeFormat",
            label: "时间制式",
            options: [
              {
                value: "12h",
                label: "12小时制"
              },
              {
                value: "24h",
                label: "24小时制"
              }
            ]
          },
          {
            type: "action",
            label: "屏幕清洁",
            buttonLabel: "屏幕清洁",
            feedback: "原稿未提供「屏幕清洁」展开内容；当前仅保留入口。"
          }
        ]
      }
    ]
  },
  "display/cluster": {
    sourceId: null,
    title: "仪表屏",
    sections: [],
    pending: !0,
    reason: "原稿只有子Tab标签；无对应内容画板或独立Symbol。"
  },
  "display/hud": {
    sourceId: null,
    title: "HUD",
    sections: [],
    pending: !0,
    reason: "原稿只有子Tab标签；无对应内容画板或独立Symbol。"
  },
  "energy/charge": {
    sourceId: "AA0717BC-8326-48E0-A12C-5072240D17E0",
    title: "充电",
    sections: [
      {
        title: "充电控制",
        controls: [
          {
            type: "status",
            label: "CLTC续航",
            value: "873 km"
          },
          {
            type: "status",
            label: "电量",
            value: "56%"
          },
          {
            type: "status",
            label: "充电状态",
            value: "超级充电中，剩余1小时30分钟"
          },
          {
            type: "action",
            label: "停止充电",
            buttonLabel: "停止充电",
            feedback: "当前仅为原型充电会话状态；未连接车辆充电设备。"
          },
          {
            type: "range",
            key: "chargeLimit",
            label: "充电限值",
            description: "充电至该电量将需要更长时间，建议长途出行时使用",
            unit: "%",
            min: 0,
            max: 100,
            step: 1,
            rangeIsPrototype: !0,
            minLabel: "低",
            maxLabel: "高"
          },
          {
            type: "status",
            label: "用车区间",
            value: "日常用车 / 长途用车"
          }
        ]
      },
      {
        title: "充电设置",
        controls: [
          {
            type: "toggle",
            key: "scheduledCharging",
            label: "定时充电"
          },
          {
            type: "action",
            label: "每天 19:23-23:24",
            buttonLabel: "每天 19:23-23:24",
            feedback: "原稿仅给出每天19:23–23:24，未提供时间选择面板。",
            enabledWhen: {
              key: "scheduledCharging",
              value: !0
            }
          },
          {
            type: "action",
            label: "立即预热/预冷",
            buttonLabel: "立即预热/预冷",
            feedback: "电池温度调节接口尚未接入。"
          },
          {
            type: "status",
            label: "电池温度",
            value: "对电池进行温度调节，会消耗一定电量以提高充电效率，建议去快充站时开启"
          },
          {
            type: "toggle",
            key: "navigationBatteryConditioning",
            label: "导航在途预热/预冷"
          },
          {
            type: "range",
            key: "chargeCurrentLimit",
            label: "充电电流限值",
            description: "请根据当前充电设备与环境选择合适电流，仅针对交流充电生效",
            unit: "A",
            min: 5,
            max: 32,
            step: 1
          }
        ]
      }
    ],
    notes: [
      "电流5A/32A端点及13A默认有原稿证据；其他能量条只印默认百分比，精确可调最小值/步长未给。",
      "CLTC873km、电量56%为原型静态样例，不代表实际车辆遥测。"
    ]
  },
  "energy/discharge": {
    sourceId: "D5DAA1CD-5B5E-409F-8DAF-5B4775DCC14D",
    title: "放电",
    sections: [
      {
        title: "放电控制",
        controls: [
          {
            type: "status",
            label: "CLTC续航",
            value: "873 km"
          },
          {
            type: "status",
            label: "电量",
            value: "56%"
          },
          {
            type: "status",
            label: "当前状态",
            value: "超级充电中，剩余1小时30分钟"
          },
          {
            type: "action",
            label: "停止放电",
            buttonLabel: "停止放电",
            feedback: "当前仅为原型放电会话状态；未连接车辆放电设备。"
          },
          {
            type: "range",
            key: "dischargeLimit",
            label: "充电限值",
            description: "设置放电电量过低，请关注电量并及时补能",
            unit: "%",
            min: 0,
            max: 100,
            step: 1,
            rangeIsPrototype: !0,
            minLabel: "低",
            maxLabel: "高"
          }
        ]
      },
      {
        title: "放电设置",
        controls: [
          {
            type: "toggle",
            key: "vehicleToVehicleDischarge",
            label: "对车放电"
          },
          {
            type: "toggle",
            key: "powerSocket",
            label: "电源插座"
          }
        ]
      }
    ],
    sourceInconsistencies: [
      "本放电页原稿仍写超级充电中及充电限值；不能悄悄修正文案或将其解释为真实运行状态。"
    ]
  },
  "driving/main": {
    sourceId: "66576840-72FF-4E51-96E3-63092093DCD9",
    title: "驾驶偏好",
    sections: [
      {
        title: "驾驶模式",
        controls: [
          {
            type: "segments",
            key: "drivingMode",
            label: "驾驶模式",
            options: [
              {
                value: "sport",
                label: "运动"
              },
              {
                value: "eco",
                label: "经济"
              },
              {
                value: "comfort",
                label: "舒适"
              },
              {
                value: "performance",
                label: "高能"
              },
              {
                value: "snow",
                label: "雪地"
              }
            ]
          },
          {
            type: "status",
            key: "drivingMode",
            label: "模式说明",
            valueLabels: {
              sport: "动力响应更积极，转向反馈更直接",
              eco: "降低能耗，延长续航",
              comfort: "轻松平顺，适合日常通勤",
              performance: "高输出响应，释放强劲动力",
              snow: "稳定牵引，适合低附着路面"
            }
          }
        ]
      },
      {
        title: "驾驶感受",
        controls: [
          {
            type: "segments",
            key: "regenerationLevel",
            label: "能量回收等级",
            options: [
              {
                value: "low",
                label: "低"
              },
              {
                value: "middle",
                label: "中"
              },
              {
                value: "high",
                label: "高"
              },
              {
                value: "adaptive",
                label: "自适应"
              }
            ],
            description: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验"
          },
          {
            type: "segments",
            key: "powerMode",
            label: "动力模式",
            options: [
              {
                value: "electric",
                label: "纯电优先"
              },
              {
                value: "hybrid",
                label: "油电混动"
              },
              {
                value: "preserve",
                label: "保电模式"
              }
            ],
            description: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验"
          },
          {
            type: "toggle",
            key: "forceElectric",
            label: "强制纯电"
          }
        ]
      },
      {
        title: "悬架",
        controls: [
          {
            type: "segments",
            key: "suspensionHeight",
            label: "悬架高度",
            options: [
              {
                value: "low",
                label: "低"
              },
              {
                value: "middle",
                label: "中"
              },
              {
                value: "high",
                label: "高"
              }
            ],
            description: "根据前方路况自动调节悬架高度，提高驾驶员行驶体检",
            enabledWhen: {
              key: "suspensionServiceMode",
              value: !1
            }
          },
          {
            type: "toggle",
            key: "speedAdaptiveSuspension",
            label: "悬架高度随车速自动调节"
          },
          {
            type: "toggle",
            key: "easyLoading",
            label: "便捷载物",
            description: "开启后，开后备箱时后轴下降到便捷载物高度"
          },
          {
            type: "toggle",
            key: "easyEntrySuspension",
            label: "便捷上下车自动调节"
          },
          {
            type: "toggle",
            key: "suspensionServiceMode",
            label: "悬架维修模式",
            description: "维修模式下，悬架高度调节被禁止"
          }
        ]
      },
      {
        title: "行驶辅助",
        controls: [
          {
            type: "toggle",
            key: "electronicParking",
            label: "电子驻车",
            description: "车辆停稳后按下按钮，电机驱动卡钳夹紧刹车盘以完成驻车制动"
          },
          {
            type: "toggle",
            key: "stabilityControl",
            label: "车身稳定系统",
            description: "提高车辆行驶的稳定性，减少车辆侧滑"
          },
          {
            type: "toggle",
            key: "hillDescent",
            label: "陡坡缓降",
            description: "车辆通过陡峭的下坡路段时，主动制动减速"
          },
          {
            type: "toggle",
            key: "comfortStop",
            label: "舒适停车"
          },
          {
            type: "toggle",
            key: "crabMode",
            label: "蟹行模式",
            description: "前后轮按照相同转角转动，车辆沿着车轮方向斜线行驶"
          },
          {
            type: "segments",
            key: "autoHoldActivation",
            label: "自动驻车",
            options: [
              {
                value: "automatic",
                label: "自动激活"
              },
              {
                value: "deepPress",
                label: "深踩激活"
              }
            ],
            description: "车辆刹停后，将自动激活驻车"
          }
        ]
      }
    ],
    sourceInconsistencies: [
      "动力模式说明重复能量回收说明；悬架说明末尾为行驶体检（原文如此）。"
    ],
    modeReferences: {
      sport: {
        sourceId: "D0B068C7-8330-4A5D-9B1F-77CC6A1543FF",
        cardDescription: "低趴姿态，迅捷响应",
        description: "动力响应更积极，转向反馈更直接"
      },
      eco: {
        sourceId: "4ED1BE6A-7003-4C83-ABC3-B397CC53E915",
        cardDescription: "节能续航，柔和平顺",
        description: "降低能耗，延长续航"
      },
      comfort: {
        sourceId: "0A9814AD-90E4-497F-973E-E3DCCE81F5E5",
        cardDescription: "轻松驾控，静谧平稳",
        description: "轻松平顺，适合日常通勤"
      },
      performance: {
        sourceId: "1FF4E1C7-8885-4305-BA8E-BEB409BAA415",
        cardDescription: "高功释放，强劲爆发",
        description: "高输出响应，释放强劲动力"
      },
      snow: {
        sourceId: "AA33908B-ECD5-46E6-9000-6D31A2F14FA2",
        cardDescription: "稳定防滑，安全起步",
        description: "稳定牵引，适合低附着路面"
      }
    }
  },
  "assist/active": {
    sourceId: "7F865A1B-FE21-4A36-9E84-3FAE1D34092A",
    title: "主动安全",
    sections: [
      {
        title: "前向安全",
        controls: [
          {
            type: "toggle",
            key: "forwardCollisionWarning",
            label: "前向碰撞预警",
            description: "车辆前方存在碰撞风险时，发出警报提醒"
          },
          {
            type: "segments",
            key: "forwardWarningSensitivity",
            label: "灵敏度设置",
            options: [
              {
                value: "low",
                label: "低挡"
              },
              {
                value: "middle",
                label: "中挡"
              },
              {
                value: "high",
                label: "高挡"
              }
            ],
            enabledWhen: {
              key: "forwardCollisionWarning",
              value: !0
            }
          },
          {
            type: "toggle",
            key: "automaticEmergencyBraking",
            label: "自动紧急制动",
            description: "车辆前方存在碰撞风险时，进行自动紧急制动"
          },
          {
            type: "toggle",
            key: "emergencySteering",
            label: "紧急转向辅助",
            description: "车辆前方存在碰撞风险时，进行紧急转向辅助"
          }
        ]
      },
      {
        title: "后向安全",
        controls: [
          {
            type: "toggle",
            key: "rearCollisionWarning",
            label: "后向碰撞预警",
            description: "检测到后方有快速接近的目标时，发出警报提醒"
          },
          {
            type: "toggle",
            key: "lowSpeedEmergencyBraking",
            label: "低速紧急制动",
            description: "车辆低速时，检测到碰撞风险，自动紧急制动"
          }
        ]
      },
      {
        title: "侧向安全",
        controls: [
          {
            type: "toggle",
            key: "laneDepartureAssist",
            label: "车道偏离辅助",
            description: "检测到车辆偏离车道时，将报警提示或辅助转向"
          },
          {
            type: "segments",
            key: "laneAssistMode",
            label: "辅助模式",
            options: [
              {
                value: "warning",
                label: "仅报警"
              },
              {
                value: "warningAndAssist",
                label: "仅报警与辅助"
              }
            ],
            enabledWhen: {
              key: "laneDepartureAssist",
              value: !0
            }
          },
          {
            type: "segments",
            key: "laneWarningMode",
            label: "报警方式",
            options: [
              {
                value: "sound",
                label: "声音"
              },
              {
                value: "vibration",
                label: "振动"
              }
            ],
            enabledWhen: {
              key: "laneDepartureAssist",
              value: !0
            }
          },
          {
            type: "toggle",
            key: "emergencyLaneKeeping",
            label: "紧急车道保持",
            description: "偏离车道存在碰撞风险，辅助车辆维持在自车道内"
          }
        ]
      }
    ]
  },
  "assist/blindSpot": {
    sourceId: null,
    title: "盲区辅助",
    sections: [],
    pending: !0,
    reason: "原稿只有子Tab标签；无对应内容画板或独立Symbol。"
  },
  "assist/intelligent": {
    sourceId: null,
    title: "智能行车",
    sections: [],
    pending: !0,
    reason: "原稿只有子Tab标签；无对应内容画板或独立Symbol。"
  },
  "devices/main": {
    sourceId: "4DA50D53-CA38-4FFC-BA56-D8E18D9DC221",
    title: "智能设备",
    sections: [
      {
        title: "车载设备",
        controls: [
          {
            type: "toggle",
            key: "refrigeratorPower",
            label: "车载冰箱",
            description: "已关机",
            descriptionLabels: {
              true: "已开启",
              false: "已关机"
            },
            feedback: "设备开关状态已更新；当前为本地原型。"
          },
          {
            type: "toggle",
            key: "fragrancePower",
            label: "智能香氛机",
            description: "已关机",
            descriptionLabels: {
              true: "已开启",
              false: "已关机"
            },
            feedback: "设备开关状态已更新；当前为本地原型。"
          }
        ]
      },
      {
        title: "智能家居",
        controls: [
          {
            type: "toggle",
            key: "robotVacuumPower",
            label: "扫地机器人",
            description: "已关机",
            descriptionLabels: {
              true: "已开启",
              false: "已关机"
            },
            feedback: "设备开关状态已更新；当前为本地原型。"
          },
          {
            type: "toggle",
            key: "deskLampPower",
            label: "智能台灯",
            description: "已关机",
            descriptionLabels: {
              true: "已开启",
              false: "已关机"
            },
            feedback: "设备开关状态已更新；当前为本地原型。"
          },
          {
            type: "toggle",
            key: "livingRoomTvPower",
            label: "客厅电视",
            description: "已关机",
            descriptionLabels: {
              true: "已开启",
              false: "已关机"
            },
            feedback: "设备开关状态已更新；当前为本地原型。"
          }
        ]
      },
      {
        title: "添加与管理设备",
        controls: [
          {
            type: "action",
            label: "添加设备",
            buttonLabel: "添加设备",
            feedback: "原稿未提供「添加设备」展开内容；当前仅保留入口。"
          },
          {
            type: "action",
            label: "管理设备",
            buttonLabel: "管理设备",
            feedback: "原稿未提供「管理设备」展开内容；当前仅保留入口。"
          }
        ]
      }
    ],
    notes: [
      "设备项原稿以电源图标作为开关，均已关机；框架可同一boolean驱动电源/状态，但不声称已连接真实设备。"
    ]
  },
  "system/main": {
    sourceId: "ECBC48EE-5E72-469A-A61A-809A8540F2F5",
    title: "系统",
    sections: [
      {
        title: "系统",
        controls: [
          {
            type: "status",
            label: "整车版本信息",
            value: "CAR OS 1.0.0"
          },
          {
            type: "status",
            label: "版本状态",
            value: "已是最新版本"
          },
          {
            type: "action",
            label: "查看详情",
            buttonLabel: "查看详情",
            feedback: "原稿未提供「查看详情」展开内容；当前仅保留入口。"
          },
          {
            type: "toggle",
            key: "automaticUpdate",
            label: "自动升级",
            description: "开启后，下次有新版本时，车辆将在02:00进行升级 "
          },
          {
            type: "toggle",
            key: "downloadUpdateWhenLocked",
            label: "锁车下载更新包"
          }
        ]
      },
      {
        title: "安全",
        controls: [
          {
            type: "toggle",
            key: "hidePersonalInformation",
            label: "信息隐藏",
            description: "开启后，将隐藏电话、日程、导航行迹等信息"
          }
        ],
        description: "隐私安全"
      },
      {
        title: "还原",
        controls: [
          {
            type: "action",
            label: "恢复出厂设置",
            buttonLabel: "恢复出厂设置",
            feedback: "当前仅为原型入口，不会清除设备、车辆或用户数据。"
          }
        ],
        description: "恢复出厂"
      }
    ],
    sourceInconsistencies: [
      "原画板误名车设-声音-声音；实际系统内容。",
      "隐私安全原稿复制两行完全相同的信息隐藏（同文案同初值），没有不同用途标识；框架暂合为一个语义状态，后续设计澄清后再拆分。"
    ]
  }
}, N1 = {
  exteriorLightMode: {
    type: "choice",
    choices: [
      "off",
      "lowBeam",
      "position",
      "auto"
    ],
    default: "off",
    scene: {
      path: "lights.mode",
      scale: 1
    }
  },
  rearFogLight: {
    type: "boolean",
    default: !1,
    scene: {
      path: "lights.rearFog",
      scale: 1
    }
  },
  headlightHeight: {
    type: "choice",
    choices: [
      "lowest",
      "low",
      "middle",
      "high",
      "highest"
    ],
    default: "lowest"
  },
  intelligentHighBeam: {
    type: "boolean",
    default: !0
  },
  rearPositionWithDrl: {
    type: "boolean",
    default: !0
  },
  followMeHome: {
    type: "choice",
    choices: [
      "off",
      "15",
      "30",
      "60"
    ],
    default: "off"
  },
  welcomeLighting: {
    type: "choice",
    choices: [
      "off",
      "cheerful",
      "comfort",
      "free"
    ],
    default: "off"
  },
  chargingLightEffect: {
    type: "boolean",
    default: !0
  },
  automaticDomeLight: {
    type: "boolean",
    default: !0
  },
  ambientEnabled: {
    type: "boolean",
    default: !0,
    scene: {
      path: "lights.ambientEnabled",
      scale: 1
    }
  },
  ambientMode: {
    type: "choice",
    choices: [
      "static",
      "music"
    ],
    default: "static",
    scene: {
      path: "lights.ambientMode",
      scale: 1
    }
  },
  ambientBrightness: {
    type: "range",
    default: 0.5,
    min: 0,
    max: 1,
    step: 0.01,
    unit: "",
    rangeSource: "normalized source geometric ratio; no product number or bounds printed",
    rangeIsPrototype: !0,
    scene: {
      path: "lights.ambientBrightness",
      scale: 1
    }
  },
  ambientColorMode: {
    type: "choice",
    choices: [
      "single",
      "multiple"
    ],
    default: "single",
    scene: {
      path: "lights.ambientColorMode",
      scale: 1
    }
  },
  ambientHuePosition: {
    type: "range",
    default: 0.5,
    min: 0,
    max: 1,
    step: 0.01,
    unit: "",
    rangeSource: "normalized source geometric ratio; no product number or bounds printed",
    rangeIsPrototype: !0,
    scene: {
      path: "lights.ambientHuePosition",
      scale: 1
    }
  },
  mediaVolume: {
    type: "range",
    default: 50,
    min: 0,
    max: 100,
    step: 1,
    unit: "",
    rangeSource: "unknown; only default number present in source",
    rangeIsPrototype: !0
  },
  callVolume: {
    type: "range",
    default: 50,
    min: 0,
    max: 100,
    step: 1,
    unit: "",
    rangeSource: "unknown; only default number present in source",
    rangeIsPrototype: !0
  },
  voiceVolume: {
    type: "range",
    default: 50,
    min: 0,
    max: 100,
    step: 1,
    unit: "",
    rangeSource: "unknown; only default number present in source",
    rangeIsPrototype: !0
  },
  navigationVolume: {
    type: "range",
    default: 50,
    min: 0,
    max: 100,
    step: 1,
    unit: "",
    rangeSource: "unknown; only default number present in source",
    rangeIsPrototype: !0
  },
  systemPromptSound: {
    type: "boolean",
    default: !0
  },
  rearSeatbeltReminder: {
    type: "boolean",
    default: !0
  },
  speedAdaptiveVolume: {
    type: "boolean",
    default: !0
  },
  autoHoldPromptSound: {
    type: "boolean",
    default: !0
  },
  gearPromptSound: {
    type: "boolean",
    default: !0
  },
  clusterPromptVolume: {
    type: "choice",
    choices: [
      "low",
      "middle",
      "high"
    ],
    default: "high"
  },
  duckMediaForNavigation: {
    type: "boolean",
    default: !0
  },
  duckMediaForAssist: {
    type: "boolean",
    default: !0
  },
  duckMediaForDoor: {
    type: "boolean",
    default: !0
  },
  duckMediaForReverse: {
    type: "boolean",
    default: !0
  },
  pedestrianWarning: {
    type: "boolean",
    default: !0
  },
  assistAnnouncement: {
    type: "choice",
    choices: [
      "off",
      "simple",
      "detailed"
    ],
    default: "detailed"
  },
  smartKeyReminder: {
    type: "boolean",
    default: !0
  },
  soundEffectMode: {
    type: "choice",
    choices: [
      "hifi",
      "hall",
      "cinema",
      "livehouse",
      "surround"
    ],
    default: "hall"
  },
  intelligentSoundFocus: {
    type: "boolean",
    default: !1
  },
  soundFocus: {
    type: "choice",
    choices: [
      "driver",
      "passenger",
      "front",
      "rear",
      "all",
      "custom"
    ],
    default: "passenger"
  },
  aiMusicStyleAdaptation: {
    type: "boolean",
    default: !1
  },
  soundTone: {
    type: "choice",
    choices: [
      "standard",
      "pop",
      "folk",
      "electronic",
      "rock",
      "classic",
      "jazz",
      "equalizer"
    ],
    default: "pop"
  },
  centerBrightness: {
    type: "range",
    default: 50,
    min: 0,
    max: 100,
    step: 1,
    unit: "",
    rangeSource: "unknown; only default number present in source",
    rangeIsPrototype: !0
  },
  systemTheme: {
    type: "choice",
    choices: [
      "auto",
      "light",
      "dark"
    ],
    default: "auto"
  },
  timeFormat: {
    type: "choice",
    choices: [
      "12h",
      "24h"
    ],
    default: "12h"
  },
  chargeLimit: {
    type: "range",
    default: 92,
    min: 0,
    max: 100,
    step: 1,
    unit: "%",
    rangeSource: "unknown; only default number present in source",
    rangeIsPrototype: !0
  },
  scheduledCharging: {
    type: "boolean",
    default: !0
  },
  navigationBatteryConditioning: {
    type: "boolean",
    default: !0
  },
  chargeCurrentLimit: {
    type: "range",
    default: 13,
    min: 5,
    max: 32,
    step: 1,
    unit: "A"
  },
  dischargeLimit: {
    type: "range",
    default: 15,
    min: 0,
    max: 100,
    step: 1,
    unit: "%",
    rangeSource: "unknown; only default number present in source",
    rangeIsPrototype: !0
  },
  vehicleToVehicleDischarge: {
    type: "boolean",
    default: !0
  },
  powerSocket: {
    type: "boolean",
    default: !0
  },
  drivingMode: {
    type: "choice",
    choices: [
      "sport",
      "eco",
      "comfort",
      "performance",
      "snow"
    ],
    default: "sport"
  },
  regenerationLevel: {
    type: "choice",
    choices: [
      "low",
      "middle",
      "high",
      "adaptive"
    ],
    default: "adaptive"
  },
  powerMode: {
    type: "choice",
    choices: [
      "electric",
      "hybrid",
      "preserve"
    ],
    default: "electric"
  },
  forceElectric: {
    type: "boolean",
    default: !0
  },
  suspensionHeight: {
    type: "choice",
    choices: [
      "low",
      "middle",
      "high"
    ],
    default: "high"
  },
  speedAdaptiveSuspension: {
    type: "boolean",
    default: !0
  },
  easyLoading: {
    type: "boolean",
    default: !0
  },
  easyEntrySuspension: {
    type: "boolean",
    default: !0
  },
  suspensionServiceMode: {
    type: "boolean",
    default: !0
  },
  electronicParking: {
    type: "boolean",
    default: !0
  },
  stabilityControl: {
    type: "boolean",
    default: !0
  },
  hillDescent: {
    type: "boolean",
    default: !0
  },
  comfortStop: {
    type: "boolean",
    default: !0
  },
  crabMode: {
    type: "boolean",
    default: !0
  },
  autoHoldActivation: {
    type: "choice",
    choices: [
      "automatic",
      "deepPress"
    ],
    default: "automatic"
  },
  forwardCollisionWarning: {
    type: "boolean",
    default: !0
  },
  forwardWarningSensitivity: {
    type: "choice",
    choices: [
      "low",
      "middle",
      "high"
    ],
    default: "low"
  },
  automaticEmergencyBraking: {
    type: "boolean",
    default: !0
  },
  emergencySteering: {
    type: "boolean",
    default: !0
  },
  rearCollisionWarning: {
    type: "boolean",
    default: !0
  },
  lowSpeedEmergencyBraking: {
    type: "boolean",
    default: !1
  },
  laneDepartureAssist: {
    type: "boolean",
    default: !0
  },
  laneAssistMode: {
    type: "choice",
    choices: [
      "warning",
      "warningAndAssist"
    ],
    default: "warning"
  },
  laneWarningMode: {
    type: "choice",
    choices: [
      "sound",
      "vibration"
    ],
    default: "sound"
  },
  emergencyLaneKeeping: {
    type: "boolean",
    default: !0
  },
  refrigeratorPower: {
    type: "boolean",
    default: !1
  },
  fragrancePower: {
    type: "boolean",
    default: !1
  },
  robotVacuumPower: {
    type: "boolean",
    default: !1
  },
  deskLampPower: {
    type: "boolean",
    default: !1
  },
  livingRoomTvPower: {
    type: "boolean",
    default: !1
  },
  automaticUpdate: {
    type: "boolean",
    default: !0
  },
  downloadUpdateWhenLocked: {
    type: "boolean",
    default: !0
  },
  hidePersonalInformation: {
    type: "boolean",
    default: !0
  }
}, zo = "var(--hmi-text-secondary)", ka = (c, u) => (f) => c.set(u, f), nt = (c, u, f) => ({ value: c, label: u, ...f ? { icon: f } : {} }), z1 = /* @__PURE__ */ s.jsx(Ht, { name: "info", className: "hmi-le-row-info" });
function ds({ y: c, title: u, field: f, snapshot: r, store: d, withInfo: m = !1, ...p }) {
  return /* @__PURE__ */ s.jsxs(Je, { y: c - 8, value: r.values[f], onChange: ka(d, f), label: u, ...p, children: [
    u,
    m && z1
  ] });
}
function Sn({ y: c, children: u, ...f }) {
  return /* @__PURE__ */ s.jsx(Ot, { y: c, size: 20, lineHeight: 30, color: zo, ...f, children: u });
}
function M1({ snapshot: c, store: u }) {
  const f = c.values;
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ s.jsx(bt, { title: "车外灯光", y: 240, height: 874 }),
    /* @__PURE__ */ s.jsx(ke, { y: 332, children: "车外灯光" }),
    /* @__PURE__ */ s.jsx(zt, { y: 398, width: 1030, label: "车外灯光", value: f.exteriorLightMode, onChange: ka(u, "exteriorLightMode"), items: [
      nt("off", "关闭"),
      { ...nt("lowBeam", "", "low-beam"), ariaLabel: "近光灯" },
      { ...nt("position", "", "position-light"), ariaLabel: "位置灯" },
      nt("auto", "自动")
    ] }),
    /* @__PURE__ */ s.jsxs("button", { type: "button", className: "hmi-setting-action hmi-le-fog", style: Oe(1502, 398, 322, 80), "aria-pressed": f.rearFogLight, onClick: () => u.set("rearFogLight", !f.rearFogLight), children: [
      /* @__PURE__ */ s.jsx(Ht, { common: !0, name: "rear-fog" }),
      /* @__PURE__ */ s.jsx("span", { children: "后雾灯" })
    ] }),
    /* @__PURE__ */ s.jsx(tt, { y: 534 }),
    /* @__PURE__ */ s.jsx(Ht, { common: !0, name: "headlight-height", style: Oe(440, 590, 48, 48) }),
    /* @__PURE__ */ s.jsx(ke, { x: 496, y: 593, children: "前照明灯高度调节" }),
    /* @__PURE__ */ s.jsx(zt, { y: 662, label: "前照明灯高度调节", value: f.headlightHeight, onChange: ka(u, "headlightHeight"), items: [
      nt("lowest", "最低"),
      nt("low", "低"),
      nt("middle", "中"),
      nt("high", "高"),
      nt("highest", "最高")
    ] }),
    /* @__PURE__ */ s.jsx(tt, { y: 798 }),
    /* @__PURE__ */ s.jsx(Je, { y: 854, value: f.intelligentHighBeam, onChange: ka(u, "intelligentHighBeam"), label: "智能远光辅助", icon: "wiper-row", description: "根据路况信息自动切换远近光或调整远光光型", children: "智能远光辅助" }),
    /* @__PURE__ */ s.jsx(Je, { y: 1014, value: f.rearPositionWithDrl, onChange: ka(u, "rearPositionWithDrl"), label: "后位置灯随日行灯开启", description: "白天日行灯点亮时，后位置灯同步点亮", children: "后位置灯随日行灯开启" }),
    /* @__PURE__ */ s.jsx(bt, { title: "场景灯光", y: 1230, height: 882 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1322, children: "伴我回家" }),
    /* @__PURE__ */ s.jsx(zt, { y: 1388, label: "伴我回家", value: f.followMeHome, onChange: ka(u, "followMeHome"), items: [nt("off", "关闭"), nt("15", "15s"), nt("30", "30s"), nt("60", "60s")] }),
    /* @__PURE__ */ s.jsx(Sn, { y: 1484, children: "锁车后大灯开启，照亮回家的路" }),
    /* @__PURE__ */ s.jsx(tt, { y: 1570 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1626, children: "迎送宾灯光" }),
    /* @__PURE__ */ s.jsx(zt, { y: 1692, label: "迎送宾灯光", value: f.welcomeLighting, onChange: ka(u, "welcomeLighting"), items: [nt("off", "关闭"), nt("cheerful", "欢快"), nt("comfort", "舒适"), nt("free", "自由")] }),
    /* @__PURE__ */ s.jsx(tt, { y: 1828 }),
    /* @__PURE__ */ s.jsx(ds, { y: 1884, title: "充电光效", field: "chargingLightEffect", snapshot: c, store: u }),
    /* @__PURE__ */ s.jsx(ds, { y: 2028, title: "顶灯自动开启", field: "automaticDomeLight", snapshot: c, store: u })
  ] });
}
function B1({ snapshot: c, store: u }) {
  const f = fs("/hmi-assets/settings/detail-light-energy/cabin.png", "/hmi-assets/settings/detail-light-energy/cabin-light.webp"), r = c.values;
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ s.jsx("div", { className: "hmi-le-cabin-mask-x", style: Oe(408, 88, 1448, 614), "aria-hidden": "true", children: /* @__PURE__ */ s.jsx("div", { className: "hmi-le-cabin-mask-y", children: /* @__PURE__ */ s.jsx("div", { className: "hmi-le-cabin-inner-x", children: /* @__PURE__ */ s.jsx("div", { className: "hmi-le-cabin-inner-y", children: /* @__PURE__ */ s.jsx(Le, { src: f, alt: "", draggable: "false", fetchPriority: "high" }) }) }) }) }),
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-setting-action hmi-le-ambient-power", style: Oe(971, 582, 322, 80), "aria-label": "氛围灯", "aria-pressed": r.ambientEnabled, onClick: () => u.set("ambientEnabled", !r.ambientEnabled), children: /* @__PURE__ */ s.jsx(Ht, { common: !0, name: "close" }) }),
    /* @__PURE__ */ s.jsx(ms, { y: 702, height: 468 }),
    /* @__PURE__ */ s.jsx(ke, { y: 734, children: "模式设置" }),
    /* @__PURE__ */ s.jsx(zt, { y: 800, width: 676, label: "氛围灯模式", value: r.ambientMode, onChange: ka(u, "ambientMode"), disabled: !r.ambientEnabled, items: [nt("static", "静态"), nt("music", "音乐律动")] }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-le-brightness", style: Oe(1148, 800, 676, 80), children: [
      /* @__PURE__ */ s.jsx("div", { className: "hmi-le-brightness-fill", style: { width: Math.max(24, 684 * r.ambientBrightness) } }),
      /* @__PURE__ */ s.jsx(Ht, { name: "nav-lights", className: "hmi-le-brightness-icon" }),
      /* @__PURE__ */ s.jsx("input", { type: "range", min: "0", max: "1", step: "0.01", value: r.ambientBrightness, disabled: !r.ambientEnabled, "aria-label": "氛围灯亮度", onChange: (d) => u.set("ambientBrightness", Number(d.target.value)) })
    ] }),
    /* @__PURE__ */ s.jsx(tt, { y: 936 }),
    /* @__PURE__ */ s.jsx(ke, { y: 992, children: "颜色选择" }),
    /* @__PURE__ */ s.jsx(zt, { y: 1058, width: 676, label: "氛围灯颜色模式", value: r.ambientColorMode, onChange: ka(u, "ambientColorMode"), disabled: !r.ambientEnabled, items: [nt("single", "单色"), nt("multiple", "多色")] }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-le-hue", style: Oe(1148, 1058, 676, 80), children: [
      /* @__PURE__ */ s.jsx("div", { className: "hmi-le-hue-gradient" }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-le-hue-thumb", style: { left: 4 + 600 * r.ambientHuePosition } }),
      /* @__PURE__ */ s.jsx("input", { type: "range", min: "0", max: "1", step: "0.01", value: r.ambientHuePosition, disabled: !r.ambientEnabled, "aria-label": "氛围灯颜色", onChange: (d) => u.set("ambientHuePosition", Number(d.target.value)) })
    ] })
  ] });
}
function k1({ snapshot: c, store: u, discharge: f }) {
  const r = f ? "dischargeLimit" : "chargeLimit", d = c.values[r], m = f ? 93 + (d - 15) * 6.68 : 627 + (d - 92) * 6.68;
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("div", { className: `hmi-le-energy-bar ${f ? "is-discharge" : ""}`, style: Oe(468, 900, 676, 80), children: /* @__PURE__ */ s.jsx("div", {}) }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-le-ticks", style: Oe(f ? 524 : 842, 988, f ? 422 : 302, 16), "aria-hidden": "true", children: Array.from({ length: f ? 71 : 51 }, (p, v) => /* @__PURE__ */ s.jsx("i", { style: { left: v * 6, height: v === 0 || v === (f ? 70 : 30) || v === 50 && !f ? 16 : 8 } }, v)) }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-le-limit-marker", style: Oe(468 + Math.min(674, Math.max(2, m)) - 2, 876, 4, 128), "aria-hidden": "true" }),
    /* @__PURE__ */ s.jsxs(Ot, { x: 468 + Math.min(674, Math.max(2, m)) - 60, y: 826, width: 120, height: 42, size: 28, lineHeight: 42, weight: 600, style: { textAlign: "center" }, children: [
      d,
      "%"
    ] }),
    /* @__PURE__ */ s.jsx("input", { className: "hmi-le-limit-input", style: Oe(468, 876, 676, 128), "aria-label": f ? "放电电量限值" : "充电限值", "aria-valuetext": `${d}%`, type: "range", min: "0", max: "100", step: "1", value: d, onChange: (p) => u.set(r, Number(p.target.value)) }),
    !f && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(Sn, { x: 893, y: 1008, children: "日常用车" }),
      /* @__PURE__ */ s.jsx(Sn, { x: 1043, y: 1008, children: "长途用车" })
    ] })
  ] });
}
function S0({ snapshot: c, store: u, onFeedback: f, discharge: r = !1 }) {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(ms, { y: 232, height: r ? 832 : 866, children: /* @__PURE__ */ s.jsx(qo, { name: r ? "discharge" : "charge", label: r ? "放电车辆示意" : "充电车辆示意" }) }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-le-cltc", style: Oe(468, 288, 64, 30), children: "CLTC" }),
    /* @__PURE__ */ s.jsx(Ot, { x: 468, y: 342, width: 129, height: 94, size: 72, lineHeight: 94, weight: 600, children: "873" }),
    /* @__PURE__ */ s.jsx(Ot, { x: 605, y: 371, width: 59, height: 60, size: 40, lineHeight: 60, weight: 600, children: "km" }),
    /* @__PURE__ */ s.jsx(Ot, { x: 720, y: 342, width: 90, height: 94, size: 72, lineHeight: 94, weight: 600, children: "56" }),
    /* @__PURE__ */ s.jsx(Ot, { x: 818, y: 371, width: 35, height: 60, size: 40, lineHeight: 60, weight: 600, children: "%" }),
    /* @__PURE__ */ s.jsx(Ot, { x: 468, y: 440, size: 28, lineHeight: 42, color: zo, children: "超级充电中，剩余1小时30分钟" }),
    /* @__PURE__ */ s.jsxs(Gl, { x: 468, y: 522, width: 321, onClick: () => f == null ? void 0 : f(`当前仅为原型${r ? "放" : "充"}电会话状态；未连接车辆${r ? "放" : "充"}电设备。`), children: [
      "停止",
      r ? "放" : "充",
      "电"
    ] }),
    /* @__PURE__ */ s.jsx(tt, { x: 468, y: 658, width: 676 }),
    /* @__PURE__ */ s.jsx(ke, { x: 468, y: 714, info: !1, children: "充电限值" }),
    /* @__PURE__ */ s.jsx(Ot, { x: 468, y: 760, size: 28, lineHeight: 42, color: zo, children: r ? "设置放电电量过低，请关注电量并及时补能" : "充电至该电量将需要更长时间，建议长途出行时使用" }),
    /* @__PURE__ */ s.jsx(k1, { snapshot: c, store: u, discharge: r })
  ] });
}
function R1({ snapshot: c, store: u, onFeedback: f }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ s.jsx(S0, { snapshot: c, store: u, onFeedback: f }),
    /* @__PURE__ */ s.jsx(ms, { y: 1154, height: 1024 }),
    /* @__PURE__ */ s.jsx(ds, { y: 1186, title: "定时充电", field: "scheduledCharging", snapshot: c, store: u }),
    /* @__PURE__ */ s.jsx(Gl, { y: 1314, width: 321, corner: !0, disabled: !c.values.scheduledCharging, onClick: () => f == null ? void 0 : f("原稿仅给出每天19:23–23:24，未提供时间选择面板。"), children: /* @__PURE__ */ s.jsxs("span", { className: "hmi-le-schedule", children: [
      /* @__PURE__ */ s.jsx("span", { children: "每天" }),
      /* @__PURE__ */ s.jsx("span", { children: "19:23-23:24" })
    ] }) }),
    /* @__PURE__ */ s.jsx(tt, { y: 1450 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1506, children: "电池温度" }),
    /* @__PURE__ */ s.jsx(Gl, { y: 1572, width: 321, onClick: () => f == null ? void 0 : f("电池温度调节接口尚未接入。"), children: "立即预热/预冷" }),
    /* @__PURE__ */ s.jsx(Sn, { y: 1668, children: "对电池进行温度调节，会消耗一定电量以提高充电效率，建议去快充站时开启" }),
    /* @__PURE__ */ s.jsx(ds, { y: 1730, title: "导航在途预热/预冷", field: "navigationBatteryConditioning", snapshot: c, store: u, withInfo: !0 }),
    /* @__PURE__ */ s.jsx(tt, { y: 1898 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1954, children: "充电电流限值" }),
    /* @__PURE__ */ s.jsx(j1, { y: 2020, width: 676, min: 5, max: 32, step: 1, minLabel: "5A", maxLabel: "32A", suffix: "A", label: "充电电流限值", value: c.values.chargeCurrentLimit, onChange: ka(u, "chargeCurrentLimit"), thumbWidth: 152 }),
    /* @__PURE__ */ s.jsx(Sn, { y: 2116, children: "请根据当前充电设备与环境选择合适电流，仅针对交流充电生效" })
  ] });
}
function L1({ snapshot: c, store: u, onFeedback: f }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-le-page", children: [
    /* @__PURE__ */ s.jsx(S0, { snapshot: c, store: u, onFeedback: f, discharge: !0 }),
    /* @__PURE__ */ s.jsx(ms, { y: 1120, height: 320 }),
    /* @__PURE__ */ s.jsx(ds, { y: 1152, title: "对车放电", field: "vehicleToVehicleDischarge", snapshot: c, store: u, withInfo: !0 }),
    /* @__PURE__ */ s.jsx(ds, { y: 1296, title: "电源插座", field: "powerSocket", snapshot: c, store: u, withInfo: !0 })
  ] });
}
const O1 = {
  "lights/exterior": { Component: M1, height: 2296, sourceId: "59E2842E-13E3-41B8-B6F8-53491694F82E" },
  "lights/ambient": { Component: B1, height: 1298, originY: 88, sourceId: "DA5CF9B2-5E94-4020-B406-118E3FC4B908" },
  "energy/charge": { Component: R1, height: 2302, sourceId: "AA0717BC-8326-48E0-A12C-5072240D17E0" },
  "energy/discharge": { Component: L1, height: 1564, sourceId: "D5DAA1CD-5B5E-409F-8DAF-5B4775DCC14D" }
}, _1 = `// Coordinates are on the full driving-mode card, including its empty right side.
// These asymmetric packets have a small hot head and a longer, dimmer wake.
float flowPacket(float cycles, float head, float tail) {
    float d = fract(cycles + 0.5) - 0.5;
    float width = d > 0.0 ? head : tail;
    return exp(-d * d / (width * width));
}

float flowWindow(float x, float lo, float hi, float feather) {
    return smoothstep(lo, lo + feather, x) * (1.0 - smoothstep(hi - feather, hi, x));
}

float flowRed(vec3 c) {
    return max(0.0, c.r - max(c.g, c.b) * 0.92);
}

float flowGold(vec3 c) {
    return max(0.0, min(c.r - c.b, (c.g - c.b) * 2.1));
}

// Both the background packets and their broader paint reflections use the
// same physical lane, distance and accelerating clock.
vec2 sportLightTravel(float x, float t, float seed, float depth) {
    float velocity = mix(2.80, 4.30, depth * 0.86 + seed * 0.14);
    float pitch = mix(0.63, 0.94, seed);
    float travelTime = t - 0.065 * (1.0 - exp(-t / 0.065));
    float cycle = (x - velocity * travelTime) / pitch + seed * 7.3;
    return vec2((fract(cycle + 0.73) - 0.73) * pitch, velocity / 48.);
}

vec4 flowSport(vec2 p, vec3 source, float t) {
    // A tracked, left-facing car sees the environment travel to the right.
    // Vary the distance between lights independently of their speed. Large
    // gaps and a real exposure length keep the direction readable at 30 Hz.
    float rowHeight = 0.032;
    float row = floor((p.y - 0.349) / rowHeight);
    float seed = fract(sin(row * 17.19 + 1.77) * 331.57);
    float depth = clamp(row / 11.0, 0.0, 1.0);
    vec2 travel = sportLightTravel(p.x, t, seed, depth);
    float offset = travel.x, exposure = travel.y;
    float tip = 1.0 - smoothstep(-0.004, 0.024, offset);
    float head = tip * smoothstep(-exposure, -exposure * 0.33, offset);
    float tailLength = mix(0.24, 0.40, depth);
    float tail = tip * smoothstep(-tailLength, -0.025, offset);

    float lean = (seed - 0.50) * 0.013;
    float laneY = 0.349 + (row + 0.31 + 0.38 * seed) * rowHeight;
    float distanceY = abs(p.y - laneY - lean * (p.x - 0.34));
    float width = mix(0.0014, 0.0032, depth) * (0.73 + 0.42 * head);
    float filament = exp(-distanceY / width);
    float halo = exp(-distanceY / (width * 3.6));
    float field = flowWindow(p.x, 0.002, 0.679, 0.045) * flowWindow(p.y, 0.349, 0.728, 0.025);
    // Let the faster foreground lanes dominate. Above the roofline just a
    // few quieter beams cross the dark negative space.
    float crest = smoothstep(0.36, 0.49, p.y);
    float strength = mix(0.16 + 0.15 * seed, 0.75 + 0.22 * seed, crest);
    float jet = strength * (filament * (0.80 * tail + 0.54 * head) + 0.25 * halo * tail);

    float red = flowRed(source);
    vec2 direction = vec2(1.0, lean);
    float traced = 0.54 * red
        + 0.31 * flowRed(texture2D(uArt, p - 0.019 * direction).rgb)
        + 0.15 * flowRed(texture2D(uArt, p - 0.046 * direction).rgb);
    float printed = traced * (0.16 + 0.90 * tail + 0.40 * head);
    float floorGlint = red * flowWindow(p.y, 0.69, 0.81, 0.026) * tail;
    float heat = clamp(head * filament + 0.38 * red * head, 0.0, 1.0);
    return vec4(mix(vec3(1.0, 0.067, 0.033), vec3(1.0, 0.45, 0.24), heat),
        min(0.94, field * (jet + printed) + 0.44 * floorGlint));
}

// The fixed side photograph supplies panel highlights and recessed details.
float sportPaintPacket(float x, float t, float row) {
    float seed=fract(sin(row*17.19+1.77)*331.57);
    vec2 lamp=sportLightTravel(x,t,seed,row/11.);
    // A curved clearcoat integrates the short hard tip and its longer wake.
    float centre=lamp.x+.082;
    float width=mix(.104,.151,smoothstep(0.,.07,-centre))+.28*lamp.y;
    return exp(-centre*centre/(width*width));
}

vec3 sportPaintReflection(vec2 p, vec3 base, float t) {
    vec2 px=p*vec2(2172.,1044.);
    float front=exp(-pow(abs(px.x-421.)/94.,2.));
    float rear=exp(-pow(abs(px.x-1015.)/98.,2.));
    float shoulder=590.-.023*(px.x-550.)-6.*front+2.*rear;
    float side=(px.y-shoulder)/(12.+5.*rear);
    float shoulderLobe=exp(-side*side);
    float crease=(px.y-(663.-.025*(px.x-580.)))/12.;
    float lowerLobe=exp(-crease*crease);
    float luminance=dot(base,vec3(.213,.715,.072));
    float response=smoothstep(.085,.48,luminance)*(1.-smoothstep(.78,.99,luminance));
    float rayX=p.x+.029*front-.042*rear+clamp(side,-2.,2.)*.011;
    float upper=shoulderLobe*sportPaintPacket(rayX,t,6.);
    float lower=lowerLobe*sportPaintPacket(p.x+.055+.016*rear,t,9.);
    vec3 light=upper*vec3(.118,.035,.029)+lower*vec3(.070,.012,.009);
    return base+(1.-base)*light*response;
}

vec4 flowEco(vec2 p, vec3 source, float t) {
    // The upper triangular aurora folds about the bright hinge at (0.066,0.417).
    // The folds fan out as they travel, and the foot sweeps along the floor.
    float x = p.x - 0.066;
    float outer = 0.417 - x * 0.74;
    float depth = max(0.014, x * 0.91);
    float v = (p.y - outer) / depth;
    float sway = sin(t * 0.83 - x * 6.0);
    float fold = v - (0.40 + 0.30 * sway + 0.06 * sin(x * 20.0 - t * 0.62));
    float fan = flowWindow(x, -0.001, 0.422, 0.044) * flowWindow(v, -0.085, 1.13, 0.14);
    float crest = exp(-abs(fold) / 0.050);
    float veil = exp(-abs(fold + 0.065) / 0.225);
    float light = max(0.0, source.g - 0.5 * (source.r + source.b));
    vec3 borrowed = texture2D(uArt, p + vec2(0.0, 0.012 * sway)).rgb;
    float soft = max(0.0, borrowed.g - (borrowed.r + borrowed.b) * 0.5);
    float rim = exp(-abs(p.y - outer - x * 0.019 * sin(t * 0.73 - x * 7.0)) / 0.0035);
    float upper = fan * (0.41 * veil + 0.33 * crest + 0.24 * soft + 0.28 * rim);
    float planePhase = (p.x - 0.92 * p.y) * 1.7 - t * 0.187;
    float down = flowWindow(p.y, 0.395, 0.75, 0.036)
        * flowPacket(planePhase, 0.064, 0.16) * (0.12 * soft + light * 1.22);
    return vec4(mix(vec3(0.24, 0.90, 0.41), vec3(0.59, 1.0, 0.55), crest),
        clamp(upper + down, 0.0, 0.83));
}

vec4 flowPerformance(vec2 p, vec3 source, float t) {
    // Arc length follows the perspective of the photographed gold vortex.
    vec2 extent = vec2(0.289, 0.13);
    vec2 q = (p - vec2(0.35, 0.571)) / extent;
    float angle = atan(q.y, q.x + 0.000001);
    float phase = angle * 0.15915494;
    float radius = length(q);
    float primary = flowPacket(phase - t * 0.335, 0.030, 0.128);
    float secondary = flowPacket(phase - t * 0.222 + 0.365, 0.029, 0.111);
    float gold = flowGold(source);
    // Transport a second sampling of the real ribbon around its tangent. A
    // tether to the photographed light keeps its loops in the original volume.
    vec2 tangent = vec2(-q.y, q.x) * extent;
    vec2 displacement = tangent * (0.073 + 0.047 * sin(angle * 3.0 - t * 1.9));
    float transported = flowGold(texture2D(uArt, p - displacement).rgb);
    float radial = radius - 0.95 + 0.128 * sin(3.0 * angle + t * 1.45)
        + 0.055 * sin(5.0 * angle - t * 1.3);
    float filament = exp(-abs(radial) * 40.0);
    float field = flowWindow(p.x, 0.017, 0.676, 0.037) * flowWindow(p.y, 0.227, 0.742, 0.032);
    float support = smoothstep(0.023, 0.25, gold + transported);
    float energy = field * (transported * (0.34 + 1.17 * primary + 0.73 * secondary)
        + gold * (0.72 * primary + 0.36 * secondary)
        + support * filament * (0.10 + 0.77 * primary));
    float floorLight = gold * flowWindow(p.y, 0.689, 0.842, 0.033)
        * flowPacket(p.x * 2.6 - t * 0.37, 0.055, 0.19);
    return vec4(mix(vec3(1.0, 0.45, 0.12), vec3(1.0, 0.84, 0.44), primary),
        clamp(energy + floorLight * 0.48, 0.0, 0.92));
}

vec4 flowLight(vec2 p, vec3 source, float t, int mode) {
    if (mode == 0) return flowSport(p, source, t);
    if (mode == 1) return flowEco(p, source, t);
    if (mode == 3) return flowPerformance(p, source, t);
    return vec4(0.0);
}
`, U1 = `// UVs are registered to the entire Sketch card, including its empty right side.
float atmoBand(float distanceToPath, float width) {
  return exp(-distanceToPath * distanceToPath / (width * width));
}

float atmoCrest(float phase) {
  // Cosine lobes join seamlessly as each packet travels around the arc.
  float wave = 0.5 + 0.5 * cos(phase);
  return wave * wave * wave;
}

vec4 comfortLight(vec2 p, vec3 source, float t) {
  vec2 dome = (p - vec2(0.348, 0.689)) / vec2(0.323, 0.487);
  float radius = length(dome);
  float angle = atan(-dome.y, dome.x);
  float shell = smoothstep(0.48, 0.78, radius) * (1.0 - smoothstep(1.00, 1.075, radius));
  shell *= 1.0 - smoothstep(0.679, 0.711, p.y);

  // Carry the original blue strands along the curvature. Their irregular
  // spacing and width survive the motion instead of becoming concentric rings.
  float offset = 0.055 * sin(2.0 * angle - t * 0.72) + 0.033 * sin(4.2 * angle - t * 0.46);
  vec2 tangent = vec2(-dome.y, dome.x) * vec2(0.323, 0.487);
  vec3 advected = texture2D(uArt, clamp(p + tangent * offset, 0.0, 1.0)).rgb;
  float silk = smoothstep(0.038, 0.48, advected.b - advected.r);
  float original = smoothstep(0.025, 0.40, source.b - source.r);
  float packet = atmoCrest(3.4 * angle - t * 1.02);
  float rim = 0.931 + 0.035 * sin(3.8 * angle - 0.66 * t) + 0.019 * sin(7.1 * angle + 0.47 * t);
  float thread = atmoBand(radius - rim, 0.012) + 0.32 * atmoBand(radius - rim, 0.049);
  float aurora = shell * ((0.07 + 0.32 * packet) * silk + 0.11 * original * packet
                        + 0.27 * atmoCrest(2.2 * angle - t * 0.79 + 1.6) * thread);

  // Reflected front lip of the dome. A travelling highlight follows the
  // photographed ellipse, with a softer, displaced reflection below it.
  vec2 ring = (p - vec2(0.348, 0.688)) / vec2(0.318, 0.069);
  float ringAngle = atan(ring.y, ring.x);
  float orbit = atmoCrest(2.0 * ringAngle + 0.90 * t);
  float lip = atmoBand(length(ring) - 1.0, 0.046);
  float reflected = atmoBand(length(ring - vec2(0.0, 0.12)) - 1.0, 0.09);
  float front = smoothstep(-0.10, 0.25, ring.y);
  float floorLight = (0.31 * lip + 0.12 * reflected * front) * orbit * (0.45 + 0.55 * original);
  return vec4(mix(vec3(0.26, 0.55, 1.0), vec3(0.60, 0.89, 1.0), clamp(thread * packet + lip, 0.0, 1.0)),
              min(0.76, aurora + floorLight));
}

vec2 atmoGrainHash(vec2 cell) {
  vec3 h = fract(cell.xyx * vec3(0.1031, 0.11369, 0.13787));
  h += dot(h, h.yxz + 19.19);
  return fract((h.xx + h.yz) * h.zy);
}

float snowGrains(vec2 p, float t, vec2 grid, vec2 wind) {
  vec2 uv = p * grid - t * wind;
  vec2 seed = atmoGrainHash(floor(uv));
  vec2 d = fract(uv) - (0.5 + (seed - 0.5) * 0.55);
  // Narrow streaks crossing the flow at a slight angle, with a diffuse edge.
  d.y += d.x * 0.24;
  float size = 0.68 + seed.x * 0.50;
  vec2 q = d / (vec2(0.156, 0.079) * size);
  return (1.0 - smoothstep(0.06, 1.35, length(q))) * smoothstep(0.28, 0.91, seed.y);
}

vec4 snowLight(vec2 p, vec3 source, float t) {
  float x = p.x;
  float edge = smoothstep(0.004, 0.087, x) * (1.0 - smoothstep(0.584, 0.697, x));
  float plumeY = 0.628 - 0.226 * sin(clamp((x - 0.047) / 0.635, 0.0, 1.0) * 3.14159)
               + 0.026 * sin(x * 17.0 - t * 0.75);
  float plume = atmoBand(p.y - plumeY, 0.091);
  float groundY = 0.692 + 0.013 * sin(x * 22.0 - t * 1.35);
  float drift = atmoBand(p.y - groundY, 0.045);
  float gust = 0.43 + 0.57 * atmoCrest(x * 15.0 - t * 1.40 + sin(x * 9.0));
  float envelope = edge * min(1.0, plume + drift);
  if (envelope < 0.002) return vec4(0.0);

  // Follow the archived snow plume as well as adding mobile ice crystals.
  // Two flow scales keep the white spray from blinking as a single sheet.
  vec2 displace = vec2(0.015 * sin(x * 15.0 - t * 1.55),
                       0.009 * sin(x * 25.0 - t * 1.37));
  vec3 swept = texture2D(uArt, clamp(p - displace, 0.0, 1.0)).rgb;
  float smoke = smoothstep(0.14, 0.62, swept.b) * (0.36 + 0.64 * gust);
  float ice = smoothstep(0.12, 0.60, source.b);
  vec2 curl = vec2(p.x, p.y + 0.023 * sin(12.0 * x - 0.63 * t) + 0.009 * sin(x * 25.0));
  float far = snowGrains(curl, t, vec2(116.0, 55.0), vec2(3.25, -0.58));
  float near = snowGrains(curl + vec2(0.37, 0.62), t, vec2(76.0, 38.0), vec2(4.70, -0.96));
  float frost = envelope * (0.24 * smoke + 0.27 * far + (0.28 + 0.30 * gust) * near);
  float veil = 0.07 * edge * drift * gust * (0.32 + ice);
  return vec4(mix(vec3(0.60, 0.75, 0.89), vec3(0.94, 0.97, 1.0), near), min(0.80, frost + veil));
}

vec4 atmosphereLight(vec2 p, vec3 source, float t, int mode) {
  if (mode == 2) return comfortLight(p, source, t);
  return snowLight(p, source, t);
}
`, q1 = `precision highp float;
varying vec2 uv;
uniform sampler2D uArt;
uniform sampler2D uMask;
uniform sampler2D uPrevious;
uniform sampler2D uRoad;
uniform vec2 uWheelPace;
uniform float uHandoff;
uniform int uMode;
uniform float uTime;
uniform vec3 uCard;
uniform float uLight;

#include FLOW
#include ATMOSPHERE

vec3 onCard(vec4 pixel) {
  return mix(uCard,pixel.rgb,pixel.a);
}
float energy(vec3 rgb) {
  if (uMode == 0) return rgb.r - rgb.g;
  if (uMode == 1) return rgb.g - rgb.r;
  if (uMode == 2) return rgb.b - rgb.r;
  if (uMode == 3) return rgb.r - rgb.b;
  return rgb.b * .74 + rgb.g * .26;
}

vec3 passingAsphalt(vec2 p, vec3 lit, vec3 base) {
  // Project one moving road plane into the tracking shot. At tyre contact
  // the road travels one photographed tyre circumference per revolution.
  float rise=uWheelPace.y;
  float running=min(uTime,rise);
  float elapsed=.5*running*running/rise+max(0.,uTime-rise);
  float travel=elapsed*(6.2831853*70./2172.)/uWheelPace.x;
  float scale=(p.y-.53)/(.710-.53);
  vec2 world=vec2((p.x-.34)/scale-travel, .53/scale);
  // Keep long, individually trackable patches in the foreground. A fine
  // texture alone slips by more than one feature per frame at this wheel rate.
  vec2 st=world*vec2(1.85,9.7);
  float broad=texture2D(uRoad,st+vec2(.08,.27)).r-.5;
  vec2 fine=st*vec2(1.67,1.33)+vec2(.28,-.44);
  // Integrate the grain along its travel during a 1/100 s exposure.
  float shutter=(6.2831853*70./2172.)/uWheelPace.x*min(1.,running/rise)*.005*1.85*1.67;
  float grain=(texture2D(uRoad,fine-vec2(shutter,0.)).r
             +2.*texture2D(uRoad,fine).r
             +texture2D(uRoad,fine+vec2(shutter,0.)).r)*.25-.5;
  float relief=.62*broad+.38*grain;
  // Broken, oblique wet seams are fixed to the road, with different offsets
  // and lengths. Their larger features survive frame sampling even close up.
  float course=world.y*24.0;
  float row=floor(course);
  float seed=fract(sin(row*17.13+1.23)*3965.19);
  float along=world.x*mix(1.06,1.69,seed)+seed*8.;
  float cell=fract(sin((floor(along)+row*1.17)*13.29)*1352.83);
  float offset=fract(along)-(.44+.12*cell);
  float length=mix(.13,.39,cell);
  float taper=1.-smoothstep(.08,1.,abs(offset)/length);
  float crosswise=fract(course)-(.30+.38*seed)-offset*(.23+.61*cell);
  float wet=taper*exp(-crosswise*crosswise/(.008+.012*taper));
  float shine=smoothstep(.045,.34,relief)+wet*(.56+.40*broad);
  float flank=smoothstep(.12,.23,abs(p.x-.337));
  float red=clamp((base.r-base.g)*2.8+flank*.67,0.,1.);
  vec3 glints=mix(vec3(.175,.172,.185),vec3(.29,.072,.045),red);
  vec3 pavement=lit*(1.+relief*.46)+vec3(.09)*relief+glints*shine;
  float zone=smoothstep(.683,.723,p.y)*(1.-smoothstep(.86,.977,p.y))
            *smoothstep(.003,.055,p.x)*(1.-smoothstep(.588,.686,p.x));
  return mix(lit,max(vec3(0.),pavement),zone);
}

vec3 passingRedLight(vec2 p,vec3 base) {
  // The brightest streaks are printed in the artwork. Transport those too:
  // sample only the clean light field *behind* the bumper and mirror the
  // ends of the strip. The car is never sampled into the passing scenery.
  float speed=3.58;
  float elapsed=uTime-.065*(1.-exp(-uTime/.065));
  float track=p.x-speed*elapsed;
  float phase=track/.83+p.y*2.7;
  float scan=1.-abs(2.*fract(phase)-1.);
  float next=1.-abs(2.*fract(track/1.16-p.y*3.2+.31)-1.);
  vec3 raw=onCard(texture2D(uArt,vec2(mix(.567,.647,scan),p.y)));
  vec3 distant=onCard(texture2D(uArt,vec2(mix(.569,.645,next),p.y-.002)));
  float moving=.77*flowRed(raw)+.33*flowRed(distant);
  float red=flowRed(base);
  vec3 dark=max(vec3(0.),base-red*vec3(.94,.085,.052));
  vec3 carried=dark+moving*mix(vec3(.94,.06,.025),vec3(1.,.25,.12),smoothstep(.25,.85,moving));
  float field=flowWindow(p.y,.42,.765,.055)*flowWindow(p.x,.008,.673,.055);
  return mix(base,carried,field*.94);
}

vec3 carryBackground(vec2 p,vec3 base) {
  if(uMode==0) return passingRedLight(p,base);
  // Transport the printed light itself as well as the travelling highlights.
  // The two streams trade weight halfway through each cycle so the texture
  // can move in one direction indefinitely without a visible wrap.
  vec2 flow;
  float rate;
  vec2 ring=p-vec2(.35,.63);
  if (uMode==1) {flow=vec2(.009,.022);rate=.40;}
  else if (uMode==2) {flow=vec2(-ring.y*.095,ring.x*.19);rate=.58;}
  else if (uMode==3) {flow=vec2(-ring.y*.23,ring.x*.17);rate=1.17;}
  else {flow=vec2(.032,-.011+.005*sin(25.*p.x+uTime));rate=.91;}
  float phase=fract(uTime*rate + p.y*.69);
  vec2 a=p-flow*(phase-.5), b=p-flow*(fract(phase+.5)-.5);
  vec3 carried=mix(onCard(texture2D(uArt,b)),onCard(texture2D(uArt,a)),1.-abs(2.*phase-1.));
  float freePath=min(texture2D(uMask,a).r,texture2D(uMask,b).r);
  float material=smoothstep(.032,.37,max(energy(base),energy(carried)));
  float floorFade=1.-smoothstep(.72,.87,p.y);
  return mix(base,carried,material*freePath*floorFade*.83);
}

void main() {
  vec2 p=uv;
  vec2 mask=texture2D(uMask,p).rg;
  float paint=uMode==0 ? mask.g : 0.;
  float matte=max(mask.r,paint) * (1.0-smoothstep(.66,.72,p.x));
  if (matte < .003) { gl_FragColor=vec4(0.); return; }
  vec3 base=onCard(texture2D(uArt,p));
  vec3 target;
  if (paint>.003) {
    target=sportPaintReflection(p,base,uTime);
  } else {
    vec3 moved=carryBackground(p,base);
    vec4 core;
    if (uMode==2 || uMode==4) core=atmosphereLight(p,base,uTime,uMode);
    else core=flowLight(p,uMode==0 ? moved : base,uTime,uMode);
    target=moved + (1.-moved)*core.rgb*min(core.a*.95,.82);
    if(uMode==0 && p.y>.683) target=passingAsphalt(p,target,base);
  }
  // Output only the signed change relative to the underlying photograph.
  // This keeps its alpha, card background and wide-gamut static pixels intact.
  target=mix(base,target,smoothstep(0.,uMode==0 ? .18 : .43,uTime));
  if (uHandoff>0.) target=mix(target,paint>.003 ? base : onCard(texture2D(uPrevious,p)),uHandoff);
  // The same moving light on the brighter paint and studio surface reads
  // with less contrast than in the dark illustration.
  vec3 delta=(target-base)*mix(1.,.44,uLight);
  vec3 cover=max(delta/max(1.-base,vec3(.001)),-delta/max(base,vec3(.001)));
  float alpha=clamp(max(cover.r,max(cover.g,cover.b)),0.,1.);
  vec3 premul=clamp(base*alpha+delta,vec3(0.),vec3(alpha));
  gl_FragColor=vec4(premul,alpha)*matte;
}
`, H1 = ["sport", "eco", "comfort", "performance", "snow"], Y1 = `attribute vec2 point;
varying vec2 uv;
void main() {
  uv = vec2((point.x+1.)*.36,(1.-point.y)*.5);
  gl_Position=vec4(point,0.,1.);
}`, G1 = q1.replace("#include FLOW", _1).replace("#include ATMOSPHERE", U1);
function Q1(c) {
  const u = document.createElement("canvas");
  u.width = 1040, u.height = 500;
  const f = u.getContext("2d");
  f.fillStyle = "#f00", f.fillRect(0, 0, u.width, u.height);
  const r = [0, 5, 1, 3, 4][c];
  f.setTransform(u.width / 1300, 0, 0, u.height / 624 * 270 / 218, 0, 198 * u.height / 624), f.fillStyle = "black", f.strokeStyle = "black", f.lineWidth = 4, f.lineJoin = "round", f.filter = "blur(1.2px)";
  const d = new Path2D(`M142 142 Q164 127 199 117 Q237 107 296 106
    Q345 ${79 + r} 380 ${69 + r} Q438 ${50 + r} 513 ${59 + r}
    Q584 ${62 + r} 655 85 Q691 97 721 96 L719 109 L730 143
    L730 163 Q722 179 660 185 Q651 197 619 198 Q581 202 568 184
    L301 184 Q295 199 253 199 Q220 199 209 185 L143 178 Z`);
  if (f.fill(d), f.stroke(d), c === 0) {
    f.setTransform(u.width / 2172, 0, 0, u.height / 1044, 0, 0);
    const m = new Path2D(`M348 586 Q405 562 482 560 Q592 564 715 557
      Q821 552 928 550 Q1024 545 1098 550 L1118 564 Q1135 582 1163 588
      Q1165 606 1155 624 L1123 646 Q1105 652 1098 654
      Q1080 583 1014 586 Q938 586 927 659 L916 682
      Q755 689 537 692 L509 687 Q507 609 457 590
      Q401 567 354 602 Z`);
    m.addPath(new Path2D("M484 591 L526 588 L526 598 L500 611 L485 605 Z")), m.addPath(new Path2D("M708 571 L756 568 L756 578 L708 581 Z")), m.addPath(new Path2D("M917 565 L964 560 L964 571 L917 577 Z")), f.filter = "blur(1.4px)", f.globalCompositeOperation = "lighter", f.fillStyle = "#0f0", f.fill(m, "evenodd");
  }
  return u;
}
function V1(c) {
  const u = document.createElement("canvas");
  u.width = 128, u.height = 64;
  const f = u.getContext("2d");
  f.fillStyle = "#19181a", f.fillRect(0, 0, u.width, u.height), f.drawImage(c, 540, 767, 378, 88, 0, 0, u.width, u.height);
  const { data: r } = f.getImageData(0, 0, u.width, u.height), d = new Uint8Array(u.width * u.height);
  for (let m = 0; m < u.height; m++) {
    const p = m * u.width;
    let v = 0, g = 0;
    for (let x = 0; x < u.width; x++) {
      const z = (p + x) * 4, M = Math.round(0.21 * r[z] + 0.72 * r[z + 1] + 0.07 * r[z + 2]);
      d[p + x] = M, v += M, g += M * M;
    }
    const y = v / u.width, E = Math.sqrt(Math.max(16, g / u.width - y * y));
    for (let x = 0; x < u.width; x++)
      d[p + x] = Math.min(255, Math.max(0, 128 + 47 * (d[p + x] - y) / E));
  }
  return { width: u.width, height: u.height, values: d };
}
function X1(c, u) {
  const f = u.createProgram(), r = [];
  for (const [U, te] of [[u.VERTEX_SHADER, Y1], [u.FRAGMENT_SHADER, G1]]) {
    const le = u.createShader(U);
    u.shaderSource(le, te), u.compileShader(le), u.attachShader(f, le), r.push(le);
  }
  u.linkProgram(f);
  const d = u.getProgramParameter(f, u.LINK_STATUS), m = d ? "" : r.map((U) => u.getShaderInfoLog(U)).join(`
`) + u.getProgramInfoLog(f);
  if (r.forEach((U) => u.deleteShader(U)), !d)
    throw u.deleteProgram(f), new Error(m);
  u.useProgram(f);
  const p = u.createBuffer();
  u.bindBuffer(u.ARRAY_BUFFER, p), u.bufferData(u.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), u.STATIC_DRAW);
  const v = u.getAttribLocation(f, "point");
  u.enableVertexAttribArray(v), u.vertexAttribPointer(v, 2, u.FLOAT, !1, 0, 0);
  const g = ["uArt", "uMask", "uPrevious", "uRoad"].map((U, te) => {
    const le = u.createTexture();
    return u.activeTexture(u.TEXTURE0 + te), u.bindTexture(u.TEXTURE_2D, le), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_S, u.CLAMP_TO_EDGE), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_T, u.CLAMP_TO_EDGE), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MIN_FILTER, u.LINEAR), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MAG_FILTER, u.LINEAR), u.texImage2D(u.TEXTURE_2D, 0, u.RGBA, 1, 1, 0, u.RGBA, u.UNSIGNED_BYTE, new Uint8Array(4)), u.uniform1i(u.getUniformLocation(f, U), te), le;
  }), y = u.getUniformLocation(f, "uMode"), E = u.getUniformLocation(f, "uTime"), x = u.getUniformLocation(f, "uHandoff"), z = u.getUniformLocation(f, "uWheelPace"), M = u.getUniformLocation(f, "uCard"), Z = u.getUniformLocation(f, "uLight");
  let I = null, $ = !1, O = !1;
  return {
    use(U, te, le, J, de) {
      if (U === I) return;
      $ = !!I, [g[0], g[2]] = [g[2], g[0]], u.activeTexture(u.TEXTURE2), u.bindTexture(u.TEXTURE_2D, g[2]), I = U;
      const Y = H1.indexOf(te);
      if ([U, Q1(Y)].forEach((L, P) => {
        u.activeTexture(u.TEXTURE0 + P), u.bindTexture(u.TEXTURE_2D, g[P]), u.texImage2D(u.TEXTURE_2D, 0, u.RGBA, u.RGBA, u.UNSIGNED_BYTE, L);
      }), Y === 0 && (u.uniform2f(z, le, J), !O)) {
        const L = V1(U);
        u.activeTexture(u.TEXTURE3), u.bindTexture(u.TEXTURE_2D, g[3]), u.texImage2D(u.TEXTURE_2D, 0, u.LUMINANCE, L.width, L.height, 0, u.LUMINANCE, u.UNSIGNED_BYTE, L.values), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_S, u.MIRRORED_REPEAT), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_T, u.MIRRORED_REPEAT), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MIN_FILTER, u.LINEAR_MIPMAP_LINEAR), u.generateMipmap(u.TEXTURE_2D), O = !0;
      }
      de ? u.uniform3f(M, 238 / 255, 242 / 255, 252 / 255) : u.uniform3f(M, 0.098, 0.094, 0.102), u.uniform1f(Z, Number(de)), u.uniform1i(y, Y);
    },
    resize() {
      const U = c.getBoundingClientRect(), te = Math.min(devicePixelRatio, 2), le = Math.max(1, Math.min(1564, Math.round(U.width * te))), J = Math.max(1, Math.min(1044, Math.round(U.height * te)));
      (c.width !== le || c.height !== J) && (c.width = le, c.height = J), u.viewport(0, 0, le, J);
    },
    draw(U) {
      const te = Math.min(1, U / 0.32);
      u.uniform1f(x, $ ? 1 - te * te * (3 - 2 * te) : 0), u.uniform1f(E, U), u.drawArrays(u.TRIANGLES, 0, 3);
    },
    dispose() {
      g.forEach((U) => u.deleteTexture(U)), u.deleteBuffer(p), u.deleteProgram(f);
    }
  };
}
function Z1({ image: c, mode: u, visible: f, wheelPeriod: r, wheelRise: d, light: m }) {
  const p = _.useRef(null), v = _.useRef(null), g = _.useRef(null);
  return _.useLayoutEffect(() => {
    var y;
    v.current = { image: c, mode: u, visible: f, wheelPeriod: r, wheelRise: d, light: m }, (y = g.current) == null || y.call(g);
  }, [c, u, f, r, d, m]), _.useLayoutEffect(() => {
    const y = p.current, E = matchMedia("(prefers-reduced-motion:reduce)");
    let x = null, z = null, M = 0, Z = 0, I = 0, $ = null, O = !1;
    function U() {
      cancelAnimationFrame(M), M = 0, Z = 0;
    }
    function te(Y) {
      Z && (I += Math.min(0.08, (Y - Z) / 1e3)), Z = Y, z.draw(I), M = requestAnimationFrame(te);
    }
    function le() {
      const { image: Y, mode: L, visible: P, wheelPeriod: V, wheelRise: B, light: q } = v.current;
      if (!Y || !P || E.matches || O) {
        U();
        return;
      }
      if (!z) {
        if (x = y.getContext("webgl", { alpha: !0, antialias: !1, depth: !1, stencil: !1, premultipliedAlpha: !0 }), !x || x.isContextLost()) return;
        try {
          z = X1(y, x);
        } catch (W) {
          console.error("Driving light shader", W), O = !0;
          return;
        }
      }
      $ !== Y && (z.use(Y, L, V, B, q), $ = Y, I = 0, Z = 0), z.resize(), z.draw(I), M || (M = requestAnimationFrame(te));
    }
    const J = (Y) => {
      Y.preventDefault(), U(), z = null, $ = null;
    }, de = () => {
      O = !1, le();
    };
    return g.current = le, E.addEventListener("change", le), window.addEventListener("resize", le), y.addEventListener("webglcontextlost", J), y.addEventListener("webglcontextrestored", de), le(), () => {
      U(), g.current = null, E.removeEventListener("change", le), window.removeEventListener("resize", le), y.removeEventListener("webglcontextlost", J), y.removeEventListener("webglcontextrestored", de), z == null || z.dispose(), x && queueMicrotask(() => {
        var Y;
        y.isConnected || (Y = x.getExtension("WEBGL_lose_context")) == null || Y.loseContext();
      });
    };
  }, []), /* @__PURE__ */ s.jsx("canvas", { ref: p, className: "hmi-mode-light", "aria-hidden": "true" });
}
const j0 = {
  sport: { period: 0.068, rise: 0.19, reflection: 0.13, axles: [[418, 671.5, 56.5, 56, 805], [1015.5, 673.5, 56.5, 56, 805]] },
  eco: { period: 3.45, rise: 1.9, reflection: 0.09, axles: [[421, 675, 58, 56, 798], [1033.5, 676, 56.5, 56, 798]] },
  comfort: { period: 2.42, rise: 1.45, reflection: 0.055, axles: [[418, 673, 56.5, 54.5, 797], [1023, 674.5, 56, 55.5, 799]] },
  performance: { period: 1.05, rise: 0.32, reflection: 0.07, axles: [[411.5, 671.5, 55.5, 55, 797], [1025.5, 671.5, 56, 55.5, 797]] },
  snow: { period: 4.4, rise: 2.05, reflection: 0.08, axles: [[420, 675.5, 55.5, 54, 800], [1018.5, 676, 54.5, 54.5, 801]] }
}, yo = "/hmi-assets/settings/cars";
let Qc;
function $1(c) {
  if (Qc) return Qc;
  const u = c.naturalWidth / 4, f = 2 * Math.PI / (80 * j0.sport.period);
  return Qc = [0, 1].map((r) => {
    const d = document.createElement("canvas");
    d.width = d.height = u;
    const m = d.getContext("2d");
    m.translate(u / 2, u / 2), m.beginPath(), m.arc(0, 0, u / 2, 0, 2 * Math.PI), m.clip(), m.globalCompositeOperation = "lighter";
    const p = 32;
    for (let v = 0; v < p; v++) {
      const g = (v + 0.5) / p;
      m.globalAlpha = (0.44 + 1.68 * (1 - g) ** 2) / p, m.save(), m.rotate(g * f), m.drawImage(c, u, r * u, u, u, -u / 2, -u / 2, u, u), m.restore();
    }
    return d;
  }), Qc;
}
function K1({ surface: c }) {
  const u = _.useRef(null);
  return _.useLayoutEffect(() => {
    u.current.getContext("2d").drawImage(c, 0, 0);
  }, [c]), /* @__PURE__ */ s.jsxs("span", { className: "hmi-wheel-spokes hmi-wheel-shutter", children: [
    /* @__PURE__ */ s.jsx("canvas", { ref: u, width: c.width, height: c.height }),
    /* @__PURE__ */ s.jsx("i", { className: "hmi-wheel-launch-detail" })
  ] });
}
function Kh({ axle: c, rear: u, reflected: f, shutter: r }) {
  const [d, m, p, v, g] = c, y = {
    left: `${(d + 0.5 - p) / 2172 * 100}%`,
    top: `${((f ? g : m) + 0.5) / 1044 * 100}%`,
    width: `${2 * p / 2172 * 100}%`,
    "--wheel-projection": v / p * (f ? 0.82 : 1),
    "--axle-row": u ? "100%" : "0%"
  };
  return /* @__PURE__ */ s.jsxs("div", { "aria-hidden": "true", className: "hmi-wheel" + (f ? " hmi-wheel-reflection" : ""), style: y, children: [
    (!f || !r) && /* @__PURE__ */ s.jsx("i", { className: "hmi-wheel-base" }),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-wheel-face", children: r ? /* @__PURE__ */ s.jsx(K1, { surface: r }) : /* @__PURE__ */ s.jsx("i", { className: "hmi-wheel-spokes" }) }),
    !f && /* @__PURE__ */ s.jsx("i", { className: "hmi-wheel-light" })
  ] });
}
function J1({ mode: c }) {
  const u = _.useRef(null), f = _.useContext(Uo), r = `${yo}/${c.key}${f ? "-light" : ""}.webp`, [d, m] = _.useState(!1), [p, v] = _.useState(() => ({ mode: c, light: f, src: r, moving: !1 }));
  _.useEffect(() => {
    let Z = !0;
    return Promise.all([Rh(r), Rh(`${yo}/wheels/${c.key}.webp`).catch(() => null)]).then(([I, $]) => {
      Z && v({
        mode: c,
        light: f,
        src: r,
        moving: !!$,
        image: I,
        shutters: $ && c.key === "sport" ? $1($) : null
      });
    }).catch(() => {
      Z && v({ mode: c, light: f, src: r, moving: !1 });
    }), () => {
      Z = !1;
    };
  }, [c, f, r]), _.useEffect(() => {
    let Z = !1;
    const I = () => m(Z && !document.hidden), $ = new IntersectionObserver(([O]) => {
      Z = O.isIntersecting, I();
    });
    return $.observe(u.current), document.addEventListener("visibilitychange", I), () => {
      $.disconnect(), document.removeEventListener("visibilitychange", I);
    };
  }, []);
  const { key: g, title: y } = p.mode, { axles: E, period: x, rise: z, reflection: M } = j0[g];
  return /* @__PURE__ */ s.jsxs("div", { ref: u, className: "hmi-driving-art", "data-light": p.light, "data-running": d, style: {
    "--wheel-atlas": `url("${yo}/wheels/${g}.webp")`,
    "--wheel-period": `${x}s`,
    "--wheel-rise": `${z}s`,
    "--launch-end": `${-180 * z / x}deg`,
    "--reflection-strength": M
  }, children: [
    /* @__PURE__ */ s.jsx(qo, { name: g, src: p.src, label: `${y}模式车模` }),
    /* @__PURE__ */ s.jsx(Z1, { image: p.image, light: p.light, mode: g, visible: d, wheelPeriod: x, wheelRise: z }),
    p.moving && /* @__PURE__ */ s.jsx("div", { className: "hmi-wheel-layers", "aria-hidden": "true", children: E.map((Z, I) => {
      var $, O;
      return /* @__PURE__ */ s.jsxs(vi.Fragment, { children: [
        /* @__PURE__ */ s.jsx(Kh, { axle: Z, rear: I === 1, shutter: ($ = p.shutters) == null ? void 0 : $[I] }),
        /* @__PURE__ */ s.jsx(Kh, { axle: Z, rear: I === 1, shutter: (O = p.shutters) == null ? void 0 : O[I], reflected: !0 })
      ] }, I);
    }) }, g)
  ] });
}
const w0 = (c) => `/hmi-assets/settings/detail-driving/${c}.png`, E0 = (c) => `/hmi-assets/settings/detail-driving/${c}-light.webp`, Yl = (c, u) => c.map((f, r) => ({ value: f, label: u[r] })), Jh = Yl(["low", "middle", "high"], ["低", "中", "高"]), vo = [
  { key: "sport", title: "运动", description: "动力响应更积极，转向反馈更直接", summary: "低趴姿态，迅捷响应", color: "color(display-p3 0.8941176471 0.2705882353 0.2352941176)", wordWidth: 135 },
  { key: "eco", title: "经济", description: "降低能耗，延长续航", summary: "节能续航，柔和平顺", color: "color(display-p3 0.0708705882 0.8802784314 0.4196039216)", wordWidth: 98 },
  { key: "comfort", title: "舒适", description: "轻松平顺，适合日常通勤", summary: "轻松驾控，静谧平稳", color: "var(--hmi-source-blue)", wordWidth: 165 },
  { key: "performance", title: "高能", description: "高输出响应，释放强劲动力", summary: "高功释放，强劲爆发", color: "color(display-p3 1 0.7333333333 0.3921568627)", wordWidth: 133 },
  { key: "snow", title: "雪地", description: "稳定牵引，适合低附着路面", summary: "稳定防滑，安全起步", color: "color(display-p3 0.8980392157 0.9098039216 0.9607843137)", wordWidth: 137 }
];
function yn({ y: c, children: u }) {
  return /* @__PURE__ */ s.jsx(Ot, { y: c, size: 20, lineHeight: 30, color: "var(--hmi-text-secondary)", children: u });
}
function Vc(c) {
  return /* @__PURE__ */ s.jsx("div", { className: "hmi-dad-compact-toggle", children: /* @__PURE__ */ s.jsx(Je, { ...c, style: { height: 112 } }) });
}
function F1({ value: c, onChange: u }) {
  const f = vo.find((r) => r.key === c) || vo[0];
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(bt, { title: "驾驶模式", y: 144, height: 696, children: /* @__PURE__ */ s.jsx(J1, { mode: f }) }),
    /* @__PURE__ */ s.jsx(Ot, { x: 468, y: 264, size: 36, lineHeight: 54, weight: 600, children: f.title }),
    /* @__PURE__ */ s.jsx("span", { "aria-hidden": "true", className: "hmi-driving-mode-dot", style: { ...Oe(552, 287, 8, 8), background: f.color } }),
    /* @__PURE__ */ s.jsx(x0, { src: w0(`word-${f.key}`), lightSrc: E0(`word-${f.key}`), x: 570, y: 268, width: f.wordWidth, height: 53 }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-driving-mode-enabled", style: { ...Oe(468, 342, 130, 48), "--mode-color": f.color }, children: [
      /* @__PURE__ */ s.jsx("span", { className: "hmi-driving-mode-check", children: /* @__PURE__ */ s.jsx(Ht, { name: "check", common: !0, style: f.key === "snow" ? { filter: "brightness(0)" } : void 0 }) }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-driving-mode-enabled-text", children: "已启用" })
    ] }),
    /* @__PURE__ */ s.jsx(Ot, { x: 468, y: 406, size: 20, lineHeight: 30, color: "var(--hmi-text-secondary)", children: f.description }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-driving-modes", role: "group", "aria-label": "驾驶模式", style: Oe(1436, 264, 360, 576), children: vo.map((r) => /* @__PURE__ */ s.jsxs("button", { type: "button", "aria-pressed": c === r.key, onClick: () => u(r.key), children: [
      /* @__PURE__ */ s.jsx("span", { className: "hmi-driving-mode-icon", children: /* @__PURE__ */ s.jsx(Ht, { name: `mode-${r.key}`, common: !0 }) }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-driving-mode-label", children: r.title }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-driving-mode-summary", children: r.summary })
    ] }, r.key)) })
  ] });
}
function W1({ snapshot: c, store: u }) {
  const f = c.values, r = (d) => (m) => u.set(d, m);
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-driving-detail", children: [
    /* @__PURE__ */ s.jsx(F1, { value: f.drivingMode, onChange: r("drivingMode") }),
    /* @__PURE__ */ s.jsx(bt, { title: "驾驶感受", y: 956, height: 704 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1048, children: "能量回收等级" }),
    /* @__PURE__ */ s.jsx(zt, { y: 1114, value: f.regenerationLevel, onChange: r("regenerationLevel"), label: "能量回收等级", items: [...Jh, { value: "adaptive", label: "自适应" }] }),
    /* @__PURE__ */ s.jsx(yn, { y: 1210, children: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验" }),
    /* @__PURE__ */ s.jsx(tt, { y: 1296 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1352, children: "动力模式" }),
    /* @__PURE__ */ s.jsx(zt, { y: 1418, width: 1030, value: f.powerMode, onChange: r("powerMode"), label: "动力模式", items: Yl(["electric", "hybrid", "preserve"], ["纯电优先", "油电混动", "保电模式"]) }),
    /* @__PURE__ */ s.jsx(yn, { y: 1514, children: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验" }),
    /* @__PURE__ */ s.jsx(Vc, { y: 1576, value: f.forceElectric, onChange: r("forceElectric"), children: "强制纯电" }),
    /* @__PURE__ */ s.jsx(bt, { title: "悬架", y: 1776, height: 864 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1868, info: !1, children: "悬架高度" }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-driving-suspension-height", children: /* @__PURE__ */ s.jsx(zt, { y: 1934, width: 1030, value: f.suspensionHeight, onChange: r("suspensionHeight"), label: "悬架高度", items: Jh, disabled: f.suspensionServiceMode }) }),
    /* @__PURE__ */ s.jsx(yn, { y: 2030, children: "根据前方路况自动调节悬架高度，提高驾驶员行驶体检" }),
    /* @__PURE__ */ s.jsx(Vc, { y: 2092, value: f.speedAdaptiveSuspension, onChange: r("speedAdaptiveSuspension"), children: "悬架高度随车速自动调节" }),
    /* @__PURE__ */ s.jsx(Je, { y: 2236, value: f.easyLoading, onChange: r("easyLoading"), description: "开启后，开后备箱时后轴下降到便捷载物高度", children: "便捷载物" }),
    /* @__PURE__ */ s.jsx(Vc, { y: 2396, value: f.easyEntrySuspension, onChange: r("easyEntrySuspension"), children: "便捷上下车自动调节" }),
    /* @__PURE__ */ s.jsx(Je, { y: 2540, value: f.suspensionServiceMode, onChange: r("suspensionServiceMode"), description: "维修模式下，悬架高度调节被禁止", children: "悬架维修模式" }),
    /* @__PURE__ */ s.jsx(bt, { title: "行驶辅助", y: 2756, height: 1120 }),
    /* @__PURE__ */ s.jsx(Je, { y: 2848, value: f.electronicParking, onChange: r("electronicParking"), description: "车辆停稳后按下按钮，电机驱动卡钳夹紧刹车盘以完成驻车制动", children: "电子驻车" }),
    /* @__PURE__ */ s.jsx(Je, { y: 3008, value: f.stabilityControl, onChange: r("stabilityControl"), description: "提高车辆行驶的稳定性，减少车辆侧滑", children: "车身稳定系统" }),
    /* @__PURE__ */ s.jsx(Je, { y: 3168, value: f.hillDescent, onChange: r("hillDescent"), description: "车辆通过陡峭的下坡路段时，主动制动减速", children: "陡坡缓降" }),
    /* @__PURE__ */ s.jsx(Vc, { y: 3328, value: f.comfortStop, onChange: r("comfortStop"), children: "舒适停车" }),
    /* @__PURE__ */ s.jsx(Je, { y: 3472, value: f.crabMode, onChange: r("crabMode"), description: "前后轮按照相同转角转动，车辆沿着车轮方向斜线行驶", children: "蟹行模式" }),
    /* @__PURE__ */ s.jsx(tt, { y: 3656 }),
    /* @__PURE__ */ s.jsx(ke, { y: 3712, info: !1, children: "自动驻车" }),
    /* @__PURE__ */ s.jsx(zt, { y: 3778, width: 676, value: f.autoHoldActivation, onChange: r("autoHoldActivation"), label: "自动驻车", items: Yl(["automatic", "deepPress"], ["自动激活", "深踩激活"]) }),
    /* @__PURE__ */ s.jsx(yn, { y: 3874, children: "车辆刹停后，将自动激活驻车" })
  ] });
}
function mi({ name: c, y: u }) {
  return /* @__PURE__ */ s.jsx(x0, { src: w0(c), lightSrc: E0(c), x: 1348, y: u, width: 476, height: 180, className: "hmi-adas-figure" });
}
function I1({ snapshot: c, store: u }) {
  const f = c.values, r = (d) => (m) => u.set(d, m);
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-active-safety-detail", children: [
    /* @__PURE__ */ s.jsx(bt, { title: "前向安全", y: 256, height: 850 }),
    /* @__PURE__ */ s.jsx(Je, { y: 348, value: f.forwardCollisionWarning, onChange: r("forwardCollisionWarning"), description: "车辆前方存在碰撞风险时，发出警报提醒", children: "前向碰撞预警" }),
    /* @__PURE__ */ s.jsx(mi, { name: "forward-collision", y: 340 }),
    /* @__PURE__ */ s.jsx(ke, { y: 508, info: !1, children: "灵敏度设置" }),
    /* @__PURE__ */ s.jsx(zt, { y: 574, width: 1030, value: f.forwardWarningSensitivity, onChange: r("forwardWarningSensitivity"), label: "前向碰撞预警灵敏度", disabled: !f.forwardCollisionWarning, items: Yl(["low", "middle", "high"], ["低挡", "中挡", "高挡"]) }),
    /* @__PURE__ */ s.jsx(tt, { y: 710 }),
    /* @__PURE__ */ s.jsx(Je, { y: 766, value: f.automaticEmergencyBraking, onChange: r("automaticEmergencyBraking"), description: "车辆前方存在碰撞风险时，进行自动紧急制动", children: "自动紧急制动" }),
    /* @__PURE__ */ s.jsx(mi, { name: "emergency-braking", y: 740 }),
    /* @__PURE__ */ s.jsx(tt, { y: 950 }),
    /* @__PURE__ */ s.jsx(Je, { y: 1006, value: f.emergencySteering, onChange: r("emergencySteering"), description: "车辆前方存在碰撞风险时，进行紧急转向辅助", children: "紧急转向辅助" }),
    /* @__PURE__ */ s.jsx(mi, { name: "emergency-steering", y: 970 }),
    /* @__PURE__ */ s.jsx(bt, { title: "后向安全", y: 1222, height: 432 }),
    /* @__PURE__ */ s.jsx(Je, { y: 1314, value: f.rearCollisionWarning, onChange: r("rearCollisionWarning"), description: "检测到后方有快速接近的目标时，发出警报提醒", children: "后向碰撞预警" }),
    /* @__PURE__ */ s.jsx(mi, { name: "rear-collision", y: 1306 }),
    /* @__PURE__ */ s.jsx(tt, { y: 1498 }),
    /* @__PURE__ */ s.jsx(Je, { y: 1554, value: f.lowSpeedEmergencyBraking, onChange: r("lowSpeedEmergencyBraking"), description: "车辆低速时，检测到碰撞风险，自动紧急制动", children: "低速紧急制动" }),
    /* @__PURE__ */ s.jsx(mi, { name: "low-speed-braking", y: 1534 }),
    /* @__PURE__ */ s.jsx(bt, { title: "侧向安全", y: 1770, height: 788 }),
    /* @__PURE__ */ s.jsx(Je, { y: 1862, value: f.laneDepartureAssist, onChange: r("laneDepartureAssist"), description: "检测到车辆偏离车道时，将报警提示或辅助转向", children: "车道偏离辅助" }),
    /* @__PURE__ */ s.jsx(mi, { name: "lane-departure", y: 1854 }),
    /* @__PURE__ */ s.jsx(ke, { y: 2022, info: !1, children: "辅助模式" }),
    /* @__PURE__ */ s.jsx(zt, { y: 2088, width: 676, value: f.laneAssistMode, onChange: r("laneAssistMode"), label: "车道偏离辅助模式", disabled: !f.laneDepartureAssist, items: Yl(["warning", "warningAndAssist"], ["仅报警", "仅报警与辅助"]) }),
    /* @__PURE__ */ s.jsx(ke, { y: 2200, info: !1, children: "报警方式" }),
    /* @__PURE__ */ s.jsx(zt, { y: 2266, width: 676, value: f.laneWarningMode, onChange: r("laneWarningMode"), label: "车道偏离报警方式", disabled: !f.laneDepartureAssist, items: Yl(["sound", "vibration"], ["声音", "振动"]) }),
    /* @__PURE__ */ s.jsx(tt, { y: 2402 }),
    /* @__PURE__ */ s.jsx(Je, { y: 2458, value: f.emergencyLaneKeeping, onChange: r("emergencyLaneKeeping"), description: "偏离车道存在碰撞风险，辅助车辆维持在自车道内", children: "紧急车道保持" }),
    /* @__PURE__ */ s.jsx(mi, { name: "lane-keeping", y: 2426 })
  ] });
}
function P1({ value: c, onChange: u }) {
  const f = c <= 50 ? 342 * c / 50 : 342 + 326 * (c - 50) / 50;
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-center-brightness", style: Oe(440, 330, 676, 80), children: [
    /* @__PURE__ */ s.jsx("span", { className: "hmi-center-brightness-fill", style: { width: f } }),
    /* @__PURE__ */ s.jsx("img", { "data-settings-icon": !0, src: "/hmi-assets/settings/detail-driving/brightness.svg", alt: "", draggable: "false" }),
    /* @__PURE__ */ s.jsx("output", { "aria-hidden": "true", children: c }),
    /* @__PURE__ */ s.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: c, "aria-label": "中控屏亮度调节", onChange: (r) => u(Number(r.target.value)) })
  ] });
}
function e2({ snapshot: c, store: u, onFeedback: f }) {
  const r = c.values, d = (m) => (p) => u.set(m, p);
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-center-display-detail", children: [
    /* @__PURE__ */ s.jsx(ms, { y: 232, height: 1030 }),
    /* @__PURE__ */ s.jsx(ke, { y: 264, info: !1, children: "中控屏亮度调节" }),
    /* @__PURE__ */ s.jsx(P1, { value: r.centerBrightness, onChange: d("centerBrightness") }),
    /* @__PURE__ */ s.jsx(Gl, { x: 1148, y: 330, width: 322, onClick: () => f == null ? void 0 : f("已记录自动亮度调节意图；自动调节规则待后续接入。"), children: "自动" }),
    /* @__PURE__ */ s.jsx(tt, { y: 466 }),
    /* @__PURE__ */ s.jsx(ke, { y: 522, info: !1, children: "系统主题" }),
    /* @__PURE__ */ s.jsx(zt, { y: 588, width: 1030, value: r.systemTheme, onChange: d("systemTheme"), label: "系统主题", items: Yl(["auto", "light", "dark"], ["自动", "浅色", "深色"]) }),
    /* @__PURE__ */ s.jsx(yn, { y: 684, children: "“自动”选项将根据日出日落时间自动切换深浅主题" }),
    /* @__PURE__ */ s.jsx(tt, { y: 770 }),
    /* @__PURE__ */ s.jsx(ke, { y: 826, info: !1, children: "时间制式" }),
    /* @__PURE__ */ s.jsx(zt, { y: 892, width: 676, value: r.timeFormat, onChange: d("timeFormat"), label: "时间制式", items: Yl(["12h", "24h"], ["12小时制", "24小时制"]) }),
    /* @__PURE__ */ s.jsx(tt, { y: 1028 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1084, info: !1, children: "清洁模式" }),
    /* @__PURE__ */ s.jsx(Gl, { y: 1150, onClick: () => f == null ? void 0 : f("已记录屏幕清洁意图；原稿未提供后续面板。"), children: "屏幕清洁" })
  ] });
}
const t2 = {
  "driving/main": { Component: W1, height: 4060, sourceId: "66576840-72FF-4E51-96E3-63092093DCD9" },
  "assist/active": { Component: I1, height: 2742, sourceId: "7F865A1B-FE21-4A36-9E84-3FAE1D34092A" },
  "display/center": { Component: e2, height: 1386, sourceId: "E774F988-391D-4062-868D-1BF6DF3384B8" }
}, gi = (c) => `/hmi-assets/settings/detail-sound/${c}.png`, Mo = (c) => `/hmi-assets/settings/detail-sound/${c}-light.webp`, Ho = "var(--hmi-text-secondary)", Fh = (c, u) => c.map((f, r) => ({ value: f, label: u[r] }));
function A0() {
  const c = [
    ["interior", 0.04, 2, 0],
    ["fridge", -0.02, 1, 0],
    ["device", 0.02, 0.52, 0],
    ["lamp", -0.02, 0.52, 0],
    ["glow", 0, 2, 135],
    ["glow-soft", 0, 2, 138.6188214026187]
  ];
  return /* @__PURE__ */ s.jsx("svg", { width: "0", height: "0", "aria-hidden": "true", className: "hmi-sds-filter-definitions", children: /* @__PURE__ */ s.jsx("defs", { children: c.map(([u, f, r, d]) => /* @__PURE__ */ s.jsxs("filter", { id: `hmi-sds-${u}`, x: "-20%", y: "-20%", width: "140%", height: "140%", colorInterpolationFilters: "sRGB", children: [
    /* @__PURE__ */ s.jsx("feColorMatrix", { type: "hueRotate", values: d }),
    /* @__PURE__ */ s.jsx("feColorMatrix", { type: "saturate", values: r }),
    /* @__PURE__ */ s.jsxs("feComponentTransfer", { children: [
      /* @__PURE__ */ s.jsx("feFuncR", { type: "linear", slope: "1", intercept: f }),
      /* @__PURE__ */ s.jsx("feFuncG", { type: "linear", slope: "1", intercept: f }),
      /* @__PURE__ */ s.jsx("feFuncB", { type: "linear", slope: "1", intercept: f })
    ] }),
    u === "glow-soft" && /* @__PURE__ */ s.jsx("feGaussianBlur", { stdDeviation: "14.4814814814815" })
  ] }, u)) }) });
}
function a2({ x: c, y: u, label: f, field: r, icon: d, snapshot: m, store: p }) {
  const v = m.values[r], g = v <= 50 ? v / 50 * 342 : 342 + (v - 50) / 50 * 326;
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-sds-volume", style: Oe(c, u, 676, 80), children: [
    /* @__PURE__ */ s.jsx("span", { className: "hmi-sds-volume-fill", style: { width: g } }),
    /* @__PURE__ */ s.jsx(Ht, { name: d, common: !0, className: "hmi-sds-volume-icon" }),
    /* @__PURE__ */ s.jsx("output", { "aria-hidden": "true", children: v }),
    /* @__PURE__ */ s.jsx(
      "input",
      {
        type: "range",
        min: "0",
        max: "100",
        step: "1",
        value: v,
        "aria-label": `${f}音量`,
        "aria-valuetext": `${v}${r === "mediaVolume" && m.session.muted ? "，已静音" : ""}`,
        onChange: (y) => p.set(r, Number(y.target.value))
      }
    )
  ] });
}
function l2({ snapshot: c, store: u }) {
  const { values: f } = c, r = (d, m, p, v) => /* @__PURE__ */ s.jsx(Je, { y: v ? p : p - 8, value: f[d], onChange: (g) => u.set(d, g), description: v, children: m }, d);
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-sds-page hmi-sds-volume-page", children: [
    /* @__PURE__ */ s.jsx(bt, { title: "音源", y: 256, height: 388 }),
    [
      [440, 348, "媒体", "mediaVolume", "volume-media"],
      [1148, 348, "通话", "callVolume", "volume-call"],
      [440, 526, "语音", "voiceVolume", "volume-voice"],
      [1148, 526, "导航", "navigationVolume", "volume-navigation"]
    ].map(([d, m, p, v, g]) => /* @__PURE__ */ s.jsxs(vi.Fragment, { children: [
      /* @__PURE__ */ s.jsx(ke, { x: d, y: m, info: !1, children: p }),
      /* @__PURE__ */ s.jsx(a2, { x: d, y: m + 66, label: p, field: v, icon: g, snapshot: c, store: u })
    ] }, v)),
    /* @__PURE__ */ s.jsx(bt, { title: "舱内声音", y: 760, height: 1136 }),
    r("systemPromptSound", "系统提示音", 852, "屏幕按键反馈音、相机拍照提示音、通知提示音"),
    r("rearSeatbeltReminder", "后排安全带未系提醒", 1012, "为保障行车安全请系好安全带"),
    r("speedAdaptiveVolume", "音量随速", 1172, "车内媒体类应用音量，会随车速快慢自动调高或调低"),
    r("autoHoldPromptSound", "自动驻车激活提示音", 1332, "自动驻车功能激活时发出提示音"),
    r("gearPromptSound", "换挡提示音", 1492, "功能关闭后，切换挡位时不会发出提示音"),
    /* @__PURE__ */ s.jsx(tt, { y: 1676 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1732, info: !1, children: "仪表提示音" }),
    /* @__PURE__ */ s.jsx(zt, { y: 1798, width: 1030, label: "仪表提示音", items: Fh(["low", "middle", "high"], ["低", "中", "高"]), value: f.clusterPromptVolume, onChange: (d) => u.set("clusterPromptVolume", d) }),
    /* @__PURE__ */ s.jsx(Ot, { y: 1894, size: 20, lineHeight: 30, color: Ho, children: "可控制转向灯提示音、智驾报警提示音、智驾播报音等" }),
    /* @__PURE__ */ s.jsx(bt, { title: "媒体音量压低设置", y: 2012, height: 608 }),
    r("duckMediaForNavigation", "导航播报压低媒体音量", 2104),
    r("duckMediaForAssist", "驾驶辅助播报压低媒体音量", 2248),
    r("duckMediaForDoor", "开门时压低媒体音量", 2392),
    r("duckMediaForReverse", "倒车时压低媒体音量", 2536),
    /* @__PURE__ */ s.jsx(bt, { title: "舱外声音", y: 2736, height: 192 }),
    r("pedestrianWarning", "低速行人警示", 2828, "附近无行人时可临时关闭，根据法规，下次上电默认开启"),
    /* @__PURE__ */ s.jsx(bt, { title: "其他", y: 3044, height: 370 }),
    /* @__PURE__ */ s.jsx(ke, { y: 3136, children: "驾驶辅助播报" }),
    /* @__PURE__ */ s.jsx(zt, { y: 3202, width: 1030, label: "驾驶辅助播报", items: Fh(["off", "simple", "detailed"], ["关闭", "简洁", "详细"]), value: f.assistAnnouncement, onChange: (d) => u.set("assistAnnouncement", d) }),
    r("smartKeyReminder", "智能钥匙状态提醒", 3314, "检测钥匙不在车内或电量低时将进行语音播报")
  ] });
}
function bo({ y: c, label: u, field: f, items: r, values: d, store: m, disabled: p = !1, onFeedback: v }) {
  return /* @__PURE__ */ s.jsx("div", { role: "group", "aria-label": u, children: r.map(([g, y, E], x) => /* @__PURE__ */ s.jsxs(
    "button",
    {
      type: "button",
      className: "hmi-sds-choice",
      style: Oe(440 + x % 3 * 236, c + Math.floor(x / 3) * 104, 204, 80),
      "aria-pressed": d[f] === g,
      disabled: p,
      onClick: () => {
        m.set(f, g), E && (v == null || v(`${y}：原稿未提供展开面板，当前仅保留本地选择。`));
      },
      children: [
        y,
        E && /* @__PURE__ */ s.jsx(Ht, { name: "dropdown-corner", className: "hmi-sds-corner" })
      ]
    },
    g
  )) });
}
function i2() {
  const c = fs(gi("sound-interior"), Mo("sound-interior")), u = `url(${nl(gi("sound-wave"))})`;
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-sds-art-clip", style: Oe(408, 316, 1448, 1492), children: [
    /* @__PURE__ */ s.jsx("div", { className: "hmi-sds-art-mask", style: { position: "absolute", left: 536, top: -102, width: 1088, height: 1275 }, children: /* @__PURE__ */ s.jsx(Le, { src: c, alt: "", draggable: "false", className: "hmi-sds-interior", fetchPriority: "high" }) }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-sds-sound-wave", style: { position: "absolute", left: 821, top: 317.8619334795338, width: 510, height: 287.056012426901, maskImage: u, WebkitMaskImage: u } }),
    /* @__PURE__ */ s.jsx(Le, { src: gi("sound-glow"), alt: "", draggable: "false", style: { position: "absolute", left: 891.975, top: 229.981481481483, width: 368.05, height: 435.185185185185, filter: "url(#hmi-sds-glow-soft)" } }),
    /* @__PURE__ */ s.jsx(Le, { src: gi("sound-glow"), alt: "", draggable: "false", style: { position: "absolute", left: 891.975, top: 229.981481481483, width: 368.05, height: 435.185185185185, filter: "url(#hmi-sds-glow)" } })
  ] });
}
function s2({ snapshot: c, store: u, onFeedback: f }) {
  const { values: r } = c;
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-sds-page hmi-sds-effects-page", children: [
    /* @__PURE__ */ s.jsx(A0, {}),
    /* @__PURE__ */ s.jsx(bt, { title: "音效设置", y: 256, height: 1492 }),
    /* @__PURE__ */ s.jsx(i2, {}),
    /* @__PURE__ */ s.jsx(ke, { y: 348, info: !1, children: "音效模式" }),
    /* @__PURE__ */ s.jsx(bo, { y: 414, label: "音效模式", field: "soundEffectMode", items: [
      ["hifi", "HIFI原声"],
      ["hall", "音乐厅"],
      ["cinema", "影院"],
      ["livehouse", "LiveHouse"],
      ["surround", "3D环绕"]
    ], values: r, store: u }),
    /* @__PURE__ */ s.jsx(Ot, { y: 614, size: 20, lineHeight: 30, color: Ho, children: "根据您选择的模式，自动适应音场宽度，营造虚拟氛围" }),
    /* @__PURE__ */ s.jsx(tt, { y: 700, width: 676 }),
    /* @__PURE__ */ s.jsx(ke, { y: 756, info: !1, children: "声场聚焦" }),
    /* @__PURE__ */ s.jsx(Je, { y: 822, value: r.intelligentSoundFocus, onChange: (d) => u.set("intelligentSoundFocus", d), description: "副驾和后排座位无人时，最佳听感区域自动调整为主驾", children: "智能声场" }),
    /* @__PURE__ */ s.jsx(bo, { y: 974, label: "声场聚焦", field: "soundFocus", items: [
      ["driver", "主驾"],
      ["passenger", "副驾"],
      ["front", "前排"],
      ["rear", "后排"],
      ["all", "全部"],
      ["custom", "自定义", !0]
    ], values: r, store: u, disabled: r.intelligentSoundFocus, onFeedback: f }),
    /* @__PURE__ */ s.jsx(tt, { y: 1214, width: 676 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1270, info: !1, children: "声场音色" }),
    /* @__PURE__ */ s.jsx(Je, { y: 1336, value: r.aiMusicStyleAdaptation, onChange: (d) => u.set("aiMusicStyleAdaptation", d), description: "开启后，智能识别当前播放歌曲曲风并调整音效均衡器", children: "AI音乐曲风自动适配" }),
    /* @__PURE__ */ s.jsx(bo, { y: 1488, label: "声场音色", field: "soundTone", items: [
      ["standard", "标准"],
      ["pop", "流行"],
      ["folk", "民谣"],
      ["electronic", "电子"],
      ["rock", "摇滚"],
      ["classic", "古典"],
      ["jazz", "爵士"],
      ["equalizer", "均衡器", !0]
    ], values: r, store: u, disabled: r.aiMusicStyleAdaptation, onFeedback: f })
  ] });
}
const n2 = [
  ["refrigeratorPower", "车载冰箱", 302, "device-fridge", 90, 5, "fridge"],
  ["fragrancePower", "智能香氛机", 466, "device-fragrance", 90, 5, "device"],
  ["robotVacuumPower", "扫地机器人", 776, "device-vacuum", 82, 9, "device"],
  ["deskLampPower", "智能台灯", 940, "device-lamp", 88, 6, "lamp"],
  ["livingRoomTvPower", "客厅电视", 1104, "device-tv", 92, 4, "device"]
];
function c2({ snapshot: c, store: u, onFeedback: f }) {
  const r = fs(gi("devices-interior"), Mo("devices-interior")), d = fs(gi("devices-shadow"), Mo("devices-shadow"));
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-sds-page hmi-sds-devices-page", children: [
    /* @__PURE__ */ s.jsx(A0, {}),
    /* @__PURE__ */ s.jsx(bt, { title: "智能设备", y: 144, height: 1322 }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-sds-art-clip", style: Oe(408, 204, 1448, 1322), children: /* @__PURE__ */ s.jsxs("div", { className: "hmi-sds-art-mask", style: { position: "absolute", left: 504, top: -245, width: 1200, height: 1406 }, children: [
      /* @__PURE__ */ s.jsx(Le, { src: d, alt: "", draggable: "false", style: { position: "absolute", left: 62.8676470588235, top: 382.720588235294, width: 1213.23529411765, height: 682.194852941177 } }),
      /* @__PURE__ */ s.jsx(Le, { src: r, alt: "", draggable: "false", className: "hmi-sds-device-interior", fetchPriority: "high", style: { position: "absolute", left: 62.8676470588235, top: 382.720588235294, width: 1213.23529411765, height: 682.194852941177 } })
    ] }) }),
    /* @__PURE__ */ s.jsx(ke, { y: 236, info: !1, children: "车载设备" }),
    /* @__PURE__ */ s.jsx(ke, { y: 710, info: !1, children: "智能家居" }),
    n2.map(([m, p, v, g, y, E, x]) => /* @__PURE__ */ s.jsxs("div", { className: "hmi-sds-device", style: Oe(440, v, 676, 132), children: [
      /* @__PURE__ */ s.jsx(Le, { src: gi(g), alt: "", draggable: "false", className: "hmi-sds-device-art", style: { left: 32 + E, top: 16 + E, width: y, height: y, filter: `url(#hmi-sds-${x})` } }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-sds-device-name", children: p }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-sds-device-state", children: c.values[m] ? "已开启" : "已关机" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-sds-device-power", role: "switch", "aria-label": p, "aria-checked": c.values[m], onClick: () => {
        u.set(m, !c.values[m]), f("设备开关状态已更新；当前为本地原型。");
      }, children: /* @__PURE__ */ s.jsx(Ht, { name: "close", common: !0 }) })
    ] }, m)),
    /* @__PURE__ */ s.jsx(tt, { y: 654, width: 676 }),
    /* @__PURE__ */ s.jsx(tt, { y: 1292, width: 676 }),
    /* @__PURE__ */ s.jsx(ke, { y: 1348, info: !1, children: "添加与管理设备" }),
    /* @__PURE__ */ s.jsx(Gl, { y: 1414, width: 322, onClick: () => f("原稿未提供「添加设备」展开内容；当前仅保留入口。"), children: "添加设备" }),
    /* @__PURE__ */ s.jsx(Gl, { x: 794, y: 1414, width: 322, onClick: () => f("原稿未提供「管理设备」展开内容；当前仅保留入口。"), children: "管理设备" })
  ] });
}
function u2({ snapshot: c, store: u, onFeedback: f }) {
  const { values: r } = c;
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-sds-page hmi-sds-system-page", children: [
    /* @__PURE__ */ s.jsx(bt, { title: "系统", y: 144, height: 604, children: /* @__PURE__ */ s.jsx(qo, { name: "system", label: "整车版本信息车模" }) }),
    /* @__PURE__ */ s.jsx(ke, { x: 468, y: 260, info: !1, children: "整车版本信息" }),
    /* @__PURE__ */ s.jsx(Ot, { x: 468, y: 326, size: 48, lineHeight: 62, weight: 600, children: "CAR OS 1.0.0" }),
    /* @__PURE__ */ s.jsx(Ot, { x: 468, y: 412, color: Ho, children: "已是最新版本" }),
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-sds-version-link", style: Oe(644, 412, 96, 36), onClick: () => f("原稿未提供「查看详情」展开内容；当前仅保留入口。"), children: "查看详情" }),
    /* @__PURE__ */ s.jsx(Je, { x: 468, y: 480, width: 1328, value: r.automaticUpdate, onChange: (d) => u.set("automaticUpdate", d), description: "开启后，下次有新版本时，车辆将在02:00进行升级", children: "自动升级" }),
    /* @__PURE__ */ s.jsx(Je, { x: 468, y: 632, width: 1328, value: r.downloadUpdateWhenLocked, onChange: (d) => u.set("downloadUpdateWhenLocked", d), children: "锁车下载更新包" }),
    /* @__PURE__ */ s.jsx(bt, { title: "安全", y: 864, height: 418 }),
    /* @__PURE__ */ s.jsx(ke, { x: 468, y: 956, info: !1, children: "隐私安全" }),
    [1022, 1182].map((d, m) => /* @__PURE__ */ s.jsx(Je, { x: 468, y: d, width: 1328, label: `信息隐藏${m ? "（第二处原稿入口）" : ""}`, value: r.hidePersonalInformation, onChange: (p) => u.set("hidePersonalInformation", p), description: "开启后，将隐藏电话、日程、导航行迹等信息", children: "信息隐藏" }, d)),
    /* @__PURE__ */ s.jsx(bt, { title: "还原", y: 1398, height: 210 }),
    /* @__PURE__ */ s.jsx(ke, { x: 468, y: 1490, info: !1, children: "恢复出厂" }),
    /* @__PURE__ */ s.jsx(Gl, { x: 468, y: 1556, width: 322, onClick: () => f("当前仅为原型入口，不会清除设备、车辆或用户数据。"), children: "恢复出厂设置" })
  ] });
}
const r2 = {
  "sound/volume": { Component: l2, height: 3598, sourceId: "0DC2A89D-51B6-4AC1-90C1-BCE0C4D2137B" },
  "sound/effects": { Component: s2, height: 1932, sourceId: "218E38E6-43A3-408A-AA1D-B8CD28350117" },
  "devices/main": { Component: c2, height: 1650, sourceId: "4DA50D53-CA38-4FFC-BA56-D8E18D9DC221" },
  "system/main": { Component: u2, height: 1792, sourceId: "ECBC48EE-5E72-469A-A61A-809A8540F2F5" }
}, o2 = (c) => `/hmi-assets/settings/icons/${c}.svg`, f2 = { quick: 2698, doors: 3560 }, d2 = { ...O1, ...t2, ...r2 }, cl = (c, u, f, r) => ({ left: c - 408, top: u - 128, width: f, height: r }), Wh = "/hmi-assets/settings/";
function m2(c, u, f) {
  const r = (m) => `${Wh}cars/${m}${u ? "-light" : ""}.webp`, d = (m, p) => `${Wh}${m}/${p}${u ? "-light.webp" : ".png"}`;
  switch (c) {
    case "driving/main":
      return [r(f)];
    case "energy/charge":
      return [r("charge")];
    case "energy/discharge":
      return [r("discharge")];
    case "system/main":
      return [r("system")];
    case "lights/ambient":
      return [d("detail-light-energy", "cabin")];
    case "sound/effects":
      return [d("detail-sound", "sound-interior")];
    case "devices/main":
      return [d("detail-sound", "devices-interior")];
    case "assist/active":
      return ["forward-collision", "emergency-braking"].map((m) => d("detail-driving", m));
    default:
      return [];
  }
}
function jn({ name: c, ...u }) {
  return /* @__PURE__ */ s.jsx("img", { "data-settings-icon": !0, src: o2(c), draggable: "false", alt: "", ...u });
}
function os({ title: c, y: u, height: f }) {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("h2", { className: "hmi-settings-section-title", style: cl(408, u, 1448, 36), children: c }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-settings-card", style: cl(408, u + 60, 1448, f) })
  ] });
}
function Lt({ children: c, y: u, info: f = !0 }) {
  return /* @__PURE__ */ s.jsxs("h3", { className: "hmi-setting-title", style: cl(440, u), children: [
    c,
    f && /* @__PURE__ */ s.jsx(jn, { name: "info" })
  ] });
}
function Da({ y: c, full: u = !1 }) {
  return /* @__PURE__ */ s.jsx("div", { className: "hmi-settings-divider", style: cl(440, c - 0.5, u ? 1416 : 1384, 1) });
}
function Bo({ children: c, y: u }) {
  return /* @__PURE__ */ s.jsx("p", { className: "hmi-setting-hint", style: cl(440, u, 1384, 30), children: c });
}
function sl({ children: c, label: u, x: f = 440, y: r, width: d = 320, icon: m, corner: p, onClick: v }) {
  return /* @__PURE__ */ s.jsxs("button", { type: "button", className: "hmi-setting-action", style: cl(f, r, d, 80), "aria-label": u || c, onClick: v, children: [
    m && /* @__PURE__ */ s.jsx(jn, { name: m }),
    /* @__PURE__ */ s.jsx("span", { children: c }),
    p && /* @__PURE__ */ s.jsx(jn, { className: "hmi-setting-corner", name: "dropdown-corner" })
  ] });
}
function D0({ children: c, label: u, y: f, value: r, onChange: d, description: m, icon: p = !1 }) {
  return /* @__PURE__ */ s.jsxs("div", { className: `hmi-setting-toggle-row ${m ? "has-description" : ""}`, style: cl(440, f, 1384, 128), children: [
    /* @__PURE__ */ s.jsx("button", { className: "hmi-setting-toggle", type: "button", role: "switch", "aria-checked": r, "aria-label": u || c, onClick: () => d(!r), children: /* @__PURE__ */ s.jsx("span", {}) }),
    /* @__PURE__ */ s.jsxs("div", { className: "hmi-setting-toggle-copy", children: [
      /* @__PURE__ */ s.jsxs("span", { className: "hmi-setting-toggle-label", children: [
        p && /* @__PURE__ */ s.jsx("span", { className: "hmi-setting-row-icon", children: /* @__PURE__ */ s.jsx(jn, { name: "wiper-row" }) }),
        c
      ] }),
      m && /* @__PURE__ */ s.jsx("p", { children: m })
    ] })
  ] });
}
function C0({ label: c, items: u, value: f, onChange: r, y: d, width: m = 1384 }) {
  return /* @__PURE__ */ s.jsx("div", { className: "hmi-setting-segments", style: cl(440, d, m, 80), role: "group", "aria-label": c, children: u.map((p, v) => /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": f === v, onClick: () => r(v), children: p }, p)) });
}
function xo({ label: c, value: u, onChange: f, y: r, min: d = 0, max: m = 100, width: p = 676 }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-setting-slider", style: cl(440, r, p, 80), children: [
    /* @__PURE__ */ s.jsx("span", { className: "hmi-slider-min", children: d === 0 ? "关闭" : `${d}%` }),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-slider-max", children: d === 0 ? "开启" : `${m}%` }),
    /* @__PURE__ */ s.jsxs("output", { "aria-hidden": "true", style: { left: (p - 145) / 2 }, children: [
      u,
      "%"
    ] }),
    /* @__PURE__ */ s.jsx("input", { type: "range", "aria-label": c, "aria-valuetext": `${u}%`, min: d, max: m, step: 1, value: u, onChange: (v) => f(Number(v.target.value)) })
  ] });
}
function h2({ values: c, store: u, onFeedback: f }) {
  const r = (d, m, p, v = {}) => /* @__PURE__ */ s.jsx(D0, { y: p, value: c[d], onChange: (g) => u.set(d, g), ...v, children: m }, d);
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(os, { title: "后视镜与方向盘", y: 144, height: 514 }),
    /* @__PURE__ */ s.jsx(Lt, { y: 236, children: "后视镜" }),
    /* @__PURE__ */ s.jsx(sl, { y: 302, corner: !0, onClick: () => f("后视镜调节：原稿未提供展开面板，待后续接入。"), children: "后视镜调节" }),
    /* @__PURE__ */ s.jsx(Da, { y: 438, full: !0 }),
    /* @__PURE__ */ s.jsx(Lt, { y: 494, children: "方向盘按键自定义" }),
    /* @__PURE__ */ s.jsx(sl, { y: 560, corner: !0, label: "方向盘按键自定义：音源切换", onClick: () => f("方向盘自定义按键当前为「音源切换」；原稿未提供其他选项。"), children: "音源切换" }),
    /* @__PURE__ */ s.jsx(Bo, { y: 656, children: "您可以自定义方向盘按键功能，并通过方向盘左侧“自定义”按键实现该功能" }),
    /* @__PURE__ */ s.jsx(os, { title: "雨刮", y: 774, height: 496 }),
    /* @__PURE__ */ s.jsx(Lt, { y: 866, children: "雨刮灵敏度设置" }),
    /* @__PURE__ */ s.jsx(C0, { y: 932, label: "雨刮灵敏度设置", items: ["低", "较低", "标准", "较高"], value: c.wiperSensitivity, onChange: (d) => u.set("wiperSensitivity", d) }),
    /* @__PURE__ */ s.jsx(Bo, { y: 1028, children: "灵敏度越高，雨刮响应越快" }),
    /* @__PURE__ */ s.jsx(Da, { y: 1114 }),
    r("frontWiperMaintenance", "前雨刮维修模式", 1170, { icon: !0, description: "P挡下将拨杆调至OFF，雨刮移到挡风玻璃中间" }),
    /* @__PURE__ */ s.jsx(os, { title: "其他", y: 1386, height: 1128 }),
    /* @__PURE__ */ s.jsx(Lt, { y: 1478, children: "座椅迎宾" }),
    r("seatWelcome", "主驾座椅迎宾", 1536),
    /* @__PURE__ */ s.jsx(Da, { y: 1712 }),
    /* @__PURE__ */ s.jsx(Lt, { y: 1768, children: "无线充电" }),
    r("wirelessCharging", "无线充电", 1826),
    /* @__PURE__ */ s.jsx(Da, { y: 2002 }),
    /* @__PURE__ */ s.jsx(Lt, { y: 2058, children: "哨兵模式" }),
    r("sentry", "哨兵模式", 2116),
    /* @__PURE__ */ s.jsx(Da, { y: 2292 }),
    /* @__PURE__ */ s.jsx(Lt, { y: 2348, children: "洗车模式" }),
    r("carWash", "洗车模式", 2414, { icon: !0, description: "可选择常规洗车或传送带洗车" })
  ] });
}
function p2({ values: c, vehicle: u, store: f, onFeedback: r }) {
  const d = (p, v, g, y) => /* @__PURE__ */ s.jsx(D0, { y: g, label: y, value: c[p], onChange: (E) => f.set(p, E), children: v }, p), m = (p, v) => {
    f.command(p), r(v);
  };
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(os, { title: "门窗", y: 144, height: 1378 }),
    /* @__PURE__ */ s.jsx(Lt, { y: 236, children: "车窗" }),
    /* @__PURE__ */ s.jsx(sl, { y: 302, width: 322, icon: "windows-open", onClick: () => m("windows.open", "车窗状态：全部打开。"), children: "车窗全开" }),
    /* @__PURE__ */ s.jsx(sl, { x: 794, y: 302, width: 322, icon: "windows-close", onClick: () => m("windows.close", "车窗状态：全部关闭。"), children: "车窗全关" }),
    /* @__PURE__ */ s.jsx(sl, { x: 1148, y: 302, width: 322, icon: "vent", onClick: () => m("windows.vent", "车窗状态：通风。"), children: "车窗通风" }),
    d("autoCloseWindows", "锁车自动升窗", 398),
    /* @__PURE__ */ s.jsx(Da, { y: 574 }),
    /* @__PURE__ */ s.jsx(Lt, { y: 630, children: "天窗" }),
    /* @__PURE__ */ s.jsx(xo, { label: "天窗开度", y: 696, value: c.sunroof, onChange: (p) => f.set("sunroof", p) }),
    /* @__PURE__ */ s.jsx(sl, { x: 1148, y: 696, width: 322, icon: "vent", onClick: () => m("sunroof.vent", "天窗状态：通风。"), children: "天窗通风" }),
    /* @__PURE__ */ s.jsx(Da, { y: 832 }),
    /* @__PURE__ */ s.jsx(Lt, { y: 888, children: "遮阳帘" }),
    /* @__PURE__ */ s.jsx(xo, { label: "遮阳帘开度", y: 954, value: c.sunshade, onChange: (p) => f.set("sunshade", p) }),
    /* @__PURE__ */ s.jsx(Da, { y: 1090 }),
    /* @__PURE__ */ s.jsx(Lt, { y: 1146, children: "后备箱" }),
    /* @__PURE__ */ s.jsx(sl, { y: 1212, width: 322, icon: "trunk-open", onClick: () => m("trunk.open", "后备箱状态：打开。"), children: "后备箱开启" }),
    /* @__PURE__ */ s.jsx(sl, { x: 794, y: 1212, width: 322, icon: "trunk-close", onClick: () => m("trunk.close", "后备箱状态：关闭。"), children: "后备箱关闭" }),
    /* @__PURE__ */ s.jsx(Da, { y: 1348 }),
    /* @__PURE__ */ s.jsx(Lt, { y: 1404, children: "后备箱高度预设" }),
    /* @__PURE__ */ s.jsx(xo, { label: "后备箱高度预设", y: 1470, min: 40, width: 672, value: c.trunkHeight, onChange: (p) => f.set("trunkHeight", p) }),
    /* @__PURE__ */ s.jsx(os, { title: "车锁", y: 1638, height: 802 }),
    /* @__PURE__ */ s.jsx(Lt, { y: 1730, children: "中控锁" }),
    /* @__PURE__ */ s.jsx(sl, { y: 1796, icon: "lock", label: "上锁", onClick: () => m("lock", "车辆状态：已上锁。"), children: "上锁" }),
    /* @__PURE__ */ s.jsx(Da, { y: 1932 }),
    /* @__PURE__ */ s.jsx(Lt, { y: 1988, children: "解锁设置" }),
    /* @__PURE__ */ s.jsx(C0, { label: "解锁设置", y: 2054, width: 676, items: ["主驾解锁", "四门解锁"], value: c.unlockMode === "driver" ? 0 : 1, onChange: (p) => f.set("unlockMode", p === 0 ? "driver" : "all") }),
    /* @__PURE__ */ s.jsx(Bo, { y: 2150, children: "当用户在车外使用有效钥匙解锁时，解锁对应车门" }),
    d("parkUnlock", "P挡解锁", 2204),
    d("unlockHorn", "解锁鸣笛", 2348),
    /* @__PURE__ */ s.jsx(os, { title: "钥匙", y: 2556, height: 820 }),
    /* @__PURE__ */ s.jsx(Lt, { y: 2648, children: "远程钥匙" }),
    d("remoteApproachUnlock", "近车自动解锁", 2706, "远程钥匙：近车自动解锁"),
    d("remoteLeaveLock", "离车自动上锁", 2850, "远程钥匙：离车自动上锁"),
    /* @__PURE__ */ s.jsx(Da, { y: 3026 }),
    /* @__PURE__ */ s.jsx(Lt, { y: 3082, children: "蓝牙钥匙" }),
    d("bluetoothApproachUnlock", "近车自动解锁", 3140, "蓝牙钥匙：近车自动解锁"),
    d("bluetoothLeaveLock", "离车自动上锁", 3284, "蓝牙钥匙：离车自动上锁")
  ] });
}
function g2({ open: c, page: u, onPageChange: f, store: r, snapshot: d, onFeedback: m }) {
  const p = _.useRef(null), v = _.useRef(null), g = _.useRef(null), y = d.values.systemTheme === "light", E = yi.find((Y) => Y.key === u) || yi[0], x = d.navigation.subpages[E.key] || E.tabs[0].key, z = E.tabs, M = _.useRef(null), Z = z.length > 1, I = u === "quick" || u === "doors", $ = T1[`${E.key}/${x}`], O = d2[`${E.key}/${x}`], U = O == null ? void 0 : O.Component, te = (O == null ? void 0 : O.originY) ?? (Z ? 220 : 128);
  _.useEffect(() => () => clearTimeout(g.current), [c]);
  const le = (Y, L, P = !1) => {
    if (clearTimeout(g.current), !c) return;
    const V = m2(`${Y}/${L}`, y, d.values.drivingMode);
    V.length && (P ? Oh(V, 1448) : g.current = setTimeout(() => Oh(V, 1448), 110));
  }, J = (Y, L) => ({
    onPointerEnter: (P) => {
      P.pointerType === "mouse" && le(Y, L);
    },
    onPointerLeave: () => clearTimeout(g.current),
    onFocus: () => le(Y, L, !0)
  });
  _.useLayoutEffect(() => {
    if (!c) {
      M.current = null;
      return;
    }
    const Y = p.current;
    Y.scrollTop = r.getScroll(E.key, x);
    const L = z.findIndex((P) => P.key === x);
    if (M.current) {
      const P = M.current.category === E.key ? Math.sign(L - M.current.index) : 0;
      Y.style.setProperty("--settings-offset", P * 16 + "px"), Y.dataset.arrive = "true";
    } else
      delete Y.dataset.arrive;
    M.current = { category: E.key, index: L };
  }, [E.key, x, c, r, z]), _.useLayoutEffect(() => {
    if (!c) return;
    const Y = v.current, L = Y == null ? void 0 : Y.querySelector('[aria-current="page"]');
    L && (Y.scrollTop = Math.max(0, L.offsetTop + L.offsetHeight - Y.clientHeight));
  }, [E.key, c]);
  const de = (Y) => {
    var V;
    const L = z.findIndex((B) => B.key === x), P = Y.key === "Home" ? 0 : Y.key === "End" ? z.length - 1 : Y.key === "ArrowRight" ? (L + 1) % z.length : Y.key === "ArrowLeft" ? (L + z.length - 1) % z.length : -1;
    P < 0 || (Y.preventDefault(), f(E.key, z[P].key), (V = Y.currentTarget.querySelectorAll('[role="tab"]')[P]) == null || V.focus({ preventScroll: !0 }));
  };
  return /* @__PURE__ */ s.jsx(Uo.Provider, { value: y, children: /* @__PURE__ */ s.jsxs("section", { className: "hmi-settings", "aria-label": "车辆设置", inert: !c, hidden: !c, children: [
    /* @__PURE__ */ s.jsx("h1", { className: "hmi-settings-title", children: "设置" }),
    /* @__PURE__ */ s.jsx("nav", { className: "hmi-settings-nav", "aria-label": "设置分类", ref: v, children: yi.map(({ key: Y, title: L, tabs: P }) => /* @__PURE__ */ s.jsxs(
      "button",
      {
        type: "button",
        "aria-current": u === Y ? "page" : void 0,
        ...J(Y, d.navigation.subpages[Y] || P[0].key),
        onClick: () => f(Y),
        children: [
          /* @__PURE__ */ s.jsx(jn, { name: `nav-${Y}` }),
          /* @__PURE__ */ s.jsx("span", { children: L })
        ]
      },
      Y
    )) }),
    Z && /* @__PURE__ */ s.jsx("div", { className: "hmi-settings-tabs", role: "tablist", "aria-label": `${E.title}分类`, onKeyDown: de, children: z.map((Y) => /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        id: `hmi-tab-${E.key}-${Y.key}`,
        "aria-selected": x === Y.key,
        "aria-controls": "hmi-settings-page",
        tabIndex: x === Y.key ? 0 : -1,
        ...J(E.key, Y.key),
        onClick: () => f(E.key, Y.key),
        children: Y.title
      },
      Y.key
    )) }),
    /* @__PURE__ */ s.jsx(
      "div",
      {
        id: "hmi-settings-page",
        className: `hmi-settings-scroll${Z ? " has-tabs" : ""}`,
        ref: p,
        style: O != null && O.originY ? { top: te, height: 980 - te } : void 0,
        role: Z ? "tabpanel" : "region",
        "aria-label": `${E.title}设置内容`,
        tabIndex: 0,
        onScroll: (Y) => {
          c && r.setScroll(E.key, x, Y.currentTarget.scrollTop);
        },
        children: I ? /* @__PURE__ */ s.jsx("div", { className: "hmi-settings-long-content", style: { height: f2[u] - 228 }, children: u === "quick" ? /* @__PURE__ */ s.jsx(h2, { ...d, store: r, onFeedback: m }) : /* @__PURE__ */ s.jsx(p2, { ...d, store: r, onFeedback: m }) }) : U ? /* @__PURE__ */ s.jsx(
          "div",
          {
            className: "hmi-detail-content",
            "data-source-page": O.sourceId,
            style: { height: O.height - te - 100, "--hmi-settings-origin-y": `${te}px` },
            children: /* @__PURE__ */ s.jsx(U, { snapshot: d, store: r, onFeedback: m })
          }
        ) : /* @__PURE__ */ s.jsx(C1, { page: $, snapshot: d, store: r, onFeedback: m })
      },
      E.key + "/" + x
    )
  ] }) });
}
const ll = [
  { key: "mine", label: "我的", x: 640, width: 56 },
  { key: "recommend", label: "推荐", x: 776, width: 56 },
  { key: "library", label: "音乐馆", x: 912, width: 84 },
  { key: "rankings", label: "排行榜", x: 1076, width: 84 },
  { key: "high-quality", label: "高品质", x: 1240, width: 84 },
  { key: "search", label: "搜索", x: 1404, width: 56 }
], y2 = [
  { name: "猜你喜欢", description: "尽享私人音乐珍藏", x: 0, index: 1, className: "cyan" },
  { name: "每日30首", description: "你爱的歌值得反复聆听", x: 424, index: 2, className: "blue" },
  { name: "我的收藏", description: "从你喜欢的音乐开始", x: 848, index: 3, className: "purple", play: !0 }
], So = /* @__PURE__ */ new WeakMap(), il = (c, u, f, r) => ({ left: c, top: u - 88, width: f, height: r }), jo = (c) => `${String(Math.floor(c / 60)).padStart(2, "0")}:${String(c % 60).padStart(2, "0")}`;
function ko({ name: c, colored: u = !1, className: f = "", style: r }) {
  const d = `${No}${c}.svg`;
  return u ? /* @__PURE__ */ s.jsx("img", { src: d, alt: "", draggable: "false", className: `hmi-music-icon ${f}`, style: r }) : /* @__PURE__ */ s.jsx("span", { "aria-hidden": "true", className: `hmi-music-icon hmi-music-icon-mask ${f}`, style: { maskImage: `url(${d})`, WebkitMaskImage: `url(${d})`, ...r } });
}
function Ih({ track: c, size: u = 180 }) {
  const f = u / c.artworkSize, [r, d, m, p] = c.artworkRect;
  return /* @__PURE__ */ s.jsx(Le, { src: c.image, designWidth: u, alt: "", draggable: "false", style: { left: r * f, top: d * f, width: m * f, height: p * f } });
}
function ql({ name: c, label: u, x: f, y: r = 884, size: d = 48, iconSize: m = d, active: p, onClick: v, className: g = "", dialog: y, colored: E = !1 }) {
  return /* @__PURE__ */ s.jsx(
    "button",
    {
      type: "button",
      className: `hmi-music-player-button ${g}`,
      style: il(f, r, d, d),
      "aria-label": u,
      "aria-pressed": p,
      "aria-haspopup": y ? "dialog" : void 0,
      "aria-controls": y,
      onClick: v,
      children: /* @__PURE__ */ s.jsx(ko, { name: c, colored: E, style: { width: m, height: m } })
    }
  );
}
function v2({ snapshot: c, store: u, onClose: f, onFeedback: r, onOpenImmersive: d, splitLibrary: m = !1 }) {
  const p = vi.useId(), { session: v, values: g } = c, y = Math.max(0, Math.min(na.length - 1, v.trackIndex)), E = na[y], x = ll.some((B) => B.key === v.musicTab) ? v.musicTab : "recommend", z = Math.max(0, Math.min(299, v.musicProgress ?? 103)), M = z <= 103 ? z / 103 * 180 : 180 + (z - 103) / 196 * 340, Z = _.useRef(null), I = _.useRef(null), $ = _.useRef(null), [O, U] = _.useState(0), te = (B) => r == null ? void 0 : r(B);
  _.useLayoutEffect(() => {
    const B = Z.current;
    B.scrollTop = So.get(u) || 0;
    const q = B.scrollHeight - B.clientHeight;
    return U(q > 0 ? B.scrollTop / q : 0), () => So.set(u, B.scrollTop);
  }, [u]);
  const le = (B) => {
    u.selectMusicTrack(B), te(B === 0 ? "已选择原稿默认曲目；真实音频服务待接入。" : `已选择「${na[B].title.replace(`
`, " ")}」；原稿未提供歌单详情，真实音频服务待接入。`);
  }, J = () => {
    u.setSession("playing", !v.playing), te("播放状态已更新；当前为界面原型，真实音频服务待接入。");
  }, de = (B) => {
    u.setSession("musicTab", B), B !== "recommend" && te(`已选择「${ll.find((q) => q.key === B).label}」；原稿未提供后续内容，当前保留推荐歌单预览。`);
  }, Y = (B) => {
    const q = ll.findIndex((oe) => oe.key === x), W = B.key === "Home" ? 0 : B.key === "End" ? ll.length - 1 : B.key === "ArrowRight" ? (q + 1) % ll.length : B.key === "ArrowLeft" ? (q + ll.length - 1) % ll.length : -1;
    W < 0 || (B.preventDefault(), de(ll[W].key), I.current.querySelectorAll('[role="tab"]')[W].focus({ preventScroll: !0 }));
  }, L = (B) => {
    B.target.closest("input") || (B.key === "ArrowUp" || B.key === "ArrowDown" ? (B.preventDefault(), u.set("mediaVolume", g.mediaVolume + (B.key === "ArrowUp" ? 1 : -1)), te(`媒体音量：${u.getSnapshot().values.mediaVolume}`)) : B.target === B.currentTarget && B.key === " " && (B.preventDefault(), J()));
  }, P = (B) => {
    const q = B.currentTarget, W = q.scrollHeight - q.clientHeight;
    So.set(u, q.scrollTop), U(W > 0 ? q.scrollTop / W : 0);
  }, V = (B) => {
    if (!$.current) return;
    const q = Z.current, W = q.getBoundingClientRect().height / q.clientHeight, oe = q.clientHeight - 120, Se = Math.max(0, Math.min(1, $.current.fraction + (B.clientY - $.current.y) / W / oe));
    q.scrollTop = Se * (q.scrollHeight - q.clientHeight);
  };
  return /* @__PURE__ */ s.jsxs("section", { className: "hmi-music-app", "aria-label": "QQ音乐", onKeyDown: (B) => {
    B.key === "Escape" && f && (B.preventDefault(), B.stopPropagation(), f());
  }, children: [
    /* @__PURE__ */ s.jsxs("button", { hidden: m, type: "button", className: "hmi-music-source", style: il(40, 103, 218, 66), "aria-label": "音乐来源：QQ音乐", onClick: () => te("当前仅提供原稿中的 QQ 音乐来源；其他来源待接入。"), children: [
      /* @__PURE__ */ s.jsx(Jc, { name: "media-qq-music", className: "hmi-music-source-logo" }),
      /* @__PURE__ */ s.jsx("span", { children: "QQ音乐" }),
      /* @__PURE__ */ s.jsx(ko, { name: "dropdown", className: "hmi-music-source-arrow" })
    ] }),
    d && !m && /* @__PURE__ */ s.jsx(
      ql,
      {
        name: "fullscreen",
        label: "全屏播放器",
        x: 532,
        y: 112,
        className: "hmi-music-fullscreen",
        dialog: "hmi-immersive-player",
        colored: !0,
        onClick: d
      }
    ),
    /* @__PURE__ */ s.jsxs("div", { hidden: m, className: "hmi-music-player", role: "region", tabIndex: 0, "aria-label": `当前音乐，媒体音量${g.mediaVolume}${v.muted ? "，已静音" : ""}。方向键上下调节音量。`, onKeyDown: L, children: [
      /* @__PURE__ */ s.jsx("div", { className: "hmi-music-current-cover", style: il(140, 206, 360, 360), children: /* @__PURE__ */ s.jsx(Ih, { track: E, size: 360 }) }),
      /* @__PURE__ */ s.jsxs("div", { className: `hmi-music-current-title${E.vip ? " has-vip" : ""}`, style: il(E.vip ? 108 : 60, 606, E.vip ? 424 : 520, 48), children: [
        /* @__PURE__ */ s.jsx("h1", { title: E.title.replace(`
`, " "), children: E.title.replace(`
`, " ") }),
        E.vip && /* @__PURE__ */ s.jsx("span", { className: "hmi-music-vip", children: "VIP" })
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "hmi-music-artist", style: il(170, 662, 300, 36), children: E.artist || "已选择歌单" }),
      /* @__PURE__ */ s.jsx(ql, { name: "playlist", label: "播放列表", x: 60, y: 734, onClick: () => te("原稿未提供播放列表展开内容；当前保留已有推荐歌单。") }),
      /* @__PURE__ */ s.jsx(ql, { name: "accompaniment", label: "伴奏", x: 532, y: 734, active: !!v.musicAccompaniment, onClick: () => {
        u.setSession("musicAccompaniment", !v.musicAccompaniment), te("伴奏开关状态已更新；音频处理服务待接入。");
      } }),
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-music-progress", style: il(60, 798, 520, 8), children: [
        /* @__PURE__ */ s.jsx("span", { className: "hmi-music-progress-fill", style: { width: M } }),
        /* @__PURE__ */ s.jsx("span", { className: "hmi-music-progress-thumb", style: { left: Math.max(0, M - 8) } }),
        /* @__PURE__ */ s.jsx("input", { type: "range", min: "0", max: "299", step: "1", value: z, "aria-label": "播放进度预览", "aria-valuetext": jo(z), onChange: (B) => u.setSession("musicProgress", Number(B.target.value)), onPointerUp: () => te("已调整预览进度；真实音频服务待接入。") })
      ] }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-music-time", style: il(60, 814, 55, 30), children: jo(z) }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-music-time hmi-music-duration", style: il(525, 814, 55, 30), children: E.durationSeconds === null ? "--:--" : jo(E.durationSeconds) }),
      /* @__PURE__ */ s.jsx(
        ql,
        {
          name: v.musicLiked ? "like-filled" : "like",
          label: v.musicLiked ? "取消收藏" : "收藏",
          x: 60,
          className: "hmi-music-favorite",
          active: !!v.musicLiked,
          onClick: () => {
            u.setSession("musicLiked", !v.musicLiked), te(v.musicLiked ? "已取消本地喜欢标记。" : "已保存本地喜欢标记。");
          }
        }
      ),
      /* @__PURE__ */ s.jsx(ql, { name: "previous", label: "上一首", x: 178, iconSize: 44, onClick: () => le((y + na.length - 1) % na.length) }),
      /* @__PURE__ */ s.jsx(ql, { name: v.playing ? "pause" : "play", label: v.playing ? "暂停" : "播放", x: 296, iconSize: 44, active: !!v.playing, onClick: J }),
      /* @__PURE__ */ s.jsx(ql, { name: "next", label: "下一首", x: 414, iconSize: 44, onClick: () => le((y + 1) % na.length) }),
      /* @__PURE__ */ s.jsx(ql, { name: "loop", label: "循环播放", x: 532, active: !!v.musicLoop, onClick: () => {
        u.setSession("musicLoop", !v.musicLoop), te(v.musicLoop ? "已关闭原型循环状态。" : "已开启原型循环状态；真实音频服务待接入。");
      } })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-music-tabs", role: "tablist", "aria-label": "音乐分类", ref: I, onKeyDown: Y, children: ll.map((B) => /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        id: `${p}-tab-${B.key}`,
        role: "tab",
        "aria-selected": x === B.key,
        "aria-controls": p,
        tabIndex: x === B.key ? 0 : -1,
        style: il(B.x, 115, B.width, 49),
        onClick: () => de(B.key),
        children: B.label
      },
      B.key
    )) }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-music-scroll", id: p, role: "tabpanel", "aria-labelledby": `${p}-tab-${x}`, ref: Z, tabIndex: 0, onScroll: P, children: /* @__PURE__ */ s.jsxs("div", { className: "hmi-music-scroll-content", children: [
      y2.map((B) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: `hmi-music-shortcut hmi-music-shortcut-${B.className}`, style: { left: B.x }, onClick: () => te(`「${B.name}」后续页面及音乐服务待接入；可选择下方原稿推荐歌单预览。`), children: [
        /* @__PURE__ */ s.jsx("strong", { children: B.name }),
        /* @__PURE__ */ s.jsx("span", { children: B.description }),
        B.play && /* @__PURE__ */ s.jsx("span", { className: "hmi-music-shortcut-play", children: /* @__PURE__ */ s.jsx(ko, { name: "card-play" }) })
      ] }, B.name)),
      /* @__PURE__ */ s.jsx("h2", { className: "hmi-music-library-heading", children: "推荐歌单" }),
      /* @__PURE__ */ s.jsx("div", { className: "hmi-music-playlists", children: na.slice(1).map((B) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "hmi-music-playlist", "aria-label": `选择歌单：${B.title.replace(`
`, " ")}`, "aria-pressed": y === B.id, onClick: () => le(B.id), children: [
        /* @__PURE__ */ s.jsx("span", { className: "hmi-music-playlist-art", children: /* @__PURE__ */ s.jsx(Ih, { track: B }) }),
        /* @__PURE__ */ s.jsx("span", { className: "hmi-music-playlist-title", children: B.title })
      ] }, B.id)) })
    ] }) }),
    /* @__PURE__ */ s.jsx("div", { className: "hmi-music-scrollbar", "aria-hidden": "true", style: { top: 120 + O * 652 }, onPointerDown: (B) => {
      $.current = { y: B.clientY, fraction: O }, B.currentTarget.setPointerCapture(B.pointerId), B.preventDefault();
    }, onPointerMove: V, onPointerUp: () => {
      $.current = null;
    }, onPointerCancel: () => {
      $.current = null;
    } })
  ] });
}
const b2 = vi.memo(v2), hi = "/hmi-assets/apps-20261112/music/immersive/", bn = [0, 2.5, 6.5], x2 = [
  "Said I never would for you",
  "Walking the dog in my neighborhood",
  "Said I never would for you"
], Ph = (c) => c >= bn[2] ? 2 : c >= bn[1] ? 1 : 0;
function hn({ src: c }) {
  return /* @__PURE__ */ s.jsx("img", { src: c, alt: "", draggable: "false" });
}
function S2({ liked: c, onToggleFavorite: u, onClose: f }) {
  const r = _.useRef(null), d = _.useRef(null), m = _.useRef(null), p = _.useRef(), [v, g] = _.useState(!0), [y, E] = _.useState(!0), [x, z] = _.useState(0);
  function M(U = y) {
    window.clearTimeout(p.current), g(!0), U && (p.current = window.setTimeout(() => g(!1), 2e3));
  }
  _.useLayoutEffect(() => {
    d.current.focus({ preventScroll: !0 });
  }, []), _.useEffect(() => {
    const U = r.current;
    return U.paused && U.play().catch(() => E(!1)), () => {
      window.clearTimeout(p.current), U.pause();
    };
  }, []);
  function Z() {
    const U = r.current;
    U.paused ? U.play().catch(() => E(!1)) : U.pause();
  }
  function I(U) {
    const te = r.current;
    if (!te.readyState) return;
    const le = (Ph(te.currentTime) + U + bn.length) % bn.length;
    te.currentTime = bn[le], z(le), M();
  }
  function $(U) {
    if (U.stopPropagation(), U.key === "Escape") {
      U.preventDefault(), f();
      return;
    }
    M(), U.key === "Tab" && (U.shiftKey && U.target === d.current ? (U.preventDefault(), m.current.focus()) : !U.shiftKey && U.target === m.current && (U.preventDefault(), d.current.focus()));
  }
  const O = nl(hi + "lyric-poster.webp");
  return /* @__PURE__ */ s.jsxs(
    "section",
    {
      id: "hmi-immersive-player",
      className: "hmi-immersive-player",
      role: "dialog",
      style: { backgroundImage: `url('${O}')` },
      "aria-modal": "true",
      "aria-label": "全屏星空播放器",
      "data-controls": v,
      onPointerMove: () => M(),
      onPointerDown: () => M(),
      onFocus: () => M(),
      onKeyDown: $,
      children: [
        /* @__PURE__ */ s.jsx(
          "video",
          {
            ref: r,
            className: "hmi-immersive-motion",
            src: hi + "lyric-motion.mp4?v=smooth-light",
            poster: O,
            width: 1920,
            height: 1080,
            preload: "auto",
            muted: !0,
            playsInline: !0,
            loop: !0,
            "aria-hidden": "true",
            onTimeUpdate: (U) => z(Ph(U.currentTarget.currentTime)),
            onPlaying: () => {
              E(!0), M(!0);
            },
            onPause: () => {
              E(!1), M(!1);
            }
          }
        ),
        /* @__PURE__ */ s.jsx("span", { className: "hmi-immersive-lyric-text", children: x2[x] }),
        /* @__PURE__ */ s.jsxs("div", { className: "hmi-immersive-chrome", children: [
          /* @__PURE__ */ s.jsx("button", { ref: d, type: "button", className: "hmi-immersive-close", "aria-label": "退出全屏播放器", onClick: f, children: /* @__PURE__ */ s.jsx(hn, { src: hi + "close.svg" }) }),
          /* @__PURE__ */ s.jsx(Le, { className: "hmi-immersive-cover", src: hi + "stupid-love.webp", alt: "", draggable: "false" }),
          /* @__PURE__ */ s.jsxs("div", { className: "hmi-immersive-song", children: [
            /* @__PURE__ */ s.jsx("strong", { lang: "en", children: "Stupid Love" }),
            /* @__PURE__ */ s.jsx("span", { lang: "en", children: "Jason Deruio" })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "hmi-immersive-transport", children: [
            /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": c, "aria-label": c ? "取消收藏" : "收藏", onClick: u, children: /* @__PURE__ */ s.jsx(hn, { src: No + (c ? "like-filled.svg" : "like.svg") }) }),
            /* @__PURE__ */ s.jsx("button", { type: "button", "aria-label": y ? "暂停" : "播放", onClick: Z, children: /* @__PURE__ */ s.jsx(hn, { src: y ? hi + "pause.svg" : No + "play.svg" }) }),
            /* @__PURE__ */ s.jsx("button", { type: "button", "aria-label": "上一句歌词", onClick: () => I(-1), children: /* @__PURE__ */ s.jsx(hn, { src: hi + "previous.svg" }) }),
            /* @__PURE__ */ s.jsx("button", { ref: m, type: "button", "aria-label": "下一句歌词", onClick: () => I(1), children: /* @__PURE__ */ s.jsx(hn, { src: hi + "next.svg" }) })
          ] })
        ] })
      ]
    }
  );
}
const Fc = "/hmi-assets/apps-20261112/weather/", e0 = [2254, 4508, 8360].map((c) => [Fc + (c === 8360 ? "background.png" : `background-${c}.png`), c]), vt = (c, u, f, r) => ({ position: "absolute", left: c, top: u, width: f, height: r }), j2 = [
  ["20:00", "sunny", 22, 100, 890, 906],
  ["21:00", "sunny", 21, 329, 877, 893],
  ["22:00", "cloudy", 16, 557, 903, 919],
  ["23:00", "fog", 17, 786, 904, 923],
  ["00:00", "snow", 20, 1014, 892, 908],
  ["01:00", "night-heavy-rain", 12, 1243, 948, 964],
  ["02:00", "night-rain", 16, 1471, 918, 934],
  ["03:00", "night-cloudy", 18, 1700, 913, 929]
], w2 = [
  ["昨天", "08/19", "cloudy", "多云"],
  ["今天", "08/20", "sunny", "晴"],
  ["明天", "08/21", "rain", "小雨"],
  ["周二", "08/22", "sunny", "晴"],
  ["周三", "08/23", "fog", "雾"],
  ["周四", "08/24", "thunder-hail", "雷阵雨"],
  ["周五", "08/25", "sunny", "晴"],
  ["周六", "08/26", "hurricane", "飓风"]
], E2 = [
  ["car-wash", "不宜洗车", "洗车指数"],
  ["cold", "少发感冒", "感冒指数"],
  ["exercise", "建议运动", "运动指数"],
  ["clothing", "宜穿短袖", "穿衣指数"],
  ["traffic", "较为拥堵", "交通指数"]
];
function t0() {
  return /* @__PURE__ */ s.jsx(
    Le,
    {
      className: "hmi-weather-background",
      src: e0[0][0],
      candidates: e0,
      sizes: "min(117.4vw, 208.7vh)",
      alt: "",
      draggable: "false",
      fetchPriority: "high"
    }
  );
}
function ze({ x: c, y: u, width: f, size: r = 28, line: d = 42, weight: m = 400, dim: p = !1, center: v = !1, children: g, style: y }) {
  return /* @__PURE__ */ s.jsx("span", { className: "hmi-weather-text", style: { ...vt(c, u, f, d), fontSize: r, lineHeight: `${d}px`, fontWeight: m, color: p ? "rgb(255 255 255 / .6)" : void 0, textAlign: v ? "center" : "left", ...y }, children: g });
}
function Ft({ name: c, x: u, y: f, size: r = 48, dim: d = !1 }) {
  return /* @__PURE__ */ s.jsx("img", { className: "hmi-weather-image", src: `${Fc}${c}.svg`, alt: "", draggable: "false", style: { ...vt(u, f, r, r), opacity: d ? 0.6 : 1 } });
}
function a0({ name: c, x: u, y: f }) {
  return /* @__PURE__ */ s.jsx(Le, { className: "hmi-weather-image", src: `${Fc}${c}.png`, alt: "", draggable: "false", style: vt(u, f, 74, 74) });
}
function wo({ y: c, height: u, icon: f, title: r, divider: d = !0 }) {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("div", { className: "hmi-weather-panel", style: vt(40, c, 1840, u) }),
    /* @__PURE__ */ s.jsx(Ft, { name: f, x: 72, y: c + 16, dim: !0 }),
    /* @__PURE__ */ s.jsx(ze, { x: 128, y: c + 19, width: 240, dim: !0, children: r }),
    d && /* @__PURE__ */ s.jsx("div", { className: "hmi-weather-divider", style: vt(41, c + 79, 1838, 1) })
  ] });
}
function A2({ onClose: c, onFeedback: u }) {
  const [f, r] = _.useState(!1), d = (m) => u == null ? void 0 : u(m);
  return /* @__PURE__ */ s.jsxs(
    "section",
    {
      className: "hmi-weather-app",
      "data-scrolled": f,
      "aria-label": "天气",
      "data-source-frame": "DC0C9F83-D316-4B60-9462-28CC89ABC1BE",
      onKeyDown: (m) => {
        m.key === "Escape" && (m.preventDefault(), m.stopPropagation(), c == null || c());
      },
      children: [
        /* @__PURE__ */ s.jsx(t0, {}),
        /* @__PURE__ */ s.jsx("div", { className: "hmi-weather-scroll", onScroll: (m) => r(m.currentTarget.scrollTop > 0), tabIndex: 0, "aria-label": "天气详情，可上下滚动", children: /* @__PURE__ */ s.jsxs("div", { className: "hmi-weather-canvas", children: [
          /* @__PURE__ */ s.jsx(t0, {}),
          /* @__PURE__ */ s.jsxs("button", { className: "hmi-weather-location", style: vt(40, 103, 218, 66), onClick: () => d("当前展示原稿中的浦东新区天气示例，城市切换尚未接入。"), "aria-label": "切换城市，当前浦东新区", children: [
            /* @__PURE__ */ s.jsx(Ft, { name: "location", x: 16, y: 13, size: 40 }),
            /* @__PURE__ */ s.jsx(ze, { x: 64, y: 15, width: 110, size: 24, line: 36, children: "浦东新区" }),
            /* @__PURE__ */ s.jsx(Ft, { name: "dropdown", x: 178, y: 21, size: 24 })
          ] }),
          /* @__PURE__ */ s.jsxs("button", { className: "hmi-weather-button", style: vt(318, 112, 120, 48), onClick: () => d("城市搜索尚未接入；当前保留原稿天气示例。"), children: [
            /* @__PURE__ */ s.jsx(Ft, { name: "search", x: 0, y: 0 }),
            /* @__PURE__ */ s.jsx(ze, { x: 64, y: 3, width: 56, children: "搜索" })
          ] }),
          /* @__PURE__ */ s.jsxs("button", { className: "hmi-weather-button", style: vt(1641, 112, 239, 48), onClick: () => d("当前为原稿天气示例，尚未接入实时天气服务。"), "aria-label": "刷新天气，上次更新23点56分", children: [
            /* @__PURE__ */ s.jsx(Ft, { name: "refresh", x: 0, y: 0 }),
            /* @__PURE__ */ s.jsx(ze, { x: 56, y: 6, width: 183, size: 24, line: 36, children: "上次更新：23:56" })
          ] }),
          /* @__PURE__ */ s.jsx(ze, { x: 40, y: 236, width: 289, size: 180, line: 200, weight: 600, children: "32°" }),
          /* @__PURE__ */ s.jsx("button", { className: "hmi-weather-alert", style: vt(369, 266, 140, 38), onClick: () => d("原稿示例：台风蓝色预警。当前未接入实时预警服务。"), children: /* @__PURE__ */ s.jsx(ze, { x: 10, y: 4, width: 120, size: 20, line: 30, children: "台风蓝色预警" }) }),
          /* @__PURE__ */ s.jsx(ze, { x: 369, y: 328, width: 112, children: "晴转多云" }),
          /* @__PURE__ */ s.jsx(ze, { x: 369, y: 374, width: 120, children: "17°-32°" }),
          /* @__PURE__ */ s.jsx(Ft, { name: "air", x: 638, y: 268 }),
          /* @__PURE__ */ s.jsx(ze, { x: 694, y: 271, width: 112, children: "空气质量" }),
          /* @__PURE__ */ s.jsx("span", { className: "hmi-weather-aqi hmi-weather-aqi-severe", style: vt(875, 273, 123, 38), children: /* @__PURE__ */ s.jsx(ze, { x: 10, y: 4, width: 103, size: 20, line: 30, children: "＞300 严重" }) }),
          /* @__PURE__ */ s.jsx(Ft, { name: "pm", x: 638, y: 356 }),
          /* @__PURE__ */ s.jsx(ze, { x: 694, y: 359, width: 160, children: "车外PM2.5" }),
          /* @__PURE__ */ s.jsx("span", { className: "hmi-weather-aqi", style: vt(938, 361, 60, 38), children: /* @__PURE__ */ s.jsx(ze, { x: 0, y: 4, width: 60, size: 20, line: 30, center: !0, children: "优" }) }),
          /* @__PURE__ */ s.jsx(Ft, { name: "uv", x: 1079, y: 268 }),
          /* @__PURE__ */ s.jsx(ze, { x: 1135, y: 271, width: 140, children: "紫外线指数" }),
          /* @__PURE__ */ s.jsx(ze, { x: 1383, y: 271, width: 56, children: "中等" }),
          /* @__PURE__ */ s.jsx(Ft, { name: "visibility", x: 1079, y: 356 }),
          /* @__PURE__ */ s.jsx(ze, { x: 1135, y: 359, width: 84, children: "能见度" }),
          /* @__PURE__ */ s.jsx(ze, { x: 1371, y: 359, width: 68, children: "10km" }),
          /* @__PURE__ */ s.jsx(Ft, { name: "uv", x: 1520, y: 268 }),
          /* @__PURE__ */ s.jsx(ze, { x: 1576, y: 271, width: 56, children: "风" }),
          /* @__PURE__ */ s.jsx(ze, { x: 1740, y: 271, width: 140, children: "西南风13级" }),
          /* @__PURE__ */ s.jsx(Ft, { name: "visibility", x: 1520, y: 356 }),
          /* @__PURE__ */ s.jsx(ze, { x: 1576, y: 359, width: 56, children: "气压" }),
          /* @__PURE__ */ s.jsx(ze, { x: 1754, y: 359, width: 126, children: "1,004 hPa" }),
          [1038, 1479].map((m) => /* @__PURE__ */ s.jsx("div", { className: "hmi-weather-divider", style: vt(m, 268, 1, 136) }, m)),
          /* @__PURE__ */ s.jsx(wo, { y: 476, height: 574, icon: "hourly", title: "24小时天气" }),
          /* @__PURE__ */ s.jsx(Ft, { name: "sunrise", x: 1546, y: 492, dim: !0 }),
          /* @__PURE__ */ s.jsx(ze, { x: 1602, y: 495, width: 80, dim: !0, children: "5:30" }),
          /* @__PURE__ */ s.jsx(Ft, { name: "sunset", x: 1721, y: 492, dim: !0 }),
          /* @__PURE__ */ s.jsx(ze, { x: 1777, y: 495, width: 80, dim: !0, children: "18:30" }),
          /* @__PURE__ */ s.jsx("div", { className: "hmi-weather-chart", style: vt(40, 870, 1840, 160), children: /* @__PURE__ */ s.jsx("img", { src: `${Fc}temperature-curve.svg`, alt: "", draggable: "false", style: vt(120, 8, 1733, 80) }) }),
          j2.map(([m, p, v, g, y, E]) => /* @__PURE__ */ s.jsxs(vi.Fragment, { children: [
            /* @__PURE__ */ s.jsx(ze, { x: g, y: 628, width: 120, size: 32, line: 48, weight: 600, center: !0, children: m }),
            /* @__PURE__ */ s.jsx(a0, { name: p, x: g + 23, y: 692 }),
            /* @__PURE__ */ s.jsx(ze, { x: g, y: 782, width: 120, size: 32, line: 48, center: !0, dim: !0, children: "3级" }),
            /* @__PURE__ */ s.jsx("span", { className: "hmi-weather-chart-point", style: vt(g + 54, y, 12, 12) }),
            /* @__PURE__ */ s.jsxs(ze, { x: g, y: E, width: 120, size: 32, line: 48, center: !0, children: [
              v,
              "°"
            ] })
          ] }, m)),
          /* @__PURE__ */ s.jsx(wo, { y: 1090, height: 740, icon: "daily", title: "15天天气" }),
          w2.map(([m, p, v, g], y) => /* @__PURE__ */ s.jsxs("div", { className: `hmi-weather-day${y === 0 ? " is-past" : ""}`, style: vt(100 + y * 1600 / 7, 1202, 120, 628), children: [
            /* @__PURE__ */ s.jsx(ze, { x: 0, y: 40, width: 120, size: 32, line: 48, weight: 600, center: !0, children: m }),
            /* @__PURE__ */ s.jsx(ze, { x: 0, y: 96, width: 120, size: 32, line: 48, dim: !0, center: !0, children: p }),
            /* @__PURE__ */ s.jsx(a0, { name: v, x: 23, y: 160 }),
            /* @__PURE__ */ s.jsx(ze, { x: 0, y: 238, width: 120, size: 32, line: 48, center: !0, children: g }),
            /* @__PURE__ */ s.jsx(ze, { x: 0, y: 310, width: 120, weight: 600, center: !0, children: "32°" }),
            /* @__PURE__ */ s.jsx("span", { className: "hmi-weather-temperature-track", style: vt(54, 368, 12, 108), children: /* @__PURE__ */ s.jsx("span", {}) }),
            /* @__PURE__ */ s.jsx(ze, { x: 0, y: 492, width: 120, weight: 600, center: !0, children: "12°" }),
            /* @__PURE__ */ s.jsx("span", { className: "hmi-weather-aqi", style: vt(30, 550, 60, 38), children: /* @__PURE__ */ s.jsx(ze, { x: 0, y: 4, width: 60, size: 20, line: 30, center: !0, children: "优" }) })
          ] }, p)),
          /* @__PURE__ */ s.jsx(wo, { y: 1870, height: 284, icon: "lifestyle", title: "生活指数", divider: !1 }),
          E2.map(([m, p, v], g) => /* @__PURE__ */ s.jsxs("button", { className: "hmi-weather-index", style: vt(80 + g * 360, 1966, 320, 148), onClick: () => d(`${v}原稿示例：${p}。详细服务尚未接入。`), children: [
            /* @__PURE__ */ s.jsx(Ft, { name: m, x: 24, y: 34, size: 80, dim: !0 }),
            /* @__PURE__ */ s.jsx(ze, { x: 112, y: 33, width: 196, weight: 600, children: p }),
            /* @__PURE__ */ s.jsx(ze, { x: 112, y: 79, width: 196, size: 24, line: 36, dim: !0, children: v })
          ] }, m))
        ] }) })
      ]
    }
  );
}
const vn = "/hmi-assets/apps-20261112/surround/", l0 = /* @__PURE__ */ new WeakMap();
function ns({ name: c, selected: u = !1, className: f = "" }) {
  return /* @__PURE__ */ s.jsx("img", { className: `hmi-surround-icon ${f}`, src: `${vn}${c}${u ? "-selected" : ""}.svg`, alt: "", draggable: "false" });
}
function i0({ value: c, onChange: u, kind: f, label: r }) {
  const d = f === "camera" ? ["前视", "后视"] : ["前轮视角", "后轮视角"];
  return /* @__PURE__ */ s.jsx("div", { className: `hmi-surround-choices hmi-surround-choices-${f}`, role: "group", "aria-label": r, children: ["front", "rear"].map((m, p) => /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-surround-choice", "aria-label": d[p], "aria-pressed": c === m, onClick: () => u(m), children: /* @__PURE__ */ s.jsx(ns, { name: `${f}-${m}`, selected: c === m }) }, m)) });
}
function D2({ scene: c, vehicleSnapshot: u, onClose: f, onOverhead: r, onFeedback: d }) {
  const [m, p] = _.useState(() => l0.get(c) || { camera: "front", wheel: "rear" }), v = (y, E) => {
    p((x) => {
      const z = { ...x, [y]: E };
      return c && typeof c == "object" && l0.set(c, z), z;
    }), y === "camera" ? d == null || d(E === "front" ? "已选择前视；当前显示原稿停车场静态示意，尚未接入摄像头。" : "已选择后视；原稿未提供后视画面，当前仍保留前视静态示意。") : d == null || d(E === "front" ? "已选择前轮视角；对应画面待补充，当前保留原稿地面静态示意。" : "已选择后轮视角；当前为原稿地面静态示意，正式车辆尚未接入。");
  }, g = (y) => {
    y.key === "Escape" && f && (y.preventDefault(), y.stopPropagation(), f());
  };
  return /* @__PURE__ */ s.jsxs(
    "section",
    {
      className: "hmi-surround-app",
      "aria-label": "360全景静态示意",
      "data-static-camera-reference": "true",
      "data-scene-id": (c == null ? void 0 : c.id) || (u == null ? void 0 : u.id),
      onKeyDown: g,
      children: [
        /* @__PURE__ */ s.jsx("div", { className: "hmi-surround-overhead", "aria-label": "俯视地面示意，正式车辆待接入", role: "img", children: /* @__PURE__ */ s.jsx(Le, { className: "hmi-surround-ground", src: `${vn}ground.png`, designWidth: 610, alt: "", draggable: "false", fetchPriority: "high" }) }),
        /* @__PURE__ */ s.jsx("div", { className: "hmi-surround-front", role: "img", "aria-label": "原稿前视停车场静态示意", children: /* @__PURE__ */ s.jsx(Le, { className: "hmi-surround-front-image", src: `${vn}camera-front.png`, alt: "", draggable: "false" }) }),
        /* @__PURE__ */ s.jsxs("div", { className: "hmi-surround-wheels", role: "img", "aria-label": "原稿近轮地面静态示意，车辆局部待接入", children: [
          /* @__PURE__ */ s.jsx(Le, { className: "hmi-surround-wheel-left-image", src: `${vn}wheel-left-ground.png`, alt: "", draggable: "false" }),
          /* @__PURE__ */ s.jsx(Le, { className: "hmi-surround-wheel-right-image", src: `${vn}wheel-right-ground.png`, alt: "", draggable: "false" }),
          /* @__PURE__ */ s.jsx("div", { className: "hmi-surround-wheel-divider" })
        ] }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-surround-tool hmi-surround-mirror", "aria-label": "后视镜调节", onClick: () => d == null ? void 0 : d("已记录后视镜调节意图；原稿未提供调节面板。"), children: /* @__PURE__ */ s.jsx(ns, { name: "mirror" }) }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "hmi-surround-tool hmi-surround-settings", "aria-label": "全景设置", onClick: () => d == null ? void 0 : d("已记录全景设置意图；原稿未提供设置面板。"), children: /* @__PURE__ */ s.jsx(ns, { name: "settings" }) }),
        /* @__PURE__ */ s.jsxs("div", { className: "hmi-surround-view-tools", children: [
          /* @__PURE__ */ s.jsxs("button", { type: "button", "aria-label": "俯视视角选择", onClick: r, children: [
            /* @__PURE__ */ s.jsx(ns, { name: "top-view" }),
            /* @__PURE__ */ s.jsx(ns, { name: "corner", className: "hmi-surround-corner" })
          ] }),
          /* @__PURE__ */ s.jsx("div", { className: "hmi-surround-view-divider" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", "aria-label": "智能泊车", onClick: () => d == null ? void 0 : d("已记录智能泊车意图；当前为静态界面原型，未连接车辆控制。"), children: /* @__PURE__ */ s.jsx(ns, { name: "auto-park" }) })
        ] }),
        /* @__PURE__ */ s.jsx(i0, { kind: "camera", label: "摄像头方向", value: m.camera, onChange: (y) => v("camera", y) }),
        /* @__PURE__ */ s.jsx("h1", { className: "hmi-surround-view-title", children: "标准视角丨前视" }),
        /* @__PURE__ */ s.jsx(i0, { kind: "wheel", label: "近轮视角", value: m.wheel, onChange: (y) => v("wheel", y) })
      ]
    }
  );
}
const C2 = [
  ["mediaVolume", "媒体", "media"],
  ["navigationVolume", "导航", "navigation"],
  ["voiceVolume", "语音", "voice"],
  ["callVolume", "通话", "call"],
  ["messageVolume", "消息", "message"]
];
function T2({ open: c, snapshot: u, store: f, onClose: r }) {
  const d = _.useRef(null);
  _.useEffect(() => {
    var v;
    if (!c) return;
    const p = document.activeElement;
    return (v = d.current.querySelector("input")) == null || v.focus({ preventScroll: !0 }), () => {
      const g = p != null && p.isConnected && p.matches('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])') && !p.closest("[hidden],[inert]") ? p : document.querySelector('.hmi-dock button[aria-label="音量调节"]');
      g == null || g.focus({ preventScroll: !0 });
    };
  }, [c]);
  const m = (p) => {
    if (p.key === "Escape" && (p.preventDefault(), p.stopPropagation(), r()), p.key !== "Tab") return;
    const v = [...d.current.querySelectorAll("input")], g = v.indexOf(document.activeElement);
    p.shiftKey && g === 0 ? (p.preventDefault(), v.at(-1).focus()) : !p.shiftKey && g === v.length - 1 && (p.preventDefault(), v[0].focus());
  };
  return /* @__PURE__ */ s.jsx("div", { className: "hmi-volume-backdrop", inert: !c, hidden: !c, onPointerDown: (p) => {
    p.target === p.currentTarget && r();
  }, children: /* @__PURE__ */ s.jsx("section", { className: "hmi-volume-popup", role: "dialog", "aria-modal": "true", "aria-label": "音量调节", ref: d, onKeyDown: m, children: C2.map(([p, v, g], y) => {
    const E = p === "mediaVolume" && u.session.muted ? 0 : u.values[p];
    return /* @__PURE__ */ s.jsxs("label", { className: "hmi-volume-channel", style: { top: 40 + y * 112 }, children: [
      /* @__PURE__ */ s.jsx("span", { className: "hmi-volume-channel-fill", style: { width: 16 + 652 * E / 100 } }),
      /* @__PURE__ */ s.jsx("img", { className: E < 20 ? "on-dark" : "", src: `/hmi-assets/apps-20261112/volume/${g}.svg`, alt: "" }),
      /* @__PURE__ */ s.jsx("span", { className: "hmi-volume-channel-label", style: { color: E < 20 ? "#fff" : "#000" }, children: v }),
      /* @__PURE__ */ s.jsx("output", { "aria-hidden": "true", children: E }),
      /* @__PURE__ */ s.jsx("input", { type: "range", "aria-label": `${v}音量`, min: "0", max: "100", step: "1", value: E, onChange: (x) => f.set(p, Number(x.target.value)) })
    ] }, p);
  }) }) });
}
const s0 = (c) => JSON.parse(JSON.stringify(c));
function wn(c) {
  return c && typeof c == "object" && !Object.isFrozen(c) && (Object.values(c).forEach(wn), Object.freeze(c)), c;
}
const Hl = wn({
  climateFrontDefog: { type: "boolean", default: !1 },
  climateRearDefog: { type: "boolean", default: !1 },
  messageVolume: { type: "range", min: 0, max: 100, step: 1, default: 50 },
  steeringShortcut: { type: "choice", choices: ["audio-source"], default: "audio-source" },
  wiperSensitivity: { type: "range", min: 0, max: 3, step: 1, default: 0 },
  frontWiperMaintenance: { type: "boolean", default: !0 },
  seatWelcome: { type: "boolean", default: !0 },
  wirelessCharging: { type: "boolean", default: !0 },
  sentry: { type: "boolean", default: !1 },
  carWash: { type: "boolean", default: !1 },
  autoCloseWindows: { type: "boolean", default: !0 },
  sunroof: { type: "range", min: 0, max: 100, step: 1, default: 50, scene: "sunroof" },
  sunshade: { type: "range", min: 0, max: 100, step: 1, default: 50, scene: "sunshade" },
  trunkHeight: { type: "range", min: 40, max: 100, step: 1, default: 60, scene: "trunkHeight" },
  unlockMode: { type: "choice", choices: ["driver", "all"], default: "driver" },
  parkUnlock: { type: "boolean", default: !0 },
  unlockHorn: { type: "boolean", default: !0 },
  remoteApproachUnlock: { type: "boolean", default: !0 },
  remoteLeaveLock: { type: "boolean", default: !0 },
  bluetoothApproachUnlock: { type: "boolean", default: !0 },
  bluetoothLeaveLock: { type: "boolean", default: !0 },
  ...N1
}), pn = wn({
  playing: { type: "boolean", default: !1 },
  trackIndex: { type: "range", min: 0, max: 12, step: 1, default: 0 },
  musicProgress: { type: "range", min: 0, max: 299, step: 1, default: 103 },
  musicLiked: { type: "boolean", default: !1 },
  musicLoop: { type: "boolean", default: !1 },
  musicAccompaniment: { type: "boolean", default: !1 },
  musicTab: { type: "choice", choices: ["mine", "recommend", "library", "rankings", "high-quality", "search"], default: "recommend" },
  temperature: { type: "range", min: 16, max: 30, step: 0.5, default: 23 },
  muted: { type: "boolean", default: !1 }
});
wn(Object.fromEntries(
  Object.entries(Hl).map(([c, u]) => [c, u.default])
));
const Ro = ["frontLeft", "frontRight", "rearLeft", "rearRight"], Eo = (c, u) => Math.abs(c - u) < 1e-4;
function n0(c) {
  return c.scene ? typeof c.scene == "string" ? { path: c.scene.split("."), scale: c.type === "range" ? 100 : 1 } : { path: c.scene.path.split("."), scale: c.scene.scale ?? 1 } : null;
}
function N2(c, u) {
  return u.reduce((f, r) => f == null ? void 0 : f[r], c);
}
function z2(c, u) {
  return c.reduceRight((f, r) => ({ [r]: f }), u);
}
function M2(c, u = 0.1) {
  const f = Ro.map((r) => c[r]);
  return f.every((r) => Eo(r, 0)) ? "closed" : f.every((r) => Eo(r, 1)) ? "open" : f.every((r) => Eo(r, u)) ? "vent" : "mixed";
}
function ls(c, u, f = Hl) {
  const r = Object.hasOwn(f, c) ? f[c] : null;
  if (!r) throw new RangeError(`Unknown HMI setting: ${c}`);
  if (r.type === "boolean") {
    if (typeof u != "boolean") throw new TypeError(`${c} requires a boolean`);
    return u;
  }
  if (r.type === "choice") {
    if (!r.choices.includes(u)) throw new RangeError(`Unknown ${c} option: ${u}`);
    return u;
  }
  const d = typeof u == "string" && u.trim() ? Number(u) : u;
  if (typeof d != "number" || !Number.isFinite(d)) throw new TypeError(`${c} requires a finite number`);
  const m = Math.max(r.min, Math.min(r.max, d));
  return r.min + Math.round((m - r.min) / r.step) * r.step;
}
function B2({ scene: c, initialValues: u = {}, initialSession: f = {}, initialNavigation: r = {}, ventPosition: d = 0.1 } = {}) {
  if (!(c != null && c.getSnapshot) || !(c != null && c.setState) || !(c != null && c.subscribe))
    throw new TypeError("createSettingsStore requires the existing VehicleScene");
  if (!Number.isFinite(d) || d <= 0 || d >= 1)
    throw new RangeError("ventPosition must be between closed and fully open");
  const m = Object.fromEntries(Object.entries(Hl).filter(([, L]) => !L.scene).map(([L, P]) => [L, P.default]));
  for (const [L, P] of Object.entries(u)) {
    const V = ls(L, P);
    if (Hl[L].scene)
      throw new TypeError(`Initialize ${L} through VehicleScene.initialState`);
    m[L] = V;
  }
  const p = Object.fromEntries(Object.entries(pn).map(([L, P]) => [L, P.default]));
  for (const [L, P] of Object.entries(f)) p[L] = ls(L, P, pn);
  const v = Hl.mediaVolume;
  let g = v ? m.mediaVolume > v.min ? m.mediaVolume : v.default : null;
  v && m.mediaVolume <= v.min && (p.muted = !0);
  const y = new Map(yi.map((L) => [L.key, L])), E = {
    category: y.has(r.category) ? r.category : "quick",
    subpages: Object.fromEntries(yi.map((L) => {
      var V;
      const P = (V = r.subpages) == null ? void 0 : V[L.key];
      return [L.key, L.tabs.some((B) => B.key === P) ? P : L.tabs[0].key];
    }))
  }, x = /* @__PURE__ */ new Map();
  function z(L, P) {
    const V = y.get(L);
    if (!V) throw new RangeError(`Unknown settings category: ${L}`);
    const B = P ?? E.subpages[L];
    if (!V.tabs.some((q) => q.key === B)) throw new RangeError(`Unknown ${L} settings tab: ${B}`);
    return `${L}/${B}`;
  }
  const M = /* @__PURE__ */ new Set();
  let Z = !1, I = c.getSnapshot(), $, O;
  function U() {
    if (Z) return;
    const L = JSON.stringify([m, p, E, I.id, I.state]);
    if (L === $) return;
    $ = L;
    const P = s0(I.state), V = { ...m };
    for (const [B, q] of Object.entries(Hl)) {
      const W = n0(q);
      if (!W) continue;
      const oe = N2(P, W.path);
      V[B] = ls(B, q.type === "range" ? Number((oe * W.scale).toFixed(6)) : oe);
    }
    O = wn({
      values: V,
      vehicle: P,
      windowMode: M2(P.windows, d),
      sceneId: I.id,
      session: { ...p },
      navigation: s0(E)
    });
    for (const B of M) B(O);
  }
  U();
  const te = c.subscribe((L) => {
    I = L, U();
  });
  function le(L, P) {
    if (Z) return O;
    const V = ls(L, P), B = Hl[L];
    if (B.scene) {
      const q = n0(B), W = z2(q.path, B.type === "range" ? V / q.scale : V);
      L === "sunroof" && (W.sunroofVent = !1), c.setState(W);
    } else
      m[L] = V, L === "mediaVolume" && (V > v.min ? (g = V, p.muted = !1) : p.muted = !0), U();
    return O;
  }
  function J(L, P) {
    if (Z) return O;
    if (!Ro.includes(L)) throw new RangeError(`Unknown vehicle window: ${L}`);
    if (!Number.isFinite(P)) throw new TypeError("Window position requires a finite number");
    return c.setState({ windows: { [L]: Math.max(0, Math.min(1, P)) } }), O;
  }
  function de(L) {
    if (Z) return O;
    const P = { "windows.open": 1, "windows.close": 0, "windows.vent": d };
    if (Object.hasOwn(P, L))
      c.setState({ windows: Object.fromEntries(Ro.map((V) => [V, P[L]])) });
    else if (L === "lock" || L === "unlock")
      c.setState({ locked: L === "lock" });
    else if (L === "trunk.open" || L === "trunk.close")
      c.setState({ doors: { trunk: L === "trunk.open" ? 1 : 0 } });
    else if (L === "sunroof.vent")
      c.setState({ sunroof: 0, sunroofVent: !0 });
    else
      throw new RangeError(`Unknown HMI setting command: ${L}`);
    return O;
  }
  function Y(L, P) {
    if (Z) return O;
    const V = ls(L, P, pn);
    return L === "muted" && v && (V && m.mediaVolume > v.min && (g = m.mediaVolume), !V && m.mediaVolume <= v.min && (m.mediaVolume = g)), p[L] = V, U(), O;
  }
  return {
    getSnapshot: () => O,
    subscribe(L) {
      return Z ? () => {
      } : (M.add(L), L(O), () => M.delete(L));
    },
    set: le,
    setSession: Y,
    selectMusicTrack(L) {
      return Z || (p.trackIndex = ls("trackIndex", L, pn), p.musicProgress = p.trackIndex === 0 ? pn.musicProgress.default : 0, U()), O;
    },
    toggleMute() {
      return Y("muted", !p.muted);
    },
    navigate(L, P) {
      if (Z) return O;
      const V = z(L, P).slice(L.length + 1);
      return E.category = L, E.subpages[L] = V, U(), O;
    },
    getScroll(L, P) {
      return x.get(z(L, P)) ?? 0;
    },
    setScroll(L, P, V) {
      if (!Z) {
        if (!Number.isFinite(V)) throw new TypeError("Settings scroll position requires a finite number");
        x.set(z(L, P), Math.max(0, V));
      }
    },
    toggle(L) {
      var P;
      if (Z) return O;
      if (((P = Hl[L]) == null ? void 0 : P.type) !== "boolean") throw new TypeError(`${L} is not a toggle`);
      return le(L, !O.values[L]);
    },
    setWindow: J,
    command: de,
    dispose() {
      Z || (Z = !0, te(), M.clear());
    }
  };
}
const T0 = (c) => `/hmi-assets/bitmaps/${c}.png`, N0 = "/hmi-assets/bitmaps/purple-vehicle-preview", k2 = "/hmi-assets/bitmaps/approved-vehicle-home";
function Ao({ source: c = N0, fallbackSource: u = T0("purple-vehicle-reference"), fetchPriority: f = "low", ...r }) {
  const [d, m] = _.useState(0);
  return /* @__PURE__ */ s.jsxs("picture", { children: [
    d === 0 && /* @__PURE__ */ s.jsx("source", { type: "image/avif", srcSet: `${c}.avif` }),
    /* @__PURE__ */ s.jsx(
      "img",
      {
        ...r,
        src: d < 2 ? `${c}.webp` : u,
        decoding: "async",
        fetchPriority: f,
        onError: () => m((p) => Math.min(p + 1, 2))
      }
    )
  ] });
}
const $c = (c) => `/hmi-assets/icons/${c}.svg`, gn = ["single", "dual", "triple", "map"], Xc = ["music", "weather", "surround", "seat", "climate", "apps"], c0 = new Set(yi.map((c) => c.key)), R2 = ["车模首页", "双分屏", "三分屏首页", "导航全屏"], L2 = "AE6E8F09-367A-4A1A-87A5-9735DF7F0D8A", Aa = vi.memo(function({ active: u, children: f }) {
  const r = _.useRef(!1);
  return u && (r.current = !0), r.current ? f : null;
}, (c, u) => !c.active && !u.active), O2 = vi.memo(x1);
function _2({ weights: c }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-clock", "aria-label": "14:22，周三，6月8日", "aria-hidden": c.triple > 0.99, style: { top: 128 + c.single * 20, opacity: 1 - c.triple }, children: [
    /* @__PURE__ */ s.jsx("span", { className: "hmi-clock-time", children: "14:22" }),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-clock-week", children: "WED" }),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-clock-day", children: "周三" }),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-clock-month", children: "6" }),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-clock-slash", children: "/" }),
    /* @__PURE__ */ s.jsx("span", { className: "hmi-clock-date", children: "8" })
  ] });
}
const U2 = [
  ["frontLeft", "左前门", 56, 304],
  ["frontRight", "右前门", 452, 304],
  ["rearLeft", "左后门", 56, 654],
  ["rearRight", "右后门", 452, 654]
];
function q2({ scene: c, snapshot: u, opacity: f, active: r, onFeedback: d }) {
  const m = u.state, p = (v, g) => {
    const y = m.doors[v] ? 0 : 1;
    if (y && m.locked) {
      d("车辆已上锁，请先解锁。");
      return;
    }
    c.setState({ doors: { [v]: y } }), d(`${g}状态：${y ? "打开" : "关闭"}。`);
  };
  return /* @__PURE__ */ s.jsxs("div", { className: "hmi-vehicle-controls", inert: !r, style: { opacity: f }, children: [
    U2.map(([v, g, y, E]) => /* @__PURE__ */ s.jsx(
      "button",
      {
        className: "hmi-hotspot",
        style: { left: y, top: E },
        "aria-pressed": !!m.doors[v],
        onClick: () => p(v, g),
        children: g
      },
      v
    )),
    /* @__PURE__ */ s.jsx(
      "button",
      {
        className: "hmi-hotspot hmi-lock",
        "aria-label": m.locked ? "解锁车辆" : "锁定车辆",
        "aria-pressed": m.locked,
        onClick: () => {
          c.setState({ locked: !m.locked }), d(m.locked ? "车辆状态：已解锁。" : "车辆状态：已锁定。");
        },
        children: m.locked ? /* @__PURE__ */ s.jsx("img", { src: $c("AE4351BB-7D2C-468F-8586-58626D7348D2"), alt: "" }) : /* @__PURE__ */ s.jsxs("svg", { width: "48", height: "48", viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: "3", "aria-hidden": "true", children: [
          /* @__PURE__ */ s.jsx("rect", { x: "12", y: "21", width: "24", height: "18", rx: "3" }),
          /* @__PURE__ */ s.jsx("path", { d: "M16 21v-5a8 8 0 0 1 15.5-3" }),
          /* @__PURE__ */ s.jsx("circle", { cx: "24", cy: "30", r: "1" })
        ] })
      }
    ),
    /* @__PURE__ */ s.jsx(
      "button",
      {
        className: "hmi-hotspot hmi-charge",
        "aria-label": "充电口",
        "aria-pressed": m.chargePort,
        onClick: () => {
          if (!m.chargePort && m.locked) {
            d("车辆已上锁，请先解锁。");
            return;
          }
          c.setState({ chargePort: !m.chargePort }), d(m.chargePort ? "充电口状态：关闭。" : "充电口状态：打开。");
        },
        children: /* @__PURE__ */ s.jsx("img", { src: $c("56EDA33C-1AED-4C50-B5A0-018B852EEAA1"), alt: "" })
      }
    ),
    /* @__PURE__ */ s.jsx("button", { className: "hmi-hotspot hmi-trunk", "aria-label": "后备门", "aria-pressed": !!m.doors.trunk, onClick: () => p("trunk", "后备门"), children: /* @__PURE__ */ s.jsx("img", { src: $c("FA7BB3B0-A69A-4682-810F-68C9180218FD"), alt: "" }) })
  ] });
}
function Do(c, u = c.opacity) {
  return { transform: `translate3d(${c.x}px,${c.y}px,0)`, width: c.width, height: c.height, opacity: u, visibility: u <= 0 || c.x >= 1920 || c.x + c.width <= 0 ? "hidden" : void 0, borderRadius: c.radius };
}
function H2() {
  const c = new URLSearchParams(location.search), u = c.get("app") === "music" ? "music" : Object.hasOwn(qt, c.get("mode")) ? c.get("mode") : "triple", f = c.has("capture"), [r, d] = _.useState(u), [m, p] = _.useState(() => ({ ...qt[u], mode: u, settled: !0 })), [v, g] = _.useState(1), [y, E] = _.useState(() => window.devicePixelRatio || 1), [x, z] = _.useState("拖动分屏边界调整窗口；从上向下拖动打开快捷控制。拖动车辆可环绕查看。"), [M] = _.useState(() => new Xh({ initialState: { locked: !1 } })), [Z, I] = _.useState(() => M.getSnapshot()), [$] = _.useState(() => new Xh({ initialState: { locked: !1 } })), [O] = _.useState(() => B2({ scene: $, initialNavigation: {
    category: c.get("settings"),
    subpages: { [c.get("settings")]: c.get("tab") }
  } })), U = _.useSyncExternalStore(O.subscribe, O.getSnapshot), { playing: te, temperature: le, trackIndex: J, muted: de } = U.session, Y = U.navigation.category, L = U.values.systemTheme === "light" ? "light" : "dark", P = L === "light" ? "/hmi-assets/bitmaps/map-light.webp" : T0("map"), [V, B] = _.useState(c0.has(c.get("settings")) && !Xc.includes(c.get("app"))), [q, W] = _.useState(c.get("app") !== "music" && Xc.includes(c.get("app")) ? c.get("app") : null), [oe, Se] = _.useState(c.get("volume") === "1"), [k, F] = _.useState(!1), ue = _.useRef(null), je = _.useCallback((b) => {
    ue.current = b.currentTarget, F(!0);
  }, []), pe = _.useCallback(() => {
    F(!1), requestAnimationFrame(() => {
      var b;
      return (b = ue.current) == null ? void 0 : b.focus({ preventScroll: !0 });
    });
  }, []), j = _.useRef(location.href), Q = _.useRef(null), ae = _.useRef(null), ee = _.useRef(null), me = _.useRef(null), ye = _.useRef(null), Te = _.useRef(null), ct = _.useRef(null), Ne = q || (V ? "settings" : r === "music" ? "music" : "home"), ul = _.useRef(Ne);
  _.useLayoutEffect(() => {
    const b = ul.current;
    if (b === Ne) return;
    let D = "dock";
    b === "climate" && Ne === "seat" ? D = "next-tab" : b === "seat" && Ne === "climate" ? D = "previous-tab" : b !== "home" && Ne !== "home" && (D = "peer"), ct.current.dataset.navigation = D, ul.current = Ne;
  }, [Ne]);
  const _t = _.useRef(null), Ql = _.useRef(null), pa = _.useRef(null), mt = _.useRef(null), Yt = _.useRef(null), Ra = _.useRef(!1), [wt, En] = _.useState({ progress: c.get("panel") === "control" ? 1 : 0, target: c.get("panel") === "control" ? 1 : 0, dragging: !1, settled: !0 }), Fe = wt.progress > 1e-3 || wt.target === 1 || wt.dragging, bi = Fe || Ne === "apps" || Ne === "weather", hs = Ne === "home" && r === "single", La = _.useCallback((b) => {
    var K, ie;
    b && !((K = _t.current) != null && K.getSnapshot().progress) && (pa.current = document.activeElement), (ie = _t.current) == null || ie.setOpen(b);
    const D = new URL(location.href);
    b ? D.searchParams.set("panel", "control") : D.searchParams.delete("panel"), history.replaceState(null, "", D);
  }, []), Oa = _.useCallback(() => La(!1), [La]);
  _.useEffect(() => {
    const b = matchMedia("(prefers-reduced-motion: reduce)"), D = Fg({ initialOpen: c.get("panel") === "control", reducedMotion: b.matches, onFrame: En });
    _t.current = D;
    const K = () => D.setReducedMotion(b.matches), ie = () => document.hidden ? D.pause() : D.resume();
    return b.addEventListener("change", K), document.addEventListener("visibilitychange", ie), () => {
      b.removeEventListener("change", K), document.removeEventListener("visibilitychange", ie), D.dispose();
    };
  }, []), _.useEffect(() => {
    var b, D, K;
    if (wt.settled) {
      if (wt.progress === 1)
        pa.current || (pa.current = document.querySelector(".hmi-control-center-trigger")), (b = Ql.current) == null || b.focus({ preventScroll: !0 });
      else if (pa.current || (D = Ql.current) != null && D.contains(document.activeElement)) {
        const ie = pa.current;
        pa.current = null, (K = ie != null && ie.isConnected && ie.tabIndex >= 0 && !ie.closest("[hidden],[inert]") ? ie : document.querySelector(".hmi-control-center-trigger")) == null || K.focus({ preventScroll: !0 });
      }
    }
  }, [wt.settled, wt.progress]);
  const [Et, Wc] = _.useState(!1), [ps, xi] = _.useState(!1), [Si, An] = _.useState(!1), [gs, Ic] = _.useState(0), [Pc, rl] = _.useState("正在加载 3D 车模…"), xt = f && c.has("preview") && window.parent !== window, ga = _.useRef(!xt), ht = _.useRef(null), [Dn, eu] = _.useState(!xt), _a = Si && !ps && Z.status === "connected";
  _.useLayoutEffect(() => {
    var ce;
    if (!xt) return;
    const b = window.location.origin, D = ({ origin: Ve, source: at, data: lt }) => {
      var It;
      Ve !== b || at !== window.parent || (lt === "hmi:activate-vehicle" && (ga.current = !0, (It = ee.current) == null || It.invalidate()), (lt === "hmi:activate-vehicle" || lt === "hmi:prepare-vehicle") && eu(!0));
    };
    window.addEventListener("message", D), window.parent.postMessage("hmi:runtime-ready", b);
    const K = (ce = Te.current) == null ? void 0 : ce.querySelector(".hmi-purple-reference, .hmi-top-loading");
    let ie = !1;
    const ve = () => {
      ie || (ie = !0, window.parent.postMessage("hmi:interface-ready", b));
    };
    ht.current = ve;
    const he = window.setTimeout(ve, 1200);
    return !K || K.complete && K.naturalWidth ? ve() : K.addEventListener("load", ve, { once: !0 }), () => {
      window.clearTimeout(he), K == null || K.removeEventListener("load", ve), window.removeEventListener("message", D), ht.current = null;
    };
  }, [xt]), _.useEffect(() => {
    Dn && !V && !q && m.panes.vehicle.opacity > 0.01 && Wc(!0);
  }, [Dn, V, q, m.panes.vehicle.opacity]), _.useEffect(() => {
    if (!Et) return;
    const b = new AbortController();
    let D;
    const K = ye.current;
    xi(!1), An(!1), rl("正在加载 3D 车模…");
    const ie = () => {
      b.signal.aborted || xi(!0);
    };
    K.addEventListener("webglcontextlost", ie);
    async function ve() {
      const he = document.querySelector('meta[name="hmi-vehicle-renderer"]').content, { createVehicleRenderer: ce } = await import(
        /* @vite-ignore */
        he
      );
      if (b.signal.aborted) return;
      const Ve = await ce({
        createAccessMotion: f1,
        canvas: K,
        signal: b.signal,
        isDetailEnabled: () => ga.current,
        onLoadStatus: (at) => {
          b.signal.aborted || rl(at);
        },
        onFirstFrame: () => {
          var at;
          b.signal.aborted || (performance.mark("hmi-vehicle-first-frame"), An(!0), (at = ht.current) == null || at.call(ht));
        },
        invalidate: () => {
          var at;
          return (at = ee.current) == null ? void 0 : at.invalidate();
        }
      });
      if (b.signal.aborted) {
        Ve.dispose();
        return;
      }
      D = M.connect(Ve);
    }
    return ve().catch((he) => {
      b.signal.aborted || (console.error("HMI vehicle", he), xi(!0));
    }), () => {
      b.abort(), K.removeEventListener("webglcontextlost", ie), D == null || D();
    };
  }, [Et, gs, M]), _.useLayoutEffect(() => {
    const b = m.panes.vehicle, D = b.opacity > 0 && b.x < 1920 && b.x + b.width > 0;
    M.updateFrame({ ...m, theme: L, present: D && !V && !q && !document.hidden, display: { scale: v, pixelRatio: window.devicePixelRatio || 1 } });
  }, [m, v, M, V, q, L]);
  const St = _.useCallback((b) => z(b), []), Vl = _.useCallback(() => {
    B(!1);
    const b = new URL(location.href);
    b.searchParams.delete("settings"), b.searchParams.delete("tab"), history.replaceState(null, "", b);
  }, []), Ua = _.useCallback(() => {
    const { category: b, subpages: D } = O.getSnapshot().navigation, K = new URL(location.href);
    K.searchParams.delete("app"), K.searchParams.delete("volume"), K.searchParams.set("settings", b), D[b] !== "main" ? K.searchParams.set("tab", D[b]) : K.searchParams.delete("tab"), history.replaceState(null, "", K);
  }, [O]), Wt = _.useCallback((b = O.getSnapshot().navigation.category, D) => {
    Oa(), F(!1), ae.current = document.activeElement, O.navigate(c0.has(b) ? b : "quick", D), B(!0), W(null), Se(!1), Ua(), z("设置更改会在本次会话中保留。");
  }, [O, Ua]), ji = _.useCallback((b, D) => {
    O.navigate(b, D), Ua();
  }, [O, Ua]), Mt = _.useCallback((b) => {
    var K, ie, ve, he;
    if (!Object.hasOwn(qt, b)) return;
    Oa(), F(!1), (ie = (K = document.activeElement) == null ? void 0 : K.closest) != null && ie.call(K, ".hmi-settings, .hmi-fullscreen-app") && ((ve = document.querySelector('.hmi-dock button[aria-label="返回首页"]')) == null || ve.focus({ preventScroll: !0 })), B(!1), W(null), Se(!1), d(b), (he = ee.current) == null || he.setMode(b);
    const D = new URL(location.href);
    D.searchParams.set("mode", b), D.searchParams.delete("settings"), D.searchParams.delete("tab"), D.searchParams.delete("app"), D.searchParams.delete("volume"), history.replaceState(null, "", D);
  }, []), Xl = _.useCallback(() => {
    var ve, he, ce;
    const b = new URLSearchParams(location.search);
    F(!1), (ve = _t.current) == null || ve.setOpen(b.get("panel") === "control");
    const D = Xc.includes(b.get("app")) ? b.get("app") : null;
    W(D === "music" ? null : D), Se(b.get("volume") === "1");
    const K = yi.find((Ve) => Ve.key === b.get("settings"));
    if (B(!!K && !D), K) {
      const Ve = (he = K.tabs.find((at) => at.key === b.get("tab"))) == null ? void 0 : he.key;
      O.navigate(K.key, Ve);
    }
    const ie = D === "music" ? "music" : Object.hasOwn(qt, b.get("mode")) ? b.get("mode") : "triple";
    d(ie), (ce = ee.current) == null || ce.setMode(ie);
  }, [O]), Bt = _.useCallback((b) => {
    var ie, ve, he;
    if (!Xc.includes(b)) return;
    const D = (ve = (ie = document.activeElement) == null ? void 0 : ie.closest) == null ? void 0 : ve.call(ie, ".hmi-seat-tabs,.hmi-climate-tabs");
    Oa(), F(!1);
    const K = new URL(location.href);
    K.searchParams.has("app") || (j.current = location.href, Q.current = document.activeElement), K.searchParams.set("app", b), K.searchParams.delete("settings"), K.searchParams.delete("tab"), K.searchParams.delete("volume"), history.replaceState(null, "", K), b === "music" && (d("music"), (he = ee.current) == null || he.setMode("music")), W(b === "music" ? null : b), B(!1), Se(!1), D && ["climate", "seat"].includes(b) && requestAnimationFrame(() => {
      var ce;
      (ce = document.getElementById(`hmi-${b}-tab`)) == null || ce.focus({ preventScroll: !0 });
    }), z(b === "apps" ? "应用中心" : b === "surround" ? "全景影像为原稿静态示意；实时摄像头及同一正式车辆模型待接入。" : b === "weather" ? "显示原稿天气示例；实时天气服务待接入。" : b === "seat" ? "座椅调节状态在本次会话保留；真实座椅控制待接入。" : b === "climate" ? "空调温度与 Dock 同步，调节状态在本次会话保留。" : "播放与歌单状态已同步；真实音频资源待接入。");
  }, []), ol = _.useCallback(() => {
    const b = new URL(j.current);
    b.searchParams.delete("app"), b.searchParams.delete("volume"), history.replaceState(null, "", b), Xl(), requestAnimationFrame(() => {
      const D = Q.current, K = D != null && D.isConnected && !D.closest("[hidden],[inert]") ? D : document.querySelector('.hmi-dock button[aria-label="返回首页"]');
      K == null || K.focus({ preventScroll: !0 });
    });
  }, [Xl]), qa = _.useCallback(() => {
    Se(!1);
    const b = new URL(location.href);
    b.searchParams.delete("volume"), history.replaceState(null, "", b);
  }, []), Cn = _.useCallback(() => {
    Se(!0);
    const b = new URL(location.href);
    b.searchParams.set("volume", "1"), history.replaceState(null, "", b);
  }, []);
  _.useEffect(() => (window.addEventListener("popstate", Xl), () => window.removeEventListener("popstate", Xl)), [Xl]), _.useEffect(() => {
    const b = matchMedia("(prefers-reduced-motion: reduce)"), D = Kg({ initialMode: u, reducedMotion: b.matches, onFrame(ce) {
      var Ve;
      ce.settled && ((Ve = M.frame) != null && Ve.settled) && ce.mode === M.frame.mode ? M.updateFrame({ ...M.frame, time: ce.time, delta: ce.delta }) : p(ce);
    } });
    ee.current = D, M.setInvalidator(D.invalidate);
    const K = M.subscribe((ce) => {
      var Ve;
      I(ce), (Ve = D.invalidate) == null || Ve.call(D);
    }), ie = () => D.setReducedMotion(b.matches), ve = () => document.hidden ? D.pause() : D.resume();
    b.addEventListener("change", ie), document.addEventListener("visibilitychange", ve);
    const he = (ce) => {
      var at;
      if (ce.defaultPrevented) return;
      const Ve = new URLSearchParams(location.search);
      if (Ve.has("volume")) {
        ce.key === "Escape" && (ce.preventDefault(), qa());
        return;
      }
      if (ce.key === "Escape" && (((at = _t.current) == null ? void 0 : at.getSnapshot().progress) > 0 || Ve.has("panel"))) {
        ce.preventDefault(), Oa();
        return;
      }
      if (ce.key === "Escape" && Ve.has("app")) {
        ce.preventDefault(), ol();
        return;
      }
      if (ce.key === "Escape" && new URLSearchParams(location.search).has("settings")) {
        ce.preventDefault(), Vl();
        const lt = ae.current, It = lt != null && lt.isConnected && !lt.closest(".hmi-settings, [hidden], [inert]") ? lt : document.querySelector('.hmi-dock button[aria-label="车辆控制"]');
        It == null || It.focus({ preventScroll: !0 });
        return;
      }
      ce.target instanceof Element && ce.target.closest("input,textarea,select") || ce.metaKey || ce.ctrlKey || ce.altKey || ["1", "2", "3", "4"].includes(ce.key) && (ce.preventDefault(), Mt(gn[Number(ce.key) - 1]));
    };
    return window.addEventListener("keydown", he), window.hmi = {
      setMode: Mt,
      openSettings: Wt,
      closeSettings: Vl,
      openApp: Bt,
      closeApp: ol,
      openVolume: Cn,
      closeVolume: qa,
      openControlCenter: () => La(!0),
      closeControlCenter: Oa,
      getSnapshot: () => ({ layout: D.getSnapshot(), vehicle: M.getSnapshot(), settings: O.getSnapshot() }),
      scene: M,
      settings: O,
      connectVehicleRenderer(ce) {
        var lt;
        const Ve = typeof ce == "function" ? ce({ canvas: ye.current, scene: M }) : ce, at = M.connect(Ve);
        return D.setContinuous(!!Ve), (lt = D.invalidate) == null || lt.call(D), () => {
          at(), D.setContinuous(M.getSnapshot().status === "connected");
        };
      }
    }, () => {
      b.removeEventListener("change", ie), document.removeEventListener("visibilitychange", ve), window.removeEventListener("keydown", he), K(), O.dispose(), $.dispose(), D.dispose(), M.dispose(), delete window.hmi;
    };
  }, []), _.useLayoutEffect(() => {
    const b = me.current, D = (ie, ve) => {
      var he, ce;
      g(Math.max(0.05, Math.min(ie / 1920, ve / 1080))), (ce = (he = ee.current) == null ? void 0 : he.invalidate) == null || ce.call(he);
    };
    D(b.clientWidth, b.clientHeight);
    const K = new ResizeObserver(([{ contentRect: ie }]) => {
      D(ie.width, ie.height);
    });
    return K.observe(b), () => K.disconnect();
  }, []), _.useEffect(() => {
    const b = window.matchMedia(`(resolution: ${y}dppx)`), D = () => E(window.devicePixelRatio || 1);
    return b.addEventListener("change", D), window.addEventListener("resize", D), () => {
      b.removeEventListener("change", D), window.removeEventListener("resize", D);
    };
  }, [y]);
  const { weights: Ke, panes: Ge } = m, Tn = Ne === "home" && m.camera.topWeight < 0.5 && Ge.vehicle.opacity > 0.5 && Ge.vehicle.x + Ge.vehicle.width > 1440, At = qt[r], Zl = Object.keys(At.panes).filter((b) => At.panes[b].opacity).sort((b, D) => At.panes[b].x - At.panes[D].x), fl = Zl.length, ys = Ge[Zl[0]], ya = fl === 1 ? m.split.position : ys.x + ys.width + 9, ut = fl === 3 ? Ge[Zl[2]].x - 9 : 1920, pt = At.camera.topWeight === 1, Gt = Math.max(0, Math.min(1, (Ge.media.width - 628) / 646)), vs = Ge.map.opacity > 0 || At.panes.map.opacity > 0, tu = Ge.media.opacity > 0 || At.panes.media.opacity > 0, wi = Math.max(0, Math.min(1, (Ge.media.width - 1274) / 646)), Nn = Math.max(0, Math.min(Ge.map.x + Ge.map.width, Ge.vehicle.x + Ge.vehicle.width) - Math.max(Ge.map.x, Ge.vehicle.x)), $l = Ge.map.opacity * (1 - Math.min(1, Nn / Math.min(Ge.map.width, Ge.vehicle.width)) * 0.88), We = V || !!q, Ca = Et || !We && Ge.vehicle.opacity > 0.01, dl = _.useRef({ entered: !1, restore: null });
  _.useEffect(() => {
    const b = dl.current, D = Z.state.lights.mode, K = m.camera.topWeight;
    if (b.restore !== null && D !== "lowBeam" && (b.restore = null), !b.entered && _a && !We && pt && K >= 0.54)
      b.entered = !0, D === "off" || D === "auto" ? (b.restore = D, M.setState({ lights: { mode: "lowBeam" } })) : D === "position" && (b.restore = "position", M.setState({ lights: { mode: "lowBeam" } }));
    else if (b.entered && K < 0.42 && !pt) {
      b.entered = !1;
      const ie = b.restore;
      b.restore = null, ie !== null && M.setState({ lights: { mode: ie } });
    }
  }, [m.camera.topWeight, pt, M, We, _a, Z.state.lights.mode]);
  const Kl = na[J] || na[0], ml = `/hmi-assets/bitmaps/approved-vehicle-top-${L}`, Ie = Ke.single > 0.999, zn = {
    left: -111.015625 + 94.015625 * Ke.single,
    top: -67 * Ke.single,
    width: 1496.03125 + (1954 - 1496.03125) * Ke.single,
    height: 980 + 300 * Ke.single,
    opacity: 1 - Ke.triple
  }, Jl = (b, D) => {
    var ie, ve, he;
    if (b.target.closest("button") || (ie = mt.current) != null && ie.active) return;
    const K = Te.current.getBoundingClientRect();
    D === "start" && b.currentTarget.setPointerCapture(b.pointerId), M.pointer({ phase: D, x: (b.clientX - K.left) / K.width * 2 - 1, y: (b.clientY - K.top) / K.height * 2 - 1 }), (he = (ve = ee.current) == null ? void 0 : ve.invalidate) == null || he.call(ve);
  }, va = (b) => {
    const D = ct.current.getBoundingClientRect();
    return { x: (b.clientX - D.left) / v, y: (b.clientY - D.top) / v };
  }, ba = (b) => {
    d(b);
    const D = new URL(location.href);
    D.searchParams.set("mode", b), b !== "music" && D.searchParams.delete("app"), history.replaceState(null, "", D);
  }, au = _.useCallback(() => O.setSession("playing", !O.getSnapshot().session.playing), [O]), bs = O.selectMusicTrack, Mn = _.useCallback(() => Bt("music"), [Bt]), Ei = (b) => {
    const D = Yt.current;
    !D || b && b.pointerId !== D.id || (Yt.current = null, ba(ee.current.endSplitDrag({ cancel: !0 })), D.owner.hasPointerCapture(D.id) && D.owner.releasePointerCapture(D.id));
  }, Ai = (b) => {
    var he;
    if (b.button !== 0 || !b.isPrimary || We || Fe) return;
    if (Yt.current) {
      if (Yt.current.id !== b.pointerId) return;
      Ei(b);
    }
    const D = b.currentTarget, K = va(b).x, ie = D.dataset.handle, ve = ie === "main" ? ya : ie === "second" ? ut : void 0;
    (he = ee.current) != null && he.beginSplitDrag(K, b.timeStamp, ie, ve) && (Yt.current = { id: b.pointerId, owner: D, x: K, clientX: b.clientX, scale: v, moved: !1 }, b.preventDefault(), D.setPointerCapture(b.pointerId));
  }, Fl = (b) => {
    var ie;
    const D = Yt.current;
    if (!D || D.id !== b.pointerId) return;
    const K = D.x + (b.clientX - D.clientX) / D.scale;
    Math.abs(K - D.x) > 3 && (D.moved = !0), (ie = ee.current) == null || ie.updateSplitDrag(K, b.timeStamp);
  }, xa = (b) => {
    const D = Yt.current;
    !D || D.id !== b.pointerId || (Fl(b), Yt.current = null, D.moved && (Ra.current = !0), ba(ee.current.endSplitDrag({ cancel: !D.moved })), D.owner.hasPointerCapture(D.id) && D.owner.releasePointerCapture(D.id));
  }, Qt = (b) => {
    const { frames: D, start: K } = f0(r, b.currentTarget.dataset.handle), ie = { ArrowLeft: D[Math.max(0, K - 1)].mode, ArrowRight: D[Math.min(3, K + 1)].mode, Home: "triple", Enter: r === "dual" ? "triple" : "dual", " ": "dual" };
    ie[b.key] && (b.preventDefault(), Mt(ie[b.key]));
  }, Bn = (b) => {
    var K;
    if (!b.isPrimary || b.button !== 0 || k || (((K = mt.current) == null ? void 0 : K.id) === b.pointerId && hl(b), mt.current || Yt.current && Yt.current.id !== b.pointerId) || (Ra.current = !1, oe || b.target.closest("input,textarea,select,.hmi-split-handle,.hmi-dock"))) return;
    const D = va(b);
    !Fe && Z.status === "connected" && b.target.closest(".hmi-vehicle-pane") && D.y > 88 && (r !== "single" || D.x > 64) || !Fe && (We && D.y > 88 || b.target.closest("button") && D.y > 88) || Fe && b.target.closest("button") && !b.target.closest(".hmi-pull-dismiss") || (mt.current = { id: b.pointerId, x: D.x, y: D.y, time: b.timeStamp, active: !1, axis: null, open: Fe });
  }, lu = (b) => {
    var he;
    const D = mt.current;
    if (!D || D.id !== b.pointerId) return;
    if (!b.buttons) {
      hl(b);
      return;
    }
    const K = va(b), ie = K.x - D.x, ve = K.y - D.y;
    if (!D.active) {
      if (Math.max(Math.abs(ie), Math.abs(ve)) < 9) return;
      if (!D.open && !We && ["single", "map"].includes(r) && Math.abs(ie) > Math.abs(ve) * 1.2) {
        if (!((he = ee.current) != null && he.beginSplitDrag(D.x, D.time))) {
          mt.current = null;
          return;
        }
        D.axis = "split";
      } else if (Math.abs(ve) > Math.abs(ie) * 1.2 && (D.open || ve > 0))
        D.axis = "pull", pa.current = document.activeElement, _t.current.begin(D.y, D.time);
      else {
        mt.current = null;
        return;
      }
      D.active = !0, b.currentTarget.setPointerCapture(b.pointerId), M.pointer({ phase: "cancel", x: 0, y: 0 });
    }
    b.preventDefault(), b.stopPropagation(), D.axis === "pull" ? _t.current.move(K.y, b.timeStamp) : ee.current.updateSplitDrag(K.x, b.timeStamp);
  }, xs = (b) => {
    const D = mt.current;
    if (!(!D || D.id !== b.pointerId) && (mt.current = null, !!D.active)) {
      if (Ra.current = !0, b.preventDefault(), b.stopPropagation(), D.axis === "pull") {
        const K = _t.current.release(b.timeStamp), ie = new URL(location.href);
        K ? ie.searchParams.set("panel", "control") : ie.searchParams.delete("panel"), history.replaceState(null, "", ie);
      } else ba(ee.current.endSplitDrag());
      b.currentTarget.hasPointerCapture(b.pointerId) && b.currentTarget.releasePointerCapture(b.pointerId);
    }
  }, hl = (b) => {
    const D = mt.current;
    !D || b && b.pointerId !== D.id || (mt.current = null, D != null && D.active && (D.axis === "pull" ? _t.current.cancel() : ba(ee.current.endSplitDrag({ cancel: !0 }))));
  };
  return _.useEffect(() => {
    const b = ct.current;
    let D = 0, K = 0;
    const ie = (he) => {
      if (k || oe || he.target.closest("input,textarea,select")) return;
      const ce = _t.current.getSnapshot(), Ve = b.getBoundingClientRect(), at = (he.clientY - Ve.top) / v <= 88, lt = !We && !he.target.closest(".hmi-media-pane,.hmi-dock");
      if (ce.target === 0 && (!at && !lt || ce.progress > 0) || ce.dragging) return;
      const It = he.deltaY * (he.deltaMode === 1 ? 20 : he.deltaMode === 2 ? 600 : 1) / v;
      ce.target === 0 && It < 0 || ce.target === 1 && It > 0 || (he.preventDefault(), he.timeStamp - K > 220 && (D = 0), D += It, K = he.timeStamp, Math.abs(D) > 100 && (La(It > 0), D = 0));
    }, ve = () => {
      hl(), Ei();
    };
    return b.addEventListener("wheel", ie, { passive: !1 }), window.addEventListener("blur", ve), window.addEventListener("resize", ve), () => {
      b.removeEventListener("wheel", ie), window.removeEventListener("blur", ve), window.removeEventListener("resize", ve);
    };
  }, [v, We, oe, k, La]), /* @__PURE__ */ s.jsx(m0.Provider, { value: L === "light", children: /* @__PURE__ */ s.jsx(y0.Provider, { value: { scale: v, pixelRatio: y }, children: /* @__PURE__ */ s.jsxs("main", { className: `hmi-workbench ${f ? "hmi-capture" : ""}`, children: [
    /* @__PURE__ */ s.jsx("div", { className: "hmi-viewport", ref: me, children: /* @__PURE__ */ s.jsx("div", { className: "hmi-stage-box", style: { width: 1920 * v, height: 1080 * v }, children: /* @__PURE__ */ s.jsxs("div", { ref: ct, className: "hmi-stage", onClickCapture: (b) => {
      Ra.current && b.detail > 0 && (b.preventDefault(), b.stopPropagation(), Ra.current = !1);
    }, onPointerDownCapture: Bn, onPointerMoveCapture: lu, onPointerUpCapture: xs, onPointerCancelCapture: hl, onLostPointerCapture: (b) => {
      b.target === b.currentTarget && hl(b);
    }, "data-control-center": Fe, "data-split-dragging": !!m.dragging, "data-mode": r, "data-view": Ne, "data-theme": L, "data-settled": m.settled, "data-scene-id": M.id, style: { transform: `scale(${v})` }, children: [
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-base-layer", inert: oe || k, "aria-hidden": oe || k, children: [
        /* @__PURE__ */ s.jsxs("div", { className: "hmi-content-layer", inert: Fe, "aria-hidden": Fe, children: [
          (r === "map" || Ke.map > 0) && /* @__PURE__ */ s.jsxs("div", { className: "hmi-map-dock-underlay", style: { opacity: Ke.map || 0 }, "aria-hidden": "true", children: [
            /* @__PURE__ */ s.jsx("img", { src: nl(P), decoding: "async", alt: "" }),
            /* @__PURE__ */ s.jsx("div", { className: "hmi-navigation-shade" })
          ] }),
          Ca && (r === "single" || Ke.single > 0) && /* @__PURE__ */ s.jsx("div", { className: "hmi-dock-underlay", style: { opacity: Ke.single }, children: /* @__PURE__ */ s.jsx(Ao, { alt: "" }) }),
          /* @__PURE__ */ s.jsxs(
            "section",
            {
              className: "hmi-pane hmi-vehicle-pane",
              "data-daylight": L === "light" && m.camera.topWeight > 0,
              "aria-label": "车辆场景",
              inert: We || !At.panes.vehicle.opacity,
              "aria-hidden": We || !At.panes.vehicle.opacity,
              ref: Te,
              style: Do(Ge.vehicle),
              onPointerDown: (b) => Jl(b, "start"),
              onPointerMove: (b) => Jl(b, "move"),
              onPointerUp: (b) => Jl(b, "end"),
              onPointerCancel: (b) => Jl(b, "cancel"),
              children: [
                Ca && !_a && Ke.triple > 0 && /* @__PURE__ */ s.jsx(
                  Ao,
                  {
                    className: "hmi-top-loading",
                    source: ml,
                    fallbackSource: L === "light" ? "/hmi-assets/bitmaps/vehicle-top-loading-light.webp" : "/hmi-assets/bitmaps/vehicle-top-loading.webp?v=overhead-lamps-1",
                    style: { opacity: Ke.triple },
                    alt: "银色车模俯视预览",
                    fetchPriority: "high",
                    draggable: "false"
                  },
                  L
                ),
                Ca && !_a && Ke.triple < 1 && /* @__PURE__ */ s.jsx(
                  Ao,
                  {
                    className: "hmi-purple-reference",
                    source: Ie ? k2 : N0,
                    style: Ie ? { inset: 0, width: "100%", height: "100%" } : zn,
                    fetchPriority: "high",
                    alt: "紫色车模静态预览",
                    "aria-hidden": Ke.triple > 0.99,
                    draggable: "false"
                  },
                  Ie
                ),
                /* @__PURE__ */ s.jsx("canvas", { className: "hmi-vehicle-canvas", ref: ye, width: "1920", height: "1080", "data-vehicle-canvas": "persistent", "aria-label": "紫色车辆实时三维场景", style: { visibility: _a ? "visible" : "hidden" } }, gs),
                !_a && /* @__PURE__ */ s.jsx("div", { className: "hmi-car-status", role: "status", children: ps ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
                  "实时车模加载失败 ",
                  /* @__PURE__ */ s.jsx("button", { onClick: () => Ic((b) => b + 1), children: "重新加载" })
                ] }) : Pc }),
                /* @__PURE__ */ s.jsx(_2, { weights: Ke }),
                /* @__PURE__ */ s.jsx(q2, { scene: M, snapshot: Z, opacity: Ke.triple, active: pt && _a, onFeedback: St })
              ]
            }
          ),
          /* @__PURE__ */ s.jsx("section", { className: "hmi-pane hmi-map-pane", "aria-label": "地图", inert: We || !At.panes.map.opacity, "aria-hidden": We, style: Do(Ge.map, $l), children: /* @__PURE__ */ s.jsx(Aa, { active: vs, children: /* @__PURE__ */ s.jsx(Wg, { pane: Ge.map, weights: Ke, onFeedback: St }) }) }),
          /* @__PURE__ */ s.jsxs("section", { className: "hmi-pane hmi-media-pane", "aria-label": "多媒体", inert: We || !At.panes.media.opacity, "aria-hidden": We, style: Do(Ge.media), children: [
            /* @__PURE__ */ s.jsx("div", { className: "hmi-compact-music", style: { opacity: 1 - Gt, visibility: Gt === 1 ? "hidden" : void 0 }, inert: Gt > 0.5, children: /* @__PURE__ */ s.jsx(Aa, { active: tu, children: /* @__PURE__ */ s.jsx(
              O2,
              {
                playing: te,
                onTogglePlay: au,
                trackIndex: J,
                onSelectTrack: bs,
                onExpand: Mn,
                onFeedback: St
              }
            ) }) }),
            /* @__PURE__ */ s.jsx("div", { className: "hmi-wide-music", inert: Gt <= 0.5, style: { opacity: Gt, visibility: Gt === 0 ? "hidden" : void 0, transform: `translate3d(${-600 * (1 - wi)}px,0,0)` }, children: /* @__PURE__ */ s.jsx(Aa, { active: Gt > 0 || r === "music", children: /* @__PURE__ */ s.jsx(
              b2,
              {
                snapshot: U,
                store: O,
                onFeedback: St,
                splitLibrary: wi === 0,
                onOpenImmersive: wi === 1 ? je : void 0
              }
            ) }) })
          ] }),
          /* @__PURE__ */ s.jsx(Aa, { active: V, children: /* @__PURE__ */ s.jsx(g2, { open: V, page: Y, onPageChange: ji, store: O, snapshot: U, onFeedback: St }) }),
          /* @__PURE__ */ s.jsx(Aa, { active: q === "weather", children: /* @__PURE__ */ s.jsx("div", { className: "hmi-fullscreen-app", "data-dark-artwork": !0, inert: q !== "weather", hidden: q !== "weather", children: /* @__PURE__ */ s.jsx(A2, { onClose: ol, onFeedback: St }) }) }),
          /* @__PURE__ */ s.jsx(Aa, { active: q === "surround", children: /* @__PURE__ */ s.jsx("div", { className: "hmi-fullscreen-app", inert: q !== "surround", hidden: q !== "surround", children: /* @__PURE__ */ s.jsx(D2, { onOverhead: () => Mt("triple"), scene: M, vehicleSnapshot: Z, onClose: ol, onFeedback: St }) }) }),
          /* @__PURE__ */ s.jsx(Aa, { active: q === "seat", children: /* @__PURE__ */ s.jsx("div", { className: "hmi-fullscreen-app", inert: q !== "seat", hidden: q !== "seat", children: /* @__PURE__ */ s.jsx(e1, { settings: O, onClimate: () => Bt("climate"), onFeedback: St }) }) }),
          /* @__PURE__ */ s.jsx(Aa, { active: q === "climate", children: /* @__PURE__ */ s.jsx("div", { className: "hmi-fullscreen-app", inert: q !== "climate", hidden: q !== "climate", children: /* @__PURE__ */ s.jsx(t1, { store: O, snapshot: U, onSeat: () => Bt("seat"), onFeedback: St }) }) }),
          /* @__PURE__ */ s.jsx(Aa, { active: q === "apps", children: /* @__PURE__ */ s.jsx("div", { className: "hmi-fullscreen-app", inert: q !== "apps", hidden: q !== "apps", children: /* @__PURE__ */ s.jsx(n1, { onOpenApp: Bt, onOpenSettings: Wt, onMap: () => Mt("dual"), onFeedback: St }) }) })
        ] }),
        /* @__PURE__ */ s.jsx("div", { className: "hmi-pull-backdrop", "aria-hidden": "true", style: { opacity: wt.progress, pointerEvents: Fe ? "auto" : "none" } }),
        /* @__PURE__ */ s.jsxs(
          "section",
          {
            ref: Ql,
            className: "hmi-pull-surface",
            role: "region",
            "aria-label": "负一屏快捷控制",
            tabIndex: -1,
            inert: !Fe,
            "aria-hidden": !Fe,
            "data-progress": wt.progress.toFixed(4),
            style: { transform: `translate3d(0,${(wt.progress - 1) * 1080}px,0)`, visibility: Fe ? "visible" : "hidden" },
            children: [
              /* @__PURE__ */ s.jsx(Aa, { active: Fe, children: /* @__PURE__ */ s.jsx(r1, { settings: O, scene: M, vehicle: Z.state, onFeedback: St, onOpenSettings: Wt, onOpenApp: Bt, onClose: Oa, progress: wt.progress }) }),
              /* @__PURE__ */ s.jsx("button", { className: "hmi-pull-dismiss", "aria-label": "收起快捷控制", onClick: Oa })
            ]
          }
        ),
        /* @__PURE__ */ s.jsx(
          p1,
          {
            darkArtwork: bi || Tn,
            singleWeight: We ? 1 : (Ke.single + (Ke.map || 0) + wi * Ge.media.opacity) * (1 - wt.progress) + wt.progress,
            wirelessEnabled: U.values.wirelessCharging,
            onSwitch: () => Mt(gn[(gn.indexOf(r) + 1) % gn.length]),
            onFeedback: St
          }
        ),
        /* @__PURE__ */ s.jsx("button", { className: "hmi-control-center-trigger", "aria-label": "下拉快捷控制", "aria-expanded": Fe, onClick: () => La(!Fe), onKeyDown: (b) => {
          b.key === "ArrowDown" && (b.preventDefault(), La(!0));
        } }),
        ["main", "second", "left", "right"].map((b) => {
          var ce;
          const D = b === "left" || b === "right", K = ((ce = m.grab) == null ? void 0 : ce.handle) === b, ie = b === "main" || (b === "second" ? fl === 3 : fl < 3 && (fl !== 1 || (b === "left" ? At.split.position !== 0 : At.split.position !== 1920))), ve = K ? m.grab.position : D ? b === "left" ? 0 : 1920 : b === "second" ? ut : ya, he = We || Fe || !ie && !K;
          return /* @__PURE__ */ s.jsx(
            "button",
            {
              className: "hmi-split-handle" + (D && !K ? " hmi-edge-handle" : ""),
              "data-draggable": !0,
              "data-handle": b,
              hidden: he,
              "aria-label": { main: "拖动分屏边界", second: "拖动第二处分屏边界", left: "从左侧拉入分屏", right: "从右侧拉入分屏" }[b],
              style: { left: Math.max(14, Math.min(1896, ve - 5)) },
              onPointerDown: Ai,
              onPointerMove: Fl,
              onPointerUp: xa,
              onPointerCancel: Ei,
              onLostPointerCapture: Ei,
              onKeyDown: Qt,
              onDoubleClick: () => Mt("triple"),
              children: /* @__PURE__ */ s.jsx("img", { src: $c(L2), alt: "" })
            },
            b
          );
        }),
        /* @__PURE__ */ s.jsx("div", { className: "hmi-dock-wrap", "data-dark-artwork": bi || hs, style: !We && !Fe ? { "--hmi-dock-underlay-opacity": Ke.triple } : void 0, children: /* @__PURE__ */ s.jsx(
          h1,
          {
            playing: te,
            onTogglePlay: () => O.setSession("playing", !te),
            temperature: le,
            track: Kl,
            progress: U.session.musicProgress / 299 * 100,
            onNext: () => bs((J + 1) % na.length),
            muted: de,
            onVolume: Cn,
            onClimate: () => Bt("climate"),
            onApps: () => Bt("apps"),
            onTemperatureChange: (b) => O.setSession("temperature", b),
            onHome: () => Mt("triple"),
            onSeat: () => Bt("seat"),
            onMap: () => Mt("dual"),
            onMedia: () => Bt("music"),
            onSurround: () => Bt("surround"),
            onWeather: () => Bt("weather"),
            onVehicle: () => Wt(Y),
            onFeedback: St
          }
        ) })
      ] }),
      /* @__PURE__ */ s.jsx(Aa, { active: oe, children: /* @__PURE__ */ s.jsx(T2, { open: oe, snapshot: U, store: O, onClose: qa }) }),
      k && /* @__PURE__ */ s.jsx(
        S2,
        {
          liked: U.session.musicLiked,
          onClose: pe,
          onToggleFavorite: () => O.setSession("musicLiked", !O.getSnapshot().session.musicLiked)
        }
      )
    ] }) }) }),
    !f && /* @__PURE__ */ s.jsxs("aside", { className: "hmi-devbar", "aria-label": "原型测试控制", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "hmi-devbar-controls", children: [
        /* @__PURE__ */ s.jsx("a", { className: "hmi-project-return", href: "/insights/#cockpit-desktop", children: "返回项目经历" }),
        /* @__PURE__ */ s.jsx("span", { className: "hmi-dev-label", children: "分屏测试" }),
        gn.map((b, D) => /* @__PURE__ */ s.jsxs("button", { "aria-pressed": !We && r === b, onClick: () => Mt(b), children: [
          R2[D],
          /* @__PURE__ */ s.jsx("kbd", { children: D + 1 })
        ] }, b)),
        /* @__PURE__ */ s.jsx("button", { "aria-pressed": V, onClick: () => Wt(Y), children: "车辆设置" }),
        /* @__PURE__ */ s.jsx("span", { className: "hmi-motion-status", role: "status", children: wt.dragging ? "拖动中" : wt.settled ? m.settled ? "已就位" : "切换中" : "下拉中" })
      ] }),
      /* @__PURE__ */ s.jsx("output", { className: "hmi-feedback", "aria-live": "polite", children: x })
    ] })
  ] }) }) });
}
Vg.createRoot(document.getElementById("hmi-root")).render(/* @__PURE__ */ s.jsx(H2, {}));
